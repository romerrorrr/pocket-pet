// El prólogo de Los Amantes Mariposa: atardecer en Matcha Lake, un rayo abre la tumba y salen dos mariposas.
// Dibuja en píxeles del mismo tamaño que el lago. Devuelve la función que pinta el segundo `t` (de 0 a 5).
import { BAYER, azar, degradado, lim, rgba, suave } from "./trazosEternos.js";

const AZUL = [ "#0c2448", "#1c5c9c", "#44a8dc", "#c4f0ff" ], ROSA = [ "#4c1434", "#b43c70", "#f484a4", "#ffe0dc" ];

// Media mariposa, del cuerpo hacia afuera.
const ALA = [
    "........000", "......00110", "....0011110", "...01122310", "..011223310", ".0112233210", "0112332210.", "012332210..", "01232210...",
    "0112210....", ".012210....", ".0123210...", ".0122310...", "..012210...", "...01100...", "....010....", "....00....."
];

// `abre` va de 0 (alas juntas) a 1 (abiertas).
function mariposa(m, x, y, abre, tonos) {
    x = Math.round(x);
    y = Math.round(y) - 8;
    const ancho = Math.round(3 + 8 * abre);
    for (let i = 0; i < ancho; i++) {
        const c = Math.floor(i * 11 / ancho);
        for (let j = 0; j < ALA.length; j++) {
            if (ALA[j][c] === ".") continue;
            m.fillStyle = tonos[ALA[j][c]];
            m.fillRect(x + 1 + i, y + j, 1, 1);
            m.fillRect(x - 1 - i, y + j, 1, 1);
        }
    }
    m.fillStyle = tonos[0];
    m.fillRect(x, y + 4, 1, 10);
    for (const s of [ -1, 1 ]) {
        m.fillRect(x + s, y + 1, 1, 3);
        m.fillRect(x + s * 2, y, 1, 1);
    }
}

export function prologoMariposas(cv, fondo) {
    const m = cv.getContext("2d");
    cv.style.imageRendering = "pixelated";
    const lago = new Image;
    lago.src = fondo;
    const ABRE = 2.1;
    const cipres = (x, base, h, cerca) => {
        for (let y = 0; y < h; y++) {
            const u = y / h, w = Math.round((1.5 + 9 * Math.sin(Math.min(1, u * 1.15) * 2.5)) * (h / 74) * (.82 + .18 * ((y >> 1) % 3)));
            m.fillStyle = cerca;
            m.fillRect(x - w, base - h + y, w * 2, 1);
            m.fillStyle = "#3c3450";
            if (y % 5 < 2 && w > 3) m.fillRect(x - w + 1, base - h + y, Math.round(w * .6), 1);
            m.fillStyle = "#b45c50";
            if (y % 7 === 0 && w > 4) m.fillRect(x + w - 3, base - h + y, 2, 1);
        }
    };
    return t => {
        // tantos píxeles de alto como el lago del juego
        const H = 190, W = Math.round(H * cv.clientWidth / Math.max(1, cv.clientHeight)) || 400;
        if (cv.width !== W || cv.height !== H) {
            cv.width = W;
            cv.height = H;
        }
        const cx = Math.round(W / 2), suelo = 150, rayo = t > ABRE - .5 && t < ABRE + .1 && Math.floor(t * 14) % 2, luz = suave((t - ABRE) / .9);
        m.drawImage(degradado(W, H, [ "#341c4c", "#6c2c5c", "#b4485c", "#ec8458", "#fcc46c" ]), 0, 0);
        if (lago.complete && lago.naturalWidth) {
            const L = lago.naturalWidth, x0 = Math.round((W - L) / 2);
            for (const i of [ -1, 1, 0 ]) {
                m.save();
                m.translate(x0 + i * L + (i ? L : 0), 0);
                m.scale(i ? -1 : 1, 1);
                m.drawImage(lago, 0, 0);
                m.restore();
            }
        }
        // se nubla y llueve hasta que se abre la piedra
        const gris = .5 * (1 - luz);
        m.fillStyle = rgba([ 28, 20, 52 ], gris);
        m.fillRect(0, 0, W, H);
        // la loma
        for (let x = 0; x < W; x++) {
            const y = Math.round(suelo + 9 - 15 * Math.exp(-(((x - cx) / 86) ** 2)) + Math.sin(x * .07) * 1.5);
            m.fillStyle = "#1c1430";
            m.fillRect(x, y, 1, H - y);
            m.fillStyle = luz > .3 ? "#e8a05c" : "#54406c";
            m.fillRect(x, y, 1, 1);
            if (azar(x) > .6) {
                m.fillStyle = "#2c2044";
                m.fillRect(x, y - 1 - Math.floor(azar(x + 9) * 3), 1, 3);
            }
        }
        cipres(cx - 62, 149, 92, "#241c3c");
        cipres(cx + 62, 149, 92, "#241c3c");
        cipres(cx - 88, 153, 66, "#1c1430");
        cipres(cx + 90, 153, 70, "#1c1430");
        // la tumba: dos mitades de piedra que se separan
        const sep = Math.round(13 * suave((t - ABRE) / .7));
        if (sep) {
            for (let y = 0; y < 150; y++) {
                const w = Math.round((3 + (150 - y) * .16) * luz * sep / 13 * (1 - .5 * suave((t - 3.6) / 1.2)));
                m.fillStyle = y % 2 ? "#fff0b4" : "#ffe08c";
                if (w > 0) for (let x = -w; x <= w; x++) if (1.1 - Math.abs(x) / w > BAYER[y % 4 * 4 + (x + 400) % 4] / 16) m.fillRect(cx + x, y, 1, 1);
            }
            m.fillStyle = "#fffbe0";
            m.fillRect(cx - sep, 102, sep * 2, 46);
        }
        for (const s of [ -1, 1 ]) {
            const x0 = cx + s * sep;
            for (let i = 0; i < 24; i++) {
                const alto = Math.round(46 * Math.sqrt(1 - (i / 25) ** 2.6)), x = s > 0 ? x0 + i : x0 - i - 1;
                m.fillStyle = "#18122c";
                m.fillRect(x, 147 - alto, 1, alto + 2);
                m.fillStyle = i > 20 ? "#544c74" : i % 7 === 3 ? "#8078a0" : "#9890b4";
                m.fillRect(x, 149 - alto, 1, alto - 3);
                m.fillStyle = "#c8c0d8";
                m.fillRect(x, 149 - alto, 1, 2);
                m.fillStyle = "#3c3458";
                if (i > 2 && i < 15) for (let y = 116; y < 142; y += 5) if ((i + y) % 4) m.fillRect(x, y, 1, 2);
            }
            m.fillStyle = "#6c6490";
            m.fillRect(s > 0 ? x0 : x0 - 28, 146, 28, 5);
            m.fillStyle = "#b0a8c8";
            m.fillRect(s > 0 ? x0 : x0 - 28, 146, 28, 1);
        }
        // lluvia
        for (let i = 0; i < 90 * (1 - luz); i++) {
            const y = (azar(i) + t * (1.6 + azar(i + 3))) % 1 * H, x = (azar(i + 40) * 1.2 - .1) * W - y * .2;
            m.fillStyle = i % 3 ? "#9ca4d4" : "#dce4ff";
            m.fillRect(Math.round(x), Math.round(y), 1, 4);
        }
        if (rayo) {
            let x = cx + 26;
            for (let y = 0; y < 102; y += 6) {
                const nx = cx + Math.round(26 * (1 - y / 102) + (azar(y + Math.floor(t * 14)) - .5) * 20 * (1 - y / 110));
                for (let j = 0; j < 6; j++) {
                    m.fillStyle = "#ffffff";
                    m.fillRect(Math.round(x + (nx - x) * j / 6) - 1, y + j, 3, 1);
                    m.fillStyle = "#ffe89c";
                    m.fillRect(Math.round(x + (nx - x) * j / 6) + 2, y + j, 1, 1);
                }
                x = nx;
            }
            m.fillStyle = rgba([ 255, 244, 214 ], .28);
            m.fillRect(0, 0, W, H);
        }
        // las dos suben dándose vueltas, cada una con su estela de polvo
        const u = (t - ABRE - .25) / 2.5;
        if (u > 0) for (const [ i, tonos ] of [ AZUL, ROSA ].entries()) {
            const en = q => {
                const g = q * 8.2 + i * Math.PI, r = 44 * Math.sin(lim(q) * Math.PI) ** .8;
                return [ cx + Math.cos(g) * r, 134 - 98 * suave(q) + Math.sin(g) * r * .28 ];
            };
            for (let j = 1; j < 34; j++) {
                const q = u - j * .012;
                if (q < 0 || (j * 7 + Math.floor(t * 20)) % 5 === 0) continue;
                const [ x, y ] = en(q);
                m.fillStyle = tonos[j < 14 ? 3 : 2];
                m.fillRect(Math.round(x + (azar(j) - .5) * j * .3), Math.round(y + j * .3), j % 4 ? 1 : 2, 1);
            }
            const [ x, y ] = en(Math.min(1, u));
            mariposa(m, x, y, Math.abs(Math.sin(t * 9 + i * 1.3)), tonos);
        }
        // franjas de cine, y un fundido a blanco que entrega la escena al lago
        m.fillStyle = "#000000";
        m.fillRect(0, 0, W, 12);
        m.fillRect(0, H - 12, W, 12);
        const entra = 1 - suave(t / .6), sale = suave((t - 4.5) / .45);
        if (entra > 0) {
            m.fillStyle = rgba([ 0, 0, 0 ], entra);
            m.fillRect(0, 0, W, H);
        }
        if (sale > 0) {
            m.fillStyle = rgba([ 255, 244, 224 ], sale);
            m.fillRect(0, 0, W, H);
        }
    };
}
