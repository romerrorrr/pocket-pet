// Physical slots, not item ownership. A pair only conflicts when both use the
// same visible space in that room. Functional furniture is never a slot.
export const CUARTOS_DECO = Object.freeze(["depto","te","bote","cabana","finca","guatape","cartagena","chunjie","ceramica","expreso","observatorio","libreria"]);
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
    const extra=[["maletas","regalos"],["locomotora","te"],["pendulo","yuanyang"],
        ["telescopio","maletas"],["telescopio","regalos"],["planetario","te"],["planetario","locomotora"],["movil_lunas","pendulo"],
        ["carrito_flores","telescopio"],["carrito_flores","maletas"],["carrito_flores","regalos"],["carrito_flores","xiaohan"],
        ["regadera_ramo","kumquat"],["flores_secas","grullas"]];
    extra.push(["maquina_costura","carrito_flores"],["maquina_costura","telescopio"],["maquina_costura","maletas"],["maquina_costura","regalos"],
        ["cesta_lana","estufa"],["manta_retazos","flores_secas"],["manta_retazos","grullas"]);
    if (cuarto !== "ceramica") extra.push(["maquina_costura","tanuki"],["cesta_lana","kintsugi"]);
    if (cuarto !== "ceramica") extra.push(["carrito_flores","tanuki"]);
    if (["depto","ceramica","expreso","observatorio"].includes(cuarto)) extra.push(["regadera_ramo","anioviejo"]);
    if (cuarto === "ceramica") return [...ceramica,...extra,["locomotora","tanuki"],["planetario","tanuki"]];
    extra.push(["telescopio","tanuki"]);
    if (cuarto === "expreso" || cuarto === "observatorio") return [...extra,["banderin","farolitos"],["anioviejo","kumquat"],["tanuki","regalos"],["maletas","tanuki"],["chiva","saco"],["estufa","kintsugi"]];
    extra.push(["maletas","tanuki"]);
    return [...extra,...comunes, ...(cuarto === "cabana" ? [["anioviejo","chiva"]] : [["anioviejo","peluche"]])];
}
export function compartenEspacio(cuarto,a,b) {
    return a !== b && paresDeco(cuarto).some(([x,y]) => (a===x&&b===y)||(a===y&&b===x));
}
export function sustituirEnPrevia(cuarto,ids,id,con) {
    if (!con) return ids.filter(d=>d!==id);
    return [...ids.filter(d=>d!==id&&!compartenEspacio(cuarto,id,d)),id];
}
