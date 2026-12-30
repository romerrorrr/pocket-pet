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
        const button=(id,name)=>`<button class="boton chico ${tab===id?"":"boton-fantasma"}" data-page-game="${id}">${name}</button>`;
        const img=(path,cl="")=>`<img class="${cl}" alt="" src="${art(path)}">`;
        let content="";
        if(tab==="album"){
            content=this.cards.map(c=>{
                const f=lookup(c.id);
                if(!f)return "";
                const tone=["Pearl","Midnight","Calico"].includes(c.variant)?c.variant:"";
                const find=["Porcelain shard","Lake letter","Brass compass"].includes(c.find)?c.find:"";
                const time=({__proto__:null,amanecer:"Dawn",dia:"Day",atardecer:"Sunset",noche:"Night"})[c.moment]||"";
                const scene=art("pesca/fondo_"+(f.lugar==="rio"?"rio_":"")+(time?c.moment:"dia")+".png");
                const event=["Red moon","Shooting stars","River mist","Migration"].includes(c.event)?c.event:"";
                return `<article class="mj-post"><div style="background:center/cover url('${scene}')">${img("pesca/pez_"+f.id+".png",tone)}</div><b>${tone} ${f.nombre}</b><small>${f.lugar==="rio"?"Río Magdalena":"West Lake"} · ${c.day}<br>${time} ${c.rain?"· Rain":""} ${int(c.cm)?int(c.cm)+" cm":""} ${find} ${event}</small></article>`;
            }).join("") || "<p>Your next extraordinary catch will leave a postcard here.</p>";
        } else if(tab==="cup"){
            content=`<p>Beat three different friends this week · ${this.week===semana(day)?Math.min(3,this.wins.length):0}/3<br>Weekly cups won · ${this.best.tejo.cup}</p>`+
              Object.entries(rivals).map(([id,npc])=>`<div class="mj-row">${img("npcs/npc_"+id+".png")} ${npc.nombre} · ${tejo[id]?.[0]||0} W / ${tejo[id]?.[1]||0} L ${this.week===semana(day)&&this.wins.includes(id)?"★":""}</div>`).join("");
        } else {
            content=Object.entries(goals).map(([id,list])=>`<details class="mj-book" ${id===tab?"open":""}><summary>${img("juegos/icono_"+id+".png")} ${NOMBRE_JUEGO[id]} · ${this.count(id)}/${list.length}</summary>${list.map(([key,n,name])=>{
                const done=this.best[id][key]>=n;
                return `<div class="mj-row ${done?"earned":""}">${done?"★":"◇"} ${name}<small>${Math.min(n,this.best[id][key])}/${n}</small></div>`;
            }).join("")}${id==="snack" ? ["tea","arepa","dango","cookie"].map((item,i)=>this.markets & (1<<i)?img("juegos/snack_"+item+".png"):"◇ ").join(""):""}</details>`).join("");
        }
        return `<div class="lista-journal mj-page"><div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-col-volver">‹ Collections</button>${button("games","Minigames")}${button("album","Catch album")}${button("cup","Tejo cup")}</div><div class="mj-grid">${content}</div></div>`;
    }
}
