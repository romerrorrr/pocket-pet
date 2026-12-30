// Credentials never enter the game save, portable backups, a URL or a GET request.
const enc=new TextEncoder(),dec=new TextDecoder();
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,"0")).join("");
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const hash=async s=>hex(await crypto.subtle.digest("SHA-256",enc.encode(s)));
const bytes=s=>Uint8Array.from(s.match(/../g),n=>parseInt(n,16));
function base64(b){
    let s="";
    for(let i=0;i<b.length;i+=16384)s+=String.fromCharCode(...b.subarray(i,i+16384));
    return btoa(s).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
}
const decode=s=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0));
const aad=(m,pair)=>enc.encode(JSON.stringify([pair,m.sender,m.id,m.gate,m.opens]));
const aes=key=>crypto.subtle.importKey("raw",bytes(key),"AES-GCM",false,["encrypt","decrypt"]);
async function seal(s,m,content){
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad(m,s.pair)},await aes(s.key),enc.encode(JSON.stringify(content)));
    return base64(new Uint8Array([...iv,...new Uint8Array(ct)]));
}
async function open(s,m){
    const b=decode(m.box);
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12),additionalData:aad(m,s.pair)},await aes(s.key),b.slice(12))));
}
export function transport(url){
    return async body=>{
        if(!/^https:\/\//.test(url))throw Error("unconfigured");
        const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),15000);
        try{
            const res=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body),
                redirect:"error",referrerPolicy:"no-referrer",credentials:"omit",cache:"no-store",signal:ac.signal});
            if(!res.ok)throw Error(res.status===403?"denied":"offline");
            return await res.json();
        }finally{clearTimeout(timer)}
    };
}
export async function deviceStore(){
    const db=await new Promise((resolve,reject)=>{
        const request=indexedDB.open("pocket-together-v1",1);
        request.onupgradeneeded=()=>{request.result.createObjectStore("link");request.result.createObjectStore("mail");request.result.createObjectStore("photos")};
        request.onsuccess=()=>resolve(request.result);
        request.onerror=()=>reject(request.error);
    });
    return {
        load:()=>new Promise((ok,no)=>{
            const tx=db.transaction(["link","mail"]);
            const state=tx.objectStore("link").get(1),book=tx.objectStore("link").get(2),mail=tx.objectStore("mail").getAll();
            tx.oncomplete=()=>ok([state.result,mail.result,book.result]);tx.onabort=()=>no(tx.error);
        }),
        photo:seq=>new Promise((ok,no)=>{
            const req=db.transaction("photos").objectStore("photos").get(seq);
            req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);
        }),
        save:(before,after,items=[],photos=[],book=null)=>new Promise((ok,no)=>{
            const tx=db.transaction(["link","mail","photos"],"readwrite"),link=tx.objectStore("link"),mail=tx.objectStore("mail");
            const read=link.get(1);
            read.onsuccess=()=>{
                if(read.result?.rev!==before?.rev){tx.abort();return}
                // The book of coins and presents outlives the pair: it is what the game save is checked against.
                if(book)link.put(book,2);
                const gallery=tx.objectStore("photos");
                if(!after||after.removing){gallery.clear();mail.clear()}
                if(!after){link.delete(1);return}
                link.put(after,1);
                for(const x of photos)gallery.put(x,x.seq);
                for(const x of items)mail.put(x,x.seq);
            };
            tx.oncomplete=()=>ok();tx.onabort=()=>no(Error("storage"));
        })
    };
}
const WEEK=7*86400000;
const initial=(role,pair,key)=>({pair,key,role,secret:random(32),state:"waiting",cursor:0,pending:[],queue:[],prefs:{}});
export class Link {
    constructor(store,send){
        this.store=store;
        this.send=send;
        this.mail=[];
        this.book={};
        this.tail=Promise.resolve();
    }
    async init(){
        const [state,items,book]=await this.store.load();
        this.state=state;this.book=book||{};
        if(state && !state.removing)this.mail=await this.read(items);
        return this;
    }
    async read(items){
        const out=[];
        for(const m of items){
            try{out.push({seq:m.seq,mine:m.sender===this.state.role,id:m.id,opens:m.opens,data:await open(this.state,m)})}
            catch{throw Error("integrity")}
        }
        return out;
    }
    run(fn){
        const job=this.tail.then(fn);
        this.tail=job.catch(()=>{});
        return job;
    }
    async photo(seq){
        const s=this.state,m=await this.store.photo(seq);
        if(!m||s.pair!==this.state?.pair)throw Error("unlinked");
        const data=await open(s,m);
        if(data.type!=="photo")throw Error("integrity");
        return data.src;
    }
    async save(next,items=[],photos=[],entries=null){
        const data=next?{...next,rev:random(12)}:undefined;
        const lost=this.linked&&(!data||data.removing)?this.refunds():{};
        const book={...entries,...lost,...this.book};
        const changed=Object.keys(book).length!==Object.keys(this.book).length;
        await this.store.save(this.state,data,items,photos,changed?book:null);
        this.state=data;this.book=book;
        if(!data||data.removing)this.mail=[];
    }
    // Every coin or present that crosses between phones is written here once, by id, together with
    // the post itself. The game applies what its save does not have yet: nothing is lost or repeated.
    //   s<id> left this phone · r<id> received · b<id> came back
    opened(id){return this.mail.some(x=>!x.mine&&x.data?.type==="opened"&&x.data.ref===id)}
    // When the pair ends, what nobody opened returns to whoever paid for it.
    refunds(){
        const out={};
        for(const [key,e] of Object.entries(this.book)){
            const id=key.slice(1);
            if(key[0]==="s"&&e.pair===this.state.pair&&e.coins&&!this.opened(id))out["b"+id]={coins:-e.coins,at:Date.now()};
        }
        return out;
    }
    get waiting(){
        return Object.entries(this.book).filter(([key,e])=>key[0]==="s"&&e.pair===this.state?.pair&&!this.book["b"+key.slice(1)]&&!this.opened(key.slice(1)))
            .map(([key,e])=>({id:key.slice(1),...e}));
    }
    // Asks the server to settle posts. entry(state,id) is what the book writes for each one.
    settle(claims,entry){
        return this.run(async()=>{
            if(!this.linked)throw Error("unlinked");
            const s=this.state,res=await this.request("sync",{posts:[],cursor:s.cursor,pending:[],claims});
            if(res.state!=="linked")throw Error("offline");
            if(!Array.isArray(res.settled))throw Error("update");
            const entries={},states={};
            for(const {id,state} of res.settled){
                states[id]=state;
                const e=entry(state,id);
                if(e)Object.assign(entries,e);
            }
            await this.save({...s,v:res.v},[],[],entries);
            return states;
        });
    }
    // What was not opened in seven days comes home.
    async comeBack(now=Date.now()){
        const role=this.state?.role,late=this.linked?this.waiting.filter(e=>e.coins&&!this.state.queue.some(q=>q.id===e.id)&&now>=Math.max(e.at,e.opens||0)+WEEK).slice(0,12):[];
        if(!late.length)return;
        await this.settle(late.map(e=>({id:e.id,sender:role})),(state,id)=>{
            const coins=-late.find(e=>e.id===id).coins;
            if(state==="returned"||state==="gone")return {["b"+id]:{coins,at:now}};
            if(state==="opened")return {["b"+id]:{coins:0,at:now}};
        });
    }
    get linked(){return this.state?.state==="linked"&&!this.state.removing}
    get invitation(){
        const s=this.state;
        return s?.role==="a"&&!this.linked&&!s.removing?base64(bytes(s.pair+s.key)):"";
    }
    request(op,extra={}){
        const {pair,secret}=this.state;
        return this.send({pair,secret,op,...extra});
    }
    create(setup){
        return this.run(async()=>{
            if(this.state)throw Error("paired");
            await this.save(initial("a",random(16),random(32)));
            await this.handshake("create",{setup});
        });
    }
    join(code){
        return this.run(async()=>{
            if(this.state||!/^[\w-]{64}$/.test(code))throw Error("invite");
            const raw=hex(decode(code));
            const pin=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
            await this.save({...initial("b",raw.slice(0,32),raw.slice(32)),pin});
            await this.handshake("join",{proof:await hash(this.state.key+":"+pin)});
        });
    }
    approve(pin){
        return this.run(async()=>{
            if(this.state?.role!=="a"||!/^\d{6}$/.test(pin))throw Error("pin");
            await this.handshake("approve",{proof:await hash(this.state.key+":"+pin)});
            if(!this.linked)throw Error("pin");
        });
    }
    async handshake(op,body){
        let state;
        try{({state}=await this.request(op,body))}
        catch(e){
            if(e.message==="denied"&&!this.linked&&op!=="approve")await this.save(null);
            throw e;
        }
        if(state==="gone"){await this.save(null);throw Error("expired")}
        const next={...this.state,state};
        if(state==="linked")delete next.pin;
        await this.save(next);
    }
    prefs(fields){
        return this.run(()=>{
            if(this.linked)return this.save({...this.state,prefs:{...this.state.prefs,...fields}});
        });
    }
    enqueue(data,opens=0,entry=null,more=null){
        const pair=this.state?.pair;
        return this.run(async()=>{
            if(!this.linked||pair!==this.state.pair)throw Error("unlinked");
            const s=this.state;
            const once=["answer","gift","water","visit"].includes(data.type)?data.type+data.day:"";
            if(once&&(this.mail.some(x=>x.mine&&x.data.type+x.data.day===once)||s.queue.some(x=>x.once===once||x[data.type]===data.day)))throw Error("daily");
            const gate=data.type==="answer"?await hash([s.key,data.day,data.q].join(":")):"";
            const m={id:random(16),sender:s.role,gate,opens};
            m.box=await seal(s,m,data);
            if(m.box.length>340000)throw Error("large");
            if(once)m.once=once;
            await this.save({...s,queue:[...s.queue,m]},[],[],{...more,...entry&&{["s"+m.id]:{...entry,pair:s.pair,opens,at:Date.now()}}});
            return m.id;
        });
    }
    leave(){
        return this.run(async()=>{
            if(!this.state)return;
            const {pair,secret}=this.state;
            await this.save({pair,secret,removing:true,queue:[],prefs:{}});
        });
    }
    sync(){
        if(this.syncing)return this.syncing;
        this.syncing=this.run(async()=>{
            if(!this.state)return;
            if(this.state.removing){
                const res=await this.request("leave");
                if(res.state==="gone")await this.save(null);
                return;
            }
            if(!this.linked)return this.handshake("status",{});
            for(let i=0;i<10;i++){
                const s=this.state,posts=[];
                let size=0;
                for(const {id,box,gate,opens} of s.queue){
                    if(size+box.length>400000||posts.length>=12)break;
                    posts.push({id,box,gate,opens});size+=box.length;
                }
                const pending=s.pending.slice(0,6);
                const res=await this.request("sync",{posts,cursor:s.cursor,pending});
                if(res.state==="gone"){await this.save(null);return}
                if(res.state!=="linked"||res.cursor<s.cursor)throw Error("offline");
                const incoming=await this.read(res.posts);
                // Keep the encrypted JPEG out of the mailbox index loaded at every game start.
                const gallery=[],index=[...res.posts];
                if(this.store.photo)for(const [i,x] of incoming.entries()){
                    if(x.data?.type!=="photo")continue;
                    const m=res.posts[i];
                    gallery.push(m);
                    x.data={type:"photo",day:x.data.day};
                    index[i]={...m,box:await seal(s,m,x.data)};
                }
                const queue=s.queue.slice(posts.length);
                await this.save({...s,v:res.v||1,queue,cursor:res.cursor,pending:[...s.pending.slice(6),...res.locked]},index,gallery);
                this.mail.push(...incoming);
                this.mail.sort((a,b)=>a.seq-b.seq);
                if(!res.more&&!queue.length)break;
            }
        }).finally(()=>this.syncing=null);
        return this.syncing;
    }
}
