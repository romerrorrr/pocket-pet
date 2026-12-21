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
} ];

// ---------------------------------------------------------------- fish
export const PECES_SEMANALES = [ {
    id: "makou",
    nombre: "Hook-snout carp",
    lugar: "lago",
    puntos: 3,
    peso: 11,
    rareza: 2,
    cm: [ 10, 20 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "capitan",
    nombre: "Capitán de la sabana",
    lugar: "rio",
    puntos: 6,
    peso: 6,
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
    peso: 3,
    rareza: 4,
    cm: [ 4, 7 ],
    fuerza: .5,
    estilo: "saltarin",
    cuando: {
        estacion: "invierno"
    }
} ];

export const PECES_HD_SEMANALES = [ "makou", "capitan", "tangyuan" ];

export const NOTAS_PECES_SEMANALES = {
    makou: "马口鱼 · All dressed up in blue and orange",
    capitan: "Bogotá's very own catfish",
    tangyuan: "汤圆 · Round like a reunion ♥"
};

// ---------------------------------------------------------------- shop
export const CATALOGO_SEMANAL = [ {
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
} ];

// ---------------------------------------------------------------- room (pieza.js)
// [x, y] in the 360×160 room, top-left corner of the sprite.
export const DECOS_SEMANALES = {
    yuanyang: [ 212, 45 ],
    xiaohan: [ 41, 86 ],
    bebedero: [ 123, 41 ]
};

// Same shape as ANIM_DECO in pieza.js: n frames in tienda/anim_<id>.png.
export const ANIM_SEMANALES = {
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
    }
};

// Our Room (nuestroCuarto.js): where each one goes.
export const DONDE_SEMANALES = {
    yuanyang: "piso",
    xiaohan: "pared",
    bebedero: "techo"
};

// ---------------------------------------------------------------- shop previews (render.js) + closet
export const TAM_SEMANALES = {
    yuanyang: [ 22, 12 ],
    xiaohan: [ 15, 19 ],
    bebedero: [ 20, 24 ]
};

export const VISTA_ACC_SEMANALES = {
    cascabel: -57
};

export const ACC_MANTOU_SEMANALES = {
    cascabel: "tienda/acc_cascabel_mantou.png"
};
