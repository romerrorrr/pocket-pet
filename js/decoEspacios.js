// Physical slots, not item ownership. A pair only conflicts when both use the
// same visible space in that room. Functional furniture is never a slot.
export const CUARTOS_DECO = Object.freeze(["depto","te","bote","cabana","finca","guatape","cartagena","chunjie","ceramica"]);
// Checked against opaque sprite pixels at their actual coordinates.
const comunes = [
    ["cuadro","poster"], ["chiva","estufa"], ["tanuki","regalos"],
    ["banderin","orquidea"], ["banderin","farolitos"], ["kintsugi","estufa"]
];
const ceramica = [["anioviejo","kumquat"]];
export function posicionDeco(cuarto,id) {
    // The bowl has a real built-in worktop in Pottery Studio; elsewhere it
    // sits on the foreground floor, outside the TV and both resting pets.
    if (id === "kintsugi" && cuarto !== "ceramica") return ["bote","finca","cartagena","chunjie"].includes(cuarto) ? [288,133] : [305,133];
    if (id === "anioviejo" && cuarto === "ceramica") return [246,118];
    return null;
}
export function paresDeco(cuarto) {
    if (cuarto === "ceramica") return ceramica;
    return [...comunes, ...(cuarto === "cabana" ? [["anioviejo","chiva"]] : [["anioviejo","peluche"]])];
}
export function compartenEspacio(cuarto,a,b) {
    return a !== b && paresDeco(cuarto).some(([x,y]) => (a===x&&b===y)||(a===y&&b===x));
}
export function sustituirEnPrevia(cuarto,ids,id,con) {
    if (!con) return ids.filter(d=>d!==id);
    return [...ids.filter(d=>d!==id&&!compartenEspacio(cuarto,id,d)),id];
}
