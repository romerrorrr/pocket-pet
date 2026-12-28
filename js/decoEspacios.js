import { DECOS_2027, ESPACIO_2027 } from "./calendario2027.js";
import { CHOQUES } from "./choquesDeco.js";
import { CUARTOS_2027 } from "./cuartos2027.js";

// Physical slots, not item ownership. A pair only conflicts when both use the
// same visible space in that room. Functional furniture is never a slot.
export const CUARTOS_DECO = Object.freeze(["depto","te","bote","cabana","finca","guatape","cartagena","chunjie","ceramica","expreso","observatorio","libreria",...Object.keys(CUARTOS_2027)]);
export function posicionDeco(cuarto,id) {
    // The bowl has a real built-in worktop in Pottery Studio; elsewhere it
    // sits on the foreground floor, outside the TV and both resting pets.
    if (id === "kintsugi" && cuarto !== "ceramica") return ["bote","finca","cartagena","chunjie"].includes(cuarto) ? [288,133] : [305,133];
    if (id === "anioviejo" && cuarto === "ceramica") return [246,118];
    // The right end of the shelf is 4 px lower in Pottery Studio.
    if (cuarto === "ceramica" && ESPACIO_2027[id] === "repisa") return [DECOS_2027[id][0], DECOS_2027[id][1] + 4];
    return null;
}
// The souvenir cabinet (one stamp is enough) covers the right end of the shelf.
let recuerdos = false;
export const ponerRecuerdos = hay => { recuerdos = !!hay; };
export const hayRecuerdos = () => recuerdos;
export const enRepisa = id => ESPACIO_2027[id] === "repisa" || id === "yuanyang";

// "derecha" (tall) and "rincon" (low) are the same corner, in front of the TV stand.
export const sitio = id => ESPACIO_2027[id] === "derecha" ? "rincon" : ESPACIO_2027[id];

// Pairs measured on opaque pixels by herramientas/cuartos/choques.cjs, plus the 2027 decorations of the same spot.
function paresDe(cuarto) {
    const clave = `${cuarto}|${recuerdos}`;
    if (!paresDe[clave]) {
        const s = paresDe[clave] = new Set();
        for (const grupo of [ CHOQUES.todos, CHOQUES[cuarto], recuerdos && CHOQUES.recuerdos ]) for (const a in grupo || {}) for (const b of grupo[a]) s.add(`${a}|${b}`);
    }
    return paresDe[clave];
}
export const paresDeco = cuarto => [ ...paresDe(cuarto) ].map(p => p.split("|"));
export function compartenEspacio(cuarto,a,b,posiciones={}) {
    if(a===b)return false;
    if(tipoEnPosicion(cuarto,a,posiciones[a])||tipoEnPosicion(cuarto,b,posiciones[b])){
        const A=cajaDeco(a,posicionEfectiva(cuarto,a,posiciones)),B=cajaDeco(b,posicionEfectiva(cuarto,b,posiciones));
        if(A&&B)return cajasChocan(A,B);
    }
    return a !== b && (!!sitio(a) && sitio(a) === sitio(b) || paresDe(cuarto).has(`${a}|${b}`) || paresDe(cuarto).has(`${b}|${a}`));
}
export function sustituirEnPrevia(cuarto,ids,id,con,posiciones={}) {
    if (!con) return ids.filter(d=>d!==id);
    return [...ids.filter(d=>d!==id&&!compartenEspacio(cuarto,id,d,posiciones)),id];
}
// What is really shown: of two placed decorations that overlap, the newest stays (`ids` goes from oldest to newest).
export function sinChoques(cuarto,ids,posiciones={}) {
    const quedan = [];
    for (const id of [...ids].reverse()) if (!quedan.some(q => compartenEspacio(cuarto,id,q,posiciones))) quedan.unshift(id);
    return quedan;
}

// Layout editable: no depende de la identidad del personaje ni del tamaño de la pantalla.
import { BASE_DECOS, VARIANTES_DECOS, TAM_DECOS, CAJAS_CUARTOS, LADOS_CUARTOS, TV_PLANOS } from "./superficiesDeco.js";
import { DECOS_SEMANALES, DONDE_SEMANALES, TAM_SEMANALES } from "./semanal.js";

export function tamDeco(id) { return TAM_DECOS[id] || (DECOS_SEMANALES[id] && TAM_SEMANALES[id]) || null; }
export function posicionOriginal(cuarto,id,rec = recuerdos) {
    const d = posicionDeco(cuarto,id) || VARIANTES_DECOS[cuarto]?.[id] || BASE_DECOS[id] || DECOS_SEMANALES[id];
    return d && rec && enRepisa(id) ? [d[0]-25,d[1]-(cuarto==="ceramica"?4:0)] : d;
}
const COLGANTES = new Set(["luces","farolitos","banderin","orquidea"]);
const PARED = new Set(["poster","cuadro","postal","fu","ovni"]);
const SOLO_PISO = new Set(["estufa","fogata","saco","anioviejo","carrito_flores","carretilla_flores","carrito_helados","silla_director","silla_bambu","carpa","hamaca","columpio","fuente_piedra","fuente_fuegos","puesto_frutas","puesto_frutos","espantapajaros","estante_panes","cajonera_botica","maniqui","maniqui_qipao","biombo_peonia","telar","palo_tanghulu","torre_oriental","farol_hielo","lampara_ovni","farol_conejo","lampara_luna","farol_palacio","hotpot_res"]);
export function tipoColocacion(id) {
    const d=DONDE_SEMANALES[id],t=tamDeco(id);
    if (!t) return [];
    if(COLGANTES.has(id)||d==="techo")return ["techo"];
    if(PARED.has(id)||d==="pared")return ["pared"];
    if(SOLO_PISO.has(id)||t[0]>42||t[1]>40)return ["piso"];
    return ["piso","repisa","tv"];
}
export const cajasChocan = (a,b) => a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
export function cajaDeco(id,p) { const t=tamDeco(id);return t&&p?[p[0],p[1],p[0]+t[0],p[1]+t[1]]:null; }

// Repisas integradas revisadas en el arte: la de cerámica tiene dos alturas.
function superficies(cuarto) {
    const repisa=cuarto==="ceramica"?[[159,205,57],[211,235,61]]:cuarto==="cabana"?[[160,235,56]]:[[160,235,56]];
    return {repisa,tv:TV_PLANOS[cuarto]||[]};
}
function obstaculos(cuarto,rec,tipo) {
    const f=CAJAS_CUARTOS[cuarto]||CAJAS_CUARTOS.depto;
    const o=Object.entries(f).filter(([id])=>id!=="tele"||tipo!=="tv").map(([,p])=>p);
    // Ventana y jardinera, foto de anillo, recuerdos y recorrido de ambos personajes.
    o.push([69,18,157,91],[152,64,167,81]);
    const lados=LADOS_CUARTOS[cuarto]||{baozi:196,mantou:254};
    // El margen cubre el paseo, el pie extendido y ambas orientaciones.
    o.push([Math.min(lados.baozi,lados.mantou)-39,62,Math.max(lados.baozi,lados.mantou)+39,152]);
    if(rec) o.push([209,14,250,56]);
    return o;
}
export function tipoEnPosicion(cuarto,id,p,rec=recuerdos) {
    if(!CUARTOS_DECO.includes(cuarto)||!Array.isArray(p)||p.length!==2||!p.every(Number.isInteger))return null;
    const b=cajaDeco(id,p);if(!b||b[0]<30||b[2]>330||b[1]<0||b[3]>151)return null;
    const [x,y,X,Y]=b,tipos=tipoColocacion(id),s=superficies(cuarto);
    for(const tipo of tipos){
        let ok=false;
        if(tipo==="piso")ok=Y>=133&&Y<=151;
        if(tipo==="techo")ok=y===0||y===4||y===8||y===12;
        if(tipo==="pared")ok=y>=14&&Y<=92;
        if(tipo==="repisa"||tipo==="tv")ok=s[tipo].some(([a,z,base])=>x>=a&&X<=z&&Y===base);
        if(ok&&!obstaculos(cuarto,rec,tipo).some(q=>cajasChocan(b,q)))return tipo;
    }
    return null;
}
export function posicionEfectiva(cuarto,id,posiciones={},rec=recuerdos) {
    const p=posiciones?.[id];return tipoEnPosicion(cuarto,id,p,rec)?p:posicionOriginal(cuarto,id,rec);
}
export function limpiarPosiciones(cuarto,posiciones,rec=false) {
    const r=Object.create(null);
    for(const [id,p] of Object.entries(posiciones||{}))if(tamDeco(id)&&tipoEnPosicion(cuarto,id,p,rec))r[id]=[...p];
    return r;
}
export function lugarLibre(cuarto,id,p,ids,posiciones,rec=recuerdos) {
    if(!tipoEnPosicion(cuarto,id,p,rec))return false;
    const b=cajaDeco(id,p);
    return !ids.some(q=>q!==id&&cajaDeco(q,posicionEfectiva(cuarto,q,posiciones,rec))&&cajasChocan(b,cajaDeco(q,posicionEfectiva(cuarto,q,posiciones,rec))));
}
// Arrastre con ajuste a las superficies: solo se acepta una posición cercana al dedo.
export function candidatosDeco(cuarto,id,ids,posiciones,rec=recuerdos) {
    const t=tamDeco(id);if(!t)return [];
    const [w,h]=t,s=superficies(cuarto),tipos=tipoColocacion(id),c=[];
    const ocupadas=ids.filter(q=>q!==id).map(q=>cajaDeco(q,posicionEfectiva(cuarto,q,posiciones,rec))).filter(Boolean);
    const agregar=(a,z,y)=>{for(let x=Math.max(30,a);x+w<=Math.min(330,z);x++)if(tipoEnPosicion(cuarto,id,[x,y],rec)&&!ocupadas.some(q=>cajasChocan([x,y,x+w,y+h],q)))c.push([x,y]);};
    if(tipos.includes("piso"))for(let y=133;y<=151;y++)agregar(30,330,y-h);
    if(tipos.includes("techo"))for(const y of [0,4,8,12])agregar(30,330,y);
    if(tipos.includes("pared"))for(let y=14;y+h<=92;y++)agregar(30,330,y);
    for(const tipo of ["repisa","tv"])if(tipos.includes(tipo))for(const [a,z,base] of s[tipo])agregar(a,z,base-h);
    return c;
}
export function ajusteDeco(candidatos,x,y,max=18) {
    let mejor=null,dist=max*max;
    for(const p of candidatos){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<=dist){dist=d;mejor=p;}}
    return mejor;
}
