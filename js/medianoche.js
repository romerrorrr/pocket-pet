// The live clock follows local civil time. A replay never changes the phone's clock.
import * as E from "./fiesta_escena.js";
import * as Sonido from "./sonido.js";
import { vibrar } from "./actuadores.js";
import { diaDeFoto } from "./exportarFotos.js";

export function fechaFiesta(f) {
    const eve = f.getMonth() === 11 && f.getDate() === 31 && f.getHours() === 23 && f.getMinutes() >= 55;
    const jan = f.getMonth() === 0 && f.getDate() === 1;
    const year = f.getFullYear() + Number(eve);
    const zero = new Date(year,0,1).getTime();
    return {eve, jan, year, zero, live:eve && zero-f <= 10000};
}

export function recuerdos(year, entries, answers, photos, fish) {
    const inYear = d => typeof d === "string" && d.startsWith((year-1)+"-");
    const days = entries.filter(e => inYear(e.fecha));
    const highlights = days.flatMap(e => (e.hitos || []).filter(h => typeof h === "string").map(h => [e.fecha.slice(5),h.slice(0,160)]));
    return {
        days: new Set(days.map(e=>e.fecha)).size,
        steps: days.reduce((n,e)=>n+(Number(e.pasos)||0),0),
        photos: photos.filter(p=>inYear(diaDeFoto(p))).length,
        answers: Object.keys(answers).filter(d=>inYear(d) && answers[d]?.t).length,
        fish, // Only lifetime totals exist in the fishing book.
        highlights: highlights.length<=4 ? highlights : [0,1,2,3].map(i=>highlights[Math.round((highlights.length-1)*i/3)])
    };
}

function add(root, tag, cls, text) {
    const el=document.createElement(tag);
    el.className=cls;
    if(text!=null) el.textContent=text;
    root.append(el);
    return el;
}
function button(root,text,fn,cls="boton chico") {
    const el=add(root,"button",cls,text);
    el.type="button";
    el.onclick=fn;
    return el;
}

export function celebracion(api) {
    let root, page, year, frame, liveYear, badge, previousFocus, suspended;
    const sending = new WeakSet();
    const archived=()=>api.book()[year];
    function stop() {
        cancelAnimationFrame(frame);
        if(!root)return;
        root.remove();
        root=null;
        suspended.inert=false;
        previousFocus?.focus?.({preventScroll:true});
    }
    function panel() {
        if(!root){
            badge?.remove();
            previousFocus=document.activeElement;
            suspended=document.querySelector("#app .bisel");
            suspended.inert=true;
            root=add(document.getElementById("app"),"section","ny-stage");
            root.setAttribute("role","dialog");
            root.setAttribute("aria-label","New Year");
            root.setAttribute("aria-modal","true");
            root.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape")stop()};
        }
        cancelAnimationFrame(frame);
        root.replaceChildren();
        page=add(root,"div","ny-page");
        const exit=button(root,"×",stop,"boton chico ny-exit");
        exit.setAttribute("aria-label","Close");
        exit.focus({preventScroll:true});
        return page;
    }
    function postcard(y) {
        year=y;
        const wrap=panel(), card=add(wrap,"article","ny-card");
        const data=archived();
        add(card,"h2","", (y-1)+"  ♥  "+y);
        add(card,"div","ny-note","Of all the days we kept, my favorite part was you.");
        const n=data?.stats;
        if(n) {
            const grid=add(card,"div","ny-grid");
            for(const [key,label] of [["days","days logged"],["steps","steps"],["photos","photos"],["answers","answers"],["fish","fish · all time"]]){
                const cell=add(grid,"div","");
                add(cell,"b","",Number(n[key]).toLocaleString("en-US"));
                add(cell,"span","",label);
            }
        } else add(card,"p","","Gathering our memories…");
        const row=add(card,"div","ny-row");
        button(row,"Relive midnight",()=>movie(y,false));
        button(row,"♥  Wish envelope",()=>envelope(y));
        if(y===new Date().getFullYear() && fechaFiesta(new Date()).jan && api.home()){
            const played=api.played(y);
            button(row,played?"12 grapes · practice":"12 grapes",()=>{
                if(!fechaFiesta(new Date()).jan || new Date().getFullYear()!==y)return stop();
                stop(); api.grapes();
            });
        }
        for(const [date,text] of n?.highlights||[])add(card,"p","ny-memory",date+"   "+text);
        for(const other of Object.keys(api.book()).map(Number).filter(v=>v!==y && validYear(v)).sort((a,b)=>b-a))
            button(card,"Our "+other+" postcard",()=>postcard(other),"boton chico boton-fantasma");
    }
    function envelope(y) {
        const card=add(panel(),"article","ny-card");
        const saved=archived();
        const unlock= new Date(y,11,31).getTime();
        add(card,"h2","","A wish for "+y);
        add(card,"p","", "Open on December 31, "+y+" ♥");
        if(saved.wish){
            if(Date.now()>=unlock)add(card,"p","ny-memory",saved.wish);
            else add(card,"div","ny-sealed","Sealed ♥");
            if(saved.sent)add(card,"p","","Saved for delivery through Together.");
            else if(api.paired() && Date.now()<unlock){
                const send=button(card,"Share sealed wish via Together",async()=>{
                    if(sending.has(saved) || saved.sent || !api.paired() || Date.now()>=unlock)return;
                    if(!send.dataset.ready){
                        send.dataset.ready="yes";
                        send.textContent="Confirm · send only this wish";
                        return;
                    }
                    sending.add(saved);
                    send.disabled=true;
                    try{
                        await api.send(saved.wish,unlock);
                        saved.sent=true;
                        send.textContent=api.save()?"Queued ♥":"Queued · could not save status";
                    }catch{
                        send.textContent="Not queued · try again";
                        send.disabled=false;
                    } finally { sending.delete(saved) }
                });
            }
        } else if(Date.now()<unlock){
            const input=add(card,"textarea","","");
            input.maxLength=240;
            input.placeholder="Something I hope for us…";
            input.setAttribute("aria-label","Private wish");
            add(card,"p","","Private on this phone. Once sealed, you can’t edit it.");
            const seal=button(card,"Seal my wish",()=>{
                if(!input.value.trim() || saved.wish || Date.now()>=unlock)return;
                saved.wish=input.value.trim();
                if(!api.save()){
                    delete saved.wish;
                    seal.textContent="Could not save · retry";
                    return;
                }
                envelope(y);
            });
        } else add(card,"p","","No wish was sealed this year.");
        button(card,"Back to postcard",()=>postcard(y),"boton chico boton-fantasma");
    }
    function movie(y,live) {
        year=y;
        const wrap=panel();
        wrap.className="ny-movie";
        const cv=add(wrap,"canvas",""), g=cv.getContext("2d");
        const W=cv.width=320,H=cv.height=180;
        const count=add(wrap,"div","ny-count");
        const sky=E.capa(W,H,h=>E.degradado(h,0,0,W,H,[19,18,49],[176,94,104],12));
        const hills=E.cerros(W,H,139), fireworks=[];
        const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
        const zero=live?new Date(y,0,1).getTime():performance.now()+10000;
        let last, previous=-Infinity, finale=false;
        const rect=(x,z,b,h,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(z),b,h)};
        function draw(now){
            if(!root || !wrap.isConnected)return;
            if(now-previous<32){frame=requestAnimationFrame(draw);return}
            previous=now;
            const ms=(live?Date.now():now)-zero, sec=Math.max(0,Math.ceil(-ms/1000));
            if(sec>10 || (live && ms>60000)){stop();return}
            if(last!==sec){
                last=sec;
                count.textContent=sec || "Happy "+y+"!";
                if(!sec)count.classList.add("ny-happy");
                if(!document.hidden){
                    Sonido.sonar(sec?"campana":"hito");
                    if(!reduced)vibrar(sec?14:[30,60,40]);
                }
            }
            const move=Math.min(1,Math.max(0,(ms+8500)/8800));
            g.drawImage(sky,0,0);
            E.estrellas(g,W,98,now);
            g.drawImage(hills,0,0);
            rect(0,138,W,42,"#433145");
            for(let i=0;i<4;i++)rect(0,139+i*12,W,2,"#261f34");
            for(let i=0;i<13;i++)rect(i*26,118,3,20,"#201d37");
            rect(0,116,W,4,"#241a31");rect(0,116,W,1,"#dc8e69");
            for(const x of [28,292]){
                rect(x,0,1,39,"#543142");rect(x-5,37,11,23,"#802f45");
                rect(x-7,40,15,17,"#de5349");rect(x-4,40,9,17,"#ffac55");
                rect(x-1,60,3,6,"#cc5546");rect(x,66,1,5,"#ffbd67");
            }
            if(sec)rect(0,0,W,H,"rgba(7,6,32,"+(move*.45)+")");
            if(!sec && !reduced){
                if(!finale){
                    for(const [x,z,color] of [[61,50,"255,184,87"],[258,61,"254,120,163"],[103,24,"147,232,248"],[214,31,"255,213,100"]])
                        fireworks.push({x,y:z,c:color,n:24,t:now});
                }
                for(let i=0;i<4;i++){
                    const elapsed=ms-i*180;
                    if(elapsed<0 || elapsed>1650)continue;
                    const r=elapsed/1650;
                    const radius=(1-(1-r)**3)*[40,33,26,29][i];
                    for(let j=0;j<32;j++){
                        const theta=j*Math.PI/16;
                        const distance=radius*(j%2?.72:1);
                        const x=[59,258,98,216][i]+Math.cos(theta)*distance;
                        const z=[50,61,29,32][i]+Math.sin(theta)*distance+13*r*r;
                        if(r<.68 || j%3===0)rect(x,z,2,2,["#ffda81","#ff808b","#98e1ec","#ffb860"][i]);
                    }
                }
                E.fuegosArtificiales(g,fireworks,W,H,now,.16);
                for(let i=0;i<56;i++) rect((i*63+6*Math.sin(now/640+i))%W,(i*47+ms/29)%H,2,2,["#ffe599","#fc8795","#95dfcc"][i%3]);
            }
            const gap=reduced?15:Math.round(63-48*move);
            const jump=ms>=0 && ms<600 && !reduced?Math.round(Math.sin(ms/600*Math.PI)*8):0;
            for(const [quien,dir] of [["baozi",-1],["mantou",1]]){
                E.mascotaEn(g,{quien,espejo:dir===-1,x:160+dir*gap,pie:148,salto:jump,
                    paso:!reduced && move>0 && move<1 ? now/160:-1,cara:sec?"feliz":"enamorado"});
            }
            if(!sec){
                // Arms meet at the shoulders, with a small squeeze after the jump.
                const hug = reduced ? 1 : Math.min(1,ms/500);
                for(const [dx,dy,dir,color,border] of [[-12,120,1,"#0d0c17","#434370"],[12,125,-1,"#f5f2ff","#8580b1"]]){
                    for(const radius of [2,1])for(let i=0;i<=23*hug;i++){
                        rect(160+dx+dir*i-radius,dy+Math.round(i*(1-hug)*.65+Math.sin(i/6)*2)-radius-jump,
                            radius*2+1,radius*2+1,radius===2?border:color);
                    }
                }
                for(const [i,bits] of ["0110110","1111111","1111111","0111110","0011100","0001000"].entries())
                    for(let j=0;j<7;j++)if(bits[j]==="1")rect(153+j*2,62+i*2,2,2,"#ff8c99");
                if(!finale){
                    finale=true;
                    if(live && !api.book()[y])api.arrive(y);
                }
                if(ms>=2600 && !wrap.querySelector("button")){
                    button(wrap,"Our postcard ♥",()=>postcard(y),"boton chico ny-open");
                }
            }
            frame=requestAnimationFrame(draw);
        }
        frame=requestAnimationFrame(draw);
    }
    const validYear=y=>Number.isInteger(y)&&y>=2026&&y<=new Date().getFullYear();
    function diary(head) {
        const y=Math.max(...Object.keys(api.book()).map(Number).filter(validYear));
        if(head && validYear(y) && !head.querySelector(".ny-book"))
            button(head,"♥  New Year · "+y,()=>postcard(y),"boton chico ny-book");
    }
    function clock(f) {
        const {live,jan,year}=fechaFiesta(f);
        if (fechaFiesta(f).eve || document.getElementById("screen")?.classList.contains("ny-dusk")) {
            const remaining=fechaFiesta(f).zero-f;
            document.getElementById("screen")?.classList.toggle("ny-dusk",remaining>10000 && remaining<=15000 && api.home() && api.ready() && !root);
        }
        if(!jan || !api.home() || root || !api.ready())badge?.remove();
        if(!jan && !live)return;
        if(document.hidden || !api.ready())return;
        if(live && api.home() && !root && liveYear!==year){
            liveYear=year;
            movie(year,true);
        }
        if(jan){
            const first=!api.book()[year];
            if(first || (!api.book()[year].stats && api.photosReady()))api.arrive(year);
            if(first)diary(document.querySelector(".cabeza-diario"));
            if(!root && api.home() && !badge?.isConnected){
                badge=button(document.getElementById("app"),liveYear===year?"♥ "+year:"♥ Relive midnight",()=>postcard(year),"boton chico ny-badge");
                badge.setAttribute("aria-label","New Year postcard and midnight replay");
            }
        }
    }
    return {clock,diary,stop,active:()=>!!root};
}
