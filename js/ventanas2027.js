// Lo que se mueve en las ventanas de los cuartos de 2027. Las medidas son del paisaje completo (260x74): en la
// ventana del cuarto se ve desde foco + 4 hasta foco + 70, y de 7 a 67.
import { CUARTOS_2027 } from "./cuartos2027.js";

const azar = n => {
    const s = Math.sin(n * 12.9898) * 43758.5453;
    return s - Math.floor(s);
};

const TAU = Math.PI * 2;

// Cada función recibe f(x, y, ancho, alto, color), los segundos y el momento.
function ciclista(f, x, y, seg, n, [ropa, ropaN]) {
    const g = Math.floor(seg * 5) % 2, c = n ? "#10122a" : "#38343a";
    for (const r of [ 0, 7 ]) {
        f(x + r, y - 1, 3, 1, c); f(x + r, y + 1, 3, 1, c); f(x + r - 1, y, 1, 1, c); f(x + r + 3, y, 1, 1, c);
    }
    f(x + 2, y - 3, 6, 1, c); f(x + 1, y - 5, 1, 3, c); f(x + 4 + g, y - 2, 1, 2, c);
    f(x + 4, y - 8, 3, 4, n ? ropaN : ropa); f(x + 2, y - 7, 2, 1, n ? ropaN : ropa);
    f(x + 4, y - 10, 2, 2, n ? "#96786e" : "#ecbe96"); f(x + 4, y - 11, 3, 1, n ? "#1e1c32" : "#50362c");
}

function ave(f, x, y, seg, color, k = 0) {
    const g = Math.floor(seg * 5 + k) % 2;
    f(x, y, 2, 1, color); f(x - 2, y - g, 2, 1, color); f(x + 2, y - g, 2, 1, color);
}

function brillos(f, seg, x0, x1, y0, y1, color, n = 8) {
    for (let i = 0; i < n; i++) {
        const t = Math.floor(seg * 1.4 + i * 3.1);
        if (azar(t + i) < .6) f(x0 + azar(t * 3.3 + i) * (x1 - x0), y0 + azar(t * 7.1 + i) * (y1 - y0), 2, 1, color);
    }
}

function petalos(f, seg, x0, colores, n = 8, v = 3) {
    for (let i = 0; i < n; i++) {
        const y = (seg * (v + azar(i + 5) * 2) + azar(i + 9) * 70) % 62;
        const x = (azar(i + 17) * 80 - seg * (1 + azar(i)) + Math.sin(seg * 1.2 + i) * 3 + 9000) % 72, g = Math.floor(seg * 3 + i) % 2;
        f(x0 + 2 + x, 7 + y, g ? 2 : 1, g ? 1 : 2, colores[i % colores.length]);
    }
}

function luciernagas(f, seg, x0, n = 9) {
    for (let i = 0; i < n; i++) {
        const v = Math.sin(seg * (.8 + azar(i) * 1.2) + i * 2);
        if (v < .1) continue;
        f(x0 + 6 + azar(i + 3) * 62 + Math.sin(seg * .4 + i) * 3, 34 + azar(i + 8) * 30 + Math.cos(seg * .3 + i) * 2, 1, 1, v > .7 ? "#f4ffa6" : "rgba(208,238,124,.6)");
    }
}

// Detrás de lo más cercano.
const DETRAS = {
    panaderia(f, seg, n) {
        for (let k = 0; k < 4; k++) {
            const t = (seg * .9 + k / 4) % 1;
            f(130 + (k % 2 ? 1 : -1) * t * 5, 55 - Math.sin(t * Math.PI) * 4 + t * 5, 1, 1, n ? "#6c86b8" : "#e8f8fa");
        }
        const c = seg % 29;
        if (c < 12) ciclista(f, 170 - c / 12 * 90, 65, seg, n, [ "#4c8a7e", "#2a4650" ]);
    },
    ovni(f, seg, n) {
        // Cada 50 segundos: la vaca pasta con calma, llega la nave, se la lleva y al rato la vaca vuelve caminando.
        const c = seg % 50, suelo = 57, xNave = 134;
        const pasos = [ [ 0, 116 ], [ 5, 116 ], [ 8, 122 ], [ 14, 122 ], [ 17, 128 ], [ 22, 128 ], [ 24, 133 ], [ 43, 133 ] ];
        let x = 133, anda = false;
        for (let i = 1; i < pasos.length; i++) {
            const [ a, xa ] = pasos[i - 1], [ b, xb ] = pasos[i];
            if (c >= a && c < b) { x = Math.round(xa + (xb - xa) * (c - a) / (b - a)); anda = xa !== xb; }
        }
        if (c >= 43) { x = Math.round(92 + (c - 43) / 7 * 24); anda = true; }
        const sube = c < 43 ? Math.min(1, Math.max(0, (c - 31) / 6)) : 0, y = Math.round(suelo - sube * 30);
        const llega = Math.min(1, Math.max(0, (c - 26) / 3)), sale = Math.max(0, c - 38.5);
        const nx = Math.round(xNave - (1 - llega) ** 2 * 60 + sale * sale * 14), ny = Math.round(18 - (1 - llega) * 12 - sale * sale * 5 + Math.sin(seg * 2));
        const luz = c > 29.5 && c < 37.6;
        if (luz) {
            const largo = Math.min(1, (c - 29.5) / .8) * 40;
            for (let j = 0; j < largo; j += 2) f(nx - 3 - j / 6, ny + 4 + j, 7 + j / 3, 1, n ? "rgba(255,244,160,.5)" : "rgba(255,246,176,.75)");
        }
        if (c < 37 || c >= 43) {
            const vuela = sube > 0, alza = vuela || anda || c > 26 || c % 6 > 4.6;
            const o = n ? "#3e3252" : "#4b3a4a", b = n ? "#c4c0e0" : "#fff8f0", s = n ? "#948cbc" : "#d9c8c8", r = n ? "#a87498" : "#f2a0a8";
            const g = Math.floor(seg * (vuela ? 6 : 4)) % 2, vx = x + (vuela ? Math.round(Math.sin(seg * 3)) : 0);
            f(vx - 6, y - 8, 11, 5, b); f(vx - 6, y - 4, 11, 1, s);
            f(vx - 4, y - 8, 3, 2, o); f(vx, y - 6, 3, 2, o); f(vx + 1, y - 3, 2, 1, r);
            f(vx - 7, y - 8, 1, 3, s); f(vx - 8, y - 6 + (Math.floor(seg * 1.5) % 2), 1, 2, o);
            for (const [ k, a ] of [ [ -6, 0 ], [ -4, 1 ], [ 1, 1 ], [ 4, 0 ] ]) f(vx + k + ((anda || vuela) && a === g ? 1 : 0), y - 3, 1, 3, s);
            // La cabeza baja a comer y mastica; con la nave encima, mira hacia arriba.
            const hx = vx + 5, hy = alza ? y - 11 : y - 5 + (Math.floor(seg * 2.5) % 2);
            f(hx - 1, alza ? y - 8 : y - 7, 2, 3, b);
            f(hx, hy, 4, 4, b); f(hx - 1, hy, 1, 1, o); f(hx + 1, hy - 1, 1, 1, "#ffab63"); f(hx + 2, hy + 1, 1, 1, "#2a2030"); f(hx + 1, hy + 3, 4, 1, r);
            if (!alza) f(hx + 4, hy + 3, 1, 1, n ? "#4a7a5a" : "#4c9c3c");
        }
        if (c > 26 && c < 42) {
            f(nx - 3, ny - 5, 7, 1, n ? "#7cc0c8" : "#c8f4ec"); f(nx - 4, ny - 4, 9, 4, n ? "#5aa0ac" : "#a4e4dc");
            f(nx - 2, ny - 3, 5, 3, "#a4dc52"); f(nx - 1, ny - 2, 1, 1, "#231a3c"); f(nx + 1, ny - 2, 1, 1, "#231a3c");
            f(nx - 9, ny, 19, 2, n ? "#8a78c0" : "#d9cdf3"); f(nx - 7, ny + 2, 15, 1, n ? "#5e4e92" : "#ab97d6");
            for (let k = 0; k < 5; k++) f(nx - 7 + k * 3.5, ny + 1, 1, 1, (Math.floor(seg * 4) + k) % 3 ? "#f584b0" : "#fff2a8");
        }
    },
    correo(f, seg, n) {
        brillos(f, seg, 92, 158, 46, 56, n ? "#5a76a8" : "#f4fbfa", 6);
        const c = seg % 21;
        if (c < 11) {
            const x = 86 + c / 11 * 80, y = 25 + Math.sin(seg * 1.4) * 2;
            ave(f, x, y, seg, n ? "#b0b8d4" : "#ffffff");
            f(x - 1, y + 2, 4, 3, n ? "#c8bcae" : "#fff4dc"); f(x, y + 3, 2, 1, "#c8423e");
        }
    },
    discos(f, seg, n) {
        const c = seg % 32;
        if (c > 11) return;
        const x = 172 - c / 11 * 114, y = 50, a = n ? "#8a5a34" : "#e8a24c", b = n ? "#6a4028" : "#c87c34";
        f(x, y, 34, 13, a); f(x, y, 34, 1, n ? "#b07c4c" : "#f8cc84"); f(x, y + 8, 34, 2, n ? "#a89c90" : "#f6ead2"); f(x + 32, y, 2, 13, b);
        for (let q = 2; q < 31; q += 6) f(x + q, y + 2, 4, 5, n ? "#ffdc8c" : "#bfe0e0");
        f(x + 5, y + 13, 5, 1, "#241c24"); f(x + 25, y + 13, 5, 1, "#241c24"); f(x + 16, y - 6, 1, 6, "#241c24"); f(x + 13, y - 7, 7, 1, "#241c24");
        if (n) f(x - 3, y + 9, 3, 2, "rgba(255,226,150,.5)");
    },
    invernadero(f, seg, n) {
        for (let k = 0; k < 6; k++) {
            const t = (seg * .8 + k / 6) % 1;
            f(130 + (k % 2 ? 1 : -1) * t * 6, 42 - Math.sin(t * Math.PI) * 3 + t * 9, 1, 1, n ? "#7c98c4" : "#f0fcfc");
        }
        if (!n) for (let k = 0; k < 3; k++) {
            const x = 118 + k * 15 + Math.sin(seg * .5 + k * 2) * 10, y = 48 + Math.sin(seg * .9 + k) * 6, g = Math.floor(seg * 6 + k) % 2, c = [ "#f6a03c", "#ffffff", "#f07aa0" ][k];
            f(x, y, 1, 2, "#4a3a34"); f(x - 1 - g, y - 1, 1 + g, 2, c); f(x + 1, y - 1, 1 + g, 2, c);
        } else luciernagas(f, seg, 96, 7);
    },
    pintura(f, seg, n) {
        for (const [x, y] of [ [ 120, 34 ], [ 157, 35 ] ]) for (let k = 0; k < 5; k++) {
            const t = (seg * .35 + k / 5) % 1;
            f(x + Math.sin(t * 5 + seg * .5) + t * 5, y - t * 12, 1 + Math.floor(t * 2.4), 1 + Math.floor(t * 2), `rgba(${n ? "120,124,160" : "255,255,255"},${.6 * (1 - t)})`);
        }
        const c = seg % 24;
        if (c < 9) for (let k = 0; k < 5; k++) ave(f, 96 + c / 9 * 84 - k * 6, 21 + (k % 3) * 4 + Math.sin(seg + k), seg, n ? "#3a3e64" : "#6c7088", k);
    },
    barichara(f, seg, n, momento) {
        if (n) return;
        // Cometas, como las de agosto.
        for (const [x0, y0, a, b, k] of [ [ 104, 18, "#c8443c", "#f4c04c", 0 ], [ 142, 15, "#3f8a6c", "#f6ead0", 2 ] ]) {
            const x = x0 + Math.sin(seg * .6 + k) * 5, y = y0 + Math.sin(seg * .9 + k) * 2.5;
            for (let j = 0; j < 5; j++) f(x - (2 - Math.abs(j - 2)), y + j - 2, 1 + (2 - Math.abs(j - 2)) * 2, 1, j < 2 ? a : b);
            for (let j = 0; j < 7; j++) f(x + Math.sin(seg * 3 + j * .8 + k) * 1.4, y + 4 + j, 1, 1, j % 2 ? a : b);
        }
    },
    wuzhen(f, seg, n) {
        brillos(f, seg, 92, 158, 62, 70, n ? "#6078a4" : "#f0faf2", 6);
        const c = seg % 44;
        if (c > 28) return;
        const x = 82 + c / 28 * 88, y = 65 + Math.round(Math.sin(seg * 1.1) * .6), a = n ? "#1c1a26" : "#4a3224", b = n ? "#2c2a3a" : "#7a5638", r = Math.sin(seg * 1.8);
        f(x, y, 22, 1, b); f(x + 1, y + 1, 20, 1, a); f(x + 8, y - 4, 10, 4, n ? "#20222e" : "#3a3e46"); f(x + 9, y - 5, 8, 1, n ? "#30344a" : "#5a606a");
        f(x + 3, y - 6, 3, 5, n ? "#2a3a58" : "#3f628c"); f(x + 3, y - 8, 2, 2, n ? "#8a7266" : "#e8bc94"); f(x + 1, y - 9, 6, 1, n ? "#7a6a4c" : "#d8b468"); f(x + 3, y - 10, 2, 1, n ? "#7a6a4c" : "#d8b468");
        for (let k = 0; k < 7; k++) f(x + 2 - k * (.5 + r * .15), y - 3 + k, 1, 1, b);
        if (n) { f(x + 19, y - 4, 2, 3, "#ff8a50"); f(x + 18, y + 2, 3, 1, "rgba(255,150,90,.6)"); }
    },
    relojeria(f, seg, n) {
        if (!n) for (let k = 0; k < 4; k++) ave(f, 102 + (seg * 3 + k * 19) % 76, 17 + k * 3 + Math.sin(seg + k) * 2, seg, "#f6f2e8", k);
    },
    arbol(f, seg, n) {
        // Una ardilla cruza el puente colgante.
        const c = seg % 19;
        if (c < 7) {
            const x = 108 + c / 7 * 54, t = (x - 104) / 62, y = 44 + 6 * Math.sin(t * Math.PI) - Math.abs(Math.sin(seg * 9)) * 1.5, a = n ? "#4a2c30" : "#c06a34", b = n ? "#6a4438" : "#e89c58";
            f(x, y - 3, 5, 3, a); f(x + 4, y - 5, 3, 3, a); f(x + 5, y - 6, 1, 1, a); f(x + 6, y - 4, 1, 1, "#241c1c"); f(x - 2, y - 6, 2, 5, b); f(x - 1, y - 7, 2, 2, b); f(x + 1, y, 1, 1, a); f(x + 4, y, 1, 1, a);
        }
    },
    botica(f, seg, n) {
        for (let k = 0; k < 3; k++) {
            const x = 84 + (seg * (1 + k * .5) + k * 47) % 120 - 26, y = 39 + k * 5, c = n ? `rgba(96,110,150,${.4 - k * .08})` : `rgba(248,250,242,${.65 - k * .13})`;
            f(x, y, 26, 1, c); f(x + 5, y - 1, 14, 1, c); f(x + 3, y + 1, 19, 1, c);
        }
    },
    heladeria(f, seg, n) {
        brillos(f, seg, 94, 160, 45, 56, n ? "#5a7cb0" : "#f4fdfc", 7);
        for (let k = 0; k < 24; k++) {
            const a = k / 24 * TAU + seg * .25;
            f(134 + 20 * Math.cos(a), 29 + 20 * Math.sin(a), 1, 1, (k + Math.floor(seg * 2)) % 3 ? n ? "#ffd88a" : "#ffffff" : "#f07a98");
        }
    },
    tayrona(f, seg, n) {
        const o = Math.sin(seg * .7);
        for (let x = 94; x < 166; x++) f(x, 62 + Math.sin(x / 9) + o * 1.6, 1, 1, n ? "#7488b4" : "#f8fffa");
        brillos(f, seg, 96, 162, 47, 58, n ? "#5a78ac" : "#eafffa", 8);
        const c = seg % 22;
        if (!n && c < 9) for (let k = 0; k < 2; k++) {
            const x = 90 + c / 9 * 84 - k * 9, y = 20 + k * 4 + Math.sin(seg * 1.3 + k) * 2, g = Math.floor(seg * 5 + k) % 2;
            f(x, y, 5, 2, "#d8483c"); f(x - 4, y + 1, 4, 1, "#2f5ab0"); f(x + 5, y, 1, 1, "#fff6e4"); f(x + 1, y - 2 + g * 3, 2, 2, "#f0b03c"); f(x, y - 3 + g * 5, 2, 1, "#2f8ab0");
        }
    },
    submarino(f, seg, n) {
        for (let i = 0; i < 9; i++) {
            const t = (seg * (.09 + azar(i) * .07) + azar(i + 4)) % 1, s = 1 + (i % 3 === 0);
            f(100 + azar(i + 11) * 64 + Math.sin(seg * 2 + i) * 1.5, 68 - t * 62, s, s, n ? "#7ca8dc" : "#d4f8f2");
        }
        const c = seg % 27;
        if (c < 14) for (let k = 0; k < 4; k++) {
            const x = 172 - c / 14 * 88 + k * 7, y = 27 + (k % 2) * 5 + Math.sin(seg * 1.7 + k), a = n ? "#a88448" : "#f4c04c";
            f(x, y, 4, 3, a); f(x + 1, y - 1, 2, 1, a); f(x + 4, y + Math.floor(seg * 6 + k) % 2, 2, 2, a); f(x + 1, y + 1, 1, 1, "#141a26");
        }
        for (const [x0, y0, k] of [ [ 112, 40, 0 ], [ 152, 24, 2 ] ]) {
            const x = x0 + Math.sin(seg * .3 + k) * 4, p = Math.floor(seg * 1.6 + k) % 2, y = y0 + Math.sin(seg * .8 + k) * 4, a = n ? "#f0a4e0" : "#f8b8d4";
            f(x - 2, y - 2, 5, 1, a); f(x - 3 - p, y - 1, 7 + p * 2, 2, a); f(x - 1, y - 2, 1, 1, "#ffffff");
            for (let j = 0; j < 6; j++) for (const q of [ -2, 0, 2 ]) if ((j + q + Math.floor(seg * 3)) % 3) f(x + q + Math.sin(seg * 2 + j * .7) * .8, y + 1 + j, 1, 1, n ? "rgba(240,164,224,.7)" : "rgba(255,214,232,.8)");
        }
    },
    faro(f, seg, n, momento) {
        brillos(f, seg, 94, 160, 44, 60, n ? "#4e6ca0" : "#f0fafa", 8);
        const c = seg % 48;
        if (c < 34) {
            const x = 86 + c / 34 * 34, y = 55 + Math.round(Math.sin(seg * 1.2) * .6), v = n ? "#8a92b4" : "#fffdf6";
            f(x, y, 9, 1, n ? "#3a2434" : "#a8383a"); f(x + 1, y + 1, 7, 1, n ? "#2a1a2a" : "#7c2a30"); f(x + 4, y - 9, 1, 9, n ? "#241c24" : "#6a4a38");
            for (let j = 0; j < 7; j++) { f(x + 5, y - 8 + j, 1 + j / 2, 1, v); f(x + 3 - j / 3, y - 7 + j, 1 + j / 3, 1, v); }
        }
        if (momento !== "dia") {
            // El haz gira: se abre, se acorta y pasa al otro lado.
            const a = Math.cos(seg * .55), l = Math.abs(a) * 60, s = Math.sign(a);
            for (let i = 4; i < l; i += 1) {
                const h = 1 + i / 11, q = n ? .5 : .3;
                f(142 + s * i, 19 - h / 2, 1, h, `rgba(255,240,178,${q * (1 - i / 66)})`);
            }
            f(140, 17, 5, 5, "#fff6cc");
        }
    },
    costura(f, seg, n) {
        const c = seg % 33;
        if (c < 12) ciclista(f, 166 - c / 12 * 86, 65, seg, n, [ "#d25a68", "#6a3448" ]);
    },
    suzhou(f, seg, n) {
        brillos(f, seg, 94, 160, 58, 70, n ? "#5c7ca0" : "#ecfaee", 6);
        // Una carpa salta en el estanque.
        const c = seg % 13, a = n ? "#a05848" : "#e8703c", b = n ? "#9c9cb4" : "#fff4e4";
        if (c < 1.2) {
            const t = c / 1.2, x = 132 + t * 14, y = 67 - Math.sin(t * Math.PI) * 11, d = t < .5 ? -1 : 1;
            f(x, y, 4, 2, a); f(x + 1, y + 1, 3, 1, b); f(x - 2, y - d, 2, 2, a);
        } else if (c < 2.4) f(146 - (c - 1.2) * 4, 67, 2 + (c - 1.2) * 8, 1, n ? "#7c9cbc" : "#f4fff8");
        if (!n) for (let k = 0; k < 2; k++) {
            const x = 116 + k * 28 + Math.sin(seg * .6 + k * 2) * 12, y = 54 + Math.sin(seg * 1.1 + k * 3) * 5, g = Math.floor(seg * 9 + k) % 2;
            f(x, y, 4, 1, [ "#c8443c", "#2c7c9c" ][k]); f(x + 2, y - 1 - g, 1, 1 + g, "#f4fcff"); f(x + 3, y - 1, 1, 1, "#f4fcff"); f(x + 2, y + 1, 1, 1, "#d4ecf0");
        }
    },
    xian(f, seg, n) {
        if (n) {
            // Las ventanas del campanario titilan.
            for (let k = 0; k < 5; k++) if (Math.sin(seg * 1.7 + k * 2.3) > .4) f(120 + k * 4, 35, 2, 4, "#fff0b0");
            return;
        }
        for (let k = 0; k < 4; k++) ave(f, 98 + (seg * 5 + k * 17) % 70, 15 + k * 3 + Math.sin(seg * 1.4 + k) * 2.5, seg, "#3c4450", k);
        // Una cometa de golondrina, con dos colas.
        const x = 155 + Math.sin(seg * .5) * 4, y = 17 + Math.sin(seg * .8) * 2.5;
        f(x - 5, y, 11, 1, "#c8402e"); f(x - 4, y + 1, 9, 1, "#e4684a"); f(x - 1, y - 2, 3, 6, "#24525c"); f(x, y - 1, 1, 2, "#f8d878");
        for (let j = 0; j < 6; j++) for (const s of [ -1, 1 ]) f(x + s * (1 + j * .5) + Math.sin(seg * 3 + j) * .7, y + 4 + j, 1, 1, j % 2 ? "#f8d878" : "#c8402e");
    },
    urumqi(f, seg, n) {
        if (n) return;
        const c = seg % 20;
        if (c < 10) for (let k = 0; k < 7; k++) ave(f, 92 + c / 10 * 90 - (k % 4) * 6, 24 + (k % 3) * 3 + Math.sin(seg * 1.3 + k) * 2, seg, k % 3 ? "#ffffff" : "#c8d4e0", k);
        // Un burrito con su carreta de melones.
        const d = seg % 37;
        if (d > 14 && d < 33) {
            const x = 172 - (d - 14) / 19 * 96, g = Math.floor(seg * 5) % 2, a = "#8c7c74", b = "#6c5c58";
            f(x, 60, 7, 3, a); f(x - 3, 58, 3, 3, a); f(x - 2, 56, 1, 2, b); f(x - 4, 60, 1, 1, "#e4d8cc"); f(x + g, 63, 1, 3, b); f(x + 5 - g, 63, 1, 3, b); f(x + 2, 59, 4, 1, "#c03848");
            f(x + 7, 61, 4, 1, "#8a4e28"); f(x + 10, 60, 13, 3, "#b4743c"); f(x + 10, 60, 13, 1, "#f0c888");
            for (let k = 0; k < 4; k++) f(x + 11 + k * 3, 58, 3, 2, k % 2 ? "#d8c040" : "#7cac50");
            f(x + 14, 63, 4, 4, "#5a3018"); f(x + 15, 64, 2, 2, "#d49c5c");
        }
    },
    chaoshan(f, seg, n) {
        brillos(f, seg, 94, 160, 62, 72, n ? "#5480a0" : "#f0fcf0", 7);
        const c = seg % 25;
        if (!n && c < 11) for (let k = 0; k < 3; k++) {
            const x = 92 + c / 11 * 84 - k * 9, y = 23 + k * 4 + Math.sin(seg + k) * 2, g = Math.floor(seg * 3 + k) % 2;
            f(x, y, 5, 1, "#ffffff"); f(x + 5, y - 1, 2, 1, "#ffffff"); f(x + 7, y - 1, 1, 1, "#f0a030"); f(x + 1, y - (g ? 2 : -1), 3, 2, "#f0f4f4"); f(x - 2, y, 2, 1, "#3c4448");
        }
        if (n) for (let k = 0; k < 6; k++) if (Math.sin(seg * 1.5 + k * 1.9) > -.2) f(96 + k * 12, 53, 2, 2, "#ff9c58");
    },
    zhuhai(f, seg, n) {
        brillos(f, seg, 94, 162, 53, 68, n ? "#5c84b8" : "#f4fffa", 8);
        // Un velero cruza la bahía y las gaviotas dan vueltas.
        const x = 172 - seg % 46 / 46 * 96, a = n ? "#8c94b8" : "#ffffff", b = n ? "#7c5c78" : "#f4a0ac";
        f(x, 56, 9, 1, n ? "#2c3450" : "#2c6c84"); f(x + 1, 57, 7, 1, n ? "#2c3450" : "#2c6c84"); f(x + 4, 47, 1, 9, "#9c8468");
        for (let j = 0; j < 7; j++) { f(x + 5, 48 + j, 1 + j / 2, 1, a); f(x + 3 - j / 3, 49 + j, 1 + j / 3, 1, b); }
        if (!n) for (let k = 0; k < 3; k++) ave(f, 96 + (seg * 4 + k * 23) % 68, 17 + k * 5 + Math.sin(seg * 1.2 + k) * 3, seg, "#ffffff", k);
        // La perla destella.
        if (seg % 5 < .5) { f(143, 20, 1, 3, "#ffffff"); f(141, 24, 7, 1, "rgba(255,255,255,.7)"); }
    },
    shanghai(f, seg, n) {
        brillos(f, seg, 94, 162, 55, 65, n ? "#7c84b8" : "#f0f4d8", 7);
        // De noche, la torre cambia de color y sube la luz.
        if (n) {
            const c = [ "#ff9cc8", "#9cc4ff", "#ffe08c", "#b0f0d0" ][Math.floor(seg * .8) % 4], p = Math.floor(seg * 2) % 3;
            f(...[ [ 112, 42, 11, 1 ], [ 114, 24, 7, 1 ], [ 116, 17, 3, 1 ] ][p], c);
            for (let k = 0; k < 6; k++) if (Math.sin(seg * 1.3 + k * 2.1) > .2) f(142 + k % 3 * 2, 14 + k * 6, 1, 1, "#ffe8a8");
        } else for (let k = 0; k < 3; k++) ave(f, 98 + (seg * 5 + k * 19) % 66, 13 + k * 4 + Math.sin(seg * 1.3 + k) * 2, seg, "#5c6c78", k);
        // Una barcaza pasa despacio.
        const x = 80 + seg % 41 / 41 * 96;
        f(x, 62, 16, 2, n ? "#1c2038" : "#4c5c64"); f(x + 11, 59, 4, 3, n ? "#4c5074" : "#e4dcc4"); f(x + 2, 61, 8, 1, n ? "#5c4458" : "#b87048");
        if (n) f(x + 12, 60, 2, 1, "#ffd98c");
    },
    chengdu(f, seg, n) {
        brillos(f, seg, 100, 160, 60, 67, n ? "#5c80a4" : "#f0fce0", 5);
        // Farolitos que se mecen en el puente.
        for (let k = 0; k < 4; k++) {
            const x = 106 + k * 17 + Math.round(Math.sin(seg * 1.4 + k) * .8);
            f(x, 47, 1, 1, "#7c3424"); f(x - 1, 48, 3, 2, n ? "#ff9c58" : "#e05c40");
        }
        if (!n) for (let k = 0; k < 3; k++) ave(f, 162 - (seg * 4 + k * 14) % 66, 19 + k * 4 + Math.sin(seg + k) * 2, seg, "#f8fcf4", k);
    },
    harbin(f, seg, n) {
        // De noche los castillos titilan de colores; de día brilla el hielo.
        for (let k = 0; k < 9; k++) {
            const t = Math.floor(seg * 1.1 + k * 1.7);
            if (azar(t + k) < .55) f(109 + azar(t * 2.3 + k) * 42, 30 + azar(t * 5.1 + k) * 24, n ? 2 : 1, 1, n ? [ "#ffc4e4", "#c4d8ff", "#c8ffe8", "#ffe8b0" ][(t + k) % 4] : "#ffffff");
        }
        // Un trineo pasa por la nieve.
        const c = seg % 27;
        if (c < 9) {
            const x = 90 + c / 9 * 84, r = n ? "#8c3448" : "#d84048", m = n ? "#4c3038" : "#8c5434";
            f(x, 63, 11, 1, m); f(x + 10, 61, 1, 2, m); f(x + 1, 61, 8, 1, m); f(x + 3, 57, 4, 4, r); f(x + 4, 54, 3, 3, n ? "#96786e" : "#ecbe96"); f(x + 3, 53, 5, 1, n ? "#5c84a8" : "#4c8cc8"); f(x + 1, 58, 2, 1, n ? "#5c84a8" : "#4c8cc8"); f(x - 4, 64, 4, 1, "#ffffff");
        }
    }
};

// Delante de todo el paisaje.
const DELANTE = {
    panaderia(f, seg, n) { petalos(f, seg, 92, n ? [ "#5a6a48" ] : [ "#97b96a", "#c3d68c" ], 4, 2); },
    wuzhen(f, seg, n) { petalos(f, seg, 88, n ? [ "#5e7a60" ] : [ "#bfdb94", "#97c07e" ], 5, 2); },
    arbol(f, seg, n, momento) {
        if (n || momento === "atardecer") luciernagas(f, seg, 90, 12); else petalos(f, seg, 90, [ "#d8e88c", "#b0d07a" ], 5, 2);
    },
    costura(f, seg, n) { petalos(f, seg, 92, n ? [ "#6a588c" ] : [ "#bca0e0", "#dcc8f4", "#9c7cc4" ], 9, 3); },
    suzhou(f, seg, n) { petalos(f, seg, 92, n ? [ "#5c4c84" ] : [ "#b89cdc", "#dccaf2" ], 6, 2); },
    urumqi(f, seg, n) { petalos(f, seg, 94, n ? [ "#3c5648" ] : [ "#8cb85c", "#c0d884" ], 3, 2); },
    shanghai(f, seg, n) { petalos(f, seg, 92, n ? [ "#6c6440" ] : [ "#d8cc64", "#f0e498" ], 3, 2); },
    chengdu(f, seg, n) { petalos(f, seg, 92, n ? [ "#3c5c44" ] : [ "#74ac5c", "#b0d47c" ], 5, 2); },
    harbin(f, seg, n) {
        // Nieve en dos planos.
        for (let i = 0; i < 26; i++) {
            const k = i % 3 === 0, y = (seg * (k ? 6 : 3.4) + azar(i + 3) * 70) % 62, x = (azar(i + 31) * 72 + Math.sin(seg * .7 + i) * 3 + 72) % 72;
            f(94 + x, 7 + y, k ? 2 : 1, k ? 2 : 1, n ? k ? "#c8d4f4" : "#8c9ccc" : "#ffffff");
        }
    }
};

// Las agujas del reloj de la torre: dan la hora de verdad. Van sobre el vidrio, en medidas de la ventana.
function agujas(m, x0, y0, n) {
    const d = new Date, min = d.getMinutes(), hora = d.getHours() % 12 + min / 60;
    for (const [a, largo, w, c] of [ [ hora / 12, 14, 3, 0 ], [ min / 60, 22, 2, 0 ] ]) {
        m.fillStyle = n ? "#0c1020" : "#2c2430";
        for (let r = -4; r <= largo; r += .5) m.fillRect(Math.round(x0 + 33 + Math.sin(a * TAU) * r - w / 2), Math.round(y0 + 30 - Math.cos(a * TAU) * r - w / 2), w, w);
    }
    m.fillStyle = "#e0b04c";
    m.fillRect(x0 + 31, y0 + 28, 4, 4);
}

export function animar2027(m, capa, donde, cuarto, seg, momento, gris) {
    const lista = donde === "detras" ? DETRAS : DELANTE, n = momento === "noche", foco = CUARTOS_2027[cuarto].foco;
    if (lista[cuarto] && !(gris && donde === "delante")) lista[cuarto]((x, y, w, h, c) => {
        m.fillStyle = c;
        m.fillRect(Math.round(capa.x + x - foco), Math.round(capa.y + y - 3), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
    }, seg, n, momento);
}

export function sobreVidrio2027(m, x0, y0, cuarto, momento) {
    if (cuarto === "relojeria") agujas(m, x0, y0, momento === "noche");
}
