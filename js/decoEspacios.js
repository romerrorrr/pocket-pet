// Physical slots, not item ownership. A pair only conflicts when both use the
// same visible space in that room. Functional furniture is never a slot.
export const CUARTOS_DECO = Object.freeze(["depto","te","bote","cabana","finca","guatape","cartagena","chunjie","ceramica","expreso","observatorio","libreria"]);
// Checked against opaque sprite pixels at their actual coordinates.
const comunes = [
    ["cuadro","poster"], ["chiva","estufa"], ["tanuki","regalos"],
    ["banderin","orquidea"], ["banderin","farolitos"], ["kintsugi","estufa"]
];
const ceramica = [["anioviejo","kumquat"]];
// Smaller pieces can use the calibrated anchor of an existing object.
const ANCLAS = Object.freeze({
    crispetas_cine: "kintsugi",
    proyector_cine: "chiva",
    afiche_cine: "poster"
});
export const anclaDeco = id => ANCLAS[id] || id;

export function posicionDeco(cuarto,id) {
    // The bowl has a real built-in worktop in Pottery Studio; elsewhere it
    // sits on the foreground floor, outside the TV and both resting pets.
    if (id === "kintsugi" && cuarto !== "ceramica") return ["bote","finca","cartagena","chunjie"].includes(cuarto) ? [288,133] : [305,133];
    if (id === "anioviejo" && cuarto === "ceramica") return [246,118];
    return null;
}
export function paresDeco(cuarto) {
    const extra=[["maletas","regalos"],["locomotora","te"],["pendulo","yuanyang"],
        ["telescopio","maletas"],["telescopio","regalos"],["planetario","te"],["planetario","locomotora"],["movil_lunas","pendulo"]];
    if (cuarto === "ceramica") return [...ceramica,...extra,["locomotora","tanuki"],["planetario","tanuki"]];
    extra.push(["telescopio","tanuki"]);
    if (cuarto === "expreso" || cuarto === "observatorio") return [...extra,["banderin","farolitos"],["anioviejo","kumquat"],["tanuki","regalos"],["maletas","tanuki"],["chiva","saco"],["estufa","kintsugi"]];
    extra.push(["maletas","tanuki"]);
    return [...extra,...comunes, ...(cuarto === "cabana" ? [["anioviejo","chiva"]] : [["anioviejo","peluche"]])];
}
export function compartenEspacio(cuarto,a,b) {
    if (a === b) return false;
    const origen = anclaDeco(a);
    const destino = anclaDeco(b);
    return origen === destino || paresDeco(cuarto).some(
        ([x,y]) => (origen === x && destino === y) || (origen === y && destino === x)
    );
}
export function sustituirEnPrevia(cuarto,ids,id,con) {
    if (!con) return ids.filter(d=>d!==id);
    return [...ids.filter(d=>d!==id&&!compartenEspacio(cuarto,id,d)),id];
}
