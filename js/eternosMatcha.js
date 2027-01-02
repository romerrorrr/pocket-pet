// Los dos eternos de Matcha Lake: el cielo mientras pican, lo que pasa antes de que salgan y el lugar de su cinemática.
// Fuzhu trae la inundación y una estación en cada cuerno; Zhulong abre los ojos y es de día, los cierra y es de noche.
import { BAYER, TAU, anillo, azar, degradado, elipse, estrella, guardados, lienzo, lim, rgba, suave } from "./trazosEternos.js";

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
        // y queda el lago en calma, con el año dando la vuelta despacio
        const f = calma ? 2 : (s - 6.3) / 3, y = Math.round(H * .7);
        pintarBosque(m, W, y, f);
        espejo(m, W, H, y, e, E, [ "#fffbe8", "#b0e4d0", "#4ca8ac", "#1c6c84" ]);
        for (const dx of [ -18, 40, 4 ]) for (let i = 0; i < 2; i++) {
            const q = (e * .5 + i / 2 + dx * .013 + 1) % 1, R = 8 + q * 46;
            m.fillStyle = rgba([ 255, 255, 255 ], .9 * (1 - q));
            anillo(m, W / 2 + 46 + dx, H * .9, R, R * .22);
        }
        return y;
    },
    delante(m, W, H, e, { ROMPE }) {
        const s = e - ROMPE;
        if (s < 4.5) caen(m, W, H, e, (s - 3) * 2.6, 60, 3); else if (s < 6.3) caen(m, W, H, e, (s - 4.5) * 1.5, 50, 5); else caen(m, W, H, e, (s - 6.3) / 3, 44);
    }
};

export const ESCENAS_MATCHA = { fuzhu };
