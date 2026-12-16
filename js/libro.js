import { glifo, spriteCara, itemsDelDia, htmlFotoArteDelDia, htmlStickersPagina } from "./render.js";

import { ANIMOS, fechaLegible, resumenDelDia, claveDelDiaLogico, preguntaDelDia } from "./diario.js";

import * as Personaje from "./personaje.js";

import { PAPELES, CINTAS, TINTAS, MAX_HOJA, limpiarEstilo } from "./estiloDiario.js";

const BAYER = [ [ 0, 8, 2, 10 ], [ 12, 4, 14, 6 ], [ 3, 11, 1, 9 ], [ 15, 7, 13, 5 ] ].map(f => f.map(v => v / 16));

const C = {
    TINTA: [ 46, 24, 28 ],
    MADERA: [ [ 84, 54, 38 ], [ 96, 62, 43 ], [ 104, 68, 47 ] ],
    VETA: [ 72, 45, 32 ],
    JUNTA: [ 40, 25, 19 ],
    CUERO: [ 122, 46, 50 ],
    CUERO_L: [ 150, 66, 66 ],
    CUERO_O: [ 88, 30, 36 ],
    PUNTADA: [ 196, 140, 120 ],
    ORO: [ 214, 172, 92 ],
    ORO_L: [ 246, 214, 140 ],
    ORO_O: [ 150, 108, 52 ],
    PAPEL: [ 250, 243, 228 ],
    PAPEL_S: [ 234, 222, 200 ],
    PAPEL_SS: [ 214, 198, 172 ],
    CANTO: [ [ 240, 230, 210 ], [ 212, 198, 174 ] ],
    LOMO: [ 160, 140, 116 ],
    RENGLON: [ 206, 216, 230 ],
    MARGEN: [ 238, 186, 186 ],
    CINTA: [ 184, 48, 64 ],
    CINTA_L: [ 220, 92, 100 ],
    CINTA_O: [ 126, 28, 42 ]
};

const mezcla = (a, b, t) => [ 0, 1, 2 ].map(i => Math.round(a[i] + (b[i] - a[i]) * t));

function azar(semilla) {
    let a = semilla >>> 0;
    return () => {
        a = a + 1831565813 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

class Arte {
    constructor(W, H) {
        this.W = W;
        this.H = H;
        this.d = new Uint8ClampedArray(W * H * 4);
    }
    px(x, y, c, a = 255) {
        if (x < 0 || y < 0 || x >= this.W || y >= this.H) return;
        const i = (y * this.W + x) * 4;
        this.d[i] = c[0];
        this.d[i + 1] = c[1];
        this.d[i + 2] = c[2];
        this.d[i + 3] = a;
    }
    get(x, y) {
        const i = (y * this.W + x) * 4;
        return [ this.d[i], this.d[i + 1], this.d[i + 2] ];
    }
    osc(x, y, f) {
        if (x < 0 || y < 0 || x >= this.W || y >= this.H) return;
        const i = (y * this.W + x) * 4;
        this.d[i] *= f;
        this.d[i + 1] *= f;
        this.d[i + 2] *= f;
    }
    trama(x, y, t) {
        return BAYER[(y % 4 + 4) % 4][(x % 4 + 4) % 4] < t;
    }
}

function escritorio(A, cx, cy) {
    const r = azar(7);
    const {W: W, H: H} = A;
    for (let y = 0; y < H; y++) {
        const base = y % 13 === 12 ? C.JUNTA : C.MADERA[Math.floor(y / 13) % 3];
        for (let x = 0; x < W; x++) A.px(x, y, base);
    }
    for (let k = 0, n = Math.floor(W * H / 55); k < n; k++) {
        const x = Math.floor(r() * W), y = Math.floor(r() * H);
        if (y % 13 === 0 || y % 13 === 12) continue;
        const L = 4 + Math.floor(r() * 14);
        for (let i = 0; i < L; i++) if ((y + Math.floor(i / 9)) % 13 !== 0 && (y + Math.floor(i / 9)) % 13 !== 12) A.px(x + i, y + Math.floor(i / 9), C.VETA);
    }
    const R = Math.hypot(W, H) * .55;
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const d = Math.hypot((x - cx) * .9, (y - cy) * 1.25) / R;
            const luz = 1 - Math.min(1, d) * .62;
            const q = Math.round(luz * 8) / 8 + (A.trama(x, y, luz * 8 % 1) ? 1 / 8 : 0);
            const f = Math.min(1.12, q + .08), oro = Math.max(0, .6 - d);
            const i = (y * W + x) * 4;
            A.d[i] = A.d[i] * f + 10 * oro;
            A.d[i + 1] = A.d[i + 1] * f + 6 * oro;
            A.d[i + 2] = A.d[i + 2] * f;
        }
    }
}

export function dibujarLibro(W, H, {izq: izqHojas = 3, der: derHojas = 3} = {}) {
    const A = new Arte(W, H);
    const mt = Math.max(14, Math.floor(H / 12));
    const mb = Math.max(12, Math.floor(H / 15));
    let CW = Math.min(W - 2 * Math.max(16, Math.floor(W / 22)), 380);
    CW -= CW % 2;
    const CH = H - mt - mb;
    const cx = Math.floor(W / 2);
    const x0c = cx - CW / 2, x1c = cx + CW / 2 - 1, y0c = mt, y1c = mt + CH - 1;
    escritorio(A, cx, Math.floor((y0c + y1c) / 2));
    const grosor = 3;
    for (let y = y0c + 3; y < y1c + grosor + 6; y++) {
        for (let x = x0c + 3; x < x1c + 6; x++) {
            const dx = Math.max(0, x - x1c), dy = Math.max(0, y - (y1c + grosor));
            const t = dx === 0 && dy === 0 ? .5 : .45 - .08 * (dx + dy);
            if (t > 0 && A.trama(x, y, .8)) A.osc(x, y, 1 - t);
        }
    }
    for (let y = y1c - 1; y < y1c + grosor + 1; y++) for (let x = x0c + 1; x < x1c; x++) A.px(x, y, y < y1c + grosor ? C.CUERO_O : C.TINTA);
    for (let x = x0c + 2; x < x1c - 1; x++) A.px(x, y1c + 1, mezcla(C.CUERO_O, C.CUERO, .4));
    for (let y = y0c; y <= y1c; y++) {
        for (let x = x0c; x <= x1c; x++) {
            const ex = Math.min(x - x0c, x1c - x), ey = Math.min(y - y0c, y1c - y);
            if (ex + ey < 2) continue;
            let c = C.CUERO;
            if (ex === 0 || ey === 0 || ex + ey === 2) c = C.TINTA; else if (y - y0c === 1) c = C.CUERO_L; else if (ex === 1) c = x < cx ? C.CUERO_L : C.CUERO_O; else if (y1c - y === 1) c = C.CUERO_O;
            if (c === C.CUERO && (x * 7 + y * 13) % 11 === 0) c = mezcla(C.CUERO, C.CUERO_O, .5);
            A.px(x, y, c);
        }
    }
    for (let x = x0c + 4; x < x1c - 3; x++) if (x % 3) {
        A.px(x, y0c + 2, C.PUNTADA);
        A.px(x, y1c - 2, mezcla(C.PUNTADA, C.CUERO_O, .35));
    }
    for (let y = y0c + 4; y < y1c - 3; y++) if (y % 3) {
        A.px(x0c + 2, y, C.PUNTADA);
        A.px(x1c - 2, y, mezcla(C.PUNTADA, C.CUERO_O, .25));
    }
    const STACK = 5, lado = 4 + STACK;
    const xL0 = x0c + lado, xR1 = x1c - lado, yT = y0c + 6, yB = y1c - 3 - STACK;
    const anchoH = Math.floor((xR1 - xL0) / 2);
    const dist = x => x < cx ? cx - 1 - x : x - cx;
    const dipA = x => Math.round(4.4 * Math.max(0, 1 - dist(x) / (anchoH * .42)) ** 2.4);
    const dipB = x => Math.round(2.4 * Math.max(0, 1 - dist(x) / (anchoH * .3)) ** 2.4);
    for (const [ladoI, hojas0] of [ [ 0, izqHojas ], [ 1, derHojas ] ]) {
        const hojas = Math.max(1, Math.min(STACK, hojas0));
        for (let k = hojas; k >= 1; k--) {
            const c = C.CANTO[k % 2];
            const xs0 = ladoI === 0 ? xL0 - k : cx + 1, xs1 = ladoI === 0 ? cx - 2 : xR1 + k;
            const xe = ladoI === 0 ? xL0 - k : xR1 + k;
            for (let x = xs0; x <= xs1; x++) {
                const yb = yB - dipB(x) + k;
                A.px(x, yb, c);
                if (k === hojas) A.px(x, yb + 1, mezcla(C.CUERO_O, C.TINTA, .3));
            }
            for (let y = yT + 3 + k; y <= yB + k; y++) A.px(xe, y, c);
            A.px(xe, yB + k + 1, mezcla(c, C.TINTA, .3));
        }
    }
    const r = azar(3);
    for (let x = xL0; x <= xR1; x++) {
        const top = yT + dipA(x), bot = yB - dipB(x), d = dist(x);
        for (let y = top; y <= bot; y++) {
            let c = C.PAPEL;
            if (d < 30) {
                const t = (1 - d / 30) ** 1.8;
                if (A.trama(x, y, t * 1.15)) c = C.PAPEL_S;
                if (d < 9 && A.trama(x, y, (1 - d / 9) ** 1.3)) c = C.PAPEL_SS;
                if (d < 2) c = mezcla(C.PAPEL_SS, C.LOMO, d === 0 ? .55 : .2);
            }
            const e = Math.min(x - xL0, xR1 - x);
            if (e < 4 && A.trama(x, y, .4 * (1 - e / 4))) c = C.PAPEL_S;
            if (y - top < 2 && c === C.PAPEL && A.trama(x, y, .3)) c = C.PAPEL_S;
            A.px(x, y, c);
        }
        A.px(x, top, mezcla(C.PAPEL_S, C.PAPEL_SS, .5));
        A.px(x, bot, C.PAPEL_SS);
    }
    for (let k = 0, n = Math.floor((xR1 - xL0) * (yB - yT) / 120); k < n; k++) {
        const x = xL0 + 3 + Math.floor(r() * (xR1 - xL0 - 6)), y = yT + 7 + Math.floor(r() * (yB - yT - 12));
        if (dist(x) > 10) A.px(x, y, mezcla(C.PAPEL, C.PAPEL_S, .75));
    }
    for (let y = yT + 6; y < yB - 3; y++) {
        A.px(cx - 1, y, mezcla(C.LOMO, C.PAPEL_SS, .3));
        A.px(cx, y, mezcla(C.LOMO, C.TINTA, .25));
    }
    for (let y = y0c + 2; y < yT + 6; y++) {
        [ cx - 2, cx - 1, cx, cx + 1 ].forEach((x, k) => A.px(x, y, (y + k) % 2 ? [ 232, 206, 156 ] : [ 176, 52, 64 ]));
        if (y < yT + 5) {
            A.px(cx - 3, y, C.TINTA);
            A.px(cx + 2, y, C.TINTA);
        }
    }
    const xr0 = cx + 1, renglon0 = yT + 30, PASO = 10;
    for (let y = renglon0; y < yB - 8; y += PASO) {
        for (let x = xr0 + 9; x < xR1 - 5; x++) {
            const g = A.get(x, y);
            const papel = g[0] === C.PAPEL[0] && g[1] === C.PAPEL[1];
            A.px(x, y, mezcla(g, C.RENGLON, papel ? .75 : .5));
        }
    }
    const xm = xr0 + 17;
    for (let y = yT + dipA(xm) + 2; y < yB - dipB(xm) - 1; y++) A.px(xm, y, mezcla(A.get(xm, y), C.MARGEN, .8));
    const n = 12;
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) A.px(xR1 - j, yB - i, (xR1 - j + yB - i) % 2 ? C.CANTO[0] : C.CANTO[1]);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i + j <= n - 1) A.px(xR1 - (n - 1) + i, yB - (n - 1) + j, mezcla([ 252, 247, 236 ], [ 218, 204, 180 ], ((i + j) / (n - 1)) ** .8));
    for (let k = 0; k < n; k++) A.px(xR1 - (n - 1) + k, yB - k, mezcla(C.PAPEL_SS, C.TINTA, .12));
    for (let k = 1; k < n; k++) A.px(xR1 - (n - 1) + k, yB - (n - 1) + (n - k), mezcla(C.CANTO[1], C.TINTA, .2));
    const ycol = y1c + grosor + mb - 3;
    const pts = [];
    for (let x = cx + 1, y = yB - 20; y < ycol; ) {
        pts.push([ Math.round(x), y ]);
        if (y < yB - 1) {
            x += .42;
            y += 1;
        } else if (y < y1c + grosor) {
            x += .15;
            y += 1;
        } else y += 1;
    }
    for (const [px, py] of pts) {
        const sobre = py < yB;
        if (sobre) A.px(px + 3, py + 1, mezcla(A.get(Math.min(W - 1, px + 3), Math.min(H - 1, py + 1)), C.TINTA, .16));
        [ C.CINTA_L, C.CINTA, C.CINTA_O ].forEach((c, k) => A.px(px + k, py, c));
        if (!sobre) {
            A.px(px - 1, py, C.TINTA);
            A.px(px + 3, py, C.TINTA);
        }
    }
    const [fx, fy] = pts[pts.length - 1];
    A.px(fx, fy + 1, C.TINTA);
    A.px(fx + 2, fy + 1, C.TINTA);
    A.px(fx + 1, fy, C.TINTA);
    A.px(fx + 1, fy - 1, C.CINTA_O);
    const esquinero = (x, y, sx, sy) => {
        for (let i = 0; i < 7; i++) for (let j = 0; j < 7 - i; j++) A.px(x + sx * i, y + sy * j, i === 0 || j === 0 || i + j === 6 ? C.ORO_O : i === 1 || j === 1 ? C.ORO_L : C.ORO);
    };
    esquinero(x0c, y0c, 1, 1);
    esquinero(x1c, y0c, -1, 1);
    esquinero(x0c, y1c, 1, -1);
    esquinero(x1c, y1c, -1, -1);
    const lay = {
        W: W,
        H: H,
        tapa: [ x0c, y0c, x1c, y1c ],
        izq: [ xL0, yT, cx - 2, yB ],
        der: [ cx + 1, yT, xR1, yB ],
        renglon0: renglon0,
        paso: PASO,
        margen: xm
    };
    return {
        datos: new ImageData(A.d, W, H),
        lay: lay
    };
}

function recortePapel(datos, [x0, y0, x1, y1]) {
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    const out = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const si = ((y0 + j) * datos.width + x0 + i) * 4, di = (j * w + i) * 4;
        const r = datos.data[si], g = datos.data[si + 1], b = datos.data[si + 2];
        out.data[di] = r;
        out.data[di + 1] = g;
        out.data[di + 2] = b;
        out.data[di + 3] = r - g > 45 || r + g + b < 330 ? 0 : 255;
    }
    x.putImageData(out, 0, 0);
    return c.toDataURL();
}

const cacheDibujo = new Map;

function dibujo(W, H, izq, der) {
    const k = `${W}x${H}:${izq}:${der}`;
    if (!cacheDibujo.has(k)) {
        if (cacheDibujo.size > 12) cacheDibujo.clear();
        const d = dibujarLibro(W, H, {
            izq: izq,
            der: der
        });
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        c.getContext("2d").putImageData(d.datos, 0, 0);
        d.url = c.toDataURL();
        d.papelIzq = recortePapel(d.datos, d.lay.izq);
        d.papelDer = recortePapel(d.datos, d.lay.der);
        cacheDibujo.set(k, d);
    }
    return cacheDibujo.get(k);
}

let cintaUrl = null;

function cintaWashi() {
    if (cintaUrl) return cintaUrl;
    const c = document.createElement("canvas");
    c.width = 30;
    c.height = 9;
    const x = c.getContext("2d");
    const im = x.createImageData(30, 9);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 30; i++) {
        const k = (j * 30 + i) * 4;
        const col = j === 0 ? [ 236, 150, 172 ] : Math.floor((i + j) / 3) % 2 ? [ 250, 196, 210 ] : [ 244, 170, 190 ];
        im.data.set([ ...col, (i === 0 || i === 29) && j % 2 ? 0 : 210 ], k);
    }
    x.putImageData(im, 0, 0);
    return cintaUrl = c.toDataURL();
}

export function medidas(w, h) {
    const s = h >= 560 && w >= 1100 ? 3 : 2;
    return {
        s: s,
        W: Math.max(240, Math.floor(w / s)),
        H: Math.max(140, Math.floor(h / s))
    };
}

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const DIAS_LARGOS = [ "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY" ];

const MESES_LARGOS = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];

const fechaDe = clave => {
    const [y, m, d] = clave.split("-").map(Number);
    return new Date(y, m - 1, d);
};

const horaDe = t => {
    if (!t) return "";
    const f = new Date(t);
    let h = f.getHours();
    const am = h < 12;
    h = h % 12 || 12;
    return `${h}:${String(f.getMinutes()).padStart(2, "0")} ${am ? "am" : "pm"}`;
};

const animoDe = id => ANIMOS.find(a => a.id === id) || null;

function cara(ojo, boca, tam, s) {
    return `<span class="animo-cara libro-cara" style="width:${tam * s}px;height:${tam * s}px">${spriteCara(ojo, boca)}</span>`;
}

function medidasPolaroid(L) {
    const [lx0, ly0, lx1, ly1] = L.izq;
    const pw = lx1 - lx0, ph = ly1 - ly0;
    const fotoW = Math.max(60, Math.min(112, pw - 18, Math.floor((ph - 66) / .75)));
    const fotoH = Math.round(fotoW * .75);
    const polW = fotoW + 10, polH = fotoH + 22;
    return {
        pw: pw,
        ph: ph,
        fotoW: fotoW,
        fotoH: fotoH,
        polW: polW,
        polH: polH,
        polX: Math.round((pw - polW) / 2) - 2,
        polY: 13
    };
}

function pieDeFoto(item) {
    if (!item) return "";
    if (item.tipo === "baozi") return `${Personaje.nombre()} · ${horaDe(FOTO_T.get(item.dataUrl)) || "this day"}`;
    if (item.tipo === "mapa") return "Our day's map";
    if (item.tipo === "final") return "♥";
    return horaDe(item.t) || "";
}

const FOTO_T = new Map;

function htmlFoto(item, M, s) {
    if (!item) return "";
    if (item.tipo === "baozi") {
        const ox = Math.max(0, Math.round((136 - M.fotoW) / 2)), oy = Math.max(0, Math.round((102 - M.fotoH) / 2));
        return `<img class="libro-foto-img pixel" src="${item.dataUrl}" alt="" draggable="false" style="left:${-ox * s}px;top:${-oy * s}px;width:${136 * s}px;height:${102 * s}px">`;
    }
    const lisa = item.filtro && item.filtro !== "pixel";
    return `<img class="libro-foto-img cubre ${lisa ? "" : "pixel"}" src="${item.dataUrl}" alt="" draggable="false">`;
}

function capaPapel(st) {
    const p = PAPELES.find(x => x.id === st.papel);
    return p ? `<i class="libro-papel papel-${p.id}" style="background:${p.color}"></i>` : "";
}

function capaStickersHoja(lado, st, L, s, o) {
    const [x0, y0, x1, y1] = L[lado];
    const w = (x1 - x0 + 1) * s, h = (y1 - y0 + 1) * s;
    const deco = o.deco || null;
    const lista = (st.hoja || []).map((x, i) => [ x, i ]).filter(([x]) => x.lado === lado);
    if (!lista.length && !deco) return "";
    return `<div class="libro-hoja-stickers ${deco ? "editando" : ""}" data-lado="${lado}" aria-hidden="true">${lista.map(([x, i]) => {
        const html = o.htmlSticker ? o.htmlSticker(x.id) : "";
        if (!html) return "";
        const t = Math.round(x.s * w);
        return `<div class="sticker-pagina hs ${deco && deco.elegido === i ? "elegido" : ""}" data-hs="${i}" style="left:${Math.round(x.x * w)}px;top:${Math.round(x.y * h)}px;width:${t}px;height:${t}px;transform:translate(-50%,-50%) rotate(${x.r}deg)">${html}</div>`;
    }).join("")}</div>`;
}

const tintaDe = st => st.tinta || (st.papel === "noche" ? "blanca" : "");

function hojaIzq(e, L, s, o, {escribir: escribir = null} = {}) {
    const M = medidasPolaroid(L);
    const items = escribir ? escribir.items : itemsDelDia(e.fecha);
    const i = Math.min(o.indice || 0, Math.max(0, items.length - 1));
    const item = items[i] || null;
    const st = !escribir && o.estilo || e && e.estilo || {};
    const cinta = st.cinta && st.cinta !== "def" ? `<span class="libro-cinta cinta-${esc(st.cinta)}" style="left:${(M.polW / 2 - 15) * s}px;width:${30 * s}px;height:${9 * s}px"></span>` : `<img class="libro-cinta" src="${cintaWashi()}" alt="" style="left:${(M.polW / 2 - 15) * s}px;width:${30 * s}px;height:${9 * s}px">`;
    const sinFoto = escribir ? `<div class="libro-foto-cara" id="escribir-personaje">${escribir.cara}</div>` : `<div class="libro-foto-arte">${htmlFotoArteDelDia(e)}</div>`;
    const stickers = !escribir && st.stickers && st.stickers.length && o.htmlSticker ? `<div class="libro-stickers" style="transform:scale(${M.polW * s / 160})">${htmlStickersPagina(st.stickers, o.htmlSticker)}</div>` : "";
    const contador = items.length > 1 ? `<span class="libro-contador">${i + 1}/${items.length}</span>` : "";
    let nota = "";
    if (escribir) {
        nota = `<div class="libro-pregunta-animo" style="top:${(M.polY + M.polH + 6) * s}px;left:${M.polX * s}px;width:${M.polW * s}px">How was today?</div>\n      <div class="fila-animos libro-animos" role="radiogroup" aria-label="How was today?" style="top:${(M.polY + M.polH + 14) * s}px;left:${(M.polX - 8) * s}px;width:${(M.polW + 16) * s}px">${ANIMOS.map(x => `<button class="boton-animo ${x.id === escribir.animo ? "elegido" : ""}" type="button" data-animo="${x.id}" role="radio" aria-checked="${x.id === escribir.animo}" aria-label="${x.nombre}">${cara(x.ojo, x.boca, M.pw < 140 ? 10 : 12, s)}<span class="animo-nombre">${x.nombre}</span></button>`).join("")}</div>`;
    } else {
        const dice = resumenDelDia(e, o.lugaresDelDia ? o.lugaresDelDia(e.fecha) : 0);
        const alto = Math.max(11 * s + 2, (M.ph - 15 - (M.polY + M.polH + 7)) * s);
        const lineas = Math.max(1, Math.floor(alto / 16));
        nota = `<div class="libro-dice" style="top:${(M.polY + M.polH + 7) * s}px;left:${(M.polX + 3) * s}px;width:${(M.polW - 3) * s}px;max-height:${alto}px">${cara("ojo_especial_enamorado.png", "boca_base_feliz.png", 11, s)}<span class="libro-dice-texto" data-sin-nombre style="-webkit-line-clamp:${lineas}">“${esc(dice)}”</span></div>`;
    }
    return `\n    ${escribir ? "" : capaPapel(st)}\n    <div class="libro-polaroid ${item ? "" : "sin-foto"}" data-libro-foto style="left:${M.polX * s}px;top:${M.polY * s}px;width:${M.polW * s}px;height:${M.polH * s}px${!escribir && st.giro ? `;transform:rotate(${st.giro}deg)` : ""}">\n      <div class="libro-foto" style="left:${5 * s}px;top:${5 * s}px;width:${M.fotoW * s}px;height:${M.fotoH * s}px">${item ? htmlFoto(item, M, s) : sinFoto}${contador}</div>\n      <div class="libro-pie" style="top:${(5 + M.fotoH + 4) * s}px">${esc(escribir ? "Today" : pieDeFoto(item))}</div>\n      ${cinta}${stickers}\n    </div>\n    ${nota}\n    ${o.pagina ? `<div class="libro-num" style="left:${7 * s}px;top:${(M.ph - 12) * s}px">${o.pagina}</div>` : ""}\n    ${escribir ? "" : capaStickersHoja("izq", st, L, s, o)}`;
}

function cosasDelDia(e, o) {
    const cosas = [];
    for (const id of e.lugares || []) cosas.push([ "pin", o.nombreLugar ? o.nombreLugar(id) : id, null ]);
    const pasos = e.pasos || 0;
    if (pasos > 0) cosas.push([ "pie", `${pasos.toLocaleString("en-US")} steps`, null, pasos.toLocaleString("en-US") ]);
    for (const id of e.cartas || []) {
        const c = o.buscarCarta ? o.buscarCarta(id) : null;
        if (c) cosas.push([ "corazon", c.titulo, `data-leer-carta="${esc(c.id)}"`, "Letter" ]);
    }
    if (o.videoDe && o.videoDe(e.fecha)) cosas.push([ "camara", "Our video ♥", `data-ver-video="1"`, "Our video ♥" ]);
    const p = o.preguntaDe ? o.preguntaDe(e.fecha) : null;
    if (p) cosas.push([ "burbuja", p.respuesta ? `${p.texto} — ${p.respuesta}` : p.texto, `data-ver-pregunta="1"`, "Question" ]);
    for (const h of (e.hitos || []).slice(-2)) cosas.push([ "estrella", h, null, h.replace(/^Bought: /, "") ]);
    return cosas;
}

function hojaDer(e, L, s, o, {escribir: escribir = null} = {}) {
    const [rx0, ry0, rx1, ry1] = L.der;
    const tx = L.margen + 5 - rx0;
    const ancho = rx1 - rx0;
    const chico = ancho < 150;
    const lh = L.paso * s;
    const f = fechaDe(e.fecha);
    const cab = `<div class="libro-semana" style="left:${tx * s}px;top:${9 * s}px">${DIAS_LARGOS[f.getDay()]}</div>\n      <div class="libro-fecha ${chico ? "chica" : ""}" style="left:${tx * s}px;top:${13 * s}px">${MESES_LARGOS[f.getMonth()]} ${f.getDate()}</div>`;
    const nLineas = Math.floor((ry1 - 8 - L.renglon0) / L.paso) + 1;
    const yR = y => (y - ry0) * s;
    if (escribir) {
        const yTexto = L.renglon0 + 2 * L.paso;
        return `${cab}\n      <div class="libro-animo-escribir" style="left:${(ancho - 34) * s}px;top:${3 * s}px;width:${30 * s}px">${escribir.caraGrande}</div>\n      <div class="libro-pregunta" style="left:${tx * s}px;top:${yR(L.renglon0 + L.paso) - lh + 3}px;width:${(ancho - 8 - tx) * s}px;line-height:${lh}px">${esc(escribir.pregunta)}</div>\n      <textarea id="texto-hoy" class="libro-textarea ${chico ? "chico" : ""}" maxlength="400" placeholder="A few words about today…" data-sin-nombre style="left:${tx * s}px;top:${yR(yTexto) - lh + 3}px;width:${(ancho - 8 - tx) * s}px;height:${(nLineas - 3) * lh}px;line-height:${lh}px">${esc(escribir.texto)}</textarea>\n      <button class="libro-sello" id="btn-guardar-hoy" type="button" style="left:${(ancho - (chico ? 46 : 52)) * s}px;top:${(ry1 - ry0 - 22) * s}px;height:${13 * s}px">${glifo("check")} SAVE</button>`;
    }
    const st = o.estilo || e.estilo || {};
    const a = animoDe(e.animo);
    const animo = a ? `<div class="libro-animo" style="left:${(ancho - 36) * s}px;top:${5 * s}px;width:${30 * s}px">${cara(a.ojo, a.boca, 15, s)}<span>${esc(a.nombre)}</span></div>` : "";
    const cosas = cosasDelDia(e, o);
    const filas = chico ? Math.ceil(cosas.length / 2) : cosas.length;
    const libres = nLineas - 2;
    const filasCosas = Math.min(filas, Math.max(1, libres - (e.texto ? 3 : 0)));
    const yCosas = L.renglon0 + L.paso * (nLineas - filasCosas - (chico ? 2 : 1));
    const yTexto = L.renglon0 + L.paso;
    const texto = e.texto ? `<div class="libro-texto ${chico ? "chico" : ""}" data-sin-nombre style="left:${tx * s}px;top:${yR(yTexto) - lh + 3}px;width:${(ancho - 8 - tx) * s}px;max-height:${Math.max(lh, (yCosas - yTexto) * s)}px;line-height:${lh}px">${esc(e.texto)}</div>` : `<div class="libro-texto vacio" style="left:${tx * s}px;top:${yR(yTexto) - lh + 3}px;line-height:${lh}px">${e.fecha === claveDelDiaLogico() ? "Nothing written yet…" : "No words this day."}</div>`;
    const lista = cosas.length ? `<div class="libro-cosas ${chico ? "dos" : ""}" style="left:${tx * s}px;top:${yR(yCosas) + 3}px;width:${(ancho - 6 - tx) * s}px;max-height:${filasCosas * lh}px;line-height:${lh}px">${cosas.map(([g, largo, attr, corto]) => `<${attr ? 'button type="button"' : "div"} class="libro-cosa" ${attr || ""}>${glifo(g)}<span>${esc(chico && corto ? corto : largo)}</span></${attr ? "button" : "div"}>`).join("")}</div>` : "";
    const tinta = tintaDe(st);
    return `${capaPapel(st)}<div class="libro-tinta ${tinta ? `tinta-${esc(tinta)}` : ""}">${cab}${animo}${texto}${lista}\n      ${o.pagina ? `<div class="libro-num" style="left:${(ancho - 26) * s}px;top:${(ry1 - ry0 - 12) * s}px">${o.pagina + 1}</div>` : ""}</div>\n      ${capaStickersHoja("der", st, L, s, o)}`;
}

function capaHoja(lado, L, s, html) {
    const [x0, y0, x1, y1] = L[lado];
    const d = document.createElement("div");
    d.className = `lb-hoja lb-hoja-${lado}`;
    d.style.cssText = `left:${x0 * s}px;top:${y0 * s}px;width:${(x1 - x0 + 1) * s}px;height:${(y1 - y0 + 1) * s}px`;
    d.innerHTML = html;
    return d;
}

let abierto = null;

export function abrirLibro(raizApp, dia, o) {
    cerrarLibro();
    const capa = document.createElement("div");
    capa.className = "libro-capa";
    capa.setAttribute("role", "dialog");
    capa.setAttribute("aria-label", "Diary");
    raizApp.appendChild(capa);
    const st = {
        dia: dia,
        indice: 0,
        girando: false
    };
    abierto = {
        capa: capa,
        st: st
    };
    if (o.fotoT) FOTO_T.clear();
    const pintar = () => {
        const dias = o.dias();
        const i = Math.max(0, dias.indexOf(st.dia));
        const r = capa.getBoundingClientRect();
        const {s: s, W: W, H: H} = medidas(r.width, r.height);
        const izq = 1 + Math.min(4, Math.floor(i / 6)), der = 1 + Math.min(4, Math.floor((dias.length - 1 - i) / 6));
        const D = dibujo(W, H, izq, der);
        const L = D.lay;
        const e = o.entrada(st.dia);
        if (!e) return;
        if (o.fotoT) for (const it of itemsDelDia(e.fecha)) if (it.tipo === "baozi") FOTO_T.set(it.dataUrl, o.fotoT(e.fecha));
        const op = {
            ...o,
            indice: st.indice,
            pagina: 1 + 2 * i,
            deco: st.deco,
            estilo: st.deco ? st.deco.estilo : null
        };
        capa.classList.toggle("decorando", !!st.deco);
        capa.innerHTML = `<div class="libro-escena" style="width:${W * s}px;height:${H * s}px">\n          <img class="libro-marco" src="${D.url}" alt="" draggable="false" style="width:${W * s}px;height:${H * s}px">\n        </div>`;
        const escena = capa.querySelector(".libro-escena");
        escena.appendChild(capaHoja("izq", L, s, hojaIzq(e, L, s, op)));
        escena.appendChild(capaHoja("der", L, s, hojaDer(e, L, s, op)));
        const [cx0, cy0, cx1, cy1] = L.tapa;
        const alto = Math.max(26, cy0 * s - 12);
        abierto.L = L;
        abierto.s = s;
        abierto.D = D;
        abierto.e = e;
        if (st.deco) {
            pintarDeco(escena, {
                cx0: cx0,
                cx1: cx1,
                W: W,
                s: s,
                alto: alto
            });
            return;
        }
        escena.insertAdjacentHTML("beforeend", `\n          <button class="libro-btn" type="button" data-libro="cerrar" style="left:${cx0 * s}px;top:6px;height:${alto}px">${glifo("atras")} Diary</button>\n          <button class="libro-btn" type="button" data-libro="escribir" style="right:${(W - 1 - cx1) * s + 108}px;top:6px;height:${alto}px">✎ Write</button>\n          <button class="libro-btn" type="button" data-libro="decorar" style="right:${(W - 1 - cx1) * s}px;top:6px;height:${alto}px">✿ Decorate</button>\n          ${i > 0 ? `<button class="libro-flecha" type="button" data-libro="atras" aria-label="Previous day" style="left:${cx0 * s / 2 - 12}px;top:${(cy0 + cy1) / 2 * s - 18}px">${glifo("izq")}</button>` : ""}\n          ${i < dias.length - 1 ? `<button class="libro-flecha" type="button" data-libro="adelante" aria-label="Next day" style="left:${cx1 * s + (W - cx1) * s / 2 - 12}px;top:${(cy0 + cy1) / 2 * s - 18}px">${glifo("der")}</button>` : ""}`);
        const t = escena.querySelector(".libro-texto");
        if (t && t.scrollHeight > t.clientHeight + 2) t.classList.add("con-mas");
        abierto.L = L;
        abierto.s = s;
        abierto.D = D;
        abierto.e = e;
    };
    const catalogo = () => o.catalogo ? o.catalogo() : {
        stickers: [],
        grupos: []
    };
    const copia = x => JSON.parse(JSON.stringify(x));
    const pasarAlLibro = (estilo, L, s) => {
        const viejos = estilo.stickers || [];
        if (!viejos.length) return estilo;
        const M = medidasPolaroid(L);
        const [x0, y0, x1, y1] = L.izq;
        const w = (x1 - x0 + 1) * s, h = (y1 - y0 + 1) * s, k = M.polW * s / 160;
        const hoja = [ ...estilo.hoja || [] ];
        for (const v of viejos) hoja.push({
            id: v.id,
            lado: "izq",
            x: (M.polX * s + v.x * k) / w,
            y: (M.polY * s + v.y * k) / h,
            s: v.s * k / w,
            r: v.r || 0
        });
        return {
            ...estilo,
            stickers: [],
            hoja: hoja.slice(0, MAX_HOJA)
        };
    };
    const empezarDeco = () => {
        const e = o.entrada(st.dia);
        if (!e || !abierto.L) return;
        const base = copia(e.estilo || {});
        st.deco = {
            estilo: pasarAlLibro({
                papel: null,
                cinta: null,
                tinta: null,
                giro: null,
                stickers: [],
                hoja: [],
                ...base
            }, abierto.L, abierto.s),
            historia: [],
            elegido: null,
            pestana: "stickers",
            grupo: null,
            cajon: true
        };
        if (o.sonar) o.sonar("tocar");
        pintar();
    };
    const guardarDeco = () => {
        const limpio = limpiarEstilo(st.deco.estilo);
        st.deco = null;
        if (o.alGuardarEstilo) o.alGuardarEstilo(st.dia, limpio);
        pintar();
    };
    const recordar = () => {
        const d = st.deco;
        d.historia.push(copia(d.estilo));
        if (d.historia.length > 40) d.historia.shift();
    };
    const muestraCinta = id => `<i class="libro-cinta-muestra cinta-${id}"></i>`;
    const htmlCajon = () => {
        const d = st.deco;
        const ocultar = `<button class="libro-chip libro-chip-ocultar" type="button" data-deco="ocultar">▾ Hide</button>`;
        if (d.pestana === "stickers") {
            const cat = catalogo();
            const grupo = d.grupo && cat.grupos.some(g => g.id === d.grupo) ? d.grupo : cat.grupos[0] && cat.grupos[0].id;
            d.grupo = grupo;
            const lista = cat.stickers.filter(x => x.grupo === grupo);
            const lleno = d.estilo.hoja.length >= MAX_HOJA;
            return `<div class="libro-cajon-fila">${cat.grupos.map(g => `<button type="button" class="grupo-decorar ${g.id === grupo ? "activo" : ""}" data-deco-grupo="${esc(g.id)}">${g.html}</button>`).join("")}${ocultar}</div>\n              ${lleno ? `<div class="libro-cajon-aviso">That's ${MAX_HOJA} stickers — the pages are full! Remove one to add another.</div>` : `<div class="libro-cajon-grilla">${lista.map(x => `<button type="button" class="celda-sticker" data-deco-poner="${esc(x.id)}" aria-label="${esc(x.nombre || x.id)}">${x.html}</button>`).join("")}</div>`}`;
        }
        const chip = (attr, val, on, html) => `<button type="button" class="libro-chip ${on ? "on" : ""}" ${attr}="${val}">${html}</button>`;
        if (d.pestana === "papel") {
            const giros = [ [ -2, "⟲ Tilt left" ], [ 0, "Straight" ], [ 2, "⟳ Tilt right" ] ];
            return `<div class="libro-cajon-fila">${chip("data-deco-papel", "", !d.estilo.papel, `<i class="libro-muestra" style="background:rgb(244,236,218)"></i>Default`)}${PAPELES.map(p => chip("data-deco-papel", p.id, d.estilo.papel === p.id, `<i class="libro-muestra" style="background:${p.color}"></i>${esc(p.nombre)}`)).join("")}${ocultar}</div>\n              <div class="libro-cajon-fila"><span class="libro-cajon-etiqueta">Photo</span>${giros.map(([g, n]) => chip("data-deco-giro", g, (d.estilo.giro || 0) === g, n)).join("")}</div>`;
        }
        if (d.pestana === "cinta") return `<div class="libro-cajon-fila">${chip("data-deco-cinta", "", !d.estilo.cinta, `${muestraCinta("def")}Default`)}${CINTAS.map(c => chip("data-deco-cinta", c.id, d.estilo.cinta === c.id, `${muestraCinta(c.id)}${esc(c.nombre)}`)).join("")}${ocultar}</div>`;
        return `<div class="libro-cajon-fila">${chip("data-deco-tinta", "", !d.estilo.tinta, `<i class="libro-muestra" style="background:rgb(52,40,48)"></i>Default`)}${TINTAS.map(t => chip("data-deco-tinta", t.id, d.estilo.tinta === t.id, `<i class="libro-muestra" style="background:${t.color}"></i>${esc(t.nombre)}`)).join("")}${ocultar}</div>`;
    };
    function pintarDeco(escena, {cx0: cx0, cx1: cx1, W: W, s: s, alto: alto}) {
        const d = st.deco;
        const tabs = [ [ "stickers", "✿ Stickers" ], [ "papel", "Paper" ], [ "cinta", "Tape" ], [ "tinta", "Ink" ] ];
        escena.insertAdjacentHTML("beforeend", `<div class="libro-deco-barra" style="left:${cx0 * s}px;right:${(W - 1 - cx1) * s}px;top:6px;height:${alto}px">\n            ${tabs.map(([id, n]) => `<button class="libro-btn ${d.pestana === id && d.cajon ? "on" : ""}" type="button" data-deco-tab="${id}">${n}</button>`).join("")}\n            <span class="libro-deco-esp"></span>\n            <button class="libro-btn" type="button" data-deco="deshacer" ${d.historia.length ? "" : "disabled"}>↶ Undo</button>\n            <button class="libro-btn libro-btn-listo" type="button" data-deco="listo">${glifo("check")} Done</button>\n          </div>`);
        if (d.cajon) capa.insertAdjacentHTML("beforeend", `<div class="libro-cajon libro-cajon-${d.pestana}">${htmlCajon()}</div>`);
        const el = d.elegido != null ? escena.querySelector(`.hs[data-hs="${d.elegido}"]`) : null;
        if (el) {
            const r = el.getBoundingClientRect(), rc = capa.getBoundingClientRect();
            const ancho = 5 * 30;
            const x = Math.max(4, Math.min(rc.width - ancho - 4, r.left - rc.left + r.width / 2 - ancho / 2));
            let y = r.top - rc.top - 36;
            if (y < alto + 12) y = r.bottom - rc.top + 6;
            capa.insertAdjacentHTML("beforeend", `<div class="libro-manijas" style="left:${x}px;top:${y}px">\n              <button type="button" data-deco-man="girar" aria-label="Rotate">↻</button><button type="button" data-deco-man="menos" aria-label="Smaller">−</button><button type="button" data-deco-man="mas" aria-label="Bigger">+</button><button type="button" data-deco-man="frente" aria-label="To the front">⤒</button><button type="button" data-deco-man="quitar" aria-label="Remove">✕</button></div>`);
        }
    }
    const clicDeco = ev => {
        const d = st.deco;
        const t = ev.target;
        const tab = t.closest("[data-deco-tab]");
        if (tab) {
            const p = tab.dataset.decoTab;
            d.cajon = !(d.cajon && d.pestana === p);
            d.pestana = p;
            if (o.sonar) o.sonar("tocar");
            pintar();
            return;
        }
        const b = t.closest("[data-deco]");
        if (b) {
            const que = b.dataset.deco;
            if (que === "listo") {
                if (o.sonar) o.sonar("guardado");
                guardarDeco();
            } else if (que === "deshacer" && d.historia.length) {
                d.estilo = d.historia.pop();
                d.elegido = null;
                if (o.sonar) o.sonar("tocar");
                pintar();
            } else if (que === "ocultar") {
                d.cajon = false;
                pintar();
            }
            return;
        }
        const g = t.closest("[data-deco-grupo]");
        if (g) {
            d.grupo = g.dataset.decoGrupo;
            if (o.sonar) o.sonar("tocar");
            pintar();
            return;
        }
        const poner = t.closest("[data-deco-poner]");
        if (poner) {
            if (d.estilo.hoja.length >= MAX_HOJA) return;
            const item = catalogo().stickers.find(x => x.id === poner.dataset.decoPoner);
            if (!item) return;
            recordar();
            const nIzq = d.estilo.hoja.filter(x => x.lado === "izq").length;
            const lado = nIzq <= d.estilo.hoja.length - nIzq ? "izq" : "der";
            const tam = item.lado >= 90 ? .24 : item.lado >= 70 ? .2 : .14;
            d.estilo.hoja.push({
                id: item.id,
                lado: lado,
                x: .3 + Math.random() * .4,
                y: .22 + Math.random() * .16,
                s: tam,
                r: 0
            });
            d.elegido = d.estilo.hoja.length - 1;
            d.cajon = false;
            if (o.sonar) o.sonar("tocar");
            pintar();
            return;
        }
        const ch = t.closest("[data-deco-papel], [data-deco-cinta], [data-deco-tinta], [data-deco-giro]");
        if (ch) {
            recordar();
            if (ch.dataset.decoGiro != null) d.estilo.giro = Number(ch.dataset.decoGiro) || null; else {
                const campo = ch.dataset.decoPapel != null ? "papel" : ch.dataset.decoCinta != null ? "cinta" : "tinta";
                const v = ch.dataset[`deco${campo[0].toUpperCase()}${campo.slice(1)}`];
                d.estilo[campo] = v || null;
            }
            if (o.sonar) o.sonar("tocar");
            pintar();
            return;
        }
        const man = t.closest("[data-deco-man]");
        if (man && d.elegido != null && d.estilo.hoja[d.elegido]) {
            const x = d.estilo.hoja[d.elegido];
            recordar();
            const que = man.dataset.decoMan;
            if (que === "girar") x.r = (x.r + 15) % 360; else if (que === "menos") x.s = Math.max(.05, Math.round(x.s * .85 * 1e3) / 1e3); else if (que === "mas") x.s = Math.min(.7, Math.round(x.s * 1.18 * 1e3) / 1e3); else if (que === "frente") {
                d.estilo.hoja.splice(d.elegido, 1);
                d.estilo.hoja.push(x);
                d.elegido = d.estilo.hoja.length - 1;
            } else if (que === "quitar") {
                d.estilo.hoja.splice(d.elegido, 1);
                d.elegido = null;
            }
            if (o.sonar) o.sonar("tocar");
            pintar();
            return;
        }
        if (!t.closest(".hs") && !t.closest(".libro-cajon") && d.elegido != null) {
            d.elegido = null;
            pintar();
        }
    };
    let arrastre = null;
    capa.addEventListener("pointerdown", ev => {
        if (!st.deco) return;
        const el = ev.target.closest(".hs");
        if (!el) return;
        ev.preventDefault();
        ev.stopPropagation();
        const i = Number(el.dataset.hs);
        const x = st.deco.estilo.hoja[i];
        if (!x) return;
        try {
            capa.setPointerCapture(ev.pointerId);
        } catch (err) {}
        arrastre = {
            i: i,
            el: el,
            x0: ev.clientX,
            y0: ev.clientY,
            l0: parseFloat(el.style.left),
            t0: parseFloat(el.style.top),
            movio: false
        };
        if (st.deco.elegido !== i) {
            st.deco.elegido = i;
            for (const o2 of capa.querySelectorAll(".hs.elegido")) o2.classList.remove("elegido");
            el.classList.add("elegido");
            const m = capa.querySelector(".libro-manijas");
            if (m) m.remove();
        }
    }, true);
    capa.addEventListener("pointermove", ev => {
        if (!arrastre) return;
        const dx = ev.clientX - arrastre.x0, dy = ev.clientY - arrastre.y0;
        if (!arrastre.movio && Math.hypot(dx, dy) < 4) return;
        if (!arrastre.movio) {
            arrastre.movio = true;
            recordar();
            const m = capa.querySelector(".libro-manijas");
            if (m) m.remove();
        }
        arrastre.el.style.left = `${arrastre.l0 + dx}px`;
        arrastre.el.style.top = `${arrastre.t0 + dy}px`;
    });
    const soltarArrastre = ev => {
        if (!arrastre) return;
        const a = arrastre;
        arrastre = null;
        const x = st.deco && st.deco.estilo.hoja[a.i];
        if (x && a.movio) {
            const r = a.el.getBoundingClientRect();
            const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            const hojas = [ ...capa.querySelectorAll(".lb-hoja") ];
            let mejor = null, dist = Infinity;
            for (const h of hojas) {
                const rh = h.getBoundingClientRect();
                const ddx = Math.max(rh.left - cx, 0, cx - rh.right), ddy = Math.max(rh.top - cy, 0, cy - rh.bottom);
                const dd = ddx + ddy;
                if (dd < dist) {
                    dist = dd;
                    mejor = {
                        h: h,
                        rh: rh
                    };
                }
            }
            if (mejor) {
                x.lado = mejor.h.classList.contains("lb-hoja-der") ? "der" : "izq";
                const cl = (v, a1, b1) => Math.max(a1, Math.min(b1, v));
                x.x = Math.round(cl((cx - mejor.rh.left) / mejor.rh.width, .02, .98) * 1e3) / 1e3;
                x.y = Math.round(cl((cy - mejor.rh.top) / mejor.rh.height, .02, .98) * 1e3) / 1e3;
            }
        }
        pintar();
    };
    capa.addEventListener("pointerup", soltarArrastre);
    capa.addEventListener("pointercancel", soltarArrastre);
    const girar = dir => {
        if (st.girando || st.deco) return;
        const dias = o.dias();
        const i = dias.indexOf(st.dia);
        const j = i + dir;
        if (i < 0 || j < 0 || j >= dias.length) return;
        const otro = o.entrada(dias[j]);
        if (!otro) return;
        st.girando = true;
        if (o.sonar) o.sonar("hoja");
        const {L: L, s: s, D: D} = abierto;
        const escena = capa.querySelector(".libro-escena");
        const op = {
            ...o,
            indice: 0,
            pagina: 1 + 2 * j
        };
        const lado = dir > 0 ? "der" : "izq";
        const debajo = capaHoja(lado, L, s, lado === "der" ? hojaDer(otro, L, s, op) : hojaIzq(otro, L, s, op));
        debajo.classList.add("debajo");
        escena.querySelector(`.lb-hoja-${lado}`).replaceWith(debajo);
        const [x0, y0, x1, y1] = L[lado];
        const wg = (L.der[0] - L.izq[0]) * s, h = (y1 - y0 + 1) * s;
        const wIzq = (L.izq[2] - L.izq[0] + 1) * s, wDer = (L.der[2] - L.der[0] + 1) * s;
        const g = document.createElement("div");
        g.className = `libro-gira ${lado}`;
        g.style.cssText = `left:${(lado === "der" ? L.der[0] : L.izq[0]) * s}px;top:${y0 * s}px;width:${wg}px;height:${h}px`;
        const opHoy = {
            ...o,
            indice: st.indice,
            pagina: 1 + 2 * i
        };
        const frente = lado === "der" ? hojaDer(abierto.e, L, s, opHoy) : hojaIzq(abierto.e, L, s, opHoy);
        const dorso = lado === "der" ? hojaIzq(otro, L, s, op) : hojaDer(otro, L, s, op);
        const fondo = (url, w) => `background-image:url(${url});background-size:${w}px ${h}px`;
        g.innerHTML = lado === "der" ? `\n          <div class="libro-lado frente" style="left:0;width:${wDer}px;${fondo(D.papelDer, wDer)}">${frente}<i class="libro-sombra"></i></div>\n          <div class="libro-lado dorso" style="left:0;width:${wg}px;${fondo(D.papelIzq, wIzq)}">${dorso}<i class="libro-sombra"></i></div>` : `\n          <div class="libro-lado frente" style="left:0;width:${wIzq}px;${fondo(D.papelIzq, wIzq)}">${frente}<i class="libro-sombra"></i></div>\n          <div class="libro-lado dorso" style="right:0;width:${wDer}px;${fondo(D.papelDer, wDer)}">${dorso}<i class="libro-sombra"></i></div>`;
        escena.appendChild(g);
        const sombra = document.createElement("i");
        sombra.className = `libro-sombra-debajo ${lado}`;
        debajo.appendChild(sombra);
        requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add("vuelta")));
        const fin = () => {
            st.dia = dias[j];
            st.indice = 0;
            st.girando = false;
            pintar();
        };
        g.addEventListener("transitionend", fin, {
            once: true
        });
        setTimeout(() => {
            if (st.girando) fin();
        }, 1400);
    };
    capa.addEventListener("click", ev => {
        if (st.deco) {
            clicDeco(ev);
            return;
        }
        const b = ev.target.closest("[data-libro]");
        if (b) {
            const que = b.dataset.libro;
            if (que === "cerrar") {
                if (o.sonar) o.sonar("tocar");
                cerrarLibro();
                if (o.alCerrar) o.alCerrar(st.dia);
            } else if (que === "adelante") girar(1); else if (que === "atras") girar(-1); else if (que === "decorar") {
                if (o.catalogo) empezarDeco(); else {
                    cerrarLibro();
                    o.alDecorar(st.dia);
                }
            } else if (que === "escribir") {
                cerrarLibro();
                o.alEscribir(st.dia);
            }
            return;
        }
        const carta = ev.target.closest("[data-leer-carta]");
        if (carta && o.alLeerCarta) {
            o.alLeerCarta(carta.dataset.leerCarta);
            return;
        }
        if (ev.target.closest("[data-ver-video]") && o.alVerVideo) {
            o.alVerVideo();
            return;
        }
        if (ev.target.closest("[data-ver-pregunta]") && o.alVerPregunta) {
            cerrarLibro();
            o.alVerPregunta(st.dia);
            return;
        }
        if (ev.target.closest(".libro-texto.con-mas")) {
            const t = ev.target.closest(".libro-texto");
            t.scrollBy({
                top: t.clientHeight * .8,
                behavior: "smooth"
            });
            return;
        }
        if (ev.target.closest("[data-libro-foto]") && !st.girando) {
            const n = itemsDelDia(st.dia).length;
            if (n > 1) {
                st.indice = (st.indice + 1) % n;
                if (o.sonar) o.sonar("tocar");
                pintar();
            }
        }
    });
    let toque = null;
    capa.addEventListener("pointerdown", ev => {
        if (st.deco || ev.target.closest("button, textarea")) return;
        toque = {
            x: ev.clientX,
            y: ev.clientY
        };
    });
    capa.addEventListener("pointerup", ev => {
        if (!toque) return;
        const dx = ev.clientX - toque.x, dy = ev.clientY - toque.y;
        toque = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) girar(dx < 0 ? 1 : -1);
    });
    capa.addEventListener("pointercancel", () => toque = null);
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => {
        if (!st.girando) pintar();
    }) : null;
    if (ro) ro.observe(capa);
    abierto.ro = ro;
    pintar();
    return abierto;
}

export function cerrarLibro() {
    if (!abierto) return;
    if (abierto.ro) abierto.ro.disconnect();
    abierto.capa.remove();
    abierto = null;
}

export const libroAbierto = () => !!abierto;

export function renderEscribirLibro(container, {entrada: entrada = null, foto: foto = null, fotoBaozi: fotoBaozi = null, clave: clave = null} = {}) {
    const animo = entrada && entrada.animo ? entrada.animo : null;
    const a = animoDe(animo) || ANIMOS[1];
    const pasado = !!clave;
    const dia = clave || claveDelDiaLogico();
    const pregunta = entrada && entrada.pregunta || preguntaDelDia(clave || undefined);
    container.innerHTML = `<div class="libro-capa libro-escribir"></div>`;
    const capa = container.firstElementChild;
    const r = capa.getBoundingClientRect();
    const {s: s, W: W, H: H} = medidas(r.width || window.innerWidth, r.height || window.innerHeight);
    const D = dibujo(W, H, 4, 1);
    const L = D.lay;
    const items = foto ? [ foto ] : fotoBaozi ? [ {
        tipo: "baozi",
        dataUrl: fotoBaozi
    } ] : [];
    const e = entrada || {
        fecha: dia
    };
    const datos = {
        items: items,
        animo: animo,
        texto: entrada && entrada.texto || "",
        pregunta: pregunta,
        cara: spriteCara(a.ojo, a.boca),
        caraGrande: `<span class="animo-cara libro-cara-grande" ${items.length ? `id="escribir-personaje"` : ""}>${spriteCara(a.ojo, a.boca)}</span>`
    };
    capa.innerHTML = `<div class="libro-escena" style="width:${W * s}px;height:${H * s}px">\n      <img class="libro-marco" src="${D.url}" alt="" draggable="false" style="width:${W * s}px;height:${H * s}px"></div>`;
    const escena = capa.querySelector(".libro-escena");
    escena.appendChild(capaHoja("izq", L, s, hojaIzq({
        ...e,
        fecha: dia
    }, L, s, {}, {
        escribir: datos
    })));
    escena.appendChild(capaHoja("der", L, s, hojaDer({
        ...e,
        fecha: dia
    }, L, s, {}, {
        escribir: datos
    })));
    const [cx0, cy0, cx1] = L.tapa;
    const alto = Math.max(26, cy0 * s - 12);
    escena.insertAdjacentHTML("beforeend", `\n      <button class="libro-btn" id="btn-cancelar-hoy" type="button" style="left:${cx0 * s}px;top:6px;height:${alto}px">Later</button>\n      ${pasado || foto ? "" : `<button class="libro-btn" id="btn-foto-hoy" type="button" style="right:${(W - 1 - cx1) * s}px;top:6px;height:${alto}px">${glifo("camara")} Add a photo</button>`}`);
}