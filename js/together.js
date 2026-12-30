import { Link, deviceStore, transport } from "./togetherLink.js";
import { preguntaPorId, preguntaCompartida } from "./preguntas.js";
import { semana } from "./minijuegos.js";
import { claveDelDiaLogico } from "./diario.js";

const URL_RELAY = "https://lqkhiebszrwouaeickdf.supabase.co/functions/v1/together";
const gifts = {arepa:"Arepa",osmanto:"Osmanthus cake",longjing:"Longjing tea"};
const games = {snack:"Snack Rain",torre:"Steamer Stack",faroles:"Lanterns",tejo:"Tejo",rana:"Rana",pesca:"Fishing",bar:"Bar recipes"};
const tabs = ["Mail","Today","Memories","Games","Privacy"];
const num = v => Number.isSafeInteger(v)&&v>=0?v:0;
const valid = d => typeof d?.day==="string" && /^\d{4}-\d{2}-\d{2}$/.test(d.day) && typeof d.type==="string";
const latest = (rows,type,mine) => rows.findLast(x=>x.mine===mine&&x.data.type===type)?.data;
export function steps(rows){
    const byDay = new Map();
    for(const {mine,data:d} of rows) if(d.type==="steps") byDay.set(d.day+mine,num(d.n));
    return [true,false].map(mine=>[...byDay].reduce((a,[k,v])=>a+(k.endsWith(String(mine))?v:0),0));
}
export function challenge(rows,day){
    const start=semana(day);
    const week=rows.filter(x=>x.data.type==="round"&&Object.hasOwn(games,x.data.game)&&semana(x.data.day)===start);
    const field=["game","day"][Math.floor(Date.parse(start)/604800000)%2];
    return {goal:field==="game"?"Play 3 different games each":"Play on 3 different days each",
        counts:[true,false].map(m=>new Set(week.filter(x=>x.mine===m).map(x=>x.data[field])).size)};
}
function el(root,tag,text,cls){
    const node=document.createElement(tag);
    if(text!=null)node.textContent=String(text);
    if(cls)node.className=cls;
    root.append(node);
    return node;
}
function field(root,placeholder,multi=false){
    const n=el(root,multi?"textarea":"input");
    n.placeholder=placeholder;n.setAttribute("aria-label",placeholder);
    n.autocomplete="off";n.spellcheck=false;n.autocapitalize="off";
    n.maxLength=multi?1200:200;
    return n;
}
async function photoCopy(src){
    const im=new Image(); im.src=src;await im.decode();
    const scale=Math.min(1,480/Math.max(im.width,im.height));
    const c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    return c.toDataURL("image/jpeg",.78);
}
const errors={empty:"Write a note first.",daily:"Already sent today.",large:"This photo is too big.",expired:"Invitation expired or closed.",invite:"Check the invitation.",
    denied:"Check the code or link. Only two phones can join.",pin:"Check the six digits.",storage:"Storage changed. Reopen the app.",integrity:"Could not verify the mail. Sync stopped."};
export class Together {
    constructor(api,send=transport(URL_RELAY)){
        this.api=api;
        this.tab="Mail";
        this.ready=deviceStore().then(store=>new Link(store,send).init()).then(link=>{
            this.link=link;
            const tick=()=>{if(!document.hidden&&link.state&&!this.busy)this.sync()};
            window.addEventListener("online",tick);
            document.addEventListener("visibilitychange",tick);
            setInterval(tick,60000);tick();
        }).catch(()=>{this.error="Private storage unavailable. Reopen the app."});
    }
    question(day){
        return this.link?.linked&&day===claveDelDiaLogico()?preguntaCompartida(this.link.state.pair,day):null;
    }
    async pause(){
        await this.ready;
        if(this.link?.linked)await this.link.prefs({steps:false,records:false,round:false,look:false});
    }
    auto(type,details){
        if(!this.link?.linked||!this.link.state.prefs[type])return;
        this.post(type,details).catch(()=>this.api.notice("Together could not save this update."));
    }
    async post(type,details={},opens=0){
        await this.link.enqueue({type,day:claveDelDiaLogico(),...details},opens);
        this.status="Saved on this phone. Waiting to sync.";
        void this.sync();
    }
    async sync(){
        if(!this.link?.state)return;
        const before=this.link.state.state, count=this.link.mail.length;
        try{
            await this.link.sync();
            this.status=this.link.state?.queue.length?"Waiting to send":"Up to date";
            if(this.link.mail.length>count&&this.link.mail.slice(count).some(x=>!x.mine&&["heart","letter","message","gift","capsule","answer","photo","memory"].includes(x.data?.type)))
                this.api.notice("New mail in Together ♥");
        }catch(e){this.status=errors[e.message]||"Offline · will retry"}
        if(!this.link.state)this.draft="";
        if(!this.dialog?.open)return;
        const changed=this.link.mail.length!==count;
        const draft=this.dialog.querySelector("textarea")?.value;
        if(before!==this.link.state?.state||(changed&&!draft&&!this.busy&&!this.dialog.querySelector(".tg-strip .selected")))this.render();
        else this.note.textContent=changed&&!this.busy?"Mail updated · tap Sync to refresh":this.status;
    }
    async open(){
        await this.ready;
        if(!this.link){
            const target=document.querySelector("#btn-together small");
            if(target)target.textContent=this.error;
            return;
        }
        if(!this.dialog){
            this.dialog=el(document.body,"dialog",null,"tg");
            this.dialog.setAttribute("aria-label","Together");
            this.dialog.onclose=()=>{this.dialog.replaceChildren();this.confirm=false};
        }
        this.tab="Mail";
        this.render();this.dialog.showModal();
    }
    button(root,title,action,cls=""){
        const b=el(root,"button",title,cls); b.type="button";
        b.onclick=async()=>{
            if(this.busy)return;
            this.busy=true;b.disabled=true;
            try{await action();if(this.dialog.open)this.render()}
            catch(e){this.note.textContent=errors[e.message]||"Could not finish. Check connection and retry.";
                if(this.dialog.open&&(!this.link.state||this.formState!==this.link.state.state)){
                    this.status=this.note.textContent;this.render();
                }}
            finally{this.busy=false;b.disabled=false}
        };
        return b;
    }
    render(){
        const link=this.link,s=link.state,box=this.dialog;
        this.formState=s?.state;
        box.replaceChildren();
        const top=el(box,"header");
        el(top,"strong","Together ♥");
        this.note=el(top,"small",this.status||"Private · two phones");
        this.note.setAttribute("role","status");
        if(s)this.button(top,"Sync",()=>this.sync());
        const close=el(top,"button","Close");
        close.type="button";
        close.onclick=()=>box.close();
        if(link.linked){
            const nav=el(box,"nav");
            for(const tab of tabs)this.button(nav,tab,()=>{this.tab=tab;this.confirm=false},tab===this.tab?"selected":"");
        }
        const body=el(box,"section");
        if(s?.queue?.length)el(body,"small",s.queue.length+" waiting to send · saved on this phone");
        if(!s){
            this.draft="";
            el(body,"h3","Two phones, two separate games");
            el(body,"p","Share only what you choose. No previous diary, photos or game saves are sent. Keep codes private. Losing browser data can lose access.");
            const a=el(body,"article"),b=el(body,"article");
            el(a,"b","First phone");
            el(a,"small","Use a private activation code from the owner. It expires in 30 minutes.");
            const setup=field(a,"Private activation code");setup.type="password";
            this.button(a,"Create invite",()=>link.create(setup.value.trim()));
            el(b,"b","Second phone");
            const code=field(b,"Invitation from your partner");code.type="password";
            this.button(b,"Join",()=>link.join(code.value.trim()));
            return;
        }
        if(s.removing){el(body,"p","Local mail cleared. Connect to finish deleting the shared mailbox.");return}
        if(!link.linked){
            if(s.role==="a"){
                el(body,"p","Pass this private invitation directly to your partner within 10 minutes. It contains your encryption key. Never post it online.");
                const code=field(body,"Private invitation");code.value=link.invitation;code.readOnly=true;code.onclick=()=>code.select();
                if(navigator.clipboard)this.button(body,"Copy invitation",async()=>{await navigator.clipboard.writeText(code.value);this.status="Copied · share privately"});
                el(body,"p","Verify the number on their phone in person.");
                const pin=field(body,"Six digits");pin.inputMode="numeric";pin.maxLength=6;
                this.button(body,"Confirm pair",()=>link.approve(pin.value.trim()));
            }else{
                el(body,"h3","Show your partner · "+s.pin);
                el(body,"p","After they confirm on the first phone, tap Sync.");
            }
            this.button(body,"Cancel pairing",async()=>{await link.leave();await this.sync()});
            return;
        }
        const day=claveDelDiaLogico(),rows=link.mail.filter(x=>valid(x.data));
        if(this.tab==="Privacy")return this.privacy(body,s);
        if(this.tab==="Games")return this.games(body,day,rows);
        if(this.tab==="Today")return this.today(body,day,rows.filter(x=>x.data.day===day));
        if(this.tab==="Memories")return this.memories(body,day,rows);
        this.mail(body,rows);
    }
    privacy(body,s){
        el(body,"h3","Automatic sharing");
        el(body,"p","Only future updates. Photos, diary entries and answers always need a tap.");
        for(const [type,label] of Object.entries({steps:"Daily step totals",look:"Outfit changes",records:"Best scores after play",round:"Game and date for weekly goals"})){
            this.button(body,label+(s.prefs[type]?" · On":" · Off"),()=>this.link.prefs({[type]:!s.prefs[type]}),s.prefs[type]?"selected":"");
        }
        el(body,"p","Mail is encrypted on these devices. The server sees timing, sizes and pairing metadata. Anyone with access to an unlocked phone may read mail. Keep both devices safe. Backups do not restore this mailbox.");
        el(body,"p","Unlink deletes both partners’ shared mailbox on the server when online. The other phone clears on its next sync. Copies already saved elsewhere remain. Your individual games stay intact.");
        this.button(body,this.confirm?"Delete shared mailbox for both":"Unlink phones",async()=>{
            if(!this.confirm){this.confirm=true;return}
            await this.link.leave();this.confirm=false;await this.sync();
        });
        if(this.confirm)this.button(body,"Keep paired",()=>this.confirm=false);
    }
    mail(body,rows){
        const card=el(body,"article"),text=field(card,"A note for you…",true);
        text.value=this.draft||"";
        text.oninput=()=>this.draft=text.value;
        const send=async(type,opens=0)=>{
            const message=text.value.trim();
            if(!message)throw Error("empty");
            await this.post(type,{text:message},opens);
            this.draft="";
        };
        this.button(card,"♥",()=>this.post("heart"));
        this.button(card,"Message",()=>send("message"));
        this.button(card,"Letter",()=>send("letter"));
        this.button(card,"Open in 7 days",()=>send("capsule",Date.now()+7*86400000));
        const giftsBox=el(body,"article");
        el(giftsBox,"b","One free treat a day");
        for(const [item,name] of Object.entries(gifts)){
            const b=this.button(giftsBox,name,()=>this.post("gift",{item}));
            const im=el(b,"img");im.alt="";im.src="assets/tienda/comida_"+item+".png";
        }
        const looks=el(body,"article");
        for(const mine of [true,false]){
            const d=latest(rows,"look",mine);
            if(d)this.api.portrait(looks,d);
        }
        this.button(looks,"Share my outfit",()=>this.post("look",this.api.look()));
        this.list(body,rows.filter(x=>["letter","message","heart","gift","capsule"].includes(x.data.type)));
    }
    today(body,day,rows){
        const [a,b]=steps(rows);
        el(body,"h3",day+" · "+(a+b).toLocaleString("en-US")+" steps together");
        el(body,"p","Me "+a+"  +  You "+b+" · Shared totals only");
        const n=this.api.steps(day);
        if(n)this.button(body,"Share my "+n+" steps",()=>this.post("steps",{day,n}));
        const q=this.api.answer(day),card=el(body,"article");
        el(card,"b","Tonight’s question");
        if(!q)el(card,"p","Answer in your usual notebook first. You decide whether to share it here.");
        else if(q.id!==this.question(day))el(card,"p","Your existing question stays private. Start together tomorrow.");
        else if(!latest(rows,"answer",true)){
            el(card,"p",q.pregunta.texto);
            const answer={q:q.id,choice:q.respuesta,text:q.nota,day};
            el(card,"p",this.answerText(answer,true));
            this.button(card,"Share this answer",()=>this.post("answer",answer));
        }
        el(card,"small","You’ll see each other’s answers only after both share. Sent answers are final.");
        const note=this.api.memory(day);
        if(note){
            const article=el(body,"article");
            el(article,"b","Diary excerpt · edit before sharing");
            const excerpt=field(article,"Select a memory",true);excerpt.value=note.slice(0,1200);
            this.button(article,"Share this text",()=>excerpt.value.trim()?this.post("memory",{day,text:excerpt.value.trim()}):Promise.reject(Error()));
        }
        const photos=this.api.photos(day);
        if(photos.length){
            const gallery=el(body,"article");
            el(gallery,"b","Photo of the day · choose one");
            let selected;
            const share=this.button(gallery,"Send selected copy",async()=>this.post("photo",{day,src:await photoCopy(selected)}));
            share.disabled=true;
            const strip=el(gallery,"div",null,"tg-strip");
            for(const src of photos){
                const b=el(strip,"button"),img=el(b,"img");img.src=src;img.alt="Pick photo";img.loading="lazy";
                b.onclick=()=>{strip.querySelector(".selected")?.classList.remove("selected");b.classList.add("selected");selected=src;share.disabled=false};
            }
        }else el(body,"p","Take a photo today to choose a copy to share.");
        this.list(body,rows.filter(x=>["answer","photo","memory"].includes(x.data.type)));
    }
    answerText(d,mine){
        const choices={yo:mine?"Me":"You",vos:mine?"You":"Me",ambos:"Both ♥"};
        return [Object.hasOwn(choices,d.choice)?choices[d.choice]:"",typeof d.text==="string"?d.text:""].filter(Boolean).join(" · ");
    }
    memories(body,day,rows){
        const options=el(body,"select");options.setAttribute("aria-label","Month");
        for(const month of new Set([day.slice(0,7),...rows.map(x=>x.data.day.slice(0,7)).sort().reverse()]))el(options,"option",month);
        options.value=this.month||day.slice(0,7);
        options.onchange=()=>{this.month=options.value;this.render()};
        const month=rows.filter(x=>x.data.day.startsWith(options.value)),[a,b]=steps(month);
        const count=t=>month.filter(x=>x.data.type===t).length;
        el(body,"h3",(a+b).toLocaleString("en-US")+" steps · "+count("photo")+" photos · "+count("answer")+" answers");
        this.list(body,month.filter(x=>["answer","memory","photo","letter","capsule"].includes(x.data.type)));
    }
    games(body,day,rows){
        const {goal,counts}=challenge(rows,day);
        el(body,"h3",goal+(counts.every(n=>n>=3)?" ♥ Done!":""));
        el(body,"p","This week · Me "+counts[0]+"/3 · You "+counts[1]+"/3 · Resets Monday");
        const enabled=this.link.state.prefs.round;
        this.button(body,enabled?"Stop sharing rounds":"Join · share game and date",()=>this.link.prefs({round:!enabled}));
        const mine=this.api.records(),theirs=latest(rows,"records",false)?.scores;
        const table=el(body,"table"),head=el(table,"tr");
        for(const name of ["All-time best","Me","Partner"])el(head,"th",name);
        for(const [id,name] of Object.entries(games)){
            const tr=el(table,"tr");
            for(const value of [name,num(mine[id]),theirs?num(theirs[id]):"—"])el(tr,"td",value);
        }
        this.button(body,"Share my records",()=>this.post("records",{scores:mine}));
    }
    list(body,rows){
        if(!rows.length)el(body,"p","Nothing shared here yet.");
        for(const {id,seq,data:d,mine} of rows.slice().reverse()){
            const card=el(body,"article",null,mine?"mine":"");
            el(card,"small",(mine?"Me":"You")+" · "+d.day+" · "+d.type);
            if(d.type==="heart")el(card,"h3","♥");
            else if(d.type==="gift"&&typeof d.item==="string"&&Object.hasOwn(gifts,d.item)){
                el(card,"b",gifts[d.item]);
                if(!mine){
                    if(this.api.claimed(id))el(card,"small","Received ♥");
                    else this.button(card,"Accept gift",()=>this.api.claim(id,d.item));
                }
            }else if(d.type==="photo"){
                const img=el(card,"img",null,"tg-photo");img.alt="Shared memory";img.loading="lazy";
                this.link.photo(seq).then(src=>{
                    if(img.isConnected&&typeof src==="string"&&/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(src))img.src=src;
                }).catch(()=>img.alt="Photo unavailable");
            }else if(d.type==="answer"){
                el(card,"b",preguntaPorId(d.q)?.texto);
                el(card,"p",this.answerText(d,mine));
            }else if(typeof d.text==="string")el(card,"p",d.text.slice(0,1200));
        }
    }
}
