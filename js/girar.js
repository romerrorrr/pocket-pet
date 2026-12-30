// Aviso de girar el teléfono: detrás del cartel se ve el cuarto puesto, con su ventana, su hora y quienes viven ahí.
// Qué se esconde en vertical lo decide css/girar.css; aquí solo se dibuja, y solo mientras el aviso se ve.
import { arte } from "./arte.js";

import * as Personaje from "./personaje.js";

import { focosDe } from "./nuestroCuarto.js";

import { luzDePersonaje, tenirPersonaje } from "./iluminacion.js";

const BAY = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];

// La noche es un poco más clara que en el cuarto: aquí no está el farol grande que alumbra a las mascotas.
const AMBIENTE = { noche: [ 116, 116, 162 ], atardecer: [ 190, 150, 144 ], amanecer: [ 206, 180, 184 ] };

// Fila donde se apoya cada figura sentada, dentro de su cuadro de 96.
const PIES = { baozi: 67, mantou: 72 };

const imagenes = new Map;

function img(rel) {
    if (!imagenes.has(rel)) {
        const i = new Image;
        i.src = arte(rel);
        imagenes.set(rel, i);
    }
    return imagenes.get(rel);
}

const listo = i => i.complete && i.naturalWidth > 0;

const lienzo = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c.getContext("2d", { willReadFrequently: true });
};

function pixeles(i) {
    const x = lienzo(i.naturalWidth, i.naturalHeight);
    x.drawImage(i, 0, 0);
    return x.getImageData(0, 0, i.naturalWidth, i.naturalHeight).data;
}

// El tapete se teje con los colores del zócalo y la pared de cada cuarto.
function tapete(x, cx, cy, rx, ry, zocalo, pared) {
    const tono = (i, q) => {
        const d = pixeles(i), t = [ 0, 0, 0 ];
        for (let k = 0; k < d.length; k += 4) for (let c = 0; c < 3; c++) t[c] += d[k + c];
        return `rgb(${t.map(v => Math.min(255, Math.round(v / (d.length / 4) * q))).join()})`;
    };
    const oscuro = tono(zocalo, .6), medio = tono(zocalo, 1), claro = tono(zocalo, 1.18), crema = tono(pared, 1.06);
    for (let y = -ry; y <= ry + 1; y++) for (let X = -rx; X <= rx; X++) {
        const r = Math.hypot(X / (rx + .5), y / (ry + .5));
        if (r > 1) {
            if (Math.hypot(X / (rx + .5), (y - 1) / (ry + .5)) <= 1) {
                x.fillStyle = "rgba(10,6,6,.35)";
                x.fillRect(cx + X, cy + y, 1, 1);
            }
            continue;
        }
        x.fillStyle = r > .94 ? oscuro : r > .87 ? crema : r > .7 ? medio : r > .64 ? crema : (X + y * 2) % 4 ? medio : claro;
        x.fillRect(cx + X, cy + y, 1, 1);
    }
}

function tejer(x, i, y0, y1, W) {
    for (let y = y0; y < y1; y += i.naturalHeight) for (let X = 0; X < W; X += i.naturalWidth) {
        const h = Math.min(i.naturalHeight, y1 - y);
        x.drawImage(i, 0, 0, i.naturalWidth, h, X, y, i.naturalWidth, h);
    }
}

// La misma luz por tramos de los cuartos: el ambiente de la hora y el velador de la ventana.
function mapaDeLuz(W, H, momento, focos) {
    const amb = AMBIENTE[momento], d = new Uint8ClampedArray(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const k = (y * W + x) * 4, t = BAY[y % 4 * 4 + x % 4] / 16 - .47;
        for (let c = 0; c < 3; c++) d[k + c] = amb[c];
        d[k + 3] = 255;
        for (const [fx, fy, r, col, f] of focos) {
            const cerca = 1 - Math.hypot(x - fx, (y - fy) * 1.12) / r;
            if (cerca <= 0) continue;
            const q = Math.max(0, Math.min(1, Math.floor(Math.pow(cerca, 1.2) * f * (momento === "noche" ? 1 : .55) * 8 + t * .9) / 5));
            for (let c = 0; c < 3; c++) d[k + c] += (Math.max(d[k + c], col[c]) - d[k + c]) * q;
        }
    }
    return d;
}

export function prepararAvisoGirar(quienes) {
    const aviso = document.getElementById("aviso-rotar");
    const canvas = aviso?.querySelector(".girar-cuarto");
    if (!canvas || typeof matchMedia !== "function") return;
    const vertical = matchMedia("(orientation: portrait)"), quieto = matchMedia("(prefers-reduced-motion: reduce)");
    const cartel = aviso.querySelector(".girar-cartel"), texto = aviso.querySelector(".texto-rotar"), telefono = aviso.querySelector(".girar-telefono");
    const m = canvas.getContext("2d");
    const figura = lienzo(96, 96), aux = lienzo(96, 96), sombra = lienzo(96, 96);
    let fondo = null, reloj = 0;

    const seVe = () => vertical.matches && !document.hidden && !document.body.classList.contains("permite-vertical");

    function medidas() {
        // Un solo tamaño de píxel, entero: 2 en un teléfono y más en una tableta.
        const s = Math.max(2, Math.floor(Math.min(innerWidth / 160, innerHeight / 280)));
        return { s, W: Math.ceil(innerWidth / s), H: Math.ceil(innerHeight / s) };
    }

    function hacerFondo({ W, H, s }, cuantos) {
        const { cuarto = "depto", momento = "dia" } = document.documentElement.dataset;
        // El cartel usa el mismo tamaño de píxel que el cuarto.
        cartel.style.zoom = s / 2;
        const caja = cartel.getBoundingClientRect(), pie = Math.ceil(caja.bottom / s);
        const clave = [ W, H, pie, cuarto, momento, cuantos ].join();
        if (fondo?.clave === clave) return fondo;
        const ventana = `cuarto2/${cuarto}_ventana`;
        const dia = img(`${ventana}.png`);
        let otra = momento === "dia" ? dia : img(`${ventana}_${momento}.png`);
        // Los cuartos más viejos no tienen amanecer propio: usan el atardecer, como en Our Room.
        if (momento === "amanecer" && otra.complete && !otra.naturalWidth) otra = img(`${ventana}_atardecer.png`);
        const partes = [ "pared", "zocalo", "piso" ].map(p => img(`cuarto2/${p}_${cuarto}.png`));
        if (![ ...partes, dia, otra ].every(listo)) return fondo;
        const x = lienzo(W, H);
        // La ventana entera cabe entre el cartel y el piso; en una pantalla baja el cartel la tapa un poco.
        const piso = Math.max(Math.round(H * .62), Math.min(Math.round(H * .74), pie + 8 + dia.naturalHeight));
        tejer(x, partes[0], 0, piso - 26, W);
        tejer(x, partes[1], piso - 26, piso, W);
        tejer(x, partes[2], piso, H, W);
        x.fillStyle = "#24170f";
        x.fillRect(0, 0, W, 6);
        x.fillStyle = "#4a2f22";
        x.fillRect(0, 3, W, 1);
        // El cartel cuelga del techo con dos cuerdas.
        for (const lado of [ caja.left + 8 * s, caja.right - 9 * s ]) {
            const X = Math.round(lado / s);
            x.fillStyle = "#24170f";
            x.fillRect(X, 6, 1, pie - 12);
            x.fillStyle = "#c98a55";
            for (let y = 6; y < pie - 8; y += 2) x.fillRect(X, y, 1, 1);
        }
        const vx = Math.round((W - dia.naturalWidth) / 2), vy = piso + 4 - dia.naturalHeight;
        x.fillStyle = "rgba(10,6,6,.35)";
        x.fillRect(vx + 3, piso + 3, dia.naturalWidth - 6, 2);
        x.drawImage(otra, vx, vy);
        const apoyo = Math.min(H - 20, piso + 52);
        tapete(x, W >> 1, apoyo, Math.min((W >> 1) - 6, cuantos > 1 ? 88 : 58), 15, partes[1], partes[0]);
        let luz = null;
        if (AMBIENTE[momento]) {
            const foco = focosDe({ id: `x:${cuarto}_ventana` });
            luz = mapaDeLuz(W, H, momento, (foco?.focos || []).map(([ fx, fy, ...r ]) => [ vx + fx, vy + fy, ...r ]));
            // El paisaje y el velador ya vienen pintados con su hora: no se oscurecen otra vez.
            const a = pixeles(dia), b = pixeles(otra), w = dia.naturalWidth, claro = luz.slice();
            for (let j = 0; j < dia.naturalHeight; j++) for (let i = 0; i < w; i++) {
                const o = (j * w + i) * 4, X = vx + i, Y = vy + j;
                if (b[o + 3] < 200 || X < 0 || X >= W || Y < 0 || Y >= H) continue;
                const lampara = foco?.emite.some(([ x0, y0, x1, y1 ]) => i >= x0 && i <= x1 && j >= y0 && j <= y1);
                if (lampara || Math.abs(a[o] - b[o]) + Math.abs(a[o + 1] - b[o + 1]) + Math.abs(a[o + 2] - b[o + 2]) > 6) claro.fill(255, (Y * W + X) * 4, (Y * W + X) * 4 + 3);
            }
            const capa = lienzo(W, H);
            capa.putImageData(new ImageData(claro, W, H), 0, 0);
            x.globalCompositeOperation = "multiply";
            x.drawImage(capa.canvas, 0, 0);
        }
        return fondo = { clave, canvas: x.canvas, luz, apoyo };
    }

    function dibujarFigura(quien, cx, pie, brinco, parpadea, feliz) {
        const ojo = parpadea ? "ojo_dormida.png" : feliz ? "ojo_especial_euforico.png" : "ojo_base_energia_alta.png";
        const boca = parpadea && !feliz ? "boca_base_neutral.png" : "boca_base_feliz.png";
        const capas = Personaje.capas(ojo, boca, "sentado", quien).map(c => img(c.src));
        if (!capas.slice(0, 2).every(listo)) return;
        figura.clearRect(0, 0, 96, 96);
        for (const c of capas) if (listo(c)) figura.drawImage(c, 0, 0, 96, 96);
        if (fondo.luz) tenirPersonaje(figura, aux, luzDePersonaje(fondo.luz, canvas.width, canvas.height, cx, pie - 30));
        // Sombra de apoyo: sale de la figura y va pegada al piso.
        sombra.globalCompositeOperation = "source-over";
        sombra.clearRect(0, 0, 96, 96);
        for (const [ dx, dy ] of [ [ -1, 1 ], [ 1, 1 ], [ 0, 2 ] ]) sombra.drawImage(figura.canvas, dx, dy);
        sombra.globalCompositeOperation = "source-in";
        sombra.fillStyle = "rgb(158,152,176)";
        sombra.fillRect(0, 0, 96, 96);
        const x = Math.round(cx) - 48, y = pie - PIES[quien], corte = PIES[quien] - 14;
        m.globalCompositeOperation = "multiply";
        m.drawImage(sombra.canvas, 0, corte, 96, 96 - corte, x, y + corte, 96, 96 - corte);
        m.globalCompositeOperation = "source-over";
        m.drawImage(figura.canvas, x, y - brinco);
    }

    function pintar() {
        const lista = quienes();
        const frase = lista.length > 1 ? "Baozi and Mantou live in landscape" : `${Personaje.nombre()} lives in landscape`;
        if (texto.textContent !== frase) texto.textContent = frase;
        const t = medidas();
        if (canvas.width !== t.W || canvas.height !== t.H) {
            canvas.width = t.W;
            canvas.height = t.H;
        }
        canvas.style.width = `${t.W * t.s}px`;
        canvas.style.height = `${t.H * t.s}px`;
        if (!hacerFondo(t, lista.length)) return;
        m.imageSmoothingEnabled = false;
        m.drawImage(fondo.canvas, 0, 0);
        const ahora = performance.now();
        // Cuando el teléfono del cartel queda acostado, dan un saltico de alegría.
        const paso = quieto.matches ? 0 : (telefono.getAnimations?.()[0]?.currentTime || 0) % 3600 / 3600;
        const feliz = paso > .345 && paso < .92;
        const pie = fondo.apoyo;
        const sitios = lista.length > 1 ? [ .27, .74 ] : [ .5 ];
        // Baozi es ancho y va siempre a la izquierda.
        [ ...lista ].sort().forEach((quien, i) => {
            const salto = feliz && (paso - .345) * 3600 - i * 140;
            const brinco = salto > 0 && salto < 960 ? Math.round(Math.abs(Math.sin(salto / 320 * Math.PI)) * 5) : 0;
            dibujarFigura(quien, t.W * sitios[i], pie, brinco, !quieto.matches && (ahora + i * 1700) % 4200 < 160, feliz);
        });
    }

    function bucle() {
        clearTimeout(reloj);
        if (!seVe()) return;
        try {
            pintar();
        } catch (e) {}
        reloj = setTimeout(bucle, 80);
    }

    function alGirar() {
        if (!seVe()) return;
        // Un campo escondido no debe dejar el teclado abierto encima del aviso.
        document.activeElement?.blur?.();
        bucle();
    }
    vertical.addEventListener?.("change", alGirar);
    document.addEventListener("visibilitychange", alGirar);
    new MutationObserver(alGirar).observe(document.body, { attributes: true, attributeFilter: [ "class" ] });
    alGirar();
}
