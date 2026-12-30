import { selectorJuego } from "./juegoComun.js";
import * as E from "./fiesta_escena.js";

import { leerRecordDe, guardarRecordDe, leerDificultadDe, htmlDificultad, cablearDificultad, lienzoPixel, flotante, HTML_VOLVER, cablearVolver, crearPausa, blindarToques } from "./juegoComun.js";

const CLAVE = "baozi_record_tejo";

const ALTO = 144;

const POR_RONDA = 3;

const RONDAS = 3;

const TEJOS = POR_RONDA * RONDAS;

const PUNTOS = {
    mano: 1,
    mecha: 3,
    embocinada: 6,
    monona: 9,
    dorada: 8
};

export const RIVALES = {
    usagi: {
        nombre: "Usagi",
        gana: "I just listened to the clay.",
        pierde: "You're so good at this. I like watching you win."
    },
    mimi: {
        nombre: "Mimi",
        gana: "Trajectory calculated. Sorry, Earthling!",
        pierde: "Impossible! My computer needs an update."
    },
    ruchong: {
        nombre: "Ruchong",
        gana: "Oh! I… won? I'm sorry!",
        pierde: "The explosions were so pretty, I forgot to aim."
    },
    chagee: {
        nombre: "Chagee",
        gana: "Applause, please. Thank you, thank you.",
        pierde: "Hmph. A diva lets the audience win, sometimes."
    },
    critico: {nombre:"Mr. Lin",gana:"A little patience makes all the difference.",pierde:"Excellent aim. That earns a good review."},
    chef: {nombre:"Chef Sol",gana:"Just like flipping a perfect arepa!",pierde:"I owe you a snack after that."},
    coleccionista: {nombre:"Lina",gana:"A little victory for my collection!",pierde:"What a match. I will remember it."},
    fotografo: {nombre:"Ming",gana:"I wish I had photographed that throw.",pierde:"That winning throw was quite a picture."},
    comerciante: {nombre:"Auntie Mei",gana:"Aiya! Still got it.",pierde:"You win! Let us have a little tea."}
};

const PUNTERIA_RIVAL = {
    easy: [ 15, 9 ],
    normal: [ 9.5, 6 ],
    hard: [ 6.5, 4.2 ]
};

const NOMBRE_RONDA = [ "ROUND 1", "ROUND 2 · MECHA PARTY!", "ROUND 3 · GOLDEN MECHA!" ];

const CAJ = {
    y0: 38,
    y1: 68,
    top: 24,
    bot: 34
};

const BOC = {
    y: 53,
    rx: 8,
    ry: 4.4
};

const MECHA_R = 3.6;

const PJ_X = -76;

const PIE = ALTO - 5;

const MANO = {
    x: PJ_X + 26,
    y: PIE - 30
};

const ARCO = 40;

export const DIFICULTADES_TEJO = {
    easy: {
        pw: .17,
        ruido: .05,
        viento: 0,
        guia: "todo"
    },
    normal: {
        pw: .12,
        ruido: .08,
        viento: .18,
        guia: "zona"
    },
    hard: {
        pw: .09,
        ruido: .1,
        viento: .32,
        guia: "nada"
    }
};

const FUERZA_JUSTA = .6;

export const leerRecordTejo = (dif = null) => leerRecordDe(CLAVE, dif);

export function puntuar(x, y, mechas) {
    const enCaja = dentroDelCajon(x, y);
    if (!enCaja) return {
        tipo: "fuera",
        puntos: 0,
        reventadas: []
    };
    const dx = x / BOC.rx;
    const dy = (y - BOC.y) / BOC.ry;
    const d = Math.hypot(dx, dy);
    const reventadas = [];
    mechas.forEach((m, i) => {
        if (m.viva && Math.hypot(x - m.x, (y - m.y) * 1.4) <= MECHA_R) reventadas.push(i);
    });
    const adentro = d < .82;
    if (reventadas.some(i => mechas[i].dorada)) return {
        tipo: "dorada",
        puntos: PUNTOS.dorada + (adentro ? PUNTOS.embocinada : 0),
        reventadas: reventadas,
        d: d
    };
    if (adentro && reventadas.length) return {
        tipo: "monona",
        puntos: PUNTOS.monona,
        reventadas: reventadas,
        d: d
    };
    if (adentro) return {
        tipo: "embocinada",
        puntos: PUNTOS.embocinada,
        reventadas: reventadas,
        d: d
    };
    if (reventadas.length) return {
        tipo: "mecha",
        puntos: PUNTOS.mecha,
        reventadas: reventadas,
        d: d
    };
    return {
        tipo: "greda",
        puntos: 0,
        reventadas: reventadas,
        d: d
    };
}

function dentroDelCajon(x, y) {
    if (y < CAJ.y0 || y > CAJ.y1) return false;
    const t = (y - CAJ.y0) / (CAJ.y1 - CAJ.y0);
    return Math.abs(x) <= CAJ.top + (CAJ.bot - CAJ.top) * t;
}

function mechasNuevas(ronda = 1) {
    const n = ronda === 2 ? 8 : 4, l = [];
    for (let k = 0; k < n; k++) {
        const a = k / n * Math.PI * 2, r = ronda === 2 && k % 2 ? 1.9 : 1;
        l.push({
            x: Math.cos(a) * BOC.rx * r,
            y: BOC.y + Math.sin(a) * BOC.ry * r,
            viva: true
        });
    }
    if (ronda === 3) l.push({
        x: 18,
        y: BOC.y,
        viva: true,
        dorada: true
    });
    return l;
}

export function caida(fuerza, punteria, pw) {
    const fy = (FUERZA_JUSTA - fuerza) / pw;
    const y = BOC.y + fy * ((CAJ.y1 - CAJ.y0) / 2);
    const t = Math.max(0, Math.min(1, (y - CAJ.y0) / (CAJ.y1 - CAJ.y0)));
    const medio = CAJ.top + (CAJ.bot - CAJ.top) * t;
    return {
        x: punteria * medio,
        y: y
    };
}

export function iniciarTejo(contenedor, opts) {
    const {sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultadDe(CLAVE);
    let D = DIFICULTADES_TEJO[dif];
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-tejo" id="area-tejo">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip tejo-chip-tejos" id="tejo-tejos"></span>\n        <span class="juego-chip tejo-marca" id="tejo-puntos">0</span>\n        <span class="juego-chip tejo-viento oculto" id="tejo-viento"></span>\n      </div>\n      <div class="juego-record" id="tejo-record">TEJO</div>\n      <div class="juego-cielo" id="tejo-capa"></div>\n      <div class="pista-minijuego" id="tejo-pista">Drag down to swing, sideways to aim, let go · hit a mecha and BOOM! · closest to the ring wins the hand</div>\n      ${htmlDificultad("TEJO", CLAVE, dif, " pts")}\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-tejo");
    blindarToques(area);
    const L = lienzoPixel(area, ALTO, "juego-lienzo tejo-lienzo", 220);
    area.insertBefore(L.lienzo, area.firstChild);
    const capa = $("tejo-capa");
    const st = {
        estado: "eligiendo",
        quedan: TEJOS,
        puntos: 0,
        mechasRotas: 0,
        embocinadas: 0,
        mechas: mechasNuevas(),
        clavados: [],
        ronda: 1,
        polvo: [],
        vuelo: null,
        arrastre: null,
        viento: 0,
        explosion: null,
        sacudon: 0,
        rival: null,
        puntosRival: 0,
        turno: "yo",
        vivo: true
    };
    const ids = ["usagi","mimi","ruchong","chagee"];
    st.rival = opts.rival && RIVALES[opts.rival] ? opts.rival : ids[Math.floor(Math.random() * ids.length)];
    let local=false, RIV=RIVALES[st.rival];
    selectorJuego(area,"Match",["vs "+RIV.nombre,"Two players"],i=>{
        local=i===1;
        RIV=local?{nombre:"P2",gana:"Well played!",pierde:"Well played!"}:RIVALES[st.rival];
    });
    const pausa = crearPausa(area, {
        activa: () => st.vivo && (st.estado === "apuntando" || st.estado === "volando" || st.estado === "viendo")
    });
    const reloj = () => pausa.ahora();
    const CARA_DE = {
        "ojo_base_energia_alta.png": "feliz",
        "ojo_especial_curioso.png": "curioso",
        "ojo_especial_euforico.png": "euforico",
        "ojo_especial_decepcionado.png": "triste"
    };
    let caraPj = "feliz";
    let tiroPj = -1e9;
    function cara(ojo) {
        caraPj = CARA_DE[ojo] || "feliz";
    }
    function hud() {
        const enRonda = Math.max(0, st.quedan - (RONDAS - st.ronda) * POR_RONDA);
        $("tejo-tejos").innerHTML = `R${Math.min(st.ronda, RONDAS)} ${'<i class="tejo-ficha"></i>'.repeat(enRonda)}`;
        $("tejo-puntos").innerHTML = `<b class="${st.turno === "yo" ? "va" : ""}">${local?"P1":"You"} ${st.puntos}</b><b class="${st.turno === "yo" ? "" : "va"}">${RIV.nombre} ${st.puntosRival}</b>`;
        const v = $("tejo-viento");
        if (D.viento > 0 && st.estado !== "eligiendo") {
            const fuerza = Math.abs(st.viento) / D.viento;
            const flechas = fuerza < .2 ? "·" : fuerza < .6 ? "›" : "››";
            v.textContent = st.viento < 0 && fuerza >= .2 ? `wind ${flechas.replace(/›/g, "‹")}` : `wind ${flechas}`;
            v.classList.remove("oculto");
        } else v.classList.add("oculto");
    }
    function cartel(texto, sub = "") {
        const b = document.createElement("div");
        b.className = "tejo-ronda";
        b.innerHTML = `${texto}${sub ? `<small>${sub}</small>` : ""}`;
        area.appendChild(b);
        setTimeout(() => b.remove(), 1700);
    }
    function nuevoTiro() {
        st.viento = D.viento ? (Math.random() * 2 - 1) * D.viento : 0;
        st.estado = "apuntando";
        cara("ojo_base_energia_alta.png", "boca_base_feliz.png");
        hud();
    }
    cablearDificultad(contenedor, CLAVE, d => {
        dif = d;
        D = DIFICULTADES_TEJO[dif];
        $("tejo-record").textContent = `${dif.toUpperCase()} · BEST ${leerRecordTejo(dif)} pts`;
        sonar("tocar");
        nuevoTiro();
        cartel(`${local?"P1":"YOU"} vs ${RIV.nombre.toUpperCase()}`, "3 rounds · 3 throws each");
        setTimeout(() => {
            const p = $("tejo-pista");
            if (p) p.classList.add("oculto");
        }, 7e3);
    });
    cablearVolver(contenedor, () => {
        if (!st.vivo) return;
        if (st.estado === "eligiendo") alSalir(); else terminar();
    });
    const MAX_ARRASTRE = () => area.getBoundingClientRect().height * .55;
    function lectura(a) {
        const r = area.getBoundingClientRect();
        const fuerza = Math.max(0, Math.min(1.15, (a.y - a.y0) / MAX_ARRASTRE()));
        const punteria = Math.max(-1.8, Math.min(1.8, -(a.x - a.x0) / (r.width * .11)));
        return {
            fuerza: fuerza,
            punteria: punteria
        };
    }
    area.addEventListener("pointerdown", e => {
        if (e.target.closest("button") || st.estado !== "apuntando" || pausa.pausado()) return;
        if (e.target.closest(".juego-hud, .juego-record")) return;
        e.preventDefault();
        st.arrastre = {
            x0: e.clientX,
            y0: e.clientY,
            x: e.clientX,
            y: e.clientY,
            id: e.pointerId
        };
        try {
            area.setPointerCapture(e.pointerId);
        } catch (err) {}
        cara("ojo_especial_curioso.png", "boca_especial_curioso.png");
    });
    area.addEventListener("pointermove", e => {
        if (!st.arrastre || e.pointerId !== st.arrastre.id) return;
        st.arrastre.x = e.clientX;
        st.arrastre.y = e.clientY;
    });
    const soltar = e => {
        if (!st.arrastre || e.pointerId !== st.arrastre.id) return;
        const a = st.arrastre;
        st.arrastre = null;
        if (st.estado !== "apuntando") return;
        const {fuerza: fuerza, punteria: punteria} = lectura(a);
        if (fuerza < .12) {
            cara("ojo_base_energia_alta.png", "boca_base_feliz.png");
            return;
        }
        lanzar(fuerza, punteria);
    };
    area.addEventListener("pointerup", soltar);
    area.addEventListener("pointercancel", e => {
        if (st.arrastre && e.pointerId === st.arrastre.id) st.arrastre = null;
    });
    function gauss() {
        return (Math.random() + Math.random() + Math.random() - 1.5) / .75;
    }
    function lanzar(fuerza, punteria, {exacto: exacto = false} = {}) {
        if (st.estado !== "apuntando") return;
        const desvio = exacto ? 0 : D.ruido;
        const f = fuerza + gauss() * desvio * D.pw;
        const p = punteria + st.viento + gauss() * desvio;
        const hasta = caida(f, p, D.pw);
        const res = puntuar(hasta.x, hasta.y, st.mechas);
        if (res.tipo === "fuera") {
            if (hasta.y > CAJ.y1) hasta.y = Math.min(ALTO - 40, CAJ.y1 + (hasta.y - CAJ.y1) * 1.6);
            if (hasta.y < CAJ.y0) hasta.y = Math.max(20, hasta.y);
        }
        if(st.turno==="yo") st.quedan -= 1;
        st.vuelo = {
            de: st.turno,
            t0: reloj(),
            hasta: hasta,
            res: res
        };
        st.estado = "volando";
        tiroPj = reloj();
        sonar("tocar");
        vibrar(10);
        hud();
    }
    const rivalX = () => Math.min(92, Math.round(L.W / 2) - 34);
    function lanzarRival() {
        const [sx, sy] = PUNTERIA_RIVAL[dif];
        const [spread, attack] = ({coleccionista:[.92,.1],comerciante:[1.16,.65],
            chef:[.85,0],fotografo:[.95,.85],critico:[.83,.32]})[st.rival] || [1, .25];
        const live = st.mechas.filter(m => m.viva);
        const meta = Math.random() < attack ? live.find(m=>m.dorada) || live[Math.floor(Math.random()*live.length)] : null;
        const hasta = {
            x: (meta ? meta.x : 0) + gauss() * sx * spread,
            y: (meta ? meta.y : BOC.y) + gauss() * sy * spread
        };
        const res = puntuar(hasta.x, hasta.y, st.mechas);
        st.vuelo = {
            de: "rival",
            t0: reloj(),
            hasta: hasta,
            res: res
        };
        st.estado = "volando";
        st.tiroRival = reloj();
        sonar("tocar");
        hud();
    }
    function aterrizar() {
        const {hasta: hasta, res: res, de: de} = st.vuelo;
        const mio = de !== "rival";
        st.vuelo = null;
        const W = L.W;
        const cx = W / 2;
        const xPct = (cx + hasta.x) / W * 100;
        const yPct = hasta.y / ALTO * 100;
        if (mio && res.tipo==="dorada") st.gold=1;
        if (mio) st.puntos += res.puntos; else st.puntosRival += res.puntos;
        if (res.tipo !== "fuera") {
            st.clavados.push({
                x: hasta.x,
                y: hasta.y,
                d: res.d,
                de: de
            });
            for (let i = 0; i < 10; i++) st.polvo.push({
                x: hasta.x,
                y: hasta.y,
                vx: (Math.random() * 2 - 1) * 26,
                vy: -10 - Math.random() * 22,
                t0: reloj()
            });
        }
        if (res.reventadas.length) {
            for (const i of res.reventadas) st.mechas[i].viva = false;
            if (mio) st.mechasRotas += res.reventadas.length;
            st.explosion = {
                t0: reloj(),
                x: hasta.x,
                y: hasta.y
            };
            st.sacudon = reloj() + 380;
            sonar("mecha");
            vibrar([ 40, 30, 60 ]);
        } else sonar(res.tipo === "fuera" ? "no" : "tejo");
        if (mio && (res.tipo === "embocinada" || res.tipo === "monona")) st.embocinadas += 1;
        const textos = {
            mecha: "+3 MECHA!",
            embocinada: "+6 Embocinada!",
            monona: "+9 ¡MOÑONA!",
            dorada: `+${res.puntos} GOLDEN!`,
            greda: "In the clay!",
            fuera: "Out!"
        };
        flotante(capa, mio ? textos[res.tipo] : `${RIV.nombre}: ${textos[res.tipo]}`, xPct, Math.max(12, yPct - 10), res.puntos >= 3 ? "oro" : res.tipo === "fuera" ? "mal" : "");
        if (!mio) {
            st.animoRival = res.puntos >= 3 ? reloj() + 900 : 0;
            cara(res.puntos >= 3 ? "ojo_especial_curioso.png" : "ojo_base_energia_alta.png");
        } else if (res.puntos >= 3) cara("ojo_especial_euforico.png", "boca_especial_euforico.png"); else if (res.puntos > 0 || res.tipo === "greda") cara("ojo_base_energia_alta.png", "boca_base_feliz.png"); else cara("ojo_especial_decepcionado.png", "boca_especial_decepcionado.png");
        st.estado = "viendo";
        hud();
        const espera = res.reventadas.length ? mio ? 1200 : 1e3 : mio ? 700 : 600;
        st.siguiente = reloj() + espera;
    }
    function despuesDeVer() {
        for (const m of st.mechas) m.viva = true;
        if (st.turno === "yo" && !st.manoDada) {
            st.turno = "rival";
            if (local) {
                st.estado="apuntando";
                hud();
                cartel("P2","Your throw");
            } else lanzarRival();
            return;
        }
        if (!st.manoDada) st.turno = "yo";
        const tirados = TEJOS - st.quedan;
        if (tirados > 0 && tirados % POR_RONDA === 0 && !st.manoDada) {
            st.manoDada = true;
            const enGreda = st.clavados.filter(c => Number.isFinite(c.d));
            if (enGreda.length) {
                const mejor = enGreda.reduce((a, b) => b.d < a.d ? b : a);
                if (mejor.de === "rival") st.puntosRival += PUNTOS.mano; else {
                    st.puntos += PUNTOS.mano;
                    st.manos = (st.manos || 0) + 1;
                }
                st.manoMarca = {
                    x: mejor.x,
                    y: mejor.y,
                    t0: reloj()
                };
                const W = L.W;
                flotante(capa, mejor.de === "rival" ? `+1 Mano · ${RIV.nombre}` : "+1 Mano! You", (W / 2 + mejor.x) / W * 100, Math.max(12, mejor.y / ALTO * 100 - 12), "");
                sonar("moneda");
            }
            hud();
            st.estado = "viendo";
            st.siguiente = reloj() + (enGreda.length ? 1100 : 300);
            return;
        }
        st.manoDada = false;
        if (tirados > 0 && tirados % POR_RONDA === 0) {
            st.clavados = [];
            st.ronda += 1;
            if (st.ronda <= RONDAS) {
                st.mechas = mechasNuevas(st.ronda);
                cartel(NOMBRE_RONDA[st.ronda - 1], st.ronda === 2 ? "Twice the mechas" : "It moves! Worth 8");
                sonar("poder");
            }
        }
        if (st.quedan <= 0) terminar(); else {
            nuevoTiro();
            if(local && tirados%POR_RONDA) cartel("P1","Your throw");
        }
    }
    let fondoC = null;
    let fondoListo = false;
    function fondo(W) {
        const imgF = E.img("juegos/tejo_fondo.png");
        const horaV = document.documentElement.dataset.momento || "atardecer";
        const vent = horaV === "atardecer" ? null : E.img(`juegos/tejo_ventana_${horaV}.png`);
        const ok = E.listo(imgF) && (!vent || E.listo(vent));
        if (fondoC && fondoC.width === W && fondoListo === ok) return fondoC;
        fondoListo = ok;
        fondoC = document.createElement("canvas");
        fondoC.width = W;
        fondoC.height = ALTO;
        const g = fondoC.getContext("2d");
        const px = (x, y, w, h, c) => {
            g.fillStyle = c;
            g.fillRect(Math.round(x), Math.round(y), w, h);
        };
        const cx = Math.round(W / 2);
        if (ok) {
            g.drawImage(imgF, cx - 210, 0);
            if (vent) g.drawImage(vent, cx - 176, 13);
        } else px(0, 0, W, ALTO, "rgb(118,78,48)");
        for (let y = CAJ.y0 - 4; y <= CAJ.y1 + 2; y++) {
            const t = (y - (CAJ.y0 - 4)) / (CAJ.y1 - CAJ.y0 + 6);
            const m = CAJ.top + 4 + (CAJ.bot - CAJ.top) * t;
            px(cx - m, y, 2 * m, 1, y > CAJ.y1 ? "rgb(72,46,30)" : "rgb(104,68,42)");
        }
        px(cx - CAJ.top - 4, CAJ.y0 - 4, 2 * (CAJ.top + 4), 1, "rgb(170,118,74)");
        px(cx - CAJ.bot - 6, CAJ.y1 + 2, 2 * (CAJ.bot + 6), 1, "rgb(170,118,74)");
        px(cx - CAJ.bot - 6, CAJ.y1 + 3, 2 * (CAJ.bot + 6), 2, "rgb(72,46,30)");
        for (let y = CAJ.y0; y <= CAJ.y1; y++) {
            const t = (y - CAJ.y0) / (CAJ.y1 - CAJ.y0);
            const m = CAJ.top + (CAJ.bot - CAJ.top) * t;
            const c = `rgb(${Math.round(148 - 22 * t)},${Math.round(130 - 20 * t)},${Math.round(112 - 18 * t)})`;
            px(cx - m, y, 2 * m, 1, c);
            px(cx - m, y, 1, 1, "rgb(96,82,70)");
            px(cx + m - 1, y, 1, 1, "rgb(176,158,138)");
        }
        let semilla = 7;
        const azar = () => (semilla = (semilla * 9301 + 49297) % 233280) / 233280;
        for (let i = 0; i < 90; i++) {
            const y = CAJ.y0 + azar() * (CAJ.y1 - CAJ.y0);
            const t = (y - CAJ.y0) / (CAJ.y1 - CAJ.y0);
            const m = CAJ.top + (CAJ.bot - CAJ.top) * t - 1;
            px(cx + (azar() * 2 - 1) * m, y, 1, 1, azar() < .5 ? "rgb(110,96,84)" : "rgb(164,148,128)");
        }
        for (let a = 0; a < 360; a += 3) {
            const x = cx + BOC.rx * Math.cos(a * Math.PI / 180);
            const y = BOC.y + BOC.ry * Math.sin(a * Math.PI / 180);
            px(x, y, 1, 1, a > 180 ? "rgb(150,150,160)" : "rgb(70,70,78)");
            px(x, y + 1, 1, 1, "rgb(36,36,42)");
        }
        for (let y = -BOC.ry + 1; y <= BOC.ry - 1; y++) {
            const m = BOC.rx * Math.sqrt(Math.max(0, 1 - (y / BOC.ry) ** 2)) - 1;
            px(cx - m, BOC.y + y, 2 * m, 1, y < 0 ? "rgb(84,74,66)" : "rgb(104,92,80)");
        }
        return fondoC;
    }
    function dibujarMecha(g, x, y, oro = false) {
        if (oro) {
            g.fillStyle = "rgba(255,220,100,.35)";
            g.fillRect(x - 4, y - 5, 9, 8);
        }
        g.fillStyle = oro ? "rgb(255,214,80)" : "rgb(250,248,240)";
        g.fillRect(x - 2, y - 2, 5, 3);
        g.fillRect(x - 1, y - 3, 3, 1);
        g.fillStyle = "rgb(214,40,40)";
        g.fillRect(x, y - 3, 1, 1);
        g.fillStyle = "rgb(180,170,150)";
        g.fillRect(x - 2, y + 1, 5, 1);
    }
    function dibujarTejo(g, x, y, r, giro = .55, rojo = false) {
        const rx = Math.max(1, r);
        const ry = Math.max(1, r * giro);
        g.fillStyle = "rgb(24,22,30)";
        g.beginPath();
        g.ellipse(Math.round(x), Math.round(y), rx + 1, ry + 1, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = rojo ? "rgb(196,70,66)" : "rgb(70,70,80)";
        g.beginPath();
        g.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        if (r > 2) {
            g.fillStyle = "rgb(170,170,182)";
            g.fillRect(Math.round(x - rx * .5), Math.round(y - ry * .6), Math.max(1, Math.round(rx * .7)), 1);
        }
    }
    function cuadro() {
        if (!st.vivo) return;
        requestAnimationFrame(cuadro);
        if (pausa.pausado()) return;
        const t = reloj();
        const W = L.W;
        const g = L.ctx;
        const cx = Math.round(W / 2);
        const sac = t < st.sacudon ? Math.round((Math.random() * 2 - 1) * 2) : 0;
        g.setTransform(1, 0, 0, 1, sac, sac ? 1 : 0);
        g.drawImage(fondo(W), 0, 0);
        const cols = [ "rgb(246,200,40)", "rgb(40,76,168)", "rgb(210,40,48)" ];
        g.fillStyle = "rgb(60,40,30)";
        for (let x = 0; x < W; x++) g.fillRect(x, 16 + Math.round(2 * Math.sin(Math.PI * (x % 120) / 119)) - 1, 1, 1);
        for (let x = 4, i = 0; x < W; x += 9, i++) {
            const y = 16 + Math.round(2 * Math.sin(Math.PI * (x % 120) / 119));
            const lado = st.viento * 9 + Math.sin(t / 260 + i) * (.6 + Math.abs(st.viento) * 3);
            g.fillStyle = cols[i % 3];
            for (let k = 0; k < 5; k++) g.fillRect(Math.round(x - 3 + k / 2 + lado * k / 5), y + k, 6 - k, 1);
        }
        const dorada = st.mechas.find(m => m.dorada);
        if (dorada) {
            // Keep the target at the scored position in flight. Resume its own clock.
            const dt = Math.max(0, Math.min(50, t - (dorada.last ?? t)));
            dorada.last = t;
            if (st.estado === "apuntando") dorada.ms = (dorada.ms || 0) + dt;
            dorada.x = Math.cos((dorada.ms || 0) / 1500) * 19;
            dorada.y = BOC.y + Math.sin((dorada.ms || 0) / 1500) * 8.5;
        }
        for (const c of st.clavados) dibujarTejo(g, cx + c.x, c.y, 2.5, .55, c.de === "rival");
        if (st.manoMarca && t - st.manoMarca.t0 < 1400 && Math.floor(t / 180) % 2) {
            g.strokeStyle = "rgb(255,236,120)";
            g.strokeRect(Math.round(cx + st.manoMarca.x) - 4, Math.round(st.manoMarca.y) - 3, 8, 6);
        }
        st.polvo = st.polvo.filter(p => t - p.t0 < 500);
        for (const p of st.polvo) {
            const k = (t - p.t0) / 1e3;
            g.fillStyle = `rgba(150,128,104,${1 - k * 2})`;
            g.fillRect(Math.round(cx + p.x + p.vx * k), Math.round(p.y + p.vy * k + 60 * k * k), 1, 1);
        }
        for (const m of st.mechas) if (m.viva) dibujarMecha(g, Math.round(cx + m.x), Math.round(m.y), m.dorada);
        if (st.explosion) {
            const k = (t - st.explosion.t0) / 700;
            if (k > 1) st.explosion = null; else {
                const ex = cx + st.explosion.x;
                const ey = st.explosion.y;
                const r = 6 + k * 26;
                g.fillStyle = `rgba(255,150,40,${(1 - k) * .85})`;
                g.beginPath();
                g.arc(ex, ey, r, 0, Math.PI * 2);
                g.fill();
                g.fillStyle = `rgba(255,236,150,${(1 - k) * .95})`;
                g.beginPath();
                g.arc(ex, ey, r * .6, 0, Math.PI * 2);
                g.fill();
                for (let i = 0; i < 24; i++) {
                    const a = i / 24 * Math.PI * 2 + i % 3;
                    const rr = r * (i % 2 ? 1.5 : 1.15);
                    g.fillStyle = i % 2 ? `rgba(255,220,90,${1 - k})` : `rgba(255,110,40,${1 - k})`;
                    g.fillRect(Math.round(ex + Math.cos(a) * rr), Math.round(ey + Math.sin(a) * rr * .8), 2, 2);
                }
                g.fillStyle = `rgba(210,206,200,${(1 - k) * .55})`;
                g.beginPath();
                g.arc(ex - 4, ey - k * 22, 4 + k * 12, 0, Math.PI * 2);
                g.arc(ex + 6, ey - k * 18, 3 + k * 9, 0, Math.PI * 2);
                g.fill();
                if (k < .15) {
                    g.fillStyle = "rgba(255,255,240,0.6)";
                    g.fillRect(-4, -4, W + 8, ALTO + 8);
                }
            }
        }
        if (st.vuelo) {
            const k = Math.min(1, (t - st.vuelo.t0) / 720);
            const suyo = !local && st.vuelo.de === "rival";
            const x0 = cx + (suyo ? rivalX() - 14 : MANO.x);
            const y0 = MANO.y;
            const x1 = cx + st.vuelo.hasta.x;
            const y1 = st.vuelo.hasta.y;
            const x = x0 + (x1 - x0) * k;
            const y = y0 + (y1 - y0) * k - Math.sin(Math.PI * k) * ARCO;
            dibujarTejo(g, x, y, 6 - 3.5 * k, .15 + .6 * Math.abs(Math.cos(k * 14)), suyo);
            if (k >= 1) aterrizar();
        }
        if (st.estado === "viendo" && t >= st.siguiente) despuesDeVer();
        if (st.estado === "apuntando") {
            const bx = W - 16;
            const by0 = 34;
            const bh = 80;
            g.fillStyle = "rgba(30,24,20,0.55)";
            g.fillRect(bx - 1, by0 - 1, 8, bh + 2);
            if (D.guia !== "nada") {
                const z0 = by0 + bh * (1 - Math.min(1, (FUERZA_JUSTA + D.pw) / 1.15));
                const z1 = by0 + bh * (1 - (FUERZA_JUSTA - D.pw) / 1.15);
                g.fillStyle = "rgba(90,200,110,0.75)";
                g.fillRect(bx, Math.round(z0), 6, Math.round(z1 - z0));
            }
            if (st.arrastre) {
                const {fuerza: fuerza, punteria: punteria} = lectura(st.arrastre);
                const h = Math.round(bh * Math.min(1, fuerza / 1.15));
                g.fillStyle = "rgb(246,200,40)";
                g.fillRect(bx, by0 + bh - h, 6, h);
                if (D.guia !== "nada") {
                    const z0 = by0 + bh * (1 - Math.min(1, (FUERZA_JUSTA + D.pw) / 1.15));
                    const z1 = by0 + bh * (1 - (FUERZA_JUSTA - D.pw) / 1.15);
                    g.strokeStyle = "rgb(90,220,120)";
                    g.strokeRect(bx - 1.5, Math.round(z0) - .5, 9, Math.round(z1 - z0) + 1);
                }
                {
                    const p = caida(fuerza, punteria + (D.guia === "todo" ? st.viento : 0), D.pw);
                    const hasta = D.guia === "todo" ? 12 : D.guia === "zona" ? 7 : 4;
                    const punto = k => [ cx + MANO.x + (p.x - MANO.x) * k, MANO.y + (p.y - MANO.y) * k - Math.sin(Math.PI * k) * ARCO ];
                    for (let i = 1; i < hasta; i++) {
                        const [x, y] = punto(i / 12);
                        g.fillStyle = "rgba(30,20,14,0.6)";
                        g.fillRect(Math.round(x), Math.round(y) + 1, 2, 2);
                        g.fillStyle = "rgb(255,250,236)";
                        g.fillRect(Math.round(x), Math.round(y), 2, 2);
                    }
                    if (D.guia === "todo") {
                        g.strokeStyle = "rgb(255,236,120)";
                        g.strokeRect(Math.round(cx + p.x) - 3.5, Math.round(p.y) - 2.5, 7, 5);
                    } else {
                        const [x1, y1] = punto((hasta - 1) / 12);
                        const [x0, y0] = punto((hasta - 2) / 12);
                        const a = Math.atan2(y1 - y0, x1 - x0);
                        g.fillStyle = "rgb(255,250,236)";
                        for (const da of [ -2.5, 2.5 ]) {
                            for (let r = 1; r <= 4; r++) g.fillRect(Math.round(x1 - Math.cos(a + da * .3) * r), Math.round(y1 - Math.sin(a + da * .3) * r), 2, 2);
                        }
                    }
                }
            }
        }
        {
            const d = t - (st.tiroRival || -1e9), feliz = t < (st.animoRival || 0), sr = d >= 0 && d < 360 ? Math.sin(Math.PI * d / 360) * 7 : feliz ? Math.abs(Math.sin(t / 110)) * 5 : 0;
            const x = cx + rivalX(), im = E.img(`npcs/npc_${st.rival}${feliz ? "_saludo" : ""}.png`);
            if (!local && E.listo(im)) {
                g.fillStyle = "rgba(0,0,0,.28)";
                g.fillRect(x - 15, PIE, 30, 2);
                g.drawImage(im, 0, 0, 80, 80, Math.round(x - 32), Math.round(PIE - 64 - sr), 64, 64);
            }
        }
        {
            const tira = st.arrastre && st.estado === "apuntando" ? lectura(st.arrastre) : null;
            const ladeo = tira ? Math.round(Math.max(-1.8, Math.min(1.8, tira.punteria)) * 2) : 0;
            const agacha = tira ? Math.round(Math.min(1, tira.fuerza) * 3) : 0;
            const dt = t - tiroPj;
            const salto = dt >= 0 && dt < 360 ? Math.round(Math.sin(Math.PI * dt / 360) * 6) : 0;
            E.mascotaEn(g, {
                cara: caraPj,
                x: cx + PJ_X + ladeo,
                pie: PIE + agacha,
                salto: salto
            });
            if (st.estado === "apuntando") dibujarTejo(g, cx + MANO.x + ladeo, MANO.y + agacha * 2 + (tira ? 0 : Math.floor(t / 400) % 2), 4);
        }
        g.setTransform(1, 0, 0, 1, 0, 0);
    }
    requestAnimationFrame(cuadro);
    hud();
    function terminar() {
        if (!st.vivo) return;
        st.vivo = false;
        st.estado = "fin";
        pausa.destruir();
        window.removeEventListener("resize", L.medir);
        const record = leerRecordTejo(dif);
        const nuevoRecord = !local && st.puntos > record;
        if (nuevoRecord) guardarRecordDe(CLAVE, dif, st.puntos);
        alTerminar({
            puntos: st.puntos,
            mechas: st.mechasRotas,
            embocinadas: st.embocinadas,
            rival: st.rival,
            local, gold:st.gold||0, nombreRival: RIV.nombre,
            puntosRival: st.puntosRival,
            gano: st.ronda > RONDAS && st.puntos > st.puntosRival,
            completo: st.ronda > RONDAS,
            frase: st.puntos > st.puntosRival ? RIV.pierde : RIV.gana,
            manos: st.manos || 0,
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
            window.removeEventListener("resize", L.medir);
        },
        _pausado: () => pausa.pausado(),
        _lanzar: (fuerza, punteria, exacto = true) => {
            if (exacto) st.viento = 0;
            lanzar(fuerza, punteria, {
                exacto: exacto
            });
        },
        _estado: () => ({
            estado: st.estado,
            quedan: st.quedan,
            puntos: st.puntos,
            mechas: st.mechasRotas,
            embocinadas: st.embocinadas,
            viento: st.viento,
            ronda: st.ronda,
            turno: st.turno,
            puntosRival: st.puntosRival,
            manos: st.manos || 0
        })
    };
}