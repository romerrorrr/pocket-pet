// Los trazos que comparten el cielo, la intro y la cinemática de los peces eternos. Todo en píxeles enteros.
export const BAYER = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];
export const TAU = Math.PI * 2;

export const lienzo = (w, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
};
export const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
export const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const suave = v => (v = lim(v)) * v * (3 - 2 * v);
export const azar = s => {
    const z = Math.sin(s * 127.1 + 31.7) * 43758.5453;
    return z - Math.floor(z);
};

export const guardados = new Map();

// Un degradado de pocos tonos con trama. Se pinta una vez por tamaño.
export function degradado(w, h, tonos) {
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
export const TONOS_GALAXIA = [ "#3a1f8a", "#5b34b8", "#8a52dc", "#62a6e6", "#97d6f6", "#c084f0", "#e9b8fb", "#fff6c8" ];

export const GALAXIA = Array.from({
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

export const ESTRELLAS = GALAXIA.filter(e => e.w === 1);

export function galaxia(m, cx, cy, R, t, a, piso, plano = .46) {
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
export function elipse(m, cx, cy, rx, ry) {
    ry = Math.max(.5, ry);
    for (let y = -Math.floor(ry); y <= ry; y++) {
        const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry))));
        m.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1);
    }
}

// Carpa de velo vista desde arriba, aplastada por la perspectiva. Las aletas son abanicos de radios.
export function carpa(m, cx, cy, largo, g, dir, t) {
    const eje = u => Math.sin(u * 4.5 - t * 5) * u * g * .5, px = (u, v) => [ cx + dir * largo * (.5 - u), cy + eje(u) + v ];
    const abanico = (u, v, a0, a1, r) => {
        const [ x, y ] = px(u, v), desde = Math.min(a0, a1), abre = Math.abs(a1 - a0), alto = Math.ceil(r * .48 + g * .3);
        for (let fy = -alto; fy <= alto; fy++) {
            let ini = -1;
            for (let d = 0; d <= r + 1; d++) {
                const e = Math.min(1, d / r), q = (fy - Math.sin(e * 3 - t * 5) * e * g * .25) / .48, a = Math.atan2(q, d), k = (a - desde) / abre;
                const esta = d <= r && k >= 0 && k <= 1 && Math.sqrt(d * d + q * q) < r * (.5 + .5 * Math.sin((.12 + k * .76) * Math.PI)) * (Math.floor(k * 34) % 4 ? 1 : .94);
                if (esta && ini < 0) ini = d; else if (!esta && ini >= 0) {
                    m.fillRect(dir > 0 ? Math.round(x) - d + 1 : Math.round(x) + ini, Math.round(y) + fy, d - ini, 1);
                    ini = -1;
                }
            }
        }
    };
    for (let j = 0; j < largo; j++) {
        const u = j / largo, w = g * (u < .26 ? Math.sqrt(1 - (1 - u / .26) ** 2) : .14 + .86 * (.5 + .5 * Math.cos(Math.min(1, (u - .26) / .74) * Math.PI)));
        m.fillRect(Math.round(px(u, 0)[0]), Math.round(cy + eje(u) - w), 1, Math.max(1, Math.round(w * 2)));
    }
    for (const z of [ -1, 1 ]) {
        abanico(.25, z * g * .7, z * .45, z * 1.35, largo * .34);
        abanico(.56, z * g * .45, z * .3, z * 1.0, largo * .2);
        abanico(.95, 0, z * .1, z * .75, largo * .5);
    }
}

export function anillo(m, cx, cy, rx, ry, n = 0) {
    n = n || Math.ceil(rx * 5);
    for (let i = 0; i < n; i++) m.fillRect(Math.round(cx + Math.cos(i / n * TAU) * rx), Math.round(cy + Math.sin(i / n * TAU) * ry), 1, 1);
}

export function estrella(m, x, y, r, c) {
    x = Math.round(x);
    y = Math.round(y);
    m.fillStyle = c;
    m.fillRect(x - r, y, r * 2 + 1, 1);
    m.fillRect(x, y - r, 1, r * 2 + 1);
    m.fillStyle = "#fff";
    m.fillRect(x, y, 1, 1);
}

export function meteoros(m, w, h, t, n, color, a = 1, vel = 1) {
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
export function nube(m, x, y, r, tonos, sem) {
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
export function mitades(R, g) {
    const c = Math.cos(g), s = Math.sin(g), L = R / 2, LL = L * L;
    return (x, y) => {
        const a = x * c + y * s, b = y * c - x * s;
        return (a - L) * (a - L) + b * b < LL || (a + L) * (a + L) + b * b >= LL && b > 0;
    };
}

export const numeros = tonos => tonos.map(t => [ 1, 3, 5 ].map(i => parseInt(t.slice(i, i + 2), 16)));

// Llena el lienzo punto por punto: color(x, y, trama) devuelve un tono ya partido en rojo, verde y azul.
let punto = null;

export function porPunto(m, w, h, color) {
    if (!punto || punto.width !== w || punto.height !== h) punto = m.createImageData(w, h);
    const d = punto.data;
    for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) {
        const t = color(x, y, BAYER[y % 4 * 4 + x % 4] / 16);
        if (!t) {
            d[o + 3] = 0;
            continue;
        }
        d[o] = t[0];
        d[o + 1] = t[1];
        d[o + 2] = t[2];
        d[o + 3] = 255;
    }
    m.putImageData(punto, 0, 0);
}

// Hoja de loto vista desde arriba, con su corte y sus nervios.
export function hojaLoto(r, giro) {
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
export function florLoto(r) {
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
export function rayo(m, x, y0, y1, sem, a) {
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

// Llueve al revés: las gotas suben del agua al cielo.
export function gotasArriba(m, w, h, t, n, c, a) {
    for (let i = 0; i < n; i++) {
        const k = (azar(i) + t * (.22 + azar(i + 5) * .4)) % 1;
        m.fillStyle = rgba(c, a * (1 - k) * .9);
        m.fillRect(Math.round(azar(i + 60) * w), Math.round(h * (1 - k)), 1, 2 + Math.round(azar(i + 8) * 3));
    }
}

export function pilar(m, x, y, alto, ancho, t, E, a) {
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

export const quieto = () => {
    try {
        return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
        return false;
    }
};

// Kun Peng visto desde arriba: una ballena con alas de pluma, hecha de un pedazo de cielo. hx, hy es la punta de la cabeza.
const calcos = new Map();

export function calcado(w, h, clave) {
    let c = calcos.get(clave);
    if (!c || c.width !== w || c.height !== h) calcos.set(clave, c = lienzo(w, h));
    const g = c.getContext("2d");
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, w, h);
    return [ c, g ];
}

export function ballena(m, W, H, hx, hy, L, t, { dir = 1, plano = 1, grueso = .12, sombra, borde, cielo, cae = .1 }) {
    const [ c, g ] = calcado(W, H, "ballena"), G = L * grueso;
    g.fillStyle = sombra;
    const x0 = dir > 0 ? hx - L : hx, x1 = x0 + L;
    for (let x = Math.max(0, Math.floor(x0)); x < Math.min(W, x1); x++) {
        const u = dir > 0 ? (hx - x) / L : (x - hx) / L;
        if (u < 0 || u > 1) continue;
        const y = hy + u * L * cae + Math.sin(u * 4 - t * 2) * u * G * .6 * plano;
        const b = G * (u < .3 ? Math.pow(1 - (1 - u / .3) ** 2.4, .55) : Math.max(.13, 1 - ((u - .3) / .6) ** 1.35 * .88));
        const tramo = (a, z) => z > a && g.fillRect(x, Math.round(y + a * plano), 1, Math.max(1, Math.round((z - a) * plano)));
        tramo(-b, b);
        for (const s of [ -1, 1 ]) {
            const par = (a, z) => s > 0 ? tramo(a, z) : tramo(-z, -a);
            const ala = G * (2.9 + .3 * Math.sin(t * 2.2));
            if (u > .22 && u < .68) {
                const fuera = b + (ala - b) * Math.pow((u - .22) / .46, .55), q = lim((u - .36) / .32);
                const dentro = q > 0 ? b + (ala - b) * Math.pow(q, .8) - G * .26 * Math.abs(Math.sin(q * 15)) : b * .5;
                par(Math.max(b * .5, dentro), fuera);
            }
            if (u > .86) {
                const q = (u - .86) / .14;
                par(q > .45 ? G * 1.5 * (q - .45) * 1.1 : 0, G * (.13 + 1.5 * Math.pow(q, .75)) - G * .12 * Math.abs(Math.sin(q * 11)));
            }
        }
    }
    if (borde) {
        const [ d, h ] = calcado(W, H, "orilla");
        h.drawImage(c, 0, 0);
        h.globalCompositeOperation = "source-in";
        h.fillStyle = borde;
        h.fillRect(0, 0, W, H);
        for (const [ a, b ] of [ [ -1, 0 ], [ 1, 0 ], [ 0, -1 ], [ 0, 1 ] ]) m.drawImage(d, a, b);
    }
    if (cielo) {
        g.globalCompositeOperation = "source-atop";
        g.drawImage(cielo, Math.round(hx - cielo.width * .84), Math.round(hy - cielo.height * .5 + L * cae * .35));
    }
    m.drawImage(c, 0, 0);
}
