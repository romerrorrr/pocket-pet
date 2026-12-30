import { DECOS_2027, ESPACIO_2027 } from "./calendario2027.js";
import { CHOQUES } from "./choquesDeco.js";
import { CUARTOS_2027 } from "./cuartos2027.js";

// Physical slots, not item ownership. A pair only conflicts when both use the
// same visible space in that room. Functional furniture is never a slot.
export const CUARTOS_DECO = Object.freeze(["depto","te","bote","cabana","finca","guatape","cartagena","chunjie","ceramica","expreso","observatorio","libreria",...Object.keys(CUARTOS_2027)]);
// Row where the outline of each low table starts: things stand right on it.
const MESA = { ceramica: 122, expreso: 116, observatorio: 117 };
const SOBRE_MESA = { te: [83,9], cuadro: [85,26], locomotora: [82,16] }; // x, height
export function posicionDeco(cuarto,id) {
    const mesa = MESA[cuarto] || 119;
    if (SOBRE_MESA[id]) return [SOBRE_MESA[id][0], mesa - SOBRE_MESA[id][1]];
    if (ESPACIO_2027[id] === "mesa") return [DECOS_2027[id][0], DECOS_2027[id][1] + mesa - 117];
    if (id.startsWith("recuerdo_") && ["barichara","arbol"].includes(cuarto)) return [32,127];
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
export const sitio = id => id.startsWith("recuerdo_") ? "recuerdos-npc" : ESPACIO_2027[id] === "derecha" ? "rincon" : ESPACIO_2027[id];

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
export function compartenEspacio(cuarto,a,b) {
    return a !== b && (!!sitio(a) && sitio(a) === sitio(b) || paresDe(cuarto).has(`${a}|${b}`) || paresDe(cuarto).has(`${b}|${a}`));
}
export function sustituirEnPrevia(cuarto,ids,id,con) {
    if (!con) return ids.filter(d=>d!==id);
    return [...ids.filter(d=>d!==id&&!compartenEspacio(cuarto,id,d)),id];
}
// What is really shown: of two placed decorations that overlap, the newest stays (`ids` goes from oldest to newest).
export function sinChoques(cuarto,ids) {
    const quedan = [];
    for (const id of [...ids].reverse()) if (!quedan.some(q => compartenEspacio(cuarto,id,q))) quedan.unshift(id);
    return quedan;
}
