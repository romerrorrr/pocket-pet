// Los dos eternos de Matcha Lake: el cielo mientras pican, lo que pasa antes de que salgan y el lugar de su cinemática.
// Fuzhu trae la inundación y una estación en cada cuerno; Zhulong abre los ojos y es de día, los cierra y es de noche.
import { BAYER, TAU, anillo, azar, degradado, elipse, estrella, guardados, lienzo, lim, nube, porPunto, rgba, suave } from "./trazosEternos.js";

// ---------------------------------------------------------------- Fuzhu: el bosque de cipreses, en sus cuatro estaciones
const ESTACION = [
    { cielo: [ "#7c9cc8", "#a8c0d8", "#dcd0dc", "#fce0d4", "#fff0d8" ], lejos: [ "#a8b4c4", "#bcc4c8" ], copa: [ "#6c5474", "#a86488", "#e898b0", "#ffd4d8" ], copa2: [ "#305848", "#548c58", "#94c468", "#d8f090" ], cae: [ "#ffc0d0", "#fff0ec" ] },
    { cielo: [ "#3c8cb4", "#64b4c4", "#9cd4c4", "#d4ecb8", "#fff4b8" ], lejos: [ "#6ca8a0", "#84bca4" ], copa: [ "#0c3c38", "#186048", "#34905c", "#84cc74" ], copa2: [ "#0a3034", "#145040", "#2c7c50", "#6cb864" ], cae: [ "#e8ff9c", "#fffbd0" ] },
    { cielo: [ "#6c4878", "#b05c70", "#e88458", "#fcb860", "#ffe08c" ], lejos: [ "#b47468", "#cc9070" ], copa: [ "#581c28", "#983824", "#dc6c2c", "#ffb454" ], copa2: [ "#48182c", "#803028", "#bc5428", "#f09040" ], cae: [ "#ff9440", "#ffd070" ] },
    { cielo: [ "#5470a8", "#809cc8", "#b0c8e0", "#dce4f0", "#fff0ec" ], lejos: [ "#98acd0", "#b0c0dc" ], copa: [ "#40547c", "#7c98c4", "#d0e0f4", "#ffffff" ], copa2: [ "#384870", "#6c88b8", "#b8d0ec", "#f8fcff" ], cae: [ "#ffffff", "#d4e8ff" ] }
];

// Un ciprés: tronco que se ensancha en el agua y copa por pisos, con la luz a la izquierda.
function cipres(g, x, base, h, T, sem, tronco) {
    const tr = Math.max(1, Math.round(h * .034)), sube = Math.round(h * .2);
    for (let y = 0; y < h * .86; y++) {
        const w = tr + Math.round(tr * 1.6 * Math.max(0, 1 - y / (h * .13)) ** 2);
        g.fillStyle = tronco[0];
        g.fillRect(x - w, base - y, w * 2 + 1, 1);
        g.fillStyle = tronco[1];
        g.fillRect(x - w, base - y, Math.max(1, Math.round(w * .6)), 1);
    }
    for (let y = h; y > sube; y--) {
        const u = 1 - (y - sube) / (h - sube), piso = Math.max(3, Math.round(h * .07)), f = ((y + sem * 3) % piso) / piso, w = Math.round(h * .19 * Math.pow(u, .72) * (.62 + .48 * (1 - f)) * (.86 + .28 * azar(y * 3 + sem)));
        for (let i = -w; i <= w; i++) {
            if (Math.abs(i) > w - 2 && azar(i * 7 + y * 13 + sem) > .62) continue;
            const q = .55 - i / (w + 1) * .42 - f * .55 + (1 - u) * .15 + (BAYER[(base - y + 400) % 4 * 4 + (x + i + 400) % 4] / 16 - .5) * .36;
            g.fillStyle = T[Math.max(0, Math.min(3, Math.floor(q * 4)))];
            g.fillRect(x + i, base - y, 1, 1);
        }
    }
}

// El bosque entero de una estación, con el agua a la altura `hor`. Se dibuja una vez y se guarda.
function bosque(W, hor, k, ancho = W) {
    const clave = `bosque${W}x${hor}x${ancho}x${k}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(ancho, hor), g = c.getContext("2d"), E = ESTACION[k], tr = k === 3 ? [ "#3c3c5c", "#6c6c8c" ] : [ "#38283c", "#7c5450" ];
    g.drawImage(degradado(ancho, hor, E.cielo), 0, 0);
    // el sol, bajo, entre la niebla
    for (const [ r, col ] of [ [ .30, E.cielo[3] ], [ .22, E.cielo[4] ], [ .13, "#fffdf0" ] ]) {
        const R = Math.round(hor * r), cx = Math.round(ancho * .5), cy = Math.round(hor * .56);
        g.fillStyle = col;
        for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (1 - Math.hypot(x, y) / R > BAYER[(y + 400) % 4 * 4 + (x + 400) % 4] / 40) g.fillRect(cx + x, cy + y, 1, 1);
    }
    for (let x = 0; x < ancho; x++) {
        const v = x / ancho * TAU, a = hor * .30 + hor * .10 * Math.sin(v + 1) + hor * .05 * Math.sin(v * 3), b = hor * .2 + hor * .05 * Math.sin(v * 2 + 2) + (x * 7 % 5) * .6;
        g.fillStyle = E.lejos[1];
        g.fillRect(x, hor - Math.round(a), 1, Math.round(a));
        g.fillStyle = E.lejos[0];
        g.fillRect(x, hor - Math.round(b), 1, Math.round(b));
    }
    const mezcla = (a, b, q) => "#" + [ 1, 3, 5 ].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - q) + parseInt(b.slice(i, i + 2), 16) * q).toString(16).padStart(2, "0")).join("");
    for (const [ n, alto, niebla, hueco ] of [ [ 26, .42, .55, 0 ], [ 15, .66, .28, .12 ], [ 9, 1.02, 0, .27 ] ]) for (let i = 0; i < n * ancho / 400; i++) {
        const x = Math.round((i + .2 + .6 * azar(i + n)) / (n * ancho / 400) * ancho), lejos = Math.abs(x / ancho - .5);
        if (lejos < hueco) continue;
        const T = (azar(i + n * 2) > .5 ? E.copa : E.copa2).map(q => mezcla(q, E.cielo[3], niebla));
        // los de la orilla se repiten al otro lado, para que el bosque pueda correr sin costura
        for (const dx of [ 0, -ancho, ancho ]) if (x + dx > -60 && x + dx < ancho + 60) cipres(g, x + dx, hor - 1, Math.round(hor * alto * (.82 + .3 * azar(i * 3 + n))), T, i + n, tr.map(q => mezcla(q, E.cielo[3], niebla)));
    }
    guardados.set(clave, c);
    return c;
}

// El bosque en la estación `f` (0 a 4, con decimales): la que llega avanza de izquierda a derecha con el filo desflecado.
function pintarBosque(m, W, hor, f, corre = 0) {
    const a = Math.floor(f) % 4, q = f % 1, A = bosque(W, hor, a), B = bosque(W, hor, (a + 1) % 4), paso = ((corre % W) + W) % W;
    const pon = (img, hasta) => {
        for (const x0 of corre ? [ -paso, W - paso ] : [ 0 ]) if (hasta >= W) m.drawImage(img, Math.round(x0), 0); else for (let y = 0; y < hor; y += 2) {
            const borde = Math.round(hasta + 26 * (azar(y) - .5) + 8 * Math.sin(y * .2)), x1 = Math.min(W, borde - Math.round(x0));
            if (borde > 0 && x1 > 0) m.drawImage(img, 0, y, x1, 2, Math.round(x0), y, x1, 2);
        }
    };
    pon(A, W);
    if (q > .5) pon(B, W * 1.1 * (q - .5) * 2);
}

// El agua es un espejo de lo que ya está pintado encima.
function espejo(m, W, H, hor, e, E, tonos) {
    const cv = m.canvas;
    for (let y = hor; y < H; y++) {
        const d = y - hor, de = Math.max(0, Math.round(hor - 1 - d * 1.25)), x = Math.round(Math.sin(y * .55 - e * 3) * (1 + d * .05));
        m.drawImage(cv, 0, de, W, 1, x, y, W, 1);
    }
    m.globalAlpha = .42;
    m.drawImage(degradado(W, H - hor, tonos), 0, hor);
    m.globalAlpha = 1;
    for (let i = 0; i < 60; i++) {
        const q = azar(i) ** 1.4, y = hor + 2 + q * (H - hor - 3), L = 6 + azar(i + 3) * 34 * (.4 + q), x = (azar(i + 7) * (W + 140) + e * (10 + 40 * q)) % (W + 140) - 70;
        m.fillStyle = i % 3 ? rgba(E.luz, .55) : "rgba(255,255,255,.75)";
        m.fillRect(Math.round(x), Math.round(y), Math.round(L * (.6 + .4 * Math.sin(e * 2 + i))), 1);
    }
    m.fillStyle = "rgba(255,255,255,.8)";
    m.fillRect(0, hor, W, 1);
}

// Pétalos, pelusa, hojas de cobre o nieve, según la estación.
function caen(m, W, H, e, f, n, prisa = 1) {
    const a = Math.floor(f) % 4, q = f % 1;
    for (let i = 0; i < n; i++) {
        const u = (azar(i) + e * (.06 + azar(i + 2) * .07) * prisa) % 1, x = ((azar(i + 30) * 1.3 + Math.sin(e * 1.4 + i) * .025 - u * .28 * prisa) % 1.2 + 1.2) % 1.2 * W - 10, y = (u * 1.1 - .05) * H;
        const k = q > .5 && x / W < (q - .5) * 2.2 ? (a + 1) % 4 : a, T = ESTACION[k].cae, g = Math.floor(e * 5 + i) % 4;
        m.fillStyle = T[i % 2];
        if (k === 3) m.fillRect(Math.round(x), Math.round(y), 1 + i % 2, 1 + i % 2); else if (k === 1) m.fillRect(Math.round(x), Math.round(y), 1, 1); else {
            m.fillRect(Math.round(x), Math.round(y), g === 1 ? 1 : 3, g === 3 ? 1 : 2);
            if (k === 2) m.fillRect(Math.round(x) + 1, Math.round(y) - 1, 1, 4);
        }
    }
}

// La luz que trae: un disco pálido, rayos que giran despacio y bancos de niebla que dejan el bosque lejos.
const TONO_LUZ = [ [ 255, 253, 244 ], [ 236, 246, 250 ], [ 255, 244, 224 ] ];

function niebla(m, W, hor, e, cx, cy, q) {
    const paso = Math.floor(e * 8), clave = `niebla${W}x${hor}`, R = hor * .52;
    let c = guardados.get(clave);
    if (!c) {
        guardados.set(clave, c = lienzo(W, hor));
        // lo que no cambia se mide una sola vez: el resplandor y el ángulo de cada punto
        c.luz = new Float32Array(W * hor);
        c.an = new Uint8Array(W * hor);
        c.rayo = new Float32Array(W * hor);
        for (let y = 0, o = 0; y < hor; y++) for (let x = 0; x < W; x++, o++) {
            const d = Math.hypot(x - cx, y - cy);
            c.luz[o] = d < R ? .66 + .4 * (1 - d / R) : .44 * Math.exp(-(d - R) / (hor * .2));
            c.an[o] = Math.floor((Math.atan2(y - cy, x - cx) / TAU + 1) * 256) % 256;
            c.rayo[o] = .46 * Math.max(0, 1 - d / (hor * 1.9));
        }
    }
    if (c.paso !== paso) {
        c.paso = paso;
        const giro = Float32Array.from({ length: 256 }, (_, i) => Math.max(0, Math.sin(i / 256 * TAU * 11 + e * .22) * .6 + Math.sin(i / 256 * TAU * 7 - e * .15) * .5));
        const b1 = Float32Array.from({ length: W }, (_, x) => hor * (.90 + .04 * Math.sin(x * .013 + e * .3))), b2 = Float32Array.from({ length: W }, (_, x) => hor * (.58 + .06 * Math.sin(x * .017 - e * .22))), g1 = Float32Array.from({ length: W }, (_, x) => .72 + .24 * Math.sin(x * .03 - e * .5));
        porPunto(c.getContext("2d"), W, hor, (x, y, b) => {
            const o = y * W + x, luz = c.luz[o], banco = Math.max(Math.max(0, 1 - Math.abs(y - b1[x]) / (hor * .2)) * g1[x], .5 * Math.max(0, 1 - Math.abs(y - b2[x]) / (hor * .07)));
            return Math.max(luz, banco) + giro[c.an[o]] * c.rayo[o] + .06 > b ? luz >= .66 ? TONO_LUZ[0] : banco > luz ? TONO_LUZ[1] : TONO_LUZ[2] : 0;
        });
    }
    m.globalAlpha = .62 * q;
    m.drawImage(c, 0, 0);
    m.globalAlpha = 1;
}

// Un cuerno que asoma: una vara con sus puntas y las hojas de su estación.
const VARA = [ [ 0, 0, 3, -18, 3 ], [ 3, -18, 9, -38, 2 ], [ 9, -38, 8, -58, 1 ], [ 1, -12, -11, -27, 1 ], [ 5, -25, 19, -37, 1 ], [ 8, -36, -4, -51, 1 ], [ 9, -45, 20, -59, 1 ] ];

function cuerno(m, x, y, k, esc, dir, agua = 999, sem = 0, t = 0) {
    const T = ESTACION[k], pon = (px, py, w, h, c) => {
        if (py >= agua) return;
        m.fillStyle = c;
        m.fillRect(Math.round(px), Math.round(py), w, Math.min(h, Math.max(1, Math.round(agua - py))));
    };
    VARA.forEach(([ a, b, c, d, g ]) => {
        const n = Math.ceil(Math.hypot(c - a, d - b) * esc);
        for (let i = 0; i <= n; i++) {
            const px = x + dir * (a + (c - a) * i / n) * esc, py = y + (b + (d - b) * i / n) * esc, w = Math.max(1, Math.round(g * esc * .7));
            pon(px, py, w + 1, 1, "#3c2830");
            pon(px, py, w, 1, "#94684c");
        }
    });
    VARA.slice(1).forEach(([ a, b, c, d ], j) => {
        for (let i = 2; i < 9; i++) for (const l of [ -1, 1 ]) {
            const u = i / 8, L = (3 + 2 * azar(i + j * 9 + sem)) * esc, px = x + dir * (a + (c - a) * u) * esc, py = y + (b + (d - b) * u) * esc, mece = Math.sin(t * 2 + i + j);
            for (let z = 1; z <= (k === 3 ? 2 : L); z++) {
                const s = (i + j + z + (l > 0)) % 3;
                if (k === 3) pon(px + l * z, py - 1, 1, 2, s ? "#ffffff" : "#b4d0ec"); else pon(px + l * z, py + z * .35 * mece - z * .25, 1, 2, k === 0 && z > L - 2 ? s ? "#ffd0d8" : "#f098b0" : k === 0 ? [ "#58a044", "#98d460", "#d4f490" ][s] : T.copa[1 + s]);
            }
        }
    });
}

// La garza que se paró donde no era.
function garza(m, x, y, vuela, e) {
    x = Math.round(x);
    y = Math.round(y);
    const caja = (a, b, w, h, c = "#ffffff") => {
        m.fillStyle = c;
        m.fillRect(x + a, y + b, w, h);
    };
    if (!vuela) {
        caja(-1, -7, 1, 7, "#3c2c3c");
        caja(2, -7, 1, 7, "#3c2c3c");
        caja(-3, -15, 9, 8);
        caja(-2, -16, 7, 1);
        caja(4, -13, 4, 4);
        caja(7, -11, 3, 2, "#c8d8ec");
        caja(-3, -9, 7, 2, "#c8d8ec");
        caja(-4, -21, 3, 8);
        caja(-3, -25, 3, 5);
        caja(-5, -28, 5, 4);
        caja(-11, -26, 6, 1, "#f0b43c");
        caja(-4, -27, 1, 1, "#201830");
        caja(0, -29, 4, 1, "#c8d8ec");
        return;
    }
    const a = Math.sin(e * 13);
    caja(-6, -2, 13, 4);
    caja(-11, -5, 6, 3);
    caja(-14, -6, 4, 3);
    caja(-19, -5, 5, 1, "#f0b43c");
    caja(7, 0, 9, 1, "#3c2c3c");
    for (let j = 0; j < 15; j++) {
        const h = Math.round(-a * j * .95);
        caja(-2 - Math.round(j * .2), -2 + h, 7 - (j >> 2), 2, j > 11 ? "#c8d8ec" : "#ffffff");
    }
}

const fuzhu = {
    cielo(m, E, { t, k, captura, W, H, HOR, calma }) {
        // una estación tras otra, más rápido mientras más cerca está
        const f = calma ? 2 : t * .42 + captura * captura * 5, hor = HOR + 6;
        m.globalAlpha = k;
        pintarBosque(m, W, hor, f);
        m.globalAlpha = k * .55;
        m.drawImage(degradado(W + 8, H - hor, [ "#e0fce8", "#84d4c0", "#3c9ca0", "#1c6880", "#104860" ]), -4, hor);
        m.globalAlpha = k;
        for (let y = hor; y < hor + 42; y++) if (BAYER[y % 4 * 4] / 16 > (y - hor) / 42 - .1) m.drawImage(bosque(W, hor, Math.floor(f) % 4), 0, Math.max(0, hor - 1 - Math.round((y - hor) * 1.5)), W, 1, Math.round(Math.sin(y * .6 - t * 4) * 2), y, W, 1);
        caen(m, W, H, t, f, 46, 1.6);
        m.globalAlpha = 1;
    },
    sombra(m, E, { t, sale, x, cy }) {
        // cuatro ramas dan vueltas alrededor del corcho, cada una en otra estación
        const P = [ 0, 1, 2, 3 ].map(i => {
            const a = t * .7 + i * TAU / 4 + .5;
            return { i, px: x + Math.cos(a) * 74, py: cy + 2 + Math.sin(a) * 17 };
        }).sort((a, b) => a.py - b.py);
        m.fillStyle = rgba([ 12, 44, 64 ], .55);
        elipse(m, x, cy, 88 * sale, 22 * sale);
        for (const { i, px, py } of P) {
            m.fillStyle = rgba(E.luz, .9);
            anillo(m, px, py, 9 + 3 * Math.sin(t * 4 + i), 3);
            cuerno(m, px, py + 34 * (1 - sale), i, .62, i % 2 ? 1 : -1, py + 1, i, t);
        }
    },
    // Una garza parada en una rama, en un bosque en calma. Las ramas son cuatro, y se levantan.
    antes(m, W, H, e, E) {
        const hor = Math.round(H * .56), sube = suave((e - 1.05) / 1.35), cx = W / 2, agua = Math.round(H * .74);
        pintarBosque(m, W, hor, e < 1 ? 1 : 1.5 + Math.min(.49, (e - 1) * .32));
        espejo(m, W, H, hor, e, E, [ "#f4ffe8", "#a8dcc4", "#4c9c9c", "#1c6074" ]);
        for (let j = 0; j < 4; j++) for (let x = 0; x < W; x++) {
            const y = hor - 4 + j * 5 + Math.round(2 * Math.sin(x * .03 + e * .6 + j * 2));
            if ((x + y * 2 + j) % 3 === 0 && Math.sin(x * .021 + j * 1.7 + e * .4) > -.2) {
                m.fillStyle = "rgba(255,252,236,.8)";
                m.fillRect(x, y, 2, 1);
            }
        }
        for (let i = 0; i < 5; i++) {
            const q = (e * .55 + i / 5) % 1;
            m.fillStyle = rgba(i % 2 ? [ 255, 255, 255 ] : E.luz, (1 - q) * (.4 + .6 * sube));
            anillo(m, cx, agua + 2, 20 + q * (50 + 120 * sube), (20 + q * (50 + 120 * sube)) * .18);
        }
        const tiembla = e > 1 && e < 1.5 ? Math.round(Math.sin(e * 60)) : 0, esc = H / 206 * 1.5, alto = (1 - sube) * 46 * esc;
        const S = [ [ -46, 3, -1, 20 ], [ 48, 2, 1, 24 ], [ -17, 1, -1, 30 ], [ 19, 0, 1, 2 ] ];
        for (const [ dx, k, dir, baja ] of S) cuerno(m, cx + dx * esc * .8 + tiembla, agua + alto + (k ? baja * esc * (1 - sube) * .5 : 0), k, esc, dir, agua, k * 5, e);
        // hasta que la rama se mueve, la garza ni se entera
        const punta = [ cx + 19 * esc * .8 + 8 * esc + tiembla, agua + alto - 58 * esc ], v = Math.max(0, e - 1.35);
        garza(m, punta[0] - v * v * 62 - v * 20, punta[1] - v * 66, v > 0, e);
        m.fillStyle = "#ffffff";
        for (let i = 0; i < 7 * lim(v * 3); i++) m.fillRect(Math.round(punta[0] + (azar(i) - .5) * 40 - v * 16), Math.round(punta[1] + v * v * 20 + azar(i + 4) * 16), 3, 1);
    },
    fondo(m, W, H, e, E, { ROMPE, REVELA, calma }) {
        const s = e - ROMPE, hor = Math.round(H * .66);
        if (e < REVELA) {
            pintarBosque(m, W, hor, e < ROMPE ? 2 : 2 + Math.min(.99, s * .33));
            espejo(m, W, H, hor, e, E, [ "#fff4d8", "#dc9c70", "#5c7488", "#203c5c" ]);
            return hor;
        }
        if (s < 4.5) {
            // detrás de la cara, el año entero pasa en un segundo y medio
            pintarBosque(m, W, H + 46, (s - 3) * 2.6, 40 + (s - 3) * 26);
            return hor;
        }
        if (s < 6.3) {
            // el bosque corre hacia atrás y la ola lo viene siguiendo
            const u = s - 4.5;
            pintarBosque(m, W, hor, u * 1.5, -u * 210);
            espejo(m, W, H, hor, e * 2, E, [ "#f0fff4", "#8cd8cc", "#34949c", "#105068" ]);
            const X0 = W * (1.35 - .62 * u);
            for (let x = Math.max(0, Math.floor(X0 - 30)); x < W; x++) {
                // la cresta se adelanta y el pie se abre sobre el lago
                const d = x - X0 + 30, h = hor * .98 * (1 - Math.exp(-d / 62)) + 4 * Math.sin(x * .09 - e * 9) + 3 * Math.sin(x * .21 + e * 5), y0 = Math.round(hor + 6 - h), pie = Math.min(H, hor + 8 + d * .85 + 3 * Math.sin(x * .3 + e * 8));
                for (let y = y0; y < pie; y++) {
                    const z = (y - y0) / (h + 16), v = Math.sin(Math.pow(z + .12, .6) * 24 - x * .034 + e * 10 + Math.sin(x * .06 + y * .03) * 1.3), q = z * 1.15 + .12 * v + (BAYER[y % 4 * 4 + x % 4] / 16 - .5) * .22;
                    m.fillStyle = y < y0 + 3 || y > pie - 3 ? "#ffffff" : v > .95 && z < .9 ? "#d4fcf4" : q < .16 ? "#a8f0ec" : q < .34 ? "#58ccd4" : q < .58 ? "#28a0bc" : q < .86 ? "#1870a0" : "#105484";
                    m.fillRect(x, y, 1, 1);
                }
            }
            for (let i = 0; i < 90; i++) {
                const q = (azar(i) + e * 1.7) % 1, x = X0 - 24 + azar(i + 3) * 120 - q * 50, y = hor - azar(i + 6) * hor * .8 - Math.sin(q * Math.PI) * 30 + q * 20;
                m.fillStyle = i % 3 ? "#ffffff" : "#a8f0f0";
                m.fillRect(Math.round(x), Math.round(y), 1 + i % 3, 1 + i % 2);
            }
            return hor;
        }
        // y queda el lago en calma, con el año dando la vuelta despacio, detrás de la niebla
        const f = calma ? 2 : (s - 6.3) / 3, y = Math.round(H * .7), q = suave((s - 6.3) / 1.6), cx = Math.round(W / 2 + 4), cy = Math.round(H * .3);
        pintarBosque(m, W, y, f);
        niebla(m, W, y, e, cx, cy, q);
        espejo(m, W, H, y, e, E, [ "#fffbf0", "#d4f0ec", "#7cc4d0", "#3484a8" ]);
        for (const dx of [ -60, 62, 4 ]) for (let i = 0; i < 2; i++) {
            const k = (e * .4 + i / 2 + dx * .013 + 1) % 1, R = 8 + k * 60;
            m.fillStyle = rgba([ 255, 255, 255 ], .9 * (1 - k));
            anillo(m, W / 2 + 50 + dx, H * .965, R, R * .16);
        }
        return y;
    },
    encendido: true,
    delante(m, W, H, e, { ROMPE }) {
        const s = e - ROMPE;
        if (s < 4.5) caen(m, W, H, e, (s - 3) * 2.6, 60, 3); else if (s < 6.3) caen(m, W, H, e, (s - 4.5) * 1.5, 50, 5); else caen(m, W, H, e, (s - 6.3) / 3, 44);
    }
};

// ---------------------------------------------------------------- Zhulong: el lago al pie de Tianmu, de noche y de día
const paso = (s, a, b) => suave((s - a) / (b - a));

// Cuánto tiene abiertos los ojos, en segundos desde que sale. Es la misma cuenta de herramientas/guardian/candela3.py.
export function ojosDeZhulong(s) {
    if (s < 6.2) return paso(s, 4, 4.2) * (1 - paso(s, 5.15, 5.35)) + paso(s, 5.85, 6.05);
    if (s < 7.8) return 1;
    const c = (s - 7.8) % 6;
    return 1 - paso(c, 3.3, 3.6) + paso(c, 4.6, 4.9);
}

const LADO = [
    { cielo: [ "#05061c", "#0a0e30", "#141c4c", "#242c68", "#3c3c7c" ], picos: [ "#2c3470", "#1c2456", "#101640" ], filo: [ "#5c68ac", "#38447c", "#202a5c" ], copa: [ "#05081c", "#0a1230", "#122048", "#243868" ], tronco: [ "#05081c", "#141838" ], agua: [ "#30387c", "#1c2458", "#0c1238", "#05061c" ] },
    { cielo: [ "#2c84c8", "#64b4dc", "#a8dcdc", "#fcecb4", "#ffd088" ], picos: [ "#88b8cc", "#5c9cac", "#387c84" ], filo: [ "#fff4d0", "#c4e4c8", "#8ccca0" ], copa: [ "#0c3c38", "#1c6c48", "#4ca85c", "#bce47c" ], tronco: [ "#402c34", "#8c6450" ], agua: [ "#ffe4a8", "#7cccc4", "#3090a8", "#14587c" ] }
];

// El valle entero, de noche (0) o de día (1). Los dos picos del fondo son los ojos del cielo.
function valle(W, hor, k) {
    const clave = `valle${W}x${hor}x${k}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(W, hor), g = c.getContext("2d"), L = LADO[k];
    g.drawImage(degradado(W, hor, L.cielo), 0, 0);
    const pico = (x, cx, alto, ancho) => alto * Math.max(0, 1 - Math.pow(Math.abs(x - cx) / ancho, .85));
    const capas = [
        x => Math.max(pico(x, W * .30, hor * .66, W * .3), pico(x, W * .74, hor * .72, W * .32)) + hor * .06 * Math.sin(x * .09) * Math.sin(x * .037) + 8,
        x => hor * .24 + hor * .10 * Math.sin(x * .016 + 2) + hor * .035 * Math.sin(x * .07),
        x => hor * .13 + hor * .05 * Math.sin(x * .027 + 4) + hor * .02 * Math.sin(x * .11)
    ];
    capas.forEach((f, j) => {
        for (let x = 0; x < W; x++) {
            const h = Math.round(f(x)), cae = f(x + 1) < f(x), luz = Math.round((cae ? .35 : .16) * hor * (j ? .22 : .55));
            for (let y = 0; y < h; y++) {
                const b = BAYER[(hor - h + y) % 4 * 4 + x % 4] / 16;
                g.fillStyle = y < 1 || !cae && y < luz && b > y / luz ? L.filo[j] : L.picos[j];
                // niebla al pie de cada sierra
                if (y > h * .55 && b < (y - h * .55) / (h * .9)) g.fillStyle = L.cielo[3];
                g.fillRect(x, hor - h + y, 1, 1);
            }
        }
    });
    for (let i = 0; i < 13; i++) {
        const x = Math.round((i + .5 + .5 * (azar(i + 70) - .5)) / 13 * W), lejos = Math.abs(x / W - .5);
        if (lejos > .2) cipres(g, x, hor - 1, Math.round(hor * (.28 + .5 * lejos + .12 * azar(i + 5))), L.copa, i, L.tronco);
    }
    guardados.set(clave, c);
    return c;
}

function estrellas(m, W, alto, e, a) {
    if (a <= 0) return;
    for (let i = 0; i < 170; i++) {
        const y = Math.round(azar(i + 200) ** 1.3 * alto), x = Math.round(azar(i) * W);
        if (Math.sin(e * 2.6 + i) < -.6) continue;
        if (i % 19 === 0) estrella(m, x, y, 2, rgba([ 200, 214, 255 ], a)); else {
            m.fillStyle = rgba(i % 3 ? [ 168, 184, 248 ] : [ 255, 255, 255 ], a);
            m.fillRect(x, y, 1, 1);
        }
    }
}

// La luz que da una vela: un círculo de trama que tiembla.
function resplandor(m, x, y, r, a, tonos = [ "#ffe890", "#f8a840", "#a84c2c" ]) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const q = 1 - Math.hypot(i, j) / r;
        if (q * a < BAYER[(y + j + 400) % 4 * 4 + (x + i + 400) % 4] / 16 + .06) continue;
        m.fillStyle = tonos[q > .62 ? 0 : q > .34 ? 1 : 2];
        m.fillRect(x + i, y + j, 1, 1);
    }
}

function llama(m, x, y, h, t) {
    for (const [ k, c ] of [ [ 1, "#e84c18" ], [ .76, "#ff9c28" ], [ .5, "#ffe468" ], [ .26, "#ffffff" ] ]) {
        m.fillStyle = c;
        const H = Math.round(h * k);
        for (let j = 0; j < H; j++) {
            const u = j / H, w = Math.max(.5, h * .24 * k * Math.sin(Math.PI * Math.min(1, .18 + u * .82)) ** 1.1), de = Math.sin(t * 9 + u * 3) * u * u * h * .14;
            m.fillRect(Math.round(x - w + de), Math.round(y - j), Math.max(1, Math.round(w * 2)), 1);
        }
    }
}

// Un tramo del cuerpo visto de cerca: escamas rojas con filo de oro.
function cuerpoRojo(m, P, agua = 999) {
    P.forEach(([ x, y, r ], i) => {
        if (y - r > agua) return;
        for (const [ k, c ] of [ [ 1.16, "#2c0618" ], [ 1, "#941828" ], [ .72, "#dc3428" ], [ .3, i % 4 < 2 ? "#ff9458" : "#f85c38" ] ]) {
            m.fillStyle = c;
            const R = r * k;
            for (let j = -Math.floor(R); j <= R; j++) if (y + j < agua) {
                const w = Math.sqrt(Math.max(0, R * R - j * j));
                m.fillRect(Math.round(x - w - (1 - k) * r * .5), Math.round(y + j), Math.max(1, Math.round(w * 2)), 1);
            }
        }
        if (i % 4 === 0 && r > 2 && y < agua) {
            m.fillStyle = "#f4bc44";
            m.fillRect(Math.round(x - r * .8), Math.round(y), Math.round(r * 1.5), 1);
        }
    });
}

function pintarValle(m, W, H, hor, e, E, dia) {
    m.drawImage(valle(W, hor, 0), 0, 0);
    if (dia < 1) {
        estrellas(m, W, hor * .5, e, 1);
        for (let i = 0; i < 5; i++) nube(m, (azar(i + 3) * (W + 160) + e * (4 + i % 3 * 3)) % (W + 160) - 80, hor * (.36 + .24 * azar(i + 20)), 12 + 14 * azar(i + 8), [ "#1c2456", "#2c3470", "#4c588c" ], i * 9);
    }
    if (dia > 0) {
        m.globalAlpha = dia;
        m.drawImage(valle(W, hor, 1), 0, 0);
        for (let i = 0; i < 6; i++) nube(m, (azar(i + 3) * (W + 160) + e * (4 + i % 3 * 3)) % (W + 160) - 80, hor * (.1 + .36 * azar(i + 20)), 14 + 18 * azar(i + 8), [ "#b4dce0", "#e8f4dc", "#ffffff" ], i * 9);
        m.globalAlpha = 1;
    }
    if (hor < H) espejo(m, W, H, hor, e, E, LADO[dia > .5 ? 1 : 0].agua);
}

const zhulong = {
    cielo(m, E, { t, k, captura, W, H, HOR, calma }) {
        // el cielo parpadea: dos ojos enormes que se abren y se cierran
        const ritmo = 3.4, c = (t * (1 + captura * .6)) % ritmo, ab = calma ? 1 : suave((c - .7) / .3) * (1 - suave((c - 2.7) / .3)), hor = HOR + 6;
        m.globalAlpha = k;
        m.drawImage(valle(W, hor, 0), 0, 0);
        m.globalAlpha = k * ab;
        m.drawImage(valle(W, hor, 1), 0, 0);
        m.globalAlpha = 1;
        estrellas(m, W, hor * .6, t, k * (1 - ab));
        m.globalAlpha = k * .8;
        m.drawImage(degradado(W + 8, H - hor, LADO[ab > .5 ? 1 : 0].agua), -4, hor);
        m.globalAlpha = k;
        for (const g of [ -1, 1 ]) {
            const cx = 222 + g * 62, cy = 31, rx = 45, ry = 21 * ab;
            for (let x = -rx; x <= rx; x++) {
                const v = Math.pow(1 - (x / rx) ** 2, .8), a = Math.round(ry * v), baja = Math.round(5 * v * (1 - ab)) + Math.round(g * x * -.06);
                for (let y = -a; y <= a; y++) {
                    const r = Math.hypot(x, y) / 19, b = BAYER[(y + 400) % 4 * 4 + (x + 400) % 4] / 16;
                    m.fillStyle = r > 1.08 ? y < -a + 4 ? "#dc9c50" : "#fff8d8" : r > .97 || Math.abs(x) < 3.2 * Math.sqrt(Math.max(0, 1 - (y / 17) ** 2)) ? "#0c0820" : [ "#fffcd0", "#ffe060", "#ffa820", "#d85c10" ][Math.max(0, Math.min(3, Math.floor(r * 3.6 + b - .5 + .3 * Math.sin(Math.atan2(y, x) * 14))))];
                    m.fillRect(cx + x, cy + y + baja, 1, 1);
                }
                m.fillStyle = "#f4bc44";
                m.fillRect(cx + x, cy - a + baja - 2, 1, 2);
                m.fillRect(cx + x, cy + a + baja, 1, 1);
                if ((x + 60) % 9 === 0) m.fillRect(cx + x + g, cy + a + baja + 1, 1, Math.round(4 * v * (1 - ab)) + 1);
                m.fillStyle = "#941828";
                m.fillRect(cx + x, cy - a + baja - 4, 1, 2);
            }
        }
        m.globalAlpha = 1;
    },
    sombra(m, E, { t, sale, x, cy }) {
        // el cuerpo le da la vuelta al corcho, y la mecha queda prendida afuera del agua
        const n = 120, P = Array.from({ length: n }, (_, i) => {
            const u = i / n, a = t * .8 - u * 5.2 * sale, r = 1 + .08 * Math.sin(u * 14 - t * 4);
            return [ x + Math.cos(a) * 86 * r, cy + 2 + Math.sin(a) * 23 * r, (u < .08 ? 5 + u * 50 : 8.5 * (1 - u) + 1) * sale ];
        });
        m.fillStyle = "#ff9c40";
        for (const [ a, b, r ] of P) elipse(m, a, b, r + 1.4, r * .55 + 1.4);
        m.fillStyle = "#3c0618";
        for (const [ a, b, r ] of P) elipse(m, a, b, r, r * .55);
        m.fillStyle = "#dc3428";
        for (let i = 8; i < n - 6; i += 5) m.fillRect(Math.round(P[i][0]) - 1, Math.round(P[i][1]), 3, 1);
        m.fillStyle = "#ffe468";
        elipse(m, P[2][0] - 2, P[2][1], 1, 1);
        elipse(m, P[2][0] + 3, P[2][1], 1, 1);
        const [ fx, fy ] = P[n - 1];
        resplandor(m, fx, fy - 12, 17, .7 * sale);
        m.fillStyle = "#941828";
        m.fillRect(Math.round(fx) - 1, Math.round(fy) - 7, 3, 7);
        llama(m, fx, fy - 7, 13 * sale, t);
    },
    encendido: true,
    // Una vela olvidada sobre el lago. Algo la levanta: es la punta de una cola.
    antes(m, W, H, e, E) {
        const hor = Math.round(H * .56), sube = suave((e - 1.05) / 1.45), cx = W / 2, agua = Math.round(H * .76), y0 = agua - 5 - sube * H * .46 + Math.sin(e * 2.4) * (1 - sube), vx = cx + Math.sin(sube * 4.2) * W * .07;
        pintarValle(m, W, H, hor, e, E, 0);
        resplandor(m, vx, y0 - 14, Math.round(H * (.17 + .07 * sube)), .74 + .08 * Math.sin(e * 15));
        // el reflejo de la llama, en rayitas
        for (let y = agua + 2; y < H; y += 2) {
            const w = (H - y) * .22 * (1 + .5 * Math.sin(y * 1.3 + e * 7)) + 2;
            m.fillStyle = y % 4 ? "#f8a840" : "#ffe890";
            m.fillRect(Math.round(cx - w / 2 + Math.sin(y * .7 - e * 5) * 2), y, Math.round(w), 1);
        }
        for (let i = 0; i < 5; i++) {
            const q = (e * .55 + i / 5) % 1;
            m.fillStyle = rgba(i % 2 ? [ 255, 220, 140 ] : [ 255, 156, 64 ], (1 - q) * (.35 + .65 * sube));
            anillo(m, cx, agua + 1, 14 + q * (40 + 130 * sube), (14 + q * (40 + 130 * sube)) * .18);
        }
        if (sube > .01) {
            const largo = agua + 16 - y0, n = Math.ceil(largo * 1.1);
            cuerpoRojo(m, Array.from({ length: n }, (_, i) => {
                const u = i / n, v = 1 - u;
                return [ cx + (vx - cx) * v + Math.sin(u * 6.4 + sube * 3 - .2) * u * v * W * .30, y0 + 2 + u * largo, 2 + 13 * u ];
            }), agua + 2);
        } else {
            m.fillStyle = "#3c0618";
            m.fillRect(Math.round(vx) - 4, Math.round(y0) + 1, 8, 7);
            m.fillStyle = "#dc3428";
            m.fillRect(Math.round(vx) - 3, Math.round(y0) + 1, 6, 6);
            m.fillStyle = "#ff9468";
            m.fillRect(Math.round(vx) - 3, Math.round(y0) + 1, 2, 5);
        }
        m.fillStyle = "#140c18";
        m.fillRect(Math.round(vx), Math.round(y0) - 3, 1, 4);
        llama(m, vx, y0 - 3, 17 + 5 * sube, e);
        // luciérnagas que se acercan a mirar
        for (let i = 0; i < 16; i++) {
            if (Math.sin(e * 3 + i * 2) < 0) continue;
            const a = e * .5 + i * 1.9, r = (.5 - .2 * sube) * W * (.4 + .6 * azar(i));
            m.fillStyle = i % 2 ? "#fff4a8" : "#d4f080";
            m.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(agua - 20 - 40 * azar(i + 4) + Math.sin(a * 2) * 9), 2, 1);
        }
    },
    fondo(m, W, H, e, E, { ROMPE, REVELA }) {
        const s = e - ROMPE, hor = Math.round(H * .66), dia = ojosDeZhulong(s), cx = W / 2;
        if (e < REVELA) {
            pintarValle(m, W, H, hor, e, E, 0);
            if (s > 0) for (let y = hor + 14; y < H; y += 2) {
                const w = W * .16 * (1 + .4 * Math.sin(y * 1.1 + e * 7));
                m.fillStyle = y % 4 ? "#f8a840" : "#e84c18";
                m.fillRect(Math.round(cx - w / 2 + Math.sin(y * .7 - e * 5) * 4), y, Math.round(w), 1);
            }
            return hor;
        }
        if (s < 4.6) {
            // todo negro detrás de la cara, hasta que abre los ojos y amanece de golpe
            m.drawImage(degradado(W, H, [ "#05061c", "#0c0a28", "#1c1034", "#0c0a28", "#05061c" ]), 0, 0);
            estrellas(m, W, H, e, 1 - dia);
            if (dia > 0) {
                const gira = s * .35, R = Math.hypot(W, H) / 2, L = (s - 4) * R * 3.2, T = [ [ 255, 252, 216 ], [ 255, 232, 148 ], [ 255, 200, 96 ], [ 160, 216, 220 ], [ 84, 172, 212 ], [ 44, 132, 200 ] ];
                const noche = [ 12, 10, 40 ];
                porPunto(m, W, H, (x, y, b) => {
                    const dx = x - cx, dy = y - H * .46, r = Math.sqrt(dx * dx + dy * dy);
                    if (r > L * (.9 + .2 * b)) return noche;
                    const rayo = Math.sin(Math.atan2(dy, dx) * 14 + gira * 6) > 0 ? .9 : 0;
                    return T[Math.max(0, Math.min(5, Math.floor(r / R * 5.2 - rayo + b)))];
                });
            }
            return hor;
        }
        if (s < 6.2) {
            // viene de muy lejos entre las nubes, y el parpadeo lo apaga todo
            const u = s - 4.6, N = LADO[0].cielo, D = LADO[1].cielo;
            m.drawImage(degradado(W, H, N), 0, 0);
            estrellas(m, W, H, e, 1 - dia);
            m.globalAlpha = dia;
            m.drawImage(degradado(W, H, [ ...D, "#fff4cc" ]), 0, 0);
            m.globalAlpha = 1;
            for (let i = 0; i < 90; i++) {
                const a = azar(i) * TAU, q = (azar(i + 40) + u * (.5 + azar(i + 9) * .6)) % 1, r = q * q * W * .7, L = 2 + q * 24;
                m.fillStyle = dia > .5 ? i % 3 ? "#ffffff" : "#ffe894" : i % 3 ? "#7c8cd8" : "#ff9c40";
                for (let j = 0; j < L; j++) m.fillRect(Math.round(cx + Math.cos(a) * (r + j)), Math.round(H / 2 + Math.sin(a) * (r + j) * .8), 1, 1);
            }
            for (let i = 0; i < 9; i++) {
                const a = azar(i + 60) * TAU, q = (azar(i + 70) + u * .42) % 1, r = (.16 + q * q) * W * .75;
                nube(m, cx + Math.cos(a) * r, H / 2 + Math.sin(a) * r * .7, 5 + q * q * 50, dia > .5 ? [ "#9cd0dc", "#dcf0e4", "#ffffff" ] : [ "#141c4c", "#242c68", "#4c588c" ], i * 13);
            }
            return hor;
        }
        const y = Math.round(H * .8);
        pintarValle(m, W, H, y, e, E, dia);
        return y;
    },
    delante(m, W, H, e, { ROMPE }) {
        // chispas que suben, y de noche se ven más
        const dia = ojosDeZhulong(e - ROMPE), n = dia > .5 ? 26 : 60;
        for (let i = 0; i < n; i++) {
            const q = (azar(i) + e * (.12 + .14 * azar(i + 2))) % 1, x = (azar(i + 30) + Math.sin(e * 1.7 + i) * .02) * W, y = H * (1.02 - q * 1.05);
            m.fillStyle = [ "#ffe468", "#ff9c28", "#e84c18" ][Math.floor(q * 2.9)];
            m.fillRect(Math.round(x), Math.round(y), q < .4 ? 2 : 1, q < .4 ? 2 : 1);
        }
    }
};

export const ESCENAS_MATCHA = { fuzhu, zhulong };
