import * as Personaje from "./personaje.js";

import { arte } from "./arte.js";

export const ALTO = 176;

const cache = new Map;

export function img(src) {
    let i = cache.get(src);
    if (!i) {
        i = new Image;
        i.src = arte(src);
        cache.set(src, i);
    }
    return i;
}

export const listo = i => i && i.complete && i.naturalWidth > 0;

export function poner(g, src, x, y, {espejo: espejo = false, alfa: alfa = 1} = {}) {
    const i = img(src);
    if (!listo(i)) return null;
    g.save();
    if (alfa < 1) g.globalAlpha = alfa;
    if (espejo) {
        g.translate(Math.round(x) + i.naturalWidth, Math.round(y));
        g.scale(-1, 1);
        g.drawImage(i, 0, 0);
    } else g.drawImage(i, Math.round(x), Math.round(y));
    g.restore();
    return i;
}

export function precargar(lista) {
    for (const s of lista) img(s);
}

export function escena(raiz) {
    const c = raiz.querySelector("#fco-lienzo");
    const r = raiz.getBoundingClientRect();
    const k = (r.height || 390) / ALTO;
    const W = Math.max(200, Math.round((r.width || 844) / k));
    c.width = W;
    c.height = ALTO;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    raiz.style.setProperty("--k", k.toFixed(4));
    return {
        c: c,
        g: g,
        W: W,
        H: ALTO,
        k: k
    };
}

export function capa(W, H, fn) {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    fn(g, W, H);
    return c;
}

const BAYER4 = [ [ 0, 8, 2, 10 ], [ 12, 4, 14, 6 ], [ 3, 11, 1, 9 ], [ 15, 7, 13, 5 ] ];

export function degradado(g, x0, y0, w, h, arriba, abajo, pasos = 6) {
    const d = g.createImageData(w, h);
    for (let y = 0; y < h; y++) {
        const t = y / Math.max(1, h - 1) * (pasos - 1);
        const b = Math.floor(t);
        const f = t - b;
        const c0 = mez(arriba, abajo, b / (pasos - 1));
        const c1 = mez(arriba, abajo, Math.min(1, (b + 1) / (pasos - 1)));
        for (let x = 0; x < w; x++) {
            const c = BAYER4[y & 3][x & 3] / 16 < f ? c1 : c0;
            const i = (y * w + x) * 4;
            d.data[i] = c[0];
            d.data[i + 1] = c[1];
            d.data[i + 2] = c[2];
            d.data[i + 3] = 255;
        }
    }
    g.putImageData(d, x0, y0);
}

export const mez = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;

const brillos = new Map;

export function brillo(g, x, y, col, a, r) {
    const clave = `${col}|${a.toFixed(2)}|${r}`;
    let c = brillos.get(clave);
    if (!c) {
        c = capa(r * 2 + 1, r * 2 + 1, h => {
            for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
                const d = Math.hypot(dx, dy) / r;
                if (d > 1) continue;
                if (BAYER4[(dy % 4 + 4) % 4][(dx % 4 + 4) % 4] > 16 * (1 - d) + 1) continue;
                h.fillStyle = `rgba(${col},${(a * (1 - d * .8)).toFixed(3)})`;
                h.fillRect(dx + r, dy + r, 1, 1);
            }
        });
        brillos.set(clave, c);
        if (brillos.size > 120) brillos.delete(brillos.keys().next().value);
    }
    g.save();
    g.globalCompositeOperation = "lighter";
    g.drawImage(c, Math.round(x - r), Math.round(y - r));
    g.restore();
}

export function estrellas(g, W, alto, t, semilla = 3, n = 46) {
    for (let i = 0; i < n; i++) {
        const x = (i * 53 + semilla * 17) % W;
        const y = (i * 29 + semilla * 7) % alto;
        const fase = (Math.floor(t / 520) + i * 7) % 9;
        g.fillStyle = fase === 0 ? "rgba(255,250,230,0.35)" : "rgba(255,250,230,0.85)";
        g.fillRect(x, y, 1, 1);
        if (i % 11 === 0 && fase > 5) {
            g.fillStyle = "rgba(255,250,230,0.4)";
            g.fillRect(x - 1, y, 3, 1);
            g.fillRect(x, y - 1, 1, 3);
        }
    }
}

export const COLS = [ "255,90,90", "255,214,90", "100,220,140", "120,170,255", "255,150,210" ];

export function guirnalda(g, x0, x1, y, cae, t, des = 0, cada = 5) {
    const n = Math.max(1, Math.round((x1 - x0) / cada));
    let ant = null;
    for (let i = 0; i <= n; i++) {
        const u = i / n;
        const x = Math.round(x0 + (x1 - x0) * u);
        const yy = Math.round(y + cae * Math.sin(Math.PI * u));
        if (ant) {
            g.fillStyle = "rgb(40,52,40)";
            const pasos = Math.max(1, x - ant[0]);
            for (let s = 1; s < pasos; s++) g.fillRect(ant[0] + s, Math.round(ant[1] + (yy - ant[1]) * s / pasos), 1, 1);
        }
        ant = [ x, yy ];
        const col = COLS[(i + des) % COLS.length];
        const on = (Math.floor(t / 420) + i + des) % 5 !== 0;
        g.fillStyle = on ? `rgb(${col})` : "rgb(70,60,70)";
        g.fillRect(x, yy + 1, 1, 2);
        if (on) {
            g.fillStyle = "rgba(255,255,255,0.7)";
            g.fillRect(x, yy + 1, 1, 1);
            brillo(g, x, yy + 2, col, .3, 3);
        }
    }
}

export function fuegosArtificiales(g, lista, W, H, t, prob = .03) {
    if (Math.random() < prob) lista.push({
        x: 20 + Math.random() * (W - 40),
        y: 10 + Math.random() * H * .3,
        t: t,
        c: COLS[Math.floor(Math.random() * COLS.length)],
        n: 10 + Math.floor(Math.random() * 6)
    });
    for (const fw of lista) {
        const k = (t - fw.t) / 1100;
        if (k > 1 || k < 0) continue;
        for (let a = 0; a < fw.n; a++) {
            const ang = a / fw.n * Math.PI * 2;
            const r = (1 - (1 - k) * (1 - k)) * 16;
            const x = Math.round(fw.x + Math.cos(ang) * r);
            const y = Math.round(fw.y + Math.sin(ang) * r + k * k * 6);
            g.fillStyle = `rgba(${fw.c},${(1 - k).toFixed(2)})`;
            g.fillRect(x, y, 1, 1);
            if (k < .5) g.fillRect(Math.round(fw.x + Math.cos(ang) * r * .6), Math.round(fw.y + Math.sin(ang) * r * .6), 1, 1);
        }
        if (k < .25) brillo(g, fw.x, fw.y, fw.c, .25 * (1 - k * 4), 8);
    }
    while (lista.length && t - lista[0].t > 1200) lista.shift();
}

export const CARAS = {
    feliz: [ "ojo_base_energia_alta.png", "boca_base_feliz.png" ],
    euforico: [ "ojo_especial_euforico.png", "boca_especial_euforico.png" ],
    enamorado: [ "ojo_especial_enamorado.png", "boca_especial_enamorado.png" ],
    sorprendido: [ "ojo_especial_sorprendido.png", "boca_especial_sorprendido.png" ],
    curioso: [ "ojo_especial_curioso.png", "boca_especial_curioso.png" ],
    triste: [ "ojo_especial_decepcionado.png", "boca_especial_decepcionado.png" ],
    asustado: [ "ojo_especial_asustado.png", "boca_especial_asustado.png" ],
    neutral: [ "ojo_base_energia_neutral.png", "boca_base_neutral.png" ],
    comiendo: [ "ojo_base_energia_alta.png", "boca_especial_sorprendido.png" ]
};

const PIERNAS = {
    baozi: {
        fila: 57,
        col: 46
    },
    mantou: {
        fila: 66,
        col: 45
    }
};

export function mascotaEn(g, {quien: quien = Personaje.actual(), cara: cara = "feliz", x: x, pie: pie, pose: pose = "parado", paso: paso = -1, espejo: espejo = false, salto: salto = 0, sombra: sombra = true}) {
    const [o, b] = CARAS[cara] || CARAS.feliz;
    const capas = Personaje.capas(o, b, pose, quien);
    const fig = Personaje.figura(pose, quien);
    const x0 = Math.round(x - 48);
    const y0 = Math.round(pie - fig.pies - salto);
    const fase = paso < 0 ? -1 : Math.floor(paso) % 4;
    const bob = fase === 0 || fase === 2 ? -1 : 0;
    const cuerpo = img(capas[0].src);
    if (!listo(cuerpo)) return;
    if (sombra) {
        g.fillStyle = "rgba(0,0,0,0.28)";
        const ancho = quien === "mantou" ? 12 : 16;
        g.fillRect(Math.round(x - ancho), Math.round(pie), ancho * 2, 1);
        g.fillRect(Math.round(x - ancho + 3), Math.round(pie + 1), ancho * 2 - 6, 1);
    }
    g.save();
    if (espejo) {
        g.translate(x0 * 2 + 96, 0);
        g.scale(-1, 1);
    }
    const P = PIERNAS[quien] || PIERNAS.baozi;
    for (const c of capas) {
        const i = img(c.src);
        if (!listo(i)) continue;
        if (c.tipo === "cuerpo" && fase >= 0) {
            g.drawImage(i, 0, 0, 96, P.fila, x0, y0 + bob, 96, P.fila);
            const izq = fase === 0 ? -2 : 0;
            const der = fase === 2 ? -2 : 0;
            g.drawImage(i, 0, P.fila, P.col, 96 - P.fila, x0, y0 + P.fila + izq, P.col, 96 - P.fila);
            g.drawImage(i, P.col, P.fila, 96 - P.col, 96 - P.fila, x0 + P.col, y0 + P.fila + der, 96 - P.col, 96 - P.fila);
        } else {
            g.drawImage(i, x0, y0 + (fase >= 0 ? bob : 0));
        }
    }
    g.restore();
}

export function mascotaCanvasHTML(quien, cara, clase = "") {
    return `<canvas class="fco-mascota ${clase}" data-quien="${quien}" data-cara="${cara}" width="80" height="78"></canvas>`;
}

export function pintarMascotasDOM(raiz) {
    raiz.querySelectorAll("canvas.fco-mascota").forEach(c => {
        const g = c.getContext("2d");
        g.imageSmoothingEnabled = false;
        g.clearRect(0, 0, 80, 78);
        const quien = c.dataset.quien;
        const fig = Personaje.figura("parado", quien);
        mascotaEn(g, {
            quien: quien,
            cara: c.dataset.cara,
            x: 40,
            pie: fig.pies + 1,
            sombra: false
        });
    });
}

export const CASAS = {
    casa_a: {
        w: 68,
        h: 80
    },
    casa_b: {
        w: 56,
        h: 72
    },
    casa_c: {
        w: 74,
        h: 86
    },
    casa_d: {
        w: 62,
        h: 76
    },
    casa_e: {
        w: 64,
        h: 74
    }
};

const ORDEN_BARRIO = [ "casa_a", "farol", "casa_b", "casa_c", "farol", "casa_d", "casa_e", "farol" ];

export function anchoBarrio() {
    return ORDEN_BARRIO.reduce((s, n) => s + (n === "farol" ? 12 : CASAS[n].w - 1), 0);
}

export function tiraBarrio(suelo) {
    const W = anchoBarrio();
    return capa(W, suelo + 2, g => {
        let x = 0;
        for (const n of ORDEN_BARRIO) {
            if (n === "farol") {
                poner(g, "fiesta/farol.png", x + 1, suelo - 56);
                x += 12;
                continue;
            }
            poner(g, `fiesta/${n}.png`, x, suelo - CASAS[n].h);
            x += CASAS[n].w - 1;
        }
    });
}

export function lucesBarrio(g, x0, suelo, t, W) {
    const ancho = anchoBarrio();
    for (let rep = -1; rep <= Math.ceil(W / ancho); rep++) {
        let x = x0 + rep * ancho;
        let k = 0;
        for (const n of ORDEN_BARRIO) {
            if (n === "farol") {
                if (x > -30 && x < W + 30) {
                    brillo(g, x + 6, suelo - 49, "255,210,130", .32, 16);
                    brillo(g, x + 6, suelo - 2, "255,190,110", .12, 18);
                }
                x += 12;
                continue;
            }
            const c = CASAS[n];
            if (x + c.w > -4 && x < W + 4) guirnalda(g, x + 2, x + c.w - 3, suelo - c.h + 12, 2, t, k * 3, 5);
            x += c.w - 1;
            k++;
        }
    }
}

export function cerros(W, H, base) {
    return capa(W, H, g => {
        for (let x = 0; x < W; x++) {
            const alto = 30 + Math.round(12 * Math.sin(x / 37) + 7 * Math.sin(x / 13 + 2) + 4 * Math.sin(x / 5));
            for (let y = base - alto; y < base; y++) {
                g.fillStyle = y === base - alto ? "rgb(52,48,78)" : "rgb(36,32,58)";
                g.fillRect(x, y, 1, 1);
            }
            for (let y = base - alto + 3; y < base; y += 3) {
                if ((x * 13 + y * 7) % 17 === 0) {
                    g.fillStyle = (x + y) % 3 ? "rgb(255,206,120)" : "rgb(250,236,190)";
                    g.fillRect(x, y, 1, 1);
                }
            }
        }
        const tx = Math.round(W * .62);
        g.fillStyle = "rgb(44,40,68)";
        g.fillRect(tx, base - 64, 10, 40);
        g.fillRect(tx + 2, base - 72, 6, 8);
        g.fillRect(tx + 4, base - 78, 2, 6);
        g.fillRect(tx + 3, base - 76, 4, 1);
        g.fillStyle = "rgb(255,214,140)";
        g.fillRect(tx + 4, base - 58, 2, 3);
        g.fillRect(tx + 4, base - 48, 2, 3);
    });
}

export function calle(g, W, suelo, H, off = 0) {
    g.fillStyle = "rgb(112,104,116)";
    g.fillRect(0, suelo, W, 7);
    g.fillStyle = "rgb(136,128,140)";
    g.fillRect(0, suelo, W, 1);
    g.fillStyle = "rgb(92,86,98)";
    for (let x = -(off % 14 + 14) % 14; x < W; x += 14) g.fillRect(Math.round(x), suelo + 1, 1, 6);
    g.fillStyle = "rgb(150,144,150)";
    g.fillRect(0, suelo + 7, W, 2);
    g.fillStyle = "rgb(70,64,74)";
    g.fillRect(0, suelo + 9, W, 1);
    for (let y = suelo + 10; y < H; y += 4) {
        const fila = (y - suelo) / 4;
        const des = fila % 2 * 4;
        g.fillStyle = "rgb(62,58,70)";
        g.fillRect(0, y, W, 4);
        g.fillStyle = "rgb(78,72,86)";
        for (let x = -((off * 1.15 + des) % 8 + 8) % 8; x < W; x += 8) {
            g.fillRect(Math.round(x), y, 6, 3);
        }
        g.fillStyle = "rgb(94,88,102)";
        for (let x = -((off * 1.15 + des) % 8 + 8) % 8; x < W; x += 8) g.fillRect(Math.round(x), y, 6, 1);
    }
}

export function pared(g, W, H, piso, {col: col = [ 96, 64, 52 ], col2: col2 = [ 72, 46, 40 ]} = {}) {
    degradado(g, 0, 0, W, piso, mez(col, [ 0, 0, 0 ], .25), col, 5);
    g.fillStyle = `rgba(${col2.join(",")},0.55)`;
    for (let x = 6; x < W; x += 12) g.fillRect(x, 0, 1, piso);
    for (let x = 0; x < W; x += 12) for (let y = 8; y < piso; y += 16) g.fillRect(x + 2, y, 1, 1);
    g.fillStyle = "rgb(84,52,36)";
    g.fillRect(0, piso - 6, W, 6);
    g.fillStyle = "rgb(112,74,50)";
    g.fillRect(0, piso - 6, W, 1);
    for (let y = piso; y < H; y++) {
        const t = (y - piso) / Math.max(1, H - piso);
        g.fillStyle = rgb(mez([ 120, 82, 54 ], [ 70, 46, 32 ], t));
        g.fillRect(0, y, W, 1);
    }
    g.fillStyle = "rgb(84,56,38)";
    for (let y = piso + 4; y < H; y += 5) g.fillRect(0, y, W, 1);
    for (let y = piso; y < H; y += 5) for (let x = y / 5 % 2 * 17; x < W; x += 34) g.fillRect(x, y, 1, 5);
}

export function ventanaNoche(g, x, y, w, h, t, fuegos) {
    g.fillStyle = "rgb(60,40,30)";
    g.fillRect(x - 3, y - 3, w + 6, h + 6);
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    degradado(g, x, y, w, h, [ 16, 18, 44 ], [ 56, 40, 84 ], 4);
    estrellas(g, w, Math.round(h * .6), t, 5, 12);
    if (fuegos) fuegosArtificiales(g, fuegos, w + x * 2, h + y * 2, t, .02);
    for (let i = 0; i < w; i += 6) {
        const a = 8 + i * 7 % 13;
        g.fillStyle = "rgb(30,28,50)";
        g.fillRect(x + i, y + h - a, 6, a);
        g.fillStyle = "rgb(255,206,120)";
        if (i / 6 % 2) g.fillRect(x + i + 2, y + h - a + 3, 1, 1);
    }
    g.restore();
    g.fillStyle = "rgb(96,64,44)";
    g.fillRect(x + Math.floor(w / 2), y, 2, h);
    g.fillRect(x, y + Math.floor(h / 2), w, 2);
    g.fillStyle = "rgb(130,90,60)";
    g.fillRect(x - 4, y + h + 2, w + 8, 2);
}

export function arbolito(g, cx, pie, t) {
    const alto = 66;
    for (let j = 0; j < alto - 8; j++) {
        const piso = j % 14;
        const capa = Math.floor(j / 14);
        const hw = 4 + capa * 5 + piso * .9;
        const y = pie - 8 - (alto - 8) + j;
        for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) {
            const borde = x <= cx - hw + 1 || x >= cx + hw - 1;
            g.fillStyle = borde ? "rgb(30,72,46)" : (x + j) % 5 === 0 ? "rgb(70,140,80)" : x < cx ? "rgb(50,116,64)" : "rgb(40,96,56)";
            g.fillRect(x, y, 1, 1);
        }
    }
    g.fillStyle = "rgb(110,70,44)";
    g.fillRect(cx - 3, pie - 8, 6, 8);
    g.fillStyle = "rgb(140,40,40)";
    g.fillRect(cx - 7, pie - 4, 14, 4);
    for (let i = 0; i < 26; i++) {
        const j = 6 + i * 37 % (alto - 16);
        const capa = Math.floor(j / 14);
        const hw = 3 + capa * 5 + j % 14 * .8;
        const x = Math.round(cx + (i * 53 % 100 / 100 * 2 - 1) * hw);
        const y = pie - alto + j;
        const col = COLS[i % COLS.length];
        const on = (Math.floor(t / 500) + i) % 4 !== 0;
        g.fillStyle = on ? `rgb(${col})` : "rgb(60,60,60)";
        g.fillRect(x, y, 1, 1);
        if (on) brillo(g, x, y, col, .25, 3);
    }
    const sy = pie - alto - 2;
    g.fillStyle = "rgb(255,226,90)";
    g.fillRect(cx - 1, sy - 1, 3, 3);
    g.fillRect(cx, sy - 3, 1, 7);
    g.fillRect(cx - 3, sy, 7, 1);
    brillo(g, cx, sy, "255,220,120", .4, 8);
}

export function velita(g, x, piso, t) {
    g.fillStyle = "rgb(34,24,30)";
    g.fillRect(x - 1, piso - 10, 5, 10);
    g.fillStyle = "rgb(246,240,226)";
    g.fillRect(x, piso - 9, 3, 9);
    g.fillStyle = "rgb(214,206,190)";
    g.fillRect(x + 2, piso - 9, 1, 9);
    const l = Math.floor(t / 140) % 3;
    g.fillStyle = "rgb(255,200,90)";
    g.fillRect(x + 1, piso - 12 - (l === 1 ? 1 : 0), 1, 3);
    g.fillStyle = "rgb(255,250,210)";
    g.fillRect(x + 1, piso - 11, 1, 1);
    brillo(g, x + 1, piso - 11, "255,200,110", .35, 12);
}

const FIG_PESEBRE = [ [ "mula", 67, 41, 3 ], [ "buey", 87, 41, 2 ], [ "ovejas", 14, 52, 5 ], [ "pastor", 34, 43, 4 ], [ "jose", 56, 39, 6 ], [ "maria", 101, 39, 7 ], [ "nino", 80, 46, 10 ], [ "reyes", 118, 43, 9 ], [ "angel", 77, 7, 8 ] ];

export const PESEBRE_W = 168;

export const PESEBRE_H = 74;

export function pesebreGrande(g, x, y, etapa, t, noche = true) {
    if (!poner(g, "fiesta/pesebre_base.png", x, y)) return;
    for (const [n, fx, fy, desde] of FIG_PESEBRE) if (etapa >= desde) poner(g, `fiesta/pes_${n}.png`, x + fx, y + fy);
    const sx = x + 85, sy = y + 16;
    const b = Math.floor(t / 700) % 2 === 0;
    g.fillStyle = b ? "rgb(255,250,210)" : "rgb(255,226,120)";
    g.fillRect(sx - 1, sy - 1, 3, 3);
    g.fillRect(sx, sy - 3, 1, 7);
    g.fillRect(sx - 3, sy, 7, 1);
    g.fillStyle = "rgba(255,226,120,0.6)";
    for (let i = 1; i < 9; i++) g.fillRect(sx + 1 + i, sy + 1 + Math.floor(i / 2), 1, 1);
    if (noche) {
        brillo(g, sx, sy, "255,226,120", b ? .45 : .32, 10);
        brillo(g, x + 85, y + 50, "255,190,110", .25, 18);
        brillo(g, x + 99, y + 36, "255,210,110", .3, 6);
    }
}

export const PRECARGA = [ "fiesta/campana_0.png", "fiesta/campana_1.png", "fiesta/campana_2.png", "fiesta/uva.png", "fiesta/plato.png", "fiesta/tallo.png", "fiesta/regalo_rojo.png", "fiesta/regalo_rojo_abierto.png", "fiesta/tapa_roja.png", "fiesta/regalo_azul.png", "fiesta/regalo_azul_abierto.png", "fiesta/tapa_azul.png", "fiesta/casa_a.png", "fiesta/casa_b.png", "fiesta/casa_c.png", "fiesta/casa_d.png", "fiesta/casa_e.png", "fiesta/farol.png", "fiesta/anioviejo_grande.png", "fiesta/pajita.png", "fiesta/pie_ella.png", "fiesta/zapato_baozi.png", "fiesta/zapato_ella.png", "fiesta/maleta.png", "fiesta/pesebre_base.png", "fiesta/pes_buey.png", "fiesta/pes_mula.png", "fiesta/pes_pastor.png", "fiesta/pes_ovejas.png", "fiesta/pes_jose.png", "fiesta/pes_maria.png", "fiesta/pes_angel.png", "fiesta/pes_reyes.png", "fiesta/pes_nino.png" ];

export const ARTE_BARRIO = [ "fiesta/casa_a.png", "fiesta/casa_b.png", "fiesta/casa_c.png", "fiesta/casa_d.png", "fiesta/casa_e.png", "fiesta/farol.png" ];

export const todosListos = lista => lista.every(s => listo(img(s)));

const DIG = {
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

export function cartelAnio(g, x, y, anio) {
    const s = String(anio);
    g.fillStyle = "rgb(34,24,30)";
    g.fillRect(x - 2, y - 2, s.length * 4 + 3, 9);
    g.fillStyle = "rgb(246,238,222)";
    g.fillRect(x - 1, y - 1, s.length * 4 + 1, 7);
    g.fillStyle = "rgb(176,40,40)";
    [ ...s ].forEach((d, i) => (DIG[d] || []).forEach((fila, j) => {
        for (let k = 0; k < 3; k++) if (fila[k] === "1") g.fillRect(x + i * 4 + k, y + j, 1, 1);
    }));
}

export function reloj(g, cx, cy, horas, minutos) {
    const r = 9;
    for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
        const d = Math.hypot(x, y);
        if (d > r + 1.2) continue;
        g.fillStyle = d > r ? "rgb(34,24,30)" : d > r - 2 ? "rgb(150,100,60)" : "rgb(246,240,224)";
        g.fillRect(cx + x, cy + y, 1, 1);
    }
    g.fillStyle = "rgb(120,100,90)";
    for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        g.fillRect(Math.round(cx + Math.sin(a) * (r - 3)), Math.round(cy - Math.cos(a) * (r - 3)), 1, 1);
    }
    g.fillStyle = "rgb(34,24,30)";
    const ah = (horas % 12 + minutos / 60) / 12 * Math.PI * 2;
    const am = minutos / 60 * Math.PI * 2;
    for (let i = 0; i <= 4; i++) g.fillRect(Math.round(cx + Math.sin(ah) * i), Math.round(cy - Math.cos(ah) * i), 1, 1);
    g.fillStyle = "rgb(190,40,40)";
    for (let i = 0; i <= 6; i++) g.fillRect(Math.round(cx + Math.sin(am) * i), Math.round(cy - Math.cos(am) * i), 1, 1);
}