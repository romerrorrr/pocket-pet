import { FIGURAS } from "./personajes_datos.js";

import { ACCESORIOS_TIENDA } from "./tienda.js";

import { ACC_MANTOU_SEMANALES } from "./semanal.js";

import { ZONA_2027, TRAS_EL_PIE_2027 } from "./calendario2027.js";

const CLAVE = "baozi_personaje";

export const IDS = [ "baozi", "mantou" ];

export const NOMBRES = {
    baozi: "Baozi",
    mantou: "Mantou"
};

export const CARAS_MANTOU = new Set([ "neutral", "feliz", "euforico", "cansada", "dormida", "triste", "enferma", "comiendo", "aburrido", "asqueado", "asustado", "curioso", "enamorado", "hambriento", "sorprendido" ]);

const PARECIDAS = {
    cansada: "dormida",
    aburrido: "cansada",
    decepcionado: "triste",
    enamorado: "feliz",
    euforico: "feliz",
    comiendo: "sorprendido",
    asustado: "sorprendido",
    curioso: "sorprendido",
    hambriento: "neutral",
    asqueado: "neutral"
};

const ACC_MANTOU = {
    bufanda: "tienda/acc_bufanda_mantou.png",
    lentes: "tienda/acc_lentes_mantou.png",
    gafascorazon: "tienda/acc_gafascorazon_mantou.png",
    gafasfiesta: "tienda/acc_gafasfiesta_mantou.png",
    ruana: "tienda/acc_ruana_mantou.png",
    sombrero: "tienda/acc_sombrero_mantou.png",
    vueltiao: "tienda/acc_vueltiao_mantou.png",
    aguadeno: "tienda/acc_aguadeno_mantou.png",
    gorrofiesta: "tienda/acc_gorrofiesta_mantou.png",
    boina: "tienda/acc_boina_mantou.png",
    antenas: "tienda/acc_antenas_mantou.png",
    jade: "tienda/acc_jade_mantou.png",
    pinzakoi: "tienda/acc_pinzakoi_mantou.png",
    buganvilla: "tienda/acc_buganvilla_mantou.png"
};

Object.assign(ACC_MANTOU, ACC_MANTOU_SEMANALES);

let id = "baozi";

export const ZONAS = [ [ "cuerpo", "Clothes" ], [ "cuello", "Neck" ], [ "cara", "Glasses" ], [ "cabeza", "Head" ] ];

const ZONA_DE = {
    capa_hojas:"cuerpo",collar_margaritas:"cuello",gorro_tulipan:"cabeza",
    capa_estrellas:"cuerpo",gorro_astronomo:"cabeza",collar_saturno:"cuello",gorra_expreso:"cabeza", bufanda_expreso:"cuello", cartera_expreso:"cuerpo",
    delantal: "cuerpo", panuelo_indigo: "cuello", pin_ume: "cabeza",
    lentes: "cara",
    gafascorazon: "cara",
    gafasfiesta: "cara",
    bufanda: "cuello",
    cascabel: "cuello",
    corbatin: "cuello",
    mochila: "cuello",
    ruana: "cuerpo",
    sueter: "cuerpo",
    camiseta: "cuerpo",
    overol: "cuerpo",
    chaleco: "cuerpo",
    hanfu: "cuerpo",
    tangzhuang: "cuerpo",
    impermeable: "cuerpo",
    pijama: "cuerpo",
    pollera: "cuerpo",
    conejito: "cuerpo",
    astronauta: "cuerpo",
    pintor: "cuerpo",
    opera: "cuerpo",
    ...ZONA_2027
};

export const zonaDe = a => ZONA_DE[a] || "cabeza";

const POR_POSE = new Set([ "capa_hojas","collar_margaritas","capa_estrellas","cartera_expreso", "delantal", "sueter", "camiseta", "overol", "chaleco", "hanfu", "tangzhuang", "impermeable", "pijama", "pollera", "conejito", "astronauta", "pintor", "opera", ...Object.keys(ZONA_2027).filter(a => ZONA_2027[a] === "cuerpo") ]);

let ropa = {
    baozi: {},
    mantou: {}
};

export const ropaDe = (quien = id) => ropa[quien] || {};

// Baozi estira un pie al sentarse y queda delante de la ropa. Estas piezas usan el mismo dibujo en las demás posturas.
const TRAS_EL_PIE = new Set([ "collar_saturno", "mochila", "ruana", ...TRAS_EL_PIE_2027 ]);

function arteDeAcc(a, quien, pose) {
    if (a === "amarillo" && quien === "baozi") return "tienda/acc_amarillo_baozi.png";
    if (quien === "baozi" && pose !== "parado" && TRAS_EL_PIE.has(a)) return `tienda/acc_${a}_sentado.png`;
    if (POR_POSE.has(a)) return `tienda/acc_${a}${quien === "mantou" ? "_mantou" : ""}${pose === "parado" ? "" : "_sentado"}.png`;
    return quien === "mantou" && ACC_MANTOU[a] || ACCESORIOS_TIENDA[a] || ARTE_FIESTA[a] || `amigos/acc_${a}.png`;
}

function capasDeRopa(puesta, quien, pose) {
    return ZONAS.map(([z]) => puesta[z]).filter(Boolean).map(a => ({
        src: arteDeAcc(a, quien, pose),
        tipo: "accesorio"
    }));
}

try {
    const guardado = localStorage.getItem(CLAVE);
    if (IDS.includes(guardado)) id = guardado;
} catch (e) {}

export const actual = () => id;

export const esMantou = () => id === "mantou";

export const nombre = (quien = id) => NOMBRES[quien] || "Baozi";

export const figura = (pose = "parado", quien = id) => FIGURAS.personajes[quien][pose === "parado" ? "parado" : "sentado"];

export const estilo = (quien = id) => FIGURAS.personajes[quien].estilo;

export function elegir(nuevo) {
    if (!IDS.includes(nuevo)) return;
    id = nuevo;
    try {
        localStorage.setItem(CLAVE, nuevo);
    } catch (e) {}
    nombrarAvisoRotar();
}

function nombrarAvisoRotar() {
    if (typeof document === "undefined") return;
    const el = document.querySelector("#aviso-rotar .texto-rotar");
    if (!el) return;
    if (!el.dataset.original) el.dataset.original = el.textContent;
    el.textContent = conNombre(el.dataset.original);
}

export function vestir(r) {
    ropa = {
        baozi: {
            ...r && r.baozi
        },
        mantou: {
            ...r && r.mantou
        }
    };
}

export function conRopa(puesta, quien, fn) {
    const antes = ropa;
    ropa = {
        ...ropa,
        [quien]: puesta
    };
    try {
        return fn();
    } finally {
        ropa = antes;
    }
}

let probando = null;

export function conAccesorio(a, fn) {
    probando = a;
    try {
        return fn();
    } finally {
        probando = null;
    }
}

export function restaurar(desdeGuardado) {
    if (IDS.includes(desdeGuardado)) elegir(desdeGuardado);
}

export function conNombre(texto) {
    return id === "baozi" ? texto : String(texto).replace(/\bBaozi\b/g, nombre());
}

nombrarAvisoRotar();

export function estadoDeArchivos(archivoOjo = "", archivoBoca = "") {
    const ojo = archivoOjo.replace(/\.png$/, "");
    const boca = archivoBoca.replace(/\.png$/, "");
    if (ojo === "ojo_dormida") return "dormida";
    if (ojo === "ojo_enferma") return "enferma";
    const esp = ojo.match(/^ojo_especial_(\w+)$/);
    if (esp) return esp[1] === "decepcionado" ? "triste" : esp[1];
    if (boca === "boca_especial_sorprendido") return "comiendo";
    if (ojo === "ojo_base_energia_baja") return "cansada";
    if (boca === "boca_base_feliz") return "feliz";
    if (boca === "boca_base_triste") return "triste";
    return "neutral";
}

export function caraMantou(estado) {
    let e = estado;
    for (let i = 0; i < 3 && !CARAS_MANTOU.has(e); i++) e = PARECIDAS[e] || "neutral";
    return `mantou/cara_${CARAS_MANTOU.has(e) ? e : "neutral"}.png`;
}

let accesorioFiesta = null;

const ARTE_FIESTA = {
    gorronoel: ACCESORIOS_TIENDA.gorronoel,
    amarillo: "tienda/acc_amarillo.png"
};

export function ponerAccesorioDeFiesta(a) {
    accesorioFiesta = ARTE_FIESTA[a] ? a : null;
}

export const accesorioDeFiesta = () => accesorioFiesta;

export function capas(archivoOjo, archivoBoca, pose = "parado", quien = id) {
    const puesta = {
        ...ropaDe(quien)
    };
    // La fiesta solo completa una cabeza libre, sin cambiar el conjunto guardado.
    if (accesorioFiesta && !puesta.cabeza && !probando) puesta.cabeza = accesorioFiesta;
    if (probando) puesta[zonaDe(probando)] = probando;
    return [ ...capasBase(archivoOjo, archivoBoca, pose, quien), ...capasDeRopa(puesta, quien, pose) ];
}

export function capasBase(archivoOjo, archivoBoca, pose, quien) {
    if (quien === "mantou") {
        const cuerpo = pose === "parado" ? "mantou/cuerpo.png" : "mantou/cuerpo_sentado.png";
        return [ {
            src: cuerpo,
            tipo: "cuerpo"
        }, {
            src: caraMantou(estadoDeArchivos(archivoOjo, archivoBoca)),
            tipo: "cara"
        } ];
    }
    const cuerpo = pose === "dormido" ? "caras/cuerpo_dormido.png" : pose === "sentado" ? "caras/cuerpo_sentado.png" : "caras/cuerpo.png";
    return [ {
        src: cuerpo,
        tipo: "cuerpo"
    }, {
        src: `caras/${archivoOjo}`,
        tipo: "ojos"
    }, {
        src: `caras/${archivoBoca}`,
        tipo: "boca"
    } ];
}