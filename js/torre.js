import { selectorJuego } from "./juegoComun.js";
import { leerRecordDe, guardarRecordDe, leerDificultadDe, htmlDificultad, cablearDificultad, lienzoPixel, flotante, HTML_VOLVER, cablearVolver, crearPausa, blindarToques } from "./juegoComun.js";

import { dibujarCielo, PARADAS, TECHO } from "./torreCielo.js";

const CLAVE = "baozi_record_torre";

const ALTO = 195;

const MESA = 181;

const TH = 16;

export const DIFICULTADES_TORRE = {
    easy: {
        v0: 58,
        dv: 3,
        vmax: 120,
        tol: 4,
        base: 78
    },
    normal: {
        v0: 76,
        dv: 4,
        vmax: 160,
        tol: 3,
        base: 70
    },
    hard: {
        v0: 100,
        dv: 5,
        vmax: 200,
        tol: 2,
        base: 62
    }
};

export const leerPisos = dif => {
    try {
        return Number(localStorage.getItem(`${CLAVE}_pisos_${dif}`)) || 0;
    } catch (e) {
        return 0;
    }
};

export const leerRecordTorre = (dif = null) => leerRecordDe(CLAVE, dif);

const C = {
    borde: "rgb(82,56,32)",
    claro: "rgb(232,196,128)",
    bambu: "rgb(214,170,96)",
    aro: "rgb(176,128,64)",
    aroLuz: "rgb(204,158,88)",
    bao: "rgb(250,246,236)",
    baoSombra: "rgb(226,218,202)",
    mesa: "rgb(96,62,40)",
    mesaLuz: "rgb(128,86,56)",
    mesaOsc: "rgb(70,44,28)"
};

const ORO = {
    borde: "rgb(120,70,10)",
    claro: "rgb(255,236,150)",
    bambu: "rgb(250,206,80)",
    aro: "rgb(224,158,36)",
    aroLuz: "rgb(255,244,190)"
};

function piso(ctx, x, y, w, alfa = 1, oro = false, style=C) {
    const N = style, C2 = oro ? {
        ...N,
        ...ORO
    } : N;
    pintarPiso(ctx, x, y, w, alfa, C2);
}

function pintarPiso(ctx, x, y, w, alfa, C) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.max(1, Math.round(w));
    ctx.globalAlpha = alfa;
    ctx.fillStyle = C.borde;
    ctx.fillRect(x + 1, y, Math.max(1, w - 2), TH);
    ctx.fillRect(x, y + 1, w, TH - 2);
    if (w > 2) {
        ctx.fillStyle = C.claro;
        ctx.fillRect(x + 1, y + 1, w - 2, TH - 2);
        ctx.fillStyle = C.bambu;
        for (let i = x + 3; i < x + w - 2; i += 4) ctx.fillRect(i, y + 4, 1, TH - 8);
        ctx.fillStyle = C.aro;
        ctx.fillRect(x + 1, y + 1, w - 2, 3);
        ctx.fillRect(x + 1, y + TH - 4, w - 2, 3);
        ctx.fillStyle = C.aroLuz;
        ctx.fillRect(x + 1, y + 1, w - 2, 1);
        ctx.fillRect(x + 1, y + TH - 4, w - 2, 1);
    }
    ctx.globalAlpha = 1;
}

function baos(ctx, x, y, w, t) {
    const n = Math.max(1, Math.floor((w - 6) / 15));
    const paso = w / n;
    for (let k = 0; k < n; k++) {
        const cx = Math.round(x + paso * (k + .5));
        const filas = [ 2, 4, 5, 5 ];
        filas.forEach((a, j) => {
            ctx.fillStyle = j === 0 ? C.baoSombra : C.bao;
            ctx.fillRect(cx - a, y - 4 + j, a * 2 + 1, 1);
        });
        ctx.fillStyle = C.baoSombra;
        ctx.fillRect(cx, y - 4, 1, 1);
        if (k % 2 === 0) {
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            for (let j = 0; j < 6; j++) {
                const fase = Math.floor(t / 180 + j + k) % 2;
                ctx.fillRect(cx + (fase ? 1 : -1), y - 7 - j * 2 - Math.floor(t / 300) % 2, 1, 1);
            }
        }
    }
}

export function iniciarTorre(contenedor, opts) {
    const {sprite: sprite, cambiarCara: cambiarCara, sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultadDe(CLAVE);
    let D = DIFICULTADES_TORRE[dif];
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-torre con-cuarto" id="area-torre">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip" id="torre-puntos">0</span>\n        <span class="juego-chip juego-combo oculto" id="torre-combo">PERFECT x2</span>\n        <span class="juego-chip torre-pisos" id="torre-pisos">0F</span>\n        <span class="torre-vidas" id="torre-vidas"></span>\n      </div>\n      <div class="juego-record" id="torre-record">STEAMER STACK</div>\n      <div class="juego-personaje torre-personaje" id="torre-personaje">${sprite("ojo_base_energia_alta.png", "boca_base_feliz.png")}</div>\n      <div class="juego-cielo" id="torre-capa"></div>\n      <div class="pista-minijuego" id="torre-pista">Tap to drop it · 4 perfect in a row win a spare · the golden ones pay more</div>\n      ${htmlDificultad("STEAMER STACK", CLAVE, dif)}\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-torre");
    const high=Math.max(...Object.keys(DIFICULTADES_TORRE).map(leerPisos));
    const materials=[C,{...C,claro:"#c1e7c2",bambu:"#8ac3ac",aro:"#336861",aroLuz:"#75ad90"},
        {...C,claro:"#e9e5fd",bambu:"#b9bedf",aro:"#485081",aroLuz:"#8b96be"},
        {...C,claro:"#ffdbbc",bambu:"#dd9c98",aro:"#943c46",aroLuz:"#e57768"}];
    let style=C;
    selectorJuego(area,"Steamer",["Bamboo","Jade","Moon","Red silk"].slice(0,1+[14,49,92].filter(n=>high>=n).length),i=>style=materials[i]);
    blindarToques(area);
    const L = lienzoPixel(area, ALTO, "juego-lienzo torre-lienzo");
    const ctx = L.ctx;
    const st = {
        estado: "eligiendo",
        pisos: [],
        mov: null,
        pedazos: [],
        chispas: [],
        puntos: 0,
        seguidos: 0,
        cam: 0,
        camObj: 0,
        t0: 0,
        caraHasta: 0,
        vidas: 0,
        mejorRacha: 0,
        dorados: 0,
        parada: 0,
        viento: 0,
        vivo: true
    };
    const cx = () => L.W / 2;
    const pausa = crearPausa(area, {
        activa: () => st.vivo && (st.estado === "moviendo" || st.estado === "cayendo")
    });
    function cara(ojo, boca, ms = 600) {
        const el = contenedor.querySelector("#torre-personaje .sprite-cara");
        if (el) cambiarCara(el, ojo, boca);
        st.caraHasta = performance.now() + ms;
    }
    function nuevoMovil() {
        const arriba = st.pisos[st.pisos.length - 1];
        const n = st.pisos.length;
        const desdeIzq = n % 2 === 1;
        const amp = Math.min(L.W / 2 - 10, 110);
        st.mov = {
            w: arriba.w,
            x: desdeIzq ? cx() - amp - arriba.w / 2 : cx() + amp - arriba.w / 2,
            dir: desdeIzq ? 1 : -1,
            v: Math.min(D.vmax, D.v0 + (n - 1) * D.dv) + Math.max(0, n - 60) * .8,
            oro: n % 6 === 0,

            min: cx() - amp - arriba.w / 2,
            max: cx() + amp - arriba.w / 2
        };
        st.estado = "moviendo";
    }
    function empezar(d) {
        dif = d;
        D = DIFICULTADES_TORRE[dif];
        $("torre-record").textContent = `${dif.toUpperCase()} · BEST ${leerRecordTorre(dif)}`;
        st.pisos = [ {
            x: cx() - D.base / 2,
            w: D.base
        } ];
        st.t0 = performance.now();
        st.recordPisos = leerPisos(dif);
        sonar("tocar");
        nuevoMovil();
    }
    cablearDificultad(contenedor, CLAVE, empezar);
    cablearVolver(contenedor, () => {
        if (!st.vivo) return;
        if (st.estado === "eligiendo") alSalir(); else terminar();
    });
    function soltar() {
        if (st.estado !== "moviendo" || pausa.pausado()) return;
        const m = st.mov;
        const abajo = st.pisos[st.pisos.length - 1];
        const izq = Math.max(m.x, abajo.x);
        const der = Math.min(m.x + m.w, abajo.x + abajo.w);
        const encima = der - izq;
        const yMundo = MESA - (st.pisos.length + 1) * TH;
        if (encima < 1 && st.vidas > 0) {
            st.vidas -= 1;
            st.seguidos = 0;
            ensanchar(abajo, 14 - abajo.w);
            st.pedazos.push({
                x: m.x,
                y: yMundo,
                w: m.w,
                vy: 0,
                vx: m.dir * 20,
                alfa: 1
            });
            sonar("no");
            vibrar([ 30, 40, 30 ]);
            cara("ojo_especial_asustado.png", "boca_especial_asustado.png", 900);
            flotante($("torre-capa"), "Saved by a spare!", 50, 30, "oro");
            pintarHud();
            nuevoMovil();
            return;
        }
        if (encima < 1) {
            st.pedazos.push({
                x: m.x,
                y: yMundo,
                w: m.w,
                vy: 0,
                vx: m.dir * 20,
                alfa: 1
            });
            st.mov = null;
            st.estado = "fin";
            sonar("no");
            vibrar([ 30, 40, 30 ]);
            cara("ojo_especial_decepcionado.png", "boca_especial_decepcionado.png", 99999);
            flotante($("torre-capa"), "Oops!", 50, 30, "mal");
            setTimeout(terminar, 1400);
            return;
        }
        const xPct = (izq + encima / 2) / L.W * 100;
        const yPct = (yMundo + st.cam) / ALTO * 100 - 8;
        if (Math.abs(m.x - abajo.x) <= D.tol) {
            st.seguidos += 1;
            let w = abajo.w;
            let x = abajo.x;
            st.mejorRacha = Math.max(st.mejorRacha, st.seguidos);
            if (m.oro && w < D.base) {
                const mas = Math.min(10, D.base - w);
                x -= mas / 2;
                w += mas;
            }
            if (st.seguidos % 4 === 0 && st.vidas < 2) {
                st.vidas += 1;
                sonar("poder");
                flotante($("torre-capa"), "+1 SPARE", 50, 22, "oro");
            }
            if (st.seguidos >= 3 && st.seguidos % 3 === 0 && w < D.base) {
                x -= 2;
                w = Math.min(D.base, w + 4);
            }
            st.pisos.push({
                x: x,
                w: w,
                oro: m.oro
            });
            const gana = (m.oro ? 6 : 2) + Math.min(3, Math.floor(st.seguidos / 4));
            st.puntos += gana;
            if (m.oro) st.dorados += 1;
            for (let k = 0; k < (m.oro ? 22 : 10); k++) st.chispas.push({
                x: x + Math.random() * w,
                y: yMundo + TH,
                vx: (Math.random() - .5) * 70,
                vy: -20 - Math.random() * 50,
                v: .7,
                c: m.oro || k % 3 === 0 ? "255,226,120" : "255,250,236"
            });
            sonar(m.oro ? "hallazgo" : "perfecto" + Math.min(7, st.seguidos));
            vibrar(25);
            cara("ojo_especial_euforico.png", "boca_especial_euforico.png", 700);
            flotante($("torre-capa"), m.oro ? `GOLDEN! +${gana}` : st.seguidos >= 2 ? `PERFECT x${st.seguidos}` : "PERFECT!", xPct, yPct, "oro");
        } else {
            st.seguidos = 0;
            if (m.x < abajo.x) st.pedazos.push({
                x: m.x,
                y: yMundo,
                w: abajo.x - m.x,
                vy: 0,
                vx: -25,
                alfa: 1
            }); else st.pedazos.push({
                x: abajo.x + abajo.w,
                y: yMundo,
                w: m.x + m.w - (abajo.x + abajo.w),
                vy: 0,
                vx: 25,
                alfa: 1
            });
            st.pisos.push({
                x: Math.round(izq),
                w: Math.max(1, Math.round(encima)),
                oro: m.oro
            });
            st.puntos += m.oro ? 2 : 1;
            sonar("apilar");
            vibrar(12);
            if (encima < abajo.w * .6) cara("ojo_especial_sorprendido.png", "boca_especial_sorprendido.png", 500);
            flotante($("torre-capa"), m.oro ? "+2" : "+1", xPct, yPct);
        }
        pintarHud();
        const altos = st.pisos.length - 1;
        if (PARADAS[st.parada] && altos >= PARADAS[st.parada][0]) {
            const b = document.createElement("div");
            b.className = "torre-parada";
            b.innerHTML = `<small>FLOOR ${altos}</small>${PARADAS[st.parada][1]}`;
            area.appendChild(b);
            setTimeout(() => b.remove(), 2200);
            st.parada += 1;
            st.puntos += 3;
            ensanchar(st.pisos[st.pisos.length - 1], 8);
            sonar("descubrimiento");
        }
        if (st.pisos.length >= 4) {
            const p = $("torre-pista");
            if (p) p.classList.add("oculto");
        }
        nuevoMovil();
    }
    function ensanchar(p, n) {
        const mas = Math.min(n, D.base - p.w);
        if (mas <= 0) return;
        p.x -= mas / 2;
        p.w += mas;
    }
    function pintarHud() {
        $("torre-puntos").textContent = String(st.puntos);
        const c = $("torre-combo");
        c.textContent = `PERFECT x${st.seguidos}`;
        c.classList.toggle("oculto", st.seguidos < 2);
        $("torre-pisos").textContent = `${Math.max(0, st.pisos.length - 1)}F`;
        $("torre-vidas").innerHTML = "<i></i>".repeat(st.vidas);
    }
    area.addEventListener("pointerdown", e => {
        if (e.target.closest("button")) return;
        e.preventDefault();
        soltar();
    });
    const teclas = e => {
        if (e.key === " " || e.key === "Enter") soltar();
    };
    window.addEventListener("keydown", teclas);
    let ultimo = 0;
    function cuadro(t) {
        if (!st.vivo) return;
        requestAnimationFrame(cuadro);
        if (pausa.pausado()) {
            ultimo = 0;
            return;
        }
        const dt = Math.min(50, t - (ultimo || t)) / 1e3;
        ultimo = t;
        if (st.caraHasta && t > st.caraHasta) {
            st.caraHasta = 0;
            const el = contenedor.querySelector("#torre-personaje .sprite-cara");
            if (el) cambiarCara(el, "ojo_base_energia_alta.png", "boca_base_feliz.png");
        }
        if (st.estado === "moviendo" && st.mov) {
            const m = st.mov;
            m.x += m.dir * m.v * dt;
            if (m.x > m.max) {
                m.x = 2 * m.max - m.x;
                m.dir = -1;
            } else if (m.x < m.min) {
                m.x = 2 * m.min - m.x;
                m.dir = 1;
            }
        }
        for (const p of st.pedazos) {
            p.vy += 420 * dt;
            p.y += p.vy * dt;
            p.x += p.vx * dt;
            p.alfa = Math.max(0, p.alfa - dt * .8);
        }
        for (const c of st.chispas) {
            c.v -= dt;
            c.vy += 130 * dt;
            c.x += c.vx * dt;
            c.y += c.vy * dt;
        }
        st.chispas = st.chispas.filter(c => c.v > 0);
        st.pedazos = st.pedazos.filter(p => p.alfa > 0 && p.y + st.cam < ALTO + 40);
        const punta = MESA - (st.pisos.length + 1) * TH;
        st.camObj = Math.max(0, 70 - punta);
        st.cam += (st.camObj - st.cam) * Math.min(1, dt * 5);
        dibujar(t);
    }
    function dibujar(t) {
        if (L.lienzo.width !== L.W) L.medir();
        ctx.clearRect(0, 0, L.W, ALTO);
        const cam = Math.round(st.cam);
        dibujarCielo(ctx, L.W, ALTO, p => MESA - p * TH + cam, t);
        const mejor = st.recordPisos;
        if (mejor > 3 && st.estado !== "eligiendo") {
            const y = MESA - (mejor + 1) * TH + cam;
            if (y > 20 && y < ALTO) {
                ctx.fillStyle = "rgba(255,236,150,.8)";
                for (let x = 0; x < L.W; x += 8) ctx.fillRect(x, y, 4, 1);
                ctx.fillStyle = "rgb(210,52,60)";
                for (let k = 0; k < 8; k++) ctx.fillRect(L.W - 24, y - 12 + k, 14 - Math.abs(4 - k), 1);
                ctx.fillStyle = "rgb(255,246,226)";
                ctx.fillRect(L.W - 25, y - 13, 1, 14);
            }
        }
        const mx = Math.round(cx() - 95);
        ctx.fillStyle = C.mesa;
        ctx.fillRect(mx, MESA + cam, 190, ALTO);
        ctx.fillStyle = C.mesaLuz;
        ctx.fillRect(mx, MESA + cam, 190, 2);
        ctx.fillStyle = C.mesaOsc;
        ctx.fillRect(mx, MESA + cam + 2, 190, 1);
        st.pisos.forEach((p, i) => piso(ctx, p.x, MESA - (i + 1) * TH + cam, p.w, 1, p.oro,style));
        const arriba = st.pisos[st.pisos.length - 1];
        if (arriba && st.estado !== "eligiendo") baos(ctx, arriba.x, MESA - st.pisos.length * TH + cam, arriba.w, t);
        if (st.mov) {
            const y = MESA - (st.pisos.length + 1) * TH + cam - 10;
            piso(ctx, st.mov.x, y, st.mov.w, 1, st.mov.oro,style);
            ctx.fillStyle = "rgba(255,255,255,0.35)";
            for (let yy = y + TH; yy < y + TH + 10; yy += 3) {
                ctx.fillRect(Math.round(st.mov.x), yy, 1, 1);
                ctx.fillRect(Math.round(st.mov.x + st.mov.w - 1), yy, 1, 1);
            }
        }
        for (const p of st.pedazos) piso(ctx, p.x, p.y + cam, p.w, p.alfa);
        for (const c of st.chispas) {
            ctx.fillStyle = `rgba(${c.c},${Math.min(1, c.v * 2).toFixed(2)})`;
            ctx.fillRect(Math.round(c.x), Math.round(c.y + cam), 2, 2);
        }
    }
    requestAnimationFrame(cuadro);
    function terminar() {
        if (!st.vivo) return;
        st.vivo = false;
        pausa.destruir();
        window.removeEventListener("keydown", teclas);
        window.removeEventListener("resize", L.medir);
        const record = leerRecordTorre(dif);
        const nuevoRecord = st.puntos > record;
        if (nuevoRecord) guardarRecordDe(CLAVE, dif, st.puntos);
        const altos = Math.max(0, st.pisos.length - 1);
        if (altos > leerPisos(dif)) try {
            localStorage.setItem(`${CLAVE}_pisos_${dif}`, String(altos));
        } catch (e) {}
        alTerminar({
            puntos: st.puntos,
            vista:st.pisos.map(({x,w,oro})=>[x-cx(),w,!!oro]),
            pisos: Math.max(0, st.pisos.length - 1),
            racha: st.mejorRacha,
            dorados: st.dorados,
            record: Math.max(record, st.puntos),
            nuevoRecord: nuevoRecord,
            dificultad: dif
        });
    }
    window.addEventListener("resize", L.medir);
    return {
        terminar: terminar,
        destruir: () => {
            st.vivo = false;
            pausa.destruir();
            window.removeEventListener("keydown", teclas);
            window.removeEventListener("resize", L.medir);
        },
        _soltarCorrida: (corrida = 0) => {
            if (st.estado !== "moviendo") return false;
            st.mov.x = st.pisos[st.pisos.length - 1].x + corrida;
            soltar();
            return true;
        },
        _estado: () => ({
            estado: st.estado,
            puntos: st.puntos,
            pisos: st.pisos.map(p => ({
                ...p
            })),
            seguidos: st.seguidos,
            mov: st.mov ? {
                x: st.mov.x,
                w: st.mov.w
            } : null
        })
    };
}