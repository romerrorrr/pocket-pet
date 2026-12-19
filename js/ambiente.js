const W = 240, H = 112;

const FONDOS = {
    snack: () => "juegos/fondo_snack.png",
    ritmo: () => "juegos/fondo_ritmo.png"
};

function buscar(datos, x0, y0, x1, y1, cumple) {
    const out = [], visto = new Set;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const o = (y * W + x) * 4, r = datos[o], g = datos[o + 1], b = datos[o + 2];
        if (!cumple(r, g, b) || visto.has(y * W + x)) continue;
        let w = 1, h = 1;
        while (w < 3 && x + w < x1 && cumple(...pix(datos, x + w, y))) w++;
        while (h < 3 && y + h < y1 && cumple(...pix(datos, x, y + h))) h++;
        for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) visto.add(yy * W + xx);
        out.push({
            x: x,
            y: y,
            w: w,
            h: h,
            col: [ r, g, b ],
            f: Math.random() * 6.28,
            v: .5 + Math.random() * 1.5
        });
    }
    return out;
}

const pix = (d, x, y) => {
    const o = (y * W + x) * 4;
    return [ d[o], d[o + 1], d[o + 2] ];
};

export function crearAmbiente(contenedor, tipo, arte) {
    if (!FONDOS[tipo] || !contenedor) return {
        destruir() {}
    };
    const cv = document.createElement("canvas");
    cv.className = "juego-ambiente";
    cv.width = W;
    cv.height = H;
    contenedor.prepend(cv);
    const g = cv.getContext("2d");
    let vivo = true, ventanas = [], estrellas = [], luces = [], listo = false;
    const img = new Image;
    img.onload = () => {
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        const cg = c.getContext("2d", {
            willReadFrequently: true
        });
        cg.drawImage(img, 0, 0);
        let d;
        try {
            d = cg.getImageData(0, 0, W, H).data;
        } catch (e) {
            return;
        }
        const calido = (r, gg, b) => r > 200 && gg > 150 && b < 150 && r - b > 70;
        if (tipo === "snack") {
            ventanas = buscar(d, 64, 50, 178, 96, calido);
            estrellas = buscar(d, 0, 0, W, 40, (r, gg, b) => r > 150 && gg > 150 && b > 170);
        } else {
            ventanas = buscar(d, 0, 62, W, 92, calido);
            estrellas = buscar(d, 0, 0, W, 50, (r, gg, b) => r > 150 && gg > 150 && b > 170 && Math.abs(r - gg) < 50);
            luces = buscar(d, 0, 4, W, 22, (r, gg, b) => r + gg + b > 520 || r > 220 && gg < 190 || gg > 200 && r < 190);
        }
        listo = true;
    };
    img.src = arte(FONDOS[tipo]());
    const vapor = [];
    let ultVapor = 0, fugaz = null;
    const t0 = performance.now();
    const px = (x, y, w, h, c, a = 1) => {
        g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`;
        g.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const halo = (x, y, r, c, a) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${a})`);
        gr.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    let ult = t0;
    function cuadro(ahora) {
        if (!vivo) return;
        if (!cv.isConnected) {
            vivo = false;
            return;
        }
        requestAnimationFrame(cuadro);
        const dt = Math.min(.05, (ahora - ult) / 1e3), t = (ahora - t0) / 1e3;
        ult = ahora;
        g.clearRect(0, 0, W, H);
        if (!listo) return;
        for (const s of estrellas) {
            const k = .5 + .5 * Math.sin(t * s.v * 2 + s.f);
            if (k < .35) px(s.x, s.y, s.w, s.h, [ 20, 16, 40 ], .7 * (1 - k / .35));
        }
        for (const v of ventanas) {
            const k = Math.sin(t * .13 * v.v + v.f * 7);
            if (k > .82) px(v.x, v.y, v.w, v.h, [ 30, 24, 50 ], .92); else if (k < -.9) px(v.x, v.y, v.w, v.h, [ 255, 240, 200 ], .5);
        }
        if (tipo === "snack") {
            g.globalCompositeOperation = "lighter";
            for (let i = 0; i < 8; i++) halo(17 + i * 30, 27, 9, [ 255, 150, 80 ], .18 + .1 * Math.sin(t * 2.1 + i * 1.7) + .05 * Math.sin(t * 9 + i));
            g.globalCompositeOperation = "source-over";
            if (t - ultVapor > .35) {
                ultVapor = t;
                for (const bx of [ 16 + Math.random() * 38, 190 + Math.random() * 36 ]) vapor.push({
                    x: bx,
                    y: 70,
                    vx: (Math.random() - .5) * 3,
                    vy: -7 - Math.random() * 4,
                    t: 0,
                    vida: 2.4,
                    r: 1.5 + Math.random()
                });
            }
        } else {
            for (const l of luces) {
                const k = .5 + .5 * Math.sin(t * 3 * l.v + l.f);
                if (k < .3) px(l.x, l.y, l.w, l.h, [ 30, 24, 50 ], .65); else if (k > .85) {
                    g.globalCompositeOperation = "lighter";
                    halo(l.x + .5, l.y + .5, 3, l.col, .35);
                    g.globalCompositeOperation = "source-over";
                }
            }
            const on = Math.floor(t * 1.4) % 2 === 0;
            g.globalCompositeOperation = "lighter";
            halo(120.5, 32.5, on ? 7 : 3, [ 255, 80, 80 ], on ? .7 : .25);
            g.globalCompositeOperation = "source-over";
            const k = t * .6 % 1;
            g.strokeStyle = `rgba(250,190,200,${.55 * (1 - k)})`;
            g.lineWidth = 1;
            for (const [a0, a1] of [ [ 1.1, 1.4 ], [ 1.6, 1.9 ] ]) {
                g.beginPath();
                g.arc(120.5, 32.5, 6 + k * 26, Math.PI * a0, Math.PI * a1);
                g.stroke();
            }
            const lat = Math.max(0, Math.sin(t * 2 * Math.PI * 1.6)) ** 6;
            for (const sx of [ 17.5, 222.5 ]) {
                g.strokeStyle = `rgba(120,110,150,${.6 * lat})`;
                g.beginPath();
                g.arc(sx, 82.5, 8 + lat * 1.5, 0, Math.PI * 2);
                g.stroke();
            }
            if (!fugaz && Math.random() < dt * .12) fugaz = {
                x: 40 + Math.random() * 160,
                y: 4 + Math.random() * 16,
                t: 0
            };
            if (fugaz) {
                fugaz.t += dt;
                const fx = fugaz.x + fugaz.t * 90, fy = fugaz.y + fugaz.t * 30;
                for (let i = 0; i < 8; i++) px(fx - i * 1.5, fy - i * .5, 1, 1, [ 255, 255, 240 ], (1 - i / 8) * (1 - fugaz.t / .6));
                if (fugaz.t > .6) fugaz = null;
            }
        }
        for (let i = vapor.length - 1; i >= 0; i--) {
            const p = vapor[i];
            p.t += dt;
            if (p.t > p.vida) {
                vapor.splice(i, 1);
                continue;
            }
            p.x += (p.vx + Math.sin(p.t * 3 + p.y) * 1.5) * dt;
            p.y += p.vy * dt;
            const kk = p.t / p.vida;
            g.fillStyle = `rgba(240,240,248,${Math.sin(kk * Math.PI) * .35})`;
            g.beginPath();
            g.arc(p.x, p.y, p.r * (1 + kk * 1.6), 0, Math.PI * 2);
            g.fill();
        }
    }
    requestAnimationFrame(cuadro);
    return {
        destruir() {
            vivo = false;
            cv.remove();
        }
    };
}