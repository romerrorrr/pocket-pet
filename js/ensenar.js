import { crearPaso } from "./cocina.js";

import { GUIONES } from "./guiones.js";

const lerp = (a, b, k) => a + (b - a) * k;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const PRONTO = new Set([ "aceite", "solos", "hervor", "tostar", "frijoles", "licuar", "aceite_tibio" ]);

export function demostrar(area, paso, ctx = {}) {
    area.innerHTML = "";
    const tabla = document.createElement("div");
    tabla.className = "ens-tabla";
    area.appendChild(tabla);
    const mano = document.createElement("i");
    mano.className = "ens-mano";
    area.appendChild(mano);
    let vivo = true, raf = 0, ahora = performance.now(), apretado = false, pos = [ 236, 190 ];
    let boton = null, tBoton = 0, rutina = null, fin = false;
    const g = () => tabla.__g;
    const bot = (GUIONES[paso.t] || (() => null))(paso);
    const h = crearPaso(tabla, paso, {
        receta: ctx.receta,
        plato: ctx.plato,
        dif: ctx.dif === undefined ? 0 : ctx.dif,
        ayuda: ctx.ayuda || (() => {}),
        boton: (txt, fn) => {
            boton = txt ? {
                txt: txt,
                fn: fn
            } : null;
            tBoton = performance.now();
            if (ctx.boton) ctx.boton(txt);
        }
    }, e => {
        fin = true;
        if (vivo && ctx.alAcabar) ctx.alAcabar(e);
    });
    const caja = () => {
        const svg = tabla.querySelector(".cocina-svg"), a = area.getBoundingClientRect();
        const r = (svg || area).getBoundingClientRect(), k = Math.min(r.width / 300, r.height / 200);
        return {
            svg: svg,
            a: a,
            k: k,
            x: r.left + (r.width - 300 * k) / 2,
            y: r.top + (r.height - 200 * k) / 2,
            z: area.offsetWidth ? a.width / area.offsetWidth : 1
        };
    };
    const pintar = c => {
        mano.style.transform = `translate(${((c.x - c.a.left + pos[0] * c.k) / c.z).toFixed(1)}px, ${((c.y - c.a.top + pos[1] * c.k) / c.z).toFixed(1)}px)`;
    };
    const mandar = (tipo, c = caja()) => {
        if (!c.svg) return;
        c.svg.dispatchEvent(new PointerEvent(tipo, {
            bubbles: false,
            cancelable: true,
            pointerId: 77,
            pointerType: "touch",
            isPrimary: true,
            clientX: c.x + pos[0] * c.k,
            clientY: c.y + pos[1] * c.k
        }));
    };
    const mover = p => {
        pos = p;
        const c = caja();
        pintar(c);
        if (apretado) mandar("pointermove", c);
    };
    const baja = () => {
        apretado = true;
        mano.classList.add("toca");
        mandar("pointerdown");
    };
    const sube = () => {
        if (!apretado) return;
        mandar("pointerup");
        apretado = false;
        mano.classList.remove("toca");
    };
    const val = p => typeof p === "function" ? p() : p;
    function* pausa(ms) {
        const t = ahora;
        while (ahora - t < ms) yield;
    }
    function* ir(p, ms) {
        const a = pos, b0 = val(p), t = ahora, d = ms === undefined ? Math.min(420, 90 + dist(a, b0) * 1.6) : ms;
        if (dist(a, b0) < 1.5) return;
        while (ahora - t < d) {
            const k = (ahora - t) / d, q = k * k * (3 - 2 * k), b = val(p);
            mover([ lerp(a[0], b[0], q), lerp(a[1], b[1], q) ]);
            yield;
        }
        mover(val(p));
    }
    function* camino(ps, ms) {
        const L = [ 0 ];
        for (let i = 1; i < ps.length; i++) L.push(L[i - 1] + dist(ps[i], ps[i - 1]));
        const T = L[L.length - 1], t = ahora;
        for (;;) {
            const k = Math.min(1, (ahora - t) / ms), d = k * T;
            let i = 1;
            while (i < ps.length - 1 && L[i] < d) i++;
            const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
            mover([ lerp(ps[i - 1][0], ps[i][0], u), lerp(ps[i - 1][1], ps[i][1], u) ]);
            if (k >= 1) return;
            yield;
        }
    }
    function* hacer(a) {
        if (a.t === "wait") {
            if (a.p && dist(pos, val(a.p)) > 2) yield* ir(a.p); else yield* pausa(a.ms || 0);
        } else if (a.t === "tap") {
            yield* ir(a.p, a.viaje);
            if (a.cuando) while (!a.cuando()) {
                mover(val(a.p));
                yield;
            }
            baja();
            yield* pausa(70);
            sube();
            yield* pausa(a.luego === undefined ? 90 : a.luego);
        } else if (a.t === "hold") {
            yield* ir(a.p);
            baja();
            yield* pausa(Math.max(60, a.ms));
            sube();
            yield* pausa(160);
        } else if (a.t === "seguir") {
            yield* ir(a.pos(0));
            if (a.cuando) while (!a.cuando()) yield;
            baja();
            const t = ahora;
            while (ahora - t < (a.max || 15e3) && !(a.hasta && a.hasta(ahora - t))) {
                yield;
                mover(a.pos(ahora - t));
            }
            sube();
            yield* pausa(a.luego === undefined ? 160 : a.luego);
        } else if (a.t === "drag" || a.t === "camino") {
            let largo = 0;
            for (let i = 1; i < a.ps.length; i++) largo += dist(a.ps[i], a.ps[i - 1]);
            yield* ir(a.ps[0]);
            baja();
            yield* pausa(a.agarra === undefined ? 60 : a.agarra);
            yield* camino(a.ps, Math.max(a.ms || 0, a.libre ? 0 : largo * 2.6));
            yield* pausa(a.final === undefined ? 50 : a.final);
            sube();
            yield* pausa(170);
        } else if (a.t === "carga") {
            yield* ir(a.p);
            baja();
            yield* pausa(a.ms);
            yield* ir(a.a, 260);
            if (a.luego) {
                yield* pausa(a.luego.ms);
                yield* ir(a.luego.a, 380);
            }
            sube();
            yield* pausa(170);
        } else if (a.t === "frotar") {
            const [x, y] = a.p, A = a.amp || 16;
            yield* ir([ x - A, y ]);
            baja();
            for (let k = 0; k < (a.n || 4); k++) {
                yield* camino([ [ x - A, y ], [ x + A, y ] ], a.vel || Math.max(45, Math.min(110, A * 5.6)));
                yield* camino([ [ x + A, y ], [ x - A, y ] ], a.vel || Math.max(45, Math.min(110, A * 5.6)));
            }
            sube();
            yield* pausa(40);
        } else if (a.t === "girar") {
            const [cx, cy] = a.c, en = q => [ cx + a.r * Math.cos(q), cy + a.r * (a.ry || 1) * Math.sin(q) ];
            if (a.desde) {
                yield* ir(a.desde);
                baja();
                yield* ir(en(0), 260);
            } else {
                yield* ir(en(0));
                baja();
            }
            const t = ahora;
            while (ahora - t < 12e3) {
                if (a.hasta) {
                    const q = g(), v = typeof a.hasta === "function" ? a.hasta() ? 1 : 0 : q[a.hasta] ? q[a.hasta]() : 0;
                    if (a.hasta === "carga" ? v < .2 : v >= 1) break;
                }
                yield;
                mover(en(a.w * (ahora - t) / 1e3));
            }
            sube();
            yield* pausa(120);
        } else if (a.t === "boton") {
            if (!boton) return;
            yield* ir([ 262, 196 ]);
            while (performance.now() - tBoton < 320 || a.cuando && !a.cuando()) yield;
            if (!boton) return;
            mano.classList.add("toca");
            if (ctx.pulsaBoton) ctx.pulsaBoton(true);
            const f = boton.fn;
            if (!a.cuando) yield* pausa(120);
            f();
            mano.classList.remove("toca");
            if (ctx.pulsaBoton) ctx.pulsaBoton(false);
            yield* pausa(260);
        } else if (a.t === "dom") {
            const c = caja(), r = a.el.getBoundingClientRect();
            const b = [ (r.left + r.width / 2 - c.x) / c.k, (r.top + r.height * .6 - c.y) / c.k ];
            yield* ir(b, 420);
            mano.classList.add("toca");
            yield* pausa(110);
            a.el.click();
            mano.classList.remove("toca");
            yield* pausa(450);
        }
    }
    const cuadro = () => {
        if (!vivo || !area.isConnected) return destruir();
        ahora = performance.now();
        if (!fin) {
            if (!rutina) {
                const a = ahora - ini > (PRONTO.has(paso.t) ? 150 : 650) ? bot(g() || {}, ahora) : null;
                if (a) rutina = hacer(a);
            }
            if (rutina && rutina.next().done) rutina = null;
        } else sube();
        raf = requestAnimationFrame(cuadro);
    };
    const ini = ahora;
    pintar(caja());
    raf = requestAnimationFrame(cuadro);
    function destruir() {
        if (!vivo) return;
        vivo = false;
        cancelAnimationFrame(raf);
        h.destruir();
    }
    return {
        destruir: destruir
    };
}