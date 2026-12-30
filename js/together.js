import {howButton} from "./togetherHow.js";
import { Link, deviceStore, transport } from "./togetherLink.js";
import { preguntaPorId, preguntaCompartida } from "./preguntas.js";
import { semana } from "./minijuegos.js";
import { claveDelDiaLogico } from "./diario.js";
import { el, field, art, nice, monthName } from "./togetherUi.js";
import { pages } from "./togetherPages.js";
import { tree, trip, wishes, clock, whole as num } from "./togetherLogic.js";

const URL_RELAY = "https://lqkhiebszrwouaeickdf.supabase.co/functions/v1/together";
const gifts = {arepa:"Arepa",osmanto:"Osmanthus cake",longjing:"Longjing tea"};
const games = {snack:"Snack Rain",torre:"Steamer Stack",faroles:"Lanterns",tejo:"Tejo",rana:"Rana",pesca:"Fishing",bar:"Bar recipes"};
const MAIL = ["letter","message","heart","gift","capsule"], KEPT = ["answer","photo","memory"];
// Each card of the main page hangs from a thread. New sections go here: [name, drawing, what it is].
const SECTIONS = [
    [["Mail","mail","Letters & treats"],["Envelopes","envelopes","Send lucky coins"],["Gifts","gifts","With a bow"],["Drawings","drawings","Draw for me"],["Open when","openwhen","Sealed letters"]],
    [["Today","today","Steps & question"],["Our tree","tree","Water it together"],["Two skies","skies","Your time, mine"],["Visits","visits","Knock, knock"],["Games","games","This week’s goal"]],
    [["Our trip","trip","Steps become cities"],["Wish jar","jar","Plans for two"],["Memories","memories","All you shared"],["Our months","months","Our little books"]]
];
const PAGES = {Envelopes:"envelopes",Gifts:"gifts",Drawings:"drawings","Open when":"openwhen","Our tree":"tree","Two skies":"skies",Visits:"visits","Our trip":"trip","Wish jar":"jar"};
// What counts as new in each section.
const NEWS = {Mail:MAIL,Memories:KEPT,Envelopes:["envelope"],Gifts:["present","want"],Drawings:["drawing"],"Open when":["openwhen"],Visits:["visit"],"Wish jar":["wish","wishdone"]};
const NAMES = {letter:"Letter",message:"Note",heart:"A heart",gift:"A treat",capsule:"Time capsule",answer:"Tonight’s question",photo:"Photo",memory:"Diary page",wishdone:"A wish came true",openwhen:"Open when…"};
const ARRIVED = {envelope:"A red envelope for you ♥",present:"There’s a present for you ♥",drawing:"A new drawing for you ♥",openwhen:"A sealed letter arrived ♥",want:"Something new on their wishlist ♥",wish:"A new wish in our jar ♥",wishdone:"One of our wishes came true ♥",water:"They watered our tree ♥",opened:"They opened what you sent ♥"};
const SEEN = "together_visto", ROOM = "together_cuarto";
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
async function photoCopy(src){
    const im=new Image(); im.src=src;await im.decode();
    const scale=Math.min(1,480/Math.max(im.width,im.height));
    const c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    return c.toDataURL("image/jpeg",.78);
}
const errors={empty:"Write something first.",coins:"Not enough coins yet.",blank:"Draw something first.",date:"Pick a day first.",gift:"Already picked up.",update:"The shared mailbox needs its update before it can carry coins and presents.",daily:"Already sent today.",large:"This photo is too big.",expired:"Invitation expired or closed.",invite:"Check the invitation.",
    denied:"Check the code or link. Only two phones can join.",pin:"Check the six digits.",storage:"Storage changed. Reopen the app.",integrity:"Could not verify the mail. Sync stopped."};
export class Together {
    constructor(api,send=transport(URL_RELAY)){
        this.api=api;
        this.tab="Home";
        this.errors=errors;
        this.ready=deviceStore().then(store=>new Link(store,send).init()).then(link=>{
            this.link=link;
            this.api.book(link.book);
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
        if(this.link?.linked)await this.link.prefs({steps:false,records:false,round:false,look:false,clock:false});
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
    get visible(){return !!this.root?.isConnected}
    get rows(){return this.link?.mail.filter(x=>valid(x.data))||[]}
    async sync(){
        if(!this.link?.state)return;
        const before=this.link.state.state, count=this.link.mail.length;
        try{
            await this.link.sync();
            await this.link.comeBack().catch(()=>{});
            this.status=this.link.state?.queue.length?"Waiting to send":"Up to date";
            this.news(count);
            this.keepClock();
        }catch(e){this.status=errors[e.message]||"Offline · will retry"}
        if(!this.link.state)this.draft="";
        this.api.book(this.link.book);
        if(this.link.mail.length!==count){this.api.badge?.();this.api.room()}
        if(!this.visible)return;
        const changed=this.link.mail.length!==count;
        const draft=[...this.root.querySelectorAll("textarea,input:not([readonly])")].some(n=>n.value);
        if(before!==this.link.state?.state||(changed&&!this.beating&&!draft&&!this.busy&&!this.root.querySelector(".tg-strip .selected")))this.render();
        else if(this.note&&!this.beating)this.note.textContent=changed&&!this.busy?"Mail updated · tap Sync to refresh":this.status;
    }
    news(count){
        const fresh=this.link.mail.slice(count).filter(x=>!x.mine).map(x=>x.data?.type);
        const special=Object.keys(ARRIVED).find(t=>fresh.includes(t));
        // Hearts and visits have their own moment in the room.
        if(special)this.api.notice(ARRIVED[special]);
        else if(fresh.some(t=>t!=="heart"&&[...MAIL,...KEPT].includes(t)))this.api.notice("New mail in Together ♥");
    }
    // Travelling changes the clock they see, only while sharing it is on.
    keepClock(){
        if(!this.link.linked||!this.link.state.prefs.clock)return;
        const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
        if(this.zone===tz||latest(this.rows,"clock",true)?.tz===tz)return;
        this.zone=tz;this.post("clock",{tz}).catch(()=>{});
    }
    // What the room has not shown yet: hearts to fly and the last visit. Kept by position, without content.
    get inRoom(){
        const at=this.roomSeen(),fresh=this.link?.linked?this.rows.filter(x=>!x.mine):[];
        return {hearts:fresh.filter(x=>x.data.type==="heart"&&x.seq>num(at.h)).length,visit:fresh.findLast(x=>x.data.type==="visit"&&x.seq>num(at.v))||null};
    }
    roomSeen(){try{return JSON.parse(localStorage.getItem(ROOM))||{}}catch{return {}}}
    shownInRoom(what){
        try{localStorage.setItem(ROOM,JSON.stringify({...this.roomSeen(),[what]:Math.max(0,...this.rows.map(x=>x.seq))}))}catch{}
    }
    stepsOf(rows){return steps(rows)}
    // Counts, not positions: a time capsule arrives late but keeps its old place in the mailbox.
    theirs(section){
        const types=NEWS[section];
        return this.rows.filter(x=>!x.mine&&types.includes(x.data.type)).length;
    }
    seen(){
        try{return JSON.parse(localStorage.getItem(SEEN))||{}}catch{return {}}
    }
    unread(section){
        if(!this.link?.linked)return 0;
        if(!section)return Object.keys(NEWS).reduce((n,s)=>n+this.unread(s),0);
        return NEWS[section]?Math.max(0,this.theirs(section)-num(this.seen()[section])):0;
    }
    see(section){
        if(!NEWS[section])return;
        try{localStorage.setItem(SEEN,JSON.stringify({...this.seen(),[section]:this.theirs(section)}))}catch{}
        this.api.badge?.();
    }
    mount(root){
        this.root=root;this.tab="Home";this.confirm=false;
        // The space left by the notebook decides the layout, not the screen: a notch takes a lot of it.
        this.watching?.disconnect();
        const fit=()=>{const w=root.clientWidth;if(w)root.dataset.w=w<480?"s":w<632?"m":"l"};
        this.watching=new ResizeObserver(fit);this.watching.observe(root);fit();
        this.render();
        if(!this.link)this.ready.then(()=>{if(this.root===root&&this.visible)this.render()});
    }
    go(tab){
        this.tab=tab;this.confirm=false;
        this.api.sound?.(tab==="Home"?"tocar":"hoja");
        this.render();
        if(this.root.parentElement)this.root.parentElement.scrollTop=0;
    }
    button(root,title,action,cls=""){
        const b=el(root,"button",title,cls); b.type="button";
        b.onclick=async()=>{
            if(this.busy)return;
            this.busy=true;b.disabled=true;
            try{await action();if(this.visible)this.render()}
            catch(e){if(this.note)this.note.textContent=errors[e.message]||"Could not finish. Check connection and retry.";
                if(this.visible&&(!this.link.state||this.formState!==this.link.state.state)){
                    this.status=this.note?.textContent;this.render();
                }}
            finally{this.busy=false;b.disabled=false}
        };
        return b;
    }
    render(){
        const link=this.link,s=link?.state,box=this.root;
        this.formState=s?.state;
        box.replaceChildren();
        if(!link?.linked)this.tab="Home";
        box.dataset.page=this.tab;
        if(this.tab==="Home")return this.home(box,s);
        const top=el(box,"header",null,"tg-top");
        const back=el(top,"button",null,"tg-b tg-back");back.type="button";back.setAttribute("aria-label","Back to Together");
        art(back,"corazon");el(back,"span","Back");
        back.onclick=()=>this.go("Home");
        el(top,"h2",this.tab,"tg-title");
        howButton(top,this.tab,this.api.sound);
        this.statusLine(top);
        this.button(top,"Sync",()=>this.sync(),"tg-b");
        const body=el(box,"section",null,"tg-body tg-in-"+(PAGES[this.tab]||this.tab).toLowerCase());
        const day=claveDelDiaLogico(),rows=this.rows;
        this.see(this.tab);
        if(this.tab==="Privacy")return this.privacy(body,s);
        if(this.tab==="Games")return this.games(body,day,rows);
        if(this.tab==="Today")return this.today(body,day,rows.filter(x=>x.data.day===day));
        if(PAGES[this.tab])return this[PAGES[this.tab]](body,day,rows);
        if(this.tab==="Memories")return this.memories(body,day,rows);
        this.mail(body,rows);
    }
    statusLine(root){
        const waiting=this.link?.state?.queue?.length;
        this.note=el(root,"small",waiting?waiting+" waiting to send · saved on this phone":this.status||"Private · two phones","tg-note");
        this.note.setAttribute("role","status");
    }
    lake(box,linked){
        const lake=el(box,"div",null,"tg-lake"+(linked?" linked":""));
        for(const c of ["tg-lantern","tg-lantern two","tg-shine"])el(lake,"i",null,c).setAttribute("aria-hidden","true");
        const mine=this.api.look();
        // Until they share an outfit, the other friend keeps their place.
        const them=linked&&(latest(this.rows,"look",false)||{who:mine.who==="baozi"?"mantou":"baozi",outfit:{}});
        for(const [side,look] of [["me",mine],["you",them]]){
            if(!look)continue;
            const f=el(lake,"div",null,"tg-pet "+side);
            f.dataset.who=look.who;
            art(f,"sombra","tg-shadow");
            this.api.portrait(f,look,linked,side==="you"&&linked&&!!clock(latest(this.rows,"clock",false))?.asleep);
            el(f,"span",side==="me"?"Me":"You","tg-name");
        }
        const thread=el(lake,"div",null,"tg-thread");
        art(thread,linked?"hilo":"hilo_suelto");
        const sign=el(lake,"h2","Together","tg-sign");
        for(const c of ["a","b"])el(sign,"i",null,c).setAttribute("aria-hidden","true");
        return {lake,thread};
    }
    home(box,s){
        const link=this.link,linked=!!link?.linked,{lake,thread}=this.lake(box,linked);
        const table=el(box,"section",null,"tg-table");
        if(!linked){
            art(thread,"corazon_gris","tg-heart");
            this.statusLine(table);
            this.note.hidden=!this.status;
            howButton(el(lake,"div",null,"tg-tools"),"Pairing",this.api.sound);
            if(!link){el(table,"p",this.error||"Opening your mailbox…","tg-paper");return}
            return this.pairing(table,s);
        }
        const heart=el(thread,"button",null,"tg-heart");heart.type="button";
        heart.setAttribute("aria-label","Send a heart");
        art(heart,"corazon");
        heart.onclick=()=>this.sendHeart(thread);
        const news=this.unread("Mail");
        if(news){
            const mail=el(thread,"button",null,"tg-flying");mail.type="button";
            mail.setAttribute("aria-label",news+" new in Mail");
            art(mail,"sobre");
            mail.onclick=()=>this.go("Mail");
        }
        const tools=el(lake,"div",null,"tg-tools");
        this.statusLine(tools);
        howButton(tools,"Home",this.api.sound);
        const key=el(tools,"button",null,"tg-b tg-key");key.type="button";key.setAttribute("aria-label","Privacy");
        art(key,"llave");key.onclick=()=>this.go("Privacy");
        const day=claveDelDiaLogico(),rows=this.rows,today=rows.filter(x=>x.data.day===day);
        const [a,b]=steps(today),{counts}=challenge(rows,day),kept=rows.filter(x=>KEPT.includes(x.data.type)).length;
        const t=tree(rows,day),way=trip(steps(rows).reduce((x,y)=>x+y)),stars=wishes(rows).filter(w=>!w.done).length;
        const sky=clock(latest(rows,"clock",false)),fresh=n=>n+" new ♥";
        const line={Today:a+b?(a+b).toLocaleString("en-US")+" steps today":"",Memories:kept?kept+(kept===1?" memory":" memories"):"",
            Games:"Me "+Math.min(3,counts[0])+"/3 · You "+Math.min(3,counts[1])+"/3","Our tree":t.me?t.you?"Both watered it ♥":"Waiting for you":t.you?"Your turn today":"",
            "Two skies":sky?"It’s "+sky.time+" there":"","Our trip":way.next?way.at||way.km?"Next: "+way.next.name:"":"The whole way ♥","Wish jar":stars?stars+(stars===1?" wish":" wishes"):""};
        for(const group of SECTIONS){
            const cards=el(table,"div",null,"tg-cards");cards.style.setProperty("--n",group.length);
            for(const [name,picture,about] of group){
                const card=el(cards,"button",null,"tg-card");card.type="button";card.dataset.go=name;
                art(card,"pinza","tg-clip");
                art(card,picture,"tg-art");
                el(card,"b",name);
                const n=this.unread(name);
                el(card,"small",n?fresh(n):line[name]||about);
                if(n)el(card,"span",n>9?"9+":n,"tg-count");
                card.onclick=()=>name==="Our months"?this.api.months():this.go(name);
            }
        }
        if(sky){
            const tag=lake.querySelector(".tg-pet.you .tg-name");
            tag.textContent="You · "+sky.time;
            if(sky.asleep)el(lake.querySelector(".tg-pet.you"),"span","z Z z","tg-zzz");
        }
    }
    async sendHeart(thread){
        if(this.beating)return;
        this.beating=true;
        try{
            await this.post("heart");
            this.api.sound?.("mimo");
            const h=art(thread,"corazon","tg-sent");
            thread.classList.add("beat");
            this.note.textContent="Heart sent ♥";
            setTimeout(()=>{h.remove();thread.classList.remove("beat")},1800);
        }catch(e){this.note.textContent=errors[e.message]||"Could not save this heart."}
        // The page waits for the heart to arrive before it repaints.
        setTimeout(()=>{this.beating=false;if(this.visible&&this.tab==="Home"&&!this.busy)this.render()},2500);
    }
    pairing(body,s){
        const link=this.link;
        if(!s){
            this.draft="";
            el(body,"p","Two phones, one thread. Your games stay separate and you share only what you choose.","tg-foot");
            const two=el(body,"div",null,"tg-two");
            const a=el(two,"article",null,"tg-paper"),b=el(two,"article",null,"tg-paper");
            el(a,"b","First phone");
            el(a,"small","Use the private activation code (30 min).");
            const setup=field(a,"Private activation code");setup.type="password";
            this.button(a,"Create invite",()=>link.create(setup.value.trim()),"tg-b main");
            el(b,"b","Second phone");
            el(b,"small","Paste the invitation from your partner.");
            const code=field(b,"Invitation from your partner");code.type="password";
            this.button(b,"Join",()=>link.join(code.value.trim()),"tg-b main");
            el(body,"small","No diary, photos or saves are sent on their own. Keep codes private. Clearing browser data can lose access.","tg-foot");
            return;
        }
        const card=el(body,"article",null,"tg-paper tg-wait");
        if(s.removing){el(card,"p","Local mail cleared. Connect to finish deleting the shared mailbox.");
            this.button(card,"Sync",()=>this.sync(),"tg-b");return}
        if(s.role==="a"){
            const two=el(card,"div",null,"tg-two"),a=el(two,"div"),b=el(two,"div");
            el(a,"b","1 · Pass the invitation");
            el(a,"small","Give it directly to your partner within 10 minutes. It holds your encryption key: never post it online.");
            const code=field(a,"Private invitation");code.value=link.invitation;code.readOnly=true;code.onclick=()=>code.select();
            if(navigator.clipboard)this.button(a,"Copy invitation",async()=>{await navigator.clipboard.writeText(code.value);this.status="Copied · share privately"},"tg-b");
            el(b,"b","2 · Tie the thread");
            el(b,"small","Type the number you see on their phone. Check it in person.");
            const pin=field(b,"Six digits");pin.inputMode="numeric";pin.maxLength=6;
            this.button(b,"Confirm pair",()=>link.approve(pin.value.trim()),"tg-b main");
        }else{
            el(card,"b","Show your partner this number");
            el(card,"div",s.pin,"tg-pin");
            el(card,"small","After they confirm on the first phone, tap Sync.");
            this.button(card,"Sync",()=>this.sync(),"tg-b main");
        }
        this.button(card,"Cancel pairing",async()=>{await link.leave();await this.sync()},"tg-b quiet");
    }
    privacy(body,s){
        const card=el(body,"article",null,"tg-paper");
        el(card,"h3","Automatic sharing");
        el(card,"p","Only future updates. Photos, diary entries and answers always need a tap.");
        for(const [type,label] of Object.entries({steps:"Daily step totals",look:"Outfit changes",records:"Best scores after play",round:"Game and date for weekly goals",clock:"My local time (time zone only)"})){
            const on=!!s.prefs[type];
            const b=this.button(card,"",async()=>{
                await this.link.prefs({[type]:!on});
                if(type==="clock")await this.post("clock",{tz:on?"":Intl.DateTimeFormat().resolvedOptions().timeZone});
            },"tg-switch");
            b.setAttribute("role","switch");b.setAttribute("aria-checked",on);
            el(b,"span",label);
            el(el(b,"span",null,"aj-llave"+(on?" on":"")),"i");
        }
        const safe=el(body,"article",null,"tg-paper");
        el(safe,"h3","Your mailbox");
        el(safe,"p","Mail is encrypted on these devices. The server sees timing, sizes and pairing metadata. Anyone with access to an unlocked phone may read mail. Keep both devices safe. Backups do not restore this mailbox.");
        el(safe,"p","Unlink deletes both partners’ shared mailbox on the server when online. The other phone clears on its next sync. Copies already saved elsewhere remain. Your individual games stay intact, and coins inside anything still unopened come back to whoever sent them.");
        this.button(safe,this.confirm?"Delete shared mailbox for both":"Unlink phones",async()=>{
            if(!this.confirm){this.confirm=true;return}
            await this.link.sync().catch(()=>{});
            await this.link.leave();this.confirm=false;this.api.book(this.link.book);await this.sync();
        },"tg-b "+(this.confirm?"main":"quiet"));
        if(this.confirm)this.button(safe,"Keep paired",()=>{this.confirm=false},"tg-b");
    }
    mail(body,rows){
        const desk=el(body,"div",null,"tg-desk");
        const card=el(desk,"article",null,"tg-paper tg-write"),text=field(card,"A note for you…",true);
        text.value=this.draft||"";
        text.oninput=()=>this.draft=text.value;
        const send=async(type,opens=0)=>{
            const message=text.value.trim();
            if(!message)throw Error("empty");
            await this.post(type,{text:message},opens);
            this.draft="";
        };
        const row=el(card,"div",null,"tg-row");
        this.button(row,"Send note",()=>send("message"),"tg-b main");
        this.button(row,"As a letter",()=>send("letter"),"tg-b");
        this.button(row,"Open in 7 days",()=>send("capsule",Date.now()+7*86400000),"tg-b");
        const giftsBox=el(desk,"article",null,"tg-paper tg-treats");
        el(giftsBox,"b","One free treat a day");
        const plates=el(giftsBox,"div",null,"tg-plates");
        for(const [item,name] of Object.entries(gifts)){
            const b=this.button(plates,"",()=>this.post("gift",{item}),"tg-plate");
            const im=el(b,"img");im.alt="";im.src="assets/tienda/comida_"+item+".png";
            el(b,"span",name);
        }
        this.list(el(body,"div",null,"tg-list"),rows.filter(x=>MAIL.includes(x.data.type)),"mail","No letters yet. The first one could be yours ♥");
    }
    today(body,day,rows){
        const [a,b]=steps(rows),left=el(body,"div",null,"tg-desk"),right=el(body,"div",null,"tg-desk");
        const walk=el(left,"article",null,"tg-paper tg-walk");
        el(walk,"b",nice(day)+" · steps together");
        el(walk,"div",(a+b).toLocaleString("en-US"),"tg-big");
        for(const [who,n] of [["Me",a],["You",b]]){
            const line=el(walk,"div",null,"tg-line");
            el(line,"span",who);
            const bar=el(line,"i",null,who==="Me"?"me":"you");bar.style.setProperty("--n",Math.min(100,Math.round(n/100))+"%");
            el(line,"span",n.toLocaleString("en-US"));
        }
        const n=this.api.steps(day),row=el(walk,"div",null,"tg-row");
        if(n)this.button(row,"Share my "+n.toLocaleString("en-US")+" steps",()=>this.post("steps",{day,n}),"tg-b");
        this.button(row,"Share my outfit",()=>this.post("look",this.api.look()),"tg-b");
        const q=this.api.answer(day),card=el(right,"article",null,"tg-paper tg-question");
        el(card,"b","Tonight’s question");
        if(!q)el(card,"p","Answer in your usual notebook first. You decide whether to share it here.");
        else if(q.id!==this.question(day))el(card,"p","Your existing question stays private. Start together tomorrow.");
        else if(!latest(rows,"answer",true)){
            el(card,"p",q.pregunta.texto,"tg-ask");
            const answer={q:q.id,choice:q.respuesta,text:q.nota,day};
            el(card,"p",this.answerText(answer,true));
            this.button(card,"Share this answer",()=>this.post("answer",answer),"tg-b main");
        }
        el(card,"small","You’ll see each other’s answers only after both share. Sent answers are final.");
        const photos=this.api.photos(day),gallery=el(left,"article",null,"tg-paper");
        el(gallery,"b","Photo of the day");
        if(photos.length){
            let selected;
            const strip=el(gallery,"div",null,"tg-strip");
            const share=this.button(gallery,"Send selected copy",async()=>this.post("photo",{day,src:await photoCopy(selected)}),"tg-b");
            share.disabled=true;
            for(const src of photos){
                const b=el(strip,"button"),img=el(b,"img");b.type="button";img.src=src;img.alt="Pick photo";img.loading="lazy";
                b.onclick=()=>{strip.querySelector(".selected")?.classList.remove("selected");b.classList.add("selected");selected=src;share.disabled=false};
            }
        }else el(gallery,"p","Take a photo today to choose a copy to share.");
        const note=this.api.memory(day);
        if(note){
            const article=el(right,"article",null,"tg-paper tg-write");
            el(article,"b","Diary excerpt · edit before sharing");
            const excerpt=field(article,"Select a memory",true);excerpt.value=note.slice(0,1200);
            this.button(article,"Share this text",()=>excerpt.value.trim()?this.post("memory",{day,text:excerpt.value.trim()}):Promise.reject(Error("empty")),"tg-b");
        }
        const shared=rows.filter(x=>KEPT.includes(x.data.type));
        if(shared.length)this.list(el(body,"div",null,"tg-wall"),shared,"wall");
    }
    answerText(d,mine){
        const choices={yo:mine?"Me":"You",vos:mine?"You":"Me",ambos:"Both ♥"};
        return [Object.hasOwn(choices,d.choice)?choices[d.choice]:"",typeof d.text==="string"?d.text:""].filter(Boolean).join(" · ");
    }
    memories(body,day,rows){
        const bar=el(body,"div",null,"tg-month tg-paper");
        const options=el(bar,"select");options.setAttribute("aria-label","Month");
        for(const month of new Set([day.slice(0,7),...rows.map(x=>x.data.day.slice(0,7)).sort().reverse()])){
            el(options,"option",monthName(month)).value=month;
        }
        options.value=this.month||day.slice(0,7);
        if(!options.value)options.value=day.slice(0,7);
        options.onchange=()=>{this.month=options.value;this.render()};
        const month=rows.filter(x=>x.data.day.startsWith(options.value)),[a,b]=steps(month);
        const count=t=>month.filter(x=>x.data.type===t).length;
        for(const [n,what] of [[a+b,"steps"],[count("photo"),"photos"],[count("answer"),"answers"],[count("drawing"),"drawings"]]){
            const c=el(bar,"span");el(c,"b",n.toLocaleString("en-US"));el(c,"small",what);
        }
        const read=x=>x.data.type!=="openwhen"||(x.mine?this.link.opened(x.id):!!this.link.book["r"+x.id]);
        const book=el(bar,"button","Our month’s book","tg-b main");book.type="button";book.onclick=()=>this.api.months(options.value);
        this.list(el(body,"div",null,"tg-wall"),month.filter(x=>["answer","memory","photo","letter","capsule","drawing","wishdone","openwhen"].includes(x.data.type)&&read(x)),"wall","This page is waiting for your first memory ♥");
    }
    games(body,day,rows){
        const {goal,counts}=challenge(rows,day),done=counts.every(n=>n>=3);
        const left=el(body,"div",null,"tg-desk"),card=el(left,"article",null,"tg-paper tg-goal");
        el(card,"b","This week");
        el(card,"p",goal+(done?" ♥ Done!":""),"tg-ask");
        counts.forEach((n,i)=>{
            const line=el(card,"div",null,"tg-line");
            el(line,"span",i?"You":"Me");
            const marks=el(line,"span",null,"tg-marks");
            for(let k=0;k<3;k++)art(marks,k<n?"corazon":"corazon_gris");
            el(line,"span",Math.min(3,n)+"/3");
        });
        const enabled=this.link.state.prefs.round;
        this.button(card,enabled?"Stop sharing rounds":"Join · share game and date",()=>this.link.prefs({round:!enabled}),"tg-b"+(enabled?"":" main"));
        el(card,"small","Resets Monday");
        const mine=this.api.records(),theirs=latest(rows,"records",false)?.scores;
        const board=el(body,"article",null,"tg-paper tg-board"),table=el(board,"table"),head=el(table,"tr");
        for(const name of ["All-time best","Me","You"])el(head,"th",name);
        for(const [id,name] of Object.entries(games)){
            const tr=el(table,"tr"),m=num(mine[id]),t=theirs?num(theirs[id]):null;
            el(tr,"td",name);
            el(tr,"td",m,m&&t!=null&&m>t?"best":"");
            el(tr,"td",t??"—",t&&t>m?"best":"");
        }
        this.button(board,"Share my records",()=>this.post("records",{scores:mine}),"tg-b");
    }
    list(body,rows,kind,empty){
        if(!rows.length&&empty)el(body,"p",empty,"tg-paper tg-empty");
        for(const row of rows.slice().reverse()){
            const {id,seq,data:d,mine}=row;
            if(d.type==="drawing"){this.postcard(body,row,false);continue}
            const card=el(body,"article",null,"tg-item "+d.type+(mine?" mine":""));
            el(card,"small",(mine?"Me":"You")+" · "+nice(d.day)+" · "+NAMES[d.type]);
            if(d.type==="heart")art(card,"corazon","tg-bigheart");
            else if(d.type==="gift"&&typeof d.item==="string"&&Object.hasOwn(gifts,d.item)){
                const im=el(card,"img",null,"tg-food");im.alt="";im.src="assets/tienda/comida_"+d.item+".png";
                el(card,"b",gifts[d.item]);
                if(!mine){
                    if(this.api.claimed(id))el(card,"small","Received ♥");
                    else this.button(card,"Accept gift",()=>this.api.claim(id,d.item),"tg-b main");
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
Object.assign(Together.prototype,pages);
