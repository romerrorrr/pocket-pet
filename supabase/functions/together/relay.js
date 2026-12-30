// No plaintext content. SQL parameters are bound by the adapter. One transaction per request.
const token = /^[a-f0-9]{64}$/;
const id = /^[a-f0-9]{32}$/;
const WEEK = 7*86400000;
const deny = () => { throw new Error("denied") };
export async function digest(value) {
    const data = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));
    return Array.from(new Uint8Array(data),n=>n.toString(16).padStart(2,"0")).join("");
}
export async function relay(db,req,setupHash,now=Date.now()) {
    const {pair,secret,op}=req;
    if(typeof pair!=="string"||typeof secret!=="string"||!id.test(pair)||!token.test(secret)) deny();
    const device=await digest(secret);
    const [current]=await db("select * from pocket_pair.link where slot=1");
    if(op==="create") {
        if(!token.test(setupHash)||typeof req.setup!=="string"||req.setup.length<20||
            await digest(req.setup)!==setupHash)deny();
        if(current?.approved)deny();
        if(current?.pair===pair && current.a===device && now<Number(current.deadline))return {state:"waiting"};
        if(current && now<Number(current.deadline))deny();
        await db("delete from pocket_pair.link where slot=1 and approved=0");
        await db("insert into pocket_pair.link(slot,pair,a,deadline) values(1,?,?,?)",pair,device,now+600000);
        return {state:"waiting"};
    }
    if(!current||current.pair!==pair)return {state:"gone"};
    const role=current.a===device?"a":current.b===device?"b":null;
    if(op==="leave" && role){
        await db("delete from pocket_pair.link where slot=1");
        return {state:"gone"};
    }
    if(!current.approved && now>=Number(current.deadline))return {state:"gone"};
    if(op==="join" && !current.approved && !current.b && !role){
        if(typeof req.proof!=="string"||!token.test(req.proof))deny();
        await db("update pocket_pair.link set b=?,proof=? where slot=1",device,req.proof);
        return {state:"confirm"};
    }
    if(!role)deny();
    if(op==="approve" && role==="a" && current.b && current.proof===req.proof){
        await db("update pocket_pair.link set approved=1 where slot=1");
        current.approved=1;
    }
    if(!current.approved)return {state:current.b?"confirm":"waiting"};
    if(op!=="sync")return {state:"linked"};
    const cursor=req.cursor;
    if(!Number.isSafeInteger(cursor)||cursor<0||cursor>current.seq)deny();
    let seq=current.seq;
    if(!Array.isArray(req.posts)||req.posts.length>12)deny();
    for(const post of req.posts) {
        const {id:key,gate,box,opens}=post;
        if(typeof key!=="string"||typeof gate!=="string"||!id.test(key)||typeof box!=="string"||box.length>340000||!/^[-_A-Za-z0-9]{38,}$/.test(box)||
            !(gate===""||token.test(gate))||!Number.isSafeInteger(opens)||opens<0||opens>now+366*86400000||
            (gate && opens))deny();
        const found=await db("select seq from pocket_pair.post where pair=? and sender=? and id=?",pair,role,key);
        if(found.length)continue;
        await db("insert into pocket_pair.post(pair,seq,sender,id,gate,opens,box,made) values(?,?,?,?,?,?,?,?)",
            pair,++seq,role,key,gate,opens,box,now);
    }
    if(seq!==current.seq)await db("update pocket_pair.link set seq=? where slot=1",seq);
    // A post with coins or a present inside is settled once: opened by the partner, or returned
    // to its sender after seven days. The first one wins and every retry gets the same result.
    const claims=req.claims??[],settled=[];
    if(!Array.isArray(claims)||claims.length>12)deny();
    for(const claim of claims) {
        const {id:key,sender}=claim??{};
        if(typeof key!=="string"||!id.test(key)||(sender!=="a"&&sender!=="b"))deny();
        const [post]=await db("select opens,made from pocket_pair.post where pair=? and sender=? and id=?",pair,sender,key);
        if(!post){settled.push({id:key,sender,state:"gone"});continue}
        const [done]=await db("select state from pocket_pair.settle where pair=? and sender=? and id=?",pair,sender,key);
        let state=done?.state;
        if(!state){
            const ready=sender===role?now>=Math.max(Number(post.made),Number(post.opens))+WEEK:now>=Number(post.opens);
            state=ready?sender===role?"returned":"opened":"wait";
            if(ready)await db("insert into pocket_pair.settle(pair,sender,id,state) values(?,?,?,?)",pair,sender,key,state);
        }
        settled.push({id:key,sender,state});
    }
    // Never send the partner's answer before mutual submission, even to a custom client.
    // Revisit withheld rows independently of the normal cursor.
    const pending=Array.isArray(req.pending)?req.pending.slice(0,6).filter(Number.isSafeInteger):[];
    const rows=await db("select seq,id,sender,gate,opens,box from pocket_pair.post where pair=? and seq>? order by seq limit 6",pair,cursor);
    const next=rows.at(-1)?.seq??cursor;
    if(pending.length)rows.push(...await db("select seq,id,sender,gate,opens,box from pocket_pair.post where pair=? and seq<=? and seq in ("+pending.map(()=>"?").join(",")+")",pair,cursor,...pending));
    const posts=[],locked=[];
    for(const row of rows){
        const opens=Number(row.opens);
        if(opens>now || (row.gate && row.sender!==role &&
            !(await db("select 1 from pocket_pair.post where pair=? and sender=? and gate=? limit 1",pair,role,row.gate)).length)) {
            locked.push(row.seq);
        } else posts.push({...row,opens});
    }
    return {state:"linked",v:2,cursor:next,more:next<seq,posts,locked,settled};
}
