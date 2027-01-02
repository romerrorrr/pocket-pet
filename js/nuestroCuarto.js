import { cuadroDe, cuadroPiel } from "./mascotas.js";

import * as Tele from "./tele.js";

import { mascotaEn } from "./fiesta_escena.js";

import { ANIM_SEMANALES, DONDE_SEMANALES } from "./semanal.js";

import { NC_ITEMS, NC_ESTILOS } from "./nuestroCatalogo.js";
import { CUARTOS_2027 } from "./cuartos2027.js";
import { CATALOGO_2027 } from "./calendario2027.js";
import { LUZ_CUARTOS, LUCES_DECORACION, luzCuarto, luzDeMuebleFijo, colorDeFoco, pulsoDeLuz } from "./iluminacion.js";

export const W = 360, H = 160, PISO_Y = 118;

export const ESTILOS = [ [ "depto", "Apartment" ], [ "te", "Tea house" ], [ "bote", "Houseboat" ], [ "cabana", "Cabin" ], [ "finca", "Finca" ], [ "guatape", "Guatapé" ], [ "cartagena", "Cartagena" ], [ "chunjie", "Festival" ], [ "ceramica", "Pottery studio" ], [ "expreso", "Firefly Express" ], [ "observatorio", "Observatory" ], [ "libreria", "Old bookshop" ], ...Object.entries(CUARTOS_2027).map(([ id, c ]) => [ id, c.nombre ]) ];

const NOMBRE_ESTILO = Object.fromEntries(ESTILOS);
const FECHA_ESTILO = new Map(CATALOGO_2027.filter(c => c.tipo === "cuarto").map(c => [c.id, c.fecha]));

// Los estilos originales siguen siendo libres. No mostrar los futuros antes de su fecha;
// respetar lo que ya se compró, equipó o guardó en un diseño durante el modo de prueba.
export function estilosDisponibles(cuartos = [], cuarto = null, todos = false, ahora = Date.now()) {
    const propios = new Set(cuartos);
    for (const estilo of [cuarto?.estilo, ...(cuarto?.guardados || []).map(g => g?.estilo)]) {
        for (const id of Object.values(estilo || {})) propios.add(id);
    }
    return ESTILOS.filter(([id]) => todos || propios.has(id) || !FECHA_ESTILO.has(id) || new Date(`${FECHA_ESTILO.get(id)}T00:00:00`).getTime() <= ahora);
}

const MAX_PIEZAS = 80;

const OBJETOS_CUARTO = [ [ "heladera", "Fridge", "Furniture", "piso" ], [ "tele", "TV", "Furniture", "piso" ], [ "mesita", "Low table", "Furniture", "piso" ], [ "radio", "Record player", "Furniture", "piso" ], [ "balde", "Basket", "Furniture", "piso" ], [ "farol", "Lamp", "Lights", "techo" ], [ "corcho", "Board", "Wall", "pared" ], [ "calendario", "Calendar", "Wall", "pared" ], [ "botiquin", "Little cabinet", "Wall", "pared" ], [ "camara", "Camera", "Wall", "pared" ] ];

export const PESTANAS = [ "All", "Furniture", "Seating", "Lights", "Plants", "Wall", "Windows", "Rugs", "Decor", "Fishing", "Souvenirs" ];

export const TEMAS_FILTRO = [ [ "todos", "All styles" ], [ "china", "West Lake" ], [ "colombia", "Colombia" ], [ "cozy", "Cozy" ], [ "cuartos", "From your rooms" ] ];

const VARIANTES = {
    heladera: [ "depto", "te", "bote", "cabana", "finca", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    tele: [ "depto", "te", "bote", "cabana", "finca", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    mesita: [ "depto", "te", "cabana", "finca", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    radio: [ "depto", "finca", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    balde: [ "depto", "te", "bote", "finca", "guatape", "ceramica", "expreso", "observatorio", "libreria" ],
    farol: [ "depto", "te", "bote", "cabana", "finca", "guatape", "ceramica", "expreso", "observatorio", "libreria" ],
    corcho: [ "depto", "te", "cabana", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    calendario: [ "depto", "guatape", "ceramica", "expreso", "observatorio", "libreria" ],
    botiquin: [ "depto", "te", "bote", "guatape", "chunjie", "ceramica", "expreso", "observatorio", "libreria" ],
    camara: [ "depto", "ceramica", "expreso", "observatorio", "libreria" ]
};

for (const lista of Object.values(VARIANTES)) lista.push(...Object.keys(CUARTOS_2027));

const PARECIDO = {
    cartagena: "guatape",
    chunjie: "te",
    bote: "te",
    cabana: "finca",
    finca: "cabana",
    te: "depto",
    guatape: "depto"
};

export function aliasPieza(id) {
    const m = /^([a-z]+):([a-z]+)$/.exec(id);
    if (!m || !VARIANTES[m[2]] || VARIANTES[m[2]].includes(m[1])) return id;
    let t = m[1];
    for (let i = 0; i < 4 && !VARIANTES[m[2]].includes(t); i++) t = PARECIDO[t] || "depto";
    return `${VARIANTES[m[2]].includes(t) ? t : "depto"}:${m[2]}`;
}

const NC_ESTILO_NOMBRE = Object.fromEntries(NC_ESTILOS.map(([, id, n]) => [ id, n ]));

const MUEBLES_FONDO = {
    libreria: [ [ "ventana", "Window & low bookcase", "Furniture", "piso" ], [ "librero", "Tall bookcase & ladder", "Furniture", "piso" ], [ "fichero", "Card catalogue & ginkgo", "Plants", "piso" ] ],
    observatorio: [ [ "ventana", "Round window & chart drawers", "Furniture", "piso" ] ],
    expreso: [ [ "ventana", "Sleeper window & seat", "Furniture", "piso" ] ],
    ceramica: [ [ "ventana", "Pottery window & bench", "Furniture", "piso" ] ],
    depto: [ [ "ventana", "Window & sideboard", "Furniture", "piso" ] ],
    te: [ [ "ventana", "Moon window", "Furniture", "piso" ], [ "biombo", "Folding screen", "Furniture", "piso" ], [ "persiana", "Bamboo blind", "Wall", "pared" ], [ "rollo", "Scroll", "Wall", "pared" ] ],
    bote: [ [ "ventana", "Arch window & chest", "Furniture", "piso" ], [ "red", "Fishing net", "Wall", "pared" ], [ "remos", "Oars", "Furniture", "piso" ] ],
    cabana: [ [ "ventana", "Window & firewood", "Furniture", "piso" ], [ "chimenea", "Fireplace", "Furniture", "piso" ], [ "pino", "Little pine", "Plants", "piso" ] ],
    finca: [ [ "ventana", "Window & shelf", "Furniture", "piso" ], [ "tejido", "Woven wall & hat", "Wall", "pared" ], [ "sacos", "Coffee sacks", "Furniture", "piso" ] ],
    guatape: [ [ "puerta", "Yellow door", "Furniture", "piso" ], [ "ventana", "Window & cabinet", "Furniture", "piso" ], [ "rosas", "Roses", "Plants", "piso" ] ],
    cartagena: [ [ "ventana", "Mirror window & dresser", "Furniture", "piso" ], [ "fuente", "Courtyard window", "Wall", "pared" ], [ "silla", "Wicker chair", "Furniture", "piso" ] ],
    chunjie: [ [ "ventana", "Moon window & altar", "Furniture", "piso" ], [ "puerta", "Red door", "Furniture", "piso" ], [ "leon", "Lion head", "Decor", "piso" ] ]
};

for (const id in CUARTOS_2027) MUEBLES_FONDO[id] = CUARTOS_2027[id].muebles;

// Ventanas que tienen su propio dibujo del amanecer.
const CON_AMANECER = [ "ceramica", "expreso", "observatorio", "libreria", ...Object.keys(CUARTOS_2027) ].map(id => `x:${id}_ventana`);

const FUNCIONAN = new Set([ "heladera", "tele", "mesita", "radio", "balde", "farol", "corcho", "calendario", "botiquin", "camara" ]);

const CALIDA = [ 255, 200, 138 ], ROJA = [ 255, 146, 104 ], FUEGO = [ 255, 158, 88 ], FRIA = [ 160, 198, 255 ], ROSA = [ 255, 118, 178 ];

const farolDe = (color, y = 26) => ({
    focos: [ [ 10, y, 74, color, 1 ] ],
    emite: [ [ 0, 9, 20, 40 ] ]
});

const lamparaDe = (x0, y0, x1, y1, color = CALIDA) => ({
    focos: [ [ (x0 + x1) / 2, (y0 + y1) / 2 + 2, 64, color, 1 ] ],
    emite: [ [ x0, y0, x1, y1, 1 ] ]
});

const FOCOS = {
    "depto:farol": farolDe(CALIDA, 24),
    "te:farol": farolDe(ROJA, 22),
    "bote:farol": farolDe(CALIDA, 24),
    "cabana:farol": farolDe(CALIDA, 24),
    "finca:farol": farolDe(CALIDA, 23),
    "guatape:farol": farolDe(CALIDA),
    "cartagena:farol": farolDe(CALIDA),
    "chunjie:farol": farolDe(ROJA, 22),
    "libreria:farol": farolDe(CALIDA, 24),
    "x:libreria_ventana": lamparaDe(15, 57, 30, 65),
    "observatorio:farol": farolDe(CALIDA, 24),
    "expreso:farol": farolDe(CALIDA, 32),
    "ceramica:farol": farolDe(CALIDA, 32),
    "x:depto_ventana": lamparaDe(14, 58, 27, 69),
    "x:te_ventana": lamparaDe(8, 56, 18, 69),
    "x:bote_ventana": lamparaDe(12, 56, 18, 71),
    "x:cabana_ventana": lamparaDe(11, 61, 19, 71),
    "x:finca_ventana": lamparaDe(17, 60, 23, 73),
    "x:guatape_ventana": lamparaDe(7, 58, 21, 68),
    "x:cartagena_ventana": lamparaDe(8, 58, 22, 68),
    "x:chunjie_ventana": lamparaDe(14, 56, 28, 69, ROJA),
    "x:cabana_pino": {
        focos: [ [ 12, 36, 34, CALIDA, .7 ] ],
        emite: [ [ 0, 0, 24, 58, 1 ] ]
    },
    "m:mueble_lampara": {
        focos: [ [ 11, 11, 66, CALIDA, 1 ] ],
        emite: [ [ 1, 0, 20, 16 ] ]
    },
    "m:mueble_farol_pie": {
        focos: [ [ 9, 17, 56, ROJA, 1 ] ],
        emite: [ [ 1, 5, 14, 27 ] ]
    },
    "m:nc_china_farol_seda": {
        focos: [ [ 10, 18, 54, ROJA, 1 ] ],
        emite: [ [ 1, 6, 18, 29 ] ]
    },
    "m:nc_china_farol_palacio": {
        focos: [ [ 11, 17, 58, CALIDA, 1 ] ],
        emite: [ [ 4, 9, 18, 26 ] ]
    },
    "m:nc_co_lampara_mimbre": {
        focos: [ [ 14, 25, 62, CALIDA, 1 ] ],
        emite: [ [ 2, 9, 26, 26 ] ]
    },
    "m:nc_co_farol": {
        focos: [ [ 17, 22, 50, CALIDA, 1 ] ],
        emite: [ [ 13, 15, 22, 29 ] ]
    },
    "m:nc_cozy_lampara_arco": {
        focos: [ [ 36, 14, 66, CALIDA, 1 ] ],
        emite: [ [ 29, 4, 43, 17 ] ]
    },
    "m:nc_cozy_luces_fotos": {
        focos: [ 5, 18, 31, 43, 56, 69 ].map(x => [ x, 9, 20, CALIDA, .55 ]),
        emite: [ [ 0, 2, 73, 8, 640 ] ]
    },
    "m:nc_cozy_neon": {
        focos: [ [ 17, 14, 48, ROSA, .85 ] ],
        emite: [ [ 2, 4, 31, 26, 1 ] ]
    },
    "m:nc_cozy_dosel": {
        focos: [ [ 28, 34, 26, CALIDA, .5 ], [ 41, 38, 34, CALIDA, .7 ], [ 54, 34, 26, CALIDA, .5 ] ],
        emite: [ [ 35, 36, 49, 41, 600 ] ]
    },
    "m:nc_cozy_escritorio": {
        focos: [ [ 13, 10, 30, CALIDA, .85 ], [ 28, 14, 22, FRIA, .5 ] ],
        emite: [ [ 9, 2, 17, 8 ], [ 19, 9, 35, 17, 1 ] ]
    },
    luces: {
        focos: [ 6, 18, 29, 40, 52, 64 ].map(x => [ x, 6, 20, CALIDA, .8 ]),
        emite: [ [ 0, 0, 69, 8, 1 ] ]
    },
    farolitos: {
        focos: [ 8, 22, 36, 50 ].map(x => [ x, 9, 30, ROJA, .85 ]),
        emite: [ [ 3, 4, 55, 16 ] ]
    },
    estufa: {
        focos: [ [ 11, 19, 44, FUEGO, .9 ] ],
        emite: [ [ 5, 14, 17, 22 ] ]
    },
    chimenea: {
        focos: [ [ 43, 90, 84, FUEGO, 1 ] ],
        emite: [ [ 19, 72, 65, 102, 1 ] ]
    },
    tele: {
        focos: [ [ 27, 26, 46, FRIA, .95 ] ],
        emite: [ [ 8, 11, 45, 34 ] ]
    }
};

// Mismos colores y emisores que en la habitación principal. Mantener el catálogo
// de muebles y los identificadores de las partidas ya guardadas.
for (const id in LUZ_CUARTOS) {
    const [[x,y,col], mesa] = luzCuarto(id);
    FOCOS[`${id}:farol`] = {focos:[[x,y,74,col,1]],emite:[[Math.max(0,x-9),Math.max(0,y-10),Math.min(20,x+9),Math.min(40,y+11),330]]};
    const llave = `x:${id}_ventana`;
    if (!mesa) delete FOCOS[llave]; // no dejar halos flotantes en los cuartos sin velador
    else if (CUARTOS_2027[id]) FOCOS[llave] = lamparaDe(...CUARTOS_2027[id].lampara,mesa);
    else if (FOCOS[llave]) FOCOS[llave].focos[0][3] = mesa;
}
Object.assign(FOCOS,LUCES_DECORACION);
for (const [id,datos] of Object.entries(CUARTOS_2027)) {
    const origenVentana = [78-datos.lampara[0],66-datos.lampara[1]];
    for (const [mueble] of datos.muebles) {
        const extra = luzDeMuebleFijo(id,mueble,origenVentana);
        if (!extra) continue;
        const llave = `x:${id}_${mueble}`, antes = FOCOS[llave];
        FOCOS[llave] = antes ? {focos:[...antes.focos,...extra.focos],emite:[...antes.emite,...extra.emite],variacion:extra.variacion} : extra;
    }
}
export const focosDe = c => c && (FOCOS[c.id] || FOCOS[c.base]) || null;

const seApaga = c => !!focosDe(c) && !c.usa;

const RECUERDOS = new Set([ "westlake", "longjing", "lingyin", "leifeng" ]);

const DECOS_TECHO = new Set([ "luces", "farolitos", "banderin" ]);

const DECOS_PARED = new Set([ "poster", "cuadro", "postal", "fu", "orquidea" ]);

const DECOS_PLANTA = new Set([ "bonsai", "maceta", "orquidea" ]);

export class NuestroCuarto {
    constructor() {
        this.piezas = [];
        this.estilo = {
            pared: "depto",
            zocalo: "depto",
            piso: "depto"
        };
        this.guardados = [ null, null, null ];
        this.iniciado = false;
    }
    aObjeto() {
        return {
            piezas: this.piezas.map(p => ({
                ...p
            })),
            estilo: {
                ...this.estilo
            },
            guardados: this.guardados.map(g => g ? JSON.parse(JSON.stringify(g)) : null),
            iniciado: this.iniciado
        };
    }
    static desdeObjeto(o) {
        const c = new NuestroCuarto;
        if (!o || typeof o !== "object") return c;
        if (Array.isArray(o.piezas)) c.piezas = o.piezas.filter(p => p && typeof p.id === "string" && Number.isFinite(p.x) && Number.isFinite(p.y)).slice(0, MAX_PIEZAS).map(p => ({
            id: p.id,
            x: Math.round(p.x),
            y: Math.round(p.y),
            f: !!p.f,
            ...p.o ? {
                o: true
            } : {}
        }));
        for (const k of [ "pared", "zocalo", "piso" ]) if (o.estilo && (NOMBRE_ESTILO[o.estilo[k]] || NC_ESTILO_NOMBRE[o.estilo[k]])) c.estilo[k] = o.estilo[k];
        c.piezas = c.piezas.map(p => ({
            ...p,
            id: aliasPieza(p.id)
        }));
        c.iniciado = !!o.iniciado || c.piezas.length > 0;
        if (Array.isArray(o.guardados)) c.guardados = [ 0, 1, 2 ].map(i => {
            const g = o.guardados[i];
            if (!g || typeof g !== "object") return null;
            const d = NuestroCuarto.desdeObjeto({
                piezas: g.piezas,
                estilo: g.estilo
            });
            return {
                piezas: d.piezas,
                estilo: d.estilo
            };
        });
        return c;
    }
}

const TEMA_V122 = {
    mueble_mesa_te: "china",
    mueble_farol_pie: "china",
    mueble_biombo_lago: "china",
    mueble_cuadro_leifeng: "china",
    mueble_hamaca: "colombia",
    mueble_mochila: "colombia",
    mueble_cafeto: "colombia"
};

export const MUEBLES_TIENDA = [ [ "mueble_sofa", "Velvet sofa", "Seating", "piso" ], [ "mueble_librero", "Bookshelf", "Furniture", "piso" ], [ "mueble_lampara", "Floor lamp", "Lights", "piso" ], [ "mueble_alfombra", "Round rug", "Rugs", "alfombra" ], [ "mueble_mesa_te", "Tea table", "Furniture", "piso" ], [ "mueble_farol_pie", "Paper lantern", "Lights", "piso" ], [ "mueble_biombo_lago", "West Lake screen", "Furniture", "piso" ], [ "mueble_hamaca", "Hammock", "Seating", "piso" ], [ "mueble_mochila", "Wayuu mochila", "Wall", "pared" ], [ "mueble_cafeto", "Coffee plant", "Plants", "piso" ], [ "mueble_cuadro_leifeng", "Leifeng at sunset", "Wall", "pared" ] ];

const ANIM = {
    farolitos: [ 4, t => Math.floor(t / 450) % 4 ],
    banderin: [ 4, t => Math.floor(t / 380) % 4 ],
    orquidea: [ 4, t => Math.floor(t / 650) % 4 ],
    bonsai: [ 2, t => t % 6100 < 700 ? 1 : 0 ],
    maceta: [ 3, t => {
        const r = t % 5300;
        return r < 640 ? [ 1, 0, 2, 0 ][Math.floor(r / 160)] : 0;
    } ],
    ovni: [ 3, t => Math.floor(t / 500) % 3 ],
    poster: [ 3, t => Math.floor(t / 800) % 3 ],
    chiva: [ 2, t => {
        const r = t % 9e3;
        return r < 1500 ? Math.floor(r / 110) % 2 : 0;
    } ],
    peluche: [ 3, t => t % 9100 < 300 ? 2 : t % 4300 < 170 ? 1 : 0 ],
    bola_nieve: [ 4, t => Math.floor(t / 600) % 4 ],
    gato_suerte: [ 3, t => [ 0, 1, 2, 1 ][Math.floor(t / 260) % 4] ]
};

for (const [id, a] of Object.entries(ANIM_SEMANALES)) ANIM[id] = [ a.n, a.cuadro ];

for (const [id, donde] of Object.entries(DONDE_SEMANALES)) if (donde === "techo") DECOS_TECHO.add(id); else if (donde === "pared") DECOS_PARED.add(id);

// Los rollos de los eternos ya vienen montados en seda y el pez se mueve. Salen de herramientas/guardian/rollos.py.
const ROLLO_VIVO = { kunpeng: [ 12, 2000 ], yuma: [ 12, 2400 ], yinyang: [ 36, 6000 ], fuzhu: [ 24, 6000 ], zhulong: [ 24, 6000 ] };
const rolloVivo = id => {
    const [ n, dura ] = ROLLO_VIVO[id];
    return { src: `pesca/rollo_${id}_anim.png`, n, cuadro: t => Math.floor(t / dura * n) % n };
};

export function catalogo({cuartos: cuartos = [], decos: decos = [], peces: peces = [], sellados: sellados = [], muebles: muebles = [], estilos: estilos = [], todos: todos = false}) {
    const L = [];
    const temas = [ "depto", ...cuartos.filter(t => NOMBRE_ESTILO[t] && t !== "depto") ];
    for (const t of temas) {
        for (const [a, nombre, pestana, donde] of MUEBLES_FONDO[t] || []) L.push({
            id: `x:${t}_${a}`,
            src: `cuarto2/${t}_${a}.png`,
            nombre: nombre,
            de: NOMBRE_ESTILO[t],
            pestana: pestana,
            donde: donde,
            base: a,
            tema: "cuartos"
        });
        for (const [a, nombre, pestana, donde] of OBJETOS_CUARTO) if (!VARIANTES[a] || VARIANTES[a].includes(t)) L.push({
            id: `${t}:${a}`,
            src: t === "depto" ? `pieza/${a}.png` : `pieza/${t}/${a}.png`,
            nombre: nombre,
            de: NOMBRE_ESTILO[t],
            pestana: pestana,
            donde: donde,
            base: a,
            usa: FUNCIONAN.has(a),
            tema: "cuartos"
        });
    }
    L.push({
        id: "x:monstera",
        src: "cuarto2/monstera.png",
        nombre: "Monstera",
        de: "Apartment",
        pestana: "Plants",
        donde: "piso",
        tema: "cozy"
    });
    for (const [id, nombre, pestana, donde] of MUEBLES_TIENDA) if (muebles.includes(id)) L.push({
        id: `m:${id}`,
        src: `cuarto2/${id}.png`,
        nombre: nombre,
        de: "Shop",
        pestana: pestana,
        donde: donde,
        base: id === "mueble_lampara" || id === "mueble_farol_pie" ? "farol" : id,
        tema: TEMA_V122[id] || "cozy"
    });
    for (const [id, nombre, pestana, donde, , tema, luz] of NC_ITEMS) if (muebles.includes(id)) L.push({
        id: `m:${id}`,
        src: `cuarto2/${id}.png`,
        nombre: nombre,
        de: {
            china: "West Lake",
            colombia: "Colombia",
            cozy: "Cozy",
            ventana: "Window"
        }[tema],
        pestana: pestana,
        donde: donde,
        base: id,
        tema: tema === "ventana" ? "todos" : tema,
        luz: luz,
        deNoche: tema === "ventana"
    });
    for (const id of sellados) if (RECUERDOS.has(id)) L.push({
        id: `r:${id}`,
        src: `pieza/recuerdo_${id}.png`,
        nombre: {
            westlake: "West Lake",
            longjing: "Longjing",
            lingyin: "Lingyin",
            leifeng: "Leifeng"
        }[id],
        de: "Souvenir",
        pestana: "Souvenirs",
        donde: "piso",
        tema: "cuartos"
    });
    for (const d of decos) {
        const donde = DECOS_TECHO.has(d.id) || (LUCES_DECORACION[d.id] && DONDE_SEMANALES[d.id] === "techo") ? "techo" : DECOS_PARED.has(d.id) ? "pared" : "piso";
        const an = ANIM[d.id] && d.arte && d.arte.replace("/deco_", "/anim_");
        L.push({
            tema: "cuartos",
            id: `d:${d.id}`,
            src: d.arte,
            nombre: d.nombre,
            de: "Decoration",
            pestana: DECOS_PLANTA.has(d.id) ? "Plants" : FOCOS[d.id] ? "Lights" : "Decor",
            donde: donde,
            base: d.id,
            anim: an ? {
                src: an,
                n: ANIM[d.id][0],
                cuadro: ANIM[d.id][1]
            } : null
        });
    }
    for (const p of peces) L.push({
        id: `p:${p.id}`,
        src: p.id === "hilo_rojo" || p.eterno ? `pesca/rollo_${p.id}.png` : `pesca/pez_${p.id}.png`,
        nombre: p.nombre,
        de: p.eterno ? "Eternal scroll" : p.mitico ? "Mythic scroll" : "Fish trophy",
        pestana: "Fishing",
        donde: "pared",
        placa: p.eterno ? null : p.mitico ? "rollo" : "marco",
        anim: p.eterno ? rolloVivo(p.id) : null,
        tema: "cuartos"
    });
    L.estilos = estilos;
    L.cuartos = cuartos;
    L.todos = todos;
    return L;
}

const ICO = {
    deshacer: 8,
    estilo: 9,
    disenos: 10,
    decorar: 11,
    listo: 12,
    voltear: 13,
    adelante: 14,
    atras: 15,
    guardar: 16,
    filtro: 17,
    volver: 18
};

export function abrirNuestroCuarto(o) {
    const cat = new Map(o.catalogo.map(c => [ c.id, c ]));
    const cuarto = o.cuarto;
    cuarto.piezas = cuarto.piezas.map(p => ({
        ...p,
        id: aliasPieza(p.id)
    })).filter(p => cat.has(p.id));
    cuarto.iniciado = true;
    const sonar = n => {
        try {
            o.sonar && o.sonar(n);
        } catch (e) {}
    };
    const imgs = new Map;
    const img = src => {
        if (!imgs.has(src)) {
            const i = new Image;
            i.onload = () => pintar();
            i.src = o.arte(src);
            imgs.set(src, i);
        }
        return imgs.get(src);
    };
    const listo = i => i && i.complete && i.naturalWidth > 0;
    setTimeout(() => o.catalogo.forEach(c => img(c.src)), 0);
    const placas = new Map;
    function placa(src, tipo) {
        if (placas.has(src)) return placas.get(src);
        const p = img(src);
        if (!listo(p)) return null;
        if (tipo === "rollo") {
            const w = Math.ceil(p.naturalWidth / 2) + 12, h = Math.ceil(p.naturalHeight / 2) + 16;
            const c = document.createElement("canvas");
            c.width = w + 4;
            c.height = h + 6;
            const x = c.getContext("2d");
            x.imageSmoothingEnabled = false;
            x.fillStyle = "#3a2a1a";
            x.fillRect(2, 3, w, h);
            x.fillStyle = "#f4ead2";
            x.fillRect(3, 4, w - 2, h - 2);
            x.fillStyle = "#e4d6b4";
            x.fillRect(3, h - 2, w - 2, 1);
            x.fillStyle = "#b0302c";
            x.fillRect(w - 6, h - 8, 4, 4);
            x.drawImage(p, 0, 0, p.naturalWidth, p.naturalHeight, 8, 9, Math.ceil(p.naturalWidth / 2), Math.ceil(p.naturalHeight / 2));
            for (const y of [ 0, h + 2 ]) {
                x.fillStyle = "#1e4a36";
                x.fillRect(0, y, w + 4, 4);
                x.fillStyle = "#5aa07a";
                x.fillRect(1, y + 1, w + 2, 1);
                x.fillStyle = "#d6b05c";
                x.fillRect(0, y + 1, 1, 2);
                x.fillRect(w + 3, y + 1, 1, 2);
            }
            x.fillStyle = "#6a4a2a";
            x.fillRect((w >> 1) + 1, 0, 2, 1);
            placas.set(src, c);
            return c;
        }
        const w = p.naturalWidth + 8, h = p.naturalHeight + 8;
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h + 3;
        const x = c.getContext("2d");
        x.fillStyle = "#28180f";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#5c3a28";
        x.fillRect(1, 1, w - 2, h - 2);
        x.fillStyle = "#7a5036";
        x.fillRect(2, 2, w - 4, h - 4);
        x.fillStyle = "#9c6c48";
        x.fillRect(2, 2, w - 4, 1);
        x.drawImage(p, 4, 4);
        x.fillStyle = "#785a28";
        x.fillRect((w >> 1) - 4, h - 2, 8, 4);
        x.fillStyle = "#d6b05c";
        x.fillRect((w >> 1) - 3, h - 1, 6, 2);
        placas.set(src, c);
        return c;
    }
    const dibujo = id => {
        const c = cat.get(id);
        if (!c) return null;
        if (c.placa) return placa(c.src, c.placa);
        const i = img(c.src);
        return listo(i) ? i : null;
    };
    const tam = id => {
        const d = dibujo(id);
        return d ? [ d.naturalWidth || d.width, d.naturalHeight || d.height ] : [ 16, 16 ];
    };
    const raiz = document.createElement("div");
    raiz.className = o.en ? "nc nc-previa" : "nc";
    const ic = id => `<i class="ico" style="--i:${ICO[id]}" aria-hidden="true"></i>`;
    raiz.innerHTML = `\n      <div class="nc-escena"><canvas width="${W}" height="${H}"></canvas></div>\n      <div class="nc-lado izq">\n        <button class="nc-bt" data-nc="cerrar" aria-label="Back">${ic("volver")}</button>\n        <button class="nc-bt" data-nc="deshacer">${ic("deshacer")}<span>Undo</span></button>\n      </div>\n      <div class="nc-lado der">\n        <button class="nc-bt verde" data-nc="editar">${ic("decorar")}<span>Decorate</span></button>\n        <button class="nc-bt verde" data-nc="listo">${ic("listo")}<span>Done</span></button>\n        <button class="nc-bt" data-nc="estilo">${ic("estilo")}<span>Style</span></button>\n        <button class="nc-bt" data-nc="disenos">${ic("disenos")}<span>Layouts</span></button>\n      </div>\n      <span class="nc-barrita oculto">\n        <button class="nc-bt" data-nc="voltear">${ic("voltear")}<span>Flip</span></button>\n        <button class="nc-bt" data-nc="adelante">${ic("adelante")}<span>Front</span></button>\n        <button class="nc-bt" data-nc="atras">${ic("atras")}<span>Back</span></button>\n        <button class="nc-bt" data-nc="guardar">${ic("guardar")}<span>Put away</span></button>\n      </span>\n      <div class="nc-cajon"></div>`;
    (o.en || document.body).appendChild(raiz);
    const canvas = raiz.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    const cajon = raiz.querySelector(".nc-cajon");
    const barrita = raiz.querySelector(".nc-barrita");
    const st = {
        editando: !o.en && cuarto.piezas.length === 0,
        sel: -1,
        pestana: "All",
        tema: "todos",
        panel: "cosas",
        historia: [],
        arrastre: null
    };
    const foto = () => JSON.stringify(cuarto.aObjeto());
    const recordar = () => {
        st.historia.push(foto());
        if (st.historia.length > 40) st.historia.shift();
    };
    function tejer(src, y0, y1) {
        const t = img(src);
        if (!listo(t)) return;
        for (let x = 0; x < W; x += t.naturalWidth) for (let y = y0; y < y1; y += t.naturalHeight) {
            const w = Math.min(t.naturalWidth, W - x), h = Math.min(t.naturalHeight, y1 - y);
            ctx.drawImage(t, 0, 0, w, h, x, y, w, h);
        }
    }
    function pintar() {
        ctx.clearRect(0, 0, W, H);
        tejer(`cuarto2/pared_${cuarto.estilo.pared}.png`, 6, 92);
        tejer(`cuarto2/zocalo_${cuarto.estilo.zocalo}.png`, 92, PISO_Y);
        tejer(`cuarto2/piso_${cuarto.estilo.piso}.png`, PISO_Y, H);
        ctx.fillStyle = "#24170f";
        ctx.fillRect(0, 0, W, 6);
        ctx.fillStyle = "#4a2f22";
        ctx.fillRect(0, 3, W, 1);
        let g = ctx.createLinearGradient(0, 6, 0, 16);
        g.addColorStop(0, "rgba(20,10,10,.35)");
        g.addColorStop(1, "rgba(20,10,10,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 6, W, 10);
        g = ctx.createLinearGradient(0, PISO_Y, 0, PISO_Y + 6);
        g.addColorStop(0, "rgba(10,6,6,.45)");
        g.addColorStop(1, "rgba(10,6,6,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, PISO_Y, W, 6);
        if (st.editando) {
            ctx.fillStyle = "rgba(255,255,255,.16)";
            for (let x = 4; x < W; x += 8) for (let y = 10; y < H; y += 8) ctx.fillRect(x, y, 1, 1);
        }
        const cosas = cuarto.piezas.map((p, i) => {
            const c = cat.get(p.id);
            const h = tam(p.id)[1];
            return {
                k: c && c.donde === "piso" ? p.y + h : c && c.donde === "alfombra" ? 0 : c && c.donde === "techo" ? 999 : -1,
                i: i,
                p: p
            };
        });
        if (!st.editando) for (const a of actores) cosas.push({
            k: a.pie,
            a: a
        });
        cosas.sort((u, v) => u.k === -1 && v.k === -1 ? u.i - v.i : u.k - v.k || (u.i || 0) - (v.i || 0));
        for (const c of cosas) {
            if (c.a) {
                dibujarActor(c.a);
                continue;
            }
            const p = c.p, i = c.i;
            const d = dibujo(p.id);
            if (!d) continue;
            const [w, h] = tam(p.id);
            if (cat.get(p.id).donde === "piso" && p.y + h > PISO_Y + 1) {
                ctx.fillStyle = "rgba(10,6,6,.28)";
                ctx.fillRect(p.x + 2, p.y + h - 1, w - 4, 2);
            }
            const ci = cat.get(p.id);
            let dd = d, sx = 0, fw = w, fh = h, ox = 0, oy = 0;
            if ((ci.base === "ventana" || ci.deNoche) && nocheAhora()) {
                const v = img(ci.src.replace(".png", nocheAhora() === 1 ? "_noche.png" : CON_AMANECER.includes(ci.id) && new Date().getHours() < 8 ? "_amanecer.png" : "_atardecer.png"));
                if (listo(v)) dd = v;
            }
            if (ci.anim && !(p.o && focosDe(ci))) {
                const a = img(ci.anim.src);
                if (listo(a)) {
                    dd = a;
                    fw = Math.floor(a.naturalWidth / ci.anim.n);
                    fh = a.naturalHeight;
                    sx = ci.anim.cuadro(performance.now()) * fw;
                    ox = Math.round((w - fw) / 2);
                    oy = h - fh;
                }
            }
            if (p.o && focosDe(ci)) dd = imagenApagada(dd, ci);
            ctx.save();
            if (p.f) {
                ctx.translate(p.x + w, p.y);
                ctx.scale(-1, 1);
            } else ctx.translate(p.x, p.y);
            ctx.drawImage(dd, sx, 0, fw, fh, ox, oy, fw, fh);
            if (ci.base === "chimenea" && !p.o) llamas(18, 66, 101);
            ctx.restore();
            if (ci.base === "tele" && !st.editando) Tele.dibujar(ctx, p.f ? p.x + w - 46 : p.x + 8, p.y + 11, performance.now(), {
                noche: nocheAhora() === 1
            });
            if (st.editando && i === st.sel) {
                ctx.strokeStyle = st.arrastre ? libre(p) ? "#7ce07c" : "#ff6060" : "#f0c860";
                ctx.setLineDash([ 2, 2 ]);
                ctx.lineWidth = 1;
                ctx.strokeRect(p.x - 1.5, p.y - 1.5, w + 3, h + 3);
                ctx.setLineDash([]);
            }
        }
        if (!st.editando) {
            noche();
            halosDeObjetos();

        }
        for (const c of corazones) {
            const t = (performance.now() - c.t0) / 1e3;
            if (t > 1.2) continue;
            ctx.globalAlpha = 1 - t / 1.2;
            ctx.fillStyle = "#ff6f94";
            const x = Math.round(c.x), y = Math.round(c.y - t * 16);
            ctx.fillRect(x - 2, y, 2, 2);
            ctx.fillRect(x + 1, y, 2, 2);
            ctx.fillRect(x - 3, y + 1, 7, 2);
            ctx.fillRect(x - 2, y + 3, 5, 1);
            ctx.fillRect(x - 1, y + 4, 3, 1);
            ctx.fillRect(x, y + 5, 1, 1);
            ctx.globalAlpha = 1;
        }
    }
    function llamas(x0, x1, base) {
        const ahora = performance.now();
        const n = Math.floor((x1 - x0 - 8) / 5);
        for (let i = 0; i <= n; i++) {
            const cx = x0 + 6 + i * 5;
            const centro = 1 - Math.abs(i - n / 2) / (n / 2 + 1);
            const t = ahora / 140 + i * 2.3;
            const alto = Math.max(2, Math.round((7 + 9 * centro) * (.75 + .25 * Math.sin(t) + .12 * Math.sin(t * 2.7))));
            for (let k = 0; k < alto; k++) {
                const ancho = Math.max(0, Math.round(2.4 * (1 - k / alto)));
                const dx = Math.round(Math.sin(t * 1.3 + k * .5) * (k / alto) * 1.5);
                for (let xx = cx - ancho; xx <= cx + ancho; xx++) {
                    const borde = Math.abs(xx - cx) >= ancho;
                    ctx.fillStyle = k < 2 || !borde ? k > alto * .6 ? "rgb(255,170,70)" : "rgb(255,226,140)" : "rgb(236,104,48)";
                    ctx.fillRect(xx + dx, base - k, 1, 1);
                }
            }
        }
        for (let i = 0; i < 3; i++) {
            const t = (ahora / 1100 + i * .37) % 1;
            const x = x0 + 12 + (i * 17 + Math.floor(ahora / 1100) * 7) % (x1 - x0 - 20);
            ctx.fillStyle = `rgba(255,200,110,${(1 - t).toFixed(2)})`;
            ctx.fillRect(Math.round(x + Math.sin(t * 9) * 2), Math.round(base - 18 - t * 20), 1, 1);
        }
    }
    const corazones = [];
    const actores = [];
    let x0 = o.en ? 64 : 150;
    for (const q of o.personajes || []) {
        actores.push({
            tipo: "personaje",
            quien: q,
            x: x0,
            pie: 150,
            meta: x0,
            paso: -1,
            espejo: false,
            espera: o.en ? 1e9 : 2 + Math.random() * 3
        });
        x0 += 70;
    }
    if (o.mascota) actores.push({
        tipo: "mascota",
        quien: o.mascota,
        x: 90,
        pie: 146,
        meta: 90,
        paso: -1,
        espejo: false,
        espera: 4
    });
    const nocheAhora = () => {
        if (o.noche) return o.noche();
        const h = (new Date).getHours();
        return h >= 19 || h < 5 ? 1 : h >= 17 || h < 8 ? .45 : 0;
    };
    function dibujarActor(a) {
        if (a.tipo === "personaje") {
            const dormido = nocheAhora() === 1 && a.paso < 0 && (new Date).getHours() >= 22;
            try {
                mascotaEn(ctx, {
                    quien: a.quien,
                    cara: a.cara || "feliz",
                    x: a.x,
                    pie: a.pie,
                    pose: a.paso >= 0 ? "parado" : "sentado",
                    paso: a.paso,
                    espejo: a.espejo
                });
            } catch (e) {}
            a.alto = 62;
            return dormido;
        }
        const camina = a.paso >= 0;
        const parpadea = !camina && performance.now() % 4200 < 160;
        const i2 = cuadroPiel(a.quien, o.mascotaPiel, cuadroDe(a.quien, camina ? "camina" : parpadea ? "parpadeo" : "sienta", performance.now()));
        if (!i2) return;
        const w = i2.width, h = i2.height;
        a.alto = h;
        ctx.fillStyle = "rgba(0,0,0,.25)";
        ctx.fillRect(Math.round(a.x - w / 2 + 3), a.pie, w - 6, 1);
        ctx.save();
        if (a.espejo) {
            ctx.translate(Math.round(a.x + w / 2), 0);
            ctx.scale(-1, 1);
            ctx.drawImage(i2, 0, a.pie - h);
        } else ctx.drawImage(i2, Math.round(a.x - w / 2), a.pie - h);
        ctx.restore();
    }
    function moverActores(dt) {
        for (const a of actores) {
            if (a.paso >= 0) {
                const d = a.meta - a.x, v = a.tipo === "mascota" ? 22 : 18;
                if (Math.abs(d) < 1) {
                    a.paso = -1;
                    a.espera = 3 + Math.random() * 6;
                } else {
                    a.x += Math.sign(d) * Math.min(Math.abs(d), v * dt);
                    // Se acerca o se aleja de a poco mientras camina, sin saltar de altura.
                    a.pie = Math.round(a.pie0 + (a.metaPie - a.pie0) * Math.min(1, Math.abs(a.x - a.x0) / Math.max(1, Math.abs(a.meta - a.x0))));
                    a.paso += dt * 6;
                    a.espejo = d > 0 ? a.tipo === "personaje" : a.tipo !== "personaje";
                }
            } else if ((a.espera -= dt) <= 0) {
                // Un sitio que no esté ocupado por otro: nadie se para encima de nadie.
                const lejos = x => Math.min(...actores.filter(b => b !== a).map(b => Math.abs(b.meta - x)));
                const sitios = Array.from({ length: 12 }, () => 40 + Math.random() * 280);
                a.meta = sitios.find(x => lejos(x) >= 42) ?? sitios.sort((x, y) => lejos(y) - lejos(x))[0];
                a.x0 = a.x;
                a.pie0 = a.pie;
                a.metaPie = a.tipo === "mascota" ? 140 + Math.round(Math.random() * 10) : 146 + Math.round(Math.random() * 8);
                a.paso = 0;
            }
        }
    }
    const BAY = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];
    let luzHecha = null;
    const datosDe = new Map;
    function pixelesDe(i) {
        if (!listo(i)) return null;
        if (!datosDe.has(i.src)) {
            const c = document.createElement("canvas");
            c.width = i.naturalWidth;
            c.height = i.naturalHeight;
            const x = c.getContext("2d");
            x.drawImage(i, 0, 0);
            datosDe.set(i.src, x.getImageData(0, 0, c.width, c.height).data);
        }
        return datosDe.get(i.src);
    }
    const apagadas = new Map, halos = new Map;
    function imagenApagada(i,c) {
        const k=c.id+"|"+(i.src||"");
        if (apagadas.has(k)) return apagadas.get(k);
        const w=i.naturalWidth||i.width,h=i.naturalHeight||i.height;
        if (!w||!h) return i;
        const cv=document.createElement("canvas"); cv.width=w;cv.height=h;
        const g=cv.getContext("2d");g.drawImage(i,0,0);
        const im=g.getImageData(0,0,w,h),d=im.data;
        for (const [x0,y0,x1,y1,claro] of focosDe(c).emite) {
            for (let y=Math.max(0,y0);y<=Math.min(h-1,y1);y++) for(let x=Math.max(0,x0);x<=Math.min(w-1,x1);x++){
                const k=(y*w+x)*4;
                if (!d[k+3] || (claro && d[k]+d[k+1]+d[k+2] < (claro>1?claro:520))) continue;
                for(let j=0;j<3;j++)d[k+j]=Math.round(d[k+j]*.53);
            }
        }
        g.putImageData(im,0,0);apagadas.set(k,cv);return cv;
    }
    function haloDe(x,y,r,col,a) {
        const clave=`${r}|${col.join(",")}|${Math.round(a*40)}`;
        a=Math.round(a*40)/40;
        if (!a) return;
        let cv=halos.get(clave);
        if(!cv){
            cv=document.createElement("canvas");cv.width=cv.height=r*2+1;
            const g=cv.getContext("2d");
            for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
                const q=1-Math.hypot(i,j*1.12)/r;
                if(q<=0||BAY[(j%4+4)%4*4+(i%4+4)%4]>16*q)continue;
                g.fillStyle=`rgba(${col.join(",")},${(q*a).toFixed(3)})`;g.fillRect(i+r,j+r,1,1);
            }
            halos.set(clave,cv);
            if(halos.size>160)halos.delete(halos.keys().next().value);
        }
        ctx.save();ctx.globalCompositeOperation="screen";ctx.drawImage(cv,Math.round(x)-r,Math.round(y)-r);ctx.restore();
    }
    function halosDeObjetos() {
        const n=nocheAhora(), ahora=performance.now();
        for (const p of cuarto.piezas) {
            const c=cat.get(p.id), luz=focosDe(c);
            if (!c||!luz||p.o||!dibujo(p.id)) continue;
            // El mapa ambiental ya contiene las luces normales de noche. Añadir el halo
            // local durante el día, y los cambios de color de los sprites animados de noche.
            const fuerza=n===1 ? (luz.variacion ? .55 : .16) : n ? .28 : .14;
            const [w,h]=tam(p.id), a=c.anim&&img(c.anim.src), listoAnim=a&&listo(a);
            const dx=listoAnim?Math.round((w-a.naturalWidth/c.anim.n)/2)+1:0;
            const dy=listoAnim?h-a.naturalHeight+1:0;
            const cuadro=listoAnim?Math.max(0,Math.min(c.anim.n-1,c.anim.cuadro(ahora)|0)):Math.floor(ahora/180)%4;
            luz.focos.forEach(([x,y,r,col,f],i)=>{
                const xx=p.f?p.x+w-1-x-dx:p.x+x+dx;
                haloDe(xx,p.y+y+dy,Math.max(5,Math.round(r*.43)),colorDeFoco(col,luz.variacion,cuadro,i),f*fuerza*pulsoDeLuz(luz.variacion,cuadro));
            });
        }
    }
    function hacerLuz(n) {
        const manana = (new Date).getHours() < 12;
        const clave = `${n}|${manana}|${cuarto.piezas.map(p => `${p.id},${p.x},${p.y},${p.f ? 1 : 0}${p.o ? "o" : ""}`).join(";")}`;
        if (luzHecha && luzHecha.clave === clave && !luzHecha.falta) return luzHecha;
        const amb = n === 1 ? [ 78, 80, 124 ] : manana ? [ 206, 180, 184 ] : [ 190, 150, 144 ];
        const R = new Float32Array(W * H * 3), B = new Float32Array(W * H * 3), libreDeLuz = new Uint8Array(W * H);
        let falta = false;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            const k = (y * W + x) * 3, vx = (x - W / 2) / (W / 2), vy = (y - H * .45) / (H * .6);
            const q = Math.floor(Math.max(0, Math.min(1, vx * vx * .6 + vy * vy * .7 - .35)) * 3 + (BAY[y % 4 * 4 + x % 4] / 16 - .47) * .45) / 3;
            for (let c = 0; c < 3; c++) R[k + c] = amb[c] * (1 - .3 * Math.max(0, q));
        }
        for (const p of cuarto.piezas) {
            const c = cat.get(p.id);
            if (!c) continue;
            const [w, h] = tam(p.id), px = x => p.f ? p.x + w - 1 - x : p.x + x;
            if (c.base === "ventana" || c.deNoche) {
                const dia = pixelesDe(img(c.src)), otra = pixelesDe(img(c.src.replace(".png", n === 1 ? "_noche.png" : CON_AMANECER.includes(c.id) && new Date().getHours() < 8 ? "_amanecer.png" : "_atardecer.png")));
                if (!dia || !otra) falta = true; else for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                    const o = (y * w + x) * 4, X = px(x), Y = p.y + y;
                    if (dia[o + 3] < 200 || X < 0 || X >= W || Y < 0 || Y >= H) continue;
                    const cambia = Math.abs(dia[o] - otra[o]) + Math.abs(dia[o + 1] - otra[o + 1]) + Math.abs(dia[o + 2] - otra[o + 2]) > 6;
                    const ciudad = c.id === "m:nc_ventana_ciudad" && x > 5 && x < w - 6 && y > 13 && y < h - 8;
                    libreDeLuz[Y * W + X] = cambia || ciudad ? 1 : 0;
                }
            }
            const foco = p.o ? null : focosDe(c);
            if (!foco) continue;
            const arte = pixelesDe(img(c.src));
            if (!arte) falta = true;
            for (const [x0, y0, x1, y1, claro] of foco.emite) for (let y = Math.max(0,y0); y <= Math.min(y1, h - 1); y++) for (let x = Math.max(0,x0); x <= Math.min(x1, w - 1); x++) {
                const X = px(x), Y = p.y + y, o = (y * w + x) * 4;
                if (!arte || X < 0 || X >= W || Y < 0 || Y >= H || c.base !== "chimenea" && arte[o + 3] < 200) continue;
                if (claro && c.base !== "chimenea" && arte[o] + arte[o + 1] + arte[o + 2] < (claro > 1 ? claro : 520)) continue;
                libreDeLuz[Y * W + X] = 1;
            }
            for (const [fx, fy, rad, col, f] of foco.focos) {
                const X0 = px(fx), Y0 = p.y + fy, fuerza = f * (n === 1 ? 1 : .55);
                for (let y = Math.max(0, Math.floor(Y0 - rad)); y < Math.min(H, Y0 + rad); y++) for (let x = Math.max(0, Math.floor(X0 - rad)); x < Math.min(W, X0 + rad); x++) {
                    const d = Math.hypot(x - X0, (y - Y0) * 1.12) / rad;
                    if (d >= 1) continue;
                    const t = BAY[y % 4 * 4 + x % 4] / 16 - .47, k = (y * W + x) * 3;
                    const q = Math.max(0, Math.min(1, Math.floor(Math.pow(1 - d, 1.2) * fuerza * 1.6 * 5 + t * .9) / 5));
                    const b = Math.max(0, Math.min(3, Math.floor((1 - d / .62) * 3 + t * .5 + .15)));
                    for (let c = 0; c < 3; c++) {
                        if (q) R[k + c] += (Math.max(R[k + c], col[c]) - R[k + c]) * q;
                        if (b) B[k + c] = Math.max(B[k + c], col[c] * .05 * b * fuerza);
                    }
                }
            }
        }
        const lienzo = v => {
            const c = document.createElement("canvas");
            c.width = W;
            c.height = H;
            const x = c.getContext("2d"), im = x.createImageData(W, H);
            for (let k = 0; k < W * H; k++) {
                for (let c = 0; c < 3; c++) im.data[k * 4 + c] = v(k, c);
                im.data[k * 4 + 3] = 255;
            }
            x.putImageData(im, 0, 0);
            return c;
        };
        luzHecha = {
            clave: clave,
            falta: falta,
            sombra: lienzo((k, c) => libreDeLuz[k] ? 255 : R[k * 3 + c]),
            brillo: lienzo((k, c) => libreDeLuz[k] ? 0 : B[k * 3 + c])
        };
        return luzHecha;
    }
    function noche() {
        const n = nocheAhora();
        if (!n) return;
        const luz = hacerLuz(n);
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(luz.sombra, 0, 0);
        ctx.globalCompositeOperation = "screen";
        ctx.drawImage(luz.brillo, 0, 0);
        ctx.globalCompositeOperation = "source-over";
    }
    let nueva = null, nuevaT = 0;
    function marcarNueva() {
        const [w, h] = tam(nueva.id), t = performance.now() - nuevaT, x = nueva.x + (w >> 1), y = Math.max(8, nueva.y - 9) + Math.floor(t / 300) % 2;
        if (t > 6e3) return;
        ctx.fillStyle = "#342828";
        for (let k = 0; k < 6; k++) ctx.fillRect(x - 5 + k, y + k - 1, 11 - k * 2, 2);
        ctx.fillStyle = "#ffd257";
        for (let k = 0; k < 4; k++) ctx.fillRect(x - 3 + k, y + k, 7 - k * 2, 1);
    }
    let ultimo = performance.now(), vivo = true;
    function bucle(t) {
        if (!vivo) return;
        const dt = Math.min(.1, (t - ultimo) / 1e3);
        ultimo = t;
        if (!st.editando) {
            moverActores(dt);
            pintar();
            if (nueva) marcarNueva();
        }
        requestAnimationFrame(bucle);
    }
    requestAnimationFrame(bucle);
    function acomodar(p) {
        const [w, h] = tam(p.id);
        const donde = (cat.get(p.id) || {}).donde || "piso";
        p.x = Math.max(0, Math.min(W - w, Math.round(p.x)));
        if (donde === "alfombra") p.y = Math.max(PISO_Y + 2, Math.min(H - h, Math.round(p.y))); else if (donde === "techo") p.y = Math.max(0, Math.min(PISO_Y - h - 4, Math.round(p.y))); else if (donde === "pared") p.y = Math.max(7, Math.min(PISO_Y - 2 - h, Math.round(p.y))); else p.y = Math.max(PISO_Y - h - 2, Math.min(H - h + 2, Math.round(p.y)));
        if (donde === "techo" && p.y < 4) p.y = 0;
    }
    function ordenar() {
        const sel = cuarto.piezas[st.sel];
        const capa = p => ({
            piso: 2,
            alfombra: 1,
            techo: 3
        }[(cat.get(p.id) || {}).donde] || 0);
        cuarto.piezas.sort((a, b) => capa(a) - capa(b) || (capa(a) === 2 ? a.y + tam(a.id)[1] - (b.y + tam(b.id)[1]) : 0));
        st.sel = sel ? cuarto.piezas.indexOf(sel) : -1;
    }
    function pintarUI() {
        raiz.classList.toggle("editando", st.editando);
        for (const q of [ "estilo", "disenos" ]) raiz.querySelector(`[data-nc="${q}"]`).classList.toggle("on", st.editando && st.panel === q);
        barrita.classList.toggle("oculto", !(st.editando && st.sel >= 0));
        if (!st.editando) {
            cajon.innerHTML = "";
            pintar();
            return;
        }
        if (st.panel === "disenos") {
            cajon.innerHTML = `<div class="nc-disenos">${[ 0, 1, 2 ].map(i => {
                const g = cuarto.guardados[i];
                return `<div class="nc-diseno"><b>Layout ${i + 1}</b><small>${g ? `${g.piezas.length} things` : "empty"}</small><span><button class="nc-btn" data-guardar-diseno="${i}">Save here</button>${g ? `<button class="nc-btn verde" data-usar-diseno="${i}">Use</button>` : ""}</span></div>`;
            }).join("")}</div>`;
        } else if (st.panel === "estilo") {
            const tengo = new Set(o.catalogo.estilos || []);
            const fila = k => {
                const propios = NC_ESTILOS.filter(([t, id]) => t === k && tengo.has(id)).map(([, id, n]) => [ id, n ]);
                const sw = ([id, n]) => `<button class="nc-sw ${cuarto.estilo[k] === id ? "on" : ""}" data-sw="${k}:${id}"><img src="${o.arte(`cuarto2/${k}_${id}.png`)}" alt=""><span>${n}</span></button>`;
                return `<div class="nc-fila-estilo"><b>${k === "pared" ? "WALL" : k === "zocalo" ? "TRIM" : "FLOOR"}</b>${propios.length ? `<em class="nc-sw-grupo">Shop</em>${propios.map(sw).join("")}<em class="nc-sw-grupo">Rooms</em>` : ""}${estilosDisponibles(o.catalogo.cuartos, cuarto, o.catalogo.todos).map(sw).join("")}${propios.length ? "" : `<em class="nc-sw-mas">More in the shop ♥</em>`}</div>`;
            };
            cajon.innerHTML = fila("pared") + fila("zocalo") + fila("piso");
        } else {
            const usados = new Map;
            for (const p of cuarto.piezas) usados.set(p.id, (usados.get(p.id) || 0) + 1);
            const enTema = c => st.tema === "todos" || c.tema === st.tema || c.tema === "todos";
            const ORDEN_TEMA = {
                china: 0,
                colombia: 1,
                cozy: 2,
                todos: 3,
                cuartos: 4
            };
            const lista = o.catalogo.filter(c => (st.pestana === "All" || c.pestana === st.pestana) && enTema(c)).sort((a, b) => (ORDEN_TEMA[a.tema] ?? 5) - (ORDEN_TEMA[b.tema] ?? 5));
            const cuantos = t => o.catalogo.filter(c => (t === "All" || c.pestana === t) && enTema(c)).length;
            const nombreTema = (TEMAS_FILTRO.find(([id]) => id === st.tema) || [ "", "" ])[1];
            const filtrado = st.pestana !== "All" || st.tema !== "todos";
            const antes = cajon.querySelector(".nc-items"), corrido = antes && antes.dataset.de === st.pestana + st.tema ? antes.scrollLeft : 0;
            cajon.innerHTML = `${st.filtros ? `<div class="nc-filtros"><div class="nc-tabs">${PESTANAS.filter(t => t === "All" || t === st.pestana || cuantos(t)).map(t => `<button class="nc-tab ${t === st.pestana ? "on" : ""}" data-tab="${t}">${t}<small>${cuantos(t)}</small></button>`).join("")}</div><div class="nc-temas">${TEMAS_FILTRO.map(([id, n]) => `<button class="nc-tema ${id === st.tema ? "on" : ""} tema-${id}" data-tema="${id}">${n}</button>`).join("")}</div></div>` : ""}<div class="nc-fila"><button class="nc-bt nc-embudo ${st.filtros ? "abierto" : ""} ${filtrado ? "activo" : ""}" data-filtros="1" aria-expanded="${!!st.filtros}">${ic("filtro")}<span>${st.pestana === "All" ? st.tema === "todos" ? "Filter" : nombreTema : st.pestana}</span></button><div class="nc-items">${lista.length ? lista.map(c => `<button class="nc-item ${c.placa ? "placa" : ""}" data-poner="${c.id}">${usados.get(c.id) ? `<i>×${usados.get(c.id)}</i>` : ""}<span class="nc-pic"><img src="${o.arte(c.src)}" alt=""></span><b>${c.nombre}</b><small class="tema-${c.tema}">${c.de}</small></button>`).join("") : `<span class="nc-vacio">${st.pestana === "Fishing" ? "Catch fish to hang them here ♥" : "Nothing here yet"}</span>`}</div></div>`;
            const ahora = cajon.querySelector(".nc-items");
            ahora.dataset.de = st.pestana + st.tema;
            ahora.scrollLeft = corrido;
        }
        pintar();
    }
    function choca(p, q) {
        const cp = cat.get(p.id) || {}, cq = cat.get(q.id) || {};
        const dp = cp.donde, dq = cq.donde;
        if (dp === "alfombra" || dq === "alfombra") return dp === dq && cajasSeTocan(p, q, 0);
        const [pw, ph] = tam(p.id), [qw, qh] = tam(q.id);
        const ap = pw * ph, aq = qw * qh;
        if (Math.min(ap, aq) <= 1e3 && Math.min(ap, aq) < .3 * Math.max(ap, aq)) {
            const [chico, grande] = ap < aq ? [ p, q ] : [ q, p ];
            const [cw, ch] = tam(chico.id), [gw, gh] = tam(grande.id);
            if (chico.x >= grande.x - 2 && chico.x + cw <= grande.x + gw + 2 && chico.y >= grande.y - ch && chico.y + ch <= grande.y + gh + 2) return false;
        }
        if (dp === "piso" && dq === "piso") {
            const bp = p.y + ph, bq = q.y + qh;
            return p.x < q.x + qw + 1 && q.x < p.x + pw + 1 && Math.abs(bp - bq) < Math.max(9, .6 * Math.min(ph, qh));
        }
        if (dp === "piso" || dq === "piso") {
            const m = dp === "piso" ? p : q, mh = dp === "piso" ? ph : qh;
            const otro = dp === "piso" ? cq.donde : cp.donde;
            if (otro === "techo") return false;
            if (m.y + mh > PISO_Y + 10) return false;
        }
        return cajasSeTocan(p, q, 1);
    }
    function cajasSeTocan(p, q, m) {
        const [pw, ph] = tam(p.id), [qw, qh] = tam(q.id);
        return p.x < q.x + qw + m && q.x < p.x + pw + m && p.y < q.y + qh + m && q.y < p.y + ph + m;
    }
    const libre = (p, sin = p) => !cuarto.piezas.some(q => q !== sin && q !== p && choca(p, q));
    function buscarLibre(p) {
        const x0 = p.x, y0 = p.y;
        const donde = (cat.get(p.id) || {}).donde;
        const alto = tam(p.id)[1] > 46;
        const dys = donde === "piso" && alto ? [ 0, 3 ] : donde === "piso" || donde === "alfombra" ? [ 0, 4, -4, 8, -8, 12, -12, 16, 20, 24, 30, 36 ] : donde === "techo" ? [ 0 ] : [ 0, -6, 6, -12, 12, -18, 18, -24, 24 ];
        const cand = [];
        for (let d = 0; d <= W; d += 2) for (const dy of dys) for (const sgn of d ? [ 1, -1 ] : [ 1 ]) cand.push([ sgn * d, dy, d + Math.abs(dy) * 6 ]);
        cand.sort((a, b) => a[2] - b[2]);
        for (const [dx, dy] of cand) {
            p.x = x0 + dx;
            p.y = y0 + dy;
            acomodar(p);
            if (Math.abs(p.x - (x0 + dx)) > 1) continue;
            if (libre(p)) return true;
        }
        p.x = x0;
        p.y = y0;
        acomodar(p);
        return false;
    }
    function cargado(id) {
        const c = cat.get(id);
        const i = img(c.src);
        if (listo(i)) return Promise.resolve();
        return new Promise(r => {
            i.addEventListener("load", r, {
                once: true
            });
            i.addEventListener("error", r, {
                once: true
            });
        });
    }
    async function poner(id) {
        if (cuarto.piezas.length >= MAX_PIEZAS) {
            sonar("no");
            return;
        }
        await cargado(id);
        recordar();
        const [w, h] = tam(id);
        const donde = cat.get(id).donde;
        const p = {
            id: id,
            x: Math.round(W / 2 - w / 2),
            y: donde === "piso" ? PISO_Y + 6 - h : donde === "alfombra" ? H - h - 8 : donde === "techo" ? 0 : 44 - h / 2,
            f: false
        };
        acomodar(p);
        cuarto.piezas.push(p);
        if (!buscarLibre(p)) {
            cuarto.piezas.pop();
            st.historia.pop();
            avisar("No room for it. Put something away first ♥");
            sonar("no");
            return;
        }
        st.sel = cuarto.piezas.length - 1;
        ordenar();
        sonar("tocar");
        pintarUI();
    }
    function avisar(t) {
        let a = raiz.querySelector(".nc-aviso");
        if (!a) {
            a = document.createElement("div");
            a.className = "nc-aviso";
            raiz.appendChild(a);
        }
        a.textContent = t;
        a.classList.remove("oculto");
        clearTimeout(avisar._t);
        avisar._t = setTimeout(() => a.classList.add("oculto"), 1800);
    }
    function aMundo(e) {
        const r = canvas.getBoundingClientRect();
        const k = Math.min(r.width / W, r.height / H);
        const ox = r.left + (r.width - W * k) / 2, oy = r.top + (r.height - H * k) / 2;
        return [ (e.clientX - ox) / k, (e.clientY - oy) / k ];
    }
    function tocada(mx, my) {
        for (let i = cuarto.piezas.length - 1; i >= 0; i--) {
            const p = cuarto.piezas[i];
            const [w, h] = tam(p.id);
            if (mx >= p.x - 2 && mx <= p.x + w + 2 && my >= p.y - 2 && my <= p.y + h + 2) return i;
        }
        return -1;
    }
    canvas.addEventListener("pointerdown", e => {
        if (!st.editando) {
            const [mx, my] = aMundo(e);
            for (const ac of actores) if (Math.abs(mx - ac.x) < 16 && my > ac.pie - (ac.alto || 40) && my < ac.pie + 3) {
                corazones.push({
                    x: ac.x,
                    y: ac.pie - (ac.alto || 40) + 4,
                    t0: performance.now()
                });
                sonar("mimo");
                if (ac.tipo === "personaje") ac.cara = "enamorado", setTimeout(() => ac.cara = null, 1400);
                return;
            }
            const i = tocada(mx, my);
            const c = i >= 0 && cat.get(cuarto.piezas[i].id);
            if (c && c.usa && o.alUsar) {
                vivo = false;
                o.alGuardar(cuarto);
                raiz.remove();
                o.alCerrar && o.alCerrar();
                o.alUsar(c.base);
            } else if (c && seApaga(c)) {
                const p = cuarto.piezas[i];
                if (p.o) delete p.o; else p.o = true;
                sonar(p.o ? "tecla" : "guardado");
                avisar(p.o ? "Lights off" : "Lights on ♥");
                o.alGuardar(cuarto);
                pintar();
            }
            return;
        }
        const [mx, my] = aMundo(e);
        const i = tocada(mx, my);
        st.sel = i;
        if (i >= 0) {
            const p = cuarto.piezas[i];
            st.arrastre = {
                dx: mx - p.x,
                dy: my - p.y,
                antes: foto(),
                movio: false
            };
            canvas.setPointerCapture(e.pointerId);
            sonar("tecla");
        }
        pintarUI();
    });
    canvas.addEventListener("pointermove", e => {
        if (!st.arrastre || st.sel < 0) return;
        const [mx, my] = aMundo(e);
        const p = cuarto.piezas[st.sel];
        p.x = mx - st.arrastre.dx;
        p.y = my - st.arrastre.dy;
        acomodar(p);
        st.arrastre.movio = true;
        pintar();
    });
    const soltar = () => {
        if (!st.arrastre) return;
        if (st.arrastre.movio) {
            const p = cuarto.piezas[st.sel];
            if (p && !libre(p) && !buscarLibre(p)) {
                const antes = NuestroCuarto.desdeObjeto(JSON.parse(st.arrastre.antes));
                cuarto.piezas = antes.piezas;
                st.sel = -1;
                avisar("It doesn't fit there");
                sonar("no");
            } else {
                st.historia.push(st.arrastre.antes);
                ordenar();
                sonar("hoja");
            }
        }
        st.arrastre = null;
        pintarUI();
    };
    canvas.addEventListener("pointerup", soltar);
    canvas.addEventListener("pointercancel", soltar);
    raiz.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.filtros) {
            st.filtros = !st.filtros;
            sonar("tecla");
            return pintarUI();
        }
        if (b.dataset.tab) {
            st.pestana = b.dataset.tab;
            sonar("tecla");
            return pintarUI();
        }
        if (b.dataset.tema) {
            st.tema = b.dataset.tema;
            sonar("tecla");
            return pintarUI();
        }
        if (b.dataset.poner) return poner(b.dataset.poner);
        if (b.dataset.guardarDiseno) {
            cuarto.guardados[+b.dataset.guardarDiseno] = JSON.parse(JSON.stringify({
                piezas: cuarto.piezas,
                estilo: cuarto.estilo
            }));
            o.alGuardar(cuarto);
            sonar("guardado");
            return pintarUI();
        }
        if (b.dataset.usarDiseno) {
            const g = cuarto.guardados[+b.dataset.usarDiseno];
            if (!g) return;
            recordar();
            cuarto.piezas = JSON.parse(JSON.stringify(g.piezas)).filter(p => cat.has(p.id));
            cuarto.estilo = {
                ...g.estilo
            };
            st.sel = -1;
            sonar("tocar");
            return pintarUI();
        }
        if (b.dataset.sw) {
            const [k, id] = b.dataset.sw.split(":");
            recordar();
            cuarto.estilo[k] = id;
            sonar("tocar");
            return pintarUI();
        }
        const p = cuarto.piezas[st.sel];
        switch (b.dataset.nc) {
          case "cerrar":
            vivo = false;
            o.alGuardar(cuarto);
            raiz.remove();
            o.alCerrar && o.alCerrar();
            return;

          case "editar":
            st.editando = true;
            st.panel = "cosas";
            sonar("tocar");
            break;

          case "listo":
            st.editando = false;
            st.sel = -1;
            o.alGuardar(cuarto);
            sonar("guardado");
            break;

          case "disenos":
            st.panel = st.panel === "disenos" ? "cosas" : "disenos";
            st.sel = -1;
            sonar("tecla");
            break;

          case "estilo":
            st.panel = st.panel === "estilo" ? "cosas" : "estilo";
            st.sel = -1;
            sonar("tecla");
            break;

          case "deshacer":
            if (!st.historia.length) {
                sonar("no");
                return;
            }
            {
                const d = NuestroCuarto.desdeObjeto(JSON.parse(st.historia.pop()));
                cuarto.piezas = d.piezas;
                cuarto.estilo = d.estilo;
            }
            st.sel = -1;
            sonar("tecla");
            break;

          case "voltear":
            if (!p) return;
            recordar();
            p.f = !p.f;
            break;

          case "adelante":
          case "atras":
            {
                if (!p) return;
                recordar();
                const i = st.sel, j = b.dataset.nc === "adelante" ? Math.min(cuarto.piezas.length - 1, i + 1) : Math.max(0, i - 1);
                cuarto.piezas.splice(i, 1);
                cuarto.piezas.splice(j, 0, p);
                st.sel = j;
                break;
            }

          case "guardar":
            if (!p) return;
            recordar();
            cuarto.piezas.splice(st.sel, 1);
            st.sel = -1;
            sonar("hoja");
            break;
        }
        pintarUI();
    });
    pintarUI();
    async function mostrarNuevo(id) {
        await cargado(id);
        await Promise.all(cuarto.piezas.map(p => cargado(p.id)));
        if (!vivo) return;
        const [w, h] = tam(id), donde = cat.get(id).donde;
        const p = {
            id: id,
            x: Math.round(W / 2 - w / 2),
            y: donde === "piso" ? PISO_Y + 6 - h : donde === "alfombra" ? H - h - 8 : donde === "techo" ? 0 : 44 - h / 2,
            f: false
        };
        acomodar(p);
        cuarto.piezas.push(p);
        if (!buscarLibre(p)) {
            const choca = q => q !== p && (cat.get(q.id) || {}).donde === donde && q.x < p.x + w && q.x + tam(q.id)[0] > p.x && q.y < p.y + h && q.y + tam(q.id)[1] > p.y;
            cuarto.piezas = cuarto.piezas.filter(q => !choca(q));
        }
        ordenar();
        nueva = p;
        nuevaT = performance.now();
    }
    if (o.mostrar) mostrarNuevo(o.mostrar);
    return {
        destruir: () => {
            vivo = false;
            raiz.remove();
        },
        raiz: raiz,
        estado: () => ({
            editando: st.editando,
            sel: st.sel,
            piezas: cuarto.piezas.length,
            panel: st.panel
        })
    };
}