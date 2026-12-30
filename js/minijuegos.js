// Only small summaries live in the backup. No photos, DOM or derived image data.
import { NOMBRE_JUEGO } from "./retos.js";
import { PARADAS } from "./torreCielo.js";
import { claveDelDia } from "./diario.js";

const goals = {
    pesca: [["fish",5,"Five fish in one trip"],["species",10,"Discover ten species"],["cm",50,"Land a 50 cm fish"],["species",30,"Discover 30 species"],["variant",1,"Find a special colour"],["myths",1,"Meet a myth"],["myths",6,"All six myths"],["sky",1,"Bring home a celestial"]],
    torre: PARADAS.map(([n,name])=>["pisos",n,name]),
    snack: [["pedidos",1,"First order"],["combo",15,"A clean run"],["poderes",3,"Power collector"],["pedidos",3,"Three orders"],["combo",30,"Steady hands"],["puntos",120,"Busy kitchen"],["clean",20,"No chili"],["markets",4,"Visit all four markets"]],
    faroles: [["mejorFila",10,"A string of ten"],["mejorFila",30,"Along the shore"],["fiebres",1,"Golden rush"],["fiebres",2,"Twice as bright"],["faroles",25,"Light the sky"],["faroles",45,"Full moon"],["faroles",65,"Festival night"],["faroles",80,"A sky of wishes"]],
    tejo: [["mechas",1,"First spark"],["embocinadas",1,"Dead centre"],["manos",2,"Two hands"],["mechas",4,"Fireworks"],["gold",1,"The moving target"],["wins",1,"First victory"],["rivals",4,"Four rivals beaten"],["cup",1,"Weekly cup"]],
    rana: [["huecos",3,"Three holes"],["ranas",1,"Feed the frog"],["doradas",2,"Two shining holes"],["puntos",150,"Good aim"],["puntos",250,"Sharp shooter"],["ranas",3,"Three mouth shots"],["precision",3,"Target practice"],["gold",1,"Golden frog"]],
    bar: [["known",1,"First drink"],["known",3,"Three recipes"],["estrellas",3,"Three stars"],["known",8,"A full menu"],["night",1,"Opening night"],["after",3,"Three late guests"],["known",16,"Half the book"],["master",32,"Master bartender"]]
};
// Order of assets/juegos/iconos_mini.png, drawn by herramientas/arte/sellos_minijuegos.py.
const ICONOS = ["amanecer","dia","atardecer","noche","lluvia","regla","hallazgo","evento","otravez","juegos","casa","torre","postal","copa"];
// Where each friend's face starts in their 80 px portrait.
const CARAS = {usagi:26,mimi:14,ruchong:4,chagee:17,critico:15,chef:14,coleccionista:12,fotografo:15,comerciante:12};
const TINTAS = {pesca:"#2c6c9c",torre:"#a9662a",snack:"#c23f3a",faroles:"#a4386a",tejo:"#20695c",rana:"#4c7a34",bar:"#74479a"};
const MESES = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
export const iconoMini = name => `<i class="mj-ico" style="--i:${ICONOS.indexOf(name)}" aria-hidden="true"></i>`;
export const total = Object.values(goals).flat().length;
const int = x => Number.isSafeInteger(x) && x > 0 ? Math.min(1e7,x) : 0;
export function semana(day) {
    const d = new Date(day+"T12:00:00");
    d.setDate(d.getDate()-(d.getDay()+6)%7);
    return claveDelDia(d);
}
export class CuadernoJuegos {
    constructor(saved={}) {
        this.best = {};
        for(const [id,list] of Object.entries(goals)){
            this.best[id]={};
            for(const [key] of list) this.best[id][key]=int(saved?.best?.[id]?.[key]);
        }
        this.cards=Array.isArray(saved?.cards)?saved.cards.filter(c=>c && /^[a-z0-9_]+$/.test(c.id) && /^\d{4}-\d\d-\d\d$/.test(c.day)).slice(0,100):[];
        this.markets=int(saved?.markets)&15;
        this.cups=Array.isArray(saved?.cups)?saved.cups.filter(c=>/^\d{4}-\d\d-\d\d$/.test(c)).slice(-104):[];
        this.week=saved?.week;
        this.wins=Array.isArray(saved?.wins)?saved.wins.filter(w=>typeof w==="string").slice(0,30):[];
    }
    count(id) {
        return goals[id].filter(([k,n])=>this.best[id][k]>=n).length;
    }
    get earned(){return Object.keys(goals).reduce((n,id)=>n+this.count(id),0)}
    sync(fish,school,tejo,floors=0) {
        const p=this.best.pesca;
        p.species=fish.length;
        p.myths=fish.filter(f=>f.mitico&&!f.celestial).length;
        p.sky=fish.filter(f=>f.celestial).length;
        this.best.torre.pisos=Math.max(this.best.torre.pisos,int(floors));
        this.best.bar.known=school.sabidos().length;
        this.best.bar.master=school.sabidos().filter(c=>school.nivel(c.id)>=4).length;
        this.best.bar.night=Object.keys(school.noches).length;
        this.best.tejo.rivals=Object.values(tejo).filter(t=>t[0]>0).length;
        this.best.tejo.wins=Object.values(tejo).reduce((s,t)=>s+int(t[0]),0);
    }
    play(id,r,day,lookup) {
        if(r.local)return;
        const b=this.best[id], old={...b};
        if(id==="tejo" && r.completo && r.gano && r.rival && !r.local){
            const w=semana(day);
            if(this.week!==w){this.week=w;this.wins=[]}
            if(!this.wins.includes(r.rival)) this.wins.push(r.rival);
            if(this.wins.length>=3 && !this.cups.includes(w)){
                this.cups=[...this.cups,w].slice(-104); b.cup++;
            }
        }
        if(id==="snack"){
            if(!r.picantes)b.clean=Math.max(b.clean,int(r.atrapadas));
            if(r.pedidos)this.markets|=1<<r.market;
            b.markets=this.markets.toString(2).split("1").length-1;
        }
        if(id==="bar" && r.served) b.after++;
        if(id==="pesca"){
            b.fish=Math.max(b.fish,int(r.pecesLimpios));
            for(const c of r.capturas||[]){
                const f=lookup(c.id);
                if(!f?.rareza) continue;
                b.cm=Math.max(b.cm,int(c.cm));
                if(c.variant)b.variant=1;
                if(!f.mitico&&!c.variant&&!c.large&&!c.find) continue;
                this.cards.unshift({id:c.id,day,cm:c.cm,variant:c.variant,find:c.find,rain:r.rain,moment:r.moment,event:r.event});
            }
            this.cards.length=Math.min(100,this.cards.length);
        }
        for(const [key] of goals[id]) b[key]=Math.max(b[key],int(r[key]));
        return goals[id].filter(([key,n])=>old[key]<n && b[key]>=n).at(-1)?.[2];
    }
    html(tab,art,lookup,tejo,rivals,day) {
        // Every drawing shows at exactly twice its size: one pixel size on the page.
        const img=(path,cl="")=>`<img class="${cl}" alt="" draggable="false" srcset="${art(path)} 0.5x">`;
        const icon=iconoMini;
        const games=Object.keys(goals);
        const stamp=(id,i,done)=>`<i class="mj-sello" style="--c:${done?i:9};--f:${games.indexOf(id)}" aria-hidden="true"></i>`;
        const page=goals[tab]?tab:"";
        const tabs=[["games","Minigames","juegos"],["album","Catch album","postal"],["cup","Tejo cup","copa"]].map(([id,name,i])=>{
            const on=tab===id || id==="games"&&page;
            return `<button type="button" class="mj-tab ${on?"on":""}" data-page-game="${id}" ${on?'aria-current="page"':""}>${icon(i)}${name}</button>`;
        }).join("");
        let content="";
        if(tab==="album"){
            const posts=this.cards.map((c,i)=>{
                const f=lookup(c.id);
                if(!f)return "";
                const tone=["Pearl","Midnight","Calico"].includes(c.variant)?c.variant:"";
                const find=["Porcelain shard","Lake letter","Brass compass"].includes(c.find)?c.find:"";
                const time=({__proto__:null,amanecer:"Dawn",dia:"Day",atardecer:"Sunset",noche:"Night"})[c.moment]||"";
                const scene=art("pesca/fondo_"+(f.lugar==="rio"?"rio_":"")+(time?c.moment:"dia")+".png");
                const event=["Red moon","Shooting stars","River mist","Migration"].includes(c.event)?c.event:"";
                const [y,m,d]=c.day.split("-");
                const notes=[time&&[c.moment,time],c.rain&&["lluvia","Rain"],int(c.cm)&&["regla",int(c.cm)+" cm"],find&&["hallazgo",find],event&&["evento",event]].filter(Boolean);
                return `<article class="mj-post" style="--cinta:${i%4}"><i class="mj-cinta" aria-hidden="true"></i>
                    <div class="mj-foto" style="background-image:url('${scene}')">${img("pesca/pez_"+f.id+".png",tone)}
                    <span class="mj-mata"><b>${+d} ${MESES[m-1]||""}</b>${y}</span></div>
                    <b class="mj-nombre">${tone} ${f.nombre}</b><small>${f.lugar==="rio"?"Río Magdalena":"West Lake"}</small>
                    <span class="mj-notas">${notes.map(([i,t])=>`<span>${icon(i)}${t}</span>`).join("")}</span></article>`;
            }).join("");
            content=posts?`<div class="mj-album">${posts}</div>`:`<div class="mj-vacio">${img("juegos/pegatina_pesca.png")}<p>Your next extraordinary catch will leave a postcard here.</p></div>`;
        } else if(tab==="cup"){
            const wins=this.week===semana(day)?this.wins:[], n=Math.min(3,wins.length), cups=this.best.tejo.cup;
            const face=id=>`<span class="mj-cara">${rivals[id]?`<img alt="" draggable="false" src="${art("npcs/npc_"+id+".png")}" style="top:${-(CARAS[id]??12)}px">`:""}</span>`;
            content=`<section class="mj-copa"><i class="mj-trofeo ${n===3?"":"falta"}" aria-hidden="true"></i>
                <div><h3>${n===3?"This week's cup is yours!":"Beat 3 friends this week"}</h3>
                <div class="mj-puestos">${[0,1,2].map(i=>i<n?`<span class="mj-puesto on">${face(wins[i])}</span>`:`<span class="mj-puesto">${i+1}</span>`).join("")}<b>${n}/3</b></div></div>
                <p><i class="mj-trofeo mini" aria-hidden="true"></i><b>${cups}</b>${cups===1?"cup":"cups"} won</p></section>
                <div class="mj-rivales">${Object.entries(rivals).map(([id,npc])=>{
                    const [w=0,l=0]=tejo[id]||[], won=wins.includes(id);
                    return `<div class="mj-rival ${won?"on":""}">${face(id)}<span><b>${npc.nombre}</b><small>${w} W · ${l} L</small></span>${won?stamp("tejo",5,true):""}</div>`;
                }).join("")}</div>`;
        } else if(page){
            const list=goals[page], n=this.count(page);
            content=`<header class="mj-cabeza">${img("juegos/pegatina_"+page+".png")}<span><h3>${NOMBRE_JUEGO[page]}</h3><small>${n===list.length?"Every stamp collected!":`${n} of ${list.length} stamps`}</small></span>
                <button type="button" class="boton chico" data-page-game="games"><i class="glifo g-atras" aria-hidden="true"></i>All games</button></header>
                <div class="mj-sellos">${list.map(([key,goal,name],i)=>{
                    const now=Math.min(goal,this.best[page][key]), done=now>=goal;
                    return `<div class="mj-meta ${done?"on":""}"><span class="mj-hueco">${stamp(page,i,done)}${done?"":`<b>${now}/${goal}</b>`}</span>${name}</div>`;
                }).join("")}</div>
                ${page==="snack"?`<div class="mj-mercados"><b>Markets</b>${["tea","arepa","dango","cookie"].map((item,i)=>`<span class="${this.markets&(1<<i)?"on":""}">${img("juegos/snack_"+item+".png")}</span>`).join("")}</div>`:""}`;
        } else {
            content=`<div class="mj-juegos">${games.map((id,g)=>{
                const list=goals[id];
                return `<button type="button" class="mj-juego" style="--cinta:${g%4}" data-page-game="${id}" aria-label="${NOMBRE_JUEGO[id]}: ${this.count(id)} of ${list.length} stamps">
                    <i class="mj-cinta" aria-hidden="true"></i><span class="mj-pega">${img("juegos/pegatina_"+id+".png")}</span><b>${NOMBRE_JUEGO[id]}</b>
                    <span class="mj-pips" style="--ink:${TINTAS[id]}">${list.map(([k,n])=>`<i class="${this.best[id][k]>=n?"on":""}"></i>`).join("")}</span></button>`;
            }).join("")}<div class="mj-juego mj-total">${img("ui/col_juegos.png")}<b>${this.earned} / ${total}</b><small>stamps collected</small></div></div>`;
        }
        return `<div class="lista-journal mj-page"><nav class="mj-tabs" aria-label="Minigames"><button type="button" class="boton chico" id="btn-col-volver" aria-label="Collections"><i class="glifo g-atras" aria-hidden="true"></i><span>Collections</span></button>${tabs}</nav>${content}</div>`;
    }
}
