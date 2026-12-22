import { ING } from "./cocteles.js";

const rgb = (c, a = 1) => a === 1 ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

const mez = (a, b, t) => [ 0, 1, 2 ].map(k => a[k] + (b[k] - a[k]) * t);

const osc = (c, t) => mez(c, [ 34, 16, 34 ], t);

const cla = (c, t) => mez(c, [ 255, 250, 232 ], t);

const TINTA = [ 36, 22, 32 ];

export const BW = 24, BH = 46;

const FORMAS = {
    botella: {
        t: 4,
        h: y => y < 12 ? 3 : y < 18 ? 3 + (y - 12) : 8,
        y0: 2,
        tapa: 4,
        et: [ 24, 36 ],
        n: 8
    },
    alta: {
        t: 4,
        h: y => y < 13 ? 2.5 : y < 17 ? 2.5 + (y - 13) * 1.1 : 7,
        y0: 0,
        tapa: 4,
        et: [ 22, 38 ]
    },
    cuadrada: {
        t: 4,
        h: y => y < 9 ? 3 : y < 12 ? 6 + (y - 9) : 9,
        y0: 6,
        tapa: 4,
        et: [ 22, 36 ]
    },
    chata: {
        t: 4,
        h: y => y < 8 ? 3 : y < 13 ? 3 + (y - 8) * 1.3 : 9.5,
        y0: 9,
        tapa: 4,
        et: [ 26, 38 ]
    },
    panzona: {
        t: 4,
        h: y => y < 12 ? 2.5 : Math.min(10.5, 2.5 + Math.sqrt(Math.max(0, y - 12)) * 2.5),
        y0: 5,
        tapa: 5,
        et: [ 30, 39 ]
    },
    vino: {
        t: 4,
        h: y => y < 14 ? 2.5 : y < 19 ? 2.5 + (y - 14) * .9 : 7,
        y0: 0,
        tapa: 6,
        et: [ 25, 38 ]
    },
    champan: {
        t: 4,
        h: y => y < 12 ? 2.5 : y < 24 ? 2.5 + (y - 12) * .5 : 8,
        y0: 0,
        tapa: 10,
        et: [ 27, 37 ],
        oro: 1
    },
    cerveza: {
        t: 4,
        h: y => y < 9 ? 2.5 : y < 15 ? 2.5 + (y - 9) * .6 : 6,
        y0: 10,
        tapa: 2,
        et: [ 29, 38 ]
    },
    jarra: {
        t: 0,
        h: y => y < 4 ? 7 - y * .4 : Math.min(8.5, 5.4 + (y - 4) * .28),
        y0: 18,
        tapa: 0,
        asa: 1
    },
    carton: {
        t: 0,
        carton: 1,
        y0: 12
    },
    lata: {
        t: 0,
        h: () => 7,
        y0: 20,
        lata: 1
    },
    frasco: {
        t: 4,
        h: y => y < 6 ? 3 : y < 9 ? 3 + (y - 6) * 1.2 : 6.5,
        y0: 14,
        tapa: 4,
        et: [ 28, 39 ]
    },
    gotero: {
        t: 4,
        h: y => y < 7 ? 2 : y < 11 ? 2 + (y - 7) : 5.5,
        y0: 18,
        tapa: 6,
        papel: 1,
        et: [ 27, 42 ]
    },
    sifon: {
        t: 4,
        h: y => y < 8 ? 3.4 : Math.min(8.5, 3.4 + (y - 8) * .8),
        y0: 8,
        tapa: 5,
        et: [ 28, 37 ],
        boca: 1
    }
};

function lienzo(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    return [ c, g ];
}

function contorno(c, g, col = TINTA) {
    const w = c.width, h = c.height, im = g.getImageData(0, 0, w, h), d = im.data, A = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 60 ? 1 : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (A[y * w + x]) continue;
        if (x && A[y * w + x - 1] || x < w - 1 && A[y * w + x + 1] || y && A[(y - 1) * w + x] || y < h - 1 && A[(y + 1) * w + x]) {
            const o = (y * w + x) * 4;
            d[o] = col[0];
            d[o + 1] = col[1];
            d[o + 2] = col[2];
            d[o + 3] = 255;
        }
    }
    g.putImageData(im, 0, 0);
}

const hechas = {};

export function envase(id) {
    if (hechas[id]) return hechas[id];
    const I = ING[id], [c, g] = lienzo(BW, BH), P = (x, y, w, h, col, a = 1) => {
        g.fillStyle = rgb(col, a);
        g.fillRect(x, y, w, h);
    };
    const X = BW / 2, fondo = BH - 2, F = FORMAS[I.f];
    if (F && F.carton) {
        const y0 = F.y0;
        P(4, y0 + 6, 16, fondo - y0 - 6, I.e);
        for (let k = 0; k < 6; k++) P(4 + k, y0 + 5 - k, 16 - k * 2, 1, cla(I.e, .25));
        P(8, y0 - 2, 8, 3, cla(I.e, .6));
        P(4, y0 + 6, 2, fondo - y0 - 6, cla(I.e, .35));
        P(17, y0 + 6, 3, fondo - y0 - 6, osc(I.e, .25));
        P(6, y0 + 12, 11, 11, [ 252, 244, 226 ]);
        const f = I.c;
        P(9, y0 + 14, 5, 7, f);
        P(8, y0 + 15, 7, 5, f);
        P(9, y0 + 15, 2, 2, cla(f, .6));
        P(11, y0 + 13, 2, 1, [ 80, 140, 60 ]);
        P(6, y0 + 25, 11, 1, cla(I.e, .6));
    } else if (F) {
        const vid = I.b || cla(I.c, .35);
        for (let y = F.y0; y < fondo; y++) {
            const hw = Math.round(F.h(y - F.y0)), tapa = y - F.y0 < F.tapa;
            if (tapa) {
                const t = F.oro ? [ 222, 180, 76 ] : I.f === "gotero" ? [ 240, 200, 70 ] : I.f === "vino" ? osc(I.e, .15) : I.f === "sifon" ? [ 196, 204, 214 ] : [ 92, 66, 54 ];
                P(X - hw, y, hw * 2, 1, t);
                P(X - hw + 1, y, 1, 1, cla(t, .5));
                P(X + hw - 2, y, 2, 1, osc(t, .3));
                continue;
            }
            const lleno = y - F.y0 > (F.tapa ? F.tapa + 5 : F.lata ? 0 : 5);
            const base = F.lata ? I.e : lleno ? I.b ? mez(I.b, I.c, .28) : I.c : vid;
            P(X - hw, y, hw * 2, 1, base, F.lata ? 1 : lleno ? 1 : .75);
            P(X - hw, y, 1, 1, osc(base, .18));
            P(X - hw + 2, y, F.lata ? 2 : 1, 1, cla(base, .65));
            P(X + hw - 3, y, 3, 1, osc(base, .2));
            P(X + hw - 1, y, 1, 1, osc(base, .36));
        }
        if (F.lata) {
            const y0 = F.y0;
            P(X - 6, y0 - 1, 12, 2, [ 206, 212, 220 ]);
            P(X - 5, y0 - 1, 4, 1, [ 246, 248, 250 ]);
            P(X - 6, fondo - 2, 12, 2, [ 180, 186, 196 ]);
            P(X - 7, y0 + 8, 14, 7, [ 252, 246, 234 ]);
            P(X - 5, y0 + 10, 10, 1, osc(I.e, .1));
            P(X - 4, y0 + 12, 8, 1, I.c);
            for (let k = 0; k < 4; k++) P(X - 7 + k * 4, y0 + 18 + k % 2, 3, 1, cla(I.e, .4));
        }
        if (F.et) {
            const [a, b] = F.et, hw = Math.round(F.h(a - F.y0 + 2));
            const papel = F.papel ? [ 246, 236, 210 ] : I.e;
            P(X - hw, a, hw * 2, b - a, papel);
            P(X - hw, a, 2, b - a, cla(papel, .35));
            P(X + hw - 2, a, 2, b - a, osc(papel, .22));
            P(X - hw, a, hw * 2, 1, osc(papel, .3));
            P(X - hw, b - 1, hw * 2, 1, osc(papel, .3));
            const luz = papel[0] * .3 + papel[1] * .6 + papel[2] * .1 > 150, t = luz ? osc(I.papel || papel, .6) : [ 252, 246, 230 ];
            sello(P, id, X, Math.round((a + b) / 2) - 1, t, I);
            if (b - a > 10) P(X - 3, b - 4, 6, 1, t);
        }
        if (F.asa) {
            P(X + 8, 24, 3, 2, cla(I.c, .5));
            P(X + 10, 25, 2, 11, cla(I.c, .5));
            P(X + 8, 35, 3, 2, cla(I.c, .5));
            P(X - 5, 28, 6, 6, cla(I.e, .15));
            P(X - 4, 27, 4, 8, cla(I.e, .15));
            P(X - 3, 29, 2, 2, cla(I.e, .7));
        }
        if (F.boca) {
            P(X + 3, F.y0 + 1, 6, 2, [ 170, 178, 190 ]);
            P(X + 8, F.y0 + 2, 2, 4, [ 170, 178, 190 ]);
            for (let y = 20; y < fondo; y += 4) P(X - 5 + y % 3 * 3, y, 1, 1, [ 255, 255, 255 ]);
        }
    } else suelto(P, I, X, fondo);
    contorno(c, g);
    hechas[id] = c;
    return c;
}

function sello(P, id, X, y, t, I) {
    const S = {
        ronblanco: [ "..x..", ".xxx.", "x.x.x", "..x..", "..x.." ],
        ronambar: [ "x...x", ".xxx.", ".x.x.", ".xxx.", "x...x" ],
        ronagri: [ ".xxx.", "xxxxx", "..x..", "..x..", ".xxx." ],
        vodka: [ "..x..", "x.x.x", ".xxx.", "x.x.x", "..x.." ],
        vodkalimon: [ ".xxx.", "xx.xx", "x.x.x", "xx.xx", ".xxx." ],
        ginebra: [ "..x..", ".xxx.", "xxxxx", "..x..", "..x.." ],
        tequila: [ "x.x.x", "x.x.x", ".xxx.", ".xxx.", "..x.." ],
        bourbon: [ "xxxx.", "x..x.", "xxx..", "x..x.", "xxxx." ],
        centeno: [ ".x.x.", "xx.xx", ".x.x.", "xx.xx", ".x.x." ],
        conac: [ "x.x.x", "xxxxx", "xxxxx", ".xxx.", "....." ],
        cachaca: [ "..x..", ".xxx.", "xx.xx", ".xxx.", "..x.." ],
        aguardiente: [ "..x..", ".xxx.", "xxxxx", ".xxx.", ".x.x." ],
        triplesec: [ ".xxx.", "x.x.x", "xxxxx", "x.x.x", ".xxx." ],
        campari: [ ".xxx.", "x....", "x....", "x....", ".xxx." ],
        aperol: [ ".xxx.", "x...x", "xxxxx", "x...x", "x...x" ],
        vermutrojo: [ "x...x", "x...x", ".x.x.", ".x.x.", "..x.." ],
        vermutseco: [ "x...x", "x...x", ".x.x.", ".x.x.", "..x.." ],
        cafe: [ ".xx..", "xx.x.", "x.xx.", ".xx..", "....." ],
        prosecco: [ "xxx..", "x..x.", "xxx..", "x....", "x...." ],
        champan: [ "..x..", "xxxxx", ".xxx.", "xx.xx", "....." ],
        cerveza: [ "..x..", ".xxx.", "xxxxx", ".xxx.", "..x.." ],
        gingerbeer: [ ".xx..", "xxxx.", ".xxxx", "..xx.", "....." ],
        granadina: [ "x.x.x", ".xxx.", "xxxxx", "xxxxx", ".xxx." ],
        miel: [ ".x.x.", "xxxxx", "x.x.x", "xxxxx", ".x.x." ],
        orgeat: [ "..x..", ".xxx.", ".xxx.", ".xxx.", "..x.." ],
        durazno: [ ".x.x.", "xxxxx", "xxxxx", "xxxxx", ".xxx." ],
        almibar: [ "xxx..", "xxx..", ".xxx.", "..xxx", "..xxx" ]
    }[id];
    if (!S) {
        P(X - 3, y - 1, 6, 1, t);
        P(X - 2, y + 1, 4, 1, t);
        return;
    }
    const c = id === "campari" || id === "bourbon" ? [ 186, 40, 44 ] : t;
    S.forEach((f, j) => [ ...f ].forEach((q, i) => q === "x" && P(X - 3 + i + (i > 9 ? 1 : 0), y - 3 + j, 1, 1, c)));
}

function suelto(P, I, X, b) {
    const v = [ 92, 176, 86 ], vo = [ 52, 120, 60 ], vc = [ 158, 220, 130 ];
    const hoja = (x, y, w, h, c1 = v, c2 = vo, c3 = vc) => {
        P(x + 1, y, w - 2, h, c1);
        P(x, y + 1, w, h - 2, c1);
        P(x + 1, y + h - 2, w - 2, 1, c2);
        P(x + (w >> 1), y + 1, 1, h - 2, c2);
        P(x + 1, y + 1, 2, 1, c3);
    };
    switch (I.f) {
      case "menta":
        P(X - 1, b - 20, 2, 20, vo);
        hoja(X - 9, b - 14, 9, 7);
        hoja(X, b - 17, 9, 7);
        hoja(X - 8, b - 24, 8, 7);
        hoja(X, b - 27, 8, 7);
        hoja(X - 4, b - 32, 8, 8);
        break;

      case "albahaca":
        {
            const a = [ 74, 158, 62 ], ao = [ 36, 100, 44 ], ac = [ 146, 214, 100 ];
            P(X - 1, b - 16, 2, 16, ao);
            hoja(X - 10, b - 17, 11, 10, a, ao, ac);
            hoja(X, b - 20, 11, 10, a, ao, ac);
            hoja(X - 6, b - 29, 12, 11, a, ao, ac);
            break;
        }

      case "gajos":
        for (const [x, y] of [ [ X - 10, b - 9 ], [ X, b - 9 ], [ X - 5, b - 18 ] ]) {
            for (let k = 0; k < 8; k++) P(x + (k < 3 ? 3 - k : 0), y + k, 11 - (k < 3 ? 3 - k : 0) * 2, 1, k > 5 ? [ 78, 148, 52 ] : [ 214, 236, 140 ]);
            P(x + 5, y + 1, 1, 5, [ 250, 252, 220 ]);
            P(x + 2, y + 3, 2, 2, [ 184, 216, 100 ]);
            P(x + 7, y + 3, 2, 2, [ 184, 216, 100 ]);
        }
        break;

      case "canela":
        for (const x of [ X - 7, X - 1, X + 4 ]) {
            P(x, b - 26, 4, 26, [ 170, 98, 46 ]);
            P(x, b - 26, 1, 26, [ 212, 142, 78 ]);
            P(x + 3, b - 26, 1, 26, [ 116, 60, 30 ]);
            P(x + 1, b - 26, 2, 2, [ 90, 44, 24 ]);
        }
        P(X - 9, b - 14, 19, 3, [ 226, 200, 150 ]);
        break;

      case "sal":
        P(X - 6, b - 18, 12, 18, [ 224, 236, 244 ]);
        P(X - 5, b - 14, 10, 14, [ 252, 252, 252 ]);
        P(X - 6, b - 18, 1, 18, [ 255, 255, 255 ]);
        P(X - 5, b - 23, 10, 5, [ 168, 178, 192 ]);
        P(X - 4, b - 25, 8, 2, [ 200, 208, 218 ]);
        for (const x of [ -3, 0, 2 ]) P(X + x, b - 24, 1, 1, [ 60, 60, 76 ]);
        P(X - 3, b - 10, 6, 1, [ 120, 140, 170 ]);
        break;

      case "azucar":
        P(X - 9, b - 12, 18, 11, [ 236, 150, 170 ]);
        P(X - 8, b - 1, 16, 1, [ 196, 108, 134 ]);
        P(X - 9, b - 12, 2, 11, [ 250, 196, 208 ]);
        P(X + 6, b - 12, 3, 11, [ 206, 116, 140 ]);
        P(X - 6, b - 8, 12, 2, [ 252, 232, 236 ]);
        for (const [x, y] of [ [ -8, -19 ], [ 0, -18 ], [ -4, -25 ] ]) {
            P(X + x, b + y, 8, 7, [ 255, 253, 246 ]);
            P(X + x + 6, b + y, 2, 7, [ 222, 214, 210 ]);
            P(X + x, b + y + 6, 8, 1, [ 206, 198, 200 ]);
        }
        break;

      case "tacita":
        P(X - 8, b - 13, 14, 11, [ 246, 242, 234 ]);
        P(X - 7, b - 2, 12, 1, [ 206, 198, 190 ]);
        P(X + 3, b - 13, 3, 11, [ 212, 204, 198 ]);
        P(X - 7, b - 13, 12, 3, [ 62, 34, 22 ]);
        P(X - 6, b - 13, 8, 1, [ 196, 134, 74 ]);
        P(X + 6, b - 11, 3, 2, [ 246, 242, 234 ]);
        P(X + 8, b - 10, 2, 5, [ 246, 242, 234 ]);
        P(X + 6, b - 6, 3, 2, [ 246, 242, 234 ]);
        for (let k = 0; k < 3; k++) for (let j = 0; j < 5; j++) P(X - 5 + k * 4 + j % 2, b - 18 - j, 1, 1, [ 236, 230, 226 ]);
        break;

      case "olla":
        P(X - 10, b - 17, 20, 15, [ 150, 84, 54 ]);
        P(X - 9, b - 2, 18, 1, [ 96, 50, 34 ]);
        P(X - 10, b - 17, 2, 15, [ 200, 128, 86 ]);
        P(X + 6, b - 17, 4, 15, [ 112, 58, 40 ]);
        P(X - 9, b - 18, 18, 3, [ 186, 108, 44 ]);
        P(X - 6, b - 18, 8, 1, [ 232, 166, 90 ]);
        P(X - 10, b - 11, 20, 1, [ 236, 206, 150 ]);
        for (let k = 0; k < 3; k++) for (let j = 0; j < 7; j++) P(X - 6 + k * 5 + (j >> 1) % 2, b - 22 - j, 1, 1, [ 236, 230, 226 ]);
        break;
    }
}

const V = {
    highball: {
        b: 46,
        h: () => 11
    },
    rocks: {
        b: 28,
        h: y => y < 22 ? 15 : 14,
        grueso: 4
    },
    coupe: {
        b: 16,
        p: 20,
        h: y => Math.sqrt(Math.max(0, 1 - Math.pow(y / 16.5, 2.4))) * 18,
        pie: 10
    },
    martini: {
        b: 20,
        p: 20,
        h: y => Math.max(0, 20 - y),
        pie: 11
    },
    flute: {
        b: 38,
        p: 14,
        h: y => y < 26 ? 8 : 8 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 26) / 12.5, 2))),
        pie: 9
    },
    vino: {
        b: 32,
        p: 18,
        h: y => y < 14 ? 13 + Math.sin(y / 14 * Math.PI * .5) * 3 : 16 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 14) / 18.6, 2))),
        pie: 11
    },
    huracan: {
        b: 44,
        p: 8,
        h: y => y < 14 ? 13 - y * .12 : y < 30 ? 11.3 - Math.sin((y - 14) / 16 * Math.PI) * 2.4 + (y - 14) * .1 : Math.max(3, 12.9 - Math.pow((y - 30) / 14, 2) * 9),
        pie: 10
    },
    cobre: {
        b: 34,
        h: () => 14,
        metal: [ 206, 116, 62 ],
        asa: 1
    },
    julep: {
        b: 36,
        h: y => 14 - y * .1,
        metal: [ 188, 198, 210 ]
    },
    barro: {
        b: 26,
        h: y => 15 - Math.max(0, y - 14) * .35,
        metal: [ 158, 88, 56 ],
        asa: 1,
        mate: 1
    },
    coctelera: {
        b: 48,
        h: y => 15 - y * .1,
        metal: [ 176, 188, 204 ]
    },
    mezcla: {
        b: 42,
        h: () => 15,
        grueso: 4,
        rombos: 1
    },
    licuadora: {
        b: 40,
        h: y => 16 - y * .12,
        licua: 1
    }
};

export const CX = 32, SUELO = 80, LW = 64, LH = 84;

export const altoVaso = t => V[t].b + (V[t].p || 0);

export function dibujarVaso(g, tipo, e = {}) {
    const F = V[tipo], y0 = SUELO - altoVaso(tipo), t = e.t || 0;
    const P = (x, y, w, h, col, a = 1) => {
        g.fillStyle = rgb(col, a);
        g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    const hw = y => Math.max(0, Math.round(F.h(y)));
    const total = (e.capas || []).reduce((n, c) => n + c.ml, 0);
    const util = F.b - (F.grueso || 1), lleno = Math.min(1, total / (e.tope || 180)) * .86;
    let area = 0;
    const filas = [];
    for (let y = util - 1; y >= 0; y--) {
        area += hw(y);
        filas.push([ y, area ]);
    }
    const meta = area * lleno, alto = filas.filter(([, a]) => a <= meta).length, sup = util - alto;
    const opaco = !!F.metal;
    if (!opaco) for (let y = 0; y < F.b; y++) if (hw(y)) P(CX - hw(y), y0 + y, hw(y) * 2, 1, [ 214, 232, 244 ], .2);
    if (opaco) {
        const M = F.metal;
        for (let y = 0; y < F.b; y++) {
            const w = hw(y), b = y < 3 ? osc(M, .45) : M;
            P(CX - w, y0 + y, w * 2, 1, b);
            if (y < 3) continue;
            P(CX - w, y0 + y, 2, 1, osc(M, .2));
            P(CX - w + 3, y0 + y, F.mate ? 2 : 3, 1, cla(M, F.mate ? .25 : .6));
            P(CX + w - 6, y0 + y, 6, 1, osc(M, .22));
            P(CX + w - 2, y0 + y, 2, 1, osc(M, .42));
            if (tipo === "cobre" && (y * 7 + (y >> 2)) % 9 === 0) P(CX - 2 + y % 5, y0 + y, 3, 1, cla(M, .25));
        }
        if (tipo === "barro") {
            P(CX - hw(9), y0 + 9, hw(9) * 2, 2, [ 240, 206, 140 ]);
            for (let x = -12; x < 12; x += 4) P(CX + x, y0 + 12, 2, 2, [ 240, 206, 140 ]);
        }
        if (tipo === "julep") {
            P(CX - hw(6), y0 + 6, hw(6) * 2, 1, osc(M, .3));
            P(CX - hw(30), y0 + 30, hw(30) * 2, 1, osc(M, .3));
            for (let k = 0; k < 10; k++) P(CX - 11 + k * 37 % 22, y0 + 12 + k * 13 % 16, 1, 1, [ 245, 250, 255 ]);
        }
        if (F.asa) {
            const x = CX + hw(6);
            P(x, y0 + 7, 7, 3, osc(M, .1));
            P(x + 5, y0 + 8, 3, F.b - 18, osc(M, .2));
            P(x, y0 + F.b - 12, 7, 3, osc(M, .3));
            P(x, y0 + 7, 6, 1, cla(M, .35));
        }
        if (total) P(CX - hw(1) + 1, y0 + 1, hw(1) * 2 - 2, 2, e.mezcla > .5 && e.col ? e.col : e.capas[e.capas.length - 1].c);
        if (tipo === "coctelera" && e.tapada) {
            for (let k = 0; k < 9; k++) P(CX - 15 + Math.round(k * .7), y0 - 1 - k, 30 - Math.round(k * .7) * 2, 1, k > 6 ? cla(M, .3) : M);
            P(CX - 6, y0 - 16, 12, 7, cla(M, .15));
            P(CX - 5, y0 - 16, 2, 7, cla(M, .7));
            P(CX - 11, y0 - 8, 3, 7, cla(M, .6));
            P(CX + 6, y0 - 9, 4, 8, osc(M, .25));
        }
    }
    const sumas = [];
    let ac = 0;
    for (const c of e.capas || []) {
        ac += c.ml;
        sumas.push([ ac, c.c ]);
    }
    const colEn = f => {
        const q = f * total;
        let k = sumas.findIndex(([s]) => q <= s);
        if (k < 0) k = sumas.length - 1;
        let c = sumas[k] ? sumas[k][1] : [ 200, 200, 200 ];
        if (k > 0) {
            const d = q - sumas[k - 1][0], z = total * .06;
            if (d < z) c = mez(sumas[k - 1][1], c, d / z);
        }
        return e.col && e.mezcla ? mez(c, e.col, e.mezcla) : c;
    };
    const cubos = [];
    if (e.hielo && !opaco) {
        const n = e.hielo === "picado" ? 26 : 4 + (hw(F.b >> 1) > 12 ? 2 : 0), nh = e.nHielo == null ? n : Math.min(n, e.nHielo);
        for (let k = 0; k < nh; k++) {
            const s = e.hielo === "picado" ? 5 : 9, porFila = Math.max(1, Math.floor(hw(F.b >> 1) * 2 / (s + (s > 6 ? 1 : 0))));
            const fila = Math.floor(k / porFila), yb = util - 1 - s - fila * (s + (s > 6 ? 0 : -1));
            const w = hw(Math.max(0, Math.min(F.b - 1, yb + 2)));
            cubos.push([ CX - Math.min(w, porFila * (s + 1) / 2) + k % porFila * (s + (s > 6 ? 1 : 0)) + (fila % 2 ? 2 : 0), yb, s ]);
        }
        if (total && cubos.length) {
            const arriba = Math.min(...cubos.map(c => c[1])), dy = Math.min(0, sup - 4 - arriba);
            for (const q of cubos) q[1] = Math.max(-4, q[1] + dy) + (total > 20 ? Math.round(Math.sin(t / 700 + q[0]) * .6) : 0);
        }
    }
    if (total && !opaco) for (let y = sup; y < util; y++) {
        const w = hw(y);
        if (!w) continue;
        const f = 1 - (y - sup + .5) / alto;
        let c = colEn(e.hunde ? f : f);
        if (e.hunde) c = mez([ 206, 24, 50 ], e.col || c, Math.min(1, Math.max(0, f * 2.4 - .15 + (y + (y >> 1)) % 2 * .08)));
        const a = e.claro ? .72 : .94;
        P(CX - w, y0 + y, w * 2, 1, c, a);
        P(CX - w, y0 + y, 2, 1, osc(c, .2), a);
        P(CX + w - 4, y0 + y, 4, 1, osc(c, .16), a);
        P(CX + w - 1, y0 + y, 1, 1, osc(c, .34), a);
        P(CX - w + 3, y0 + y, 1, 1, cla(c, .4));
    }
    for (const [x, y, s] of cubos) {
        const X = Math.round(x), Y = y0 + Math.round(y);
        P(X, Y, s, s, [ 230, 244, 252 ], .42);
        P(X, Y, s, 1, [ 255, 255, 255 ], .8);
        P(X, Y, 1, s, [ 255, 255, 255 ], .6);
        P(X + s - 1, Y + 1, 1, s - 1, [ 120, 160, 190 ], .45);
        P(X + 1, Y + s - 1, s - 1, 1, [ 120, 160, 190 ], .45);
        if (s > 6) P(X + 2, Y + 2, 2, 2, [ 255, 255, 255 ], .85);
    }
    if (e.hojas && !opaco && total) for (let k = 0; k < 9; k++) {
        const y = sup + 5 + Math.floor([ .1, .74, .42, .9, .26, .58, .02, .82, .5 ][k] * Math.max(6, alto - 9)), w = hw(y) - 3;
        if (w < 3) continue;
        const x = CX - w + Math.floor([ .2, .1, .75, .6, .55, .3, .85, .95, .02 ][k] * (w * 2 - 3));
        if (e.hojas === 1) {
            P(x, y0 + y, 4, 2, [ 74, 156, 70 ]);
            P(x + 1, y0 + y, 2, 1, [ 136, 206, 110 ]);
        } else if (k < 5) {
            P(x, y0 + y, 6, 4, [ 98, 168, 62 ]);
            P(x + 1, y0 + y, 4, 3, [ 210, 234, 136 ]);
        }
    }
    if (e.pon && !opaco) e.pon.forEach((f, k) => {
        const x = CX - Math.min(9, hw(F.b >> 1) - 2) + k * 7 % (Math.min(9, hw(F.b >> 1) - 2) * 2 - 5), y = util - 3 - Math.floor(k / 3) * 3;
        if (f === "azucar") P(x, y0 + y, 4, 3, [ 255, 253, 246 ]); else if (f === "gajos") {
            P(x, y0 + y - 2, 7, 5, [ 98, 168, 62 ]);
            P(x + 1, y0 + y - 2, 5, 3, [ 214, 236, 140 ]);
        } else {
            P(x, y0 + y, 6, 2, [ 60, 134, 62 ]);
            P(x + 1, y0 + y - 1, 4, 1, [ 130, 204, 110 ]);
        }
    });
    if (total && !opaco) {
        const w = hw(sup), c = colEn(1);
        if (e.esp) {
            const h = e.esp === 2 ? 4 : 2, f = e.esp === 2 ? [ 206, 160, 110 ] : cla(e.mezcla ? e.col || c : c, .62);
            P(CX - w, y0 + sup - 1, w * 2, h, f);
            for (let k = 0; k < w * 2; k += 3) P(CX - w + k, y0 + sup - 1 + k % 2, 2, 1, cla(f, .5));
        } else P(CX - w + 1, y0 + sup, w * 2 - 2, 1, cla(c, .5));
        if (e.gas) for (let k = 0; k < 7; k++) {
            const v = (t / (900 + k * 130) + k * .31) % 1, y = util - 3 - v * (alto - 4), ww = hw(Math.max(0, Math.round(y))) - 3;
            if (alto > 8 && ww > 0) P(CX - ww + k * 23 % Math.max(1, ww * 2), y0 + y, 1, 1, [ 255, 255, 255 ], .85);
        }
    }
    if (!opaco) {
        const L = [ 246, 252, 255 ], B = [ 132, 160, 184 ];
        for (let y = 0; y < F.b; y++) {
            const w = hw(y), n = hw(Math.min(F.b - 1, y + 1));
            if (!w) continue;
            const d = Math.max(1, Math.abs(w - n));
            P(CX - w - 1, y0 + y, d, 1, L, .92);
            P(CX + w + 1 - d, y0 + y, d, 1, B, .95);
            if (y > 3 && y < F.b - 5 && w > 4) P(CX - w + 1, y0 + y, 1, 1, [ 255, 255, 255 ], .5);
        }
        P(CX - hw(0) - 1, y0, hw(0) * 2 + 2, 1, L, .75);
        if (F.grueso) {
            P(CX - hw(F.b - 1), y0 + F.b - F.grueso, hw(F.b - 1) * 2, F.grueso, [ 206, 226, 240 ], .8);
            P(CX - hw(F.b - 1) + 2, y0 + F.b - F.grueso + 1, 6, 1, [ 255, 255, 255 ]);
        } else if (!F.p) P(CX - hw(F.b - 1), y0 + F.b - 1, hw(F.b - 1) * 2, 1, B);
        if (F.rombos) for (let y = 14; y < 34; y += 5) for (let x = -13; x < 13; x += 5) P(CX + x + y % 2 * 2, y0 + y, 1, 2, [ 255, 255, 255 ], .55);
        if (F.p) {
            for (let y = F.b - 1; y < F.b + F.p - 2; y++) {
                const q = y > F.b + F.p - 5 ? 2 : 1;
                P(CX - q, y0 + y, q, 1, L);
                P(CX, y0 + y, q, 1, B);
            }
            P(CX - F.pie, SUELO - 2, F.pie * 2, 1, L);
            P(CX - F.pie, SUELO - 1, F.pie * 2, 1, B);
        }
        if (F.licua) {
            P(CX - 14, SUELO - 3, 28, 6, [ 70, 60, 76 ]);
            P(CX - 14, SUELO - 3, 28, 1, [ 130, 118, 136 ]);
            P(CX - 3, SUELO - 1, 6, 3, [ 230, 90, 80 ]);
        }
    }
    if (e.hielo === "picado" && total && opaco) {
        for (let k = 0; k < 16; k++) P(CX - hw(0) + 1 + k * 19 % (hw(0) * 2 - 5), y0 - 1 - k % 3 * 2, 5, 4, k % 2 ? [ 226, 242, 250 ] : [ 250, 253, 255 ]);
    }
    if (e.g) adorno(P, e.g, CX, y0, hw(0), sup, F, t);
    if (e.caliente) for (let k = 0; k < 3; k++) for (let j = 0; j < 9; j++) {
        const y = j + t / 120 % 6;
        P(CX - 9 + k * 8 + Math.round(Math.sin(y / 2 + k) * 1.6), y0 - 3 - y, 1, 1, [ 255, 250, 244 ], .6 - j * .06);
    }
}

function adorno(P, id, X, y0, w, sup, F) {
    const rueda = (cx, cy, r, borde, pulpa) => {
        for (let y = -r; y <= r; y++) {
            const q = Math.round(Math.sqrt(r * r - y * y + r * .6));
            P(cx - q, cy + y, q * 2 + 1, 1, borde);
            if (Math.abs(y) < r - 0) {
                const z = Math.max(0, Math.round(Math.sqrt(Math.max(0, (r - 1) * (r - 1) - y * y))));
                P(cx - z, cy + y, z * 2 + 1, 1, pulpa);
            }
        }
        P(cx, cy - r + 1, 1, r * 2 - 1, cla(pulpa, .6));
        P(cx - r + 1, cy, r * 2 - 1, 1, cla(pulpa, .6));
    };
    const der = X + w;
    switch (id) {
      case "lima":
        rueda(der, y0 - 1, 5, [ 86, 156, 54 ], [ 204, 232, 120 ]);
        break;

      case "naranja":
        rueda(der - 1, y0 - 2, 6, [ 236, 126, 26 ], [ 255, 190, 84 ]);
        break;

      case "limon":
        for (const [a, b] of [ [ 0, 0 ], [ 1, 1 ], [ 3, 2 ], [ 5, 1 ], [ 6, 3 ], [ 5, 5 ], [ 3, 6 ], [ 2, 8 ], [ 3, 10 ] ]) {
            P(der - 5 + a, y0 - 4 + b, 3, 2, [ 250, 212, 60 ]);
            P(der - 5 + a, y0 - 4 + b, 1, 1, [ 255, 242, 160 ]);
        }
        break;

      case "cereza":
        P(X + 4, y0 - 7, 1, 7, [ 110, 70, 40 ]);
        P(X + 5, y0 - 8, 2, 1, [ 110, 70, 40 ]);
        P(X + 1, y0 - 1, 6, 6, [ 206, 30, 48 ]);
        P(X, y0, 8, 4, [ 206, 30, 48 ]);
        P(X + 2, y0, 2, 2, [ 255, 170, 170 ]);
        P(X + 2, y0 + 4, 5, 1, [ 140, 16, 40 ]);
        break;

      case "menta":
        for (const [x, y, a] of [ [ 1, -5, 7 ], [ -6, -7, 7 ], [ -2, -12, 7 ], [ 4, -10, 6 ] ]) {
            P(X + x + 1, y0 + y, a - 2, 6, [ 88, 174, 82 ]);
            P(X + x, y0 + y + 1, a, 4, [ 88, 174, 82 ]);
            P(X + x + (a >> 1), y0 + y + 1, 1, 4, [ 50, 120, 58 ]);
            P(X + x + 1, y0 + y + 1, 2, 1, [ 160, 224, 134 ]);
        }
        break;

      case "albahaca":
        for (const [x, y] of [ [ -6, -7 ], [ 1, -9 ] ]) {
            P(X + x + 1, y0 + y, 7, 8, [ 74, 158, 62 ]);
            P(X + x, y0 + y + 1, 9, 6, [ 74, 158, 62 ]);
            P(X + x + 4, y0 + y + 1, 1, 6, [ 40, 104, 46 ]);
            P(X + x + 2, y0 + y + 1, 2, 2, [ 150, 216, 104 ]);
        }
        break;

      case "oliva":
        for (let k = 0; k < 20; k++) P(X - 8 + k, y0 + 10 - k * .8, 1, 1, [ 226, 200, 140 ]);
        for (const [x, y] of [ [ -7, 5 ], [ -1, 0 ] ]) {
            P(X + x, y0 + y + 1, 7, 4, [ 142, 160, 60 ]);
            P(X + x + 1, y0 + y, 5, 6, [ 142, 160, 60 ]);
            P(X + x + 1, y0 + y + 1, 2, 1, [ 206, 218, 130 ]);
            P(X + x + 5, y0 + y + 2, 2, 2, [ 216, 60, 50 ]);
        }
        break;

      case "granos":
        for (const [x, y] of [ [ -6, 0 ], [ 0, -1 ], [ 5, 1 ] ]) {
            P(X + x - 2, y0 + sup + y - 1, 5, 3, [ 58, 30, 18 ]);
            P(X + x - 1, y0 + sup + y - 1, 2, 1, [ 122, 76, 48 ]);
            P(X + x, y0 + sup + y, 1, 1, [ 22, 10, 8 ]);
        }
        break;

      case "pina":
        for (let k = 0; k < 11; k++) P(der - 8 + (k >> 1), y0 - 7 + k, 13 - k, 1, k < 2 ? [ 190, 130, 40 ] : [ 252, 214, 84 ]);
        P(der - 4, y0 - 4, 2, 2, [ 230, 176, 50 ]);
        P(der + 1, y0 - 3, 2, 2, [ 230, 176, 50 ]);
        for (const [x, h] of [ [ -6, 5 ], [ -3, 8 ], [ 0, 7 ], [ 3, 5 ] ]) P(der + x, y0 - 7 - h, 2, h, x % 2 ? [ 64, 140, 66 ] : [ 96, 176, 82 ]);
        P(der - 1, y0 - 1, 4, 4, [ 210, 34, 50 ]);
        P(der, y0 - 1, 1, 1, [ 255, 180, 180 ]);
        break;

      case "canela":
        for (let k = 0; k < 20; k++) {
            P(X + 3 + k * .35, y0 + 4 - k, 3, 1, [ 170, 98, 46 ]);
            P(X + 3 + k * .35, y0 + 4 - k, 1, 1, [ 214, 146, 82 ]);
        }
        break;

      case "saljunto":
        for (let x = 0; x < w; x++) {
            P(X + x, y0 - 1 - (x * 7 % 3 ? 0 : 1), 1, 3, [ 255, 255, 255 ]);
            if (x % 3 === 0) P(X + x, y0 + 2, 1, 1, [ 230, 236, 244 ]);
        }
        rueda(der, y0 - 1, 4, [ 86, 156, 54 ], [ 204, 232, 120 ]);
        break;
    }
}

export const TOPE = {
    highball: 200,
    rocks: 135,
    coupe: 105,
    martini: 135,
    flute: 165,
    vino: 240,
    huracan: 150,
    cobre: 200,
    julep: 100,
    barro: 200,
    coctelera: 200,
    mezcla: 150,
    licuadora: 260
};

export function estadoFinal(c, t = 0) {
    const ml = [ ...c.i, ...c.a || [] ].reduce((n, [, q, u]) => n + (u ? u === "cube" || u === "spoon" ? 4 : 0 : q), 0);
    const base = ml - (c.flota ? c.a[0][1] : 0), k = c.m === "blend" ? 1.05 : c.m === "shake" || c.m === "stir" ? 1.12 : 1;
    return {
        capas: [ {
            c: c.col,
            ml: base * k
        }, ...c.flota ? [ {
            c: [ 255, 248, 232 ],
            ml: c.a[0][1]
        } ] : [] ],
        tope: c.id === "refajo" ? 320 : TOPE[c.v] * (c.h ? .92 : 1),
        hielo: c.h,
        g: c.g,
        esp: c.flota ? 0 : c.esp,
        gas: c.gas,
        hunde: c.hunde,
        hojas: c.hojas,
        caliente: c.caliente,
        col: c.flota ? null : c.col,
        mezcla: c.flota || c.hunde ? 0 : 1,
        t: t
    };
}

const fotos = {};

export function fotoCoctel(c, modo = "") {
    const k = c.id + modo;
    if (fotos[k]) return fotos[k];
    const [l, g] = lienzo(LW, LH);
    g.translate(0, modo === "vacio" ? 0 : 2);
    dibujarVaso(g, c.v, modo === "vacio" ? {} : estadoFinal(c, 500));
    g.setTransform(1, 0, 0, 1, 0, 0);
    contorno(l, g);
    if (modo === "sombra") {
        g.globalCompositeOperation = "source-in";
        g.fillStyle = "rgb(120,100,110)";
        g.fillRect(0, 0, LW, LH);
    }
    return fotos[k] = l.toDataURL();
}

export function fotoVaso(tipo) {
    if (fotos["v:" + tipo]) return fotos["v:" + tipo];
    const [l, g] = lienzo(LW, LH);
    dibujarVaso(g, tipo, {});
    contorno(l, g);
    return fotos["v:" + tipo] = l.toDataURL();
}

export function fotoAdorno(id) {
    if (fotos["a:" + id]) return fotos["a:" + id];
    const [l, g] = lienzo(28, 28), P = (x, y, w, h, col, a = 1) => {
        g.fillStyle = rgb(col, a);
        g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    if (id === "saljunto") {
        P(6, 14, 16, 8, [ 252, 252, 252 ]);
        P(9, 10, 10, 4, [ 252, 252, 252 ]);
        P(12, 7, 4, 3, [ 252, 252, 252 ]);
        P(17, 13, 4, 9, [ 212, 222, 236 ]);
        P(4, 21, 20, 2, [ 160, 176, 200 ]);
    } else adorno(P, id, [ "lima", "naranja", "limon", "pina" ].includes(id) ? 14 : 13, id === "menta" ? 19 : id === "oliva" ? 11 : id === "canela" ? 18 : 14, 0, 0);
    contorno(l, g);
    return fotos["a:" + id] = l.toDataURL();
}

const fe = {};

export const fotoEnvase = id => fe[id] || (fe[id] = envase(id).toDataURL());

export function palo(g, x, y, h, fino = 0) {
    const R = (a, b, w, k, c) => {
        g.fillStyle = c;
        g.fillRect(Math.round(a), Math.round(b), w, k);
    };
    if (fino) {
        R(x - 2, y - 1, 5, h + 2, "#24161f");
        R(x - 3, y + h - 8, 7, 9, "#24161f");
        R(x - 1, y, 3, h, "#b4743e");
        R(x - 1, y, 1, h, "#e0a566");
        R(x - 2, y + h - 7, 5, 7, "#a4652f");
        R(x - 2, y + h - 7, 1, 7, "#d89a5c");
        return;
    }
    R(x - 4, y - 1, 8, h + 2, "#24161f");
    R(x - 6, y + h - 17, 12, 18, "#24161f");
    R(x - 3, y, 6, h, "#b4743e");
    R(x - 3, y, 2, h, "#e0a566");
    R(x - 5, y + h - 16, 10, 16, "#a4652f");
    R(x - 5, y + h - 16, 3, 16, "#d89a5c");
    R(x + 3, y + h - 16, 2, 16, "#7c4622");
    R(x - 5, y, 10, 3, "#8a5228");
}

export function fotoHerramienta(m, vaso = "highball") {
    if (m === "build") return fotoVaso(vaso);
    if (m === "stir") return fotoVaso("mezcla");
    if (m === "blend") return fotoVaso("licuadora");
    if (fotos["h:" + m]) return fotos["h:" + m];
    const [l, g] = lienzo(LW, LH);
    if (m === "muddle") palo(g, 32, 12, 68); else {
        dibujarVaso(g, "coctelera", {
            tapada: true
        });
        contorno(l, g);
    }
    return fotos["h:" + m] = l.toDataURL();
}