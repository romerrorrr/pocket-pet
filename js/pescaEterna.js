// Los peces eternos, por encima de los celestiales: su cielo al picar y su cinemática.
// Todo se pinta en un lienzo chico que se agranda parejo, con la misma trama que el resto del juego.
import * as Musica from "./musica.js";
import { CUADROS_ETERNOS } from "./cuadrosEternos.js";

const BAYER = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];
const TAU = Math.PI * 2;
const COLS = 7, FILAS = 4, CUADROS = 28;

export const ETERNOS = {
    kunpeng: {
        signo: "鲲鹏",
        aviso: "THE STARS ARE SWIMMING",
        lugar: "WEST LAKE",
        leyenda: "In the north there was a fish so vast it dreamed of the sky. Tonight it remembered how to fly.",
        verso: [ "In the north there was a fish…", "…a thousand miles long." ],
        escapo: "The stars went back to their places…",
        musica: "eterno_kunpeng",
        luz: [ 151, 214, 246 ], luz2: [ 192, 132, 240 ], oro: [ 255, 221, 116 ],
        cielo: [ "#05051a", "#0c0d2b", "#131745", "#1c2468", "#2c1a6c", "#452897", "#6a3cc0" ],
        agua: [ "#27378c", "#1c2468", "#131745", "#0c0d2b", "#05051a" ],
        sombra: "#070718"
    },
    sua: {
        signo: "SUA",
        aviso: "THE SUN WENT DARK",
        lugar: "RÍO MAGDALENA",
        leyenda: "Before the first morning, it carried the sun up the river on its back. It still does.",
        verso: [ "Before the first morning…", "…the sun lived under the river." ],
        escapo: "And the light came back, as if nothing happened…",
        musica: "eterno_sua",
        luz: [ 255, 210, 87 ], luz2: [ 255, 120, 52 ], oro: [ 255, 240, 160 ],
        cielo: [ "#12040e", "#22081a", "#3c0a1e", "#5e1220", "#8a2420", "#b3480f", "#e27a17" ],
        agua: [ "#8a3a12", "#5e1220", "#3c0a1e", "#22081a", "#12040e" ],
        sombra: "#160509"
    },
    yuma: {
        signo: "YUMA",
        aviso: "THE RIVER IS WAKING UP",
        lugar: "RÍO MAGDALENA",
        leyenda: "Snow at its crown, the sea at its tail. Every town on the river has been riding on its back.",
        verso: [ "They thought it was a river…", "…it was only asleep." ],
        escapo: "The river lay back down, and the towns never noticed…",
        musica: "eterno_yuma",
        luz: [ 140, 240, 216 ], luz2: [ 120, 200, 255 ], oro: [ 255, 226, 120 ],
        cielo: [ "#040a18", "#07142a", "#0b2340", "#123a58", "#1c5870", "#2f7c84" ],
        agua: [ "#1c5870", "#123a58", "#0b2340", "#07142a", "#040a18" ],
        sombra: "#030a14",
        iris: [ "#4c1c08", "#8f4c16", "#d88420", "#f8bc40", "#ffe488", "#fffbe0" ]
    },
    yinyang: {
        signo: "阴阳",
        aviso: "DAY AND NIGHT ARE DANCING",
        lugar: "WEST LAKE",
        leyenda: "One carries the night, the other carries the day. They have been chasing each other since the very first evening.",
        verso: [ "One of them swims with the night…", "…the other one brings the day." ],
        escapo: "Day went one way, and night went the other…",
        musica: "eterno_yinyang",
        luz: [ 184, 212, 255 ], luz2: [ 255, 196, 110 ], oro: [ 255, 226, 140 ],
        cielo: [ "#05061a", "#0a0d2c", "#141a48", "#202a68", "#303e88" ],
        agua: [ "#303e88", "#202a68", "#141a48", "#0a0d2c", "#05061a" ],
        sombra: "#070918",
        iris: [ "#5a2a12", "#a05a18", "#d88c24", "#f8c04c", "#ffe48c", "#fffbe0" ],
        iris2: [ "#0c1030", "#243068", "#4868ac", "#84a8e0", "#c4dcff", "#ffffff" ]
    }
};

// Las secuencias en 3D (herramientas/guardian): segundos desde que se rompe el agua.
// golpes: cuando las alas empujan el aire; cortes: cambio de toma; titulo: cuando ya está quieto para leer.
const SECUENCIA = {
    kunpeng: { golpes: [ 3.25, 4.25, 5.35, 6.9 ], cada: 2, desde: 8.4, cortes: [], titulo: 6.7 },
    yuma: { golpes: [ .45, 1.5, 2.85, 6.95 ], cada: 0, cortes: [ 3, 6.2 ], titulo: 7.5 },
    yinyang: { golpes: [ .12, 1.3, 2.55, 4.3, 7.95 ], cada: 0, cortes: [ 4.85 ], titulo: 7.7 }
};

const AMANECER = [ "#2a1250", "#44186a", "#6a2474", "#9c2f6c", "#cc4a5c", "#ee7a50", "#ffb85c" ];

const lienzo = (w, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
};
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const empuje = (Q, s) => {
    let u = 9;
    for (const g of Q.golpes) if (s >= g) u = Math.min(u, s - g);
    if (Q.cada && s > Q.desde) u = Math.min(u, (s - Q.desde) % Q.cada);
    return u;
};
const suave = v => (v = lim(v)) * v * (3 - 2 * v);
const azar = s => {
    const z = Math.sin(s * 127.1 + 31.7) * 43758.5453;
    return z - Math.floor(z);
};

const guardados = new Map();

// Un degradado de pocos tonos con trama. Se pinta una vez por tamaño.
function degradado(w, h, tonos) {
    const clave = `${w}x${h}${tonos.join()}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(w, h), g = c.getContext("2d"), d = g.createImageData(w, h);
    const p = tonos.map(t => [ 1, 3, 5 ].map(i => parseInt(t.slice(i, i + 2), 16)));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const q = y / h * (p.length - 1) + BAYER[y % 4 * 4 + x % 4] / 16;
        const t = p[Math.min(p.length - 1, Math.floor(q))], o = (y * w + x) * 4;
        d.data[o] = t[0];
        d.data[o + 1] = t[1];
        d.data[o + 2] = t[2];
        d.data[o + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    if (guardados.size > 24) guardados.clear();
    guardados.set(clave, c);
    return c;
}

// Tres brazos de estrellas con polvo violeta alrededor. Van agrupadas por color para pintar rápido.
const TONOS_GALAXIA = [ "#3a1f8a", "#5b34b8", "#8a52dc", "#62a6e6", "#97d6f6", "#c084f0", "#e9b8fb", "#fff6c8" ];

const GALAXIA = Array.from({
    length: 1900
}, (_, i) => {
    const polvo = i < 1150, r = Math.pow(azar(i), polvo ? .8 : .6);
    return {
        r: r,
        a: i % 3 * TAU / 3 + r * 6.4 + (azar(i + 9e3) - .5) * (polvo ? .95 : .6) * (1.3 - r * .6),
        c: polvo ? r < .16 ? 7 : Math.floor(azar(i + 300) * 3) : r < .2 ? 7 : 3 + Math.floor(azar(i + 300) * 5),
        g: !polvo && azar(i + 77) > .95,
        w: polvo ? 2 + Math.floor(azar(i + 12) * 3) : 1,
        f: azar(i + 55) * TAU
    };
}).sort((a, b) => a.c - b.c);

const ESTRELLAS = GALAXIA.filter(e => e.w === 1);

function galaxia(m, cx, cy, R, t, a, piso, plano = .46) {
    // el centro brilla con trama, sin borde
    const rx = Math.round(R * .3), ry = Math.round(rx * plano);
    m.globalAlpha = a;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
        const q = 1 - Math.hypot(x / rx, y / ry);
        if (q <= 0) continue;
        const v = q * 1.25 + (BAYER[(y + 400) % 4 * 4 + (x + 400) % 4] / 16 - .5) * .5;
        if (v < .22) continue;
        m.fillStyle = v > 1 ? "#ffffff" : v > .8 ? "#fff6c8" : v > .6 ? "#f3c0e8" : v > .4 ? "#b070e6" : "#6a3cc0";
        m.fillRect(Math.round(cx) + x, Math.round(cy) + y, 1, 1);
    }
    let puesto = -1;
    for (const e of GALAXIA) {
        if (e.c !== puesto) m.fillStyle = TONOS_GALAXIA[puesto = e.c];
        const an = e.a + t * .11, x = Math.round(cx + Math.cos(an) * e.r * R), y = Math.round(cy + Math.sin(an) * e.r * R * plano);
        if (y >= piso) continue;
        if (e.w > 1) {
            m.fillRect(x, y, e.w, 1);
            continue;
        }
        if (Math.sin(t * 2.4 + e.f) < -.75) continue;
        m.fillRect(x, y, 1, 1);
        if (e.g) {
            m.fillRect(x - 1, y, 3, 1);
            m.fillRect(x, y - 1, 1, 3);
        }
    }
    m.globalAlpha = 1;
}

// Elipse de filas enteras: sin bordes a medias.
function elipse(m, cx, cy, rx, ry) {
    ry = Math.max(.5, ry);
    for (let y = -Math.floor(ry); y <= ry; y++) {
        const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry))));
        m.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1);
    }
}

// Silueta de pez visto desde arriba: gruesa adelante y afinada hacia la cola.
function cuerpo(m, cx, cy, rx, ry, dir) {
    for (let x = -Math.round(rx); x <= rx; x++) {
        const u = x / rx * dir, g = ry * Math.sqrt(Math.max(0, 1 - u * u)) * (.62 + .38 * u) + (u < -.9 ? 2 : 0);
        m.fillRect(Math.round(cx) + x, Math.round(cy - g), 1, Math.max(1, Math.round(g * 2)));
    }
}

// Carpa de velo vista desde arriba, aplastada por la perspectiva. Las aletas son abanicos de radios.
function carpa(m, cx, cy, largo, g, dir, t) {
    const eje = u => Math.sin(u * 4.5 - t * 5) * u * g * .5, px = (u, v) => [ cx + dir * largo * (.5 - u), cy + eje(u) + v ];
    const abanico = (u, v, a0, a1, r, n) => {
        const [ x, y ] = px(u, v);
        for (let i = 0; i <= n; i++) {
            const k = i / n, a = a0 + (a1 - a0) * k, L = r * (.5 + .5 * Math.sin((.12 + k * .76) * Math.PI)) * (i % 5 === 0 ? .94 : 1);
            for (let j = 0; j < L; j++) m.fillRect(Math.round(x - dir * Math.cos(a) * j), Math.round(y + Math.sin(a) * j * .48 + Math.sin(j / r * 3 - t * 5) * j / r * g * .25), 1, 1);
        }
    };
    for (let j = 0; j < largo; j++) {
        const u = j / largo, w = g * (u < .26 ? Math.sqrt(1 - (1 - u / .26) ** 2) : .14 + .86 * (.5 + .5 * Math.cos(Math.min(1, (u - .26) / .74) * Math.PI)));
        m.fillRect(Math.round(px(u, 0)[0]), Math.round(cy + eje(u) - w), 1, Math.max(1, Math.round(w * 2)));
    }
    for (const z of [ -1, 1 ]) {
        abanico(.25, z * g * .7, z * .45, z * 1.35, largo * .34, 150);
        abanico(.56, z * g * .45, z * .3, z * 1.0, largo * .2, 90);
        abanico(.95, 0, z * .1, z * .75, largo * .5, 190);
    }
}

function anillo(m, cx, cy, rx, ry, n = 0) {
    n = n || Math.ceil(rx * 5);
    for (let i = 0; i < n; i++) m.fillRect(Math.round(cx + Math.cos(i / n * TAU) * rx), Math.round(cy + Math.sin(i / n * TAU) * ry), 1, 1);
}

function estrella(m, x, y, r, c) {
    x = Math.round(x);
    y = Math.round(y);
    m.fillStyle = c;
    m.fillRect(x - r, y, r * 2 + 1, 1);
    m.fillRect(x, y - r, 1, r * 2 + 1);
    m.fillStyle = "#fff";
    m.fillRect(x, y, 1, 1);
}

function meteoros(m, w, h, t, n, color, a = 1, vel = 1) {
    for (let i = 0; i < n; i++) {
        const ciclo = 1.6 + azar(i) * 2.2, k = (t * vel + azar(i + 9) * 9) % ciclo / ciclo * 1.7, vuelta = Math.floor((t * vel + azar(i + 9) * 9) / ciclo);
        if (k > 1) continue;
        const x0 = w * (.25 + azar(i * 3 + vuelta) * .95), y0 = h * (-.15 + azar(i * 5 + vuelta) * .5), L = 12 + azar(i + 4) * 20;
        for (let j = 0; j < L; j++) {
            m.fillStyle = j < 2 ? rgba([ 255, 255, 255 ], a) : rgba(color, a * (1 - j / L) * (1 - k * .6));
            m.fillRect(Math.round(x0 - k * w * .55 + j * 1.6), Math.round(y0 + k * h * .6 - j * .9), j < 3 ? 2 : 1, 1);
        }
    }
}

// Nubes de tormenta o de amanecer: montones de círculos con la panza plana, en tres tonos.
function nube(m, x, y, r, tonos, sem) {
    for (let k = 0; k < tonos.length; k++) {
        m.fillStyle = tonos[k];
        for (let i = 0; i < 7; i++) {
            const a = azar(sem + i * 3), rr = r * (.34 + .4 * a) * (1 - k * .2), px = x + (i - 3) * r * .5, py = y - r * (.1 + .42 * azar(sem + i)) * (1 - Math.abs(i - 3) / 4.4) - k * r * .1;
            for (let j = -Math.ceil(rr); j <= rr; j++) {
                if (py + j > y - k * r * .22) break;
                const w = Math.round(Math.sqrt(Math.max(0, rr * rr - j * j)));
                m.fillRect(Math.round(px - w - k * r * .08), Math.round(py + j), w * 2, 1);
            }
        }
    }
}

// De qué lado del símbolo cae un punto: verdadero es la noche. R es el radio y g cuánto ha girado.
function noche(x, y, R, g) {
    const c = Math.cos(g), s = Math.sin(g), a = x * c + y * s, b = y * c - x * s, L = R / 2;
    return Math.hypot(a - L, b) < L ? true : Math.hypot(a + L, b) < L ? false : b > 0;
}

const numeros = tonos => tonos.map(t => [ 1, 3, 5 ].map(i => parseInt(t.slice(i, i + 2), 16)));

// Llena el lienzo punto por punto: color(x, y, trama) devuelve un tono ya partido en rojo, verde y azul.
let punto = null;

function porPunto(m, w, h, color) {
    if (!punto || punto.width !== w || punto.height !== h) punto = m.createImageData(w, h);
    const d = punto.data;
    for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) {
        const t = color(x, y, BAYER[y % 4 * 4 + x % 4] / 16);
        d[o] = t[0];
        d[o + 1] = t[1];
        d[o + 2] = t[2];
        d[o + 3] = 255;
    }
    m.putImageData(punto, 0, 0);
}

// Hoja de loto vista desde arriba, con su corte y sus nervios.
function hojaLoto(r, giro) {
    const clave = `loto${r}${giro}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(r * 2 + 5, r * 2 + 5), g = c.getContext("2d"), n = r + 2;
    for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) {
        const d = Math.hypot(x, y) / r, a = (Math.atan2(y, x) - giro + TAU * 2) % TAU, orilla = 1 + .035 * Math.sin(a * 9);
        if (d > orilla + .07 || a < .30 * d + .04) continue;
        const nervio = Math.abs((a / TAU * 13) % 1 - .5) > .5 - .05 / Math.max(.15, d), luz = Math.cos(a + giro + 2.3) * .5 + .5 - d * .35 + (BAYER[(y + 64) % 4 * 4 + (x + 64) % 4] / 16 - .5) * .35;
        g.fillStyle = d > orilla ? "#06202c" : d > orilla - .07 ? "#8cc888" : nervio && d > .1 ? "#74b47c" : luz > .55 ? "#4c9c70" : luz > .15 ? "#2c7c64" : "#1c5c58";
        g.fillRect(x + n, y + n, 1, 1);
    }
    guardados.set(clave, c);
    return c;
}

// Flor de loto abierta: tres coronas de pétalos y el centro dorado.
function florLoto(r) {
    const clave = `flor${r}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const n = r + 2, c = lienzo(n * 2 + 1, n * 2 + 1), g = c.getContext("2d");
    [ [ 1, 8, 0, [ "#a83c74", "#dc6c9c", "#f4a0bc" ] ], [ .74, 8, .39, [ "#d06094", "#f4a0bc", "#ffd0dc" ] ], [ .46, 6, .1, [ "#f4a0bc", "#ffd0dc", "#fff4f0" ] ] ].forEach(([ k, p, g0, tonos ]) => {
        for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) {
            const d = Math.hypot(x, y) / (r * k), a = (((Math.atan2(y, x) + g0) / TAU * p) % 1 + 1) % 1 - .5, f = 1 - Math.pow(Math.abs(a) * 2, 2.2) * .62;
            if (d > f) continue;
            g.fillStyle = d > f - .16 ? tonos[2] : Math.abs(a) < .1 || d < .5 ? tonos[0] : tonos[1];
            g.fillRect(x + n, y + n, 1, 1);
        }
    });
    g.fillStyle = "#f8c84c";
    elipse(g, n, n, Math.max(1, r * .16), Math.max(1, r * .16));
    guardados.set(clave, c);
    return c;
}

// Un rayo del Catatumbo: baja quebrándose y se abre en ramas.
function rayo(m, x, y0, y1, sem, a) {
    const pinta = (x, y, fin, s, g) => {
        let n = 0;
        while (y < fin && n < 200) {
            const dx = Math.round((azar(s + n * 1.7) - .5) * 9), dy = 2 + Math.floor(azar(s + n * 2.3) * 6);
            for (let j = 0; j < dy; j++) {
                const px = Math.round(x + dx * j / dy);
                if (g > 1) {
                    m.fillStyle = rgba([ 140, 220, 255 ], a * .5);
                    m.fillRect(px - 2, Math.round(y + j), g + 4, 1);
                }
                m.fillStyle = rgba(g > 1 ? [ 255, 255, 255 ] : [ 190, 236, 255 ], a);
                m.fillRect(px, Math.round(y + j), g, 1);
            }
            x += dx;
            y += dy;
            if (g > 1 && azar(s + n * 5.1) > .72) pinta(x, y, y + (fin - y) * .55, s + n * 31, 1);
            n++;
        }
    };
    pinta(x, y0, y1, sem, 2);
}

// El sol negro: disco, corona que respira y el anillo de diamante cuando la luna empieza a irse.
function eclipse(m, cx, cy, r, t, a, luz = 0) {
    const n = 48;
    for (let i = 0; i < n; i++) {
        const an = i / n * TAU + t * .05, L = r * (.35 + .55 * Math.abs(Math.sin(i * 2.7 + t * .7)) + (i % 6 === 0 ? .8 : 0) + luz * .5);
        for (let j = 0; j < L; j++) {
            const q = j / L;
            if (BAYER[(i + j) % 16] / 16 < q * .8) continue;
            m.fillStyle = q < .25 ? rgba([ 255, 246, 200 ], a) : q < .6 ? rgba([ 255, 200, 90 ], a * .9) : rgba([ 232, 100, 40 ], a * .7);
            m.fillRect(Math.round(cx + Math.cos(an) * (r + j)), Math.round(cy + Math.sin(an) * (r + j)), 1, 1);
        }
    }
    m.fillStyle = rgba([ 255, 240, 170 ], a);
    elipse(m, cx, cy, r + 1, r + 1);
    m.fillStyle = luz >= 1 ? rgba([ 255, 250, 220 ], a) : rgba([ 16, 3, 10 ], a);
    elipse(m, cx - luz * r * 1.1, cy + luz * r * .5, r, r);
    if (luz > .05 && luz < 1) {
        estrella(m, cx + r * .8, cy - r * .45, Math.round(4 + 10 * luz), rgba([ 255, 255, 230 ], a));
    }
}

// Espirales de petroglifo que se tallan solas en el cielo.
function petroglifos(m, w, h, k, a, t) {
    const S = [ [ .1, .32, .13, 1 ], [ .9, .3, .14, -1 ], [ .28, .13, .07, -1 ], [ .73, .12, .07, 1 ], [ .03, .7, .08, -1 ], [ .97, .66, .08, 1 ] ];
    S.forEach(([ x, y, R, s ], i) => {
        const q = lim(k * 1.7 - i * .13), n = Math.floor(190 * q);
        for (let j = 0; j < n; j++) {
            const u = j / 190, an = s * u * TAU * 2.6 + i, r = R * h * (.08 + .92 * u);
            const vivo = Math.sin(u * 20 - t * 4) > .6 || j > n - 6 && q < 1;
            m.fillStyle = rgba(vivo ? [ 255, 246, 200 ] : [ 226, 122, 23 ], a * (vivo ? 1 : .75));
            m.fillRect(Math.round(x * w + Math.cos(an) * r), Math.round(y * h + Math.sin(an) * r), 1, 1);
        }
        if (q >= 1) for (let j = 0; j < 10; j++) {
            const an = j / 10 * TAU + i;
            m.fillStyle = rgba([ 249, 169, 40 ], a * .8);
            for (let z = 0; z < 4; z++) m.fillRect(Math.round(x * w + Math.cos(an) * (R * h * 1.18 + z)), Math.round(y * h + Math.sin(an) * (R * h * 1.18 + z)), 1, 1);
        }
    });
}

const ALAS = [ [ "##.##", "#####", "##.##" ], [ ".#.#.", ".###.", ".#.#." ], [ "#...#", "##.##", ".#.#." ] ];

function mariposas(m, w, h, t, n, a) {
    for (let i = 0; i < n; i++) {
        const v = .05 + azar(i) * .07, k = (azar(i + 20) + t * v) % 1, x = Math.round((azar(i + 40) + Math.sin(t * .8 + i) * .03) * w), y = Math.round(h * (1.05 - k * 1.15) + Math.sin(t * 3 + i) * 2);
        const alas = ALAS[Math.floor(t * 9 + i) % 3];
        m.fillStyle = rgba(i % 4 ? [ 255, 222, 80 ] : [ 255, 246, 200 ], a);
        for (let fy = 0; fy < 3; fy++) for (let fx = 0; fx < 5; fx++) if (alas[fy][fx] === "#") m.fillRect(x + fx - 2, y + fy, 1, 1);
        m.fillStyle = rgba([ 70, 28, 20 ], a);
        m.fillRect(x, y, 1, 3);
    }
}

// Llueve al revés: las gotas suben del agua al cielo.
function gotasArriba(m, w, h, t, n, c, a) {
    for (let i = 0; i < n; i++) {
        const k = (azar(i) + t * (.22 + azar(i + 5) * .4)) % 1;
        m.fillStyle = rgba(c, a * (1 - k) * .9);
        m.fillRect(Math.round(azar(i + 60) * w), Math.round(h * (1 - k)), 1, 2 + Math.round(azar(i + 8) * 3));
    }
}

function pilar(m, x, y, alto, ancho, t, E, a) {
    for (let j = 0; j < alto; j += 1) {
        const q = j / alto, w = ancho * (.35 + .65 * (1 - q)) * (1 + .18 * Math.sin(j * .5 - t * 24));
        m.fillStyle = rgba(E.luz2, a * .35 * (1 - q * .6));
        m.fillRect(Math.round(x - w), y - j, Math.round(w * 2), 1);
        m.fillStyle = rgba(E.luz, a * .7 * (1 - q * .5));
        m.fillRect(Math.round(x - w * .6), y - j, Math.round(w * 1.2), 1);
        m.fillStyle = rgba([ 255, 255, 255 ], a * (1 - q * .3));
        m.fillRect(Math.round(x - w * .25), y - j, Math.max(1, Math.round(w * .5)), 1);
    }
}

// El signo, recortado a píxeles enteros.
function signo(texto, alto) {
    const clave = `signo${texto}${alto}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(Math.ceil(alto * 1.15 * texto.length) + 6, Math.ceil(alto * 1.3)), g = c.getContext("2d");
    g.font = /^[A-Z]/.test(texto) ? `${Math.round(alto * .8)}px "Press Start 2P", monospace` : `900 ${alto}px "Songti SC", "STSong", "Noto Serif SC", "Noto Serif CJK SC", serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#fff";
    g.fillText(texto, c.width / 2, c.height / 2);
    const d = g.getImageData(0, 0, c.width, c.height);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
    g.putImageData(d, 0, 0);
    guardados.set(clave, c);
    return c;
}

function tenido(img, color, clave) {
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(img.naturalWidth || img.width, img.naturalHeight || img.height), g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    guardados.set(clave, c);
    return c;
}

function conBorde(m, img, color, x, y) {
    const s = tenido(img, color, `${img.src}${color}`);
    for (const [a, b] of [ [ -1, 0 ], [ 1, 0 ], [ 0, -1 ], [ 0, 1 ] ]) m.drawImage(s, x + a, y + b);
}

// El salto durante la pelea: se ve la forma, todavía no quién es.
export function saltoEterno(m, id, img, x, y, t) {
    const E = ETERNOS[id], w = img.naturalWidth, h = img.naturalHeight;
    const px = Math.round(x - w / 2), py = Math.round(y - h / 2);
    conBorde(m, img, Math.floor(t * 10) % 2 ? rgba(E.oro, 1) : rgba(E.luz, 1), px, py);
    m.drawImage(tenido(img, E.sombra, `${img.src}sombra`), px, py);
}

// El cielo y el agua mientras pica y pelea. W, H y HOR son los del lienzo de pesca.
export function cieloEterno(m, id, { t, pelea = false, captura = 0, x = 240, y = 110, W = 360, H = 160, HOR = 70 }) {
    const E = ETERNOS[id], k = suave(t / 1.1), kun = id === "kunpeng", fuerza = pelea ? 1 : .75;
    m.save();
    // un temblor corto al picar
    if (t < .9 && !quieto()) m.translate(Math.round(Math.sin(t * 90) * 3 * (1 - t / .9)), Math.round(Math.cos(t * 75) * 2 * (1 - t / .9)));
    m.globalAlpha = k;
    m.drawImage(degradado(W + 8, HOR + 6, E.cielo), -4, 0);
    m.globalAlpha = k * .9;
    m.drawImage(degradado(W + 8, H - HOR - 6, E.agua), -4, HOR + 6);
    m.globalAlpha = 1;
    if (kun) {
        galaxia(m, 214, 34, 176, t * 1.6, k, HOR + 5);
        meteoros(m, W, HOR, t, pelea ? 8 : 5, E.luz, k, 1.2);
        // el reflejo de la galaxia en el lago
        for (let i = 0; i < 130; i++) {
            const e = ESTRELLAS[i * 4], an = e.a + t * .15, px = 214 + Math.cos(an) * e.r * 176, py = HOR + 10 + Math.abs(Math.sin(an)) * e.r * 78 + Math.sin(t * 3 + i) * 1.5;
            m.globalAlpha = k * .5;
            m.fillStyle = TONOS_GALAXIA[e.c];
            m.fillRect(Math.round(px), Math.round(py), 2 + i % 3, 1);
        }
        m.globalAlpha = 1;
        constelacion(m, W, HOR, lim(captura * 1.25), k, t);
    } else {
        petroglifos(m, W, HOR + 12, lim(t / 4), k * .9, t);
        eclipse(m, 232, 34, 19, t, k, lim(captura - .35) * .5);
        mariposas(m, W, H, t, pelea ? 22 : 12, k);
        // vetas de oro que corren río abajo
        for (let i = 0; i < 26; i++) {
            const yy = HOR + 9 + azar(i) * (H - HOR - 12), L = 14 + azar(i + 3) * 46, xx = ((azar(i + 7) * (W + 120) + t * (18 + azar(i) * 40)) % (W + 120)) - 60;
            for (let j = 0; j < L; j++) {
                m.fillStyle = rgba(j > L - 5 ? [ 255, 246, 200 ] : E.luz, k * (.15 + .65 * j / L));
                m.fillRect(Math.round(xx + j), Math.round(yy + Math.sin((xx + j) * .07 + i) * 2), 1, 1);
            }
        }
    }
    gotasArriba(m, W, H, t, pelea ? 110 : 60, E.luz, k * .8);
    // horizonte encendido
    m.fillStyle = rgba(E.luz, k * (.6 + .3 * Math.sin(t * 4)));
    m.fillRect(-4, HOR + 5, W + 8, 1);
    m.fillStyle = rgba(E.luz2, k * .35);
    m.fillRect(-4, HOR + 3, W + 8, 2);
    // la sombra que da vueltas debajo del corcho: no cabe en la pantalla
    const an = t * .7, sx = Math.min(W - 92, x + Math.cos(an) * 26 - 8), sy = Math.min(H - 24, Math.max(HOR + 28, y + 12)) + Math.sin(an) * 5, dir = Math.sin(an) > 0 ? 1 : -1, largo = 96 * suave((t - .25) / 1.2);
    if (largo > 4) {
        m.fillStyle = rgba(E.luz, .22 * fuerza);
        cuerpo(m, sx, sy, largo + 3, 17, dir);
        m.fillStyle = E.sombra;
        m.globalAlpha = .82;
        cuerpo(m, sx, sy, largo, 14, dir);
        for (const s of [ -1, 1 ]) for (let j = 0; j < 26; j++) m.fillRect(Math.round(sx - dir * (largo + j)), Math.round(sy + s * j * .5 + Math.sin(t * 5) * 3 * j / 26 - 2), 1, 4);
        m.globalAlpha = 1;
        const ox = sx + dir * largo * .72, ab = Math.sin(t * .9) > .97 ? .2 : 1;
        m.fillStyle = rgba(E.luz2, .8);
        elipse(m, ox, sy - 2, 6, 4 * ab);
        m.fillStyle = kun ? "#ffdd74" : "#3fd596";
        elipse(m, ox, sy - 2, 4, 3 * ab);
        m.fillStyle = "#0b0a1c";
        m.fillRect(Math.round(ox), Math.round(sy - 4), 1, 5);
    }
    // ondas desde el corcho
    for (let i = 0; i < 5; i++) {
        const q = (t * .55 + i / 5) % 1;
        m.fillStyle = rgba(i % 2 ? E.oro : E.luz, .85 * (1 - q));
        anillo(m, x, y + 3, 6 + q * 130, (6 + q * 130) * .2);
    }
    if (t < 2.3) {
        const b = t < .16 ? t / .16 : 1 - suave((t - 1.1) / 1.2);
        if (b > 0) pilar(m, x, Math.round(y + 2), y + 4, 4 + 11 * b, t, E, b);
        for (let i = 0; i < 44; i++) {
            const a = -Math.PI * (.12 + .76 * azar(i)), v = 60 + azar(i + 4) * 130, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 95 * t * t;
            if (py > y + 4) continue;
            m.fillStyle = i % 3 ? "#ffffff" : rgba(E.luz, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + i % 2, 1 + i % 2);
        }
    }
    m.restore();
    if (t < .22) {
        m.fillStyle = `rgba(255,255,255,${1 - t / .22})`;
        m.fillRect(0, 0, W, H);
    }
}

// El aviso va encima de todo lo demás y dura lo que tarda en entenderse.
export function avisoEterno(m, id, t, W = 360) {
    const E = ETERNOS[id];
    if (t > 3) return;
    const a = suave((t - .12) / .2) * (1 - suave((t - 2.3) / .6));
    const franja = Math.round(13 * suave(t / .3) * (1 - suave((t - 2.5) / .5)));
    m.fillStyle = "#000";
    m.fillRect(0, 0, W, franja);
    m.fillRect(0, 160 - franja, W, franja);
    if (a <= .02) return;
    const s = signo(E.signo, 40), sx = Math.round(228 - s.width / 2), sy = Math.round(34 - s.height / 2) + Math.round(8 * (1 - suave((t - .12) / .25)));
    m.globalAlpha = a;
    const oscuro = tenido(s, E.sombra, `${E.signo}40o`), oro = tenido(s, rgba(E.oro, 1), `${E.signo}40c`);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) m.drawImage(oscuro, sx + i, sy + j);
    m.drawImage(oro, sx, sy);
    m.globalAlpha = 1;
}

const FIGURA = {
    p: [ [ .10, .52 ], [ .17, .40 ], [ .27, .34 ], [ .40, .36 ], [ .52, .46 ], [ .64, .58 ], [ .74, .55 ], [ .84, .32 ], [ .86, .80 ], [ .30, .60 ], [ .46, .64 ], [ .20, .10 ], [ .08, .06 ], [ .42, .10 ], [ .58, .04 ], [ .72, .12 ] ],
    l: [ [ 0, 1 ], [ 1, 2 ], [ 2, 3 ], [ 3, 4 ], [ 4, 5 ], [ 5, 6 ], [ 6, 7 ], [ 6, 8 ], [ 0, 9 ], [ 9, 10 ], [ 10, 5 ], [ 2, 11 ], [ 11, 12 ], [ 12, 1 ], [ 3, 13 ], [ 13, 14 ], [ 14, 15 ], [ 15, 4 ] ]
};

// Mientras lo traes, las estrellas se van uniendo hasta dibujarlo.
function constelacion(m, w, h, k, a, t) {
    const P = FIGURA.p.map(([ x, y ]) => [ w * (.36 + x * .6), h * (.06 + y * .84) ]), hasta = k * FIGURA.l.length;
    FIGURA.l.forEach(([ i, j ], n) => {
        const q = lim(hasta - n);
        if (!q) return;
        const L = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]);
        m.fillStyle = rgba([ 255, 236, 170 ], a * .85);
        for (let z = 0; z < L * q; z += 1) if (z % 3 < 2) m.fillRect(Math.round(P[i][0] + (P[j][0] - P[i][0]) * z / L), Math.round(P[i][1] + (P[j][1] - P[i][1]) * z / L), 1, 1);
    });
    P.forEach(([ x, y ], i) => estrella(m, x, y, Math.sin(t * 3 + i) > .3 ? 2 : 1, rgba([ 255, 246, 200 ], a)));
}

const quieto = () => {
    try {
        return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
        return false;
    }
};

// Los tiempos siguen la música: 120 por minuto, la explosión en el paso 18 y la revelación en el 30.
const OJO = 2.4, ROMPE = 4.5, REVELA = 7.5, TITULO = 8.6, LISTO = 10.2;

export function cinematicaEterna(area, pez, { arte, sonar = () => {}, vibrar = () => {}, reloj, alCerrar }) {
    const E = ETERNOS[pez.id], kun = pez.id === "kunpeng", calma = quieto();
    const div = document.createElement("div");
    div.className = `pesca-eterna pe-${pez.id}`;
    div.innerHTML = `<canvas class="pe-lienzo" aria-label="${pez.nombre}"></canvas>
      <p class="pe-verso" aria-live="polite"></p>
      <div class="pe-titulo"><small>ETERNAL CATCH</small><b>${pez.nombre}</b><span>${E.leyenda}</span><em>+${pez.monedas} coins · a scroll for Our Room</em><i>tap to continue</i></div>`;
    area.appendChild(div);
    const cv = div.querySelector("canvas"), m = cv.getContext("2d"), verso = div.querySelector(".pe-verso");
    const sec = CUADROS_ETERNOS[pez.id], Q = SECUENCIA[pez.id], yuma = pez.id === "yuma", dual = pez.id === "yinyang";
    const hoja = new Image, hojas = sec ? Array.from({
        length: sec.hojas
    }, (_, i) => {
        const h = new Image;
        h.src = arte(`pesca/epico_${pez.id}_${i}.png`);
        return h;
    }) : [];
    if (!sec) hoja.src = arte(`pesca/eterno_${pez.id}.png`);
    const SALE = sec ? ROMPE + Q.titulo : TITULO, CIERRA = sec ? SALE + 1.6 : LISTO;
    const calco = lienzo(1, 1), cm = calco.getContext("2d");
    let W = 0, H = 0, t0 = reloj(), vivo = true, puesto = "", tocado = false;
    const sonidos = [ [ .1, "grieta" ], [ OJO, "encuentro" ], [ ROMPE, "no" ], [ ROMPE + .15, "hallazgo" ], [ REVELA, "descubrimiento" ], [ REVELA + 1, "hito" ], [ SALE + .8, "moneda" ], ...sec ? Q.golpes.map(g => [ ROMPE + g, "aletazo" ]) : [] ].map(([ s, n ]) => ({ s, n }));
    Musica.tocar(E.musica);
    const medir = () => {
        const dpr = window.devicePixelRatio || 1, w = div.clientWidth, h = div.clientHeight, base = Math.max(1, Math.floor(h * dpr / 206));
        // una secuencia mide 290 de alto: la pantalla nunca puede ser más alta que su cuadro
        const k = sec && h * dpr / base > sec.h ? base + 1 : base;
        const nw = Math.ceil(w * dpr / k), nh = Math.ceil(h * dpr / k);
        if (nw === W && nh === H) return;
        W = cv.width = nw;
        H = cv.height = nh;
        cv.style.width = `${nw * k / dpr}px`;
        cv.style.height = `${nh * k / dpr}px`;
        m.imageSmoothingEnabled = false;
    };
    const cuadro = (img, i, x, y) => {
        const w = hoja.naturalWidth / COLS, h = hoja.naturalHeight / FILAS;
        m.drawImage(img, i % COLS * w, Math.floor(i / COLS) * h, w, h, Math.round(x), Math.round(y), w, h);
    };
    const enHoja = (g, i, x, y) => {
        const [ h, sx, sy, w, al, ox, oy ] = sec.r[i];
        if (w > 1) g.drawImage(hojas[h], sx, sy, w, al, Math.round(x) + ox, Math.round(y) + oy, w, al);
    };
    // la forma de un cuadro en un solo color
    const forma = (i, x, y, color) => {
        if (calco.width !== W || calco.height !== H) {
            calco.width = W;
            calco.height = H;
        }
        cm.globalCompositeOperation = "source-over";
        cm.clearRect(0, 0, W, H);
        enHoja(cm, i, x, y);
        cm.globalCompositeOperation = "source-in";
        cm.fillStyle = color;
        cm.fillRect(0, 0, W, H);
        return calco;
    };
    const RELAMPAGOS = [ .35, 1.15, 1.9, ROMPE + .1, ROMPE + .75, ROMPE + 1.3, ROMPE + 2, ROMPE + 2.62 ];
    // de 1 a 0 mientras dura la luz de un rayo, con su parpadeo
    const destello = e => {
        for (const r of RELAMPAGOS) if (e >= r && e < r + .34) {
            const u = (e - r) / .34;
            return u > .25 && u < .42 ? .15 : 1 - u;
        }
        return 0;
    };
    const fondoYuma = e => {
        const s = e - ROMPE, hor = Math.round(H * .66);
        if (e < REVELA) {
            // tormenta del Catatumbo, sin lluvia: nubes que se encienden por dentro
            const d = calma ? 0 : destello(e), claro = d > .45;
            m.drawImage(degradado(W, hor, claro ? [ "#1c2c5c", "#30508c", "#4c80b8", "#78b4d8", "#a8dcec", "#d8f8f4" ] : E.cielo), 0, 0);
            for (let i = 0; i < 9; i++) {
                const x = (azar(i + 3) * (W + 160) + e * (6 + i % 3 * 5)) % (W + 160) - 80, y = H * (.1 + .3 * azar(i + 20));
                nube(m, x, y + 12, 30 + 34 * azar(i + 8), claro ? [ "#3c5c98", "#6c9ccc", "#c0e8f4" ] : [ "#06101f", "#0a1b33", "#102a48" ], i * 9);
            }
            RELAMPAGOS.forEach((r, i) => {
                if (!calma && e >= r && e < r + .34) rayo(m, W * (.1 + .8 * azar(i * 7 + 1)), 0, hor, i * 50 + Math.floor((e - r) * 9), destello(e));
            });
            // los cerros de la orilla
            for (let x = 0; x < W; x++) {
                const h = 9 + 7 * Math.sin(x * .021 + 1) + 4 * Math.sin(x * .057) + 2 * Math.sin(x * .19);
                m.fillStyle = claro ? "#183458" : "#050f1c";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
            }
            m.drawImage(degradado(W, H - hor, claro ? [ "#a8dcec", "#4c80b8", "#30508c", "#1c2c5c" ] : E.agua), 0, hor);
        } else if (s < 6.2) {
            // volando sobre la selva: el suelo pasa por debajo, cada vez más rápido hacia el frente
            m.drawImage(degradado(W, H, [ "#ffe9a8", "#f8d080", "#b8d890", "#6cbc8c", "#34947c", "#1c6c6c", "#104c5c", "#0a3448" ]), 0, 0);
            for (let i = 0; i < 90; i++) {
                const q = (azar(i) + s * (.24 + .1 * azar(i + 5))) % 1, p = q * q, y = p * H * 1.1, x = W / 2 + (azar(i + 40) - .36 - q * .16) * W * (.7 + p * 2);
                m.fillStyle = i % 3 ? "rgba(6,48,56,.5)" : "rgba(210,250,214,.55)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(3 + p * 26), Math.max(1, Math.round(p * 3)));
            }
            for (let i = 0; i < 7; i++) {
                const q = (azar(i + 60) + s * .3) % 1, p = q * q;
                nube(m, W / 2 + (azar(i + 70) - .4 - q * .3) * W * (.9 + p * 1.5), H * (.04 + p * 1.15), 8 + p * 46, [ "#8cd0c4", "#c8f0dc", "#fffbe8" ], i * 13);
            }
        } else {
            m.drawImage(degradado(W, hor + 20, [ "#0c3a5c", "#14607a", "#248c8c", "#58b494", "#a8d488", "#ffe08c", "#ffc070" ]), 0, 0);
            for (let i = 0; i < 14; i++) {
                const a = Math.PI + (i + .5) / 14 * Math.PI + Math.sin(e * .1) * .05;
                m.fillStyle = `rgba(255,240,170,${i % 2 ? .13 : .06})`;
                m.beginPath();
                m.moveTo(W * .62, hor);
                m.lineTo(W * .62 + Math.cos(a) * W, hor + Math.sin(a) * W);
                m.lineTo(W * .62 + Math.cos(a + .13) * W, hor + Math.sin(a + .13) * W);
                m.fill();
            }
            for (let i = 0; i < 6; i++) nube(m, (azar(i + 3) * (W + 160) + e * (3 + i % 3 * 2)) % (W + 160) - 80, H * (.12 + .3 * azar(i + 31)), 14 + 20 * azar(i + 8), [ "#5cb0a0", "#a8dcb4", "#fff4c8" ], i * 9);
            for (let x = 0; x < W; x++) {
                const h = 15 + 9 * Math.sin(x * .017 + 2) + 5 * Math.sin(x * .05), h2 = 7 + 5 * Math.sin(x * .031) + 2 * Math.sin(x * .2);
                m.fillStyle = "#3c8c7c";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
                m.fillStyle = "#14584c";
                m.fillRect(x, hor - Math.round(h2), 1, Math.round(h2));
            }
            m.drawImage(degradado(W, H - hor, [ "#ffe08c", "#a8d488", "#3ca08c", "#187078", "#0c4460" ]), 0, hor);
            // garzas que la acompañan
            for (let i = 0; i < 11; i++) {
                const x = (azar(i + 80) * W * 1.3 - e * (14 + azar(i) * 12)) % (W * 1.3), px = Math.round(x < 0 ? x + W * 1.3 : x) - 10, y = Math.round(H * (.08 + .36 * azar(i + 90)) + Math.sin(e * 1.4 + i) * 3), al = Math.sin(e * 9 + i * 2);
                m.fillStyle = "#ffffff";
                for (let j = 1; j < 5; j++) {
                    m.fillRect(px - j, y - Math.round(j * al * .8), 1, 1);
                    m.fillRect(px + j, y - Math.round(j * al * .8), 1, 1);
                }
                m.fillRect(px - 1, y, 4, 1);
            }
        }
        if (e < REVELA || s >= 6.2) {
            for (let i = 0; i < 46; i++) {
                const y = hor + 2 + azar(i) * (H - hor - 3), L = 10 + azar(i + 3) * 44, x = (azar(i + 7) * (W + 140) + e * (20 + azar(i) * 50)) % (W + 140) - 70;
                m.fillStyle = e < REVELA ? rgba(E.luz, .4) : "rgba(255,252,224,.75)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(L), 1);
            }
            m.fillStyle = rgba(e < REVELA ? E.luz : [ 255, 250, 210 ], .8);
            m.fillRect(0, hor, W, 1);
        }
        return hor;
    };
    const NOCHE = numeros([ "#05061a", "#0a0d2c", "#141a48", "#202a68", "#303e88" ]), DIA = numeros([ "#e88c58", "#f4a868", "#fcc480", "#ffdc9c", "#ffecbc" ]);
    const JADE = numeros([ "#2c8c84", "#1f7878", "#17646c", "#115060", "#0c3e52", "#082c40" ]);
    // El cielo ya es el símbolo: la luna en la noche, un sol negro en el día, y gira con los peces.
    const giroCielo = s => -Math.PI / 2 - Math.PI * suave((s - .1) / 1.25) - (s > 1.5 ? (s - 1.5) ** 2 * 1.9 : 0);
    const fondoDual = e => {
        const s = e - ROMPE, hor = Math.round(H * .66), cx = W / 2;
        if (e < REVELA) {
            const g = calma ? -Math.PI / 2 : giroCielo(s), R = H * 1.08;
            porPunto(m, W, H, (x, y, b) => {
                const agua = y > hor, dy = agua ? (y - hor) * 1.5 : y - hor, dx = x - cx + (agua ? Math.sin(y * .9 + e * 5) * (2 + (y - hor) * .06) : 0);
                const t = noche(dx, dy, R, g) ? NOCHE : DIA, q = agua ? .9 - (y - hor) / (H - hor) * .9 : y / hor;
                return t[Math.min(4, Math.floor(q * 4 + b))];
            });
            for (let i = 0; i < 150; i++) {
                const x = Math.round(azar(i) * W), y = Math.round(azar(i + 200) * hor);
                if (!noche(x - cx, y - hor, R, g) || Math.sin(e * 3 + i) < -.6) continue;
                if (i % 11 === 0) estrella(m, x, y, 2, "#b8d4ff"); else {
                    m.fillStyle = i % 3 ? "#b8d4ff" : "#ffffff";
                    m.fillRect(x, y, 1, 1);
                }
            }
            for (const k of [ 1, -1 ]) {
                const x = cx + Math.cos(g) * H * .45 * k, y = hor + Math.sin(g) * H * .45 * k, r = H * .1;
                if (y > hor + r) continue;
                m.save();
                m.beginPath();
                m.rect(0, 0, W, hor);
                m.clip();
                for (const [ z, c ] of k > 0 ? [ [ 1.5, "#202a68" ], [ 1.25, "#4860a8" ], [ 1, "#f4f8ff" ] ] : [ [ 1.5, "#ffecbc" ], [ 1.25, "#ffffff" ], [ 1, "#0a0d2c" ] ]) {
                    m.fillStyle = c;
                    elipse(m, x, y, r * z, r * z);
                }
                if (k > 0) {
                    m.fillStyle = "#c4d4f0";
                    for (const [ a, b, z ] of [ [ -.35, -.2, .24 ], [ .3, .25, .3 ], [ .1, -.5, .14 ], [ -.3, .45, .13 ] ]) elipse(m, x + a * r, y + b * r, r * z, r * z);
                }
                m.restore();
            }
            // los cerros del lago y la pagoda, a contraluz
            for (let x = 0; x < W; x++) {
                const h = 13 + 9 * Math.sin(x * .019 + 2.2) + 4 * Math.sin(x * .051), h2 = 5 + 4 * Math.sin(x * .034 + 1) + 1.5 * Math.sin(x * .21);
                m.fillStyle = "#6c4c80";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
                m.fillStyle = "#3c2c5c";
                m.fillRect(x, hor - Math.round(h2), 1, Math.round(h2));
            }
            const px = Math.round(W * .84);
            m.fillStyle = "#3c2c5c";
            for (let i = 0; i < 5; i++) {
                const a = 9 - i, y = hor - 12 - i * 7;
                m.fillRect(px - a + 3, y, a * 2 - 6, 7);
                m.fillRect(px - a, y, a * 2, 1);
                m.fillRect(px - a + 1, y - 1, a * 2 - 2, 1);
                m.fillRect(px - a - 1, y + 1, 2, 1);
                m.fillRect(px + a - 1, y + 1, 2, 1);
            }
            m.fillRect(px - 2, hor - 46, 4, 6);
            m.fillRect(px, hor - 52, 1, 8);
            for (let i = 0; i < 46; i++) {
                const y = hor + 2 + azar(i) * (H - hor - 3), L = 10 + azar(i + 3) * 40, x = (azar(i + 7) * (W + 140) + e * (16 + azar(i) * 40)) % (W + 140) - 70;
                m.fillStyle = i % 2 ? rgba(E.luz, .5) : "rgba(255,244,210,.6)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(L), 1);
            }
        } else if (s < 4.85) {
            // remolino de noche y día: la cámara va por el centro
            const u = s - 3, cy = H / 2, esc = Math.hypot(W, H) / 2, gira = calma ? 0 : u * 3.4;
            const N = numeros([ "#0a0d2c", "#141a48", "#202a68", "#303e88", "#4860a8" ]), D = numeros([ "#c86c4c", "#e88c58", "#f4a868", "#fcc480", "#ffe8b4" ]);
            porPunto(m, W, H, (x, y, b) => {
                const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy) / esc, l = Math.log(r + .035), v = Math.sin(Math.atan2(dy, dx) + l * 2.3 - gira);
                const franja = Math.sin(l * 9 - u * 16 + Math.atan2(dy, dx) * 3) * .09, q = 1 - r * .95 + franja + Math.max(0, .16 - Math.abs(v)) * 1.3;
                return (v > 0 ? N : D)[Math.max(0, Math.min(4, Math.floor(q * 4 + b)))];
            });
            for (let i = 0; i < 110; i++) {
                const a = azar(i) * TAU, q = (azar(i + 40) + u * (.7 + azar(i + 9) * .7)) % 1, r = q * q * esc * 1.1, L = 2 + q * 26;
                m.fillStyle = i % 3 ? "#ffffff" : rgba(E.oro, 1);
                for (let j = 0; j < L; j += 1) m.fillRect(Math.round(cx + Math.cos(a) * (r + j)), Math.round(cy + Math.sin(a) * (r + j)), q > .7 ? 2 : 1, 1);
            }
        } else {
            // desde arriba: el agua jade del lago, con lotos en la orilla
            const k = suave((s - 4.85) / 2.6), ox = W / 2 + 68 * suave((s - 6.3) / 1.5), oy = H / 2 - 2, pl = .46 + .54 * k, clave = `jade${W}x${H}`;
            if (!guardados.has(clave)) {
                const c = lienzo(W, H);
                porPunto(c.getContext("2d"), W, H, (x, y, b) => JADE[Math.min(5, Math.floor(Math.hypot(x - W / 2 - 50, (y - H / 2) * 1.15) / W * 7.6 + b))]);
                guardados.set(clave, c);
            }
            m.drawImage(guardados.get(clave), 0, 0);
            // reflejos que se mecen
            for (let i = 0; i < 90; i++) {
                const x = azar(i) * W + Math.sin(e * .9 + i) * 5, y = azar(i + 100) * H, L = (4 + azar(i + 50) * 12) * (.5 + .5 * Math.sin(e * 1.6 + i * 2));
                if (L < 2) continue;
                m.fillStyle = i % 4 ? "#3ca494" : "#9ce0c4";
                for (let j = 0; j < L; j++) m.fillRect(Math.round(x + j), Math.round(y + Math.sin(j * .5 + i) * 1.4), 1, 1);
            }
            // ondas que nacen del símbolo
            for (let i = 0; i < 4; i++) {
                const q = ((s - 4.85) / 6 + i / 4) % 1, R = 70 + q * W * .62;
                m.fillStyle = i % 2 ? rgba([ 255, 232, 170 ], .8 * (1 - q)) : rgba([ 190, 244, 226 ], .8 * (1 - q));
                anillo(m, ox, oy, R, R * pl);
                anillo(m, ox, oy, R + 1, (R + 1) * pl);
            }
            const entra = (1 - k) * 60;
            [ [ -.01, .03, 30, .6 ], [ .13, -.05, 19, 2.6 ], [ .0, .97, 34, 4.6 ], [ .155, 1.05, 20, 1.2 ], [ .98, .04, 27, 3.4 ], [ 1.01, .93, 33, 5.2 ], [ .88, 1.08, 17, .2 ], [ 1.03, .34, 15, 2 ], [ -.03, .30, 13, 3.9 ] ].forEach(([ x, y, r, a ], i) => {
                const px = Math.round(x * W + (x - .5) * entra * 2 + Math.sin(e * .7 + i) * 1.6), py = Math.round(y * H + (y - .5) * entra * 2 + Math.cos(e * .6 + i * 2) * 1.6), h = hojaLoto(r, a);
                m.fillStyle = "rgba(4,28,42,.55)";
                elipse(m, px + 3, py + 4, r, r);
                m.drawImage(h, px - (h.width >> 1), py - (h.height >> 1));
                if (i % 2 === 0 && i < 6) {
                    const f = florLoto(i ? 13 : 11), fx = px + (x < .5 ? 1 : -1) * Math.round(r * .55), fy = py + (y < .5 ? 1 : -1) * Math.round(r * .4);
                    m.drawImage(f, fx - (f.width >> 1), fy - (f.height >> 1));
                }
            });
        }
        return hor;
    };
    const petalos = (e, a) => {
        for (let i = 0; i < 34; i++) {
            const q = (azar(i) + e * (.05 + azar(i + 2) * .06)) % 1, x = Math.round((azar(i + 30) * 1.2 - q * .25 + Math.sin(e * 1.3 + i) * .02) * W), y = Math.round((q * 1.1 - .05) * H), g = Math.floor(e * 4 + i) % 4;
            m.fillStyle = rgba(i % 3 ? [ 255, 192, 208 ] : [ 255, 244, 232 ], a);
            m.fillRect(x, y, g === 1 ? 1 : 3, g === 3 ? 1 : 2);
            m.fillRect(x + (g === 2 ? 1 : 0), y + 2, 2, 1);
        }
    };
    const salpica = (x, y, u, n, sem) => {
        if (u < 0 || u > 1) return;
        for (let i = 0; i < n; i++) {
            const a = -Math.PI * (.14 + .72 * azar(i + sem)), v = 50 + azar(i + sem + 4) * 150, px = x + (azar(i + sem + 8) - .5) * 40 + Math.cos(a) * v * u * .8, py = y + Math.sin(a) * v * u + 190 * u * u;
            if (py > y + 3) continue;
            m.fillStyle = i % 3 ? "#ffffff" : rgba(i % 2 ? E.luz : E.oro, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + i % 3, 1 + i % 2);
        }
        m.fillStyle = `rgba(255,255,255,${1 - u})`;
        for (let z = 0; z < 2; z++) anillo(m, x, y + 2, 14 + u * 90 + z * 4, (14 + u * 90) * .16);
    };
    // El animal entero, cuadro por cuadro: primero su sombra, después él, con el aire que empuja.
    const actuar = (e, hor) => {
        const s = e - ROMPE, r = e - REVELA, n = Math.floor(s * sec.fps), x = (W - sec.w) / 2, y = (H - sec.h) / 2;
        const i = calma && r > 0 ? sec.salto + Math.floor(s * 4) % sec.ciclo : n < sec.salto ? n : sec.salto + (n - sec.salto) % sec.ciclo;
        m.save();
        // mientras sale, el agua le tapa lo que falta
        const filo = yuma || dual ? H : s < 1.3 ? hor + 12 : hor + 12 + (H - hor) * suave((s - 1.3) / .8);
        if (filo < H) {
            m.beginPath();
            m.rect(-20, -20, W + 40, filo + 20);
            m.clip();
        }
        const vela = yuma && !calma && destello(e) > .3;
        if (r < 0 && !vela) {
            const borde = Math.floor(e * 12) % 2 ? E.oro : E.luz, f = forma(i, x, y, rgba(borde, 1));
            for (const [ a, b ] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ], [ -1, -1 ], [ 1, 1 ], [ 1, -1 ], [ -1, 1 ] ]) m.drawImage(f, a, b);
            if (dual) enHoja(m, i, x, y); else m.drawImage(forma(i, x, y, E.sombra), 0, 0);
        } else {
            if (r >= 0 && r < .45) {
                const f = forma(i, x, y, "#ffffff");
                for (const [ a, b ] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ] ]) m.drawImage(f, a, b);
            }
            enHoja(m, i, x, y);
        }
        m.restore();
        if (filo < H) for (let j = 0; j < 70; j++) {
            const q = (azar(j) + s * 1.8) % 1, px = W / 2 + (azar(j + 50) - .5) * 120 * (.5 + q), py = filo + 3 - Math.sin(q * Math.PI) * 34 * azar(j + 9);
            m.fillStyle = j % 3 ? "#ffffff" : rgba(E.luz, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + j % 3, 1 + j % 2);
        }
        const u = empuje(Q, s);
        if (u < .8 && r > 0 && !calma) viento(u / .8, hor, e);
    };
    // Cada aletazo: un anillo de aire, rachas que salen del centro y plumas sueltas
    const viento = (u, hor, e) => {
        const cx = W / 2 + (dual && e > ROMPE + 6 ? 68 : 0), cy = H * .5, a = 1 - u;
        for (let i = 0; i < 44; i++) {
            const g = azar(i) * TAU, d = (.2 + u * .9) * W * (.35 + .4 * azar(i + 7)), L = (6 + 22 * azar(i + 3)) * a;
            m.fillStyle = rgba(i % 4 ? [ 255, 255, 255 ] : E.oro, a * .85);
            for (let j = 0; j < L; j += 2) m.fillRect(Math.round(cx + Math.cos(g) * (d + j)), Math.round(cy + Math.sin(g) * (d + j) * .6), 2, 1);
        }
        m.fillStyle = rgba([ 255, 255, 255 ], a);
        if (!dual) for (let z = 0; z < 2; z++) anillo(m, cx, hor + 20, 30 + u * W * .6 + z * 3, (30 + u * W * .6) * .16);
    };
    const ojoGigante = (e, k) => {
        // Una pupila más alta que la pantalla se abre en la oscuridad.
        const cx = W / 2 + Math.sin(e * 1.3) * 5, cy = H / 2, R = H * .36, ab = suave(k / .35) * (1 - suave((k - .86) / .14)), par = k > .55 && k < .62 ? .15 : 1;
        const tonos = E.iris ? E.iris : kun ? [ "#5a2a12", "#8f4c16", "#c8801f", "#f0b53a", "#ffdd74", "#fff6c8" ] : [ "#063c34", "#0b6a50", "#14a070", "#3fd596", "#a4ffd0", "#f0fff4" ];
        m.fillStyle = E.sombra;
        m.fillRect(0, 0, W, H);
        // piel alrededor: escamas que apenas se adivinan
        for (let y = -8; y < H + 8; y += 11) for (let x = y / 11 % 2 ? -8 : 0; x < W + 16; x += 16) {
            const d = Math.hypot(x - cx, (y - cy) * 1.5) / (W * .55);
            if (d > 1.1 || d < .34) continue;
            m.fillStyle = rgba(kun ? [ 69, 121, 207 ] : [ 176, 92, 24 ], .5 * (1 - d) * ab + .05);
            for (let j = -7; j <= 7; j++) m.fillRect(x + j, Math.round(y + 7 - j * j / 7), 1, 1);
        }
        const alto = R * ab * par;
        if (alto < 1) return;
        for (let y = -Math.floor(alto); y <= alto; y++) {
            const q = y / alto, w = Math.round(R * 1.75 * (1 - Math.pow(Math.abs(q), 1.5)));
            m.fillStyle = "#f6f2e6";
            m.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2, 1);
            const iris = Math.sqrt(Math.max(0, R * R - y * y));
            for (let x = -Math.min(w, Math.floor(iris)); x < Math.min(w, iris); x++) {
                const r = Math.hypot(x, y) / R, a = Math.atan2(y, x), raya = Math.sin(a * 34 + Math.sin(r * 9) * 2) * .09;
                const v = Math.floor(lim(1.02 - r + raya + (BAYER[(y + 400) % 4 * 4 + (Math.round(cx) + x + 400) % 4] / 16 - .5) * .2, 0, .999) * 6);
                m.fillStyle = r > .95 ? E.sombra : (E.iris2 && noche(x, y, R, k * 5 - 1) ? E.iris2 : tonos)[v];
                m.fillRect(Math.round(cx) + x, Math.round(cy) + y, 1, 1);
            }
            const pup = R * .17 * Math.sqrt(Math.max(0, 1 - (y / (R * .86)) ** 2)) * (1.25 - .45 * suave((k - .3) / .3));
            m.fillStyle = "#05040c";
            if (pup > .5) m.fillRect(Math.round(cx - pup), Math.round(cy) + y, Math.round(pup * 2), 1);
            m.fillStyle = rgba(E.luz, 1);
            m.fillRect(Math.round(cx) - w - 2, Math.round(cy) + y, 3, 1);
            m.fillRect(Math.round(cx) + w - 1, Math.round(cy) + y, 3, 1);
        }
        m.fillStyle = "#ffffff";
        if (par === 1 && ab > .7) {
            elipse(m, cx - R * .36, cy - R * .36, R * .12, R * .12);
            elipse(m, cx + R * .3, cy + R * .34, R * .05, R * .05);
        }
    };
    const fondo = e => {
        if (yuma) return fondoYuma(e);
        if (dual) return fondoDual(e);
        const hor = Math.round(H * .66), sol = e >= REVELA;
        if (!kun && sol) {
            // el primer amanecer se abre desde el centro
            m.drawImage(degradado(W, hor, E.cielo), 0, 0);
            const r = suave((e - REVELA) / 1.1) * Math.hypot(W, H);
            m.save();
            m.beginPath();
            m.arc(W / 2, H * .5, r, 0, TAU);
            m.clip();
            m.drawImage(degradado(W, hor, AMANECER), 0, 0);
            for (let i = 0; i < 18; i++) {
                const a = i / 18 * TAU + e * .06;
                m.fillStyle = `rgba(255,214,120,${i % 2 ? .2 : .1})`;
                m.beginPath();
                m.moveTo(W / 2, H * .5);
                m.lineTo(W / 2 + Math.cos(a) * W, H * .5 + Math.sin(a) * W);
                m.lineTo(W / 2 + Math.cos(a + .16) * W, H * .5 + Math.sin(a + .16) * W);
                m.fill();
            }
            m.restore();
        } else m.drawImage(degradado(W, hor, E.cielo), 0, 0);
        m.drawImage(degradado(W, H - hor, kun || !sol ? E.agua : [ "#ffb85c", "#e0684e", "#a83864", "#6a2474", "#3c1660", "#220e44" ]), 0, hor);
        if (kun) {
            const a = .35 + .65 * suave(e / 2);
            const s = e - ROMPE, cerca = sec ? Math.exp(-((s - 4.7) ** 2) / .5) : 0;
            galaxia(m, W / 2, H * .36, W * (e < ROMPE ? .42 : .56 + .3 * cerca), e * 1.5 + (sec && e > REVELA ? 5 * suave((e - REVELA) / 4) : 0), a, hor);
            meteoros(m, W, hor, e, e < ROMPE ? 4 : 10, E.luz, a);
            for (let i = 0; i < 150; i++) {
                const s = ESTRELLAS[i * 4], an = s.a + e * .15;
                m.globalAlpha = .55 * a;
                m.fillStyle = TONOS_GALAXIA[s.c];
                m.fillRect(Math.round(W / 2 + Math.cos(an) * s.r * W * .5), Math.round(hor + 3 + Math.abs(Math.sin(an)) * s.r * (H - hor) + Math.sin(e * 3 + i)), 2 + i % 3, 1);
            }
            m.globalAlpha = 1;
        } else {
            petroglifos(m, W, H, lim(e / 3.4), sol ? .9 : 1, e);
            if (!sol) eclipse(m, W / 2, H * .5 - (1 - suave((e - ROMPE) / 2.4)) * H * .2, e < ROMPE ? H * .13 : H * .155, e, 1, 0);
            for (let i = 0; i < 40; i++) {
                const y = hor + 2 + azar(i) * (H - hor - 3), L = 16 + azar(i + 3) * 60, x = (azar(i + 7) * (W + 140) + e * (20 + azar(i) * 50)) % (W + 140) - 70;
                m.fillStyle = sol ? rgba([ 255, 253, 228 ], .7) : rgba(E.luz, .55);
                m.fillRect(Math.round(x), Math.round(y), Math.round(L), 1);
            }
        }
        m.fillStyle = rgba(E.luz, .8);
        m.fillRect(0, hor, W, 1);
        return hor;
    };
    const lunas = (cx, cy, R, e, a) => {
        // Kun Peng lleva un anillo con las fases de la luna
        m.fillStyle = rgba(E.oro, a * .8);
        anillo(m, cx, cy, R, R);
        anillo(m, cx, cy, R + 3, R + 3, 90);
        for (let i = 0; i < 12; i++) {
            const an = i / 12 * TAU + e * .12, x = cx + Math.cos(an) * (R + 1), y = cy + Math.sin(an) * (R + 1), f = i / 12 * 2 - 1;
            m.fillStyle = rgba(E.sombra === "#070718" ? [ 12, 13, 43 ] : [ 0, 0, 0 ], a);
            elipse(m, x, y, 6, 6);
            m.fillStyle = rgba([ 255, 246, 200 ], a);
            for (let j = -4; j <= 4; j++) {
                const w = Math.sqrt(16.5 - j * j), de = f < 0 ? -w : -w + 2 * w * f, ha = f < 0 ? w + 2 * w * f : w;
                if (ha - de > .6) m.fillRect(Math.round(x + de), Math.round(y + j), Math.max(1, Math.round(ha - de)), 1);
            }
        }
    };
    const pintar = e => {
        medir();
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.globalAlpha = 1;
        m.fillStyle = "#000";
        m.fillRect(0, 0, W, H);
        const aire = sec && e > REVELA ? empuje(Q, e - ROMPE) : 9;
        const golpe = !calma && (aire < .35 ? (.35 - aire) * 1.4 : e > ROMPE && e < ROMPE + 1.1 ? 1 - (e - ROMPE) / 1.1 : e > REVELA && e < REVELA + .7 ? 1 - (e - REVELA) / .7 : 0);
        if (golpe) m.translate(Math.round(Math.sin(e * 80) * 6 * golpe), Math.round(Math.cos(e * 67) * 5 * golpe));
        if (e >= OJO && e < ROMPE) {
            ojoGigante(e, (e - OJO) / (ROMPE - OJO));
            return;
        }
        const hor = fondo(e), lista = sec ? hojas.every(h => h.complete && h.naturalWidth > 0) : hoja.complete && hoja.naturalWidth > 0;
        if (e < OJO) {
            // todo quieto, y algo enorme pasa por debajo
            const x = W * (-.5 + 1.9 * (e / OJO)), y = hor + (H - hor) * .5;
            if (dual) {
                // dos sombras que se cruzan: una oscura y una clara
                for (const [ dir, dy, c ] of [ [ 1, -.16, "#070918" ], [ -1, .2, "#fff2d0" ] ]) {
                    m.fillStyle = c;
                    carpa(m, dir > 0 ? x : W - x, y + dy * (H - hor), W * .36, (H - hor) * .13, dir, e);
                }
            } else {
            m.fillStyle = rgba(E.luz, .25);
            cuerpo(m, x, y, W * .46 + 3, (H - hor) * .34 + 3, 1);
            m.fillStyle = E.sombra;
            cuerpo(m, x, y, W * .46, (H - hor) * .34, 1);
            for (const c of [ -1, 1 ]) for (let j = 0; j < 46; j++) m.fillRect(Math.round(x - W * .44 - j), Math.round(y + c * j * .45 - 4), 1, 9);
            }
            for (let i = 0; i < 4; i++) {
                const q = (e * .5 + i / 4) % 1;
                m.fillStyle = rgba(E.luz, .6 * (1 - q));
                anillo(m, W / 2, hor + 14, 8 + q * W * .5, (8 + q * W * .5) * .1);
            }
            const n = 1 - suave(e / .8);
            if (n > 0) {
                m.fillStyle = `rgba(0,0,0,${n})`;
                m.fillRect(0, 0, W, H);
            }
            return;
        }
        const s = e - ROMPE, r = e - REVELA, w = sec ? 240 : hoja.naturalWidth / COLS, h = sec ? 210 : hoja.naturalHeight / FILAS;
        // deja lugar al título cuando aparece
        const corre = suave((e - SALE + .5) / 1) * Math.min(W * .2, Math.max(0, W - w) / 2 + 10);
        const cx = W / 2 + corre, cy = H * .5;
        if (!dual || r < 0) gotasArriba(m, W, H, e, 120, E.luz, 1);
        if (dual && s < 1) for (const g of [ -1, 1 ]) {
            const b = s < .15 ? s / .15 : 1 - suave((s - .4) / .6);
            if (b > 0) pilar(m, W / 2 + g * 118, hor + 16, hor + 18, 6 + 26 * b, e, g < 0 ? E : { luz: E.luz2, luz2: E.oro }, b);
        }
        if (s < 2.4 && !dual) {
            const b = s < .2 ? s / .2 : 1 - suave((s - 1.4) / 1);
            if (b > 0) pilar(m, W / 2, hor + 6, hor + 8, 10 + 46 * b, e, E, b);
            for (let i = 0; i < 130; i++) {
                const a = -Math.PI * (.08 + .84 * azar(i)), v = H * (.5 + azar(i + 4) * 1.2), x = W / 2 + Math.cos(a) * v * s * 1.2, y = hor + Math.sin(a) * v * s + H * .75 * s * s;
                if (y > hor + 8) continue;
                m.fillStyle = i % 3 ? "#ffffff" : rgba(i % 2 ? E.luz : E.oro, 1);
                m.fillRect(Math.round(x), Math.round(y), 1 + i % 3, 1 + i % 3);
            }
        }
        for (let i = 0; i < 4; i++) for (const ini of [ 0, REVELA - ROMPE ]) {
            const q = (s - ini - i * .16) / 1.5;
            if (q <= 0 || q >= 1) continue;
            m.fillStyle = rgba(i % 2 ? E.oro : [ 255, 255, 255 ], 1 - q);
            const R = 10 + q * W * .75;
            for (let z = 0; z < 2; z++) ini ? anillo(m, cx, cy, R + z, R + z) : anillo(m, W / 2, hor + 4, R + z, (R + z) * .18);
        }
        if (r > 0 && kun) lunas(sec ? W / 2 + 30 : cx, cy, Math.min(H * .47, 118), e, suave(sec ? (s - 6.2) / .9 : r / .8));
        if (lista && sec) {
            actuar(e, hor);
            if (dual && r < 0) for (const [ t, x ] of [ [ .05, -118 ], [ .15, 118 ], [ 1.1, -105 ], [ 1.1, 110 ], [ 2.35, 0 ] ]) salpica(W / 2 + x, hor + 14, (s - t) / 1.1, 70, Math.round(t * 90 + x));
        } else if (lista) {
            const sube = suave(s / 2.6), flota = r > 0 ? Math.sin((e - REVELA) * 1.5) * 3 : 0;
            const x = cx - w / 2, y = cy - h / 2 + (1 - sube) * H * .95 + flota, i = Math.floor(e * 11) % CUADROS;
            if (r < 0) {
                const sombra = tenido(hoja, E.sombra, `${hoja.src}h`), borde = tenido(hoja, rgba(Math.floor(e * 12) % 2 ? E.oro : E.luz, 1), `${hoja.src}${Math.floor(e * 12) % 2}`);
                for (const [a, b] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ], [ -1, -1 ], [ 1, 1 ], [ 1, -1 ], [ -1, 1 ] ]) cuadro(borde, i, x + a, y + b);
                cuadro(sombra, i, x, y);
            } else {
                if (r < .5) {
                    const borde = tenido(hoja, "#ffffff", `${hoja.src}b`);
                    for (const [a, b] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ] ]) cuadro(borde, i, x + a, y + b);
                }
                cuadro(hoja, i, x, y);
            }
        }
        if (r > 0) {
            if (kun) for (let i = 0; i < 26; i++) {
                // plumas de luz que caen despacio
                const q = (azar(i) + r * (.05 + azar(i + 2) * .05)) % 1, x = Math.round((azar(i + 30) + Math.sin(r + i) * .04) * W), y = Math.round(q * H), g = Math.round(Math.sin(r * 2 + i) * 2);
                m.fillStyle = rgba(i % 3 ? E.luz : E.oro, suave(r) * (1 - q * .5));
                for (let j = -3; j <= 3; j++) m.fillRect(x + j, y + Math.round(j * g / 3), 1, Math.abs(j) < 2 ? 2 : 1);
            } else if (dual) {
                if (s > 4.85) petalos(e, 1);
            } else if (!yuma) mariposas(m, W, H, e, 46, suave(r));
            for (let i = 0; i < 16; i++) {
                const z = (r * .8 + azar(i)) % 1;
                if (z < .35) estrella(m, cx + (azar(i + 11) - .5) * w * 1.15, cy + (azar(i + 21) - .5) * h * 1.05, z < .17 ? 3 : 1, rgba(E.oro, 1));
            }
        }
        m.setTransform(1, 0, 0, 1, 0, 0);
        for (const q of dual ? [ s, r, s - 4.68 ] : [ s, r ]) if (q >= 0 && q < .5) {
            m.fillStyle = `rgba(255,255,255,${(1 - q / .5) * (calma ? .35 : 1)})`;
            m.fillRect(0, 0, W, H);
        }
    };
    const anima = () => {
        if (!vivo) return;
        if (!div.isConnected) {
            vivo = false;
            Musica.detener(.3);
            return;
        }
        const e = (reloj() - t0) / 1e3;
        for (const q of sonidos) if (!q.ya && e >= q.s) {
            q.ya = true;
            sonar(q.n);
            if (q.s === ROMPE) vibrar([ 60, 30, 90, 30, 160 ]);
            if (q.s === REVELA) vibrar([ 40, 40, 260 ]);
        }
        const texto = e > .5 && e < OJO - .15 ? E.verso[0] : e > ROMPE + .9 && e < REVELA - .2 ? E.verso[1] : "";
        if (texto !== puesto) {
            puesto = texto;
            verso.textContent = texto;
            verso.classList.toggle("visible", !!texto);
        }
        div.classList.toggle("con-titulo", e >= SALE);
        div.classList.toggle("lista", e >= CIERRA);
        pintar(e);
        requestAnimationFrame(anima);
    };
    requestAnimationFrame(anima);
    const tocar = ev => {
        ev.preventDefault();
        ev.stopPropagation();
        const e = (reloj() - t0) / 1e3;
        if (e < 1) return;
        if (e < REVELA - .1) {
            // un toque adelanta hasta la revelación; no se la salta
            if (!tocado) t0 -= (REVELA - .05 - e) * 1e3;
            tocado = true;
            for (const q of sonidos) if (q.s < REVELA) q.ya = true;
            return;
        }
        if (e < CIERRA) return;
        div.removeEventListener("pointerdown", tocar);
        div.classList.add("saliendo");
        Musica.detener(.7);
        setTimeout(() => {
            vivo = false;
            div.remove();
        }, 700);
        alCerrar();
    };
    div.addEventListener("pointerdown", tocar);
    return div;
}
