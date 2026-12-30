import { selectorJuego } from "./juegoComun.js";
import * as E from "./fiesta_escena.js";

import { leerRecordDe, guardarRecordDe, leerDificultadDe, htmlDificultad, cablearDificultad, lienzoPixel, flotante, HTML_VOLVER, cablearVolver, crearPausa, blindarToques } from "./juegoComun.js";

const CLAVE = "baozi_record_rana";

const ALTO = 144;

const FICHAS = 10;

const PUNTOS_RANA = 100;

const SUP = {
    y0: 55,
    y1: 87,
    hb: 46,
    hf: 62
};

const vDe = y => (y - SUP.y0) / (SUP.y1 - SUP.y0);

const anchoEn = y => SUP.hb + (SUP.hf - SUP.hb) * Math.max(0, Math.min(1, vDe(y)));

export const HUECOS = [ [ -37.63, 59.48, 4.6, 15, "hueco" ], [ -21.71, 59.48, 4.6, 25, "hueco" ], [ 21.71, 59.48, 4.6, 25, "hueco" ], [ 37.63, 59.48, 4.6, 15, "hueco" ], [ -42.12, 71, 5.1, 10, "hueco" ], [ -22.68, 71, 5.1, 30, "puente" ], [ 0, 71, 5.1, 50, "molinillo" ], [ 22.68, 71, 5.1, 30, "puente" ], [ 42.12, 71, 5.1, 10, "hueco" ], [ -46.61, 82.52, 5.6, 5, "hueco" ], [ -23.9, 82.52, 5.6, 10, "hueco" ], [ 0, 82.52, 5.6, 20, "hueco" ], [ 23.9, 82.52, 5.6, 10, "hueco" ], [ 46.61, 82.52, 5.6, 5, "hueco" ] ];

const RANA = {
    x: 0,
    y0: 38,
    y1: 61,
    rx: 12,
    img: {
        x: -14,
        y: 36
    }
};

const BOCA = {
    x: 0,
    y: 48,
    pantallaY: 48
};

const enLaRana = (x, y) => Math.abs(x - RANA.x) <= RANA.rx && y >= RANA.y0 && y <= RANA.y1;

const MOLINILLO = {
    x: 0,
    y: 61
};

export const DIFICULTADES_RANA = {
    easy: {
        pw: .17,
        ruido: .05,
        lejos: 2,
        boca: 4.6,
        guia: "todo",
        abreCierra: false
    },
    normal: {
        pw: .12,
        ruido: .08,
        lejos: .9,
        boca: 3.6,
        guia: "zona",
        abreCierra: false
    },
    hard: {
        pw: .09,
        ruido: .1,
        lejos: .5,
        boca: 3,
        guia: "nada",
        abreCierra: true
    }
};

const FUERZA_JUSTA = .6;

const pjX = W => -Math.min(98, Math.round(W / 2) - 36);

const PIE = ALTO - 5;

const manoDe = W => ({
    x: pjX(W) + 26,
    y: PIE - 30
});

const ARCO = 34;

export const leerRecordRana = (dif = null) => leerRecordDe(CLAVE, dif);

export function caida(fuerza, punteria, pw) {
    const fy = (FUERZA_JUSTA - fuerza) / pw;
    const y = (SUP.y0 + SUP.y1) / 2 + fy * ((SUP.y1 - SUP.y0) / 2);
    return {
        x: punteria * anchoEn(y),
        y: y
    };
}

export function huecoEn(x, y, holgura = 1) {
    for (let i = 0; i < HUECOS.length; i++) {
        const [hx, hy, r] = HUECOS[i];
        if (((x - hx) / (r * holgura)) ** 2 + ((y - hy) / (r * .55 * holgura)) ** 2 <= 1) return i;
    }
    return -1;
}

const enLaMesa = (x, y) => y >= SUP.y0 - .5 && y <= SUP.y1 + .5 && Math.abs(x) <= anchoEn(y) + .5;

export function resolver(x, y, {boca: boca = 3.6, bocaAbierta: bocaAbierta = true, azar: azar = Math.random} = {}) {
    const camino = [ [ x, y ] ];
    let rebote = false;
    if (enLaRana(x, y)) {
        if (bocaAbierta && Math.hypot((x - BOCA.x) / boca, (y - BOCA.y) / (boca * .75)) <= 1) {
            return {
                tipo: "rana",
                puntos: PUNTOS_RANA,
                hueco: -1,
                camino: camino,
                rebote: false
            };
        }
        rebote = true;
        x = x + (x >= 0 ? 1 : -1) * (5 + azar() * 9);
        y = RANA.y1 + 3 + azar() * 7;
        camino.push([ x, y ]);
    }
    if (!enLaMesa(x, y)) return {
        tipo: "fuera",
        puntos: 0,
        hueco: -1,
        camino: camino,
        rebote: rebote
    };
    let h = huecoEn(x, y);
    if (h >= 0) return {
        tipo: HUECOS[h][4],
        puntos: HUECOS[h][3],
        hueco: h,
        camino: camino,
        rebote: rebote
    };
    const dy = 2 + azar() * 4.5;
    const dx = (azar() * 2 - 1) * 2;
    const pasos = 10;
    for (let k = 1; k <= pasos; k++) {
        const px = x + dx * k / pasos;
        const py = y + dy * k / pasos;
        if (!enLaMesa(px, py)) {
            camino.push([ px, py ]);
            return {
                tipo: "fuera",
                puntos: 0,
                hueco: -1,
                camino: camino,
                rebote: rebote,
                resbalo: true
            };
        }
        h = huecoEn(px, py, .85);
        if (h >= 0) {
            camino.push([ HUECOS[h][0], HUECOS[h][1] ]);
            return {
                tipo: HUECOS[h][4],
                puntos: HUECOS[h][3],
                hueco: h,
                camino: camino,
                rebote: rebote,
                resbalo: true
            };
        }
    }
    camino.push([ x + dx, y + dy ]);
    return {
        tipo: "mesa",
        puntos: 0,
        hueco: -1,
        camino: camino,
        rebote: rebote
    };
}

export const bocaAbiertaEn = t => t % 2600 < 1700;

export function iniciarRana(contenedor, opts) {
    const {sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultadDe(CLAVE);
    let D = DIFICULTADES_RANA[dif];
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-tejo pantalla-rana" id="area-rana">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip tejo-chip-tejos" id="rana-fichas"></span>\n        <span class="juego-chip" id="rana-puntos">0 pts</span>\n        <span class="rana-racha" id="rana-racha"></span>\n      </div>\n      <div class="juego-record" id="rana-record">RANA</div>\n      <div class="juego-cielo" id="rana-capa"></div>\n      <div class="pista-minijuego" id="rana-pista">The frog's mouth is worth 100 · the shining hole pays ×3 · 3 in a row make the frog hungry!</div>\n      ${htmlDificultad("RANA", CLAVE, dif, " pts")}\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-rana");
    blindarToques(area);
    const L = lienzoPixel(area, ALTO, "juego-lienzo tejo-lienzo", 220);
    area.insertBefore(L.lienzo, area.firstChild);
    const capa = $("rana-capa");
    const st = {
        estado: "eligiendo",
        quedan: FICHAS,
        puntos: 0,
        ranas: 0,
        enHuecos: 0,
        vuelo: null,
        arrastre: null,
        quietas: [],
        brillo: null,
        saltoRana: -1e9,
        giro: 0,
        giroVel: .004,
        dorado: -1,
        doradas: 0,
        racha: 0,
        hambre: false,
        vivo: true
    };
    const pausa = crearPausa(area, {
        activa: () => st.vivo && (st.estado === "apuntando" || st.estado === "volando" || st.estado === "viendo")
    });
    const reloj = () => pausa.ahora();
    let local=false, precision=false, p2=false, table=0, targetHits=0;
    const scores=[0,0], streaks=[0,0];
    const tables=["Cantina","Jade","Feria","Guatapé","Antique"];
    selectorJuego(area,"Play",["Classic","Precision","Two players"],i=>{local=i===2;precision=i===1});
    selectorJuego(area,"Table",tables,i=>{table=i});
    let caraPj = "feliz";
    let tiroPj = -1e9;
    function hud() {
        $("rana-fichas").innerHTML = `${'<i class="tejo-ficha rana-ficha"></i>'.repeat(Math.max(0, st.quedan))}`;
        $("rana-puntos").textContent = local ? `${p2?"":"♥ "}P1 ${scores[0]} · ${p2?"♥ ":""}P2 ${scores[1]}` :
            precision ? `Targets ${targetHits}/3 · ${st.puntos} pts` : `${st.puntos} pts`;
        $("rana-racha").innerHTML = st.hambre ? "<b>HUNGRY FROG!</b>" : [ 1, 2, 3 ].map(k => `<i class="${k <= st.racha ? "on" : ""}"></i>`).join("");
    }
    function nuevoTiro() {
        st.estado = "apuntando";
        st.quietas = st.quietas.slice(-3);
        {
            const pools=[null,[1,2,5,7,11],[0,3,4,8,9,13],[1,2,4,8,10,12],[0,3,5,7,11]];
            const l = HUECOS.map((h, i) => i).filter(i => i !== st.dorado && HUECOS[i][3] <= 30 && (!pools[table]||pools[table].includes(i)));
            st.dorado = l[Math.floor(Math.random() * l.length)];
        }
        if (st.quedan === 1) flotante(capa, "LAST DISC · DOUBLE!", 50, 24, "oro");
        caraPj = "feliz";
        hud();
    }
    cablearDificultad(contenedor, CLAVE, d => {
        dif = d;
        D = DIFICULTADES_RANA[dif];
        fondoC=null;
        st.goldRound=!local&&!precision && Math.random()<.08;
        if(st.goldRound)flotante(capa,"GOLDEN FROG · DOUBLE MOUTH",50,28,"oro");
        $("rana-record").textContent = `${dif.toUpperCase()} · BEST ${leerRecordRana(dif)} pts`;
        sonar("tocar");
        nuevoTiro();
        setTimeout(() => {
            const p = $("rana-pista");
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
        const punteria = Math.max(-1.6, Math.min(1.6, -(a.x - a.x0) / (r.width * .11)));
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
        caraPj = "curioso";
    });
    area.addEventListener("pointermove", e => {
        if (!st.arrastre || e.pointerId !== st.arrastre.id) return;
        st.arrastre.x = e.clientX;
        st.arrastre.y = e.clientY;
    });
    area.addEventListener("pointerup", e => {
        if (!st.arrastre || e.pointerId !== st.arrastre.id) return;
        const a = st.arrastre;
        st.arrastre = null;
        if (st.estado !== "apuntando") return;
        const {fuerza: fuerza, punteria: punteria} = lectura(a);
        if (fuerza < .12) {
            caraPj = "feliz";
            return;
        }
        lanzar(fuerza, punteria);
    });
    area.addEventListener("pointercancel", e => {
        if (st.arrastre && e.pointerId === st.arrastre.id) st.arrastre = null;
    });
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / .75;
    function lanzar(fuerza, punteria, {exacto: exacto = false} = {}) {
        if (st.estado !== "apuntando") return;
        const apunta = caida(fuerza, punteria, D.pw);
        const lejos = Math.max(0, Math.min(1.2, (71 - apunta.y) / 23));
        const desvio = exacto ? 0 : D.ruido * (1 + (D.lejos || 0) * lejos);
        const f = fuerza + gauss() * desvio * D.pw;
        const p = punteria + gauss() * desvio;
        const hasta = caida(f, p, D.pw);
        const t = reloj();
        if(!local) st.quedan -= 1;
        st.vuelo = {
            t0: t,
            hasta: hasta,
            dur: 640
        };
        st.estado = "volando";
        tiroPj = t;
        sonar("tocar");
        vibrar(10);
        hud();
    }
    function llegar() {
        const {hasta: hasta} = st.vuelo;
        const t = reloj();
        const res = resolver(hasta.x, hasta.y, {
            boca: D.boca * (st.hambre ? 2 : 1),
            bocaAbierta: st.hambre || !D.abreCierra || bocaAbiertaEn(t)
        });
        st.vuelo = null;
        st.anim = {
            t0: t,
            res: res
        };
        if (res.tipo === "rana") {
            st.saltoRana = t;
            sonar("rana");
            vibrar([ 30, 40, 60 ]);
        } else if (res.rebote) sonar("ficha"); else if (res.tipo !== "fuera") sonar("ficha");
        st.estado = "viendo";
    }
    function asentar() {
        const {res: res} = st.anim;
        const t = reloj();
        st.anim = null;
        const W = L.W;
        const fin = res.camino[res.camino.length - 1];
        const xPct = (W / 2 + fin[0]) / W * 100;
        const yPct = (res.tipo === "rana" ? BOCA.pantallaY : fin[1]) / ALTO * 100;
        const oro = res.hueco >= 0 && res.hueco === st.dorado, doble = st.quedan === (local?1:0);
        res.puntos *= (oro ? 3 : 1) * (doble ? 2 : 1);
        if (oro) {st.doradas += 1;targetHits++}
        if(st.goldRound && res.tipo==="rana") res.puntos*=2;
        if(precision && !oro) res.puntos=0;
        scores[+p2]+=res.puntos;
        st.puntos += res.puntos;
        if (st.hambre) {
            st.hambre = false;
            st.racha = 0;
        } else if (res.puntos) {
            st.racha += 1;
            if (st.racha >= 3) {
                st.hambre = true;
                st.saltoRana = t;
                sonar("poder");
            }
        } else st.racha = 0;
        if (res.tipo === "rana") st.ranas += 1;
        if (res.hueco >= 0) {
            st.enHuecos += 1;
            st.brillo = {
                hueco: res.hueco,
                t0: t
            };
            if (res.tipo === "molinillo") st.giroVel = .03;
            sonar(res.puntos >= 30 ? "moneda" : "tejo");
        }
        if (res.tipo === "mesa") st.quietas.push({
            x: fin[0],
            y: fin[1],
            t0: t
        });
        const textos = {
            rana: `+${res.puntos} ¡RANA!`,
            molinillo: `+${res.puntos} Molinillo!`,
            puente: `+${res.puntos} Puente!`,
            hueco: oro ? `+${res.puntos} SHINY!` : `+${res.puntos}`,
            mesa: "On the table",
            fuera: "Off the table!"
        };
        flotante(capa, textos[res.tipo], xPct, Math.max(12, yPct - 12), res.puntos >= 30 ? "oro" : res.puntos ? "" : "mal");
        if (res.puntos >= 30) caraPj = "euforico"; else if (res.puntos > 0) caraPj = "feliz"; else caraPj = "triste";
        if (res.puntos === 0) sonar("no");
        hud();
        st.siguiente = t + (res.tipo === "rana" ? 1300 : 750);
    }
    let fondoC = null;
    let fondoListo = false;
    function fondo(W) {
        const f = E.img("juegos/rana_fondo.png");
        const m = E.img("juegos/rana_mesa.png");
        const horaV = document.documentElement.dataset.momento || "atardecer";
        const vent = horaV === "atardecer" ? null : E.img(`juegos/tejo_ventana_${horaV}.png`);
        const ok = E.listo(f) && E.listo(m) && (!vent || E.listo(vent));
        if (fondoC && fondoC.width === W && fondoListo === ok) return fondoC;
        fondoListo = ok;
        fondoC = document.createElement("canvas");
        fondoC.width = W;
        fondoC.height = ALTO;
        const g = fondoC.getContext("2d");
        const cx = Math.round(W / 2);
        if (E.listo(f)) g.drawImage(f, cx - 210, 0); else {
            g.fillStyle = "rgb(150,140,128)";
            g.fillRect(0, 0, W, ALTO);
        }
        if (vent && E.listo(vent)) g.drawImage(vent, cx - 176, 13);
        if (E.listo(m)) {
            g.drawImage(m, cx-70,40);
            if(table){
                const col=["","#24776a","#9e3f32","#245783","#603b32"][table];
                const trim=["","#9aeaca","#ffc047","#fff0ae","#d0a064"][table];
                g.save();g.globalCompositeOperation="source-atop";
                for(const side of [-1,1]) {
                    for(let y=55;y<88;y++){
                        const x=cx+side*Math.round(anchoEn(y)+2);
                        g.fillStyle=col;g.fillRect(x-2,y,5,1);
                        if(y%6===0){g.fillStyle=trim;g.fillRect(x-1,y,2,2)}
                    }
                }
                g.fillStyle=col;g.fillRect(cx-62,90,124,6);
                for(let j=-57;j<=57;j+=8){
                    g.fillStyle=trim;g.fillRect(cx+j,92,3,2);
                    if(table===3){g.fillStyle="#db653e";g.fillRect(cx+j+4,91,2,4)}
                }
                g.restore();
            }
        }
        return fondoC;
    }
    function dibujarFicha(g, x, y, r = 2.6, giro = .55) {
        const rx = Math.max(1, r);
        const ry = Math.max(.8, r * giro);
        g.fillStyle = "rgb(84,54,24)";
        g.beginPath();
        g.ellipse(Math.round(x), Math.round(y), rx + 1, ry + 1, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = ["#ecbe54","#8fe2bf","#ef7d55","#9ad6fb","#c08358"][table];
        g.beginPath();
        g.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        if (r > 1.6) {
            g.fillStyle = "rgb(255,236,160)";
            g.fillRect(Math.round(x - rx * .5), Math.round(y - ry * .5), Math.max(1, Math.round(rx * .6)), 1);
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
        const MANO = manoDe(W);
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.drawImage(fondo(W), 0, 0);
        if (st.dorado >= 0 && st.estado !== "eligiendo" && !(st.anim || st.estado === "viendo" && !st.vuelo)) {
            const [hx, hy, r] = HUECOS[st.dorado], p = 1.5 + Math.sin(t / 170);
            g.strokeStyle = "rgba(255,226,110,.95)";
            g.lineWidth = 1;
            g.beginPath();
            g.ellipse(cx + hx, hy, r + p, r * .55 + p * .7, 0, 0, Math.PI * 2);
            g.stroke();
            g.fillStyle = "rgba(255,216,90,.4)";
            g.beginPath();
            g.ellipse(cx + hx, hy, r + 1, r * .55 + .6, 0, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = "rgb(255,250,220)";
            const q = t / 260 + hx;
            g.fillRect(Math.round(cx + hx + Math.cos(q) * (r + 3)), Math.round(hy + Math.sin(q) * (r * .55 + 3)), 1, 1);
            const X = Math.round(cx + hx) - 4, Y = Math.round(hy - r * .55 - 9 - Math.floor(t / 300) % 2);
            for (const [a, b] of [ [ 0, 2 ], [ 2, 2 ], [ 1, 3 ], [ 0, 4 ], [ 2, 4 ], [ 5, 0 ], [ 6, 0 ], [ 7, 0 ], [ 8, 1 ], [ 6, 2 ], [ 7, 2 ], [ 8, 3 ], [ 5, 4 ], [ 6, 4 ], [ 7, 4 ] ]) {
                g.fillStyle = "rgb(70,34,10)";
                g.fillRect(X + a + 1, Y + b + 1, 1, 1);
                g.fillStyle = "rgb(255,232,130)";
                g.fillRect(X + a, Y + b, 1, 1);
            }
        }
        if (st.brillo && t - st.brillo.t0 < 900) {
            const [hx, hy, r] = HUECOS[st.brillo.hueco];
            const a = 1 - (t - st.brillo.t0) / 900;
            g.fillStyle = `rgba(255,236,150,${(a * .8).toFixed(2)})`;
            g.beginPath();
            g.ellipse(cx + hx, hy, r + 2, r * .55 + 1.5, 0, 0, Math.PI * 2);
            g.fill();
        }
        for (const q of st.quietas) dibujarFicha(g, cx + q.x, q.y, 2.4);
        st.giro += st.giroVel * 16;
        st.giroVel = Math.max(.004, st.giroVel * .985);
        {
            const mx = cx + MOLINILLO.x;
            const my = MOLINILLO.y;
            for (let k = 0; k < 2; k++) {
                const a = st.giro + k * Math.PI;
                const ex = Math.cos(a) * 6;
                g.fillStyle = Math.sin(a) > 0 ? "rgb(255,232,150)" : "rgb(196,142,52)";
                const x0 = Math.min(mx, mx + ex);
                g.fillRect(Math.round(x0), my - 1, Math.max(1, Math.round(Math.abs(ex))), 2);
            }
            g.fillStyle = "rgb(140,94,34)";
            g.fillRect(mx, my - 1, 1, 2);
        }
        {
            const abierta = st.hambre || !D.abreCierra || st.estado === "eligiendo" || bocaAbiertaEn(t);
            const ds = t - st.saltoRana;
            const salto = ds >= 0 && ds < 500 ? Math.round(Math.sin(Math.PI * ds / 500) * 5) : 0;
            if (st.hambre) {
                g.strokeStyle = `rgba(255,120,150,${(.55 + .4 * Math.sin(t / 130)).toFixed(2)})`;
                g.beginPath();
                g.ellipse(cx + BOCA.x, BOCA.y, D.boca * 2 + 1, D.boca * 1.5 + 1, 0, 0, Math.PI * 2);
                g.stroke();
            }
            E.poner(g, abierta ? "juegos/rana_rana.png" : "juegos/rana_rana_cerrada.png", cx + RANA.img.x, RANA.img.y - salto);
            if(st.goldRound || table) {
                const y=RANA.img.y-salto;
                g.fillStyle=st.goldRound?"#ffc435":["","#60c2a7","#da4843","#509dde","#ae7746"][table];
                g.fillRect(cx-5,y,11,3);
                for(const dx of [-5,0,5])g.fillRect(cx+dx,y-2,1,3);
                g.fillStyle="#fff5ac";g.fillRect(cx,y,2,2);
            }
            if (st.hambre) {
                g.fillStyle = `rgba(255,90,130,${(.35 + .25 * Math.sin(t / 130)).toFixed(2)})`;
                g.beginPath();
                g.ellipse(cx + BOCA.x, BOCA.y, D.boca * 2, D.boca * 1.5, 0, 0, Math.PI * 2);
                g.fill();
            }
            if (salto) {
                g.fillStyle = "rgba(255,240,170,0.5)";
                g.beginPath();
                g.arc(cx, BOCA.pantallaY - salto, 9, 0, Math.PI * 2);
                g.fill();
            }
        }
        if (st.vuelo) {
            const v = st.vuelo;
            const k = Math.min(1, (t - v.t0) / v.dur);
            const x1 = cx + v.hasta.x;
            const y1 = v.hasta.y;
            const x = cx + MANO.x + (x1 - cx - MANO.x) * k;
            const y = MANO.y + (y1 - MANO.y) * k - Math.sin(Math.PI * k) * ARCO;
            dibujarFicha(g, x, y, 3.4 - 1.2 * k, .2 + .5 * Math.abs(Math.cos(k * 12)));
            if (k >= 1) llegar();
        }
        if (st.anim) {
            const {res: res, t0: t0} = st.anim;
            const dur = res.tipo === "rana" ? 380 : res.rebote ? 520 : 360;
            const k = Math.min(1, (t - t0) / dur);
            if (res.tipo === "rana") {
                dibujarFicha(g, cx + BOCA.x, BOCA.pantallaY + 1, 2.4 * (1 - k), .55);
            } else {
                const c = res.camino;
                const n = c.length - 1;
                const tramo = Math.min(n - 1, Math.floor(k * n));
                const kk = n ? k * n - tramo : 1;
                const [ax, ay] = c[Math.max(0, tramo)];
                const [bx, by] = c[Math.min(n, tramo + 1)];
                let x = ax + (bx - ax) * kk;
                let y = ay + (by - ay) * kk;
                if (res.rebote && tramo === 0) y -= Math.sin(Math.PI * kk) * 7;
                if (res.tipo === "fuera" && k > .7) y += (k - .7) * 30;
                const r = res.hueco >= 0 && k > .8 ? 2.4 * (1 - (k - .8) * 5) : 2.4;
                if (r > .4) dibujarFicha(g, cx + x, y, r);
            }
            if (k >= 1) asentar();
        }
        if (st.estado === "viendo" && !st.anim && !st.vuelo && t >= st.siguiente) {
            if(local){
                streaks[+p2]=st.racha;
                p2=!p2;
                st.racha=streaks[+p2];st.hambre=st.racha>=3;
                if(!p2) st.quedan--;
                if(st.quedan>0)flotante(capa,p2?"P2 · Your disc":"P1 · Your disc",50,24,"oro");
            }
            if (st.quedan <= 0) terminar(); else nuevoTiro();
        }
        if (st.estado === "apuntando") {
            const bx = W - 16;
            const by0 = 34;
            const bh = 80;
            g.fillStyle = "rgba(30,24,20,0.55)";
            g.fillRect(bx - 1, by0 - 1, 8, bh + 2);
            const z0 = by0 + bh * (1 - Math.min(1, (FUERZA_JUSTA + D.pw) / 1.15));
            const z1 = by0 + bh * (1 - (FUERZA_JUSTA - D.pw) / 1.15);
            if (D.guia !== "nada") {
                g.fillStyle = "rgba(90,200,110,0.75)";
                g.fillRect(bx, Math.round(z0), 6, Math.round(z1 - z0));
            }
            if (st.arrastre) {
                const {fuerza: fuerza, punteria: punteria} = lectura(st.arrastre);
                const h = Math.round(bh * Math.min(1, fuerza / 1.15));
                g.fillStyle = "rgb(246,200,40)";
                g.fillRect(bx, by0 + bh - h, 6, h);
                const p = caida(fuerza, punteria, D.pw);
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
                }
            }
        }
        {
            const tira = st.arrastre && st.estado === "apuntando" ? lectura(st.arrastre) : null;
            const ladeo = tira ? Math.round(tira.punteria * 2) : 0;
            const agacha = tira ? Math.round(Math.min(1, tira.fuerza) * 3) : 0;
            const dt = t - tiroPj;
            const salto = dt >= 0 && dt < 340 ? Math.round(Math.sin(Math.PI * dt / 340) * 5) : 0;
            E.mascotaEn(g, {
                cara: caraPj,
                x: cx + pjX(W) + ladeo,
                pie: PIE + agacha,
                salto: salto
            });
            if (st.estado === "apuntando") dibujarFicha(g, cx + MANO.x + ladeo, MANO.y + agacha * 2 + (tira ? 0 : Math.floor(t / 400) % 2), 3);
        }
    }
    requestAnimationFrame(cuadro);
    hud();
    function terminar() {
        if (!st.vivo) return;
        st.vivo = false;
        st.estado = "fin";
        pausa.destruir();
        window.removeEventListener("resize", L.medir);
        const record = leerRecordRana(dif);
        const nuevoRecord = !local && !precision && st.puntos > record;
        if (nuevoRecord) guardarRecordDe(CLAVE, dif, st.puntos);
        alTerminar({
            local,scores,precision:precision?targetHits:0,precisionMode:precision,gold:st.goldRound && st.ranas ? 1:0,
            puntos: st.puntos,
            ranas: st.ranas,
            huecos: st.enHuecos,
            doradas: st.doradas,
            completo: st.quedan <= 0,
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
        _lanzar: (fuerza, punteria, exacto = true) => lanzar(fuerza, punteria, {
            exacto: exacto
        }),
        _estado: () => ({
            estado: st.estado,
            quedan: st.quedan,
            local,scores,precision:precision?targetHits:0,precisionMode:precision,gold:st.goldRound && st.ranas ? 1:0,
            puntos: st.puntos,
            ranas: st.ranas,
            huecos: st.enHuecos
        })
    };
}