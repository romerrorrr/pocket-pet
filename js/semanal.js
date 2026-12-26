// Weekly drops: each week adds 3 fish, 3 room decorations and 3 accessories.
// Everything new lives in this file; pesca.js, tienda.js, pieza.js, render.js,
// personaje.js and nuestroCuarto.js only read from it, so a new week only
// touches this file, its art and sw.js.

const dia = 864e5;

// Winter Solstice (Dongzhi) of the current winter, local midnight.
function dongzhi(ahora = Date.now()) {
    const d = new Date(ahora);
    const este = new Date(d.getFullYear(), 11, 22).getTime();
    return ahora >= este ? este : new Date(d.getFullYear() - 1, 11, 22).getTime();
}

// 九九消寒图: one plum blossom gets painted every 9 days for the 81 days after
// Dongzhi. Frame k shows k+1 blossoms painted; after the 81 days all 9 stay red.
export function floresXiaohan(ahora = Date.now()) {
    const dias = Math.floor((ahora - dongzhi(ahora)) / dia);
    return Math.max(0, Math.min(8, Math.floor(dias / 9)));
}

export const SEMANAS = [ {
    fecha: "2026-12-21",
    tema: "Dongzhi"
}, {
    fecha: "2026-12-22",
    tema: "Nochebuena"
}, { fecha: "2026-12-26", tema: "Pottery studio" } ];

// ---------------------------------------------------------------- fish
export const PECES_SEMANALES = [ {
    id: "makou",
    nombre: "Hook-snout carp",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 10, 20 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "capitan",
    nombre: "Capitán de la sabana",
    lugar: "rio",
    puntos: 6,
    peso: 4.5,
    rareza: 3,
    cm: [ 15, 35 ],
    fuerza: .45,
    estilo: "pesado",
    cuando: {
        hora: [ "atardecer", "noche" ]
    }
}, {
    id: "tangyuan",
    nombre: "Tangyuan pair",
    lugar: "lago",
    puntos: 12,
    peso: 2.5,
    rareza: 4,
    cm: [ 4, 7 ],
    fuerza: .5,
    estilo: "saltarin",
    cuando: {
        estacion: "invierno"
    }
}, {
    id: "huangshan",
    nombre: "Swamp eel",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 25, 60 ],
    fuerza: .4,
    estilo: "tirones",
    cuando: {
        lluvia: true
    }
}, {
    id: "natilla",
    nombre: "Natilla fish",
    lugar: "rio",
    puntos: 12,
    peso: 2,
    rareza: 4,
    cm: [ 8, 14 ],
    fuerza: .45,
    estilo: "saltarin",
    cuando: {
        estacion: "invierno"
    }
}, {
    id: "koi_santan",
    nombre: "Three Pools Moon Koi",
    lugar: "lago",
    puntos: 25,
    peso: .7,
    rareza: 5,
    cm: [ 70, 110 ],
    fuerza: .9,
    estilo: "tirones",
    cuando: {
        hora: [ "noche" ]
    }
} ];

PECES_SEMANALES.push(...[
    {
        "id": "koi_porcelana",
        "nombre": "Porcelain koi",
        "lugar": "lago",
        "puntos": 12,
        "peso": 2.5,
        "rareza": 4,
        "cm": [
            25,
            65
        ],
        "fuerza": 0.52,
        "estilo": "tirones"
    },
    {
        "id": "ryukin_cobre",
        "nombre": "Copper ryukin",
        "lugar": "lago",
        "puntos": 6,
        "peso": 4.5,
        "rareza": 3,
        "cm": [
            10,
            24
        ],
        "fuerza": 0.42,
        "estilo": "pesado"
    },
    {
        "id": "medaka_azul",
        "nombre": "Blue medaka",
        "lugar": "lago",
        "puntos": 3,
        "peso": 9,
        "rareza": 2,
        "cm": [
            3,
            6
        ],
        "fuerza": 0.3,
        "estilo": "nervioso"
    }
]);

PECES_SEMANALES.push(...[{"id": "ascua", "nombre": "Ascua", "lugar": "lago", "puntos": 12, "peso": 2.5, "rareza": 4, "cm": [25, 65], "fuerza": 0.52, "estilo": "tirones"}, {"id": "ciruela", "nombre": "Ciruela", "lugar": "lago", "puntos": 6, "peso": 4.5, "rareza": 3, "cm": [10, 24], "fuerza": 0.42, "estilo": "pesado"}, {"id": "lucero", "nombre": "Lucero", "lugar": "lago", "puntos": 3, "peso": 9, "rareza": 2, "cm": [3, 6], "fuerza": 0.3, "estilo": "nervioso"}]);
export const PECES_HD_SEMANALES = [ "ascua","lucero","ciruela", "koi_porcelana", "ryukin_cobre", "medaka_azul", "makou", "capitan", "tangyuan", "huangshan", "natilla", "koi_santan" ];

export const NOTAS_PECES_SEMANALES = {
ascua:"Copper fins glowing like the last embers.",ciruela:"A plum-colored fan tail and long trailing fins.",lucero:"A silver stripe flecked with tiny lights.",
    koi_porcelana: "Cobalt blue markings, like hand-painted porcelain.",
    ryukin_cobre: "A little fan-shaped tail, the color of fired copper.",
    medaka_azul: "A tiny flash of blue in the shallows.",
    makou: "马口鱼 · All dressed up in blue and orange",
    capitan: "Bogotá's very own catfish",
    tangyuan: "汤圆 · Round like a reunion ♥",
    huangshan: "It only comes out when it rains",
    natilla: "Still warm from the novena ♥",
    koi_santan: "三潭印月 · It carries the moon of West Lake"
};

// ---------------------------------------------------------------- shop
export const CATALOGO_SEMANAL = [
{"id": "expreso", "tipo": "cuarto", "nombre": "Firefly Express", "precio": 900, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/cuarto_expreso.png", "texto": "A sleeper carriage passing a lighthouse by the sea."},
{"id": "maletas", "tipo": "decoracion", "nombre": "Vintage luggage", "precio": 150, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/deco_maletas.png", "texto": "Two travel cases and a ticket home."},
{"id": "locomotora", "tipo": "decoracion", "nombre": "Tin locomotive", "precio": 130, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/deco_locomotora.png", "texto": "A little brass and enamel steam train."},
{"id": "pendulo", "tipo": "decoracion", "nombre": "Station clock", "precio": 140, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/deco_pendulo.png", "texto": "A hanging brass clock with a swinging pendulum."},
{"id": "cartera_expreso", "tipo": "accesorio", "nombre": "Ticket satchel", "precio": 150, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/acc_cartera_expreso.png", "texto": "A leather shoulder bag for train tickets."},
{"id": "bufanda_expreso", "tipo": "accesorio", "nombre": "Railway scarf", "precio": 90, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/acc_bufanda_expreso.png", "texto": "A crimson scarf with a gold stripe."},
{"id": "gorra_expreso", "tipo": "accesorio", "nombre": "Conductor cap", "precio": 90, "fecha": "2026-12-26", "semana": 99, "arte": "tienda/acc_gorra_expreso.png", "texto": "Forest green with a brass star."},
{
    "id": "ceramica",
    "tipo": "cuarto",
    "nombre": "Pottery studio",
    "precio": 900,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/cuarto_ceramica.png",
    "texto": "A quiet pottery studio: blue-and-white ceramics, handmade tiles and a window over the lake."
},
{
    "id": "tanuki",
    "tipo": "decoracion",
    "nombre": "Ceramic tanuki",
    "precio": 150,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/deco_tanuki.png",
    "texto": "A cheerful little pottery tanuki with a straw hat."
},
{
    "id": "kintsugi",
    "tipo": "decoracion",
    "nombre": "Kintsugi bowl",
    "precio": 130,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/deco_kintsugi.png",
    "texto": "A blue ceramic bowl with a fine golden repair."
},
{
    "id": "furin",
    "tipo": "decoracion",
    "nombre": "Porcelain wind chime",
    "precio": 140,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/deco_furin.png",
    "texto": "A hand-painted wind bell that gently sways."
},
{
    "id": "delantal",
    "tipo": "accesorio",
    "nombre": "Potter apron",
    "precio": 150,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/acc_delantal.png",
    "texto": "An indigo apron with a pocket for pottery tools."
},
{
    "id": "panuelo_indigo",
    "tipo": "accesorio",
    "nombre": "Indigo neckerchief",
    "precio": 90,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/acc_panuelo_indigo.png",
    "texto": "A little blue scarf with a hand-printed pattern."
},
{
    "id": "pin_ume",
    "tipo": "accesorio",
    "nombre": "Ume hairpin",
    "precio": 90,
    "fecha": "2026-12-26",
    "semana": 99,
    "arte": "tienda/acc_pin_ume.png",
    "texto": "A tiny plum blossom hairpin."
}, {
    id: "yuanyang",
    tipo: "decoracion",
    nombre: "Mandarin ducks",
    precio: 160,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/deco_yuanyang.png",
    texto: "鸳鸯 · A pair of mandarin ducks for the shelf. They always swim together."
}, {
    id: "xiaohan",
    tipo: "decoracion",
    nombre: "Winter plum chart",
    precio: 120,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/deco_xiaohan.png",
    texto: "九九消寒图 · From Dongzhi, one plum blossom turns red every 9 days. When all 9 are red, spring is here."
}, {
    id: "bebedero",
    tipo: "decoracion",
    nombre: "Hummingbird feeder",
    precio: 150,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/deco_bebedero.png",
    texto: "Hang it in the window and a little colibrí comes by for a sip."
}, {
    id: "pinzakoi",
    tipo: "accesorio",
    nombre: "Koi hairclip",
    precio: 90,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/acc_pinzakoi.png",
    texto: "A tiny kohaku koi on a gold clip. Lucky!"
}, {
    id: "cascabel",
    tipo: "accesorio",
    nombre: "Bell collar",
    precio: 100,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/acc_cascabel.png",
    texto: "A red ribbon with a little gold bell. Ring ring."
}, {
    id: "aguadeno",
    tipo: "accesorio",
    nombre: "Aguadeño hat",
    precio: 130,
    fecha: "2026-12-21",
    semana: 99,
    arte: "tienda/acc_aguadeno.png",
    texto: "The white hat with the black band, woven in Aguadas, Caldas."
}, {
    id: "grullas",
    tipo: "decoracion",
    nombre: "Paper crane mobile",
    precio: 130,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/deco_grullas.png",
    texto: "千纸鹤 · Folded paper cranes, one wish each. They sway when the window is open."
}, {
    id: "regalos",
    tipo: "decoracion",
    nombre: "Nochebuena gifts",
    precio: 150,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/deco_regalos.png",
    texto: "Presents waiting for midnight on the 24th. No peeking!"
}, {
    id: "kumquat",
    tipo: "decoracion",
    nombre: "Kumquat tree",
    precio: 160,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/deco_kumquat.png",
    texto: "金桔 · A little golden-fruit tree. Its name sounds like gold and good luck."
}, {
    id: "chef",
    tipo: "accesorio",
    nombre: "Chef hat",
    precio: 100,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/acc_chef.png",
    texto: "A tall puffy chef hat, for the restaurant days."
}, {
    id: "corbatin",
    tipo: "accesorio",
    nombre: "Bow tie",
    precio: 90,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/acc_corbatin.png",
    texto: "A blue polka-dot bow tie. Very dapper."
}, {
    id: "gafascorazon",
    tipo: "accesorio",
    nombre: "Heart glasses",
    precio: 90,
    fecha: "2026-12-22",
    semana: 99,
    arte: "tienda/acc_gafascorazon.png",
    texto: "Pink heart-shaped glasses. Everything looks lovelier."
} ];

// ---------------------------------------------------------------- room (pieza.js)
// [x, y] in the 360×160 room, top-left corner of the sprite.
export const DECOS_SEMANALES = {
    maletas:[35,119], locomotora:[82,101], pendulo:[222,25],
    tanuki: [34, 122],
    kintsugi: [120, 97],
    furin: [63, 36],
    yuanyang: [ 212, 45 ],
    xiaohan: [ 41, 86 ],
    bebedero: [ 123, 41 ],
    grullas: [ 151, 4 ],
    regalos: [ 31, 124 ],
    kumquat: [ 247, 123 ]
};

// Same shape as ANIM_DECO in pieza.js: n frames in tienda/anim_<id>.png.
export const ANIM_SEMANALES = {
    pendulo:{n:4,cuadro:t=>Math.floor(t/400)%4},
    furin: {n: 4, cuadro: t => [0,1,2,3,2,1][Math.floor(t/450)%6]},
    yuanyang: {
        n: 3,
        cuadro: t => {
            const r = t % 8300;
            return r < 2400 ? r < 500 ? 1 : 2 : 0;
        }
    },
    xiaohan: {
        n: 9,
        cuadro: () => floresXiaohan()
    },
    bebedero: {
        n: 4,
        cuadro: t => {
            const r = t % 11e3;
            if (r < 6500) return 0;
            if (r < 7100) return 1;
            return 2 + Math.floor(t / 70) % 2;
        }
    },
    grullas: {
        n: 4,
        cuadro: t => Math.floor(t / 700) % 4
    },
    regalos: {
        n: 2,
        cuadro: t => t % 4200 < 350 ? 1 : 0
    },
    kumquat: {
        n: 2,
        cuadro: t => t % 5600 < 400 ? 1 : 0
    }
};

// Our Room (nuestroCuarto.js): where each one goes.
export const DONDE_SEMANALES = {
    maletas:"piso", locomotora:"piso", pendulo:"techo",
    tanuki: "piso", kintsugi: "piso", furin: "techo",
    yuanyang: "piso",
    xiaohan: "pared",
    bebedero: "techo",
    grullas: "techo",
    regalos: "piso",
    kumquat: "piso"
};

// ---------------------------------------------------------------- shop previews (render.js) + closet
export const TAM_SEMANALES = {
    expreso:[92,52],maletas:[25,28],locomotora:[24,16],pendulo:[13,28],
    ceramica: [92, 52], tanuki: [25, 28], kintsugi: [19, 16], furin: [13, 28],
    yuanyang: [ 22, 12 ],
    xiaohan: [ 15, 19 ],
    bebedero: [ 20, 24 ],
    grullas: [ 15, 27 ],
    regalos: [ 30, 22 ],
    kumquat: [ 18, 25 ]
};

export const VISTA_ACC_SEMANALES = {
    cartera_expreso:-60, bufanda_expreso:-51, gorra_expreso:1,
    delantal: -60, panuelo_indigo: -51, pin_ume: 1,
    cascabel: -57,
    corbatin: -57,
    gafascorazon: -29
};

export const ACC_MANTOU_SEMANALES = {
cartera_expreso:"tienda/acc_cartera_expreso_mantou.png",gorra_expreso:"tienda/acc_gorra_expreso_mantou.png",bufanda_expreso:"tienda/acc_bufanda_expreso_mantou.png",
    delantal: "tienda/acc_delantal_mantou.png",
    panuelo_indigo: "tienda/acc_panuelo_indigo_mantou.png",
    pin_ume: "tienda/acc_pin_ume_mantou.png",
    cascabel: "tienda/acc_cascabel_mantou.png",
    corbatin: "tienda/acc_corbatin_mantou.png"
};
