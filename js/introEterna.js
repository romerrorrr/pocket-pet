// Lo que pasa antes de que el pez eterno rompa el agua: cada uno despierta a su manera, abre el ojo y el mundo
// entero corre hacia él. Luego un instante de silencio, y sale.
import { BAYER, ESTRELLAS, TAU, TONOS_GALAXIA, anillo, azar, ballena, carpa, degradado, elipse, estrella, galaxia, guardados, lienzo, lim, mitades, nube, numeros, porPunto, rayo, rgba, suave } from "./trazosEternos.js";

// Los tiempos siguen la música: 120 por minuto, la explosión en el paso 24 y la revelación en el 36.
export const OJO = 2.6, TRAGA = 4.5, ROMPE = 6, REVELA = 9;

const PIEL = {
    jaguar_del_sol: [ "#080618", "#101126", "#191c34", "#29324a", "#79432a", "#fac953" ],
    kunpeng: [ "#04040f", "#0a0b26", "#121640", "#1e2868", "#3352b0", "#6fa4e8" ],
    yuma: [ "#020d0e", "#06211f", "#0d3a30", "#1a5c40", "#3c9450", "#b0e070" ],
    noche: [ "#04050e", "#0a0d24", "#131a42", "#223068", "#4868ac", "#a8ccff" ],
    dia: [ "#8c5430", "#c08048", "#e4ac68", "#f6d090", "#ffebbc", "#ffffff" ]
};

for (const k in PIEL) PIEL[k] = numeros(PIEL[k]);

// ---- Kun Peng: una barca sola en un lago lleno de estrellas, y algo que se las va tragando por debajo.
const BARCA = [ "....kkkkkkkkkkkk....", "..kkbbbbbbbbbbbbkk..", ".kbbbooooooooobbbbk.", "kybbbowwobbommobbbbk", ".kbbbooooooooobbbbk.", "..kkbbbbbbbbbbbbkk..", "....kkkkkkkkkkkk...." ];
const TINTES = { k: "#2a140c", b: "#9c5c30", o: "#e0b070", w: "#ffffff", m: "#f0c8a0", y: "#fff0a0" };

function barca(m, cx, cy) {
    BARCA.forEach((f, j) => [ ...f ].forEach((c, i) => {
        if (c === ".") return;
        m.fillStyle = TINTES[c];
        m.fillRect(Math.round(cx) - 10 + i, Math.round(cy) - 3 + j, 1, 1);
    }));
}

function farol(m, x, y, r, a) {
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const q = 1 - Math.hypot(i, j) / r;
        if (q * a < BAYER[(j + 64) % 4 * 4 + (i + 64) % 4] / 16 + .06) continue;
        m.fillStyle = q > .6 ? "#fff0a0" : q > .35 ? "#f8b850" : "#a8582c";
        m.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
    }
}

function lagoDeEstrellas(m, W, H, e, E) {
    const clave = `cielokun${W}`;
    if (!guardados.has(clave)) {
        // el pedazo de cielo que lleva en el lomo
        const c = lienzo(Math.round(W * 1.5), Math.round(H * .78)), g = c.getContext("2d");
        g.drawImage(degradado(c.width, c.height, [ "#05051a", "#0c0d2b", "#131745", "#1c2468", "#2c1a6c", "#1c2468", "#131745", "#0c0d2b", "#05051a" ]), 0, 0);
        galaxia(g, c.width * .6, c.height * .5, c.width * .42, 0, 1, c.height, .34);
        guardados.set(clave, c);
    }
    m.drawImage(degradado(W, H, [ "#03030f", "#070820", "#0c1034", "#070820", "#03030f" ]), 0, 0);
    // el reflejo de las estrellas: se apagan donde él pasa
    for (const z of ESTRELLAS) {
        const a = z.a + e * .1, x = W * .5 + Math.cos(a) * z.r * W * .72, y = H * .5 + Math.sin(a) * z.r * W * .5, t = Math.sin(e * 2.4 + z.f);
        if (t < -.7) continue;
        m.fillStyle = TONOS_GALAXIA[z.c];
        m.fillRect(Math.round(x), Math.round(y), z.g || t > .9 ? 2 : 1, 1);
    }
    const L = W * 1.3, hx = -W * .03 + W * 1.16 * Math.pow(e / OJO, 1.1), hy = H * .4, bx = W * .56, by = H * .5;
    ballena(m, W, H, hx, hy, L, e, { grueso: .085, sombra: "#05051a", borde: rgba(E.luz, 1), cielo: guardados.get(clave) });
    // cuando pasa la cabeza, la barca se mece y el agua se abre en anillos
    const pasa = lim((hx - bx + 30) / 90);
    for (let i = 0; i < 5; i++) {
        const q = (e * .7 + i / 5) % 1, R = 14 + q * (26 + 90 * pasa);
        m.fillStyle = rgba(i % 2 ? E.oro : E.luz, (1 - q) * (.35 + .55 * pasa));
        anillo(m, bx, by, R, R * .8);
    }
    const mx = bx + Math.sin(e * 3.4) * (1 + 5 * pasa), my = by + Math.cos(e * 2.7) * (1 + 3 * pasa);
    farol(m, mx - 10, my, 17, .8 + .12 * Math.sin(e * 17));
    barca(m, mx, my);
}

// ---- Yuma: desde muy alto, un río que da vueltas por la selva. Hasta que da una que no debía.
function selva(W, H, hz, claro) {
    const clave = `selva${W}x${H}${claro}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(W, H), g = c.getContext("2d");
    g.drawImage(degradado(W, hz + 2, claro ? [ "#30508c", "#4c80b8", "#a8dcec", "#d8f8f4" ] : [ "#040a18", "#07142a", "#0b2340", "#1c4058" ]), 0, 0);
    for (let x = 0; x < W; x++) {
        const a = 15 + 9 * Math.sin(x * .023 + 1) + 5 * Math.sin(x * .061) + 3 * Math.sin(x * .17), b = 7 + 4 * Math.sin(x * .034 + 4) + 2 * Math.sin(x * .13);
        g.fillStyle = claro ? "#4878a0" : "#0c2036";
        g.fillRect(x, hz - Math.round(a), 1, Math.round(a) + 2);
        g.fillStyle = claro ? "#2c5c7c" : "#081a28";
        g.fillRect(x, hz - Math.round(b), 1, Math.round(b) + 2);
    }
    const T = claro ? [ "#123c48", "#1f6860", "#3c9c78", "#8cdc9c" ] : [ "#031014", "#062024", "#0a3430", "#125040" ];
    g.fillStyle = T[0];
    g.fillRect(0, hz, W, H - hz);
    for (let y = hz + 1, n = 0; y < H + 14; n++) {
        const p = (y - hz) / (H - hz), r = 1.6 + p * 10;
        for (let x = -r + n % 2 * r; x < W + r; x += r * 1.55) {
            const s = n * 97 + Math.round(x), z = r * (.8 + .45 * azar(s)), X = x + (azar(s + 1) - .5) * r, Y = y + (azar(s + 2) - .5) * r * .5;
            g.fillStyle = T[0];
            elipse(g, X + z * .15, Y + z * .25, z, z * .72);
            g.fillStyle = T[1];
            elipse(g, X, Y, z * .9, z * .62);
            g.fillStyle = T[2];
            elipse(g, X - z * .22, Y - z * .2, z * .55, z * .36);
            if (z > 4 || azar(s + 3) > .6) {
                g.fillStyle = T[3];
                elipse(g, X - z * .34, Y - z * .32, z * .2, z * .12);
            }
        }
        y += 1 + p * 5.5;
    }
    guardados.set(clave, c);
    return c;
}

const LOMO = [ "#021012", "#073034", "#0f5450", "#1f8468", "#58c088", "#d0f8b0" ], RIO = [ "#123a58", "#1c5870", "#2f7c84", "#a0e8e0" ];

function rioDormido(m, W, H, e, E, d) {
    const hz = Math.round(H * .25), claro = d > .45, despierta = suave((e - .95) / .9), corre = e > .95 ? (e - .95) ** 2 * 1.5 : 0;
    m.drawImage(selva(W, H, hz, claro), 0, 0);
    for (let i = 0; i < 6; i++) nube(m, (azar(i + 3) * (W + 160) + e * (8 + i % 3 * 5)) % (W + 160) - 80, H * (.03 + .1 * azar(i + 20)), 20 + 22 * azar(i + 8), claro ? [ "#3c5c98", "#6c9ccc", "#c0e8f4" ] : [ "#06101f", "#0a1b33", "#102a48" ], i * 9);
    const centro = p => W / 2 + W * (.27 + .07 * despierta) * Math.pow(p, .6) * Math.sin(2.9 / (p + .24) + .5 - corre), ancho = p => 1 + 27 * Math.pow(p, 1.25) * (1 + .5 * despierta);
    for (let y = hz; y < H; y++) {
        const p = (y - hz + .5) / (H - hz), cx = centro(p), w = ancho(p), z = 3.2 / (p + .1) - corre * 2.2;
        for (let x = Math.ceil(-w - 2 - p * 5); x <= w + 2 + p * 5; x++) {
            const v = x / w, X = Math.round(cx + x), b = BAYER[y % 4 * 4 + (X % 4 + 4) % 4] / 16;
            if (X < 0 || X >= W) continue;
            const vivo = despierta > b;
            if (Math.abs(v) > 1) {
                // orilla de arena, o la sombra del lomo cuando se levanta
                if (vivo ? x > 0 : Math.abs(x) < w + 1 + p * 2) {
                    m.fillStyle = vivo ? "#010a0c" : claro ? "#fff0c0" : "#7c8c70";
                    m.fillRect(X, y, 1, 1);
                }
                continue;
            }
            if (vivo) {
                const fila = z * 9, par = Math.floor(fila) % 2, celda = ((v * 3.5 + par * .5) % 1 + 1) % 1 - .5, f = ((fila % 1) + 1) % 1, escama = f < .22 + .9 * celda * celda;
                let q = .9 - Math.abs(v + .22) * .78 + (b - .5) * .22 - (escama && p > .1 ? .24 : 0) + d * .25;
                if (Math.abs(v) < .12) q = par ? 1 : .55;
                m.fillStyle = LOMO[Math.max(0, Math.min(5, Math.floor(q * 6)))];
            } else {
                const brillo = Math.sin(y * 1.7 + Math.sin(x * .3 + y) * 2 + e * 4) > .86 && Math.abs(v) < .8;
                m.fillStyle = brillo ? RIO[3] : RIO[Math.max(0, Math.min(2, Math.floor((1 - Math.abs(v)) * 2.2 + b * .9 + d)))];
            }
            m.fillRect(X, y, 1, 1);
        }
    }
    // los pueblos de la orilla: se van prendiendo las luces, y suben y bajan con él
    for (let i = 0; i < 13; i++) {
        const p = .05 + .9 * Math.pow((i + .5) / 13, 1.5), s = i % 2 ? 1 : -1, y = Math.round(hz + p * (H - hz) - Math.sin(e * 5 - i) * 2 * despierta), x = Math.round(centro(p) + s * (ancho(p) + 2 + p * 9)), t = Math.max(2, Math.round(2 + p * 7));
        m.fillStyle = claro ? "#f4e4c0" : "#54605c";
        m.fillRect(x - t, y - t, t * 2, t);
        m.fillStyle = claro ? "#c85c40" : "#5c2c28";
        for (let j = 0; j < Math.ceil(t * .8); j++) m.fillRect(x - t - 1 + j, y - t - j, t * 2 + 2 - j * 2, 1);
        if (e > .5 + azar(i) * 1.1) {
            m.fillStyle = "#ffd860";
            m.fillRect(x - Math.ceil(t * .5), y - Math.ceil(t * .6), Math.max(1, t >> 1), Math.max(1, t >> 1));
            if (t > 4) m.fillRect(x + 1, y - Math.ceil(t * .6), t >> 1, t >> 1);
        }
    }
}

// ---- El ojo. Cada punto de la pantalla decide si es piel, párpado, blanco, iris o pupila.
function puntoDeOjo(x, y, b, o) {
    const dx = x - o.cx, dy = y - o.cy - dx * (o.ladea || 0), R = o.R, ax = Math.abs(dx) / (1.5 * R);
    const parpado = ax < 1 ? R * o.abre * Math.pow(1 - Math.pow(ax, 1.55), .95) : 0, arriba = parpado * .8, abajo = parpado * .92;
    if (parpado > 1 && dy > -arriba && dy < abajo) {
        const r = Math.sqrt(dx * dx + dy * dy) / (R * .84), techo = lim(1 - (dy + arriba) / (R * .2));
        if (r > 1) return o.blanco[Math.max(0, Math.min(3, Math.floor((1.02 - ax * .9 - techo * .7) * 3.4 + b)))];
        const pup = R * o.pupila * Math.sqrt(Math.max(0, 1 - (dy / (R * .8)) ** 2)), lado = o.doble && o.doble(dx, dy);
        if ((dx + R * .3) ** 2 + (dy + R * .3) ** 2 < R * R * .0144 || (dx - R * .27) ** 2 + (dy - R * .36) ** 2 < R * R * .0025) return BLANCO;
        if (Math.abs(dx) < pup) return o.doble ? lado ? BLANCO : NEGRO : o.fondo || NEGRO;
        if (r > .93) return NEGRO;
        const a = Math.atan2(dy, dx), raya = Math.sin(a * 34 + Math.sin(r * 9) * 2) * .1 + Math.sin(a * 11 + r * 5) * .05;
        return (o.doble && lado ? o.iris2 : o.iris)[Math.floor(lim(1.04 - r + raya - techo * .45 + (b - .5) * .2, 0, .999) * 6)];
    }
    // la piel: pliegues que siguen el párpado y se pierden en lo oscuro
    const d = (Math.abs(dy) - (dy < 0 ? arriba : abajo) + Math.max(0, ax - 1) * R * .9) / R;
    if (d < .055 && ax < 1.04) return o.filo;
    const pliegue = d < .2 ? .34 * (1 - d * 2.6) : Math.max(0, .3 - Math.abs(((d * 2.6 + .1) % 1) - .5) * .9) * (1.2 - d * .7);
    let q = .5 - d * .34 - Math.abs(dx) / (W0 * 1.1) * .3 + pliegue - (d < .1 ? .25 : 0);
    if (o.piel.escamas) {
        const e = R * .17, f = Math.floor(y / e), px = ((x / (e * 1.5) + f % 2 * .5) % 1 + 1) % 1 - .5, py = ((y / e) % 1 + 1) % 1, borde = Math.abs(py - .95 + px * px * 2.6);
        q += borde < .13 ? -.2 : .1 * (1 - py);
    } else {
        // en Kun Peng la piel es cielo
        const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, k = s - Math.floor(s);
        if (k > .9945 && d > .1) return o.estrellas[Math.floor(k * 1e5) % 3];
    }
    return o.piel.tonos[Math.max(0, Math.min(5, Math.floor(q * 6 + b * .9 - .2)))];
}

const BLANCO = [ 255, 255, 255 ], NEGRO = [ 4, 4, 12 ], ESCLERA = numeros([ "#5c5068", "#a89ca8", "#e4dcd4", "#fffaf0" ]), ESCLERA_NOCHE = numeros([ "#070820", "#152058", "#3352b0", "#7cb4f0" ]), ESCLERA_SELVA = numeros([ "#0a1c14", "#24502c", "#6c9038", "#d0cc68" ]), ESTRELLITAS = numeros([ "#ffffff", "#97d6f6", "#e9b8fb" ]);
let W0 = 1;

function ojo(m, W, H, k, id, E, d) {
    W0 = W;
    const cx = W / 2, cy = H / 2, zoom = k > .84 ? 1 + ((k - .84) / .16) ** 2 * 7 : 1;
    const abre = (a, b) => suave((k - a) / (b - a)), guino = k > .5 && k < .56 ? .12 : 1;
    if (id === "yinyang") {
        // dos ojos frente a frente que terminan siendo uno
        const junta = suave((k - .42) / .16), uno = k > .58, g = (k - .58) * (5 + 26 * lim(k - .58));
        const base = { ladea: 0, blanco: ESCLERA, estrellas: ESTRELLITAS };
        const P = { noche: { tonos: PIEL.noche, escamas: true }, dia: { tonos: PIEL.dia, escamas: true } };
        const iris = numeros(E.iris), iris2 = numeros(E.iris2);
        if (!uno) {
            const A = { ...base, cx: cx - W * .24 * (1 - junta), cy, R: H * (.22 + .1 * junta), abre: suave((k - .02) / .16), pupila: .16, iris: iris2, piel: P.noche, filo: [ 168, 204, 255 ], fondo: BLANCO, ladea: .12 };
            const B = { ...A, cx: cx + W * .24 * (1 - junta), abre: suave((k - .14) / .16), iris, piel: P.dia, filo: [ 92, 44, 20 ], fondo: NEGRO, ladea: -.12 };
            porPunto(m, W, H, (x, y, b) => puntoDeOjo(x, y, b, x - cx < (y - cy) * -.3 ? A : B));
            return;
        }
        const A = { ...base, cx, cy, R: H * .34 * zoom, abre: 1, pupila: .17 + .2 * lim((k - .84) / .1), iris, iris2, doble: mitades(H * .34 * zoom * .84, -g * 2.2), piel: P.noche, filo: [ 255, 226, 140 ] }, B = { ...A, piel: P.dia }, lado = mitades(W * .62 * zoom, g + Math.PI / 2);
        porPunto(m, W, H, (x, y, b) => puntoDeOjo(x, y, b, lado(x - cx, y - cy) ? A : B));
        return;
    }
    const kun = id === "kunpeng", mira = Math.sin(k * 7) * 4;
    const o = { cx: cx + mira, cy: cy + H * .02, R: H * (.33 + .05 * k) * zoom, abre: Math.max(.001, abre(.05, .34) * guino), pupila: .3 - .17 * suave((k - .3) / .2) + .9 * lim((k - .84) / .16) ** 2, iris: numeros(E.iris), blanco: ESCLERA, estrellas: ESTRELLITAS, ladea: .07, filo: kun ? [ 240, 181, 58 ] : d > .4 ? [ 255, 255, 255 ] : [ 176, 224, 112 ], piel: { tonos: PIEL[id], escamas: !kun && id !== "jaguar_del_sol" } };
    o.blanco = kun ? ESCLERA_NOCHE : ESCLERA_SELVA;
    porPunto(m, W, H, (x, y, b) => puntoDeOjo(x, y, b + d * 1.5, o));
    if (kun && o.abre > .8 && zoom === 1) {
        // en la pupila todavía se ve la barca, chiquita
        const x = Math.round(o.cx), y = Math.round(o.cy + H * .1);
        m.fillStyle = "#ffdd74";
        m.fillRect(x - 3, y, 7, 1);
        m.fillRect(x - 2, y + 1, 5, 1);
        m.fillStyle = "#ffffff";
        m.fillRect(x, y - 3, 1, 3);
    }
}

// ---- Todo corre hacia un punto, el agua se levanta, y de pronto nada suena.
function recoge(m, W, H, e, E, hor, id, calma) {
    const u = lim((e - TRAGA) / (ROMPE - TRAGA)), cx = W / 2, cy = id === "yinyang" ? Math.round(H * .3) : hor - Math.round(H * .3 * u * u);
    if (u > .84) {
        const k = (u - .84) / .16;
        m.fillStyle = "#000000";
        m.fillRect(0, 0, W, H);
        estrella(m, cx, cy, Math.round(5 * (1 - k) + 1), rgba(E.luz, 1));
        m.fillStyle = rgba(E.oro, 1);
        for (let x = -Math.round(W * .5 * (1 - k)); x < W * .5 * (1 - k); x += 2) m.fillRect(Math.round(cx + x), cy, 1, 1);
        return;
    }
    for (let i = 0; i < 190; i++) {
        const a = azar(i) * TAU, q = (azar(i + 40) + u * (.8 + azar(i + 9) * 1.6)) % 1, r = Math.pow(1 - q, 1.5) * W * .66, L = (2 + 24 * (1 - q)) * (.35 + u);
        m.fillStyle = i % 3 ? "#ffffff" : rgba(i % 2 ? E.luz : E.oro, 1);
        for (let j = 0; j < L; j++) m.fillRect(Math.round(cx + Math.cos(a) * (r + j)), Math.round(cy + Math.sin(a) * (r + j) * .8), 1, 1);
    }
    for (let i = 0; i < 6; i++) {
        const q = (u * 2.4 + i / 6) % 1, R = (1 - q) * W * .72;
        m.fillStyle = rgba(i % 2 ? E.oro : E.luz, .35 + .6 * q);
        for (let z = 0; z < 2; z++) anillo(m, cx, hor + 12, R + z, (R + z) * .17);
    }
    if (id !== "yinyang") {
        // el agua se arquea sobre lo que viene subiendo
        const w = W * (.16 + .26 * u), alto = H * (.03 + .33 * u * u), T = numeros(E.agua);
        for (let x = -Math.round(w); x <= w; x++) {
            const v = x / w, h = Math.round(alto * Math.pow(.5 + .5 * Math.cos(v * Math.PI), .8) + Math.sin(x * .5 + e * 30) * 1.2 * u), X = Math.round(cx + x);
            for (let y = -h; y < 12; y++) {
                const q = 1 - (y + h) / (alto + 12), t = Math.floor(q * 2.2 + (1 - Math.abs(v)) * 1.2 + BAYER[(y + 400) % 4 * 4 + (X + 400) % 4] / 16), veta = Math.sin((1 - q) * 16 + v * v * 5 - e * 16 + Math.sin(x * .35) * .7) > .86 - .3 * (1 - q);
                m.fillStyle = y < -h + 2 ? "#ffffff" : veta ? rgba(E.luz, .9) : rgba(T[Math.max(0, 3 - t)], 1);
                m.fillRect(X, hor + y, 1, 1);
            }
        }
    }
    const R = 2 + u * u * H * .1 * (calma ? 1 : 1 + .15 * Math.sin(e * 40));
    for (let i = 0; i < 14; i++) {
        const a = i / 14 * TAU + e * 1.6, L = R * (3 + 5 * azar(i)) * (.4 + u);
        m.fillStyle = rgba(i % 2 ? E.oro : E.luz, .8);
        for (let j = R; j < L; j++) m.fillRect(Math.round(cx + Math.cos(a) * j), Math.round(cy + Math.sin(a) * j), 1, 1);
    }
    if (id === "yinyang" && u < .55) return;
    for (const [ z, c ] of [ [ 1.7, rgba(E.luz2, .5) ], [ 1.3, rgba(E.luz, 1) ], [ 1, "#ffffff" ] ]) {
        m.fillStyle = c;
        elipse(m, cx, cy, R * z, R * z);
    }
    if (id === "yinyang") {
        m.fillStyle = "#070918";
        elipse(m, cx, cy, R * .86, R * .86);
    }
}

// Pinta un instante de la intro. `fondo` dibuja el cielo y el lago de ese pez y devuelve dónde queda el horizonte.
export function pintarIntro(m, W, H, e, id, E, { fondo, destello, calma }) {
    if (e < OJO) {
        if (id === "jaguar_del_sol") {
            const h = fondo(e), k = suave(e / OJO), cx = W / 2, cy = h + 12;
            for (let j = 0; j < 4; j++) {
                const a = (k * 2 + j / 4) % 1;
                m.fillStyle = rgba(E.oro, 1 - a);
                anillo(m, cx, cy, a * W * .46, a * H * .1);
            }
            // Los dos ojos se abren bajo el reflejo del sol.
            for (const d of [-1, 1]) {
                m.save();
                m.translate(cx + d * W * (.055 + k * .08), cy);
                m.rotate(-d * .28);
                const r = (calma ? 18 : 10 + k * 31), a = .1 + suave((k - .2) * 2) * r * .36;
                m.fillStyle = E.sombra;
                elipse(m, 0, 0, r + 6, a + 5);
                m.fillStyle = "#5dffbd";
                elipse(m, 0, 0, r, a);
                m.fillStyle = E.sombra;
                elipse(m, 0, 0, r * .21, a);
                m.restore();
            }
        } else if (id === "kunpeng") lagoDeEstrellas(m, W, H, e, E); else if (id === "yuma") {
            const d = calma ? 0 : destello(e);
            rioDormido(m, W, H, e, E, d);
            if (d) rayo(m, W * (.2 + .6 * azar(Math.floor(e * 2))), 0, H * .24, Math.floor(e * 9), d);
        } else {
            const hor = fondo(e), x = W * (-.5 + 1.9 * (e / OJO));
            // dos sombras que se cruzan: una oscura y una clara
            for (const [ dir, dy, c ] of [ [ 1, .34, "#070918" ], [ -1, .7, "#fff2d0" ] ]) {
                m.fillStyle = c;
                carpa(m, dir > 0 ? x : W - x, hor + dy * (H - hor), W * .36, (H - hor) * .13, dir, e);
            }
        }
        const n = 1 - suave(e / .7);
        if (n > 0) {
            m.fillStyle = `rgba(0,0,0,${n})`;
            m.fillRect(0, 0, W, H);
        }
    } else if (e < TRAGA) ojo(m, W, H, (e - OJO) / (TRAGA - OJO), id, E, calma || id !== "yuma" ? 0 : destello(e)); else recoge(m, W, H, e, E, fondo(e), id, calma);
}
