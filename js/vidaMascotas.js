// Local animation only. One shuffled round guarantees play, exploration and hiding.
export const perfiles = {
    gato: ["acecho", "ovillo", 39, "mesita"],
    perro: ["seguir", "pelota", 52, "heladera"],
    serpiente: ["ondular", "mariposa", 25, "balde"],
    panda: ["merienda", "bambu", 27, "heladera"],
    dragon: ["volar", "perla", 48, "tele"],
    alien: ["orbitar", "perla", 37, "tele"],
    nutria: ["malabares", "pelota", 43, "balde"],
    conejo: ["saltitos", "zanahoria", 46, "mesita"],
    buho: ["aleteo", "pluma", 32, "radio"],
    armadillo: ["rodar", "pelota", 34, "balde"]
};

const limite = x => Math.max(47, Math.min(313, x));
const elegir = a => a[Math.floor(Math.random() * a.length)];
const arco = t => Math.sin(Math.PI * Math.min(1, Math.max(0, t)));

export function vidaInicial(id, x) {
    return {id, x, dir: 1, pose:"quieta", corazon:0, parpadeo:0, espera:1200,
        ultima:null, anterior:null, ronda:[], tiempo:0, accion:null, altura:0, fondo:0, giro:0, cuadro:null, juguete:null};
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

function plan(p, mundo) {
    const [rasgo, juguete, velocidad, favorito] = perfiles[p.id];
    const {libres, objetos, mesa, amigo} = mundo;
    if (!p.ronda.length) {
        p.ronda = ["jugar","mirar","esconder","curiosear",rasgo,rasgo];
        if (p.ultima && Math.random()<.45) p.ronda.push("siesta");
    }
    const opciones = p.ronda.filter(k=>k!==p.ultima);
    const tipo = elegir(opciones.length ? opciones : p.ronda);
    p.ronda.splice(p.ronda.indexOf(tipo),1);
    p.ultima = tipo;
    const lejos = libres.filter(x=>Math.abs(x-p.x)>35 && Math.abs(x-p.x)<150);
    const cerca = objetivo => libres.reduce((a,b)=>Math.abs(b-objetivo)<Math.abs(a-objetivo)?b:a);
    let fin = elegir(lejos.length ? lejos : libres), objeto = null;
    if (tipo==="mirar" || tipo==="curiosear") {
        const decos = objetos.filter(o=>o.deco);
        const opciones = tipo==="curiosear" && decos.length ? decos : objetos.filter(o=>o.fijo);
        objeto = tipo==="mirar" && Math.random()<.7 ? opciones.find(o=>o.id===favorito) : null;
        objeto ||= elegir(opciones.filter(o=>o.id!==p.anterior)) || elegir(opciones);
        p.anterior = objeto.id;
        const izquierda = cerca(objeto.l-15), derecha = cerca(objeto.r+15);
        fin = Math.abs(izquierda-objeto.l+15)<=Math.abs(derecha-objeto.r-15) ? izquierda : derecha;
    }
    if (tipo==="seguir") fin=cerca(amigo.x-34*amigo.dir);
    if (tipo==="esconder") {
        const izq=cerca(mesa[0]-18), der=cerca(mesa[2]+18);
        fin=Math.abs(izq-mesa[0]+18)<Math.abs(der-mesa[2]-18) ? izq : der;
    }
    if (tipo==="siesta") fin=cerca(p.x);
    const distancia = Math.abs(fin-p.x);
    const viaje = 1000*distancia/Math.max(velocidad,distancia/5);
    const duracion = ({esconder:3700,siesta:4800,malabares:3000,orbitar:3000,merienda:2900})[tipo] || 2000;
    p.accion={tipo,fin,origen:p.x,viaje,duracion,objeto,juguete};
    p.tiempo=0;
}

export function avanzar(p, dt, mundo, pausa, dormido, tocada) {
    p.altura=p.fondo=p.giro=0;
    p.cuadro=p.juguete=p.brillo=null;
    if (dormido || pausa || tocada) {
        p.accion=null;
        p.pose=dormido?"dormida":"quieta";
        p.espera=800;
        return;
    }
    // Follow the moving character between activities without interrupting a game.
    if (p.id==="perro" && !p.accion && mundo().amigo.paso?.tipo==="caminar") {
        const amigo=mundo().amigo;
        const dx=limite(amigo.x-30*amigo.dir)-p.x;
        if (Math.abs(dx)>8) {
            p.pose="camina";
            p.dir=Math.sign(dx);
            p.x+=p.dir*Math.min(Math.abs(dx),dt*perfiles.perro[2]/1000);
            return;
        }
    }
    if (!p.accion) {
        p.pose="quieta";
        p.espera-=dt;
        if (p.espera>0) return;
        plan(p,mundo());
    }
    const a=p.accion, k=a.tipo;
    p.tiempo+=dt;
    const t=p.tiempo, u=a.viaje ? Math.min(1,t/a.viaje) : 1;
    const s=Math.max(0,(t-a.viaje)/a.duracion), d=a.fin>=a.origen?1:-1;
    const va=u<1;
    p.x=a.origen+(a.fin-a.origen)*u;
    p.dir=d;
    p.pose=va?"camina":"quieta";
    const juguete=(x,h)=>p.juguete={id:a.juguete,x:limite(x),h};
    if (va && (k==="jugar" || k==="acecho" || k==="volar" || k==="ondular")) {
        const arcoBote=Math.abs(Math.sin(3*Math.PI*u));
        juguete(p.x+d*17, 6+arcoBote*(k==="volar"?31:k==="ondular"?16:6));
        if (k==="acecho") p.altura=9*arco((u-.72)/.28);
        if (k==="volar") p.altura=arcoBote*20;
        if (k==="ondular") p.altura=3*arcoBote;
    }
    if (va && p.id==="conejo") p.altura=Math.abs(Math.sin(Math.PI*u*Math.max(1,Math.round(a.viaje/530))))*(k==="saltitos"?10:4);
    if (va && k==="rodar") { p.cuadro=4; p.giro=Math.round(u*12)%4; }
    if (va) return;
    if (a.objeto) {
        const o=a.objeto;
        p.dir=(o.l+o.r)/2>p.x?1:-1;
        p.pose="pie";
        p.altura=2*Math.abs(Math.sin(s*Math.PI*2));
        if (s>.27 && s<.78) p.brillo={x:p.dir>0?o.l+3:o.r-3,y:o.y};
        if (s>.78) p.cuadro=3;
    } else if (k==="esconder") {
        // Enter and leave on the same side, with the real tabletop in front.
        const mesa=mundo().mesa;
        const entrar=Math.min(1,s*3.5,(1-s)*3.5);
        const f=Math.max(0,entrar);
        p.x=a.fin+((mesa[0]+mesa[2])/2-a.fin)*f;
        p.fondo=f;
        p.dir=(a.fin>(mesa[0]+mesa[2])/2?-1:1)*(s<.5?1:-1);
        p.pose=f<1?"camina":"quieta";
        p.altura= f===1 ? 9*arco((s-.36)/.3) : 0;
    } else if (k==="siesta") p.pose="dormida";
    else if (k==="orbitar" || k==="malabares") {
        const r=s*Math.PI*4;
        juguete(p.x+Math.cos(r)*16,k==="orbitar"?22+Math.sin(r)*12:9+Math.abs(Math.sin(r))*22);
        p.cuadro=Math.sin(r)>0?1:3;
        if (k==="orbitar") p.altura=8*arco(s);
    } else if (k==="merienda") {
        juguete(p.x+7,7+Math.round(3*Math.abs(Math.sin(s*12))));
        p.cuadro=Math.floor(s*8)%2?3:0;
    } else if (k==="aleteo" || k==="volar") {
        p.altura=arco(s)*20;
        p.cuadro=Math.floor(s*12)%2?3:1;
        juguete(p.x+Math.cos(s*6)*18,10+p.altura);
    } else if (k==="seguir") {
        p.dir=mundo().amigo.x>p.x?1:-1;
        p.altura=6*Math.abs(Math.sin(s*Math.PI*2));
        p.cuadro=3;
    } else {
        p.cuadro=s<.5?1:3;
        if (k==="saltitos") p.altura=10*Math.abs(Math.sin(s*Math.PI*3));
        if (k==="ondular") p.dir=Math.floor(s*4)%2?-1:1;
        if (k==="jugar" || k==="acecho") juguete(p.x+d*(16-9*s),6+7*arco(s));
    }
    if (s>=1) {
        p.accion=null;
        p.espera=1200+Math.random()*2300;
        p.pose="quieta";
    }
}
