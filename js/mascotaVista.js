import { MASCOTAS, COSITAS, NOMBRE_COSITA, PRECIO_PIEL, cuadroDe, cuadroPiel, tira, vistaMascota } from "./mascotas.js";

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const uno = l => l[Math.floor(Math.random() * l.length)];

const lim = (v, a, b) => Math.max(a, Math.min(b, v));

const LUZ = {
    dia: null,
    tarde: [ 255, 232, 214 ],
    noche: [ 184, 188, 232 ]
};

const HERRAMIENTAS = [ [ "mimo", "mano", "Pet" ], [ "comida", "", "Feed" ], [ "bano", "esponja", "Bath" ], [ "juego", "", "Play" ], [ "truco", "truco", "Trick" ], [ "moda", "moda", "Looks" ] ];

const AYUDA = {
    mimo: "Stroke with your finger ♥",
    comida: "Pick something to eat",
    bano: "Rub with the sponge",
    juego: "Tap where you want to throw it",
    vara: "Move your finger around"
};

const G = 150;

const CORAZON = [ "0110110", "1211111", "1111111", "0111110", "0011100", "0001000" ];

const imagenes = new Map;

const imagen = r => {
    if (!imagenes.has(r)) {
        const i = new Image;
        i.src = r;
        imagenes.set(r, i);
    }
    return imagenes.get(r);
};

const listo = i => i && i.complete && i.naturalWidth > 0;

export const momentoDe = (h = (new Date).getHours()) => h >= 19 || h < 5 ? "noche" : h >= 17 || h < 7 ? "tarde" : "dia";

export const cosita = (n, k = 2) => `<i class="mv-cosita" style="width:${16 * k}px;height:${16 * k}px;background-position:${-16 * k * COSITAS.indexOf(n)}px 0;background-size:${16 * k * COSITAS.length}px ${16 * k}px" aria-hidden="true"></i>`;

export function abrirMascota(o) {
    const {reg: reg, tienda: tienda, sonar: sonar, guardar: guardar} = o;
    let id = o.id, D = MASCOTAS[id];
    const momento = o.momento || momentoDe();
    const raiz = document.createElement("div");
    raiz.className = "mv";
    raiz.setAttribute("role", "dialog");
    raiz.setAttribute("aria-label", "Pet garden");
    raiz.innerHTML = `\n      <canvas class="mv-lienzo"></canvas>\n      <div class="mv-arriba"><button class="mv-salir" data-mv="salir" aria-label="Back">‹</button><div class="mv-placa"></div></div>\n      <div class="mv-dice" role="status"></div>\n      <div class="mv-lado"></div>\n      <div class="mv-bandeja"></div>\n      <div class="mv-panel papel" hidden></div>`;
    document.body.appendChild(raiz);
    const q = s => raiz.querySelector(s);
    const lienzo = q(".mv-lienzo"), pantalla = lienzo.getContext("2d");
    const C = document.createElement("canvas"), c = C.getContext("2d");
    let W = 200, H = 96, SUELO = 82, S = 4, vivo = true, antes = performance.now();
    let herr = "mimo", dedo = null, prueba = null, ultimaAccion = performance.now(), avisoHasta = 0;
    let cosa = null, vara = null, juguete = "bola", tina = 0, espuma = [], lavado = 0, enjuaga = false, cuenta = 0, pila = 0, frote = 0, mimoAcum = 0;
    const motas = [];
    const P = {
        x: 100,
        alt: 0,
        vy: 0,
        dir: 1,
        modo: "libre",
        meta: null,
        luego: null,
        feliz: 0,
        prox: 0,
        giro: 0,
        t0: 0,
        parpadeo: 2e3,
        duerme: false,
        x0: 100
    };
    const ambiente = Array.from({
        length: 12
    }, () => ({
        x: Math.random() * 240,
        y: Math.random() * 90,
        f: Math.random() * 6,
        v: 3 + Math.random() * 5
    }));
    const nombre = () => reg.nombre(id);
    const piel = () => prueba || reg.piel(id);
    const ancho = () => D.w;
    const vuela = () => id === "dragon";
    function medir() {
        const r = raiz.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
        const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
        const s = Math.max(1, Math.ceil(Math.max(h / 100, w / 240)));
        S = s / dpr;
        W = Math.ceil(w / s);
        H = Math.ceil(h / s);
        lienzo.width = w;
        lienzo.height = h;
        C.width = W;
        C.height = H;
        SUELO = H - 16;
        lienzo.dataset.s = s;
        P.x = lim(P.x, 24, W - 40);
    }
    medir();
    P.x = P.x0 = Math.round(W * .46);
    window.addEventListener("resize", medir);
    let relojDice = 0;
    function decir(t, ms = 2600) {
        const d = q(".mv-dice");
        d.textContent = t;
        d.classList.toggle("ve", !!t);
        clearTimeout(relojDice);
        if (t && ms) relojDice = setTimeout(() => vivo && ayuda(), ms);
    }
    function ayuda() {
        const t = herr === "juego" ? juguete === "vara" ? AYUDA.vara : AYUDA.juego : herr === "bano" && enjuaga ? "Now rinse it off ♥" : AYUDA[herr] || "";
        const d = q(".mv-dice");
        d.textContent = t;
        d.classList.toggle("ve", !!t && !q(".mv-panel").offsetParent);
    }
    function placa() {
        const n = reg.nivel(id), mias = o.mias();
        q(".mv-placa").innerHTML = `${mias.length > 1 ? `<button class="mv-otra" data-mv="antes" aria-label="Previous pet">‹</button>` : ""}<div class="mv-quien"><b>${esc(nombre())}</b><span class="mv-corazones" aria-label="Friendship ${n} of 5">${[ 1, 2, 3, 4, 5 ].map(k => `<i class="${k <= n ? "si" : ""}">${k === n + 1 ? `<em style="width:${Math.round(reg.avance(id) * 100)}%"></em>` : ""}</i>`).join("")}</span></div>${mias.length > 1 ? `<button class="mv-otra" data-mv="despues" aria-label="Next pet">›</button>` : ""}`;
    }
    function lado() {
        const icono = {
            comida: D.comidas[0],
            juego: D[juguete === "vara" ? "vara" : "bola"]
        };
        const deseo = reg.deseo(id);
        q(".mv-lado").innerHTML = HERRAMIENTAS.map(([h, i, t]) => {
            const cerrado = h === "truco" && reg.nivel(id) < 2;
            return `<button class="mv-h ${h === herr ? "puesta" : ""} ${cerrado ? "cerrado" : ""} ${deseo === h ? "deseo" : ""}" data-h="${h}" aria-label="${t}">${cosita(i || icono[h], 2)}<span>${cerrado ? "♥ 2" : t}</span></button>`;
        }).join("");
    }
    function bandeja() {
        const b = q(".mv-bandeja");
        let h = "";
        if (herr === "comida") h = D.comidas.map((x, i) => `<button data-comida="${x}">${cosita(x, 2)}<span>${NOMBRE_COSITA[x]}${i ? "" : " ♥"}</span></button>`).join("");
        if (herr === "juego") h = [ "bola", "vara" ].map(x => `<button class="${juguete === x ? "puesta" : ""}" data-juguete="${x}">${cosita(D[x], 2)}<span>${NOMBRE_COSITA[D[x]]}</span></button>`).join("");
        b.innerHTML = h;
        b.classList.toggle("ve", !!h);
    }
    function pintarTodo() {
        placa();
        lado();
        bandeja();
        ayuda();
    }
    function panel(abre) {
        const p = q(".mv-panel");
        p.hidden = !abre;
        raiz.classList.toggle("con-panel", !!abre);
        if (!abre) {
            prueba = null;
            return;
        }
        const v = p.querySelector(".mv-pieles"), y = v ? v.scrollTop : 0;
        const deLista = D.pieles.find(x => x.id === prueba);
        const mia = !deLista || reg.tienePiel(id, prueba), regalo = deLista && reg.esRegalo(id, prueba);
        p.innerHTML = `\n          <button class="boton-icono pv-cerrar" data-mv="cerrar-panel" aria-label="Close">✕</button>\n          <small class="pv-donde">Name</small>\n          <form class="mv-nombre"><input id="mv-nombre" maxlength="12" autocomplete="off" spellcheck="false" placeholder="${esc(D.especie)}" value="${esc(reg.nombre(id, ""))}" aria-label="Pet name" /><button class="boton chico" type="submit">Save</button></form>\n          <small class="pv-donde">Looks</small>\n          <div class="mv-pieles">${D.pieles.map(x => {
            const t = reg.tienePiel(id, x.id), esta = reg.piel(id) === x.id;
            return `<button class="mv-piel ${piel() === x.id ? "puesta" : ""} ${t ? "" : "falta"}" data-piel="${x.id}">${vistaMascota(id, x.id, 2)}<b>${x.nombre}</b><small>${esta ? "Wearing ✓" : t ? "Yours" : reg.esRegalo(id, x.id) ? "Gift at ♥ 5" : `<img src="assets/tienda/moneda.png" alt="" />${PRECIO_PIEL}`}</small></button>`;
        }).join("")}</div>\n          ${!mia ? `<button class="boton pv-comprar" data-mv="comprar-piel" ${regalo || tienda.monedas < PRECIO_PIEL ? "disabled" : ""}>${regalo ? "Reach 5 hearts together to get it" : tienda.monedas < PRECIO_PIEL ? `You need ${PRECIO_PIEL - tienda.monedas} more coins` : `Buy ${deLista.nombre} for ${PRECIO_PIEL}`}</button>` : ""}`;
        const v2 = p.querySelector(".mv-pieles");
        if (v2) v2.scrollTop = y;
        p.querySelector("form").addEventListener("submit", ev => {
            ev.preventDefault();
            const i = p.querySelector("input");
            reg.ficha(id).nombre = i.value.trim().slice(0, 12);
            i.blur();
            guardar();
            sonar("guardado");
            placa();
            feliz(1600, 3);
        });
    }
    function mota(k, x, y, m = {}) {
        if (motas.length < 160) motas.push({
            k: k,
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            g: 0,
            t: 0,
            dura: 1.1,
            ...m
        });
    }
    const cabeza = () => SUELO - P.alt - (listo(tira(id, piel())) ? altura() : 20);
    const ALTOS = {
        gato: 21,
        perro: 21,
        serpiente: 20,
        capibara: 18,
        cabra: 20,
        panda: 22,
        dragon: 25
    };
    const altura = () => P.duerme ? 11 : ALTOS[id] || 20;
    function feliz(ms = 1500, corazones = 1) {
        P.feliz = performance.now() + ms;
        for (let i = 0; i < corazones; i++) mota("corazon", P.x + (Math.random() - .5) * 18, cabeza() + 2 - Math.random() * 5, {
            vy: -12 - Math.random() * 6,
            vx: (Math.random() - .5) * 8,
            dura: 1.3 + Math.random() * .5,
            t: -i * .12
        });
    }
    function cuidado(que) {
        const r = reg.cuidar(id, que);
        if (r.deseado) {
            const n = o.ganar ? o.ganar(5) : 0;
            decir(`Just what ${nombre()} wanted! ♥${n ? ` +${n} coins` : ""}`, 3200);
            sonar("hito");
            for (let i = 0; i < 10; i++) mota("brillo", P.x + (Math.random() - .5) * 34, SUELO - P.alt - Math.random() * 30, {
                vy: -8,
                dura: 1 + Math.random()
            });
            lado();
        }
        if (r.subio) subir(r.subio);
        placa();
        guardar();
        return r;
    }
    function subir(n) {
        const nom = nombre();
        let t = {
            1: `You and ${nom} are friends now ♥`,
            2: `${nom} learned a trick: ${D.trucoNombre}!`,
            3: `${nom} trusts you so much ♥ +20 coins`,
            4: `${nom} thinks about you all day ♥ +30 coins`,
            5: `Best friends! New look: ${D.pieles[D.pieles.length - 1].nombre}`
        }[n];
        if (o.ganar && n === 3) o.ganar(20);
        if (o.ganar && n === 4) o.ganar(30);
        setTimeout(() => {
            if (!vivo) return;
            q(".mv-dice").classList.remove("ve");
            sonar("descubrimiento");
            feliz(3e3, 8);
            lado();
            const b = document.createElement("div");
            b.className = "mv-sube";
            b.innerHTML = `<b>${"♥".repeat(n)}</b><span>${esc(t)}</span>`;
            raiz.appendChild(b);
            setTimeout(() => b.remove(), 3400);
        }, 700);
    }
    function irA(x, luego = null, prisa = 1.6) {
        P.meta = lim(x, 18, W - 34);
        P.luego = luego;
        P.prisa = prisa;
        P.duerme = false;
    }
    function despertar() {
        ultimaAccion = performance.now();
        if (P.duerme) {
            P.duerme = false;
            P.modo = "libre";
            P.prox = performance.now() + 4e3;
        }
    }
    function mover(dt, ahora) {
        if (P.alt > 0 || P.vy) {
            if (!(vuela() && P.modo === "vuela")) {
                P.vy -= G * dt;
                P.alt += P.vy * dt;
                if (P.alt <= 0) {
                    P.alt = 0;
                    P.vy = 0;
                    if (P.modo === "salto") P.modo = "libre";
                }
            }
        }
        if (P.meta != null) {
            const d = P.meta - P.x, v = (18 + D.vel) * P.prisa * dt;
            if (Math.abs(d) > .5) P.dir = d < 0 ? -1 : 1;
            if (Math.abs(d) <= v) {
                P.x = P.meta;
                P.meta = null;
                const f = P.luego;
                P.luego = null;
                if (f) f();
            } else P.x += Math.sign(d) * v;
        } else if (P.modo === "libre" && !P.duerme && P.alt === 0 && !cosa && herr !== "bano" && !dedo && !raiz.classList.contains("con-panel")) {
            if (ahora > P.prox) {
                P.prox = ahora + 5e3 + Math.random() * 6e3;
                if (ahora - ultimaAccion > 45e3) {
                    P.duerme = true;
                    P.modo = "duerme";
                } else if (ahora - ultimaAccion > 4e3 && Math.random() < .6) irA(30 + Math.random() * (W - 90), null, .7);
            }
        }
        if (P.duerme && Math.random() < dt * .8) mota("zeta", P.x + 8 * P.dir, SUELO - 13, {
            vy: -7,
            vx: 4,
            dura: 1.8
        });
        moverCosa(dt, ahora);
        moverVara(dt, ahora);
        moverTruco(ahora);
        if (reg.brilla(id) && Math.random() < dt * .9) mota("brillo", P.x + (Math.random() - .5) * 24, SUELO - P.alt - 3 - Math.random() * 18, {
            dura: .7
        });
    }
    function dar(x) {
        if (cosa || P.modo === "truco") return;
        despertar();
        const lugar = lim(P.x + (P.x < W * .45 ? 26 : -26), 22, W - 46);
        cosa = {
            que: "comida",
            n: x,
            x: lugar,
            alt: 70,
            vy: 0,
            vx: 0,
            bocados: 0,
            r: 7
        };
        sonar("tocar");
        irA(lugar - Math.sign(lugar - P.x) * (ancho() / 2 + 4), () => {
            P.modo = "come";
            P.dir = Math.sign(lugar - P.x) || 1;
            P.t0 = performance.now() + 250;
        }, 1.3);
    }
    function comer(ahora) {
        if (P.modo !== "come" || !cosa) return;
        if (ahora < P.t0) return;
        P.t0 = ahora + 430;
        cosa.bocados++;
        sonar("comer");
        for (let i = 0; i < 5; i++) mota("miga", cosa.x + (Math.random() - .5) * 8, SUELO - 4, {
            vx: (Math.random() - .5) * 30,
            vy: -20 - Math.random() * 20,
            g: 110,
            dura: .6,
            c: uno([ "#fff3dc", "#e8b46c", "#c87848" ])
        });
        if (cosa.bocados < 4) return;
        const fav = cosa.n === D.comidas[0];
        cosa = null;
        P.modo = "libre";
        P.prox = ahora + 5e3;
        feliz(2200, fav ? 5 : 2);
        sonar("mimo");
        const r = cuidado("comida");
        if (!r.deseado) decir(fav ? `${NOMBRE_COSITA[D.comidas[0]]}! The favorite ♥` : uno([ "Yum!", "So good ♥", "All gone!" ]));
    }
    function lanzar(x, y) {
        if (cosa || P.modo === "truco") return;
        despertar();
        const de = W * .5, t = .95;
        cosa = {
            que: "bola",
            n: D.bola,
            x: de,
            alt: 2,
            r: 5,
            vx: (lim(x, 16, W - 40) - de) / t,
            vy: G * t / 2 + lim((SUELO - y) * .35, 0, 26),
            golpes: 0,
            giro: 0
        };
        P.modo = "corre";
        sonar("paso");
    }
    function moverCosa(dt, ahora) {
        if (P.modo === "come") return comer(ahora);
        if (!cosa) return;
        if (cosa.enBoca) {
            cosa.x = P.x + P.dir * (ancho() / 2 - 1);
            cosa.alt = P.alt + (id === "dragon" ? 9 : 6);
            return;
        }
        cosa.vy -= G * dt;
        cosa.alt += cosa.vy * dt;
        cosa.x += cosa.vx * dt;
        cosa.giro = (cosa.giro || 0) + cosa.vx * dt * .12;
        if (cosa.x < 8 || cosa.x > W - 8) {
            cosa.vx *= -.6;
            cosa.x = lim(cosa.x, 8, W - 8);
        }
        if (cosa.alt < 0) {
            cosa.alt = 0;
            if (cosa.vy < -24 && cosa.que === "bola") sonar("ficha");
            cosa.vy = cosa.vy < -22 ? -cosa.vy * .5 : 0;
            cosa.vx *= .72;
        }
        if (cosa.que !== "bola" || P.modo !== "corre") return;
        const d = cosa.x - P.x, v = (30 + D.vel * 1.9) * dt;
        if (Math.abs(d) > 4) {
            P.dir = d < 0 ? -1 : 1;
            P.x = lim(P.x + Math.sign(d) * Math.min(Math.abs(d), v), 14, W - 14);
        }
        P.corre = Math.abs(d) > 4;
        if (vuela()) P.alt += (lim(cosa.alt - 6, 0, 60) - P.alt) * Math.min(1, dt * 5);
        if (Math.abs(d) < ancho() / 2 + 3 && cosa.alt - P.alt < 14 && cosa.vy <= 0) atrapar();
    }
    function acierto(n = 2) {
        cuenta++;
        feliz(1400, n);
        const r = cuidado("juego");
        if (!r.deseado && !r.subio) decir(cuenta > 1 ? `×${cuenta}!` : uno([ "Got it!", "Good catch ♥" ]), 1300);
    }
    function atrapar() {
        sonar("atrapar");
        if (id === "capibara") {
            cosa = null;
            P.modo = "libre";
            pila++;
            acierto();
            if (pila > 5) {
                for (let i = 0; i < 5; i++) mota("cosa", P.x + 5 * P.dir, cabeza() - i * 6, {
                    n: "yuzu",
                    vx: (Math.random() - .5) * 70,
                    vy: -30 - Math.random() * 30,
                    g: 150,
                    dura: 1.6
                });
                pila = 0;
                decir("Five on the head! A new record ♥", 2600);
                sonar("hito");
            }
            return;
        }
        if ([ "gato", "serpiente", "cabra" ].includes(id) && cosa.golpes < 2) {
            cosa.golpes++;
            const alto = id === "cabra";
            cosa.vy = alto ? 95 : 48;
            cosa.vx = (alto ? 14 : 52) * (cosa.x > W * .75 ? -1 : cosa.x < W * .25 ? 1 : P.dir);
            if (id !== "serpiente") {
                P.alt = Math.max(P.alt, .1);
                P.vy = 34;
            }
            feliz(500, 1);
            return;
        }
        if (id === "perro" || id === "dragon") {
            cosa.enBoca = true;
            P.modo = "trae";
            irA(W * .5, () => {
                cosa = null;
                P.modo = "libre";
                P.alt = 0;
                acierto(3);
            }, 1.5);
            return;
        }
        cosa = null;
        P.modo = "libre";
        acierto(3);
        if (id === "panda") hacerTruco(true);
    }
    function moverVara(dt, ahora) {
        if (herr !== "juego" || juguete !== "vara") {
            vara = null;
            return;
        }
        if (!vara) vara = {
            x: W * .6,
            y: SUELO - 40,
            huye: 0
        };
        const tx = dedo ? dedo.x : W * .47 + Math.sin(ahora / 1500) * W * .25, ty = dedo ? Math.min(dedo.y, SUELO - 6) : SUELO - 34 + Math.sin(ahora / 640) * 14;
        const k = Math.min(1, dt * (ahora < vara.huye ? 2 : dedo ? 14 : 3));
        vara.x += (tx - vara.x) * k;
        vara.y += ((ahora < vara.huye ? 12 : ty) - vara.y) * k;
        if (P.modo === "truco") return;
        despertar();
        const d = vara.x - P.x, v = (26 + D.vel * 1.6) * dt, alto = SUELO - vara.y;
        P.corre = Math.abs(d) > 5 && ahora > vara.huye;
        if (P.corre) {
            P.dir = d < 0 ? -1 : 1;
            P.x = lim(P.x + Math.sign(d) * Math.min(Math.abs(d), v), 14, W - 14);
        }
        if (vuela()) {
            P.modo = "vuela";
            P.alt += (lim(alto - 14, 4, H - 30) - P.alt) * Math.min(1, dt * 2.6);
            if (Math.random() < dt * 9) mota("nubecita", P.x - P.dir * 12, SUELO - P.alt - 6, {
                dura: .8,
                vx: -P.dir * 5
            });
        } else if (P.alt === 0 && Math.abs(d) < 12 && alto > 20 && alto < 62 && ahora > vara.huye && ahora > (P.salto || 0)) {
            P.vy = Math.sqrt(2 * G * Math.max(6, alto - 15));
            P.alt = .1;
            P.salto = ahora + 1100;
            sonar("paso");
        }
        if (ahora > vara.huye && Math.hypot(d, SUELO - P.alt - 12 - vara.y) < 13) {
            vara.huye = ahora + 1100;
            sonar("atrapar");
            for (let i = 0; i < 6; i++) mota("brillo", vara.x + (Math.random() - .5) * 14, vara.y + (Math.random() - .5) * 14, {
                dura: .7
            });
            acierto();
        }
    }
    function frotar(x, y, dist) {
        const dx = (x - P.x) * P.dir, dy = SUELO - y;
        if (Math.abs(dx) > ancho() / 2 + 5 || dy < -4 || dy > altura() + 8) return;
        frote += dist;
        P.feliz = performance.now() + 500;
        if (!enjuaga) {
            if (frote > 7) {
                frote = 0;
                espuma.push({
                    dx: lim(dx + (Math.random() - .5) * 7, -ancho() / 2 + 2, ancho() / 2 - 2),
                    dy: lim(dy + (Math.random() - .5) * 6, 2, altura() - 1),
                    r: 2 + Math.floor(Math.random() * 3),
                    f: Math.random() * 6
                });
                if (espuma.length % 4 === 1) sonar("limpiar");
                if (Math.random() < .5) mota("burbuja", x, y, {
                    vy: -14,
                    vx: (Math.random() - .5) * 10,
                    dura: 1.6,
                    r: 1 + Math.floor(Math.random() * 3)
                });
                if (espuma.length >= 24) {
                    enjuaga = true;
                    decir("So foamy! Now rinse it off ♥", 0);
                    sonar("poder");
                }
            }
        }
    }
    function enjuagar(dt) {
        if (!enjuaga || !dedo) return;
        for (let i = 0; i < 3; i++) mota("gota", dedo.x - 5 + Math.random() * 10, dedo.y + 6, {
            vy: 60 + Math.random() * 30,
            vx: (Math.random() - .5) * 6,
            g: 60,
            dura: .7
        });
        lavado += dt;
        if (lavado > .045 && Math.abs(dedo.x - P.x) < ancho() / 2 + 8 && dedo.y < SUELO - 6) {
            lavado = 0;
            let k = -1, m = 1e9;
            espuma.forEach((e, i) => {
                const d = Math.abs(P.x + e.dx * P.dir - dedo.x) - e.dy * .4;
                if (d < m) m = d, k = i;
            });
            if (k >= 0) {
                const e = espuma.splice(k, 1)[0];
                mota("burbuja", P.x + e.dx * P.dir, SUELO - e.dy, {
                    vy: 16,
                    dura: .5,
                    r: 1
                });
                if (espuma.length % 5 === 0) sonar("beber");
            }
            if (!espuma.length) {
                enjuaga = false;
                P.modo = "sacude";
                P.t0 = performance.now();
                sonar("agitar");
                setTimeout(() => {
                    if (!vivo) return;
                    P.modo = "libre";
                    tina = 0;
                    feliz(2600, 5);
                    sonar("cristal");
                    for (let i = 0; i < 14; i++) mota("brillo", P.x + (Math.random() - .5) * 36, SUELO - Math.random() * 28, {
                        dura: .6 + Math.random() * 1.2,
                        t: -Math.random() * .6
                    });
                    const r = cuidado("bano");
                    if (!r.deseado) decir(`${nombre()} is squeaky clean ♥`);
                    elegir("mimo", true);
                }, 900);
            }
        }
    }
    function hacerTruco(gratis = false) {
        if (P.modo === "truco" || cosa) return;
        despertar();
        P.meta = null;
        P.modo = "truco";
        P.t0 = performance.now();
        P.xt = P.x;
        if (!gratis) sonar(D.truco === "zen" ? "campana" : D.truco === "nube" ? "poder" : "perfecto4");
    }
    function moverTruco(ahora) {
        if (P.modo !== "truco") return;
        const t = (ahora - P.t0) / 1e3, k = D.truco;
        const dur = {
            voltereta: .9,
            rodar: 1.3,
            baile: 2.6,
            zen: 3,
            salto: 1.7,
            nube: 3
        }[k];
        const u = Math.min(1, t / dur);
        P.giro = 0;
        if (k === "voltereta") {
            P.alt = Math.sin(u * Math.PI) * 30;
            P.giro = -P.dir * u * Math.PI * 2;
        } else if (k === "rodar") {
            P.giro = P.dir * u * Math.PI * 4;
            P.x = lim(P.xt + P.dir * Math.sin(u * Math.PI) * 34, 18, W - 34);
            P.alt = 2;
        } else if (k === "baile") {
            P.alt = Math.abs(Math.sin(t * 7)) * 3;
            P.dir = Math.floor(t * 2.4) % 2 ? 1 : -1;
            if (Math.random() < .06) mota("nota", P.x + (Math.random() - .5) * 26, SUELO - 24, {
                vy: -12,
                dura: 1.2
            });
        } else if (k === "zen") {
            P.alt = Math.sin(u * Math.PI) * 14;
            if (Math.random() < .12) mota("petalo", P.x + (Math.random() - .5) * 50, SUELO - 46, {
                vy: 14,
                vx: 6,
                dura: 2
            });
        } else if (k === "salto") {
            P.alt = Math.abs(Math.sin(u * Math.PI * 2)) * (u < .5 ? 24 : 46);
            P.x = lim(P.xt + P.dir * Math.sin(u * Math.PI) * 20, 18, W - 34);
        } else {
            const a = u * Math.PI * 4;
            P.alt = 26 * Math.sin(u * Math.PI) + 9 * Math.sin(a) * Math.sin(u * Math.PI);
            const nx = lim(P.xt + Math.sin(a) * 40, 18, W - 34);
            if (Math.abs(nx - P.x) > .05) P.dir = nx > P.x ? 1 : -1;
            P.x = nx;
            if (Math.random() < .3) mota("nubecita", P.x - P.dir * 10, SUELO - P.alt - 5, {
                dura: 1.1
            });
        }
        P.feliz = ahora + 200;
        if (u >= 1) {
            P.giro = 0;
            P.alt = 0;
            P.vy = 0;
            P.modo = "libre";
            P.prox = ahora + 4e3;
            feliz(1500, 4);
            sonar("mimo");
        }
    }
    const tenidos = new Map;
    function conLuz(sp, k) {
        const l = LUZ[momento];
        if (!l) return sp;
        if (!tenidos.has(k)) {
            const t = document.createElement("canvas");
            t.width = sp.width;
            t.height = sp.height;
            const x = t.getContext("2d");
            x.drawImage(sp, 0, 0);
            x.globalCompositeOperation = "multiply";
            x.fillStyle = `rgb(${l.join(",")})`;
            x.fillRect(0, 0, t.width, t.height);
            x.globalCompositeOperation = "destination-in";
            x.drawImage(sp, 0, 0);
            tenidos.set(k, t);
        }
        return tenidos.get(k);
    }
    function cos(n, x, y, giro = 0, escala = 1, corte = 0) {
        const i = imagen("assets/mascotas/cositas.png"), k = COSITAS.indexOf(n);
        if (!listo(i) || k < 0) return;
        c.save();
        c.translate(Math.round(x), Math.round(y));
        if (giro) c.rotate(Math.round(giro / (Math.PI / 4)) * Math.PI / 4);
        const w = 16 - corte;
        if (w > 0) c.drawImage(i, k * 16 + (P.dir > 0 ? corte : 0), 0, w, 16, (P.dir > 0 ? corte : 0) - 8, -8, w * escala, 16 * escala);
        c.restore();
    }
    const px = (x, y, w, h, k) => {
        c.fillStyle = k;
        c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function dibujarMascota(ahora) {
        const anda = P.meta != null || P.corre && (P.modo === "corre" || vara) || P.modo === "vuela" || P.modo === "truco" && (D.truco === "nube" || D.truco === "salto" || id === "perro");
        if (ahora > P.parpadeo + 150) P.parpadeo = ahora + 2200 + Math.random() * 3e3;
        let pose = "sienta";
        if (P.duerme) pose = "duerme"; else if (anda) pose = "camina"; else if (P.modo === "truco" && D.truco === "baile") pose = Math.floor(ahora / 160) % 2 ? "otro" : "sienta"; else if (P.modo === "come") pose = Math.floor(ahora / 215) % 2 ? "contento" : "parpadeo"; else if (ahora < P.feliz) pose = "contento"; else if (ahora > P.parpadeo) pose = "parpadeo"; else if (id === "perro" ? Math.floor(ahora / 240) % 2 : Math.floor(ahora / 700) % 4 === 0) pose = "otro";
        const n = cuadroDe(id, pose, ahora), sp0 = cuadroPiel(id, piel(), n) || cuadroPiel(id, reg.piel(id), n);
        const x = Math.round(P.x) + (P.modo === "sacude" ? Math.floor(ahora / 45) % 2 * 2 - 1 : 0), y = Math.round(SUELO - P.alt);
        const rs = Math.max(4, Math.round(ancho() * .42 - P.alt * .08));
        c.fillStyle = "rgba(20,24,40,.28)";
        c.fillRect(Math.round(P.x) - rs, SUELO, rs * 2, 2);
        c.fillRect(Math.round(P.x) - rs + 2, SUELO + 2, rs * 2 - 4, 1);
        if (!sp0) return;
        const sp = conLuz(sp0, `${id}_${piel()}_${n}`);
        const bob = P.modo === "come" && Math.floor(ahora / 215) % 2 ? 1 : 0;
        c.save();
        c.translate(x, y + 1 + bob);
        if (P.giro) {
            c.translate(0, -altura() / 2);
            c.rotate(Math.round(P.giro / (Math.PI / 4)) * Math.PI / 4);
            c.translate(0, altura() / 2);
        }
        c.scale(P.dir, 1);
        c.drawImage(sp, -Math.floor(sp.width / 2), -sp.height);
        for (let i = 0; i < pila; i++) {
            c.save();
            c.scale(P.dir, 1);
            const alt = id === "capibara" ? pose === "camina" ? 20 : 19 : 20;
            cosEn("yuzu", 5 * P.dir + Math.round(Math.sin(ahora / 300 + i) * i * .5), -alt - 3 - i * 8 - (reg.piel(id) === "yuzu" ? 3 : 0));
            c.restore();
        }
        c.restore();
    }
    function cosEn(n, x, y) {
        const i = imagen("assets/mascotas/cositas.png");
        if (listo(i)) c.drawImage(i, COSITAS.indexOf(n) * 16, 0, 16, 16, Math.round(x - 8), Math.round(y - 8), 16, 16);
    }
    function bola(x, y, r) {
        for (let j = -r; j <= r; j++) {
            const w = Math.floor(Math.sqrt(r * r - j * j) + .4);
            px(x - w, y + j, w * 2 + 1, 1, j < 0 ? "#ffffff" : j < r * .6 ? "#e6f4fc" : "#bcdcf0");
        }
    }
    function dibujarMotas(dt) {
        for (let i = motas.length - 1; i >= 0; i--) {
            const m = motas[i];
            m.t += dt;
            if (m.t < 0) continue;
            if (m.t > m.dura) {
                motas.splice(i, 1);
                continue;
            }
            m.vy += m.g * dt;
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            const u = m.t / m.dura, x = Math.round(m.x), y = Math.round(m.y);
            if (m.k === "corazon") {
                if (u > .75 && Math.floor(m.t * 14) % 2) continue;
                CORAZON.forEach((f, j) => {
                    for (let k = 0; k < 7; k++) if (f[k] !== "0") px(x - 3 + k, y + j, 1, 1, f[k] === "2" ? "#ffd6e0" : "#e84060");
                });
            } else if (m.k === "brillo") {
                const g = u < .3 || u > .7 ? 0 : 1;
                px(x, y - g, 1, 1 + g * 2, "#fff6c0");
                px(x - g, y, 1 + g * 2, 1, "#ffffff");
            } else if (m.k === "gota") px(x, y, 1, 2, "#a8e0f8"); else if (m.k === "miga") px(x, y, 1, 1, m.c); else if (m.k === "burbuja") {
                const r = m.r;
                px(x - r, y, 1, 1, "#d8f0fc");
                px(x + r, y, 1, 1, "#a8d4ec");
                px(x, y - r, 1, 1, "#ffffff");
                px(x, y + r, 1, 1, "#a8d4ec");
                if (r > 1) px(x - r + 1, y - r + 1, 1, 1, "#ffffff");
            } else if (m.k === "zeta") {
                px(x, y, 3, 1, "#fff");
                px(x + 1, y + 1, 1, 1, "#fff");
                px(x, y + 2, 3, 1, "#fff");
            } else if (m.k === "nota") {
                px(x + 2, y - 4, 1, 5, "#fff3c0");
                px(x, y, 2, 2, "#fff3c0");
                px(x + 3, y - 4, 1, 2, "#fff3c0");
            } else if (m.k === "petalo") px(x + Math.sin(m.t * 5) * 2, y, 2, 1, "#f8b0c4"); else if (m.k === "nubecita") {
                const r = u < .5 ? 3 : 2;
                bola(x, y, r - (u > .8 ? 1 : 0));
            } else if (m.k === "cosa") cosEn(m.n, x, y);
        }
    }
    function dibujar(ahora, dt) {
        c.imageSmoothingEnabled = false;
        const f = imagen(`assets/mascotas/jardin_${momento}.png`);
        c.fillStyle = "#3c6a58";
        c.fillRect(0, 0, W, H);
        if (listo(f)) c.drawImage(f, Math.round((W - 240) / 2), H - 100);
        for (const a of ambiente) {
            a.f += dt;
            if (momento === "noche") {
                a.x += Math.sin(a.f * .7) * dt * 5;
                if (Math.sin(a.f * 2.2) > 0) px(a.x % W, 38 + a.y * .5, 1, 1, "#f4f8a0");
            } else {
                a.y += a.v * dt;
                a.x -= a.v * .8 * dt;
                if (a.y > H - 8) a.y = -4, a.x = 60 + Math.random() * W;
                px(a.x + Math.sin(a.f * 2) * 2, a.y, Math.sin(a.f * 4) > 0 ? 2 : 1, 1, "#f8bccc");
            }
        }
        if (tina > 0) tinaAtras();
        if (cosa && cosa.que === "comida") {
            px(cosa.x - 5, SUELO + 1, 10, 1, "rgba(20,24,40,.25)");
            cos(cosa.n, cosa.x, SUELO - 6 - cosa.alt, 0, 1, cosa.bocados * 4);
        }
        dibujarMascota(ahora);
        for (const e of espuma) bola(Math.round(P.x + e.dx * P.dir + Math.sin(ahora / 500 + e.f) * .6), Math.round(SUELO - e.dy), e.r);
        if (tina > 0) tinaFrente();
        if (cosa && cosa.que === "bola") {
            if (!cosa.enBoca) px(cosa.x - 4, SUELO + 1, 8, 1, "rgba(20,24,40,.25)");
            cos(cosa.n, cosa.x, SUELO - 5 - cosa.alt, cosa.enBoca ? 0 : cosa.giro);
        }
        if (vara && vara.x) {
            if (D.vara === "mariposa") {
                c.save();
                c.translate(Math.round(vara.x), Math.round(vara.y));
                c.scale(Math.floor(ahora / 110) % 2 ? 1 : .55, 1);
                cosEn("mariposa", 0, 0);
                c.restore();
            } else cosEn(D.vara, vara.x, vara.y + (D.vara === "pluma" ? 3 : 0));
        }
        dibujarMotas(dt);
        if (dedo && herr === "bano" && P.meta == null && tina) cosEn(enjuaga ? "ducha" : "esponja", dedo.x, dedo.y);
        if (dedo && herr === "mimo" && dedo.sobre) cosEn("mano", dedo.x + 2, dedo.y + 4);
        const d = reg.deseo(id);
        if (d && !P.duerme && P.modo === "libre" && P.meta == null && !cosa && !vara && !tina && !dedo && ahora > avisoHasta && !raiz.classList.contains("con-panel")) pensar(d === "comida" ? D.comidas[0] : d === "bano" ? "esponja" : d === "juego" ? D.bola : "mano", ahora);
        pantalla.imageSmoothingEnabled = false;
        const s = +lienzo.dataset.s;
        pantalla.drawImage(C, 0, lienzo.height - H * s, W * s, H * s);
    }
    function pensar(n, ahora) {
        const x = Math.round(P.x + ancho() / 2 + 8), y = Math.round(cabeza() - 10 + Math.sin(ahora / 500));
        px(x - 8, y + 12, 2, 2, "#fffaf0");
        px(x - 6, y + 9, 3, 3, "#fffaf0");
        px(x - 9, y - 10, 21, 18, "#fffaf0");
        px(x - 11, y - 8, 25, 14, "#fffaf0");
        cosEn(n, x + 1, y - 1);
    }
    const mediaTina = () => Math.round(ancho() / 2) + 5;
    function tinaAtras() {
        const r = mediaTina();
        px(P.x - r, SUELO - 7, r * 2, 2, "#5c3a28");
        px(P.x - r + 1, SUELO - 6, r * 2 - 2, 4, "#7cc4e4");
    }
    function tinaFrente() {
        const r = mediaTina(), x0 = Math.round(P.x) - r;
        px(x0 + 1, SUELO - 4, r * 2 - 2, 1, "#d0f0fc");
        px(x0, SUELO - 3, r * 2, 8, "#a86c40");
        for (let i = 0; i < r * 2; i += 5) px(x0 + i, SUELO - 3, 1, 8, "#7a4a2c");
        px(x0, SUELO - 3, r * 2, 1, "#d09a64");
        px(x0, SUELO + 1, r * 2, 1, "#e0b450");
        px(x0 + 1, SUELO + 5, r * 2 - 2, 1, "#5c3a28");
        px(x0 - 1, SUELO - 3, 1, 7, "#3a2418");
        px(x0 + r * 2, SUELO - 3, 1, 7, "#3a2418");
    }
    function cuadro(ahora) {
        if (!vivo) return;
        const dt = Math.min(.05, (ahora - antes) / 1e3);
        antes = ahora;
        mover(dt, ahora);
        enjuagar(dt);
        dibujar(ahora, dt);
        requestAnimationFrame(cuadro);
    }
    const punto = e => {
        const r = lienzo.getBoundingClientRect();
        return {
            x: (e.clientX - r.left) / S,
            y: H - (r.bottom - e.clientY) / S
        };
    };
    const sobre = p => Math.abs(p.x - P.x) < ancho() / 2 + 5 && p.y > cabeza() - 6 && p.y < SUELO - P.alt + 5;
    lienzo.addEventListener("pointerdown", e => {
        e.preventDefault();
        try {
            lienzo.setPointerCapture(e.pointerId);
        } catch (x) {}
        const p = punto(e);
        dedo = {
            ...p,
            sobre: sobre(p),
            ini: performance.now(),
            rec: 0
        };
        despertar();
        if (raiz.classList.contains("con-panel")) return;
        if (herr === "juego" && juguete === "bola") lanzar(p.x, p.y); else if (herr === "mimo" && dedo.sobre) {
            P.meta = null;
            P.feliz = performance.now() + 700;
        }
    });
    lienzo.addEventListener("pointermove", e => {
        if (!dedo) return;
        const p = punto(e), d = Math.hypot(p.x - dedo.x, p.y - dedo.y);
        dedo.x = p.x;
        dedo.y = p.y;
        dedo.rec += d;
        dedo.sobre = sobre(p);
        ultimaAccion = performance.now();
        if (herr === "bano" && tina) frotar(p.x, p.y, d);
        if (herr === "mimo" && dedo.sobre && P.modo === "libre") {
            P.meta = null;
            P.feliz = performance.now() + 700;
            mimoAcum += d;
            if (mimoAcum > 42) mimar();
        }
    });
    const soltar = () => {
        if (dedo && herr === "mimo" && dedo.rec < 5 && P.modo === "libre" && !raiz.classList.contains("con-panel")) {
            if (dedo.sobre) {
                P.alt = .1;
                P.vy = 36;
                mimar();
            } else if (dedo.y > SUELO - 40) irA(dedo.x);
        }
        dedo = null;
        if (vuela() && P.modo === "vuela" && herr !== "juego") P.modo = "libre";
    };
    lienzo.addEventListener("pointerup", soltar);
    lienzo.addEventListener("pointercancel", soltar);
    function mimar() {
        mimoAcum = 0;
        sonar("mimo");
        if (o.vibrar) o.vibrar(8);
        feliz(1200, 1);
        cuidado("mimo");
    }
    function elegir(h, callado = false) {
        if (h === "truco") {
            if (reg.nivel(id) < 2) {
                sonar("no");
                return decir("Reach 2 hearts and you'll learn a trick together ♥");
            }
            return hacerTruco();
        }
        if (h === "moda") {
            sonar("ropa");
            if (herr !== "mimo") elegir("mimo", true);
            irA(W * .3);
            panel(true);
            return ayuda();
        }
        if (h === herr && !callado) return;
        if (P.modo === "sacude" && !callado) return;
        herr = h;
        if (vuela() && P.modo === "vuela") P.modo = "libre";
        P.corre = false;
        if (h !== "juego") {
            cuenta = 0;
            pila = 0;
            if (cosa && cosa.que === "bola") {
                cosa = null;
                P.meta = null;
                P.luego = null;
                P.modo = "libre";
            }
        }
        if (h !== "bano") {
            tina = 0;
            espuma = [];
            enjuaga = false;
        } else {
            espuma = [];
            enjuaga = false;
            cosa = null;
            P.modo = "libre";
            irA(W * .46, () => {
                if (herr !== "bano") return;
                tina = 1;
                P.dir = 1;
                sonar("verter");
                for (let i = 0; i < 12; i++) mota("gota", P.x + (Math.random() - .5) * 34, SUELO - 6, {
                    vy: -30 - Math.random() * 25,
                    vx: (Math.random() - .5) * 30,
                    g: 130,
                    dura: .7
                });
            }, 1.8);
        }
        if (!callado) sonar("tecla");
        despertar();
        avisoHasta = performance.now() + 1500;
        lado();
        bandeja();
        if (!callado) ayuda();
    }
    function cambiar(d) {
        const L = o.mias(), k = L.indexOf(id);
        id = L[(k + d + L.length) % L.length];
        D = MASCOTAS[id];
        prueba = null;
        cosa = null;
        herr = "mimo";
        juguete = "bola";
        vara = null;
        tina = 0;
        espuma = [];
        enjuaga = false;
        pila = 0;
        cuenta = 0;
        Object.assign(P, {
            modo: "libre",
            meta: null,
            luego: null,
            alt: 0,
            vy: 0,
            giro: 0,
            duerme: false,
            x: d > 0 ? W - 34 : 18
        });
        irA(W * .46);
        tira(id, reg.piel(id));
        sonar("hoja");
        if (raiz.classList.contains("con-panel")) panel(true);
        pintarTodo();
    }
    raiz.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.h) return elegir(b.dataset.h);
        if (b.dataset.comida) return dar(b.dataset.comida);
        if (b.dataset.juguete) {
            juguete = b.dataset.juguete;
            cosa = null;
            if (P.modo !== "truco") P.modo = "libre";
            P.meta = null;
            P.corre = false;
            sonar("tecla");
            lado();
            bandeja();
            return ayuda();
        }
        if (b.dataset.piel) {
            const x = b.dataset.piel;
            if (reg.tienePiel(id, x)) {
                reg.ponerPiel(id, x);
                prueba = null;
                guardar();
                sonar("ropa");
                feliz(1200, 2);
            } else {
                prueba = x;
                sonar("tecla");
            }
            for (let i = 0; i < 8; i++) mota("brillo", P.x + (Math.random() - .5) * 30, SUELO - Math.random() * 24, {
                dura: .7
            });
            return panel(true);
        }
        switch (b.dataset.mv) {
          case "salir":
            return cerrar();

          case "antes":
            return cambiar(-1);

          case "despues":
            return cambiar(1);

          case "cerrar-panel":
            panel(false);
            sonar("tocar");
            return ayuda();

          case "comprar-piel":
            if (!o.comprarPiel(id, prueba)) return sonar("no");
            prueba = null;
            sonar("compra");
            feliz(2e3, 5);
            return panel(true);
        }
    });
    function cerrar() {
        if (!vivo) return;
        vivo = false;
        window.removeEventListener("resize", medir);
        clearTimeout(relojDice);
        sonar("tocar");
        guardar();
        raiz.remove();
        if (o.alCerrar) o.alCerrar();
    }
    tira(id, reg.piel(id));
    imagen("assets/mascotas/cositas.png");
    pintarTodo();
    irA(W * .46);
    P.x = 20;
    decir(uno([ `${nombre()} is happy to see you ♥`, `Hi! ${nombre()} was waiting for you ♥` ]), 2600);
    setTimeout(() => vivo && feliz(1400, 2), 1100);
    requestAnimationFrame(cuadro);
    return {
        cerrar: cerrar,
        raiz: raiz,
        P: P,
        elegir: elegir,
        estado: () => ({
            id: id,
            herr: herr,
            espuma: espuma.length,
            enjuaga: enjuaga,
            cuenta: cuenta,
            pila: pila,
            cosa: cosa,
            W: W,
            H: H,
            S: S,
            SUELO: SUELO
        })
    };
}