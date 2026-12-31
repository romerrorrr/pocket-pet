import { GESTOS } from "./gestosMascota.js";

// Local animation only. One shuffled round guarantees every routine before any repeats.
// id: [habit, toy, speed, favourite object, own routine with the room, its seconds]
export const perfiles = {
    gato: ["acecho", "ovillo", 39, "mesita", "sol", 7.2],
    perro: ["traer", "pelota", 52, "heladera", "compania", 6],
    serpiente: ["ondular", "mariposa", 25, "balde", "periscopio", 6.4],
    panda: ["lanzar", "bambu", 27, "heladera", "antojo", 6.4],
    dragon: ["volar", "perla", 48, "tele", "calentar", 5],
    alien: ["orbitar", "perla", 37, "tele", "senal", 5.6],
    nutria: ["malabares", "pelota", 43, "balde", "lavar", 5.6],
    conejo: ["saltitos", "zanahoria", 46, "mesita", "asomarse", 5.6],
    buho: ["aleteo", "pluma", 32, "radio", "posarse", 8],
    tortuguita: ["equilibrio", "ovillo", 22, "balde", "regar", 4.8],
    armadillo: ["rodar", "pelota", 34, "balde", "bolos", 3.4]
};

// These already spend their own routine behind the table.
const TRAS_LA_MESA = new Set(["periscopio", "asomarse"]);
const HALLAZGO_SEG = 3.4;
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const tramo = (t, a, b) => lim((t - a) / (b - a));
const suave = u => u * u * (3 - 2 * u);
const turno = (t, seg, lista) => lista[Math.floor(t / seg) % lista.length];

const limite = x => Math.max(47, Math.min(313, x));
const elegir = a => a[Math.floor(Math.random() * a.length)];
const arco = t => Math.sin(Math.PI * Math.min(1, Math.max(0, t)));

export function vidaInicial(id, x) {
    return {id, x, dir: 1, pose:"quieta", corazon:0, parpadeo:0, espera:1200,
        ultima:null, anterior:null, ronda:[], tiempo:0, accion:null, altura:0, fondo:0, cuadro:null, juguete:null, gesto:null,
        propio:null, hallazgo:null, sueltos:null, efectos:null, golpe:null, senal:0, posado:false};
}

// Clearance accounts for the actual pet width and the visible floor decorations.
// When crowded, use the widest remaining gap instead of a random occupied spot.
export function sitios(ancho, objetos, preferidos) {
    const libres = [], margen = ancho / 2 + 2;
    let mejor = 152, max = -Infinity;
    for (const x of new Set([...preferidos, ...Array.from({length:54}, (_,i)=>47+i*5)])) {
        if (x < 47 || x > 313) continue;
        let espacio = Infinity;
        for (const o of objetos) {
            if (o.suelo) espacio = Math.min(espacio, Math.max(o.l-x, x-o.r) - margen);
        }
        if (espacio > max) { max = espacio; mejor = x; }
        if (espacio >= 0) libres.push(x);
    }
    return libres.length ? libres : [mejor];
}

// Floor decorations are solid. The low table is not a wall: there is open floor in
// front of it, so a pet may walk past, but it never stops there. The same goes for
// seated characters: pets pass in front of them and rest elsewhere.
const delante=(x,radio,mesa)=>x+radio>mesa[0] && x-radio<mesa[2];
export function pasillo(ancho, objetos, mesa, asientos, preferidos) {
    const radio=Math.ceil(ancho/2)+2;
    const solidos=objetos.filter(o=>o.suelo);
    const tramos=[];
    for(let x=47;x<=313;x++) {
        if(solidos.some(o=>x+radio>o.l && x-radio<o.r)) continue;
        const ultimo=tramos.at(-1);
        if(!ultimo || ultimo.at(-1)!==x-1) tramos.push([x]);
        else ultimo.push(x);
    }
    const utiles=t=>t.filter(x=>!delante(x,radio,mesa)).length;
    const tramo=tramos.sort((a,b)=>utiles(b)-utiles(a) || b.length-a.length)[0];
    if(!tramo) {
        const [x]=sitios(ancho,[{l:mesa[0],r:mesa[2],suelo:true},...solidos],preferidos);
        return {min:x,max:x,radio,libres:[x],entrada:null};
    }
    const min=tramo[0],max=tramo.at(-1);
    const candidatos=[...new Set([...preferidos.filter(x=>x>=min && x<=max),...tramo])];
    const separacion=x=>Math.min(...asientos.map(cx=>Math.abs(x-cx)));
    const lejosDeMesa=candidatos.filter(x=>!delante(x,radio,mesa));
    const reposo=lejosDeMesa.length ? lejosDeMesa : candidatos;
    let libres=reposo.filter(x=>separacion(x)>=20+radio);
    if (!libres.length) {
        const mejor=Math.max(...reposo.map(separacion));
        libres=reposo.filter(x=>separacion(x)>=mejor-2);
    }
    // Hide from whichever side is clear of props and of the seated characters.
    const limpia=(x,l,r)=>x>=min && x<=max && separacion(x)>=20+radio && !solidos.some(o=>o.l<r && o.r>l);
    const der=mesa[2]+radio, izq=mesa[0]-radio;
    const entrada=limpia(der,mesa[0],der+radio) ? der : limpia(izq,izq-radio,mesa[2]) ? izq : null;
    return {min,max,radio,entrada,libres,recorrido:candidatos};
}

// Where the pet's own routine happens, or null if this room, right now, has no place for it.
function lugarPropio(tipo, p, mundo, cerca) {
    const {objetos, mesa, libres} = mundo, de = id => objetos.find(o=>o.id===id && o.fijo);
    if (tipo==="sol") return {fin:cerca(mundo.calor ?? p.x)};
    if (tipo==="compania") {
        const gente=mundo.personas || [mundo.amigo.x], a=x=>Math.min(...gente.map(g=>Math.abs(g-x)));
        const fin=libres.reduce((m,x)=>a(x)<a(m)?x:m);
        return {fin,persona:gente.reduce((m,g)=>Math.abs(g-fin)<Math.abs(m-fin)?g:m)};
    }
    if (TRAS_LA_MESA.has(tipo)) return mundo.entrada==null ? null : {fin:mundo.entrada};
    if (tipo==="antojo") {
        const nevera=de("heladera"), fin=cerca(nevera ? nevera.r+4 : 52);
        return nevera && Math.abs(fin-nevera.r)<42 ? {fin} : null;
    }
    if (tipo==="calentar") {
        const balde=de("balde"), metas=[{x:mesa[2]-12,h:36,borde:mesa[2]}];
        if (balde) metas.push({x:(balde.l+balde.r)/2,h:29,borde:balde.l});
        // Their tea first; the washing if there is no room beside the table.
        for (const m of metas) {
            const fin=cerca(m.borde>m.x ? m.borde+20 : m.borde-16), d=Math.abs(fin-m.x);
            if (d>=18 && d<56) return {fin,meta:m};
        }
        return null;
    }
    if (tipo==="senal") return {fin:cerca(de("tele")?.l ?? 296)};
    if (tipo==="regar") {
        const balde=de("balde");
        return {fin:cerca(balde ? balde.l-18 : mundo.calor ?? p.x)};
    }
    if (tipo==="lavar") {
        const balde=de("balde");
        if (!balde) return null;
        const fin=cerca(balde.l-13);
        return Math.abs(fin-balde.l)<30 ? {fin,meta:{x:(balde.l+balde.r)/2}} : null;
    }
    if (tipo==="posarse") {
        const meta=mundo.percha;
        if (!meta) return null;
        const fin=cerca(meta.x);
        return Math.abs(fin-meta.x)<70 ? {fin,meta} : null;
    }
    return {};
}

function plan(p, mundo) {
    const [rasgo, juguete, velocidad, favorito, propio, seg] = perfiles[p.id];
    const {libres, objetos, mesa} = mundo;
    if (!p.ronda.length) {
        p.ronda = ["jugar","mirar","curiosear","hallazgo",propio,rasgo,"gesto"];
        if (!TRAS_LA_MESA.has(propio) || mundo.entrada===undefined) p.ronda.push("esconder");
        if (p.id!=="gato" && p.ultima && Math.random()<.45) p.ronda.push("siesta");
    }
    const opciones = p.ronda.filter(k=>k!==p.ultima);
    let tipo = elegir(opciones.length ? opciones : p.ronda);
    p.ronda.splice(p.ronda.indexOf(tipo),1);
    if (tipo==="esconder" && mundo.entrada===null) tipo="jugar";
    const distante = x=>Math.abs(x-p.x)>35 && Math.abs(x-p.x)<150;
    let lejos = libres.filter(distante);
    if (!lejos.length && mundo.recorrido) lejos=mundo.recorrido.filter(distante);
    const cerca = objetivo => libres.reduce((a,b)=>Math.abs(b-objetivo)<Math.abs(a-objetivo)?b:a);
    const sitio = tipo===propio ? lugarPropio(tipo,p,mundo,cerca) : null;
    if (tipo===propio && !sitio) tipo="hallazgo";
    p.ultima = tipo;
    let fin = elegir(lejos.length ? lejos : libres), objeto = null, mas = null;
    if (sitio) { fin=sitio.fin ?? fin; mas=sitio; }
    if (tipo==="mirar" || tipo==="curiosear") {
        const alAlcance=o=>mundo.min==null || (o.r>=mundo.min-36 && o.l<=mundo.max+36);
        const decos = objetos.filter(o=>o.deco && alAlcance(o));
        const fijos=objetos.filter(o=>o.fijo && alAlcance(o));
        const opciones = tipo==="curiosear" && decos.length ? decos : fijos.length ? fijos : objetos.filter(o=>o.fijo);
        objeto = tipo==="mirar" && Math.random()<.7 ? opciones.find(o=>o.id===favorito) : null;
        objeto ||= elegir(opciones.filter(o=>o.id!==p.anterior)) || elegir(opciones);
        p.anterior = objeto.id;
        const aprox = x=>mundo.min==null ? cerca(x) : Math.max(mundo.min,Math.min(mundo.max,x));
        // Stand beside the object, preferably not in front of the table, and take the short way.
        const costo = ([ideal,x])=>4*Math.abs(x-ideal) + Math.abs(x-p.x)/2 +
            (mundo.radio && delante(x,mundo.radio,mesa) ? 60 : 0);
        fin = [objeto.l-15,objeto.r+15].map(x=>[x,aprox(x)]).sort((a,b)=>costo(a)-costo(b))[0][1];
    }
    if (tipo==="traer") {
        // Fetch: chase the ball, then carry it back to the nearest person.
        const {fin:vuelta,persona}=lugarPropio("compania",p,mundo,cerca);
        if (Math.abs(fin-vuelta)<30) fin=libres.reduce((a,b)=>Math.abs(Math.abs(b-vuelta)-90)<Math.abs(Math.abs(a-vuelta)-90)?b:a);
        mas={vuelta,persona,regreso:1000*Math.abs(vuelta-fin)/velocidad};
    }
    if (tipo==="esconder") {
        const izq=cerca(mesa[0]-18), der=cerca(mesa[2]+18);
        fin=mundo.entrada ?? (Math.abs(izq-mesa[0]+18)<Math.abs(der-mesa[2]-18) ? izq : der);
    }
    if (tipo==="siesta") fin=cerca(p.x);
    let lado=1, cabe=0;
    if (tipo==="gesto") {
        // The gesture may travel: go where it fits, and shorten it when the room is crowded.
        const libre=new Set(libres), {alcance}=GESTOS[p.id];
        const paso=(x,d)=>{ let n=0; while(n<alcance && libre.has(x+d*(n+1))) n++; return n; };
        const hueco=[p.x,...lejos.length ? lejos : libres].map(Math.round).filter(x=>libre.has(x))
            .map(x=>{ const der=paso(x,1), izq=paso(x,-1); return [x,der>=izq?1:-1,Math.max(der,izq)]; })
            .sort((a,b)=>b[2]-a[2] || Math.abs(a[0]-p.x)-Math.abs(b[0]-p.x))[0];
        if (hueco) [fin,lado,cabe]=hueco; else fin=cerca(p.x);
        cabe=alcance ? cabe/alcance : 0;
    }
    const distancia = Math.abs(fin-p.x);
    let viaje = 1000*distancia/Math.max(velocidad,distancia/5);
    // Whatever the room offers needs a moment to drift or roll in; the pet gets there and waits, looking.
    const anda=viaje;
    if (tipo==="hallazgo") viaje=Math.max(1700,viaje,Math.abs(fin-112)*13);
    const duracion = tipo===propio ? seg*1000 : tipo==="traer" ? 2400+mas.regreso :
        ({esconder:3700,siesta:4800,malabares:3400,orbitar:3000,lanzar:3200,hallazgo:1000*HALLAZGO_SEG,gesto:1000*GESTOS[p.id].dur})[tipo] || 2000;
    p.accion={tipo,fin,origen:p.x,viaje,anda,duracion,objeto,juguete,lado,cabe,...mas};
    p.tiempo=0;
}

const efecto = (p, t, x, h, u, dir = 1) => { if (u>0 && u<1) (p.efectos ||= []).push({t,x,h,u,dir}); };
const volando = (t, dir = 1) => ({n:turno(t,.09,[0,1,2,1]),rot:0,dir});
const bola = dx => ({n:0,rot:Math.floor(dx/7)});

// The room's own find, and how each species deals with it. o.x is relative to the pet, on the side it faces.
function reaccion(p, sec, d, salto) {
    const u=sec/HALLAZGO_SEG, o={x:17,h:0};
    if (p.id==="gato") {
        // Crouch, wiggle, pounce, and bat it twice.
        if (sec<.9) { p.propio={n:0,rot:0}; p.x+=sec>.5 ? turno(sec,.08,[0,1]) : 0; }
        else if (sec<1.35) { const v=tramo(sec,.9,1.35); p.altura=15*arco(v); p.propio={n:v<.5?1:3,rot:0}; }
        else { const v=(sec-1.35)%.85; p.propio=v<.4 && sec<3 ? {n:4,rot:0} : null; p.cuadro=3; o.h=sec<3 ? 11*arco(v/.5) : 0; o.x=17+(sec<3 ? 4*arco(v/.5) : 0); }
    } else if (p.id==="perro") {
        // Sniff, sniff, bow, bark and wag.
        if (sec<1.2) { p.cuadro=turno(sec,.16,[6,7]); if (sec>.5) efecto(p,"interroga",p.x+d*8,24,.1); }
        else if (sec<2) { p.propio={n:0,rot:0}; o.h=7*arco(tramo(sec,1.3,1.7)); o.x=17+5*tramo(sec,1.3,1.7); }
        else { p.cuadro=turno(sec,.12,[3,1]); p.altura=4*Math.abs(Math.sin(sec*8)); o.x=22; }
    } else if (p.id==="serpiente") {
        // Lift it and balance it on the nose.
        const v=suave(tramo(sec,.3,.9))*suave(tramo(HALLAZGO_SEG-sec,.2,.8));
        p.propio=v>.15 ? {n:1,rot:0} : null;
        o.x=17-15*v+turno(sec,.25,[0,1,0,-1])*(v>.9?1:0); o.h=33*v;
    } else if (p.id==="panda") {
        // Pop it up and wear it as a hat, arms in the air.
        const v=tramo(sec,.4,1);
        o.x=17*(1-v); o.h=v<1 ? 25*v+14*arco(v) : 24; p.cuadro=0;
        if (v===1 && sec<3) p.propio={n:turno(sec,.3,[2,3]),rot:0};
        if (sec>=3) { const w=tramo(sec,3,3.35); o.x=17*w; o.h=24*(1-w*w); p.cuadro=3; }
    } else if (p.id==="dragon") {
        // Little puffs keep it in the air.
        const v=(sec%1.1)/1.1; p.cuadro=sec<3.1 ? 7 : 3;
        if (sec<3.3) { o.h=20*arco(v)+2; o.x=21; for (let i=0;i<3;i++) efecto(p,"humo",p.x+d*(15+4*i),11+3*i,v*2-i*.18); }
    } else if (p.id==="alien") {
        // Tractor beam: study it from every side and put it back.
        const v=suave(tramo(sec,.3,1))*suave(tramo(HALLAZGO_SEG-sec,.2,.9));
        p.propio={n:v>.8?1:0,rot:0}; o.h=24*v; o.x=17+3*Math.sin(sec*4)*v;
        if (v>.2) for (let i=0;i<3;i++) efecto(p,"onda",p.x+d*(10+2*i),6+i*6,((sec*1.5+i/3)%1)*.2+.01,-d);
    } else if (p.id==="nutria") {
        // On her back, tossing it from paw to paw.
        if (sec>.3 && sec<3) { p.propio={n:turno(sec,.17,[0,1]),rot:0}; o.x=4*Math.sin(sec*6); o.h=13+15*Math.abs(Math.sin(sec*4)); }
        else p.cuadro=4;
    } else if (p.id==="conejo") {
        // Hop over it, there and back.
        const v=(sec%1.4)/1.4;
        if (sec<2.8) { const w=tramo(v,.15,.8), ida=sec<1.4; p.altura=20*arco(w); p.x+=d*salto*(ida?w:1-w); p.dir=ida || !salto?d:-d; p.propio=w>0 && w<1 ? {n:w<.5?1:4,rot:0} : {n:0,rot:0}; }
        else p.cuadro=3;
    } else if (p.id==="buho") {
        // Catch it on the wing and set it down.
        const v=suave(tramo(sec,.2,1.3))*suave(tramo(HALLAZGO_SEG-sec,.3,1.4));
        p.altura=24*v; o.h=22*v; o.x=17-17*v; p.propio=v>.03 ? volando(sec) : null; if (!p.propio) p.cuadro=0;
        if (v>.03) o.h=Math.max(0,p.altura-7);
    } else if (p.id==="tortuguita") {
        if(sec<.9)p.propio={n:sec<.25?0:1,rot:0};
        else if(sec<1.4)p.propio={n:0,rot:0};
        else {
            const v=tramo(sec,1.4,2.4);
            o.x=17-21*suave(v);
            o.h=17*v+10*arco(v);
            p.cuadro=v<1?6:3;
        }
    } else {
        // Armadillo: curls up at the stranger, peeks, and nudges it away.
        if (sec<.25) p.cuadro=0;
        else if (sec<1.5) { p.propio={n:sec<.4?1:0,rot:0}; p.x+=sec<1 ? turno(sec,.07,[0,1]) : 0; }
        else if (sec<2.3) p.propio={n:2,rot:0};
        else { p.cuadro=turno(sec,.15,[6,7]); o.x=17+9*tramo(sec,2.3,2.7); }
    }
    return {...o,u};
}

// Each species' routine with the furniture. sec counts from the moment it arrives.
function rutina(p, a, sec, mundo) {
    const k=a.tipo, seg=a.duracion/1000;
    if (k==="sol") {
        // Turn around twice, knead, nap in the warm spot, wake up and wave.
        if (sec<1.1) { p.pose="camina"; p.dir=turno(sec,.28,[1,-1]); }
        else if (sec<1.6) p.propio={n:0,rot:0};
        else if (sec<5.6) { p.pose="dormida"; efecto(p,"zeta",p.x+8,9,((sec-1.6)/1.7)%1); }
        else if (sec<6) p.propio={n:0,rot:0};
        else p.propio=Math.floor(sec/.22)%2 ? {n:4,rot:0} : null, p.cuadro=3;
    } else if (k==="compania") {
        p.dir=a.persona>p.x?1:-1;
        if (sec<2.2) { p.cuadro=turno(sec,.13,[3,1]); p.altura=sec<1.2 ? 5*Math.abs(Math.sin(sec*8)) : 0; efecto(p,"corazon",p.x+p.dir*4,24,tramo(sec,.6,2.1)); }
        else if (sec<5.3) p.pose="dormida";
        else p.cuadro=turno(sec,.13,[3,1]);
    } else if (TRAS_LA_MESA.has(k)) {
        const f=trasLaMesa(p,a,sec/seg,mundo.mesa,5);
        if (f<1) return;
        const v=tramo(sec/seg,.2,.8);
        if (k==="periscopio") {
            // Rises slowly over the tabletop, looks both ways and tastes the air.
            const sube=suave(tramo(v,0,.2))*suave(tramo(1-v,0,.2));
            p.altura=-14*(1-sube); p.dir=1;
            p.propio={n:v<.3 ? 1 : turno(v,.1,[0,4,1,5,2,3]),rot:0};
        } else {
            // Three pops, each from a different spot.
            const i=Math.min(2,Math.floor(v*3)), w=v*3-i, c=(mundo.mesa[0]+mundo.mesa[2])/2, xs=[c,c-13,c+13,c];
            p.x=xs[i]+(xs[i+1]-xs[i])*suave(tramo(w,0,.4));
            p.altura=-8+20*arco(tramo(w,.4,1)); p.dir=1;
            if (w>.45 && w<.95) p.propio=i===2 ? {n:turno(w,.08,[2,3]),rot:0} : null;
            p.cuadro=i===1 ? 3 : 0;
        }
    } else if (k==="antojo") {
        // Raid the fridge, munch the whole thing, then lie down with a full belly.
        p.dir=sec<.7?-1:1;
        if (sec<.7) { p.pose="pie"; if (sec>.2 && sec<.4) p.golpe="heladera"; }
        else if (sec<3.9) {
            const bocado=(sec-.7)%.8;
            p.cuadro=bocado<.4 ? 3 : 0;
            p.juguete={id:a.juguete,x:p.x+5,h:9+(bocado<.25?3:0)};
            for (let i=0;i<4;i++) efecto(p,"miga",p.x+3,11,tramo(bocado,.2,.75)*(1-i*.12),i%2?1:-1);
        } else if (sec<5.7) p.pose="dormida";
        else p.cuadro=3;
    } else if (k==="calentar") {
        const d=p.dir=a.meta.x>p.x?1:-1, boca=p.x+d*15, lejos=a.meta.x-boca;
        p.cuadro=sec<3.6 ? 7 : 3;
        if (sec>.5 && sec<2) for (let i=0;i<9;i++) { const u=(sec*1.8+i/9)%1; efecto(p,"fuego",boca+lejos*.8*u,17+(a.meta.h-19)*u+3*Math.sin(i*2.4),u); }
        if (sec>1.3) for (let i=0;i<4;i++) efecto(p,"humo",a.meta.x+(i-1.5)*2,a.meta.h+1,((sec-1.3)/1.3+i*.27)%1*tramo(seg-sec,0,.3));
        if (sec>3.6) p.altura=3*Math.abs(Math.sin(sec*9));
    } else if (k==="senal") {
        const v=suave(tramo(sec,.2,.9))*suave(tramo(seg-sec,.1,.8));
        p.altura=9*v; p.propio={n:sec>2.6 && sec<4 ? 2 : v>.3 ? 1 : 0,rot:0}; p.dir=1;
        if (v>.5) { for (const l of [-1,1]) efecto(p,"onda",p.x+l*(12+4*((sec*1.6)%1)),p.altura+20,.01,-l); p.senal=sec-.55; }
    } else if (k==="lavar") {
        // Dip it three times in the bucket, then float on her back and admire it.
        p.dir=1;
        if (sec<3.1) {
            const v=sec%1.03, va=suave(tramo(v,0,.35))*suave(tramo(1.03-v,0,.3)), hunde=arco(tramo(v,.35,.75));
            p.pose="pie";
            p.juguete=hunde>.75 ? null : {id:"pescado",x:p.x+14+(a.meta.x-p.x-14)*va,h:10+28*va-12*hunde};
            if (v>.5 && v<.56) p.golpe="balde";
            for (let i=0;i<6;i++) efecto(p,"gota",a.meta.x+(i-2.5)*2,29+i%3*2,tramo(v,.5,.98),i%2?1:-1);
        } else if (sec<5.2) {
            const t=sec-3.1;
            p.propio={n:turno(t,.17,[0,1]),rot:0};
            p.juguete={id:"pescado",x:p.x+2*Math.sin(t*5),h:18+12*Math.abs(Math.sin(t*3.4))};
            efecto(p,"chispa",p.x-11,24,(t*1.2)%1); efecto(p,"chispa",p.x+12,30,(t*1.2+.5)%1);
        } else p.cuadro=4;
    } else if (k==="posarse") {
        // Up to the top of the TV, a full look around, and a glide back down.
        const v=suave(tramo(sec,0,1.4))*suave(tramo(seg-sec,0,1.5));
        p.x=a.fin+(a.meta.x-a.fin)*v; p.altura=a.meta.h*v; p.posado=v===1;
        if (v>0 && v<1) p.propio=volando(sec), p.dir=1;
        else if (v===1) {
            const t=sec-1.4, n=turno(t,.42,[null,null,3,4,5,null,null,"b","b",null]);
            p.dir=1; if (typeof n==="number") p.propio={n,rot:0}; else p.cuadro=n==="b" ? 3 : Math.floor(t/.21)%7===6 ? 2 : 0;
        } else p.cuadro=0;
    } else if (k==="regar") {
        // Water droplets gather on the shell, then the little garden opens.
        p.dir=1;
        if(sec<2)for(let i=0;i<4;i++)efecto(p,"gota",p.x-4,17,tramo(sec,i*.29,i*.29+.85),i%2?1:-1);
        const g=GESTOS.tortuguita.en(Math.max(0,sec-.8));
        if(g.n!=null)p.propio={n:g.n,rot:0};else p.cuadro=g.b;
    } else if (k==="bolos") {
        const d=a.fin>=a.origen?1:-1;
        p.sueltos=sec<1.5 && !(sec>1.1 && Math.floor(sec*16)%2) ? BOLOS.map(([id,x,h,v,w])=>{ const t=Math.min(sec,.75); return {id,x:a.fin+d*(17+x+v*t),h:Math.max(7,h+w*t-150*t*t)}; }) : null;
        if (sec<.45) { p.propio=bola(0); p.altura=9*arco(sec/.45); }
        else if (sec<.6) p.propio={n:1,rot:0};
        else if (sec<1.7) p.propio={n:2,rot:0}, p.x+=turno(sec,.1,[0,1]);
        else { p.cuadro=3; p.altura=3*Math.abs(Math.sin(sec*7)); }
        for (let i=0;i<4;i++) efecto(p,"polvo",a.fin+d*8,2,tramo(sec,0,.4+i*.05),i%2?1:-1);
    }
}

// Pins: toy, distance, height, speed and lift.
const BOLOS = [["yuzu",0,7,26,40],["manzana",10,7,44,58],["ovillo",5,18,34,72]];

// In and out on the same side, with the real tabletop in front. Returns 1 once fully behind it.
function trasLaMesa(p, a, s, mesa, prisa) {
    const f=Math.max(0,Math.min(1,s*prisa,(1-s)*prisa)), centro=(mesa[0]+mesa[2])/2;
    // Move away from the camera beside the table before stepping behind it.
    p.x=a.fin+(centro-a.fin)*Math.max(0,(f-.25)/.75);
    p.fondo=Math.min(1,f*4);
    p.dir=(a.fin>centro?-1:1)*(s<.5?1:-1);
    p.pose=f<1?"camina":"quieta";
    return f;
}

// The find lands on the side with more room.
const lado = (p, fin, d) => fin+17*d>322 || fin+17*d<38 ? fin-17*d : fin+17*d;

export function avanzar(p, dt, mundo, pausa, dormido, tocada) {
    if (p.fondo && (dormido || pausa || tocada)) p.x=p.accion.fin;
    p.altura=p.fondo=p.senal=0;
    p.posado=false;
    p.cuadro=p.juguete=p.brillo=p.gesto=p.propio=p.hallazgo=p.sueltos=p.efectos=p.golpe=null;
    if (dormido || pausa || tocada) {
        p.accion=null;
        p.pose=dormido?"dormida":"quieta";
        p.espera=800;
        return;
    }
    if (!p.accion) {
        p.pose="quieta";
        p.espera-=dt;
        if (p.espera>0) return;
        plan(p,mundo());
    }
    const a=p.accion, k=a.tipo;
    p.tiempo+=dt;
    const t=p.tiempo, anda=a.anda ?? a.viaje, u=anda ? Math.min(1,t/anda) : 1;
    const s=Math.max(0,(t-a.viaje)/a.duracion), d=a.fin>=a.origen?1:-1;
    const va=t<a.viaje;
    p.x=a.origen+(a.fin-a.origen)*u;
    p.dir=d;
    p.pose=u<1 && a.fin!==a.origen?"camina":"quieta";
    const juguete=(x,h)=>p.juguete={id:a.juguete,x:Math.max(mundo().min??47,Math.min(mundo().max??313,limite(x))),h};
    if (va && (k==="jugar" || k==="acecho" || k==="volar" || k==="ondular")) {
        const arcoBote=Math.abs(Math.sin(3*Math.PI*u));
        juguete(p.x+d*17, 6+arcoBote*(k==="volar"?31:k==="ondular"?16:6));
        if (k==="acecho") {
            // Creep, freeze, leap.
            const v=(u-.72)/.28;
            p.altura=12*arco(v);
            if (v>0) p.propio={n:v<.5?1:3,rot:0};
        }
        if (k==="volar") { p.altura=arcoBote*20; p.propio={n:turno(t/1000,.13,[0,1,2,3]),rot:0}; }
        if (k==="ondular") p.altura=3*arcoBote;
    }
    if (va && k==="traer") juguete(p.x+d*(17+14*arco(u)),6+13*Math.abs(Math.sin(3*Math.PI*u)));
    if (va && k==="hallazgo") {
        // Leaves sway down from the window, round things roll in, bubbles take their time.
        const x=lado(p,a.fin,d), como=mundo().como || "cae", v=tramo(t/a.viaje,.1,.95);
        const rueda=como==="rueda" || como==="camina";
        p.hallazgo=rueda ? {x:x+d*64*(1-suave(v)),h:como==="camina"?0:5*Math.abs(Math.sin(v*9))*(1-v)}
            : {x:112+(x-112)*v+8*Math.sin(v*9)*(1-v),h:62*(1-(como==="flota"?suave(v):v))};
        p.hallazgo.cuadro=Math.floor(t/140);
        if (u===1) p.dir=p.hallazgo.x>p.x?1:-1;
        if (p.hallazgo.x<34 || p.hallazgo.x>326) p.hallazgo=null;
    }
    if (va && p.id==="conejo") {
        const w=u*Math.max(1,Math.round(anda/530)), alto=k==="saltitos"?12:4;
        p.altura=Math.abs(Math.sin(Math.PI*w))*alto;
        if (k==="saltitos" && p.altura>3) p.propio={n:w%1<.5?1:4,rot:0};
    }
    if (va && k==="bolos") p.sueltos=BOLOS.map(([id,x,h])=>({id,x:a.fin+d*(17+x),h}));
    if (va && (k==="rodar" || k==="bolos")) p.propio=bola(Math.abs(p.x-a.origen));
    if (va) return;
    if (k==="volver") {
        p.accion=null;
        p.espera=1200+Math.random()*2300;
        return;
    }
    if (a.objeto) {
        const o=a.objeto;
        p.dir=(o.l+o.r)/2>p.x?1:-1;
        p.pose="pie";
        if (s>.78) p.altura=2*Math.abs(Math.sin(s*Math.PI*8));
        if (s>.27 && s<.78) p.brillo={x:p.dir>0?o.l+3:o.r-3,y:o.y};
        if (s>.78) p.cuadro=3;
    } else if (k==="esconder") {
        const f=trasLaMesa(p,a,s,mundo().mesa,2.8);
        p.altura= f===1 ? 9*arco((s-.36)/.3) : 0;
    } else if (k===perfiles[p.id][4]) {
        rutina(p,a,Math.min(1,s)*a.duracion/1000,mundo());
    } else if (k==="hallazgo") {
        const lad=lado(p,a.fin,d)>a.fin?1:-1, sec=Math.min(1,s)*a.duracion/1000;
        p.dir=lad;
        const base=p.x, hueco=lad>0 ? (mundo().max ?? 313)-base : base-(mundo().min ?? 47);
        const salto=hueco<30 ? 0 : Math.min(34,hueco), o=reaccion(p,sec,lad,salto);
        // It blinks away once the visit is over. The rabbit moves; the find stays where it fell.
        const x=p.id==="conejo" && sec<2.8 ? base+lad*17 : p.x+lad*o.x;
        if (o.u<.86 || Math.floor(sec*16)%2) p.hallazgo={x,h:o.h,cuadro:Math.floor(sec*7)};
    } else if (k==="traer") {
        const sec=Math.min(1,s)*a.duracion/1000, ida=a.regreso/1000, v=tramo(sec,.5,.5+ida), dv=a.vuelta>=a.fin?1:-1;
        p.x=a.fin+(a.vuelta-a.fin)*v;
        if (sec<.5) { p.propio={n:0,rot:0}; juguete(p.x+d*13,6); }
        else if (v<1) { p.dir=dv; p.pose="camina"; juguete(p.x+dv*13,9); }
        else {
            // Drops it at their feet and waits for applause.
            const w=sec-.5-ida, m=p.dir=a.persona>p.x?1:-1;
            p.cuadro=turno(w,.13,[3,1]); p.altura=4*Math.abs(Math.sin(w*7));
            juguete(p.x+m*15,6+5*arco(tramo(w,0,.4)));
            efecto(p,"corazon",p.x,24,tramo(w,.3,1.8));
        }
    } else if (k==="gesto") {
        const seg=Math.min(1,s)*a.duracion/1000, g=GESTOS[p.id].en(seg);
        p.gesto={...g,t:seg,lado:a.lado};
        p.cuadro=g.b ?? 3;
        p.x=a.fin+a.lado*g.dx*a.cabe;
        p.dir=a.lado*(g.dir||1);
        p.altura=g.alt;
    } else if (k==="siesta") p.pose="dormida";
    else if (k==="equilibrio") {
        p.cuadro=s<.8?0:3;
        juguete(p.x+d*(-4+3*Math.sin(s*6.28)),28+3*arco(s));
    } else if (k==="orbitar") {
        const r=s*Math.PI*4;
        juguete(p.x+Math.cos(r)*16,22+Math.sin(r)*12);
        p.propio={n:Math.sin(r)>0?1:0,rot:0};
        p.altura=8*arco(s);
    } else if (k==="malabares") {
        const t=s*a.duracion/1000;
        p.propio={n:turno(t,.17,[0,1]),rot:0};
        juguete(p.x+5*Math.sin(t*5),16+18*Math.abs(Math.sin(t*3.6)));
    } else if (k==="lanzar") {
        // Tossed up and caught with both paws.
        const v=(s*a.duracion/1000%.8)/.8;
        p.propio={n:v<.2||v>.85?3:2,rot:0};
        juguete(p.x,28+16*arco(v));
    } else if (k==="aleteo" || k==="volar") {
        const sec=s*a.duracion/1000;
        p.altura=arco(s)*22;
        p.propio=k==="aleteo" ? volando(sec) : {n:turno(sec,.13,[0,1,2,3]),rot:0};
        juguete(p.x+Math.cos(s*6)*18,10+p.altura);
    } else {
        p.cuadro=s<.5?1:3;
        if (k==="saltitos") p.altura=10*Math.abs(Math.sin(s*Math.PI*3));
        if (k==="ondular") p.dir=Math.floor(s*4)%2?-1:1;
        if (k==="acecho" && s>.45) p.propio={n:4,rot:0};
        if (k==="jugar" || k==="acecho") juguete(p.x+d*(16-9*s),6+7*arco(s));
    }
    // Every routine ends exactly on a free spot.
    if (s>=1 && k!=="gesto") p.x=a.vuelta ?? a.fin;
    if (s>=1 && mundo().recorrido && !mundo().libres.includes(p.x)) {
        const fin=mundo().libres.reduce((a,b)=>Math.abs(b-p.x)<Math.abs(a-p.x)?b:a);
        p.accion={tipo:"volver",origen:p.x,fin,viaje:1000*Math.abs(fin-p.x)/perfiles[p.id][2],duracion:1};
        p.tiempo=0;
        return;
    }
    if (s>=1) {
        p.accion=null;
        p.espera=1200+Math.random()*2300;
        p.pose="quieta";
    }
}
