import { DW, DH, paint } from "./togetherLogic.js";

import { avanzar, pasillo, vidaInicial } from "./vidaMascotas.js";
import { CUARTOS_2027 } from "./cuartos2027.js";
import { luzCuarto, LUCES_DECORACION, LUCES_FIJAS, colorDeFoco, pulsoDeLuz, luzDePersonaje, tenirPersonaje } from "./iluminacion.js";
import { COSITAS, haloAlien, alturaAlien, MASCOTAS, tira, tiraGesto, cuadroGesto, cuadroDe, cuadroPiel } from "./mascotas.js";
import { GESTOS, efectosGesto } from "./gestosMascota.js";
import { HALLAZGOS, dibujarHallazgo, dibujarEfecto, dibujarSenal } from "./hallazgosMascota.js";

import { crearFiestaPieza, PESEBRE, REGALOS } from "./fiesta_pieza.js";

import { DECOS_SEMANALES, ANIM_SEMANALES } from "./semanal.js";
import { enRepisa, hayRecuerdos, ponerRecuerdos, posicionDeco } from "./decoEspacios.js";

import { arte } from "./arte.js";

import { PIEZA } from "./pieza_datos.js";

import * as Personaje from "./personaje.js";

import * as Tele from "./tele.js";

import { dibujarVentana, ventanaLista, MOMENTOS_VENTANA } from "./ventana.js";

const [MW, MH] = PIEZA.mundo;

const [SX0, SY0, SX1, SY1] = PIEZA.segura;

const FPS = 12;

const TINTA = "rgb(24,18,16)";

const velitasPrendidasEn = {
    t: 0
};

export function reencenderVelitas() {
    velitasPrendidasEn.t = 0;
}

const cache = new Map;

function img(rel) {
    if (!cache.has(rel)) {
        const i = new Image;
        i.decoding = "async";
        i.src = arte(rel);
        cache.set(rel, i);
    }
    return cache.get(rel);
}

const listo = i => i && i.complete && i.naturalWidth > 0;

const ultimaLista = new Map;

function imgOAnterior(lugar, rel) {
    const i = img(rel);
    if (listo(i)) {
        ultimaLista.set(lugar, i);
        return i;
    }
    return ultimaLista.get(lugar) || null;
}

function precargarCaras() {
    const especiales = [ "aburrido", "asqueado", "asustado", "curioso", "decepcionado", "enamorado", "euforico", "hambriento", "sorprendido" ];
    const lista = [ "caras/ojo_base_energia_alta.png", "caras/ojo_base_energia_baja.png", "caras/ojo_base_energia_neutral.png", "caras/boca_base_feliz.png", "caras/boca_base_neutral.png", "caras/boca_base_triste.png", "caras/cuerpo.png", "caras/cuerpo_sentado.png", "caras/cuerpo_dormido.png", "mantou/cuerpo.png", "mantou/cuerpo_sentado.png", "caras/ojo_dormida.png", "caras/boca_dormida.png", "caras/ojo_enferma.png", "caras/boca_enferma.png", ...especiales.flatMap(n => [ `caras/ojo_especial_${n}.png`, `caras/boca_especial_${n}.png` ]), ...[ ...Personaje.CARAS_MANTOU ].map(n => `mantou/cara_${n}.png`) ];
    for (const rel of lista) img(rel);
}

const AMBIENTES = {
    dia: {
        amb: [ 214, 206, 198 ],
        ventana: [ 255, 246, 226 ],
        haz: .55,
        lamparas: .25
    },
    amanecer: {
        amb: [ 178, 152, 156 ],
        ventana: [ 255, 206, 176 ],
        haz: .5,
        lamparas: .6
    },
    atardecer: {
        amb: [ 150, 118, 118 ],
        ventana: [ 255, 176, 120 ],
        haz: .6,
        lamparas: .75
    },
    noche: {
        amb: [ 58, 60, 98 ],
        ventana: [ 110, 132, 196 ],
        haz: .35,
        lamparas: 1
    },
    dormido: {
        amb: [ 30, 32, 66 ],
        ventana: [ 96, 118, 196 ],
        haz: .55,
        lamparas: 0
    }
};

const luzDe = e => e.dormido ? e.momento === "noche" ? "dormido" : "siesta" : e.momento;

function ambienteSiesta(momento) {
    const b = AMBIENTES[momento] || AMBIENTES.dia;
    return {
        ...b,
        amb: b.amb.map(v => Math.round(v * .6)),
        haz: b.haz * .45,
        lamparas: 0
    };
}

const [VX0, VY0, VX1, VY1] = PIEZA.vidrio;

export const CUARTOS = {
    depto: {},
    expreso: {
        luces: {farol:[249,32,92,[255,193,120]],lampara:null},
        objetos: {heladera:[33,57,62,119]},
        jardinera:[100,71],jardineraColor:[[231,175,89],[38,80,84],[24,56,62]],repisa:[210,14],npcOffset:[8,12],
        lados:{baozi:168,mantou:220},valija:248,compPaso:6,cojin:true,
        decos:{fu:[246,86],poster:[37,35],anioviejo:[246,118],maletas:[35,119],peluche:[115,131],chiva:[272,130],estufa:[296,129],saco:[274,126],tanuki:[34,122]}
    },
    libreria: {
        luces: { farol: [ 246, 24, 92, [ 255, 206, 132 ] ] },
        jardinera: [ 99, 72 ]
    },
    observatorio: {
        luces: {farol:[246,24,92,[255,214,150]],lampara:null},
        jardinera:[98,73],jardineraColor:[[255,223,142],[181,121,59],[122,74,44]],repisa:[210,14],npcOffset:[8,12],
        lados:{baozi:168,mantou:220},valija:248,compPaso:6,cojin:true,
        decos:{telescopio:[33,104],planetario:[84,95],anioviejo:[246,118],peluche:[115,131],chiva:[272,130],estufa:[296,129],saco:[274,126],tanuki:[34,122]}
    },
    ceramica: {
        luces: { farol: [249, 32, 92, [255, 196, 141]], lampara: null },
        jardinera: [115, 71],
        jardineraColor: [[118,152,170],[69,107,131],[52,84,109]],
        repisa: [210, 14],
        npcOffset: [8, 12],
        lados: {baozi: 168, mantou: 220},
        valija: 248,
        compPaso: 6,
        cojin: true,
        decos: {"tanuki":[77,85],"kintsugi":[116,97],"furin":[63,36],"maceta":[94,64],"pecera":[194,42],"bola_nieve":[185,46],"yuanyang":[212,49],"ovni":[309,67],"bonsai":[80,64],"luces":[255,4],"banderin":[28,0],"chiva":[272,130],"estufa":[296,129],"peluche":[115,131],"saco":[274,126]}
    },
    te: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 178, 130 ] ]
        },
        jardinera: [ 98, 72 ]
    },
    bote: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 210, 140 ] ]
        }
    },
    cabana: {
        luces: {
            chimenea: [ 196, 102, 78, [ 255, 158, 88 ] ]
        },
        fuego: [ 172, 220 ],
        jardinera: [ 99, 73 ],
        lados: {
            baozi: 168,
            mantou: 238
        },
        valija: 197,
        cojin: true,
        decos: {
            peluche: [ 184, 128 ],
            saco: [ 203, 126 ],
            anioviejo: [ 276, 117 ]
        },
        mascotas: [ 306, 52, 195 ]
    },
    finca: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 206, 130 ] ]
        },
        jardinera: [ 100, 66 ]
    },
    guatape: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 220, 170 ] ]
        }
    },
    cartagena: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 206, 140 ] ]
        },
        jardinera: [ 99, 72 ]
    },
    chunjie: {
        luces: {
            farol: [ 246, 26, 92, [ 255, 150, 110 ] ]
        },
        jardinera: [ 99, 66 ]
    }
};

// Baozi es ancho (hojas y pies), así que cuando viven juntos siempre va en el cojín del centro y Mantou, más angosto,
// a la derecha: ahí ninguno tapa la mesa ni la tele. Lo comprueba tests/asientos.mjs.
const PAREJA = { baozi: PIEZA.baozi[0], mantou: 244 };

export function asiento(id, quien, acompanado) {
    const lados = CUARTOS[id].lados;
    return lados ? lados[quien] : acompanado ? PAREJA[quien] : PIEZA.baozi[0];
}

// La valija de los primeros días va en el piso libre, sin tapar la mesa ni la tele.
export const lugarValija = id => CUARTOS[id].valija || 150;

let cuarto = "depto";

export function ponerCuarto(id) {
    cuarto = cuartoValido(id);
    return cuarto;
}

for (const id in CUARTOS_2027) CUARTOS[id] = {
    luces: { farol: [ 246, 24, 92, [ 255, 206, 132 ] ] },
    jardinera: [ 99, 72 ],
    jardineraColor: CUARTOS_2027[id].jardineraColor
};

export const cuartoValido = id => Object.prototype.hasOwnProperty.call(CUARTOS, id) ? id : "depto";

export const rutaCuarto = (n, id = cuarto) => cuartoValido(id) === "depto" ? `pieza/${n}` : `pieza/${cuartoValido(id)}/${n}`;

const lucesDelCuarto = () => {
    const base = {...PIEZA.luces, ...CUARTOS[cuarto].luces};
    const [[x,y,color], colorMesa] = luzCuarto(cuarto), [ox,oy] = objetosDelCuarto().farol;
    base.farol = [ox + x, oy + y, base.farol?.[2] || 92, color];
    base.lampara = colorMesa ? [86, CUARTOS_2027[cuarto] ? 71 : cuarto === "libreria" ? 72 : 76, 60, colorMesa] : null;
    const pantalla = pantallaTele();
    if (base.tele) base.tele = [(pantalla[0]+pantalla[2])/2,(pantalla[1]+pantalla[3])/2,...base.tele.slice(2)];
    return base;
};

// Un cuarto puede cambiar la forma o el lugar de un objeto dando su propia caja en `objetos`.
const objetosDelCuarto = () => ({
    ...PIEZA.objetos,
    ...CUARTOS[cuarto].objetos || {}
});

// La pantalla siempre mide 38x24. `pantalla` es su esquina, contada desde la esquina de la tele.
function pantallaTele() {
    const [tx0, ty0] = objetosDelCuarto().tele, [dx, dy] = CUARTOS[cuarto].pantalla || [ 8, 11 ];
    return [ tx0 + dx, ty0 + dy, tx0 + dx + 37, ty0 + dy + 23 ];
}

let inclinacionHaz = .55;

function inclinacionDeLaHora(fecha = new Date) {
    const h = Math.max(6, Math.min(19, fecha.getHours() + fecha.getMinutes() / 60));
    return Math.round((.8 - (h - 6) / 13 * .45) * 20) / 20;
}

function dentroHaz(x, y, hueco = null) {
    if (y <= VY1 + 6) return false;
    const corre = (y - VY1) * inclinacionHaz;
    if (!(x >= VX0 + 4 + corre && x <= VX1 - 4 + corre && y < 158)) return false;
    if (hueco) {
        const xs = Math.round(x - corre);
        const fila = VY0 + 40;
        if (xs < VX0 || xs > VX1 || !hueco[fila * MW + xs]) return false;
    }
    return true;
}

const huecos = new Map;

function huecoVentana() {
    if (huecos.has(cuarto)) return huecos.get(cuarto);
    const capas = [ img(rutaCuarto("fondo.png")), img(rutaCuarto("cortinas.png")) ];
    if (!capas.every(listo)) return null;
    const c = document.createElement("canvas");
    c.width = MW;
    c.height = MH;
    const ctx = c.getContext("2d");
    for (const i of capas) ctx.drawImage(i, 0, 0);
    const a = ctx.getImageData(0, 0, MW, MH).data;
    const hueco = new Uint8Array(MW * MH);
    for (let y = VY0; y <= VY1; y++) for (let x = VX0; x <= VX1; x++) hueco[y * MW + x] = a[(y * MW + x) * 4 + 3] === 0 ? 1 : 0;
    huecos.set(cuarto, hueco);
    return hueco;
}

const bordes = new Map;

function bordeDeArriba(im) {
    if (bordes.has(im.src)) return bordes.get(im.src);
    const c = document.createElement("canvas");
    c.width = im.naturalWidth;
    c.height = im.naturalHeight;
    const x = c.getContext("2d");
    x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let top = 0;
    buscar: for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3]) {
        top = y;
        break buscar;
    }
    bordes.set(im.src, top);
    return top;
}

const TINTES = {
    noche: "rgb(120,124,184)",
    atardecer: "rgb(230,182,168)",
    amanecer: "rgb(236,206,210)"
};

const tenidos = new Map;

function amigoTenido(im, id, momento) {
    const tinte = TINTES[momento];
    if (!tinte) return im;
    const clave = `${id}|${momento}`;
    if (tenidos.has(clave)) return tenidos.get(clave);
    const c = document.createElement("canvas");
    c.width = im.naturalWidth;
    c.height = im.naturalHeight;
    const x = c.getContext("2d");
    x.drawImage(im, 0, 0);
    x.globalCompositeOperation = "multiply";
    x.fillStyle = tinte;
    x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = "destination-in";
    x.drawImage(im, 0, 0);
    tenidos.set(clave, c);
    return c;
}

const mascaras = new Map;
const mapasLuz = new WeakMap; // mismo mapa ambiental ya calculado, sin leer el canvas cada cuadro

const emisivos = new Map;

const PANTALLAS = {
    depto: [ 80, 66, 93, 77, 2 ],
    te: [ 81, 68, 91, 81, 0 ],
    bote: [ 83, 69, 89, 84, 0 ],
    cabana: [ 82, 71, 90, 81, 1 ],
    finca: [ 83, 71, 89, 84, 0 ],
    guatape: [ 79, 68, 93, 78, 1 ],
    cartagena: [ 79, 68, 93, 78, 1 ],
    chunjie: [ 78, 67, 92, 80, 1 ]
};

let farolEmite = new Map;

function formaDelFarol() {
    if (farolEmite.has(cuarto)) return farolEmite.get(cuarto);
    const f = img(rutaCuarto("farol.png")), off = img(rutaCuarto("farol_apagado.png"));
    if (!listo(f) || !listo(off)) return null;
    const [ox, oy] = objetosDelCuarto().farol, w = f.naturalWidth, h = f.naturalHeight;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d");
    g.drawImage(f, 0, 0);
    const a = g.getImageData(0, 0, w, h).data;
    g.clearRect(0,0,w,h); g.drawImage(off,0,0);
    const b = g.getImageData(0, 0, w, h).data, m = new Uint8Array(MW * MH);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const k = (j*w+i)*4, delta = Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2]);
        if (a[k+3]>200 && delta>16 && a[k]+a[k+1]+a[k+2]>330 && ox+i>=0 && ox+i<MW && oy+j>=0 && oy+j<MH) m[(oy+j)*MW+ox+i]=1;
    }
    farolEmite.set(cuarto, m);
    return m;
}

function pantallaDeLampara(l) {
    if (emisivos.has(cuarto)) return emisivos.get(cuarto);
    if (l && PANTALLAS[cuarto]) {
        const [x0, y0, x1, y1, mete] = PANTALLAS[cuarto], m = new Uint8Array(MW * MH);
        for (let y = y0; y <= y1; y++) {
            const k = mete && y < y1 - 2 ? mete : 0;
            for (let x = x0 + k; x <= x1 - k; x++) m[y * MW + x] = 1;
        }
        emisivos.set(cuarto, m);
        return m;
    }
    const f = img(rutaCuarto("fondo.png"));
    if (!listo(f) || !l) return null;
    const c = document.createElement("canvas");
    c.width = MW;
    c.height = MH;
    const ctx = c.getContext("2d");
    ctx.drawImage(f, 0, 0);
    const a = ctx.getImageData(0, 0, MW, MH).data;
    const m = new Uint8Array(MW * MH);
    let n = 0;
    const cy = l[1] - 2;
    const nueva = !!CUARTOS_2027[cuarto];
    for (let y = nueva ? 66 : Math.max(0, cy - 12); y <= (nueva ? 76 : Math.min(MH - 1, l[1] + 2)); y++) {
        for (let x = nueva ? 78 : Math.max(0, l[0] - 13); x <= (nueva ? 94 : Math.min(MW - 1, l[0] + 13)); x++) {
            if (!nueva && ((x - l[0]) / 13) ** 2 + ((y - cy) / 12) ** 2 > 1) continue;
            const k = (y * MW + x) * 4;
            if (!a[k + 3] || (a[k] + a[k + 1] + a[k + 2]) / 3 < 160) continue;
            m[y * MW + x] = 1;
            n++;
        }
    }
    const r = n >= 20 ? m : false;
    emisivos.set(cuarto, r);
    return r;
}

function mascara(clave, amb, lamparas, tele, fuego = 0, extras = []) {
    clave = `${cuarto}|${clave}|${fuego}`;
    if (mascaras.has(clave)) return mascaras.get(clave);
    const LUCES = lucesDelCuarto();
    const tv = pantallaTele();
    const h = lamparas > 0 && !formaDelFarol() ? null : huecoVentana();
    const claveSin = `${clave}|sinHueco`;
    if (!h && mascaras.has(claveSin)) return mascaras.get(claveSin);
    const c = document.createElement("canvas");
    c.width = MW;
    c.height = MH;
    const ctx = c.getContext("2d");
    const im = ctx.createImageData(MW, MH);
    const d = im.data;
    const fuentes = [];
    const pantallaLampara = lamparas > 0 ? pantallaDeLampara(LUCES.lampara) : false;
    const luzFarol = lamparas > 0 ? formaDelFarol() : null;
    if (lamparas > 0) {
        for (const id of [ "farol", "lampara" ]) if (LUCES[id]) fuentes.push({
            l: LUCES[id],
            f: lamparas
        });
    }
    if (tele && LUCES.tele) fuentes.push({
        l: LUCES.tele,
        f: .8
    });
    if (fuego && LUCES.chimenea) fuentes.push({
        l: LUCES.chimenea,
        f: fuego
    });
    fuentes.push(...extras);
    for (let y = 0; y < MH; y++) {
        for (let x = 0; x < MW; x++) {
            const b = (BAYER[y % 4][x % 4] / 16 - .47) * .45;
            let r = amb.amb[0];
            let g = amb.amb[1];
            let bl = amb.amb[2];
            const vx = (x - MW / 2) / (MW / 2);
            const vy = (y - MH * .45) / (MH * .6);
            const vin = Math.min(1, Math.max(0, vx * vx * .6 + vy * vy * .7 - .35));
            const qv = Math.floor(vin * 3 + b) / 3;
            r *= 1 - .35 * qv;
            g *= 1 - .35 * qv;
            bl *= 1 - .3 * qv;
            for (const {l: l, f: f, extra: extra} of fuentes) {
                const [lx, ly, rad, col] = l;
                const dist = Math.hypot(x - lx, (y - ly) * 1.15) / rad;
                if (dist >= 1) continue;
                const I = Math.pow(1 - dist, 1.25) * f * 1.6;
                const q = Math.max(0, Math.min(1, Math.floor(I * 4 + b) / 4));
                if (q <= 0) continue;
                r += (extra ? Math.max(0,col[0]-r) : col[0]-r) * q;
                g += (extra ? Math.max(0,col[1]-g) : col[1]-g) * q;
                bl += (extra ? Math.max(0,col[2]-bl) : col[2]-bl) * q;
            }
            if (dentroHaz(x, y, h)) {
                const lejos = (y - VY1) / (158 - VY1);
                const q = Math.max(0, Math.floor(amb.haz * (1 - lejos * .6) * 3 + b) / 3);
                const v = amb.ventana;
                r += (v[0] - r) * q;
                g += (v[1] - g) * q;
                bl += (v[2] - bl) * q;
            }
            const vidrio = h ? h[y * MW + x] === 1 : x >= VX0 && x <= VX1 && y >= VY0 && y <= VY1;
            const pantalla = tele && x >= tv[0] && x <= tv[2] && y >= tv[1] && y <= tv[3];
            if (vidrio || pantalla) {
                r = 255;
                g = 255;
                bl = 255;
            }
            if (lamparas > 0) {
                for (const id of [ "farol", "lampara" ]) {
                    const l = LUCES[id];
                    if (!l) continue;
                    if (id === "farol" && luzFarol) {
                        if (luzFarol[y * MW + x]) {
                            r = 255;
                            g = 255;
                            bl = 255;
                        }
                        continue;
                    }
                    if (id === "lampara" && pantallaLampara) {
                        if (pantallaLampara[y * MW + x]) {
                            r = 255;
                            g = 255;
                            bl = 255;
                        }
                        continue;
                    }
                    const rx = id === "farol" ? 10 : 8;
                    const ry = id === "farol" ? 15 : 7;
                    if (((x - l[0]) / rx) ** 2 + ((y - (id === "farol" ? l[1] - 1 : l[1] - 2)) / ry) ** 2 <= 1) {
                        r = 255;
                        g = 255;
                        bl = 255;
                    }
                }
            }
            const k = (y * MW + x) * 4;
            d[k] = r;
            d[k + 1] = g;
            d[k + 2] = bl;
            d[k + 3] = 255;
        }
    }
    ctx.putImageData(im, 0, 0);
    mapasLuz.set(c, d);
    mascaras.set(h ? clave : claveSin, c);
    while (mascaras.size > 10) mascaras.delete(mascaras.keys().next().value);
    if (h) for (const k of mascaras.keys()) if (k.startsWith(`${clave}|`)) mascaras.delete(k);
    return c;
}

const brillos = new Map;

function brillo(clave, fuerza, noche, fuego = 0) {
    clave = `${cuarto}|${clave}|${fuego}`;
    if (brillos.has(clave)) return brillos.get(clave);
    const LUCES = lucesDelCuarto();
    const c = document.createElement("canvas");
    c.width = MW;
    c.height = MH;
    const ctx = c.getContext("2d");
    if (fuego && LUCES.chimenea) {
        const [fx, fy] = LUCES.chimenea;
        for (let y = fy - 40; y <= fy + 30; y++) {
            for (let x = fx - 56; x <= fx + 56; x++) {
                const dd = Math.hypot(x - fx, (y - fy) * 1.3) / 56;
                if (dd >= 1) continue;
                const j = (BAYER[(y % 4 + 4) % 4][(x % 4 + 4) % 4] / 16 - .47) * .3;
                const banda = Math.max(0, Math.min(3, Math.floor((1 - dd) * 3 + j + .15)));
                if (!banda) continue;
                ctx.fillStyle = `rgba(255,150,80,${(.07 * banda * fuego).toFixed(3)})`;
                ctx.fillRect(x, y, 1, 1);
            }
        }
    }
    if (fuerza > 0) {
        const anillos = (cx, cy, radio, rgb, alfa, estirar = 1.1) => {
            for (let y = Math.floor(cy - radio); y <= cy + radio; y++) {
                for (let x = Math.floor(cx - radio); x <= cx + radio; x++) {
                    const dd = Math.hypot(x - cx, (y - cy) * estirar) / radio;
                    if (dd >= 1) continue;
                    const j = (BAYER[(y % 4 + 4) % 4][(x % 4 + 4) % 4] / 16 - .47) * .3;
                    const banda = Math.max(0, Math.min(3, Math.floor((1 - dd) * 3 + j + .15)));
                    if (!banda) continue;
                    ctx.fillStyle = `rgba(${rgb},${(alfa * banda * fuerza).toFixed(3)})`;
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        };
        if (LUCES.farol) anillos(LUCES.farol[0], LUCES.farol[1], 36, LUCES.farol[3].join(","), .09);
        if (LUCES.lampara) anillos(LUCES.lampara[0], LUCES.lampara[1], 24, LUCES.lampara[3].join(","), .09);
        if (noche && LUCES.farol) {
            const [lx, ly] = LUCES.farol;
            for (let y = ly + 14; y < MH; y++) {
                const t = (y - ly - 14) / (MH - ly - 14);
                const ancho = 9 + t * 46;
                for (let x = Math.floor(lx - ancho); x <= lx + ancho; x++) {
                    const borde = Math.abs(x - lx) / ancho;
                    const j = (BAYER[y % 4][(x % 4 + 4) % 4] / 16 - .47) * .12;
                    const a = borde + j < .55 ? .07 : borde + j < 1 ? .04 : 0;
                    if (!a) continue;
                    ctx.fillStyle = `rgba(${LUCES.farol[3].join(",")},${(a * (1 - t * .4) * fuerza).toFixed(3)})`;
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
    }
    brillos.set(clave, c);
    if (brillos.size > 48) brillos.delete(brillos.keys().next().value);
    return c;
}

const ETIQUETAS = {
    huellas: "Paw prints: someone came by",
    companero: "Your partner",
    mascota: "Your pet",
    heladera: "Fridge: food and water",
    botiquin: "First aid: medicine",
    radio: "Radio: change the station",
    reloj: "Clock",
    calendario: "Calendar",
    cartel: "Shop sign: Baozi's Dumpling Shop",
    camara: "Camera: Baozi's Lens",
    farol: "Lantern: bedtime",
    corcho: "Map of Hangzhou: stamps",
    tele: "TV: play",
    mesita: "Notebook: diary",
    balde: "Bucket: bath",
    ventana: "Window",
    baozi: "Baozi"
};

const DIGITOS = {
    0: [ "111", "101", "101", "101", "111" ],
    1: [ "010", "110", "010", "010", "111" ],
    2: [ "111", "001", "111", "100", "111" ],
    3: [ "111", "001", "111", "001", "111" ],
    4: [ "101", "101", "111", "001", "001" ],
    5: [ "111", "100", "111", "001", "111" ],
    6: [ "111", "100", "111", "101", "111" ],
    7: [ "111", "001", "010", "010", "010" ],
    8: [ "111", "101", "111", "101", "111" ],
    9: [ "111", "101", "111", "001", "111" ]
};

const BAYER = [ [ 0, 8, 2, 10 ], [ 12, 4, 14, 6 ], [ 3, 11, 1, 9 ], [ 15, 7, 13, 5 ] ];

const DECORACIONES = {
    maceta: [ 108, 71 ],
    ovni: [ 311, 65 ],
    cuadro: [ 85, 93 ],
    te: [ 83, 110 ],
    luces: [ 258, 12 ],
    farolitos: [ 86, 10 ],
    poster: [ 36, 72 ],
    pecera: [ 194, 42 ],
    bonsai: [ 279, 68 ],
    peluche: [ 146, 110 ],
    banderin: [ 28, 10 ],
    orquidea: [ 61, 9 ],
    chiva: [ 296, 134 ],
    saco: [ 297, 130 ],
    estufa: [ 293, 119 ],
    bola_nieve: [ 185, 45 ],
    postal: [ 304, 46 ],
    gato_suerte: [ 299, 69 ],
    fu: [ 41, 50 ],
    anioviejo: [ 142, 117 ]
};

function decoPos(id) {
    const d = posicionDeco(cuarto, id) || (CUARTOS[cuarto].decos || {})[id] || DECORACIONES[id];
    // The souvenir cabinet hangs over the right end of the shelf: with it there, that spot moves next to the camera.
    return d && hayRecuerdos() && enRepisa(id) ? [ d[0] - 25, d[1] - (cuarto === "ceramica" ? 4 : 0) ] : d;
}

const DECOS_TIENDA = new Set([ "luces", "farolitos", "poster", "pecera", "bonsai", "peluche", "banderin", "orquidea", "chiva", "saco", "estufa", "bola_nieve", "postal", "gato_suerte", "fu", "anioviejo" ]);

const MARCO = [ 152, 64 ];

// Together: what a visit leaves on the floor, between the table and the characters.
const HUELLAS = [ 134, 133, 168, 151 ];

const dibujosEnmarcados = new Map;

function dibujoEnmarcado(d) {
    const clave = d.c.join() + d.p;
    if (!dibujosEnmarcados.has(clave)) {
        const c = document.createElement("canvas");
        c.width = DW;
        c.height = DH;
        paint(c.getContext("2d"), d);
        dibujosEnmarcados.clear();
        dibujosEnmarcados.set(clave, c);
    }
    return dibujosEnmarcados.get(clave);
}

const REPISA = [ 212, 14 ];

const RANURAS = {
    westlake: [ REPISA[0] + 8, REPISA[1] + 16 ],
    longjing: [ REPISA[0] + 22, REPISA[1] + 16 ],
    lingyin: [ REPISA[0] + 8, REPISA[1] + 32 ],
    leifeng: [ REPISA[0] + 22, REPISA[1] + 32 ]
};

// Para herramientas/cuartos/choques.cjs: dónde y con qué dibujo queda una decoración en un cuarto.
export function medidasDeco(id, enCuarto, repisa = false) {
    const antes = cuarto;
    const teniaRepisa = hayRecuerdos();
    ponerRecuerdos(repisa);
    cuarto = cuartoValido(enCuarto);
    const sillas = { solo: {}, juntos: {} };
    for (const q of Personaje.IDS) {
        sillas.solo[q] = asiento(cuarto, q, false);
        sillas.juntos[q] = asiento(cuarto, q, true);
    }
    const r = { lugar: decoPos(id), src: srcDeco(id, {}), cuadros: ANIM_DECO[id]?.n || 1, anim: ANIM_DECO[id] ? srcAnim(id, {}) : null, objetos: objetosDelCuarto(), asientos: sillas };
    cuarto = antes;
    ponerRecuerdos(teniaRepisa);
    return r;
}

export const TODAS_LAS_DECOS = () => Object.keys(DECORACIONES);

function srcDeco(id, e) {
    if (id === "cuadro") return `amigos/deco_cuadro_${Personaje.actual()}.png`;
    if (id === "peluche") return `tienda/deco_peluche_${e.peluche === "mantou" ? "mantou" : "baozi"}.png`;
    return DECOS_TIENDA.has(id) ? `tienda/deco_${id}.png` : `amigos/deco_${id}.png`;
}

const ANIM_DECO = {
    farolitos: {
        n: 4,
        cuadro: t => Math.floor(t / 450) % 4
    },
    banderin: {
        n: 4,
        cuadro: t => Math.floor(t / 380) % 4
    },
    orquidea: {
        n: 4,
        cuadro: t => Math.floor(t / 650) % 4
    },
    bonsai: {
        n: 2,
        cuadro: t => t % 6100 < 700 ? 1 : 0
    },
    maceta: {
        n: 3,
        cuadro: t => {
            const r = t % 5300;
            return r < 640 ? [ 1, 0, 2, 0 ][Math.floor(r / 160)] : 0;
        }
    },
    ovni: {
        n: 3,
        cuadro: t => Math.floor(t / 500) % 3,
        dy: t => Math.floor(t / 1100) % 2 ? -1 : 0
    },
    poster: {
        n: 3,
        cuadro: t => Math.floor(t / 800) % 3
    },
    chiva: {
        n: 2,
        cuadro: t => {
            const r = t % 9e3;
            return r < 1500 ? Math.floor(r / 110) % 2 : 0;
        }
    },
    peluche: {
        n: 3,
        cuadro: (t, e) => {
            if (t % 9100 < 300) return 2;
            if (e.peluche !== "mantou" && t % 4300 < 170) return 1;
            return 0;
        }
    },
    pecera: {
        n: 1,
        cuadro: () => 0
    },
    bola_nieve: {
        n: 4,
        cuadro: t => Math.floor(t / 600) % 4
    },
    gato_suerte: {
        n: 3,
        cuadro: t => [ 0, 1, 2, 1 ][Math.floor(t / 260) % 4]
    }
};

Object.assign(DECORACIONES, DECOS_SEMANALES);

for (const id of Object.keys(DECOS_SEMANALES)) DECOS_TIENDA.add(id);

Object.assign(ANIM_DECO, ANIM_SEMANALES);

const srcAnim = (id, e) => srcDeco(id, e).replace("/deco_", "/anim_");

const fotosChicas = new Map;

function fotoChica(dataUrl) {
    if (!dataUrl) return null;
    if (fotosChicas.has(dataUrl)) return fotosChicas.get(dataUrl);
    const reg = {
        listo: false,
        c: null
    };
    fotosChicas.set(dataUrl, reg);
    const i = new Image;
    i.onload = () => {
        const c = document.createElement("canvas");
        c.width = 14;
        c.height = 11;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = true;
        x.imageSmoothingQuality = "high";
        const r = 14 / 11;
        let sw = i.naturalWidth;
        let sh = sw / r;
        if (sh > i.naturalHeight) {
            sh = i.naturalHeight;
            sw = sh * r;
        }
        x.drawImage(i, (i.naturalWidth - sw) / 2, (i.naturalHeight - sh) / 2, sw, sh, 0, 0, 14, 11);
        reg.c = c;
        reg.listo = true;
    };
    i.src = dataUrl;
    return reg;
}

const FOCOS_LUCES = LUCES_DECORACION.luces.focos.map(([x,y])=>[x,y]);

export function crearPieza(contenedor, {estado: estado, alTocar: alTocar, alRayo: alRayo = () => {}}) {
    let fiesta = null;
    precargarCaras();
    contenedor.innerHTML = `\n    <div class="pieza" id="pieza">\n      <canvas class="pieza-lienzo"></canvas>\n      <div class="pieza-toques"></div>\n      <div class="globo-baozi oculto" id="linea-mochi" aria-live="polite"></div>\n      <div class="globo-baozi oculto" id="linea-companero" aria-live="polite"></div>\n      <div class="pieza-sonda" aria-hidden="true"></div>\n    </div>`;
    const raiz = contenedor.querySelector("#pieza");
    const sonda = raiz.querySelector(".pieza-sonda");
    const canvas = raiz.querySelector("canvas");
    const g = canvas.getContext("2d");
    const mundo = document.createElement("canvas");
    mundo.width = MW;
    mundo.height = MH;
    const m = mundo.getContext("2d");
    const toques = raiz.querySelector(".pieza-toques");
    const globo = raiz.querySelector("#linea-mochi");
    const globoComp = raiz.querySelector("#linea-companero");
    // Los asientos y los muebles se miden una sola vez: primero hay que saber de qué cuarto.
    const inicial = estado();
    if (inicial.cuarto) ponerCuarto(inicial.cuarto);
    const cajas = objetosDelCuarto();
    const [vx0, vy0, vx1, vy1] = PIEZA.vidrio;
    cajas.ventana = [ vx0, vy0, vx1, vy1 ];
    const [bcx0, bcy] = PIEZA.baozi;
    const otro = Personaje.actual() === "baozi" ? "mantou" : "baozi";
    // Mudarse cambia de pantalla y vuelve a crear la pieza, así que basta con mirarlo aquí.
    const bcx = asiento(cuarto, Personaje.actual(), !!inicial.companero);
    const COMP_X = asiento(cuarto, otro, true);
    const VALIJA_X = lugarValija(cuarto);
    // En Año Viejo el muñeco usa ese mismo rincón: esa noche la valija no se muestra.
    const hayValija = e => !!e.companero?.valija && !(e.fiestaCo?.anioViejo && Math.abs(decoPos("anioviejo")[0] - VALIJA_X) < 22);
    cajas.baozi = [ bcx - 26, bcy - 38, bcx + 24, bcy + 22 ];
    const PIE = bcy + 21;
    cajas.companero = [ COMP_X - 22, bcy - 38, COMP_X + 22, bcy + 22 ];
    cajas.mascota = [ 40, 126, 60, 147 ];
    cajas.huellas = HUELLAS;
    const botones = {};
    for (const [id, caja] of Object.entries(cajas)) {
        const b = document.createElement("button");
        b.className = `toque-objeto${id === "baozi" ? " caja-cara" : ""}`;
        b.id = id === "reloj" ? "reloj" : `obj-${id}`;
        b.setAttribute("aria-label", Personaje.conNombre(ETIQUETAS[id] || id));
        b.dataset.objeto = id;
        b.addEventListener("click", () => {
            golpe(id);
            alTocar(id);
        });
        toques.appendChild(b);
        botones[id] = {
            el: b,
            caja: caja
        };
    }
    botones.companero.el.hidden = true;
    botones.mascota.el.hidden = true;
    botones.huellas.el.hidden = true;
    const chipMascota = document.createElement("button");
    chipMascota.type = "button";
    chipMascota.className = "mas-chip";
    chipMascota.hidden = true;
    chipMascota.textContent = "Care & play ♥";
    chipMascota.addEventListener("click", ev => {
        ev.stopPropagation();
        mas.corazon = 0;
        chipMascota.hidden = true;
        alTocar("mascota_jardin");
    });
    toques.appendChild(chipMascota);
    botones.mascota.chip = chipMascota;
    fiesta = crearFiestaPieza({
        m: m,
        px: (x, y, c) => px(x, y, c),
        resplandor: (x, y, rgb, a, r) => resplandor(x, y, rgb, a, r),
        vidrio: [ vx0, vy0, vx1, vy1 ],
        anioViejo: decoPos("anioviejo")
    });
    raiz.__fiesta = fiesta;
    const botonesFiesta = {};
    function ubicarBotonesFiesta(e) {
        const cajasF = fiesta.cajas(e);
        for (const id of Object.keys(cajasF)) {
            if (botonesFiesta[id]) continue;
            const b = document.createElement("button");
            b.className = "toque-objeto toque-fiesta";
            b.id = `obj-${id}`;
            b.dataset.objeto = id;
            b.setAttribute("aria-label", {
                pesebre: "Nativity scene",
                regalos: "Presents",
                anioviejo: "Año Viejo",
                santa: "Santa",
                maleta: "Suitcase"
            }[id] || id);
            b.addEventListener("click", () => {
                if (id === "santa" && !fiesta.atrapar(performance.now())) return;
                alTocar(id);
            });
            toques.appendChild(b);
            botonesFiesta[id] = b;
        }
        for (const [id, b] of Object.entries(botonesFiesta)) {
            const c = cajasF[id];
            b.hidden = !c;
            if (!c) continue;
            const [x0, y0, x1, y1] = c;
            b.style.left = `${T.ox + x0 * T.s}px`;
            b.style.top = `${T.oy + y0 * T.s}px`;
            b.style.width = `${(x1 - x0 + 1) * T.s}px`;
            b.style.height = `${(y1 - y0 + 1) * T.s}px`;
        }
    }
    let ultimoDibujo = 0;
    let personajeAlta = null;
    let sinUI = false;
    const actC = document.createElement("canvas");
    actC.width = actC.height = 96;
    const act = actC.getContext("2d");
    const tinC = document.createElement("canvas");
    tinC.width = tinC.height = 96;
    const tin = tinC.getContext("2d");
    const BORDE_LUZ = {
        dia: {
            col: [ 255, 248, 228 ],
            a: .35,
            lado: -1
        },
        amanecer: {
            col: [ 255, 204, 180 ],
            a: .5,
            lado: -1
        },
        atardecer: {
            col: [ 255, 196, 120 ],
            a: .7,
            lado: -1
        },
        noche: {
            col: [ 255, 206, 140 ],
            a: .45,
            lado: 1
        },
        siesta: {
            col: [ 255, 236, 210 ],
            a: .2,
            lado: -1
        }
    };
    function luzDeBorde(destC, destX, auxX, rim, lado, alfa) {
        auxX.globalCompositeOperation = "source-over";
        auxX.clearRect(0, 0, 96, 96);
        auxX.drawImage(destC, 0, 0);
        auxX.globalCompositeOperation = "destination-out";
        auxX.drawImage(destC, lado < 0 ? 1 : -1, 1);
        auxX.globalCompositeOperation = "source-in";
        auxX.fillStyle = `rgb(${rim.col.join(",")})`;
        auxX.fillRect(0, 0, 96, 96);
        auxX.globalCompositeOperation = "source-over";
        destX.globalAlpha = alfa;
        destX.drawImage(auxX.canvas, 0, 0);
        destX.globalAlpha = 1;
    }
    let vw = 1;
    let vh = 1;
    let dpr = 1;
    let T = {
        s: 1,
        ox: 0,
        oy: 0
    };
    let vivo = true;
    const golpes = {};
    let destello = null;
    let proximoDestello = performance.now() + 2500;
    const parpadeo = {
        t: 0
    };
    const QUIETA = {
        x: 0,
        y: 0
    };
    let ventanaAntes = null;
    let ultimoMomentoV = null;
    let luzAntes = null;
    let ultimaLuz = null;
    const mezclaC = document.createElement("canvas");
    mezclaC.width = MW;
    mezclaC.height = MH;
    const mezclaX = mezclaC.getContext("2d");
    const MS_FUNDIDO = 5e3;
    let colorTele = null;
    let proximoColorTele = 0;
    const brillosTele = new Map;
    const petalos = [];
    let proximoPetalo = performance.now() + 4e3;
    let M = {
        l: 0,
        t: 0,
        r: 0,
        b: 0
    };
    function margenes(r) {
        const cs = getComputedStyle(sonda);
        const px = v => parseFloat(v) || 0;
        return {
            l: Math.max(0, px(cs.paddingLeft) - r.left),
            t: Math.max(0, px(cs.paddingTop) - r.top),
            r: Math.max(0, px(cs.paddingRight) - (window.innerWidth - r.right)),
            b: Math.max(0, px(cs.paddingBottom) - (window.innerHeight - r.bottom))
        };
    }
    const MIN_TOQUE = 44;
    const FIJOS = Object.keys(PIEZA.objetos).concat("ventana");
    function cajasDeToque() {
        const {s: s, ox: ox, oy: oy} = T;
        const orig = {};
        for (const id of FIJOS) {
            const [x0, y0, x1, y1] = botones[id].caja;
            orig[id] = [ ox + x0 * s, oy + y0 * s, ox + (x1 + 1) * s, oy + (y1 + 1) * s ];
        }
        const res = {};
        for (const id of FIJOS) {
            const o = orig[id];
            let [l, t, r, b] = o;
            const fw = MIN_TOQUE - (r - l);
            const fh = MIN_TOQUE - (b - t);
            if (fw > 0) {
                l -= fw / 2;
                r += fw / 2;
            }
            if (fh > 0) {
                t -= fh / 2;
                b += fh / 2;
            }
            if (fw <= 0 && fh <= 0) {
                res[id] = o;
                continue;
            }
            const recortar = () => {
                for (const otro of FIJOS) {
                    if (otro === id) continue;
                    const n = orig[otro];
                    if (!(l < n[2] - .5 && r > n[0] + .5 && t < n[3] - .5 && b > n[1] + .5)) continue;
                    const cortes = [];
                    if (n[3] <= o[1] + .5) cortes.push([ "t", n[3] - t ]);
                    if (n[1] >= o[3] - .5) cortes.push([ "b", b - n[1] ]);
                    if (n[2] <= o[0] + .5) cortes.push([ "l", n[2] - l ]);
                    if (n[0] >= o[2] - .5) cortes.push([ "r", r - n[0] ]);
                    if (!cortes.length) continue;
                    cortes.sort((a, c) => a[1] - c[1]);
                    const lado = cortes[0][0];
                    if (lado === "t") t = n[3]; else if (lado === "b") b = n[1]; else if (lado === "l") l = n[2]; else r = n[0];
                }
            };
            recortar();
            if (b - t < MIN_TOQUE) {
                const falta = MIN_TOQUE - (b - t);
                if (t > o[1] - fh / 2 + .5) b += falta; else t -= falta;
            }
            if (r - l < MIN_TOQUE) {
                const falta = MIN_TOQUE - (r - l);
                if (l > o[0] - fw / 2 + .5) r += falta; else l -= falta;
            }
            recortar();
            res[id] = [ Math.min(l, o[0]), Math.min(t, o[1]), Math.max(r, o[2]), Math.max(b, o[3]) ];
        }
        return res;
    }
    function medir() {
        const r = raiz.getBoundingClientRect();
        vw = Math.max(1, r.width);
        vh = Math.max(1, r.height);
        dpr = Math.min(3, window.devicePixelRatio || 1);
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
        M = margenes(r);
        const aw = Math.max(1, vw - M.l - M.r);
        const ah = Math.max(1, vh - M.t - M.b);
        const s = Math.min(aw / (SX1 - SX0), ah / (SY1 - SY0));
        const cx = (SX0 + SX1) / 2;
        const cy = (SY0 + SY1) / 2;
        let ox = M.l + aw / 2 - cx * s;
        let oy = M.t + ah / 2 - cy * s;
        ox = MW * s >= vw ? Math.min(0, Math.max(vw - MW * s, ox)) : (vw - MW * s) / 2;
        oy = MH * s >= vh ? Math.min(0, Math.max(vh - MH * s, oy)) : (vh - MH * s) / 2;
        ox = Math.max(M.l - SX0 * s, Math.min(vw - M.r - SX1 * s, ox));
        oy = Math.max(M.t - SY0 * s, Math.min(vh - M.b - SY1 * s, oy));
        T = {
            s: s,
            ox: ox,
            oy: oy
        };
        const toque = cajasDeToque();
        for (const [id, {el: el, caja: caja}] of Object.entries(botones)) {
            const [x0, y0, x1, y1] = toque[id] || [ ox + caja[0] * s, oy + caja[1] * s, ox + (caja[2] + 1) * s, oy + (caja[3] + 1) * s ];
            el.style.left = `${x0}px`;
            el.style.top = `${y0}px`;
            el.style.width = `${x1 - x0}px`;
            el.style.height = `${y1 - y0}px`;
        }
        ubicarGlobo();
        dibujar(performance.now());
    }
    function ponerGlobo(el, x, top) {
        const cx = T.ox + x * T.s;
        const w = el.offsetWidth;
        const lo = M.l + 6 + w / 2;
        const hi = vw - M.r - 6 - w / 2;
        const c = w && lo <= hi ? Math.max(lo, Math.min(hi, cx)) : cx;
        el.style.left = `${Math.round(c)}px`;
        el.style.top = `${Math.round(top)}px`;
        el.style.setProperty("--cola", `${Math.round(Math.max(-w / 2 + 12, Math.min(w / 2 - 12, cx - c)))}px`);
    }
    function separarGlobos() {
        const a = globo.getBoundingClientRect(), b = globoComp.getBoundingClientRect();
        if (!a.width || !b.width) return;
        if (b.left >= a.right + 4 || b.right <= a.left - 4 || b.top >= a.bottom + 2 || b.bottom <= a.top - 2) return;
        const der = b.left + b.width / 2 >= a.left + a.width / 2;
        const dx = der ? a.right + 6 - b.left : a.left - 6 - b.right;
        const centro = parseFloat(globoComp.style.left) + dx;
        if (centro - b.width / 2 >= M.l + 4 && centro + b.width / 2 <= vw - M.r - 4) {
            const cola = parseFloat(globoComp.style.getPropertyValue("--cola")) || 0;
            globoComp.style.left = `${Math.round(centro)}px`;
            globoComp.style.setProperty("--cola", `${Math.round(Math.max(-b.width / 2 + 12, Math.min(b.width / 2 - 12, cola - dx)))}px`);
        } else {
            globoComp.style.top = `${Math.round(parseFloat(globoComp.style.top) - (b.bottom - a.top + 4))}px`;
        }
    }
    function ubicarGlobo() {
        const f = Personaje.figura(actor.pose);
        const arriba = PIE - (f.pies - Math.max(f.arriba, 8));
        ponerGlobo(globo, actor.x, T.oy + arriba * T.s);
    }
    const actor = {
        x: bcx,
        pose: "sentado",
        dir: 1,
        paso: null,
        plan: [],
        mira: [ 0, 0 ],
        salto: 0,
        estira: 0,
        t0: 0
    };
    // Greet visitors on the cushion, including the scripted visit in final.js.
    const saludo = ms => [{tipo:"pararse"}, {tipo:"mirar", ms, ojo:[-1,-1]}, {tipo:"sentarse"}];
    const PLANES = {
        ventana: () => saludo(6500),
        visita: () => saludo(6e5)
    };
    let ultimoNpc = null;
    function empezarPlan(nombre) {
        if (!PLANES[nombre]) return;
        actor.plan = PLANES[nombre]();
        actor.paso = null;
    }
    function aCasa() {
        actor.plan = [];
        actor.paso = null;
        actor.x = bcx;
        actor.pose = "sentado";
        actor.mira = [ 0, 0 ];
        actor.salto = 0;
        actor.estira = 0;
    }
    function moverActor(e, ahora) {
        if (e.dormido || e.quieto) {
            if (actor.plan.length || actor.pose !== "sentado" || actor.x !== bcx) aCasa();
            return;
        }
        if (e.npc && e.npc !== ultimoNpc && actor.plan.length === 0) empezarPlan("ventana");
        ultimoNpc = e.npc;
        if (actor.plan.length === 0) {
            actor.mira = [ 0, 0 ];
            return;
        }
        if (!actor.paso) {
            actor.paso = actor.plan[0];
            actor.t0 = ahora;
        }
        const p = actor.paso;
        const t = ahora - actor.t0;
        let listo = false;
        if (p.tipo === "pararse") {
            actor.pose = "parado";
            actor.salto = t < 120 ? -2 : t < 240 ? -1 : 0;
            listo = t > 320;
        } else if (p.tipo === "sentarse") {
            actor.mira = [ 0, 0 ];
            actor.salto = t < 120 ? -1 : 0;
            if (t > 120) actor.pose = "sentado";
            listo = t > 300;
        } else if (p.tipo === "mirar") {
            actor.mira = p.ojo;
            actor.salto = 0;
            listo = t > p.ms;
        }
        if (listo) {
            actor.plan.shift();
            actor.paso = null;
            actor.salto = 0;
        }
    }
    function ubicarCajaActor() {
        const f = Personaje.figura(actor.pose);
        const caja = [ actor.x - 24, PIE - (f.pies - Math.max(f.arriba, 6)), actor.x + 24, PIE ];
        const b = botones.baozi;
        if (!b) return;
        b.caja = caja;
        const [x0, y0, x1, y1] = caja;
        b.el.style.left = `${T.ox + x0 * T.s}px`;
        b.el.style.top = `${T.oy + y0 * T.s}px`;
        b.el.style.width = `${(x1 - x0 + 1) * T.s}px`;
        b.el.style.height = `${(y1 - y0 + 1) * T.s}px`;
    }
    const compuestos = new Map;
    function mantouCompuesto(pose, cara, tinte) {
        const clave = `${pose}|${cara}|${tinte.join(",")}`;
        if (compuestos.has(clave)) return compuestos.get(clave);
        const capasM = Personaje.capas("", "", pose === "parado" ? "parado" : "sentado", "mantou");
        const cuerpo = imgOAnterior("cuerpo-alta", capasM[0].src);
        const real = img(cara);
        const caraImg = imgOAnterior("cara-alta", cara);
        if (!listo(cuerpo) || !listo(caraImg)) return null;
        const provisoria = caraImg !== real || cuerpo !== img(capasM[0].src);
        const c = document.createElement("canvas");
        c.width = cuerpo.naturalWidth;
        c.height = cuerpo.naturalHeight;
        const x = c.getContext("2d");
        x.drawImage(cuerpo, 0, 0);
        x.drawImage(caraImg, 0, 0, c.width, c.height);
        x.globalCompositeOperation = "multiply";
        x.fillStyle = `rgb(${tinte.join(",")})`;
        x.fillRect(0, 0, c.width, c.height);
        x.globalCompositeOperation = "destination-in";
        x.drawImage(cuerpo, 0, 0);
        if (provisoria) return c;
        if (compuestos.size > 10) compuestos.delete(compuestos.keys().next().value);
        compuestos.set(clave, c);
        return c;
    }
    const TINTES = {
        dia: [ 255, 250, 244 ],
        amanecer: [ 248, 226, 222 ],
        atardecer: [ 246, 218, 200 ],
        noche: [ 212, 212, 240 ],
        dormido: [ 156, 160, 212 ],
        siesta: [ 196, 192, 200 ]
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    if (ro) ro.observe(raiz); else window.addEventListener("resize", medir);
    function golpe(id) {
        golpes[id] = performance.now();
        if (id === "mascota") mas.corazon = performance.now();
    }
    function offsetGolpe(id, ahora) {
        const t = golpes[id];
        if (!t) return 0;
        const dt = ahora - t;
        if (dt > 250) return 0;
        return dt < 90 ? -2 : dt < 170 ? 1 : 0;
    }
    function sprite(rel, x, y) {
        const i = img(rel);
        if (listo(i)) m.drawImage(i, Math.round(x), Math.round(y));
    }
    // El árbol, los regalos, el pesebre y la valija usan el piso por unos días: mientras están, lo que queda debajo se guarda.
    function tapaLaFiesta(id, e, fi) {
        const d = decoPos(id), fc = e.fiestaCo || {}, i = img(srcDeco(id, e));
        if (!d || !listo(i)) return false;
        const sitios = [];
        if (fi.navidad) sitios.push([ ARBOL.x, ARBOL.y, ARBOL.x + ARBOL.ancho, ARBOL.y + ARBOL.alto ], REGALOS);
        if (fc.pesebre) sitios.push(PESEBRE);
        if (fc.maleta) sitios.push([ 79, 131, 94, 150 ]);
        if (fc.anioViejo && id !== "anioviejo") { const [ x, y ] = decoPos("anioviejo"); sitios.push([ x, y, x + 22, y + 32 ]); }
        if (hayValija(e)) sitios.push([ VALIJA_X, 114, VALIJA_X + 16, 128 ]);
        return sitios.some(([ x0, y0, x1, y1 ]) => Math.min(x1, d[0] + i.naturalWidth) - Math.max(x0, d[0]) > 2 && Math.min(y1, d[1] + i.naturalHeight) - Math.max(y0, d[1]) > 2);
    }
    function dibujarDeco(id, e, ahora) {
        const d = decoPos(id);
        if (!d) return;
        const a = ANIM_DECO[id];
        const i = a ? img(srcAnim(id, e)) : null;
        if (!a || !listo(i)) {
            sprite(srcDeco(id, e), d[0], d[1]);
            if (id === "dibujo_juntos" && e.dibujo) m.drawImage(dibujoEnmarcado(e.dibujo), d[0] + 2, d[1] + 3);
            return;
        }
        const w = i.naturalWidth / a.n;
        const k = Math.max(0, Math.min(a.n - 1, a.cuadro(ahora, e) | 0));
        const enVentana = id === "bebedero" && TINTES[e.momento] ? amigoTenido(i, "deco_bebedero", e.momento) : null;
        m.drawImage(enVentana || i, k * w, 0, w, i.naturalHeight, d[0] - 1, d[1] - 1 + (a.dy ? a.dy(ahora) : 0), w, i.naturalHeight);
    }
    const COLOR_PEZ = {
        eclipse:["#3a2a4e","#ffc861"],perla_celeste:["#3f6fa8","#f47b3c"],
        ascua:["#ee823b","#ffdda4"],lucero:["#5ea8bb","#fcf5c1"],ciruela:["#a8557a","#ffd3ac"],
        koi_porcelana: ["rgb(238,233,214)", "rgb(68,105,147)"],
        ryukin_cobre: ["rgb(210,132,87)", "rgb(236,183,114)"],
        medaka_azul: ["rgb(111,164,185)", "rgb(201,220,216)"],
        nativo: [ "rgb(244,122,44)", "rgb(255,170,90)" ],
        dorado: [ "rgb(244,132,44)", "rgb(255,180,100)" ],
        koi: [ "rgb(246,244,240)", "rgb(230,70,60)" ],
        koi_dorado: [ "rgb(250,206,80)", "rgb(255,236,150)" ]
    };
    function px(x, y, color) {
        m.fillStyle = color;
        m.fillRect(Math.round(x), Math.round(y), 1, 1);
    }
    function voluta(x0, y0, ahora, ciclo, fase, alto, rgb, alfa) {
        const t = (ahora + fase) % ciclo / ciclo;
        for (let k = 0; k < 3; k++) {
            const tk = t - k * .09;
            if (tk < 0 || tk > 1) continue;
            const y = y0 - tk * alto;
            const x = x0 + Math.sin(tk * 7 + fase) * 1.2;
            px(x, y, `rgba(${rgb},${(alfa * (1 - tk) * (1 - k * .25)).toFixed(3)})`);
        }
    }
    function vidaDecos(decos, e, ahora, clave) {
        const hay = new Set(decos);
        if (hay.has("pecera")) {
            const [bx, by] = decoPos("pecera");
            const peces = [ "nativo", "nativo", ...(e.pecera || []).slice(-4) ];
            peces.forEach((id, i) => {
                const t = ahora / (2300 + i * 470) + i * 1.9;
                const dir = Math.cos(t) > 0 ? 1 : -1;
                const x = bx + 8 + Math.sin(t) * (4 - i % 2);
                const y = by + 6 + i * 2 % 5 + Math.round(Math.sin(ahora / 1700 + i) * .6);
                const [c1, c2] = COLOR_PEZ[id] || COLOR_PEZ.nativo;
                const xi = Math.round(x);
                px(xi - dir, y, c1);
                px(xi, y, c1);
                px(xi + dir, y, c2);
                px(xi - 2 * dir, y + (Math.floor(ahora / 260 + i) % 2 ? 0 : -1), c1);
                const r = (ahora + i * 1300) % 3100;
                if (i < 3 && r < 1300) {
                    const yb = y - 1 - r / 1300 * (y - by - 3);
                    px(xi + dir * 2 + Math.floor(r / 300) % 2, yb, "rgba(250,254,255,0.95)");
                }
            });
        }
        if (hay.has("chiva")) {
            const [cx, cy] = decoPos("chiva");
            const r = ahora % 9e3;
            if (r < 2300) {
                for (let k = 0; k < 4; k++) {
                    const nace = k * 380;
                    const vida = r - nace;
                    if (vida < 0 || vida > 900 || nace > 1500) continue;
                    const t = vida / 900;
                    m.fillStyle = `rgba(214,214,220,${(.75 * (1 - t)).toFixed(3)})`;
                    m.fillRect(Math.round(cx - 1 - t * 5), Math.round(cy + 11 - t * 4), t < .5 ? 1 : 2, 1);
                }
            }
        }
        if (hay.has("estufa")) {
            const [ex, ey] = decoPos("estufa");
            voluta(ex + 2, ey + 6, ahora, 2800, 0, 7, "255,255,255", .8);
            voluta(ex + 2, ey + 6, ahora, 2800, 1400, 6, "255,255,255", .65);
        }
        if (hay.has("saco")) {
            const [sx, sy] = decoPos("saco");
            voluta(sx + 7, sy - 1, ahora, 3400, 0, 8, "236,214,180", .8);
            voluta(sx + 11, sy - 1, ahora, 3400, 1700, 7, "236,214,180", .7);
        }
        if (hay.has("te")) {
            const [tx, ty] = decoPos("te");
            voluta(tx + 4, ty - 1, ahora, 2600, 0, 7, "255,255,255", .85);
            voluta(tx + 12, ty + 5, ahora, 2600, 1300, 5, "255,255,255", .75);
        }
        if (hay.has("cuadro")) {
            const [qx, qy] = decoPos("cuadro");
            for (let k = 0; k < 2; k++) {
                const t = (ahora + k * 2900) % 5800 / 5800;
                const x = qx + (k ? 17 : 3) + Math.floor(t * 9) % 2;
                px(x, qy + 3 + t * 19, "rgba(246,186,210,0.95)");
            }
        }
        if (hay.has("luces") && clave === "dia") {
            const k = Math.floor(ahora / 1300);
            if (ahora % 1300 < 260) {
                const [lx, ly] = decoPos("luces");
                const [x, y] = FOCOS_LUCES[k * 7 % FOCOS_LUCES.length];
                px(lx + x, ly + y, "rgba(255,252,226,0.95)");
            }
        }
    }
    const azar = (a, b = 0) => {
        const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
        return s - Math.floor(s);
    };
    const resplandores = new Map;
    function resplandor(x, y, rgb, a, r) {
        const aa = Math.max(.02, Math.round(a * 50) / 50);
        const clave = `${rgb}|${r}|${aa}`;
        let c = resplandores.get(clave);
        if (!c) {
            c = document.createElement("canvas");
            c.width = c.height = r * 2 + 1;
            const cx = c.getContext("2d");
            for (let dy = -r; dy <= r; dy++) {
                for (let dx = -r; dx <= r; dx++) {
                    const dd = Math.hypot(dx, dy * 1.15);
                    if (dd > r) continue;
                    if (BAYER[(dy % 4 + 4)%4][(dx % 4 + 4)%4] > 16 * (1 - dd / r)) continue;
                    cx.fillStyle = `rgba(${rgb},${(aa * (1 - dd / r)).toFixed(3)})`;
                    cx.fillRect(dx + r, dy + r, 1, 1);
                }
            }
            resplandores.set(clave, c);
            if (resplandores.size > 220) resplandores.delete(resplandores.keys().next().value);
        }
        m.save();
        m.globalCompositeOperation = "screen";
        m.drawImage(c, Math.round(x) - r, Math.round(y) - r);
        m.restore();
    }
    function charco(x, y, rgb, a, r) {
        m.save();
        m.globalCompositeOperation = "screen";
        for (let dx = -r; dx <= r; dx++) {
            for (let dy = 0; dy <= 1; dy++) {
                const k = 1 - Math.abs(dx) / (r + 1) - dy * .35;
                if (k <= 0 || BAYER[(y + dy + 40) % 4][(x + dx + 40) % 4] > 16 * k) continue;
                m.fillStyle = `rgba(${rgb},${(a * k).toFixed(3)})`;
                m.fillRect(Math.round(x + dx), Math.round(y + dy), 1, 1);
            }
        }
        m.restore();
    }
    const VELAS = [];
    for (let x = VX0 - 2; x <= VX1 + 2; x += 7) VELAS.push({
        x: x,
        y: VY1 + 5,
        alto: 3 + Math.floor(azar(x, 1) * 3),
        piso: false
    });
    for (const x of [ 37, 45, 53 ]) VELAS.push({
        x: x,
        y: 38,
        alto: 2,
        piso: false
    });
    for (const x of [ 34, 52, 60, 70, 88, 96, 106, 124, 132, 256, 274, 284, 292, 310, 318, 327 ]) VELAS.push({
        x: x,
        y: 143 - Math.floor(x / 9) % 2 * 2,
        alto: 4 + Math.floor(azar(x, 2) * 4),
        piso: true
    });
    VELAS.forEach((v, i) => {
        v.orden = i;
        v.chorreo = azar(v.x, 3) < .5 ? azar(v.x, 4) < .5 ? -1 : 2 : 0;
    });
    const FAROLES_VELITAS = [ {
        x: 39,
        y: 145,
        rgb: [ 222, 62, 62 ]
    }, {
        x: 75,
        y: 146,
        rgb: [ 246, 196, 44 ]
    }, {
        x: 111,
        y: 145,
        rgb: [ 232, 108, 170 ]
    }, {
        x: 141,
        y: 147,
        rgb: [ 70, 110, 210 ]
    }, {
        x: 243,
        y: 147,
        rgb: [ 150, 90, 200 ]
    }, {
        x: 261,
        y: 145,
        rgb: [ 246, 140, 40 ]
    }, {
        x: 297,
        y: 146,
        rgb: [ 64, 156, 96 ]
    } ];
    const VELAS_AFUERA = Array.from({
        length: 26
    }, (_, i) => {
        const enLaCalle = i < 16;
        return {
            x: vx0 + 2 + Math.floor(azar(i, 5) * (vx1 - vx0 - 3)),
            y: enLaCalle ? vy1 - 1 - Math.floor(azar(i, 6) * 3) : vy0 + 30 + Math.floor(azar(i, 7) * (vy1 - vy0 - 36)),
            f: azar(i, 8) * 10
        };
    });
    function vela(v, ahora, prendida, chispa) {
        const {x: x, y: y, alto: alto} = v;
        const tope = y - alto;
        m.fillStyle = "rgb(150,110,78)";
        m.fillRect(x - 1, y, 4, 1);
        m.fillStyle = "rgb(246,240,224)";
        m.fillRect(x, tope, 2, alto);
        m.fillStyle = "rgb(208,198,178)";
        m.fillRect(x + 1, tope, 1, alto);
        m.fillStyle = "rgb(255,250,236)";
        m.fillRect(x, tope, 1, 1);
        if (v.chorreo && alto >= 3) {
            m.fillStyle = "rgb(240,232,212)";
            m.fillRect(x + v.chorreo, tope + 1, 1, 1 + (alto > 4 ? 1 : 0));
        }
        if (!prendida) {
            px(x, tope - 1, "rgb(60,44,36)");
            return;
        }
        const tit = Math.floor(ahora / 140 + v.orden * 3.3) % 3;
        if (v.piso) charco(x + 1, y + 1, "255,170,80", .22, 7);
        resplandor(x, tope - 2, "255,186,96", chispa ? .6 : .34 + tit * .04, v.piso ? 7 : 6);
        px(x, tope - 1, "rgb(255,140,50)");
        px(x, tope - 2, tit === 2 ? "rgb(255,248,210)" : "rgb(255,232,156)");
        px(x + (tit === 0 ? 1 : 0), tope - 3 - (tit === 1 ? 1 : 0), "rgb(255,190,84)");
        if (chispa) px(x, tope - 5, "rgb(255,255,255)");
    }
    function farolDePapel(f, ahora, i, encendido) {
        const {x: x, y: y, rgb: rgb} = f;
        const tit = Math.floor(ahora / 170 + i * 2.1) % 2;
        const [r, g, b] = rgb;
        const col = k => `rgb(${Math.min(255, Math.round(r * k))},${Math.min(255, Math.round(g * k))},${Math.min(255, Math.round(b * k))})`;
        const claro = `rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 60)})`;
        if (encendido) resplandor(x + 4, y - 5, rgb.join(","), .32 + tit * .05, 10);
        if (encendido) charco(x + 4, y + 1, rgb.join(","), .16, 8);
        const TAPA = "rgb(58,38,30)";
        px(x + 3, y - 13, TAPA);
        px(x + 5, y - 13, TAPA);
        px(x + 4, y - 14, TAPA);
        m.fillStyle = TAPA;
        m.fillRect(x + 1, y - 12, 7, 1);
        m.fillRect(x + 1, y, 7, 1);
        m.fillStyle = col(encendido ? 1 : .6);
        m.fillRect(x + 1, y - 11, 7, 1);
        m.fillRect(x, y - 10, 9, 9);
        m.fillRect(x + 1, y - 1, 7, 1);
        m.fillStyle = col(encendido ? .72 : .45);
        for (const cx of [ x + 2, x + 6 ]) m.fillRect(cx, y - 10, 1, 9);
        m.fillRect(x, y - 6, 9, 1);
        if (encendido) {
            m.fillStyle = claro;
            m.fillRect(x + 3, y - 9, 3, 7);
            m.fillStyle = tit ? "rgb(255,246,200)" : "rgb(255,226,140)";
            m.fillRect(x + 4, y - 6, 1, 2);
        }
        px(x + 4, y + 1, col(.6));
    }
    const FLOR_MINI = {
        girasol: "252,206,52",
        longjing: "186,226,112",
        loto: "244,160,190",
        bambu: "140,186,86",
        cafe: "210,44,50",
        orquidea: "222,160,230",
        maracuya: "240,200,60",
        osmanto: "250,170,48"
    };
    function jardinera(estados, momento) {
        const [X0, Y0] = CUARTOS[cuarto].jardinera || [ 112, 72 ];
        const noche = momento === "noche";
        const px = (x, y, w, h, c) => {
            m.fillStyle = `rgb(${c})`;
            m.fillRect(x, y, w, h);
        };
        estados.forEach((p, i) => {
            if (!p) return;
            const x = X0 + 3 + i * 7;
            const verde = p.mustia ? "164,150,84" : noche ? "62,100,60" : "96,150,72";
            const oscuro = p.mustia ? "126,110,64" : noche ? "44,74,44" : "60,108,54";
            if (p.etapa === 0) {
                px(x + 1, Y0 - 1, 2, 1, "110,80,54");
                return;
            }
            const alto = p.etapa === 1 ? 2 : p.etapa === 2 ? 5 : p.planta === "bambu" ? 9 : 7;
            px(x + 1, Y0 - alto, 1, alto, oscuro);
            px(x, Y0 - 2, 1, 1, verde);
            px(x + 2, Y0 - 2, 1, 1, verde);
            if (p.etapa >= 2) {
                px(x, Y0 - 4, 1, 1, verde);
                px(x + 2, Y0 - 5, 1, 1, verde);
            }
            if (p.etapa === 3) {
                const c = p.mustia ? "170,150,118" : FLOR_MINI[p.planta] || "250,250,250";
                if (p.planta === "bambu") px(x + 2, Y0 - 8, 1, 1, verde); else px(x, Y0 - alto - 1, 3, 2, c);
            }
        });
        const [brillo, base, sombra] = (CUARTOS[cuarto].jardineraColor || [ [ 206, 134, 92 ], [ 176, 104, 66 ], [ 130, 74, 48 ] ]).map(c => c.map(v => Math.round(noche ? v * .68 : v)));
        px(X0 - 1, Y0, 32, 7, noche ? "26,20,30" : "48,36,38");
        px(X0, Y0, 30, 6, base);
        px(X0, Y0, 30, 1, brillo);
        px(X0, Y0 + 5, 30, 1, sombra);
        for (let i = 0; i < 4; i++) px(X0 + 6 + i * 6, Y0 + 2, 1, 2, sombra);
    }
    const MS_ENTRE_VELAS = 110;
    function velitas(ahora) {
        if (!velitasPrendidasEn.t || ahora < velitasPrendidasEn.t) velitasPrendidasEn.t = ahora;
        const t = ahora - velitasPrendidasEn.t - 600;
        const tibio = Math.max(0, Math.min(1, t / (VELAS.length * MS_ENTRE_VELAS)));
        if (tibio > 0) {
            m.save();
            m.globalCompositeOperation = "screen";
            const gr = m.createLinearGradient(0, MH, 0, 112);
            gr.addColorStop(0, `rgba(255,160,80,${(.16 * tibio).toFixed(3)})`);
            gr.addColorStop(1, "rgba(255,160,80,0)");
            m.fillStyle = gr;
            m.fillRect(0, 112, MW, MH - 112);
            m.restore();
        }
        VELAS.forEach(v => {
            const cuando = v.orden * MS_ENTRE_VELAS;
            vela(v, ahora, t >= cuando, t >= cuando && t < cuando + 220);
        });
        FAROLES_VELITAS.forEach((f, i) => {
            const cerca = VELAS.filter(v => v.piso && Math.abs(v.x - f.x) < 14).map(v => v.orden);
            const cuando = (cerca.length ? Math.max(...cerca) : VELAS.length) * MS_ENTRE_VELAS + 120;
            farolDePapel(f, ahora, i, t >= cuando);
        });
    }
    function velitasAfuera(ahora) {
        m.save();
        m.beginPath();
        m.rect(vx0, vy0, vx1 - vx0 + 1, vy1 - vy0 + 1);
        m.clip();
        for (const v of VELAS_AFUERA) {
            const tit = Math.floor(ahora / 230 + v.f) % 4;
            resplandor(v.x, v.y, "255,180,90", .2 + (tit === 0 ? .08 : 0), 3);
            px(v.x, v.y, tit === 0 ? "rgb(255,240,190)" : "rgb(255,200,110)");
        }
        m.restore();
    }
    const ARBOL = {
        x: 29,
        y: 83,
        cx: 23,
        ancho: 46,
        alto: 62
    };
    const PISOS_ARBOL = [ {
        arriba: 34,
        abajo: 52,
        mitad: 21
    }, {
        arriba: 24,
        abajo: 42,
        mitad: 17
    }, {
        arriba: 14,
        abajo: 31,
        mitad: 13
    }, {
        arriba: 5,
        abajo: 20,
        mitad: 9
    } ];
    function mitadArbol(y) {
        let h = -1;
        for (const piso of PISOS_ARBOL) {
            if (y < piso.arriba || y > piso.abajo) continue;
            h = Math.max(h, Math.round(1 + (piso.mitad - 1) * (y - piso.arriba) / (piso.abajo - piso.arriba)));
        }
        return h;
    }
    function puntosEnElArbol(n, semilla, margen) {
        const lista = [];
        for (let i = 0; lista.length < n && i < n * 40; i++) {
            const y = 7 + Math.floor(azar(i, semilla) * 45);
            const h = mitadArbol(y) - margen;
            if (h < 1) continue;
            const x = ARBOL.cx - h + Math.floor(azar(i, semilla + 1) * (h * 2 + 1));
            if (lista.some(([x2, y2]) => Math.abs(x2 - x) + Math.abs(y2 - y) < 5)) continue;
            lista.push([ x, y ]);
        }
        return lista;
    }
    const BOLITAS_ARBOL = puntosEnElArbol(12, 21, 3);
    const COLORES_BOLITAS = [ "rgb(214,56,64)", "rgb(70,120,214)", "rgb(232,176,60)", "rgb(226,120,180)", "rgb(236,236,240)" ];
    let lienzoArbol = null;
    function arbolDibujado() {
        if (lienzoArbol) return lienzoArbol;
        const c = document.createElement("canvas");
        c.width = ARBOL.ancho;
        c.height = ARBOL.alto;
        const a = c.getContext("2d");
        const p = (x, y, col) => {
            a.fillStyle = col;
            a.fillRect(x, y, 1, 1);
        };
        const cx = ARBOL.cx;
        a.fillStyle = "rgb(104,70,48)";
        a.fillRect(cx - 2, 51, 5, 4);
        a.fillStyle = "rgb(206,84,70)";
        a.fillRect(cx - 8, 54, 17, 1);
        a.fillStyle = "rgb(178,58,52)";
        a.fillRect(cx - 7, 55, 15, 7);
        a.fillStyle = "rgb(132,40,40)";
        a.fillRect(cx + 4, 55, 4, 7);
        a.fillStyle = "rgb(222,176,72)";
        a.fillRect(cx - 7, 57, 15, 1);
        a.fillStyle = "rgb(110,32,34)";
        a.fillRect(cx - 7, 61, 15, 1);
        for (const piso of PISOS_ARBOL) {
            for (let y = piso.arriba; y <= piso.abajo; y++) {
                const half = Math.round(1 + (piso.mitad - 1) * (y - piso.arriba) / (piso.abajo - piso.arriba));
                for (let x = cx - half; x <= cx + half; x++) {
                    let col = "rgb(52,122,76)";
                    if (x === cx - half || x === cx + half) col = "rgb(24,58,40)"; else if (x < cx - half + 3) col = "rgb(84,160,98)"; else if (x > cx + half - 5) col = "rgb(36,92,60)"; else if ((x * 7 + y * 3) % 11 === 0) col = "rgb(36,92,60)"; else if ((x * 5 + y * 13) % 17 === 0) col = "rgb(70,142,88)";
                    p(x, y, col);
                }
                if (y === piso.abajo) for (let x = cx - half + 1; x <= cx + half - 1; x += 2) p(x, y + 1, "rgb(24,58,40)");
            }
        }
        for (const [y0, largo] of [ [ 14, 12 ], [ 23, 18 ], [ 33, 24 ], [ 43, 30 ] ]) {
            const x0 = cx - Math.floor(largo / 2);
            for (let k = 0; k < largo; k += 2) {
                const x = x0 + k;
                const y = y0 + Math.round(k * .3);
                if (Math.abs(x - cx) <= mitadArbol(y) - 1) p(x, y, "rgb(236,198,92)");
            }
        }
        BOLITAS_ARBOL.forEach(([x, y], i) => {
            a.fillStyle = COLORES_BOLITAS[i % COLORES_BOLITAS.length];
            a.fillRect(x, y, 2, 2);
            p(x, y, "rgb(255,250,236)");
        });
        lienzoArbol = c;
        return c;
    }
    const LUCES_ARBOL = puntosEnElArbol(30, 31, 1).filter(([x, y]) => !BOLITAS_ARBOL.some(([x2, y2]) => Math.abs(x2 - x) <= 2 && Math.abs(y2 - y) <= 2));
    const COLORES_LUCES = [ "255,82,82", "255,214,90", "90,200,120", "110,170,255", "255,140,210" ];
    function regalos() {
        const caja = (x, y, w, h, col, sombra, cinta) => {
            m.fillStyle = col;
            m.fillRect(x, y, w, h);
            m.fillStyle = sombra;
            m.fillRect(x + w - 2, y, 2, h);
            m.fillStyle = cinta;
            m.fillRect(x + Math.floor(w / 2), y, 1, h);
            m.fillRect(x, y + Math.floor(h / 2), w, 1);
            m.fillRect(x + Math.floor(w / 2) - 2, y - 1, 2, 1);
            m.fillRect(x + Math.floor(w / 2) + 1, y - 1, 2, 1);
            m.fillRect(x + Math.floor(w / 2), y - 1, 1, 1);
        };
        caja(62, 135, 10, 9, "rgb(206,58,62)", "rgb(160,40,46)", "rgb(240,200,90)");
        caja(71, 139, 8, 5, "rgb(60,146,96)", "rgb(40,108,70)", "rgb(232,70,70)");
        caja(33, 137, 9, 7, "rgb(78,118,210)", "rgb(56,88,170)", "rgb(250,250,246)");
        caja(41, 141, 6, 3, "rgb(240,200,90)", "rgb(206,160,60)", "rgb(206,58,62)");
    }
    function navidadMuebles(abiertos = false) {
        m.drawImage(arbolDibujado(), ARBOL.x, ARBOL.y);
        if (!abiertos) regalos();
    }
    function guirnalda(x0, x1, y, cae, ahora, desfase, conBrillo) {
        const mid = (x0 + x1) / 2;
        const half = (x1 - x0) / 2;
        const yDe = x => Math.round(y + cae * (1 - ((x - mid) / half) ** 2));
        for (let x = x0; x <= x1; x++) px(x, yDe(x), "rgb(34,66,44)");
        let k = 0;
        for (let x = x0 + 2; x <= x1 - 2; x += 5, k++) {
            const col = COLORES_LUCES[(k + desfase) % COLORES_LUCES.length];
            const prendida = (Math.floor(ahora / 650) + k) % 3 !== 0;
            if (prendida && conBrillo) resplandor(x, yDe(x) + 1, col, .22, 3);
            px(x, yDe(x) + 1, prendida ? `rgb(${col})` : "rgb(90,84,80)");
        }
    }
    function navidadLuces(ahora, deNoche) {
        if (deNoche) {
            const cx = ARBOL.x + ARBOL.cx;
            const cy = ARBOL.y + 32;
            m.save();
            m.globalCompositeOperation = "screen";
            const gr = m.createRadialGradient(cx, cy, 2, cx, cy, 38);
            gr.addColorStop(0, "rgba(255,206,140,0.2)");
            gr.addColorStop(1, "rgba(255,206,140,0)");
            m.fillStyle = gr;
            m.fillRect(cx - 40, cy - 40, 80, 80);
            m.restore();
        }
        LUCES_ARBOL.forEach(([x, y], i) => {
            const col = COLORES_LUCES[i % COLORES_LUCES.length];
            const prendida = (Math.floor(ahora / 520) + i) % 4 !== 0;
            if (!prendida) return;
            if (deNoche) resplandor(ARBOL.x + x, ARBOL.y + y, col, .26, 4);
            px(ARBOL.x + x, ARBOL.y + y, `rgb(${col})`);
        });
        const sx = ARBOL.x + ARBOL.cx;
        const sy = ARBOL.y + 1;
        const fuerte = Math.floor(ahora / 900) % 3 === 0;
        resplandor(sx, sy + 1, "255,226,120", deNoche ? fuerte ? .5 : .36 : .18, deNoche ? 7 : 4);
        const ORO = "rgb(255,214,80)";
        px(sx, sy - 1, ORO);
        m.fillStyle = ORO;
        m.fillRect(sx - 2, sy, 5, 1);
        m.fillRect(sx - 1, sy + 1, 3, 1);
        px(sx - 1, sy + 2, ORO);
        px(sx + 1, sy + 2, ORO);
        px(sx, sy, fuerte ? "rgb(255,255,240)" : "rgb(255,236,150)");
        guirnalda(VX0 - 4, VX1 + 4, VY0 - 3, 4, ahora, 0, deNoche);
        guirnalda(150, 193, 57, 4, ahora, 2, deNoche);
        guirnalda(193, 236, 57, 4, ahora, 4, deNoche);
    }
    function nevadaNavidena(ahora) {
        const w = vx1 - vx0 + 1;
        const h = vy1 - vy0 + 1;
        m.save();
        m.beginPath();
        m.rect(vx0, vy0, w, h);
        m.clip();
        m.fillStyle = "rgb(244,246,252)";
        for (let i = 0; i < 30; i++) {
            const g = gotas[i];
            const y = vy0 + (g.y + ahora / 1e3 * 9 * g.v) % h;
            const x = vx0 + ((g.x + Math.sin(ahora / 800 + i) * 2) % w + w) % w;
            m.fillRect(Math.round(x), Math.round(y), i % 5 === 0 ? 2 : 1, 1);
        }
        m.restore();
    }
    const fuegos = {
        cohetes: [],
        chispas: [],
        prox: 0,
        ultimo: 0,
        destello: null
    };
    const COLORES_FUEGOS = [ "255,90,90", "255,210,90", "120,220,140", "120,180,255", "255,140,220", "255,255,240" ];
    function fuegosArtificiales(ahora, intenso) {
        const dt = fuegos.ultimo ? Math.min(250, ahora - fuegos.ultimo) / 1e3 : 0;
        fuegos.ultimo = ahora;
        const w = vx1 - vx0 + 1;
        if (ahora > fuegos.prox) {
            fuegos.cohetes.push({
                x: vx0 + 6 + Math.random() * (w - 12),
                y: vy1 - 6,
                v: 30 + Math.random() * 14,
                hasta: vy0 + 6 + Math.random() * 20,
                col: COLORES_FUEGOS[Math.floor(Math.random() * COLORES_FUEGOS.length)],
                estela: []
            });
            fuegos.prox = ahora + (intenso ? 220 + Math.random() * 420 : 900 + Math.random() * 1500);
        }
        m.save();
        m.beginPath();
        m.rect(vx0, vy0, w, vy1 - vy0 + 1);
        m.clip();
        for (const c of fuegos.cohetes) {
            c.estela.unshift([ c.x, c.y ]);
            c.estela.length = Math.min(c.estela.length, 4);
            c.y -= c.v * dt;
            c.x += Math.sin(c.y / 3) * .2;
            c.estela.forEach(([x, y], k) => px(x, y, `rgba(255,220,170,${(.6 - k * .14).toFixed(2)})`));
            px(c.x, c.y, "rgb(255,246,220)");
            if (c.y <= c.hasta) {
                c.listo = true;
                const n = intenso ? 30 : 22 + Math.floor(Math.random() * 7);
                const rapidez = 15 + Math.random() * 8;
                const doble = Math.random() < .35;
                for (let k = 0; k < n; k++) {
                    const ang = k / n * Math.PI * 2 + Math.random() * .2;
                    const vel = rapidez * (.75 + Math.random() * .3);
                    fuegos.chispas.push({
                        x: c.x,
                        y: c.y,
                        px: c.x,
                        py: c.y,
                        vx: Math.cos(ang) * vel,
                        vy: Math.sin(ang) * vel,
                        t: 0,
                        vida: 1.3 + Math.random() * .7,
                        col: c.col
                    });
                    if (doble && k % 2 === 0) fuegos.chispas.push({
                        x: c.x,
                        y: c.y,
                        px: c.x,
                        py: c.y,
                        vx: Math.cos(ang) * vel * .5,
                        vy: Math.sin(ang) * vel * .5,
                        t: 0,
                        vida: 1,
                        col: "255,255,240"
                    });
                }
                fuegos.destello = {
                    col: c.col,
                    t: ahora,
                    x: c.x,
                    y: c.y
                };
            }
        }
        fuegos.cohetes = fuegos.cohetes.filter(c => !c.listo);
        const d = fuegos.destello;
        if (d && ahora - d.t < 160) {
            resplandor(d.x, d.y, d.col, .5, 6);
            m.fillStyle = "rgb(255,255,245)";
            m.fillRect(Math.round(d.x) - 1, Math.round(d.y) - 1, 3, 3);
        }
        for (const s of fuegos.chispas) {
            s.px = s.x;
            s.py = s.y;
            s.t += dt;
            s.vx *= 1 - .8 * dt;
            s.vy = s.vy * (1 - .8 * dt) + 8 * dt;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            const k = s.t / s.vida;
            if (k >= 1) continue;
            if (k > .7 && Math.random() < .4) continue;
            const a = k < .2 ? 1 : 1 - (k - .2) / .8;
            if (k < .35) resplandor(s.x, s.y, s.col, .16, 2);
            if (k < .5) linea(s.px, s.py, s.x, s.y, `rgba(${s.col},${(a * .55).toFixed(2)})`);
            px(s.x, s.y, k < .12 ? "rgb(255,255,245)" : `rgba(${s.col},${a.toFixed(2)})`);
        }
        fuegos.chispas = fuegos.chispas.filter(s => s.t < s.vida);
        m.restore();
    }
    function destelloDeFuegos(ahora) {
        const d = fuegos.destello;
        if (!d) return;
        const k = (ahora - d.t) / 500;
        if (k >= 1) return;
        const cx = (VX0 + VX1) / 2;
        const cy = (VY0 + VY1) / 2;
        m.save();
        m.globalCompositeOperation = "screen";
        const gr = m.createRadialGradient(cx, cy, 4, cx, cy, 110);
        gr.addColorStop(0, `rgba(${d.col},${(.2 * (1 - k)).toFixed(3)})`);
        gr.addColorStop(1, `rgba(${d.col},0)`);
        m.fillStyle = gr;
        m.fillRect(0, 0, MW, MH);
        m.restore();
    }
    const PAPELITOS = Array.from({
        length: 46
    }, (_, i) => ({
        x: SX0 + azar(i, 9) * (SX1 - SX0),
        v: 14 + azar(i, 10) * 16,
        f: azar(i, 11) * 100,
        col: COLORES_FUEGOS[i % (COLORES_FUEGOS.length - 1)]
    }));
    function papelitos(ahora) {
        const alto = MH + 10;
        for (const p of PAPELITOS) {
            const y = (p.f * 37 + ahora / 1e3 * p.v) % alto - 6;
            const x = p.x + Math.sin(ahora / 420 + p.f) * 3;
            const gira = Math.floor(ahora / 180 + p.f) % 3;
            m.fillStyle = `rgb(${p.col})`;
            m.fillRect(Math.round(x), Math.round(y), gira === 1 ? 1 : 2, gira === 1 ? 2 : 1);
        }
    }
    function pixel(x, y, c) {
        m.fillStyle = c;
        m.fillRect(Math.round(x), Math.round(y), 1, 1);
    }
    function linea(x0, y0, x1, y1, c) {
        x0 = Math.round(x0);
        y0 = Math.round(y0);
        x1 = Math.round(x1);
        y1 = Math.round(y1);
        const dx = Math.abs(x1 - x0);
        const dy = -Math.abs(y1 - y0);
        const sx = x0 < x1 ? 1 : -1;
        const sy = y0 < y1 ? 1 : -1;
        let err = dx + dy;
        for (;;) {
            pixel(x0, y0, c);
            if (x0 === x1 && y0 === y1) break;
            const e2 = 2 * err;
            if (e2 >= dy) {
                err += dy;
                x0 += sx;
            }
            if (e2 <= dx) {
                err += dx;
                y0 += sy;
            }
        }
    }
    function aviso(id, ahora) {
        const caja = cajas[id];
        if (!caja) return;
        const yMin = Math.ceil((M.t - T.oy) / T.s) + 2;
        const xMin = Math.ceil((M.l - T.ox) / T.s) + 6;
        const xMax = Math.floor((vw - M.r - T.ox) / T.s) - 6;
        let cx = Math.round((caja[0] + caja[2]) / 2);
        let y = caja[1] - 9 + Math.floor(ahora / 400) % 2;
        let lado = "abajo";
        if (y < yMin) {
            cx = caja[2] + 7;
            y = Math.max(yMin, Math.round((caja[1] + caja[3]) / 2) - 4 + Math.floor(ahora / 400) % 2);
            lado = "izquierda";
            if (id === "calendario") {
                cx = caja[0] - 6;
                lado = "derecha";
            }
        }
        if (xMin <= xMax) cx = Math.max(xMin, Math.min(xMax, cx));
        m.fillStyle = TINTA;
        m.fillRect(cx - 4, y - 1, 9, 9);
        m.fillStyle = "rgb(252,248,238)";
        m.fillRect(cx - 3, y, 7, 7);
        m.fillStyle = TINTA;
        if (lado === "abajo") m.fillRect(cx - 1, y + 8, 2, 1); else if (lado === "derecha") m.fillRect(cx + 5, y + 3, 1, 2); else m.fillRect(cx - 5, y + 3, 1, 2);
        m.fillStyle = "rgb(214,70,80)";
        m.fillRect(cx, y + 1, 1, 3);
        m.fillRect(cx, y + 5, 1, 1);
    }
    const compC = document.createElement("canvas");
    compC.width = compC.height = 96;
    const compX = compC.getContext("2d");
    const compTin = document.createElement("canvas");
    compTin.width = compTin.height = 96;
    const compTinX = compTin.getContext("2d");
    const comp = {
        pose: "sentado",
        t0: 0,
        parpadeo: performance.now() + 3e3,
        corazon: 0,
        proxCorazon: performance.now() + 12e3
    };
    // La luz se mide a una altura fija sobre el piso: el mapa es tramado y, si la muestra sube y baja con la
    // respiración o un salto, el color de toda la figura parpadea.
    const ALTURA_LUZ = 23;
    function dibujarCompanero(e, ahora, luzActor) {
        const c = e.companero;
        const b = botones.companero;
        if (b) b.el.hidden = !c;
        if (!c) return;
        const dormido = !!e.dormido;
        const x = COMP_X;
        const volteado = false;
        const pose = dormido ? "dormido" : comp.pose;
        let ojo = "ojo_base_energia_alta.png";
        let boca = "boca_base_feliz.png";
        if (dormido) {
            ojo = "ojo_dormida.png";
            boca = "boca_dormida.png";
        } else if (ahora > comp.parpadeo) {
            ojo = "ojo_base_energia_baja.png";
            if (ahora > comp.parpadeo + 140) comp.parpadeo = ahora + 2600 + Math.random() * 3600;
        }
        const capas = Personaje.capas(ojo, boca, pose, c.quien);
        compX.clearRect(0, 0, 96, 96);
        for (const capa of capas) {
            const i = img(capa.src);
            if (listo(i)) compX.drawImage(i, 0, 0);
        }
        const rimC = BORDE_LUZ[luzDe(e)];
        if (rimC) luzDeBorde(compC, compX, compTinX, rimC, volteado ? -rimC.lado : rimC.lado, rimC.a * (e.clima && e.clima !== "despejado" ? .5 : 1));
        const fig = Personaje.figura(pose === "parado" ? "parado" : "sentado", c.quien);
        const respira = pose === "sentado" && Math.floor(ahora / 760) % 3 === 1 ? -1 : 0;
        tenirPersonaje(compX, compTinX, luzActor(x, PIE - ALTURA_LUZ));
        sombraApoyo(compC, x, fig.pies, volteado);
        m.save();
        m.translate(x, 0);
        m.scale(volteado ? -1 : 1, 1);
        m.drawImage(compC, -48, PIE - fig.pies + respira);
        m.restore();
        if (b) {
            const derecha = x < cajas.tele[0] ? Math.min(x + 22, cajas.tele[0] - 1) : x + 22;
            b.caja = [ x - 22, PIE - (fig.pies - Math.max(fig.arriba, 6)), derecha, PIE ];
            const [x0, y0, x1, y1] = b.caja;
            b.el.style.left = `${T.ox + x0 * T.s}px`;
            b.el.style.top = `${T.oy + y0 * T.s}px`;
            b.el.style.width = `${(x1 - x0 + 1) * T.s}px`;
            b.el.style.height = `${(y1 - y0 + 1) * T.s}px`;
        }
        const texto = e.globoCompanero || "";
        if (globoComp.textContent !== texto) {
            globoComp.textContent = texto;
            globoComp.classList.toggle("oculto", !texto);
        }
        const encima = e.globo ? 30 : 0;
        if (texto) ponerGlobo(globoComp, x, T.oy + (PIE - (fig.pies - Math.max(fig.arriba, 8))) * T.s - encima);
        if (texto && !globo.classList.contains("oculto")) separarGlobos();
        if (!dormido && !e.dormido && comp.pose === "sentado" && ahora > comp.proxCorazon) {
            comp.corazon = ahora;
            comp.proxCorazon = ahora + 25e3 + Math.random() * 25e3;
        }
        if (comp.corazon && ahora - comp.corazon < 2200) {
            const t = (ahora - comp.corazon) / 2200;
            const hx = Math.round((bcx + COMP_X) / 2) - 3;
            const hy = Math.round(PIE - 58 - t * 12);
            CORAZON_NUBE.forEach((fila, j) => {
                for (let i = 0; i < fila.length; i++) {
                    if (fila[i] === "0") continue;
                    m.fillStyle = fila[i] === "2" ? `rgba(255,214,224,${1 - t})` : `rgba(232,64,96,${1 - t})`;
                    m.fillRect(hx + i, hy + j, 1, 1);
                }
            });
        }
    }
    const LUGARES_MASCOTA = CUARTOS[cuarto].mascotas || [ 158, 306, 52 ];
    const PIE_MASCOTA = 147;
    const mas = vidaInicial(null, LUGARES_MASCOTA[0]);
    let entorno, claveEntorno;
    // Una sombra plana, del mismo tono en toda la elipse, para las mascotas y sus juguetes.
    function sombraPiso(cx, cy, rx, ry) {
        m.save();
        m.globalCompositeOperation = "multiply";
        m.fillStyle = "rgb(158,152,176)";
        for (let y = -Math.floor(ry); y <= ry; y++) {
            const w = Math.round(rx * Math.sqrt(1 - (y / (ry + .6)) ** 2));
            m.fillRect(Math.round(cx) - w, cy + y, 2 * w + 1, 1);
        }
        m.restore();
    }
    // La sombra de los personajes sale de su propia figura: solo asoma justo debajo de lo que apoyan (manos, pies, cola),
    // pegada al contorno. Una elipse aparte los hacía ver flotando sobre el cojín.
    const APOYO = 122;
    const pisC = document.createElement("canvas");
    pisC.width = pisC.height = 96;
    const pisX = pisC.getContext("2d");
    function sombraApoyo(figura, x, pies, volteado = false) {
        pisX.globalCompositeOperation = "source-over";
        pisX.clearRect(0, 0, 96, 96);
        for (const [dx, dy] of [ [ -1, 1 ], [ 1, 1 ], [ 0, 2 ] ]) pisX.drawImage(figura, dx, dy);
        pisX.globalCompositeOperation = "source-in";
        pisX.fillStyle = "rgb(158,152,176)";
        pisX.fillRect(0, 0, 96, 96);
        const arriba = APOYO - PIE + pies;
        m.save();
        m.globalCompositeOperation = "multiply";
        m.translate(Math.round(x), PIE - pies);
        m.scale(volteado ? -1 : 1, 1);
        m.drawImage(pisC, 0, arriba, 96, 96 - arriba, -48, arriba, 96, 96 - arriba);
        m.restore();
    }
    // El alien se asoma en la pantalla un momento.
    function senalEnTele(x0, y0, x1, y1) {
        if (mas.senal > 0) dibujarSenal(m, x0, y0, x1, y1, mas.senal);
    }
    // Borde de arriba de la tele de cada cuarto: la primera fila donde ya hay mueble y no solo antena.
    const perchas = new Map;
    function perchaDeTele(e, visibles) {
        const rel = rutaCuarto("tele.png"), i = img(rel);
        if (!listo(i) || e.fiestas?.navidad) return null;
        if (!perchas.has(rel)) {
            const w = i.naturalWidth, h = i.naturalHeight, c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            const cx = c.getContext("2d");
            cx.drawImage(i, 0, 0);
            const d = cx.getImageData(0, 0, w, h).data;
            let sitio = null;
            for (let y = 0; y < h && !sitio; y++) {
                const xs = [];
                for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 200) xs.push(x);
                if (xs.length >= 26) sitio = [ (xs[0] + xs.at(-1)) / 2, y ];
            }
            perchas.set(rel, sitio);
        }
        const sitio = perchas.get(rel);
        if (!sitio) return null;
        const x = Math.round(cajas.tele[0] + sitio[0]), y = cajas.tele[1] + sitio[1];
        const ocupada = visibles.some(id => {
            const d = decoPos(id), a = d && img(srcDeco(id, e));
            return d && listo(a) && d[0] < x + 12 && d[0] + a.naturalWidth > x - 12 && d[1] < y && d[1] + a.naturalHeight > y - 20;
        });
        return ocupada ? null : { x, h: PIE_MASCOTA - y };
    }
    // El lugar más tibio del piso: el sol de la ventana o, sin sol, el fuego o el farol del cuarto.
    function calorDelPiso(e, visibles) {
        const clave = luzDe(e), sol = clave === "dia" || clave === "amanecer" || clave === "atardecer";
        if (sol && (!e.clima || e.clima === "despejado")) return (VX0 + VX1) / 2 + (PIE_MASCOTA - VY1) * inclinacionHaz;
        const fuego = CUARTOS[cuarto].fuego, deco = visibles.find(id => id === "estufa" || id === "fogata");
        if (fuego) return (fuego[0] + fuego[1]) / 2;
        if (deco && decoPos(deco)) return decoPos(deco)[0] + 12;
        const fijo = (LUCES_FIJAS[cuarto] || []).find(l => l.tipo === "fuego");
        return fijo ? fijo.focos[0][0] : lucesDelCuarto().farol?.[0] ?? 246;
    }
    function entornoMascota(e, visibles) {
        const fc=e.fiestaCo || {};
        const clave = [cuarto, mas.id, e.companero?.quien, e.companero?.valija, e.peluche,
            fc.anioViejo, fc.pesebre, fc.maleta, e.fiestas?.navidad, luzDe(e), e.clima, ...visibles].join("|");
        if (!entorno || claveEntorno !== clave) {
            const objetos = ["mesita", "tele", "heladera", "balde", "radio"].map(id => {
                const [l, ,r, y] = cajas[id];
                return {id,l,r,y:y-4,fijo:true};
            });
            let listoTodo = mas.id !== "buho" || listo(img(rutaCuarto("tele.png")));
            for (const id of visibles) {
                const d = decoPos(id);
                if (!d) continue;
                const i = img(srcDeco(id,e));
                if (!listo(i)) { if (!i.complete) listoTodo = false; continue; }
                const y = d[1]+i.naturalHeight;
                const margen = ANIM_DECO[id] ? 2 : 0;
                if (y >= 80) objetos.push({id,l:d[0]-margen,r:d[0]+i.naturalWidth+margen,y:y-6,deco:true,suelo:y+margen>121});
            }
            const bloquear=([l,,r])=>objetos.push({l,r,suelo:true});
            for (const [id,caja] of Object.entries(fiesta.cajas(e))) {
                if (id!=="santa") bloquear(caja);
            }
            if(e.fiestas?.navidad) {
                bloquear(REGALOS);
                bloquear([ARBOL.x,0,ARBOL.x+ARBOL.ancho]);
            }
            if(hayValija(e)) bloquear([VALIJA_X,0,VALIJA_X+16]);
            const asientos=e.companero ? [bcx,COMP_X] : [bcx];
            entorno = {objetos, mesa:cajas.mesita, amigo:actor, personas:asientos, como:HALLAZGOS[cuarto]?.como,
                calor:calorDelPiso(e, visibles), percha:mas.id === "buho" ? perchaDeTele(e, visibles) : null,
                ...pasillo(MASCOTAS[mas.id].w,objetos,cajas.mesita,asientos,LUGARES_MASCOTA)};
            claveEntorno = listoTodo ? clave : null;
        }
        return entorno;
    }
    let ultimoCuadro = null;
    const masC = document.createElement("canvas");
    masC.width = 22;
    masC.height = 21;
    const masX = masC.getContext("2d");
    function moverMascota(e, ahora, dt, visibles) {
        const id = MASCOTAS[e.mascota] ? e.mascota : null;
        if (mas.id !== id) {
            Object.assign(mas, vidaInicial(id, LUGARES_MASCOTA[0]));
            ultimoCuadro = null;
            entorno = null;
            if (id) tira(id, e.mascotaPiel), tiraGesto(id, e.mascotaPiel);
        }
        if (!id) return;
        const previo = entorno, mundo = entornoMascota(e, visibles);
        if (previo !== mundo && (!previo || previo.min!==mundo.min || previo.max!==mundo.max ||
            previo.entrada!==mundo.entrada || mas.accion?.objeto)) {
            mas.accion=null;
            mas.fondo=0;
            mas.espera=500;
            if (!previo || mas.x<mundo.min || mas.x>mundo.max) mas.x=mundo.libres[0];
        }
        const tocada = mas.corazon && ahora - mas.corazon < (e.mascotaCuidar ? 5200 : 2400);
        avanzar(mas, dt, () => mundo, e.quieto || sinUI || movimientoReducido?.matches, e.dormido, tocada);
        if (mas.golpe && !(ahora - golpes[mas.golpe] < 300)) golpes[mas.golpe] = ahora;
    }
    function cuadroMascota(id, ahora) {
        if (mas.cuadro != null) return mas.cuadro;
        if (mas.pose === "pie") return 7;
        if (mas.pose === "dormida") return cuadroDe(id, "duerme", ahora);
        if (mas.pose === "camina") return cuadroDe(id, "camina", ahora);
        if (mas.corazon && ahora - mas.corazon < 2e3) return cuadroDe(id, "contento");
        if (!mas.parpadeo) mas.parpadeo = ahora + 3e3;
        if (ahora > mas.parpadeo + 150) mas.parpadeo = ahora + 2500 + Math.random() * 3500;
        if (id === "serpiente" && ahora % 3600 < 360) return 3;
        if (ahora > mas.parpadeo) return cuadroDe(id, "parpadeo");
        const otro = {
            serpiente: Math.floor(ahora / 1700) % 2 === 1,
            perro: Math.floor(ahora / 240) % 2 === 1,
            panda: Math.floor(ahora / 900) % 4 === 0,
            dragon: Math.floor(ahora / 800) % 3 === 0
        }[id];
        return otro === undefined ? Math.floor(ahora / 650) % 4 === 0 ? 1 : 0 : otro ? 1 : 0;
    }
    const cosaC = document.createElement("canvas"), cosaTinC = document.createElement("canvas"), masTinC = document.createElement("canvas");
    cosaC.width = cosaC.height = cosaTinC.width = cosaTinC.height = 16;
    masTinC.width = masC.width;
    masTinC.height = masC.height;
    const cosaX = cosaC.getContext("2d"), cosaTinX = cosaTinC.getContext("2d"), masTinX = masTinC.getContext("2d");
    function accesorioMascota(id, x, y, luz) {
        const i = img("mascotas/cositas.png");
        if (!listo(i)) return;
        cosaX.clearRect(0, 0, 16, 16);
        cosaX.drawImage(i, COSITAS.indexOf(id) * 16, 0, 16, 16, 0, 0, 16, 16);
        tenirPersonaje(cosaX, cosaTinX, luz);
        m.drawImage(cosaC, Math.round(x) - 8, Math.round(y) - 8);
    }
    function jugarMascota(x, ahora, luz) {
        const j = mas.juguete, o1 = mas.hallazgo;
        if (j) accesorioMascota(j.id,j.x,PIE_MASCOTA-j.h,luz);
        for (const c of mas.sueltos || []) accesorioMascota(c.id,c.x,PIE_MASCOTA-c.h,luz);
        if (o1) {
            if (Math.abs(o1.x - x) > 12) sombraPiso(o1.x, PIE_MASCOTA, Math.max(1, 3 - Math.floor(o1.h / 20)), 0);
            dibujarHallazgo(m, cuarto, o1, PIE_MASCOTA, luz);
        }
        for (const f of mas.efectos || []) dibujarEfecto(m, f, PIE_MASCOTA);
        if (!mas.brillo) return;
        const o = mas.accion.objeto;
        const t = (mas.tiempo-mas.accion.viaje)/mas.accion.duracion;
        const dx = mas.dir * 13;
        const y = Math.round(PIE_MASCOTA-24-8*(t-.27));
        if (o.id === "heladera") {
            accesorioMascota(MASCOTAS[mas.id].comidas[0],x+dx,y,luz);
        } else if (o.id === "radio") {
            const a = x+dx;
            m.fillStyle = "#f6cd88";
            m.fillRect(a,y-5,1,6);m.fillRect(a,y-5,3,2);m.fillRect(a-2,y,3,2);
        } else if (o.id === "balde") {
            for (let i=0;i<3;i++) {
                const u = (t*2+i/3)%1;
                m.fillStyle = "#9bdcef";
                m.fillRect(Math.round(x+dx+i*3), Math.round(141-9*Math.sin(u*Math.PI)),2,2);
            }
        } else {
            const a = mas.brillo.x, b = mas.brillo.y;
            const r = Math.floor(ahora/150)%2+1;
            m.fillStyle = o.id === "tele" ? "#aae6ff" : "#fff0a5";
            m.fillRect(a-r,b,2*r+1,1);m.fillRect(a,b-r,1,2*r+1);
        }
    }
    function dibujarMascota(e, ahora, luzActor) {
        const b = botones.mascota;
        if (b) b.el.hidden = !mas.id;
        if (!mas.id) {
            b.chip.hidden = true;
            return;
        }
        const normal = cuadroPiel(mas.id, e.mascotaPiel, cuadroMascota(mas.id, ahora)) || ultimoCuadro;
        if (!normal) return;
        ultimoCuadro = normal;
        // g lleva las partículas del gesto especial; una rutina puede usar los mismos cuadros sin ellas.
        const g = mas.gesto, q = g || mas.propio, propio = q && q.n != null && cuadroGesto(mas.id, e.mascotaPiel, q.n), sp = propio || normal;
        const x = Math.round(mas.x);
        const rs = normal.width > 24 ? 12 : 8;
        const piso = PIE_MASCOTA - Math.round(mas.fondo * (PIE_MASCOTA - cajas.mesita[3]+3));
        const vuelo = Math.max(Math.round(mas.altura), mas.id === "alien" && !mas.fondo && !g && !movimientoReducido?.matches ? Math.round(alturaAlien(ahora, mas.pose === "dormida")) : -99);
        // Mientras más alto, más chica la sombra.
        if (!mas.fondo && !mas.posado) sombraPiso(x, PIE_MASCOTA, Math.max(4, rs - Math.floor(Math.max(0, vuelo) / 5)), 1);
        const sw = sp.width;
        const sh = sp.height;
        if (masC.width !== sw || masC.height !== sh) {
            masC.width = masTinC.width = sw;
            masC.height = masTinC.height = sh;
        }
        masX.globalCompositeOperation = "source-over";
        masX.clearRect(0, 0, sw, sh);
        masX.drawImage(sp, 0, 0);
        // La misma luz del cuarto que reciben Baozi y Mantou, en el lugar donde está la mascota.
        const luz = luzActor(x, piso - Math.max(0, vuelo) - 9);
        tenirPersonaje(masX, masTinX, luz);
        if (mas.id === "alien" && vuelo > 0 && !mas.fondo) haloAlien(m, x, PIE_MASCOTA, 1, vuelo, ahora);
        const y0 = piso - vuelo - (sh - 1) + offsetGolpe("mascota", ahora);
        const efectos = capa => g && efectosGesto(mas.id, m, { x, piso: PIE_MASCOTA + 1, k: 1, t: g.t, alt: vuelo, lado: g.lado, dir: mas.dir, capa });
        efectos(0);
        // Cut out only opaque pixels of this room's table, retaining the room lighting.
        if (mas.fondo) {
            // Detrás de la mesa puede agacharse: lo que queda bajo el piso no se pinta.
            if (vuelo < 0) masX.clearRect(0, sh + vuelo, sw, -vuelo);
            const mesa = img(rutaCuarto("mesita.png"));
            if (listo(mesa)) {
                masX.save();
                masX.globalCompositeOperation = "destination-out";
                masX.translate(Math.floor(sw/2),0);
                masX.scale(mas.dir,1);
                masX.drawImage(mesa,cajas.mesita[0]-x,cajas.mesita[1]+offsetGolpe("mesita",ahora)-y0);
                masX.restore();
            }
        }
        m.save();
        m.translate(x, 0);
        m.scale(mas.dir < 0 ? -1 : 1, 1);
        if (propio && q.rot) {
            const [ox, oy] = GESTOS[mas.id].eje;
            m.translate(ox, piso + 1 - vuelo - oy);
            m.rotate(q.rot * Math.PI / 2);
            m.translate(-ox, vuelo + oy - piso - 1);
        }
        m.drawImage(masC, -Math.floor(sw / 2), y0);
        m.restore();
        efectos(1);
        jugarMascota(x, ahora, luz);
        if (b) {
            const mitad = Math.max(12, Math.ceil(normal.width / 2) + 1);
            b.caja = [ x - mitad, y0 + sh - normal.height, x + mitad, piso - vuelo + 2 ];
            // Leave the controls usable even during a high jump.
            for (const id of ["mesita", "tele", "balde", "heladera"]) {
                const [l, top, r, bottom] = cajas[id];
                if (x+mitad >= l && x-mitad <= r && b.caja[3] >= top && y0 <= bottom)
                    b.caja[1] = Math.max(b.caja[1], bottom+1);
            }
            b.el.style.pointerEvents = mas.fondo || b.caja[1] > b.caja[3]-4 ? "none" : "";
            b.caja[1] = Math.min(b.caja[1], b.caja[3]);
            const [x0, yA, x1, yB] = b.caja;
            b.el.style.left = `${T.ox + x0 * T.s}px`;
            b.el.style.top = `${T.oy + yA * T.s}px`;
            b.el.style.width = `${(x1 - x0 + 1) * T.s}px`;
            b.el.style.height = `${(yB - yA + 1) * T.s}px`;
        }
        if (e.mascotaBrilla && !e.dormido) for (let k = 0; k < 3; k++) {
            const t = (ahora / 900 + k * .37) % 1, h = Math.floor(ahora / 900 + k * .37) * 7 + k * 5;
            if (t < .5) {
                m.fillStyle = "rgba(255,246,196,.95)";
                m.fillRect(x - 11 + h % 23, PIE_MASCOTA - vuelo - 4 - h * 3 % 17, 1, 1);
            }
        }
        const chip = botones.mascota.chip;
        if (chip) {
            const ve = mas.corazon && ahora - mas.corazon < 5200 && !e.dormido && !!e.mascotaCuidar;
            if (chip.hidden === !!ve) chip.hidden = !ve;
            if (ve) {
                chip.style.left = `${Math.max(70, Math.min(vw - 70, T.ox + x * T.s))}px`;
                chip.style.top = `${T.oy + (PIE_MASCOTA - vuelo - normal.height - 9) * T.s}px`;
            }
        }
        if (mas.corazon && ahora - mas.corazon < 1600) {
            const t = (ahora - mas.corazon) / 1600;
            const hx = x - 3;
            const hy = Math.round(PIE_MASCOTA - vuelo - 30 - t * 10) - (e.mascotaCuidar ? 9 : 0);
            CORAZON_NUBE.forEach((fila, j) => {
                for (let i = 0; i < fila.length; i++) {
                    if (fila[i] === "0") continue;
                    m.fillStyle = fila[i] === "2" ? `rgba(255,214,224,${1 - t})` : `rgba(232,64,96,${1 - t})`;
                    m.fillRect(hx + i, hy + j, 1, 1);
                }
            });
        }
    }
    const fuegoC = document.createElement("canvas");
    fuegoC.width = MW;
    fuegoC.height = MH;
    const f = fuegoC.getContext("2d");
    function llamas(fuegoXs, ahora, dormido) {
        f.clearRect(0, 0, MW, MH);
        dibujarLlamas(fuegoXs, ahora, dormido);
        // Los personajes se dibujan después y tapan lo suyo: aquí no se recorta nada.
        m.drawImage(fuegoC, 0, 0);
    }
    function dibujarLlamas([x0, x1], ahora, dormido) {
        const base = PIEZA.piso - 11;
        const n = Math.floor((x1 - x0 - 8) / 5);
        for (let i = 0; i <= n; i++) {
            const cx = x0 + 6 + i * 5;
            const centro = 1 - Math.abs(i - n / 2) / (n / 2 + 1);
            const t = ahora / 140 + i * 2.3;
            let alto = Math.round((dormido ? 3 : 7 + 9 * centro) * (.75 + .25 * Math.sin(t) + .12 * Math.sin(t * 2.7)));
            if (alto < 2) alto = 2;
            for (let k = 0; k < alto; k++) {
                const ancho = Math.max(0, Math.round(2.4 * (1 - k / alto)));
                const dx = Math.round(Math.sin(t * 1.3 + k * .5) * (k / alto) * 1.5);
                for (let xx = cx - ancho; xx <= cx + ancho; xx++) {
                    const borde = Math.abs(xx - cx) >= ancho;
                    f.fillStyle = dormido ? "rgb(200,70,40)" : k < 2 || !borde ? k > alto * .6 ? "rgb(255,170,70)" : "rgb(255,226,140)" : "rgb(236,104,48)";
                    f.fillRect(xx + dx, base - k, 1, 1);
                }
            }
        }
        if (!dormido) {
            for (let i = 0; i < 3; i++) {
                const t = (ahora / 1100 + i * .37) % 1;
                const x = x0 + 12 + (i * 17 + Math.floor(ahora / 1100) * 7) % (x1 - x0 - 20);
                f.fillStyle = `rgba(255,200,110,${(1 - t).toFixed(2)})`;
                f.fillRect(Math.round(x + Math.sin(t * 9) * 2), Math.round(base - 18 - t * 20), 1, 1);
            }
        }
    }
    const CORAZON_NUBE = [ "0110110", "1211111", "1111111", "0111110", "0011100", "0001000" ];
    function nubeDeseo(x, y, ahora) {
        y += Math.floor(ahora / 520) % 2;
        x = Math.max(2, Math.min(MW - 24, x));
        y = Math.max(2, y);
        m.fillStyle = TINTA;
        m.fillRect(x + 1, y, 18, 13);
        m.fillRect(x, y + 1, 20, 11);
        m.fillStyle = "rgb(252,248,238)";
        m.fillRect(x + 1, y + 1, 18, 11);
        m.fillStyle = TINTA;
        m.fillRect(x - 2, y + 13, 3, 3);
        m.fillRect(x - 5, y + 17, 2, 2);
        m.fillStyle = "rgb(252,248,238)";
        m.fillRect(x - 1, y + 14, 1, 1);
        CORAZON_NUBE.forEach((fila, j) => {
            for (let i = 0; i < fila.length; i++) {
                if (fila[i] === "0") continue;
                m.fillStyle = fila[i] === "2" ? "rgb(255,214,224)" : "rgb(232,64,96)";
                m.fillRect(x + 6 + i, y + 3 + j, 1, 1);
            }
        });
    }
    const rayo = {
        prox: 0,
        hasta: 0
    };
    const gotas = Array.from({
        length: 48
    }, (_, i) => ({
        x: i * 37 % (vx1 - vx0 + 1),
        y: i * 53 % (vy1 - vy0 + 1),
        v: .9 + i * 7 % 5 * .12
    }));
    const vidrio = Array.from({
        length: 9
    }, (_, i) => ({
        x: vx0 + 4 + i * 23 % (vx1 - vx0 - 8),
        y: vy0 + 20 + i * 17 % (vy1 - vy0 - 24)
    }));
    function climaVentana(clima, ahora) {
        const w = vx1 - vx0 + 1;
        const h = vy1 - vy0 + 1;
        m.save();
        m.beginPath();
        m.rect(vx0, vy0, w, h);
        m.clip();
        const velo = {
            nublado: "rgba(150,156,170,0.38)",
            niebla: "rgba(200,204,212,0.55)",
            llovizna: "rgba(110,120,140,0.42)",
            lluvia: "rgba(80,90,112,0.5)",
            tormenta: "rgba(50,56,78,0.6)",
            nieve: "rgba(200,206,220,0.4)",
            ventisca: "rgba(88,96,120,0.55)"
        }[clima];
        const conRayos = clima === "tormenta" || clima === "ventisca";
        if (velo) {
            m.fillStyle = velo;
            m.fillRect(vx0, vy0, w, h);
        }
        if (clima !== "niebla") {
            m.fillStyle = conRayos ? "rgba(40,44,60,0.7)" : "rgba(170,176,190,0.6)";
            for (let k = 0; k < 3; k++) {
                const cx = vx0 + (ahora / 900 + k * 29) % (w + 30) - 15;
                const cy = vy0 + 4 + k * 7;
                m.fillRect(Math.round(cx), cy, 16, 3);
                m.fillRect(Math.round(cx) + 3, cy - 2, 9, 2);
            }
        }
        if (clima === "niebla") {
            m.fillStyle = "rgba(225,228,234,0.5)";
            for (let y = vy0 + h - 30; y < vy0 + h; y += 2) {
                const off = Math.round(Math.sin(ahora / 1500 + y) * 3);
                m.fillRect(vx0 + off, y, w, 1);
            }
        }
        const cuantas = {
            llovizna: 14,
            lluvia: 30,
            tormenta: 48
        }[clima] || 0;
        if (cuantas) {
            m.fillStyle = "rgba(190,206,236,0.8)";
            for (let i = 0; i < cuantas; i++) {
                const g = gotas[i];
                const y = vy0 + (g.y + ahora / 1e3 * 90 * g.v) % (h + 6) - 4;
                const x = vx0 + ((g.x - (y - vy0) * .25) % w + w) % w;
                m.fillRect(Math.round(x), Math.round(y), 1, clima === "llovizna" ? 2 : 3);
            }
        }
        if (clima === "nieve" || clima === "ventisca") {
            const fuerte = clima === "ventisca";
            m.fillStyle = "rgb(244,246,252)";
            for (let i = 0; i < (fuerte ? 48 : 26); i++) {
                const g = gotas[i];
                const y = vy0 + (g.y + ahora / 1e3 * (fuerte ? 26 : 10) * g.v) % h;
                const x = vx0 + ((g.x + (fuerte ? -(y - vy0) * .6 : 0) + Math.sin(ahora / 700 + i) * 2) % w + w) % w;
                m.fillRect(Math.round(x), Math.round(y), fuerte && i % 3 === 0 ? 2 : 1, 1);
            }
        }
        if (cuantas >= 30) {
            m.fillStyle = "rgba(210,224,248,0.85)";
            for (const v of vidrio) {
                m.fillRect(v.x, v.y, 1, 2);
                m.fillRect(v.x, v.y + 3 + Math.floor(ahora / 700 + v.x) % 3, 1, 1);
            }
        }
        if (conRayos && ahora < rayo.hasta) {
            m.fillStyle = "rgba(240,244,255,0.9)";
            m.fillRect(vx0, vy0, w, h);
            m.fillStyle = "rgb(255,255,255)";
            let x = vx0 + 20 + Math.floor(rayo.prox) % 30;
            for (let y = vy0; y < vy0 + 34; y += 3) {
                x += (y % 2 ? 1 : -1) * 2;
                m.fillRect(x, y, 1, 3);
            }
        }
        m.restore();
    }
    function cortinasVivas(ahora) {
        const c = img(rutaCuarto("cortinas.png"));
        if (!listo(c)) return;
        let desde = 0;
        let corrida = 0;
        const corrimiento = y => y < 60 ? 0 : Math.round(Math.sin(ahora / 2300 + y / 17) * Math.min(1, (y - 60) / 45));
        for (let y = 0; y <= MH; y++) {
            const d = y < MH ? corrimiento(y) : null;
            if (y === MH || d !== corrida) {
                if (y > desde) m.drawImage(c, 0, desde, MW, y - desde, corrida, desde, MW, y - desde);
                desde = y;
                corrida = d;
            }
        }
    }
    const PUNTAS_RAMA = [ [ 101, 57 ], [ 113, 59 ], [ 108, 64 ], [ 97, 67 ], [ 100, 59 ] ];
    function petalosDelFlorero(ahora) {
        if (ahora > proximoPetalo && petalos.length < 2) {
            const [x, y] = PUNTAS_RAMA[Math.floor(Math.random() * PUNTAS_RAMA.length)];
            petalos.push({
                x: x,
                y: y,
                t0: ahora,
                f: Math.random() * 6.28
            });
            proximoPetalo = ahora + 6e3 + Math.random() * 9e3;
        }
        for (let i = petalos.length - 1; i >= 0; i--) {
            const p = petalos[i];
            const t = (ahora - p.t0) / 1e3;
            const cae = Math.min(1, t / 4.2);
            const y = p.y + (86 - p.y) * cae;
            const x = p.x + Math.sin(t * 2.2 + p.f) * 2 * (1 - cae * .6) + cae * 3;
            if (t > 7) {
                petalos.splice(i, 1);
                continue;
            }
            const alfa = t > 5.5 ? 1 - (t - 5.5) / 1.5 : 1;
            m.fillStyle = `rgba(236,150,170,${alfa.toFixed(2)})`;
            m.fillRect(Math.round(x), Math.round(y), cae < 1 && Math.floor(t * 4) % 2 ? 1 : 2, 1);
        }
    }
    const motas = Array.from({
        length: 16
    }, (_, i) => ({
        u: Math.random(),
        v: Math.random(),
        f: i * 1.3,
        vel: .02 + Math.random() * .03,
        rayo: i % 2
    }));
    function rayosDeSol(ahora, rgb, clave) {
        const fuerza = clave === "atardecer" ? .16 : clave === "amanecer" ? .12 : .1;
        const ytop = VY1 - 2;
        const ypiso = 150;
        const lean = inclinacionHaz;
        const rayos = [ [ VX0 + 6, VX0 + 30 ], [ VX0 + 37, VX1 - 5 ] ];
        const seg = ahora / 1e3;
        rayos.forEach(([a, b], i) => {
            const resp = .8 + .2 * Math.sin(seg * .45 + i * 2);
            const dx = (ypiso - ytop) * lean;
            const grad = m.createLinearGradient(0, ytop, 0, ypiso);
            grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${(fuerza * resp).toFixed(3)})`);
            grad.addColorStop(.65, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${(fuerza * .5 * resp).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
            m.fillStyle = grad;
            m.beginPath();
            m.moveTo(a, ytop);
            m.lineTo(b, ytop);
            m.lineTo(b + dx, ypiso);
            m.lineTo(a + dx, ypiso);
            m.closePath();
            m.fill();
        });
        for (const p of motas) {
            const [a, b] = rayos[p.rayo];
            const v = (p.v + seg * p.vel) % 1;
            const y = ytop + 4 + v * (ypiso - ytop - 20);
            const x = a + (b - a) * (.15 + .7 * p.u) + (y - ytop) * lean + Math.sin(seg * .7 + p.f) * 2;
            const luz = Math.sin(seg * 1.3 + p.f);
            if (luz < 0) continue;
            m.fillStyle = `rgba(255,240,206,${(.35 + .5 * luz).toFixed(2)})`;
            m.fillRect(Math.round(x), Math.round(y), 1, 1);
        }
    }
    function brilloDeLaTele(rgb, fuerza) {
        const clave = rgb.join(","), guardado = `${cuarto}|${clave}`;
        let c = brillosTele.get(guardado);
        if (!c) {
            const L = lucesDelCuarto().tele;
            if (!L) return;
            const [lx, ly] = L;
            c = document.createElement("canvas");
            c.width = MW;
            c.height = MH;
            const x = c.getContext("2d");
            const R = 48;
            for (let y = Math.floor(ly - R * .6); y <= ly + R; y++) {
                for (let xx = Math.floor(lx - R); xx <= lx + R; xx++) {
                    const dd = Math.hypot(xx - lx, (y - ly - 10) * 1.3) / R;
                    if (dd >= 1) continue;
                    const j = (BAYER[(y % 4 + 4) % 4][(xx % 4 + 4) % 4] / 16 - .47) * .3;
                    const banda = Math.max(0, Math.min(3, Math.floor((1 - dd) * 3 + j + .1)));
                    if (!banda) continue;
                    x.fillStyle = `rgba(${clave},${(.05 * banda).toFixed(3)})`;
                    x.fillRect(xx, y, 1, 1);
                }
            }
            if (brillosTele.size > 24) brillosTele.clear();
            brillosTele.set(guardado, c);
        }
        m.globalAlpha = fuerza;
        m.drawImage(c, 0, 0);
        m.globalAlpha = 1;
    }
    const polvo = Array.from({
        length: 7
    }, (_, i) => ({
        x: Math.random() * 40 - 20,
        y: Math.random() * 60,
        v: .6 + Math.random() * .8,
        f: i * 1.7
    }));
    const movimientoReducido = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
    function dibujar(ahora) {
        const e = estado();
        cuarto = cuartoValido(e.cuarto);
        const datosCuarto = CUARTOS[cuarto];
        const clave = luzDe(e);
        const clima = e.clima || "despejado";
        const gris = clima !== "despejado";
        const base = clave === "siesta" ? ambienteSiesta(e.momento) : AMBIENTES[clave] || AMBIENTES.dia;
        const amb = gris && clave !== "noche" && clave !== "dormido" && clave !== "siesta" ? {
            ...base,
            amb: base.amb.map((v, i) => Math.round(v * [ .78, .8, .88 ][i])),
            haz: clima === "nieve" ? base.haz * .4 : 0,
            ventana: [ 200, 210, 225 ]
        } : base;
        const lamparas = e.farol && !e.dormido ? amb.lamparas || .25 : 0;
        const teleViva = !e.dormido;
        m.clearRect(0, 0, MW, MH);
        inclinacionHaz = inclinacionDeLaHora();
        const momentoV = MOMENTOS_VENTANA.has(e.momento) ? e.momento : "dia";
        if (ventanaLista(momentoV, cuarto)) {
            if (ultimoMomentoV && ultimoMomentoV !== momentoV) ventanaAntes = {
                momento: ultimoMomentoV,
                t0: ahora
            };
            ultimoMomentoV = momentoV;
            const off = QUIETA;
            const wv = vx1 - vx0 + 1;
            const hv = vy1 - vy0 + 1;
            if (ventanaAntes && ahora - ventanaAntes.t0 < MS_FUNDIDO && ventanaLista(ventanaAntes.momento, cuarto)) {
                dibujarVentana(m, vx0, vy0, wv, hv, ventanaAntes.momento, ahora, {
                    gris: gris,
                    off: off,
                    cuarto: cuarto
                });
                dibujarVentana(m, vx0, vy0, wv, hv, momentoV, ahora, {
                    gris: gris,
                    off: off,
                    alfa: (ahora - ventanaAntes.t0) / MS_FUNDIDO,
                    cuarto: cuarto
                });
            } else {
                ventanaAntes = null;
                dibujarVentana(m, vx0, vy0, wv, hv, momentoV, ahora, {
                    gris: gris,
                    off: off,
                    cuarto: cuarto
                });
            }
        } else {
            sprite(rutaCuarto(`cielo_${e.momento}.png`), vx0, vy0);
        }
        if (e.npc) {
            const n = img(e.npcArte || `npcs/npc_${e.npc}.png`);
            if (listo(n)) {
                m.save();
                m.beginPath();
                m.rect(vx0, vy0, vx1 - vx0 + 1, vy1 - vy0 + 1);
                m.clip();
                const toc = Math.floor(ahora / 300) % 4 === 0 ? -1 : 0;
                m.drawImage(amigoTenido(n, e.npc, e.momento), vx0 + (datosCuarto.npcOffset || [18,12])[0] + toc, vy0 + (datosCuarto.npcOffset || [18,12])[1] - bordeDeArriba(n) + Math.round(Math.sin(ahora / 500)));
                m.restore();
            }
        }
        if (e.jardin) jardinera(e.jardin, e.momento);
        if (gris) climaVentana(cuarto === "cabana" && (clima === "lluvia" || clima === "llovizna") ? "nieve" : cuarto === "cabana" && clima === "tormenta" ? "ventisca" : clima, ahora);
        const fi = e.fiestas || {
            velitas: !!e.velitas
        };
        if (fi.velitas && clave !== "dia" && clave !== "siesta") velitasAfuera(ahora);
        if (fi.nevada && !gris) nevadaNavidena(ahora);
        if (fi.fuegos) fuegosArtificiales(ahora, !!fi.medianoche);
        fiesta.ventana(e, ahora, clave);
        sprite(rutaCuarto("fondo.png"), 0, 0);
        cortinasVivas(ahora);
        if (cuarto === "depto") petalosDelFlorero(ahora);
        const recuerdos = (e.recuerdos || []).filter(id => RANURAS[id]);
        if (recuerdos.length) {
            const repisa = datosCuarto.repisa || REPISA;
            const dx = repisa[0] - REPISA[0], dy = repisa[1] - REPISA[1];
            sprite("pieza/repisa_recuerdos.png", repisa[0], repisa[1]);
            for (const id of recuerdos) {
                const r = RANURAS[id];
                const s = img(`pieza/recuerdo_${id}.png`);
                if (listo(s)) m.drawImage(s, r[0] + dx - Math.floor(s.naturalWidth / 2), r[1] + dy - s.naturalHeight + 1);
            }
        }
        const objetos = objetosDelCuarto();
        for (const [id, caja] of Object.entries(objetos)) {
            let rel = id === "cartel" && !["ceramica","expreso","observatorio"].includes(cuarto) ? "pieza/cartel.png" : rutaCuarto(`${id}.png`);
            if (id === "farol" && !lamparas) rel = rutaCuarto("farol_apagado.png");
            if (id === "radio" && (!e.sonido || e.dormido)) rel = rutaCuarto("radio_apagada.png");
            let dx = 0;
            if (id === "farol") dx = Math.floor(ahora / 1400) % 4 === 1 ? 1 : Math.floor(ahora / 1400) % 4 === 3 ? -1 : 0;
            sprite(rel, caja[0] + dx, caja[1] + offsetGolpe(id, ahora));
        }
        const decosVisibles = (e.decoraciones || []).filter(id => !tapaLaFiesta(id, e, fi));
        for (const id of decosVisibles) dibujarDeco(id, e, ahora);
        vidaDecos(decosVisibles, e, ahora, clave);
        if (fi.navidad) navidadMuebles(!!(e.fiestaCo && e.fiestaCo.regalosAbiertos));
        fiesta.muebles(e, ahora, clave);
        if (CUARTOS[cuarto].cojin) {
            sprite(rutaCuarto("cojin.png"), bcx - 26, 123);
            if (e.companero) sprite(rutaCuarto("cojin.png"), COMP_X - 26, 123);
        } else if (e.companero) {
            const f = img(rutaCuarto("fondo.png"));
            if (listo(f)) {
                // El cojín pintado en el fondo se copia para Mantou sin su franja del centro: así cabe entre Baozi y la tele.
                const dx = PAREJA.mantou - bcx0, corte = 6;
                const trozo = (y, xa, xb, d) => m.drawImage(f, xa, y, xb - xa + 1, 1, xa + dx + d, y, xb - xa + 1, 1);
                const fila = (y, xa, xb) => { trozo(y, xa, bcx0 - corte - 1, corte); trozo(y, bcx0 + corte, xb, -corte); };
                trozo(123, bcx0 - 21, bcx0 - 21, corte);
                trozo(123, bcx0 + 21, bcx0 + 21, -corte);
                for (let y = 124; y <= 133; y++) fila(y, Math.floor(bcx0 - 21 - (y - 124) * .5), Math.ceil(bcx0 + 21 + (y - 124) * .5));
                fila(134, bcx0 - 27, bcx0 + 26);
                fila(135, bcx0 - 25, bcx0 + 25);
            }
        }
        if (hayValija(e)) sprite("tienda/valija.png", VALIJA_X, 114);
        botones.huellas.el.hidden = !e.huellas;
        if (e.huellas) sprite("ui/together/visita.png", HUELLAS[0], HUELLAS[1]);
        if (e.fotoAnillo) {
            const f = fotoChica(e.fotoAnillo);
            sprite("tienda/deco_marco.png", MARCO[0], MARCO[1]);
            if (f && f.listo) m.drawImage(f.c, MARCO[0] + 2, MARCO[1] + 2);
        }
        const ahoraFecha = new Date;
        const [rx0, ry0, rx1, ry1] = objetos.reloj;
        const rcx = (rx0 + rx1) / 2;
        const rcy = (ry0 + ry1) / 2 + offsetGolpe("reloj", ahora);
        const aH = (ahoraFecha.getHours() % 12 + ahoraFecha.getMinutes() / 60) / 12 * Math.PI * 2 - Math.PI / 2;
        const aM = ahoraFecha.getMinutes() / 60 * Math.PI * 2 - Math.PI / 2;
        linea(rcx, rcy, rcx + Math.cos(aM) * 6, rcy + Math.sin(aM) * 6, "rgb(70,60,54)");
        linea(rcx, rcy, rcx + Math.cos(aH) * 4, rcy + Math.sin(aH) * 4, TINTA);
        const [cx0, cy0, cx1] = objetos.calendario;
        if (e.diaEspecial && !e.dormido) {
            // Two tiny paper hearts flank the calendar without covering the date.
            const paso = movimientoReducido?.matches ? 0 : Math.floor(ahora / 420) % 4;
            for (const lado of [-1, 1]) {
                const x = lado < 0 ? cx0 - 6 : cx1 + 2;
                const y = cy0 + 5 + [0,1,2,1][lado < 0 ? paso : (paso + 2) % 4];
                const filas = ["01010","12111","11111","01110","00100"];
                filas.forEach((fila,j) => [...fila].forEach((v,i) => {
                    if (v !== "0") pixel(x+i,y+j,v === "2" ? "#ffe1ac" : lado < 0 ? "#b65047" : "#d39040");
                }));
            }
        }
        const texto = String(e.dia);
        const ancho = texto.length * 4 - 1;
        let x = Math.round((cx0 + cx1) / 2 - ancho / 2);
        const yDia = cy0 + 11 + offsetGolpe("calendario", ahora);
        for (const ch of texto) {
            const d = DIGITOS[ch];
            if (d) d.forEach((fila, j) => [ ...fila ].forEach((b, i) => b === "1" && pixel(x + i, yDia + j, TINTA)));
            x += 4;
        }
        if (e.anillo) {
            pixel(cx1 - 3, cy0 + 18, "rgb(230,180,70)");
            pixel(cx1 - 4, cy0 + 19, "rgb(230,180,70)");
            pixel(cx1 - 2, cy0 + 19, "rgb(230,180,70)");
            pixel(cx1 - 3, cy0 + 20, "rgb(230,180,70)");
        }
        if (e.sonido && !e.dormido) {
            const [dx0, dy0] = objetos.radio;
            const a = ahora / 160;
            pixel(dx0 + 11 + Math.cos(a) * 7, dy0 + 4 + Math.sin(a) * 2, "rgb(96,96,108)");
        }
        const tv = offsetGolpe("tele", ahora);
        const [px0, py0, px1, py1] = pantallaTele();
        if (teleViva) {
            Tele.dibujar(m, px0, py0 + tv, ahora, {
                clima: e.clima,
                temperatura: e.temperatura,
                noche: e.momento === "noche",
                especial: !!e.diaEspecial
            });
            m.fillStyle = "rgba(255,255,255,0.12)";
            for (let yy = py0; yy <= py1; yy += 2) m.fillRect(px0, yy + tv, px1 - px0 + 1, 1);
            if (Math.floor(ahora / 83) % 9 === 0) {
                m.fillStyle = "rgba(255,255,255,0.3)";
                m.fillRect(px0, py0 + Math.floor(ahora / 50) % 22 + tv, px1 - px0 + 1, 1);
            }
        } else {
            m.fillStyle = "rgb(22,24,28)";
            m.fillRect(px0, py0 + tv, px1 - px0 + 1, py1 - py0 + 1);
        }
        senalEnTele(px0, py0 + tv, px1, py1 + tv);
        if (teleViva && ahora > proximoColorTele) {
            proximoColorTele = ahora + 500;
            try {
                const d = m.getImageData(px0, py0 + tv, px1 - px0 + 1, py1 - py0 + 1).data;
                let r = 0;
                let gg = 0;
                let b = 0;
                for (let i = 0; i < d.length; i += 4) {
                    r += d[i];
                    gg += d[i + 1];
                    b += d[i + 2];
                }
                const n = d.length / 4;
                colorTele = [ r / n, gg / n, b / n ].map(v => Math.round(v / 24) * 24);
            } catch (err) {
                colorTele = null;
            }
        }
        const [kx0, ky0, kx1, ky1] = objetos.corcho;
        const mp = PIEZA.mapa;
        const kw = kx1 - kx0 - 17;
        const kh = ky1 - ky0 - 15;
        for (const p of e.pines) {
            const ppx = kx0 + 8 + (p.lon - mp.lonO) / (mp.lonE - mp.lonO) * kw;
            const ppy = ky0 + 7 + (mp.latN - p.lat) / (mp.latN - mp.latS) * kh + offsetGolpe("corcho", ahora);
            m.fillStyle = "rgba(0,0,0,0.3)";
            m.fillRect(Math.round(ppx) + 1, Math.round(ppy) + 1, 2, 2);
            m.fillStyle = p.color || "rgb(214,70,80)";
            m.fillRect(Math.round(ppx), Math.round(ppy), 2, 2);
        }
        m.save();
        m.globalCompositeOperation = "multiply";
        const fuego = datosCuarto.fuego ? e.dormido ? .45 : 1 : 0;
        const fuerzaDeco = e.dormido ? 0 : clave === "dia" ? .22 : clave === "noche" ? 1 : .65;
        const encendidas = fuerzaDeco ? decosVisibles.filter(id => LUCES_DECORACION[id] && listo(img(srcDeco(id,e))) && decoPos(id)) : [];
        const focosFijos = (LUCES_FIJAS[cuarto] || []).map(f => ({...f, fuerza:f.tipo === "fuego" ? (e.dormido ? .34 : clave === "dia" ? .4 : 1) : fuerzaDeco})).filter(f=>f.fuerza);
        const fuentesExtra = [];
        for (const id of encendidas) {
            const [x,y] = decoPos(id);
            for (const [dx,dy,r,c,f] of LUCES_DECORACION[id].focos) fuentesExtra.push({l:[x+dx,y+dy,r,c],f:f*fuerzaDeco*.8,extra:true});
        }
        for (const fijo of focosFijos) for (const [x,y,r,c,f] of fijo.focos) fuentesExtra.push({l:[x,y,r,c],f:f*fijo.fuerza*.85,extra:true});
        const firmaLuces = encendidas.map(id => id+":"+decoPos(id).join(",")).sort().join(";");
        const claveLuz = `${clave}${clave === "siesta" ? "-" + e.momento : ""}|${lamparas}|${teleViva}|${gris ? clima : ""}|${inclinacionHaz}|${firmaLuces}`;
        const mas = mascara(claveLuz, amb, lamparas, teleViva, fuego, fuentesExtra);
        const bri = clave !== "dia" || fuego ? brillo(`${clave}|${lamparas}`, clave === "dia" ? 0 : lamparas, clave === "noche" || clave === "atardecer", fuego) : null;
        if (ultimaLuz && ultimaLuz.clave !== claveLuz) luzAntes = {
            mascara: ultimaLuz.mascara,
            brillo: ultimaLuz.brillo,
            t0: ahora
        };
        ultimaLuz = {
            clave: claveLuz,
            mascara: mas,
            brillo: bri
        };
        const fundiendo = luzAntes && ahora - luzAntes.t0 < MS_FUNDIDO;
        if (!fundiendo) luzAntes = null;
        const k = fundiendo ? (ahora - luzAntes.t0) / MS_FUNDIDO : 1;
        if (fundiendo) {
            mezclaX.globalAlpha = 1;
            mezclaX.drawImage(luzAntes.mascara, 0, 0);
            mezclaX.globalAlpha = k;
            mezclaX.drawImage(mas, 0, 0);
            mezclaX.globalAlpha = 1;
            m.drawImage(mezclaC, 0, 0);
        } else {
            m.drawImage(mas, 0, 0);
        }
        m.globalCompositeOperation = "screen";
        if (fundiendo && luzAntes.brillo) {
            m.globalAlpha = 1 - k;
            m.drawImage(luzAntes.brillo, 0, 0);
        }
        if (bri) {
            m.globalAlpha = k;
            m.drawImage(bri, 0, 0);
        }
        m.globalAlpha = 1;
        if (!gris && (clave === "dia" || clave === "amanecer" || clave === "atardecer")) rayosDeSol(ahora, amb.ventana, clave);
        if (teleViva && colorTele && clave !== "dia" && clave !== "siesta") brilloDeLaTele(colorTele, clave === "noche" ? 1 : .6);
        m.restore();
        if (fuego) llamas(datosCuarto.fuego, ahora, e.dormido);
        for (const id of encendidas) {
            const [x,y] = decoPos(id), luz = LUCES_DECORACION[id], anim = ANIM_DECO[id];
            const cuadro = anim ? Math.max(0,Math.min(anim.n-1,anim.cuadro(ahora,e)|0)) : Math.floor(ahora/180)%4;
            luz.focos.forEach(([dx,dy,r,c,f],i) => {
                const color = colorDeFoco(c,luz.variacion,cuadro,i).join(",");
                const pulso = pulsoDeLuz(luz.variacion,cuadro);
                resplandor(x+dx,y+dy+(anim?.dy ? anim.dy(ahora) : 0),color,.52*f*fuerzaDeco*pulso,Math.max(5,Math.round(r*.44)));
                if (luz.variacion === "faro") resplandor(x+dx+(cuadro===0?-6:cuadro===2?6:0),y+dy,color,.2*fuerzaDeco,9);
            });
            if (id === "estufa") {
                const tit = Math.floor(ahora/180)%3;
                sprite(`tienda/deco_estufa_fuego_${tit}.png`,x,y);
                charco(x+12,y+30,"255,150,70",.18*fuerzaDeco,13);
            } else if (id === "fogata") charco(x+17,y+18,"255,160,83",.22*fuerzaDeco,18);
        }
        for (const fijo of focosFijos) for (const [x,y,r,c,f] of fijo.focos) {
            const pulso = fijo.tipo==="fuego" ? pulsoDeLuz("fuego",Math.floor(ahora/190)%4) : 1;
            resplandor(x,y,c.join(","),.47*f*fijo.fuerza*pulso,Math.max(6,Math.round(r*.46)));
        }
        if (fi.velitas && clave !== "siesta") velitas(ahora);
        if (fi.navidad) navidadLuces(ahora, clave !== "dia");
        fiesta.luces(e, ahora, clave);
        if (fi.fuegos) destelloDeFuegos(ahora);
        if (clima === "tormenta") {
            if (!rayo.prox) rayo.prox = ahora + 5e3 + Math.random() * 12e3;
            if (ahora > rayo.prox) {
                rayo.hasta = ahora + 180;
                rayo.prox = ahora + 9e3 + Math.random() * 2e4;
                setTimeout(alRayo, 0);
            }
            if (ahora < rayo.hasta) {
                m.save();
                m.globalCompositeOperation = "screen";
                m.fillStyle = Math.floor(ahora / 60) % 2 ? "rgba(210,220,255,0.55)" : "rgba(210,220,255,0.25)";
                m.fillRect(0, 0, MW, MH);
                m.restore();
            }
        }
        const farolPolvo = lucesDelCuarto().farol;
        if (lamparas && farolPolvo) {
            const [lx, ly] = farolPolvo;
            for (const p of polvo) {
                const yy = ly + 18 + (p.y + ahora / 1e3 * p.v * 3) % 64;
                const xx = lx + p.x + Math.sin(ahora / 900 + p.f) * 3;
                if (BAYER[Math.floor(yy) % 4][Math.floor(xx) % 4] < 12) pixel(xx, yy, `rgba(${farolPolvo[3].join(",")},0.55)`);
            }
        }
        if (!e.dormido) {
            const [mx0, my0] = objetos.mesita;
            for (let i = 0; i < 3; i++) {
                const t = (ahora / 1400 + i / 3) % 1;
                const yy = my0 + 2 - t * 10;
                const xx = mx0 + 46 + Math.sin(t * 6 + i) * 1.5;
                pixel(xx, yy, `rgba(236,236,244,${(.55 * (1 - t)).toFixed(2)})`);
            }
        }
        // Ambos reciben exactamente el mismo cálculo según su posición y el fundido del cuarto.
        const luzActor = (x,y) => {
            const actual = luzDePersonaje(mapasLuz.get(mas),MW,MH,x,y,e.dormido);
            if (!fundiendo) return actual;
            const anterior = luzDePersonaje(mapasLuz.get(luzAntes.mascara),MW,MH,x,y,e.dormido);
            return actual.map((v,i)=>Math.round(anterior[i]*(1-k)+v*k));
        };
        dibujarCompanero(e, ahora, luzActor);
        const dt = ultimoDibujo ? Math.min(250, ahora - ultimoDibujo) : 0;
        ultimoDibujo = ahora;
        moverActor(e, ahora);
        moverMascota(e, ahora, dt, decosVisibles);
        ubicarCajaActor();
        ubicarGlobo();
        const respira = actor.pose === "sentado" && Math.floor(ahora / 700) % 3 === 0 ? -1 : 0;
        const fig = Personaje.figura(actor.pose);
        const x0 = Math.round(actor.x) - 48;
        const y0 = PIE - fig.pies + (e.dormido ? 0 : respira) + actor.salto + offsetGolpe("baozi", ahora) * 2;
        let alto = 1;
        if (e.parpadea) {
            if (!parpadeo.t) parpadeo.t = ahora + 2500;
            const k = Math.floor((ahora - parpadeo.t) / 60);
            const pasos = [ 1, .45, .1, .45, 1 ];
            if (k >= 0 && k < pasos.length) alto = pasos[k]; else if (k >= pasos.length) parpadeo.t = ahora + 2200 + Math.random() * 3800;
        }
        const pose = e.dormido ? "dormido" : actor.pose;
        const volteado = actor.dir > 0 && actor.pose === "parado";
        const ey = actor.estira ? 1 + .12 * actor.estira : 1;
        const ex = actor.estira ? 1 - .06 * actor.estira : 1;
        const pixelado = Personaje.estilo() === "pixel";
        if (pixelado) {
            const capasP = Personaje.capas(e.ojos, e.boca, pose);
            const cuerpo = imgOAnterior("cuerpo", capasP[0].src);
            act.clearRect(0, 0, 96, 96);
            if (listo(cuerpo)) act.drawImage(cuerpo, 0, 0);
            const mx = volteado ? -actor.mira[0] : actor.mira[0];
            const my = actor.mira[1];
            if (capasP[1] && capasP[1].tipo === "ojos") {
                const ojos = imgOAnterior("ojos", capasP[1].src);
                const boca = imgOAnterior("boca", capasP[2].src);
                if (listo(ojos)) {
                    if (alto === 1) act.drawImage(ojos, mx, my); else {
                        const h = Math.max(1, Math.round(96 * alto));
                        act.drawImage(ojos, mx, my + 31 - Math.round(31 * alto), 96, h);
                    }
                }
                if (listo(boca)) act.drawImage(boca, 0, 0);
            } else if (capasP[1]) {
                const cara = imgOAnterior("cara", capasP[1].src);
                if (listo(cara)) {
                    const CORTE = 39;
                    const h = Math.max(1, Math.round(CORTE * alto));
                    act.drawImage(cara, 0, 0, 96, CORTE, 0, 34 - Math.round(34 * alto), 96, h);
                    act.drawImage(cara, 0, CORTE, 96, 96 - CORTE, 0, CORTE, 96, 96 - CORTE);
                }
            }
            for (const c of capasP) {
                if (c.tipo !== "accesorio") continue;
                const a = img(c.src);
                if (listo(a)) act.drawImage(a, 0, 0);
            }
            const rim = BORDE_LUZ[luzDe(e)];
            if (rim) luzDeBorde(actC, act, tin, rim, volteado ? -rim.lado : rim.lado, rim.a * (gris ? .5 : 1));
            tenirPersonaje(act, tin, luzActor(x0 + 48, PIE - ALTURA_LUZ));
            sombraApoyo(actC, x0 + 48, fig.pies, volteado);
            m.save();
            m.translate(x0 + 48, y0 + fig.pies);
            m.scale(volteado ? -ex : ex, ey);
            m.translate(-48, -fig.pies);
            m.drawImage(actC, 0, 0);
            m.restore();
        }
        personajeAlta = !pixelado ? {
            x0: x0,
            y0: y0,
            pose: pose,
            volteado: volteado,
            ex: ex,
            ey: ey,
            fig: fig,
            alto: alto
        } : null;
        dibujarMascota(e, ahora, luzActor);
        if (fi.medianoche) papelitos(ahora);
        if (!sinUI) for (const id of e.avisos) aviso(id, ahora);
        if (e.deseo === "nuevo" && !e.dormido && !sinUI) {
            let yNube = y0 + fig.arriba - 16;
            if (e.globo && globo.offsetHeight) {
                const arribaGlobo = (parseFloat(globo.style.top) - globo.offsetHeight - T.oy) / T.s;
                yNube = Math.min(yNube, Math.floor(arribaGlobo) - 21);
            }
            if (yNube >= Math.ceil((M.t - T.oy) / T.s) + 1) nubeDeseo(Math.round(actor.x) + 20, yNube, ahora);
        }
        if (e.dormido) {
            const z = Math.floor(ahora / 600) % 3;
            for (let i = 0; i <= z; i++) {
                const zx = bcx + 16 + i * 5;
                const zy = bcy - 36 - i * 5;
                m.fillStyle = "rgb(150,170,240)";
                m.fillRect(zx, zy, 3, 1);
                m.fillRect(zx + 1, zy + 1, 1, 1);
                m.fillRect(zx, zy + 2, 3, 1);
            }
        }
        if (ahora > proximoDestello) {
            const ids = Object.keys(botones).filter(k => k !== "baozi" && !botones[k].el.hidden);
            const id = ids[Math.floor(Math.random() * ids.length)];
            const c = botones[id].caja;
            destello = {
                x: c[2] - 1,
                y: Math.max(c[1] + 1, Math.ceil((M.t - T.oy) / T.s) + 3),
                hasta: ahora + 600
            };
            proximoDestello = ahora + 2600 + Math.random() * 2400;
        }
        if (destello && ahora < destello.hasta && !e.dormido && !sinUI) {
            const r = ahora < destello.hasta - 300 ? 2 : 1;
            for (let d = -r; d <= r; d++) {
                pixel(destello.x + d, destello.y, "rgb(255,244,214)");
                pixel(destello.x, destello.y + d, "rgb(255,244,214)");
            }
            pixel(destello.x, destello.y, "rgb(255,255,255)");
        }
        g.imageSmoothingEnabled = false;
        g.fillStyle = "rgb(14,12,14)";
        g.fillRect(0, 0, canvas.width, canvas.height);
        g.drawImage(mundo, Math.round(T.ox * dpr), Math.round(T.oy * dpr), Math.round(MW * T.s * dpr), Math.round(MH * T.s * dpr));
        if (personajeAlta) {
            const p = personajeAlta;
            const tinte = TINTES[luzDe(e)] || TINTES.dia;
            const cara = Personaje.caraMantou(Personaje.estadoDeArchivos(e.ojos, e.boca));
            const comp = mantouCompuesto(p.pose, cara, tinte);
            if (comp) {
                const k = T.s * dpr;
                g.save();
                g.imageSmoothingEnabled = true;
                g.imageSmoothingQuality = "high";
                g.translate((T.ox + (p.x0 + 48) * T.s) * dpr, (T.oy + (p.y0 + p.fig.pies) * T.s) * dpr);
                g.scale(p.volteado ? -p.ex : p.ex, p.ey * (p.alto < 1 ? 1 : 1));
                g.drawImage(comp, -48 * k, -p.fig.pies * k, 96 * k, 96 * k);
                g.restore();
            }
        }
        ubicarBotonesFiesta(e);
        const texto2 = e.globo || "";
        if (globo.textContent !== texto2) {
            globo.textContent = texto2;
            globo.classList.toggle("oculto", !texto2);
            ubicarGlobo();
        }
        globo.classList.toggle("rosa", !!e.globoRosa);
    }
    let ultimo = 0;
    function bucle(ahora) {
        if (!vivo) return;
        if (!raiz.isConnected) {
            destruir();
            return;
        }
        requestAnimationFrame(bucle);
        if (document.hidden || ahora - ultimo < 1e3 / FPS) return;
        ultimo = ahora;
        dibujar(ahora);
    }
    function fotoDelDia() {
        if (!vivo || !raiz.isConnected || !canvas.width) return null;
        sinUI = true;
        try {
            dibujar(performance.now());
        } finally {
            sinUI = false;
        }
        const W = 136, H = 102;
        const vx0 = Math.max(0, Math.ceil(-T.ox / T.s)), vx1 = Math.min(MW, Math.floor((vw - T.ox) / T.s));
        const vy0 = Math.max(0, Math.ceil(-T.oy / T.s)), vy1 = Math.min(MH, Math.floor((vh - T.oy) / T.s));
        if (vx1 - vx0 < 60 || vy1 - vy0 < 50) return null;
        const cx = Math.round(actor.x) + 6;
        const x0 = Math.max(vx0, Math.min(vx1 - W, cx - Math.round(W / 2)));
        const y0 = Math.max(vy0, Math.min(vy1 - H, PIE + 12 - H));
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = false;
        x.drawImage(mundo, x0, y0, W, H, 0, 0, W, H);
        if (personajeAlta) {
            const p = personajeAlta;
            const tinte = TINTES[luzDe(estado())] || TINTES.dia;
            const e = estado();
            const comp = mantouCompuesto(p.pose, Personaje.caraMantou(Personaje.estadoDeArchivos(e.ojos, e.boca)), tinte);
            if (comp) {
                x.save();
                x.translate(p.x0 + 48 - x0, p.y0 + p.fig.pies - y0);
                x.scale(p.volteado ? -p.ex : p.ex, p.ey);
                x.drawImage(comp, -48, -p.fig.pies, 96, 96);
                x.restore();
            }
        }
        dibujar(performance.now());
        try {
            return c.toDataURL("image/png");
        } catch (err) {
            return null;
        }
    }
    function destruir() {
        vivo = false;
        if (ro) ro.disconnect(); else window.removeEventListener("resize", medir);
    }
    medir();
    requestAnimationFrame(bucle);
    return {
        raiz: raiz,
        golpe: golpe,
        plan: nombre => empezarPlan(nombre),
        refrescar: () => dibujar(performance.now()),
        fotoDelDia: fotoDelDia,
        vivo: () => vivo && raiz.isConnected,
        destruir: destruir
    };
}

export function posicionEnMapa(lat, lon) {
    const mp = PIEZA.mapa;
    return {
        x: Math.min(.97, Math.max(.03, (lon - mp.lonO) / (mp.lonE - mp.lonO))),
        y: Math.min(.95, Math.max(.05, (mp.latN - lat) / (mp.latN - mp.latS)))
    };
}

export function dentroDelDibujo(lat, lon) {
    const mp = PIEZA.mapa;
    return lat <= mp.latN && lat >= mp.latS && lon >= mp.lonO && lon <= mp.lonE;
}