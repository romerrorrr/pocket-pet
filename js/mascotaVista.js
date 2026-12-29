import { haloAlien, alturaAlien, MASCOTAS, COSITAS, NOMBRE_COSITA, PRECIO_PIEL, ANCLAS, tira, cuadroPiel, vistaMascota } from "./mascotas.js";

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const uno = l => l[Math.floor(Math.random() * l.length)];

const lim = (v, a, b) => Math.max(a, Math.min(b, v));

const az = (a, b) => a + Math.random() * (b - a);

const LUZ = {
    dia: null,
    atardecer: [ 255, 222, 206 ],
    noche: [ 150, 160, 218 ],
    amanecer: [ 252, 236, 244 ]
};

const HERRAMIENTAS = [ [ "mimo", "mano", "Pet" ], [ "comida", "", "Feed" ], [ "bano", "esponja", "Bath" ], [ "juego", "", "Play" ], [ "truco", "truco", "Trick" ], [ "moda", "moda", "Looks" ] ];

const AYUDA = {
    mimo: "Stroke with your finger ♥",
    comida: "Pick something to eat",
    bano: "Rub with the sponge",
    juego: "Tap where you want to throw it",
    vara: "Move your finger around"
};

const G = 420;

const CORAZON = [ ".oo.oo.", "ollooro", "olrrrro", "orrrrro", ".orrro.", "..oro..", "...o..." ];

const COL_CORAZON = {
    o: "#5c1430",
    r: "#f0486c",
    l: "#ffc4d0"
};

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

const COSAS = "assets/mascotas/cositas.png";

export const momentoDe = (h = (new Date).getHours()) => h >= 19 || h < 5 ? "noche" : h >= 17 ? "atardecer" : h < 8 ? "amanecer" : "dia";

export const cosita = (n, k = 2) => `<i class="mv-cosita" style="width:${16 * k}px;height:${16 * k}px;background-position:${-16 * k * COSITAS.indexOf(n)}px 0;background-size:${16 * k * COSITAS.length}px ${16 * k}px" aria-hidden="true"></i>`;

export function abrirMascota(o) {
    const {reg: reg, tienda: tienda, sonar: sonar, guardar: guardar} = o;
    let id = o.id, D = MASCOTAS[id];
    const momento = o.momento || momentoDe();
    const raiz = document.createElement("div");
    raiz.className = "mv";
    raiz.setAttribute("role", "dialog");
    raiz.setAttribute("aria-label", "Pet garden");
    raiz.innerHTML = `\n      <canvas class="mv-lienzo"></canvas>\n      <div class="mv-arriba"><button class="mv-salir" data-mv="salir" aria-label="Back"><i class="glifo g-atras" aria-hidden="true"></i></button><div class="mv-placa"></div></div>\n      <div class="mv-dice" role="status"></div>\n      <div class="mv-lado"></div>\n      <div class="mv-bandeja"></div>\n      <div class="mv-panel papel" hidden></div>`;
    document.body.appendChild(raiz);
    const q = s => raiz.querySelector(s);
    const lienzo = q(".mv-lienzo"), pantalla = lienzo.getContext("2d");
    const C = document.createElement("canvas"), c = C.getContext("2d");
    const mordida = document.createElement("canvas");
    mordida.width = mordida.height = 16;
    let W = 360, H = 167, SUELO = 135, S = 2.3, esc_ = 7, vivo = true, antes = performance.now(), reloj = 0;
    let herr = "mimo", juguete = "bola", dedo = null, prueba = null, ultimaAccion = 0, sinPensar = 0;
    let comida = null, bola = null, vara = null, tina = null, cuenta = 0, espuma = [], enjuaga = false, frote = 0, goteo = 0, mimoAcum = 0;
    const motas = [];
    const P = {
        x: 0,
        alt: 0,
        v: 0,
        vy: 0,
        dir: 1,
        pose: "sienta",
        t: 0,
        paso: 0,
        cuadro: 0,
        parpadeo: 3,
        mimado: -9,
        guion: null,
        libre: true,
        dormida: false,
        giro: 0
    };
    const ambiente = Array.from({
        length: momento === "noche" ? 16 : 14
    }, () => ({
        x: Math.random() * 400,
        y: Math.random() * 170,
        f: Math.random() * 6,
        v: az(7, 15)
    }));
    const nombre = () => reg.nombre(id);
    const piel = () => prueba || reg.piel(id);
    const panelAbierto = () => raiz.classList.contains("con-panel");
    const casa = () => Math.round(W * .45);
    const MIN = 46, MAX = () => W - 78;
    function medir() {
        const r = raiz.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
        const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
        esc_ = Math.max(1, Math.ceil(Math.max(h / 170, w / 440)));
        S = esc_ / dpr;
        W = Math.ceil(w / esc_);
        H = Math.ceil(h / esc_);
        lienzo.width = w;
        lienzo.height = h;
        C.width = W;
        C.height = H;
        SUELO = H - 32;
    }
    medir();
    P.x = MIN;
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
        const d = q(".mv-dice"), t = panelAbierto() ? "" : herr === "juego" ? juguete === "vara" ? AYUDA.vara : AYUDA.juego : herr === "bano" && enjuaga ? "Now rinse it off ♥" : AYUDA[herr] || "";
        if (t) d.textContent = t;
        d.classList.toggle("ve", !!t);
    }
    function placa() {
        const n = reg.nivel(id), mias = o.mias();
        q(".mv-placa").innerHTML = `${mias.length > 1 ? `<button class="mv-otra" data-mv="antes" aria-label="Previous pet"><i class="glifo g-izq" aria-hidden="true"></i></button>` : ""}<div class="mv-quien"><b>${esc(nombre())}</b><span class="mv-corazones" aria-label="Friendship ${n} of 5">${[ 1, 2, 3, 4, 5 ].map(k => `<i class="${k <= n ? "si" : ""}">${k === n + 1 ? `<em style="width:${Math.round(reg.avance(id) * 100)}%"></em>` : ""}</i>`).join("")}</span></div>${mias.length > 1 ? `<button class="mv-otra" data-mv="despues" aria-label="Next pet"><i class="glifo g-der" aria-hidden="true"></i></button>` : ""}`;
    }
    function lado() {
        const icono = {
            comida: D.comidas[0],
            juego: D[juguete === "vara" ? "vara" : "bola"]
        }, deseo = reg.deseo(id);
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
            corazones(3);
        });
    }
    function mota(k, x, y, m = {}) {
        if (motas.length < 220) motas.push({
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
    function corazones(n) {
        const [hx, hy] = ancla(2);
        for (let i = 0; i < n; i++) mota("corazon", hx + az(-16, 16), hy - 2 + az(-6, 4), {
            vy: az(-26, -16),
            vx: az(-6, 6),
            dura: az(1.2, 1.8),
            t: -i * .13,
            f: Math.random() * 6
        });
    }
    const brillos = (n, x, y, r) => {
        for (let i = 0; i < n; i++) mota("brillo", x + az(-r, r), y + az(-r, r) * .8, {
            dura: az(.5, 1.2),
            t: -Math.random() * .4
        });
    };
    function cuidado(que) {
        const r = reg.cuidar(id, que);
        if (r.deseado) {
            const n = o.ganar ? o.ganar(5) : 0;
            decir(`Just what ${nombre()} wanted! ♥${n ? ` +${n} coins` : ""}`, 3200);
            sonar("hito");
            brillos(14, P.x, SUELO - P.alt - 26, 30);
            lado();
        }
        if (r.subio) subir(r.subio);
        placa();
        guardar();
        return r;
    }
    function subir(n) {
        const nom = nombre();
        const t = {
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
            corazones(8);
            lado();
            const b = document.createElement("div");
            b.className = "mv-sube";
            b.innerHTML = `<b>${"♥".repeat(n)}</b><span>${esc(t)}</span>`;
            raiz.appendChild(b);
            setTimeout(() => b.remove(), 3400);
        }, 700);
    }
    const K = 2;
    function pon(pose, reinicia = false) {
        if (P.pose !== pose || reinicia) {
            P.pose = pose;
            P.t = 0;
        }
    }
    let vuelo = 0;
    const perfilFijo = () => ["alien","nutria","conejo","buho","armadillo"].includes(id);
    function aspecto() {
        if (id === "alien" && (P.pose === "pie" || P.pose === "salto" || vuelo > K && ["camina", "corre"].includes(P.pose))) return { n: 6 };
        const pasos = id === "serpiente" ? 6 : 4, vaiven = ms => Math.floor(P.t * 1e3 / ms);
        const anda = z => 6 + (Math.floor(P.paso / z * pasos) % pasos + pasos) % pasos;
        switch (P.pose) {
          case "camina":
            return {
                n: anda(D.zancada[0])
            };

          case "corre":
            {
                const f = (P.paso / D.zancada[1] % 1 + 1) % 1;
                return {
                    n: anda(D.zancada[1]),
                    inc: perfilFijo() ? 0 : Math.round(Math.sin(f * Math.PI * 2) * 1.2),
                    baja: id === "serpiente" ? 0 : f < .5 ? -1 : 0
                };
            }

          case "pie":
            return {
                n: 7
            };

          case "salto":
            if (perfilFijo()) return { n: [7,6,8][P.cuadro] };
            return P.cuadro === 0 ? {
                n: 7,
                baja: 2,
                inc: 1
            } : P.cuadro === 1 ? {
                n: 6,
                inc: -4
            } : {
                n: 8,
                inc: 3
            };

          case "come":
            if (perfilFijo()) return { n: id === "alien" ? 6 : 7, baja: [0,-1,0,0,-1][P.cuadro] };
            return {
                n: 7,
                inc: Math.round([ 3, 6, 5, 3, 6 ][P.cuadro] * (id === "serpiente" ? .6 : 1))
            };

          case "duerme":
            return {
                n: 4 + vaiven(1100) % 2
            };

          case "feliz":
            return {
                n: 3,
                baja: vaiven(170) % 2 ? -1 : 0
            };

          case "mimo":
            return {
                n: vaiven(520) % 4 === 3 ? 2 : 3,
                baja: vaiven(260) % 2
            };

          case "baile":
            return {
                n: vaiven(180) % 2 ? 1 : 3,
                baja: [ 0, -1, -2, -1 ][vaiven(90) % 4]
            };

          case "levita":
            return { n: vaiven(440) % 3 ? 0 : 1 };
          case "malabares":
          case "aletea":
            return { n: vaiven(180) % 2 ? 3 : 1 };
          case "caparazon":
            return { n: 4, rot: vaiven(110) % 4 };
          case "rueda":
            return {
                n: 3,
                rot: vaiven(110) % 4
            };
        }
        if (P.parpadeo < .13) return {
            n: 2
        };
        const otro = {
            perro: vaiven(260) % 2,
            serpiente: vaiven(1500) % 2,
            panda: vaiven(900) % 4 === 0,
            dragon: vaiven(800) % 3 === 0
        }[id];
        return {
            n: (otro === undefined ? vaiven(700) % 4 === 0 : otro) ? 1 : 0
        };
    }
    const doblez = (x, w, inc) => Math.round(inc * lim((x / w - .42) / .58, 0, 1));
    function ancla(j, s = aspecto()) {
        const a = ANCLAS[id][s.n], w = D.w, d = doblez(a[j] + w / 2, w, s.inc || 0) + (s.baja || 0);
        return [ P.x + a[j] * K * P.dir, SUELO - P.alt - vuelo - (a[j + 1] - d) * K ];
    }
    const bocaComiendo = () => ANCLAS[id][7][0] * K - 2;
    function* espera(s, pose) {
        if (pose) pon(pose);
        for (let t = 0; t < s; ) t += (yield);
    }
    function* hasta(fn, pose, tope = 6) {
        if (pose) pon(pose);
        for (let t = 0; t < tope && !fn(); ) t += (yield);
    }
    function mira(x) {
        if (Math.abs(x - P.x) > 5) P.dir = x < P.x ? -1 : 1;
    }
    function* ir(a, corre = false, cerca = 1) {
        const meta = () => lim(typeof a === "function" ? a() : a, MIN - 30, W + 60);
        const vmax = corre ? 118 : 44, ac = corre ? 420 : 200;
        if (Math.abs(meta() - P.x) <= cerca) return;
        if ([ "sienta", "feliz", "mimo", "duerme" ].includes(P.pose)) yield* espera(.09, "pie");
        if (Math.sign(meta() - P.x) !== P.dir) {
            yield* espera(.05, "pie");
            mira(meta());
            yield* espera(.05);
        }
        P.v = Math.abs(P.v) * P.dir;
        for (let g = 0; g < 9; ) {
            const dt = yield;
            g += dt;
            const d = meta() - P.x, s = Math.sign(d) || 1;
            if (Math.abs(d) <= cerca) break;
            if (s !== P.dir) {
                if (Math.abs(d) < 5) break;
                P.dir = s;
                P.v = 0;
            }
            const freno = Math.sqrt(2 * ac * Math.abs(d)) * .9;
            P.v = s * Math.min(vmax, freno, Math.abs(P.v) + ac * dt);
            const m = Math.min(Math.abs(d), Math.max(9, Math.abs(P.v)) * dt);
            P.x += s * m;
            P.paso += m;
            pon(Math.abs(P.v) > 66 ? "corre" : "camina");
            if (id !== "alien" && P.pose === "corre" && Math.random() < dt * 9) mota("polvo", P.x - P.dir * 22, SUELO - 1, {
                vx: -P.dir * 9,
                vy: -7,
                dura: .45
            });
        }
        P.v = 0;
        yield* espera(.07, "pie");
    }
    function* saltar(xf, alto, base = 0, alCaer = null) {
        pon("salto");
        P.cuadro = 0;
        yield* espera(.12);
        sonar("paso");
        const x0 = P.x, a0 = P.alt, vy = Math.sqrt(2 * G * Math.max(alto - a0, 4)), T = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * G * (base - a0)))) / G;
        for (let t = 0; t < T; ) {
            t = Math.min(T, t + (yield));
            P.x = x0 + (xf - x0) * (t / T);
            P.alt = a0 + vy * t - G * t * t / 2;
            P.cuadro = vy - G * t > -20 ? 1 : 2;
            if (alCaer && alCaer(t / T)) break;
        }
        while (P.alt > base) {
            P.vy = (P.vy || 0) - G * (yield) * 1;
            P.alt = Math.max(base, P.alt + P.vy * .016);
            P.cuadro = 2;
        }
        P.vy = 0;
        P.alt = base;
        P.cuadro = 0;
        for (let i = 0; i < 4 && !base && id !== "alien"; i++) mota("polvo", P.x + az(-14, 14), SUELO - 1, {
            vx: az(-14, 14),
            vy: -8,
            dura: .4
        });
        yield* espera(.11);
    }
    function* contento(s = 1.1, n = 2) {
        pon("feliz");
        corazones(n);
        yield* espera(s);
    }
    function* ocio() {
        P.libre = true;
        pon("sienta");
        for (;;) {
            yield* espera(az(3.5, 7), "sienta");
            if (dedo || panelAbierto() || herr === "juego" || herr === "comida") continue;
            if (reloj - ultimaAccion > 40) {
                P.dormida = true;
                pon("duerme");
                for (;;) {
                    yield* espera(1.5);
                    const [x, y] = ancla(2);
                    mota("zeta", x + 4 * P.dir, y, {
                        vy: -11,
                        vx: 5 * P.dir,
                        dura: 2
                    });
                }
            }
            if (reloj - ultimaAccion > 5 && Math.random() < .55) yield* ir(az(MIN, MAX()));
        }
    }
    let pendiente = null;
    const lista = () => P.libre || P.corta && P.alt === 0;
    function empieza(g, corta = false) {
        P.corta = corta;
        P.guion = g;
        P.libre = false;
        P.dormida = false;
        P.v = 0;
        P.cuadro = 0;
        ultimaAccion = reloj;
    }
    const descansa = () => {
        P.guion = ocio();
        P.libre = true;
    };
    function dar(n) {
        if (comida || !lista()) return void (pendiente = {
            fn: () => dar(n),
            h: herr,
            hasta: reloj + 7
        });
        const boca = bocaComiendo(), dir = P.x < W * .42 ? 1 : -1, x = lim(P.x + dir * (boca + 34), 60, W - 96);
        comida = {
            n: n,
            x: W * .45,
            y0: 0,
            alt: -26,
            vx: 0,
            vy: 0,
            bocados: 0,
            giro: 0,
            quieta: false,
            meta: x
        };
        const T = .85;
        comida.vx = (x - comida.x) / T;
        comida.vy = (26 + G * T * T / 2) / T;
        sonar("tocar");
        empieza(comer());
    }
    function* comer() {
        mira(comida.meta);
        yield* hasta(() => comida.quieta, "feliz", 3);
        yield* espera(.12, "sienta");
        const s = comida.x > P.x ? 1 : -1;
        yield* ir(comida.x - s * bocaComiendo());
        P.dir = s;
        pon("come");
        P.cuadro = 0;
        yield* espera(.14);
        const fav = comida.n === D.comidas[0];
        for (let i = 0; i < 4; i++) {
            P.cuadro = 1;
            yield* espera(.17);
            comida.bocados = i + 1;
            comida.lado = -s;
            sonar("comer");
            const [bx, by] = ancla(0);
            for (let k = 0; k < 6; k++) mota("miga", bx + az(-3, 3), by + 2, {
                vx: az(-26, 26),
                vy: az(-55, -25),
                g: 260,
                dura: .55,
                c: uno([ "#fff3dc", "#e8b46c", "#c87848" ]),
                piso: 1
            });
            for (let k = 0; k < 2; k++) {
                P.cuadro = 2;
                yield* espera(.12);
                P.cuadro = 4;
                yield* espera(.12);
            }
        }
        comida = null;
        P.cuadro = 3;
        yield* espera(.22);
        P.cuadro = 0;
        yield* espera(.12);
        yield* espera(.1, "pie");
        sonar("mimo");
        const r = cuidado("comida");
        if (!r.deseado) decir(fav ? `${NOMBRE_COSITA[D.comidas[0]]}! The favorite ♥` : uno([ "Yum!", "So good ♥", "All gone!" ]));
        P.corta = true;
        yield* contento(1.6, fav ? 5 : 2);
        descansa();
    }
    const R_BOLA = 6;
    function sacarBola() {
        bola = {
            n: D.bola,
            x: casa() + 34,
            alt: 60,
            vx: 0,
            vy: 0,
            giro: 0,
            en: "suelo"
        };
    }
    function fisica(b, dt) {
        b.vy -= G * dt;
        b.alt += b.vy * dt;
        b.x += b.vx * dt;
        b.giro = (b.giro || 0) + b.vx * dt / 7;
        if (b.x < 14 || b.x > W - 40) {
            b.vx *= -.55;
            b.x = lim(b.x, 14, W - 40);
        }
        if (b.alt <= 0) {
            b.alt = 0;
            if (b.vy < -70) {
                if (b.suena) sonar("ficha");
                b.vy *= -.48;
            } else b.vy = 0;
            b.vx *= b.vy ? .74 : Math.pow(.04, dt);
            if (Math.abs(b.vx) < 5) b.vx = 0;
        }
        return b.alt === 0 && !b.vx && !b.vy;
    }
    function lanzar(x, y) {
        if (!bola) return;
        if (bola.en !== "suelo" || !lista()) {
            if (bola.en === "suelo" || P.pose === "come") pendiente = {
                fn: () => lanzar(x, y),
                h: herr,
                hasta: reloj + 1.2
            };
            return;
        }
        const alto = lim(SUELO - y, 34, SUELO - 16), vy = Math.sqrt(2 * G * alto), T = 2 * vy / G;
        const xf = lim(x, 34, W - 60);
        Object.assign(bola, {
            en: "aire",
            vx: (xf - bola.x) / (T * 1.35),
            vy: vy,
            alt: 2,
            suena: 1
        });
        const s = {
            ...bola,
            suena: 0
        };
        for (let k = 0; k < 900 && !fisica(s, 1 / 120); k++) ;
        bola.fin = s.x;
        sonar("paso");
        empieza(traer());
    }
    function* traer() {
        const agarre = bocaComiendo() + 4;
        mira(bola.fin);
        pon("salto");
        P.cuadro = 0;
        yield* espera(.24);
        const lado = bola.fin > P.x ? 1 : -1;
        const listaYa = () => bola.alt < 10 && Math.abs(bola.vx) < 40;
        if (id === "gato" && Math.abs(bola.fin - P.x) > 84) {
            yield* ir(() => bola.fin - lado * 58, true, 4);
            P.dir = lado;
            pon("salto");
            P.cuadro = 0;
            yield* hasta(listaYa, null, 3);
            yield* espera(.18);
            yield* saltar(bola.x - lado * (agarre - 4), 30);
        } else {
            yield* ir(() => bola.fin - lado * (agarre + 12), true, 4);
            P.dir = lado;
            yield* hasta(listaYa, "pie", 3);
            yield* ir(() => bola.x - lado * agarre, false, 2);
        }
        P.dir = lado;
        pon("come");
        P.cuadro = 0;
        yield* espera(.09);
        P.cuadro = 1;
        bola.vx = bola.vy = 0;
        yield* espera(.12);
        sonar("atrapar");
        bola.en = id === "serpiente" ? "nariz" : "boca";
        corazones(1);
        yield* espera(.1);
        if (id === "panda") {
            const x0 = P.x, d = P.x > W * .5 ? -1 : 1;
            pon("rueda");
            P.dir = d;
            for (let t = 0; t < .88; ) {
                t += (yield);
                P.x = lim(x0 + d * 52 * Math.min(1, t / .88), MIN, MAX());
                P.t = Math.min(t, .87);
            }
        }
        yield* ir(casa(), id !== "serpiente" && id !== "panda", 2);
        mira(W * .5 + 40);
        P.dir = 1;
        pon("come");
        P.cuadro = 0;
        yield* espera(.12);
        const [bx, by] = ancla(0);
        Object.assign(bola, {
            en: "suelo",
            x: bx + 5,
            alt: Math.max(0, SUELO - by - R_BOLA),
            vx: 16,
            vy: 0,
            suena: 0
        });
        yield* espera(.1, "pie");
        cuenta++;
        const r = cuidado("juego");
        if (!r.deseado && !r.subio) decir(cuenta > 1 ? `×${cuenta}! Again!` : "Good catch! Again?", 1600);
        sonar("mimo");
        P.corta = true;
        yield* contento(1, 3);
        descansa();
    }
    function* perseguir() {
        const alcance = () => {
            const [x, y] = ancla(0);
            return Math.hypot(x - vara.x, y - vara.y);
        };
        let descanso = 0;
        const pesca = function*() {
            sonar("atrapar");
            brillos(8, vara.x, vara.y, 10);
            vara.huye = reloj + 1.7;
            cuenta++;
            const r = cuidado("juego");
            if (!r.deseado && !r.subio) decir(cuenta > 1 ? `×${cuenta}!` : "Got it!", 1200);
            corazones(2);
        };
        if (id === "dragon") {
            let vx = 0, vy = 0, girado = 0;
            for (;;) {
                const dt = yield, lejos = reloj < vara.huye;
                const tx = lejos ? P.x + vx * .4 : vara.x - P.dir * 18, ty = lim(SUELO - vara.y - 26, 4, H - 74);
                vx += ((tx - P.x) * 9 - vx * 4.2) * dt;
                vy += ((lejos ? 22 : ty) - P.alt) * 11 * dt - vy * 4.6 * dt;
                vx = lim(vx, -130, 130);
                P.x = lim(P.x + vx * dt, MIN, MAX());
                P.alt = Math.max(0, P.alt + vy * dt);
                girado += dt;
                const s = vara.x > P.x ? 1 : -1;
                if (!lejos && s !== P.dir && Math.abs(vara.x - P.x) > 16 && girado > .45) {
                    P.dir = s;
                    girado = 0;
                }
                P.paso += Math.max(26, Math.abs(vx)) * dt;
                pon("corre");
                if (Math.random() < dt * 7) mota("nube", P.x - P.dir * 24, SUELO - P.alt - 8, {
                    vx: -P.dir * 8,
                    dura: .9,
                    r: az(2.4, 4)
                });
                if (!lejos && alcance() < 13) yield* pesca();
            }
        }
        for (;;) {
            const dt = yield;
            descanso -= dt;
            if (reloj < vara.huye) {
                mira(vara.x);
                yield* espera(.9, "feliz");
                continue;
            }
            const alto = SUELO - vara.y, d = vara.x - P.x, boca = 14;
            if (Math.abs(d) > 40) {
                const s = Math.sign(d);
                yield* ir(() => vara.x - s * 20, Math.abs(d) > 96, 9);
                continue;
            }
            mira(vara.x);
            if (descanso <= 0 && Math.abs(vara.vx) < 160 && alto < 112) {
                pon("salto");
                P.cuadro = 0;
                yield* espera(id === "gato" ? .3 : .16);
                if (reloj < vara.huye) continue;
                mira(vara.x);
                const h = lim(SUELO - vara.y - 34, 7, 74), x = lim(vara.x - P.dir * boca, MIN - 10, MAX() + 14);
                let logro = false;
                yield* saltar(P.x + lim(x - P.x, -52, 52), h, 0, () => {
                    if (!logro && alcance() < 20) logro = true;
                    return false;
                });
                if (logro) yield* pesca();
                descanso = logro ? .4 : .55;
                continue;
            }
            pon(alto > 112 ? "sienta" : "pie");
        }
    }
    function moverVara(dt) {
        if (!vara) return;
        const x0 = vara.x, huye = reloj < vara.huye;
        const tx = huye ? vara.x + Math.sin(reloj * 3) * 30 : dedo ? dedo.x : W * .44 + Math.sin(reloj * .55) * W * .22;
        const ty = huye ? 26 : dedo ? lim(dedo.y, 16, SUELO - 8) : SUELO - 62 + Math.sin(reloj * 1.7) * 18;
        const k = 1 - Math.exp(-dt * (huye ? 2.4 : dedo ? 13 : 2.2));
        vara.x += (tx - vara.x) * k;
        vara.y += (ty - vara.y) * k;
        vara.vx = (vara.x - x0) / Math.max(dt, .001);
    }
    const EN_TINA = 7;
    function* alBano() {
        const x = casa();
        yield* ir(x - 62, false, 2);
        P.dir = 1;
        tina = {
            x: x,
            t: 0
        };
        sonar("verter");
        yield* espera(.45, "sienta");
        yield* saltar(x - 3, 40, EN_TINA);
        salpica(16);
        sonar("verter");
        tina.lista = true;
        for (;;) {
            pon(reloj - P.mimado < .5 ? "mimo" : "sienta");
            yield;
        }
    }
    const salpica = n => {
        for (let i = 0; i < n; i++) mota("gota", tina.x + az(-24, 24), SUELO - 16, {
            vx: az(-50, 50),
            vy: az(-110, -50),
            g: 300,
            dura: .8
        });
    };
    function* salirDelBano() {
        yield* espera(.25, "feliz");
        yield* saltar(tina.x + 64, 44);
        tina.va = reloj;
        pon("pie");
        sonar("agitar");
        for (let t = 0; t < .75; ) {
            t += (yield);
            P.giro = Math.floor(t * 22) % 2 ? 1.6 : -1.6;
            if (Math.random() < .7) mota("gota", P.x + az(-20, 20), SUELO - az(14, 44), {
                vx: az(-90, 90),
                vy: az(-60, 10),
                g: 240,
                dura: .6
            });
        }
        P.giro = 0;
        tina = null;
        sonar("cristal");
        brillos(20, P.x, SUELO - 28, 30);
        const r = cuidado("bano");
        if (!r.deseado) decir(`${nombre()} is squeaky clean ♥`);
        cambiarHerr("mimo");
        P.corta = true;
        yield* contento(1.8, 5);
        descansa();
    }
    const enCuerpo = p => Math.abs(p.x - P.x) < D.w + 8 && p.y > SUELO - P.alt - vuelo - 56 && p.y < SUELO - P.alt + 6;
    function frotar(p, dist) {
        if (!tina || !tina.lista || enjuaga || !enCuerpo({
            x: p.x,
            y: p.y
        })) return;
        frote += dist;
        P.mimado = reloj;
        if (frote < 11) return;
        frote = 0;
        espuma.push({
            dx: lim((p.x - P.x) * P.dir + az(-8, 8), 4 - D.w, D.w - 4),
            dy: lim(SUELO - P.alt - p.y + az(-7, 7), 8, 42),
            r: az(2.6, 5),
            f: Math.random() * 6
        });
        if (espuma.length % 4 === 1) sonar("limpiar");
        if (Math.random() < .5) mota("burbuja", p.x + az(-6, 6), p.y, {
            vy: az(-26, -14),
            vx: az(-8, 8),
            dura: az(1.2, 2.2),
            r: az(1.5, 3.4)
        });
        if (espuma.length >= 26) {
            enjuaga = true;
            decir("So foamy! Now rinse it off ♥", 0);
            sonar("poder");
        }
    }
    function enjuagar(dt) {
        if (!enjuaga || !dedo || !tina) return;
        for (let i = 0; i < 3; i++) mota("gota", dedo.x + az(-8, 8), dedo.y + 9, {
            vy: az(120, 170),
            vx: az(-8, 8),
            g: 90,
            dura: .6
        });
        goteo += dt;
        if (goteo < .042 || Math.abs(dedo.x - P.x) > 38 || dedo.y > SUELO - 18) return;
        goteo = 0;
        P.mimado = reloj;
        let k = 0, m = 1e9;
        espuma.forEach((e, i) => {
            const d = Math.abs(P.x + e.dx * P.dir - dedo.x) - e.dy * .5;
            if (d < m) m = d, k = i;
        });
        const e = espuma.splice(k, 1)[0];
        if (e) mota("burbuja", P.x + e.dx * P.dir, SUELO - P.alt - e.dy, {
            vy: 34,
            dura: .5,
            r: 2
        });
        if (espuma.length % 6 === 0) sonar("beber");
        if (!espuma.length) {
            enjuaga = false;
            tina.lista = false;
            empieza(salirDelBano());
        }
    }
    function* truco() {
        const k = D.truco, x0 = P.x;
        yield* espera(.1, "pie");
        if (k === "voltereta") {
            pon("salto");
            P.cuadro = 0;
            yield* espera(.2);
            sonar("perfecto4");
            const T = .8, d = P.x > W * .5 ? -1 : 1;
            P.dir = d;
            pon("rueda", true);
            for (let t = 0; t < T; ) {
                t = Math.min(T, t + (yield));
                P.alt = Math.sin(t / T * Math.PI) * 52;
                P.t = t / T * .88 - 1e-4;
            }
            P.alt = 0;
        } else if (k === "rodar") {
            const d = P.x > W * .45 ? -1 : 1, T = 1.76;
            P.dir = d;
            sonar("perfecto4");
            pon("rueda", true);
            for (let t = 0; t < T; ) {
                t = Math.min(T, t + (yield));
                P.x = lim(x0 + d * 92 * (t / T), MIN, MAX());
                P.t = t;
            }
        } else if (k === "baile") {
            sonar("campana");
            pon("baile", true);
            for (let t = 0; t < 2.8; ) {
                const dt = yield;
                t += dt;
                P.dir = Math.floor(t / .7) % 2 ? -1 : 1;
                if (Math.random() < dt * 5) mota("nota", P.x + az(-26, 26), SUELO - az(40, 60), {
                    vy: -18,
                    vx: az(-6, 6),
                    dura: 1.3
                });
            }
        } else if (k === "levitar" || k === "aleteo") {
            const T = 2.4;
            sonar("poder");
            pon(k === "levitar" ? "levita" : "aletea", true);
            for (let t = 0; t < T;) {
                const dt = yield;
                t = Math.min(T, t + dt);
                P.alt = Math.max(0, Math.sin(Math.PI * t / T) * ((k === "levitar" ? 34 : 23) + Math.sin(t * 9) * 3));
                if (k === "levitar" && Math.random() < dt * 9) mota("brillo", P.x + az(-21, 21), SUELO - P.alt - az(20, 53), { dura: .7, vy: -10 });
            }
            P.alt = 0;
        } else if (k === "malabares") {
            pon("malabares", true);
            sonar("campana");
            yield* espera(2.6);
        } else if (k === "saltitos") {
            for (let i = 0; i < 3; i++) {
                const d = x0 > W * .5 ? -1 : 1;
                P.dir = i === 1 ? -d : d;
                yield* saltar(lim(P.x + P.dir * 18, MIN, MAX()), 21);
            }
        } else if (k === "enrollar") {
            const d = P.x > W * .5 ? -1 : 1, T = 1.32;
            P.dir = d;
            pon("caparazon", true);
            sonar("perfecto4");
            for (let t = 0; t < T;) {
                t = Math.min(T, t + (yield));
                P.x = lim(x0 + d * 66 * t / T, MIN, MAX());
                P.t = t;
            }
        } else {
            sonar("poder");
            const T = 3.2, cx = lim(x0, 110, W - 150);
            let x = P.x;
            for (let t = 0; t < T; ) {
                const dt = yield;
                t = Math.min(T, t + dt);
                const u = t / T, a = u * Math.PI * 4, env = Math.sin(Math.min(1, u * 1.25) * Math.PI * .5) * Math.sin(Math.min(1, (1 - u) * 4) * Math.PI * .5);
                const nx = cx + (x0 - cx) * Math.max(0, 1 - u * 4) + Math.sin(a) * 64 * env;
                if (Math.abs(nx - x) > .12) P.dir = nx > x ? 1 : -1;
                x = P.x = lim(nx, MIN, MAX());
                P.alt = Math.max(0, (46 - Math.cos(a * 2) * 16) * env);
                P.paso += 90 * dt;
                pon("corre");
                if (Math.random() < dt * 16) mota("nube", P.x - P.dir * 22, SUELO - P.alt - 8, {
                    dura: 1.2,
                    r: az(2.6, 5)
                });
            }
            P.alt = 0;
        }
        yield* espera(.08, "pie");
        sonar("mimo");
        P.corta = true;
        yield* contento(1.4, 4);
        descansa();
    }
    const px = (x, y, w, h, k) => {
        c.fillStyle = k;
        c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function dib(filas, cols, x, y) {
        x = Math.round(x);
        y = Math.round(y);
        for (let j = 0; j < filas.length; j++) for (let i = 0; i < filas[j].length; i++) {
            const k = cols[filas[j][i]];
            if (k) c.fillStyle = k, c.fillRect(x + i, y + j, 1, 1);
        }
    }
    function sombra(x, r, a = .3) {
        c.fillStyle = `rgba(24,34,30,${a})`;
        x = Math.round(x);
        r = Math.round(r);
        c.fillRect(x - r + 3, SUELO - 1, r * 2 - 6, 1);
        c.fillRect(x - r, SUELO, r * 2, 2);
        c.fillRect(x - r + 3, SUELO + 2, r * 2 - 6, 1);
    }
    function cos(n, x, y, giro = 0) {
        const i = imagen(COSAS);
        if (!listo(i)) return;
        c.save();
        c.translate(Math.round(x), Math.round(y));
        if (giro) c.rotate(Math.round(giro / (Math.PI / 4)) * Math.PI / 4);
        c.drawImage(i, COSITAS.indexOf(n) * 16, 0, 16, 16, -8, -8, 16, 16);
        c.restore();
    }
    function dibujarComida() {
        const i = imagen(COSAS), f = comida;
        if (!listo(i)) return;
        const g = mordida.getContext("2d");
        g.globalCompositeOperation = "source-over";
        g.clearRect(0, 0, 16, 16);
        g.drawImage(i, COSITAS.indexOf(f.n) * 16, 0, 16, 16, 0, 0, 16, 16);
        if (f.bocados) {
            g.globalCompositeOperation = "destination-out";
            const s = f.lado > 0 ? 1 : 0;
            for (let k = 0; k < f.bocados; k++) for (const dy of [ 2, 6.5, 11, 15 ]) {
                g.beginPath();
                g.arc(s ? 16 - k * 4.4 - 1 : k * 4.4 + 1, dy, 3.4, 0, 7);
                g.fill();
            }
        }
        if (f.alt >= 0) sombra(f.x, 7, .22);
        let x = f.x, y = SUELO - f.alt - 5;
        if (P.pose === "come" && perfilFijo()) {
            const [bx, by] = ancla(0), u = Math.min(1, P.t / .14);
            x += (bx + P.dir * (6 - (f.bocados || 0) * 3) - x) * u;
            y += (by + 3 - y) * u;
        }
        c.drawImage(mordida, Math.round(x - 8), Math.round(y - 8));
    }
    function espumita(x, y, r) {
        r = Math.max(1, Math.round(r));
        for (let j = -r; j <= r; j++) {
            const w = Math.round(Math.sqrt(r * r - j * j));
            px(x - w, y + j, w * 2 + 1, 1, j < -r * .1 ? "#ffffff" : j < r * .6 ? "#e8f4fc" : "#bcd8ec");
        }
        if (r > 2) px(x - r + 2, y - 1, 1, 1, "#d0e6f4");
    }
    function burbuja(x, y, r) {
        r = Math.max(1, Math.round(r));
        for (let a = 0; a < 16; a++) px(x + Math.round(Math.cos(a / 8 * Math.PI) * r), y + Math.round(Math.sin(a / 8 * Math.PI) * r), 1, 1, a > 9 || a < 2 ? "#ffffff" : "#a4d4f0");
        if (r > 1) px(x - Math.floor(r / 2), y - Math.floor(r / 2), 1, 1, "#ffffff");
    }
    const conLuz = new Map;
    function cuadroLuz(n) {
        const pz = piel(), sp = cuadroPiel(id, pz, n) || cuadroPiel(id, reg.piel(id), n), luz = LUZ[momento];
        if (!sp || !luz) return sp;
        const k = `${id}_${pz}_${n}`;
        if (!conLuz.has(k)) {
            const t = document.createElement("canvas"), g = t.getContext("2d");
            t.width = sp.width;
            t.height = sp.height;
            g.drawImage(sp, 0, 0);
            g.globalCompositeOperation = "multiply";
            g.fillStyle = `rgb(${luz.join(",")})`;
            g.fillRect(0, 0, t.width, t.height);
            g.globalCompositeOperation = "destination-in";
            g.drawImage(sp, 0, 0);
            conLuz.set(k, t);
        }
        return conLuz.get(k);
    }
    function dibujarMascota() {
        const s = aspecto(), sp = cuadroLuz(s.n), w = D.w;
        if (!tina || !tina.lista) sombra(P.x, Math.max(8, w * .84 - P.alt * .12), Math.max(.12, .3 - P.alt * .0022));
        if (!sp) return;
        if (id === "alien" && !tina) haloAlien(c, P.x, SUELO, K, (vuelo + (P.pose === "levita" ? P.alt : 0)) / K, reloj * 1000);
        const h = sp.height, x0 = -Math.floor(w / 2) * K, inc = s.inc || 0, baja = s.baja || 0, aire = P.alt > 0 && !tina;
        c.save();
        c.translate(Math.round(P.x + P.giro), Math.round(SUELO + 1 - P.alt - vuelo));
        c.scale(P.dir, 1);
        if (s.rot) {
            const m = ANCLAS[id][s.n][3] * K / 2;
            c.translate(0, -m);
            c.rotate(s.rot * Math.PI / 2);
            c.translate(0, m);
        }
        if (!inc && !baja) c.drawImage(sp, x0, -h * K, w * K, h * K); else for (let x = 0; x < w; ) {
            const d = doblez(x, w, inc) + baja;
            let x2 = x + 1;
            while (x2 < w && doblez(x2, w, inc) + baja === d) x2++;
            const corte = d > 0 && !aire ? d : 0;
            c.drawImage(sp, x, 0, x2 - x, h - corte, x0 + x * K, (d - h) * K, (x2 - x) * K, (h - corte) * K);
            x = x2;
        }
        c.restore();
        if (P.pose === "malabares") {
            const x = P.x + Math.sin(P.t * 7) * 13, y = SUELO - 34 - Math.abs(Math.sin(P.t * 4.8)) * 30;
            px(x - 3, y - 2, 6, 4, "#47454c");
            px(x - 2, y - 3, 4, 5, "#85808a");
            px(x - 2, y - 2, 2, 1, "#d1c5ab");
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
            if (m.piso && m.y > SUELO) m.y = SUELO, m.vx *= .8, m.vy = 0;
            const u = m.t / m.dura, x = Math.round(m.x), y = Math.round(m.y);
            switch (m.k) {
              case "corazon":
                if (u > .78 && Math.floor(m.t * 16) % 2) break;
                dib(CORAZON, COL_CORAZON, x - 3 + Math.sin(m.t * 5 + (m.f || 0)) * 2, y);
                break;

              case "brillo":
                {
                    const r = u < .25 || u > .75 ? 0 : u < .4 || u > .6 ? 1 : 2;
                    px(x, y - r, 1, 1 + r * 2, "#fff6c0");
                    px(x - r, y, 1 + r * 2, 1, "#ffffff");
                    break;
                }

              case "gota":
                if (tina && m.vy > 0 && y > SUELO - 17 && Math.abs(x - tina.x) < 33) {
                    motas.splice(i, 1);
                    break;
                }
                px(x, y, 1, 3, "#8cd0f4");
                px(x, y, 1, 1, "#ffffff");
                break;

              case "miga":
                px(x, y, 2, 1, m.c);
                break;

              case "polvo":
                {
                    c.globalAlpha = .5 * (1 - u);
                    const r = 1 + Math.round(u * 3);
                    px(x - r, y - r, r * 2, r + 1, "#f0ecd0");
                    c.globalAlpha = 1;
                    break;
                }

              case "burbuja":
                burbuja(x, y, m.r);
                break;

              case "nube":
                espumita(x, y, m.r * (u < .3 ? u / .3 : 1 - (u - .3) / .8));
                break;

              case "zeta":
                {
                    const r = 3 + Math.round(u * 2);
                    for (const [q, k] of [ [ 1, "#2c2440" ], [ 0, "#ffffff" ] ]) {
                        px(x + q, y + q, r, 1, k);
                        px(x + q, y + r - 1 + q, r, 1, k);
                        for (let j = 1; j < r - 1; j++) px(x + r - 1 - j + q, y + j + q, 1, 1, k);
                    }
                    break;
                }

              case "nota":
                dib([ "..oooo.", "..offfo", "..ofoo.", "..of...", ".oof...", "offfo..", ".ooo..." ].map(s => s.slice(0, 7)), {
                    o: "#3a2440",
                    f: "#ffe48c"
                }, x - 3, y - 3);
                break;
            }
        }
    }
    function pensar(n) {
        const [hx, hy] = ancla(2), s = hx > W * .62 ? -1 : 1;
        const x = Math.round(hx + s * 27), y = Math.round(hy - 9 + Math.sin(reloj * 2) * 1.5);
        const nubeP = (x0, y0, w, h) => {
            px(x0 + 2, y0 - 1, w - 4, h + 2, "#3a2a34");
            px(x0 - 1, y0 + 2, w + 2, h - 4, "#3a2a34");
            px(x0, y0 + 1, w, h - 2, "#3a2a34");
            px(x0 + 1, y0, w - 2, h, "#3a2a34");
            px(x0 + 2, y0, w - 4, h, "#fffaf0");
            px(x0, y0 + 2, w, h - 4, "#fffaf0");
            px(x0 + 1, y0 + 1, w - 2, h - 2, "#fffaf0");
            px(x0 + 2, y0 + h - 2, w - 4, 1, "#e8dcd0");
        };
        nubeP(x - s * 13 - 2, y + 14, 5, 5);
        nubeP(x - 12, y - 11, 25, 22);
        cos(n, x + 1, y);
    }
    function dibujar(dt) {
        c.imageSmoothingEnabled = false;
        c.fillStyle = "#5f9446";
        c.fillRect(0, 0, W, H);
        const f = imagen(`assets/mascotas/prado_${momento}.png`);
        if (listo(f)) c.drawImage(f, Math.round((W - 440) / 2), H - 170);
        for (const a of ambiente) {
            a.f += dt;
            if (momento === "noche") {
                a.x += Math.sin(a.f * .7) * dt * 9;
                a.y += Math.cos(a.f * .9) * dt * 6;
                const b = Math.sin(a.f * 2.2);
                if (b > 0) {
                    const x = (a.x % W + W) % W, y = 60 + (a.y % 90 + 90) % 90;
                    c.globalAlpha = .22 * b;
                    px(x - 1, y - 1, 3, 3, "#e4f47c");
                    c.globalAlpha = 1;
                    px(x, y, 1, 1, "#fbffc4");
                }
            } else {
                a.y += a.v * dt;
                a.x -= a.v * .9 * dt;
                if (a.y > H + 4) a.y = -6, a.x = az(80, W + 90);
                const w = Math.sin(a.f * 4) > 0;
                px(a.x + Math.sin(a.f * 2) * 4, a.y, w ? 3 : 2, 1, "#f8b8cc");
                px(a.x + Math.sin(a.f * 2) * 4 + (w ? 1 : 0), a.y + 1, 2, 1, "#e898b4");
            }
        }
        if (tina) {
            const y = SUELO + 9 - 36 + (tina.va ? 0 : Math.max(0, 1 - (tina.t += dt) / .25) * -10), v = tina.va ? 1 - (reloj - tina.va) / .5 : 1;
            c.globalAlpha = lim(v, 0, 1);
            sombra(tina.x, 34, .28);
            const a = imagen("assets/mascotas/tina_atras.png");
            if (listo(a)) c.drawImage(a, tina.x - 39, Math.round(y));
            c.globalAlpha = 1;
        }
        if (bola && bola.en === "suelo") dibujarBola();
        dibujarMascota();
        for (const e of espuma) espumita(Math.round(P.x + e.dx * P.dir + Math.sin(reloj * 2 + e.f) * .7), Math.round(SUELO - P.alt - e.dy), e.r);
        if (tina) {
            c.globalAlpha = lim(tina.va ? 1 - (reloj - tina.va) / .5 : 1, 0, 1);
            const y = SUELO + 9 - 36 + (tina.va ? 0 : Math.max(0, 1 - tina.t / .25) * -10), a = imagen("assets/mascotas/tina_frente.png");
            if (listo(a)) c.drawImage(a, tina.x - 39, Math.round(y));
            c.globalAlpha = 1;
        }
        if (comida) dibujarComida();
        if (bola && bola.en !== "suelo") dibujarBola();
        if (vara) {
            if (reloj >= vara.huye) sombra(vara.x, 5, .14);
            if (D.vara === "mariposa") {
                c.save();
                c.translate(Math.round(vara.x), Math.round(vara.y));
                c.scale([ 1, .7, .35, .7 ][Math.floor(reloj * 16) % 4], 1);
                cos("mariposa", 0, 0);
                c.restore();
            } else {
                if (D.vara === "perla") {
                    c.globalAlpha = .2 + .08 * Math.sin(reloj * 5);
                    espumita(Math.round(vara.x), Math.round(vara.y), 10);
                    c.globalAlpha = 1;
                }
                cos(D.vara, vara.x, vara.y + (D.vara === "pluma" ? 3 : 0));
            }
        }
        dibujarMotas(dt);
        if (dedo && herr === "bano" && tina && tina.lista) cos(enjuaga ? "ducha" : "esponja", dedo.x, dedo.y);
        if (dedo && herr === "mimo" && dedo.sobre && lista()) cos("mano", dedo.x + 2, dedo.y + 3);
        const d = reg.deseo(id);
        if (d && P.libre && !P.dormida && [ "sienta", "feliz" ].includes(P.pose) && !vara && !dedo && reloj > sinPensar && !panelAbierto()) pensar(d === "comida" ? D.comidas[0] : d === "bano" ? "esponja" : d === "juego" ? D.bola : "mano");
        pantalla.imageSmoothingEnabled = false;
        pantalla.drawImage(C, 0, lienzo.height - H * esc_, W * esc_, H * esc_);
    }
    function dibujarBola() {
        if (bola.en === "boca") {
            const [x, y] = ancla(0);
            cos(bola.n, x + P.dir * 3, y + 1);
        } else {
            sombra(bola.x, Math.max(4, 7 - bola.alt * .03), .24);
            cos(bola.n, bola.x, SUELO - bola.alt - R_BOLA, bola.giro);
        }
    }
    function cuadro(ahora) {
        if (!vivo) return;
        const dt = Math.min(.05, Math.max(0, (ahora - antes) / 1e3));
        antes = ahora;
        tic(dt);
        dibujar(dt);
        requestAnimationFrame(cuadro);
    }
    function tic(dt) {
        reloj += dt;
        const objetivo = id === "alien" && !tina && P.pose !== "come" ? K * alturaAlien(reloj * 1000, P.pose === "duerme") : 0;
        if (id !== "alien" || tina) vuelo = 0;
        vuelo += (objetivo - vuelo) * (1 - Math.exp(-dt * 12));
        P.t += dt;
        P.parpadeo -= dt;
        if (P.parpadeo < 0) P.parpadeo = az(2.4, 5);
        if (comida && !comida.quieta) {
            if (comida.alt > 0 || comida.vy > 0) {
                comida.vy -= G * dt;
                comida.alt += comida.vy * dt;
                comida.x += comida.vx * dt;
                if (comida.alt <= 0 && comida.vy < 0) {
                    comida.alt = 0;
                    sonar("ficha");
                    if (comida.vy < -110) comida.vy *= -.3, comida.vx *= .2; else comida.vy = 0, comida.vx = 0, 
                    comida.quieta = true;
                }
            }
        }
        if (bola) {
            if (bola.en === "suelo" || bola.en === "aire") {
                const quieta = fisica(bola, dt);
                if (quieta && bola.en === "aire" && P.libre) bola.en = "suelo";
            } else if (bola.en === "nariz") {
                const x0 = bola.x;
                bola.x += (P.x + P.dir * (bocaComiendo() + 6) - bola.x) * Math.min(1, dt * 14);
                bola.alt = 0;
                bola.giro += (bola.x - x0) / 7;
            }
        }
        moverVara(dt);
        if (P.guion) {
            const r = P.guion.next(dt);
            if (r.done && P.guion) descansa();
        }
        enjuagar(dt);
        if (pendiente && (reloj > pendiente.hasta || pendiente.h !== herr)) pendiente = null;
        if (pendiente && !comida && lista()) {
            const f = pendiente.fn;
            pendiente = null;
            f();
        }
        if (reg.brilla(id) && Math.random() < dt * 1.1) mota("brillo", P.x + az(-24, 24), SUELO - P.alt - az(6, 50), {
            dura: .8
        });
    }
    const punto = e => {
        const r = lienzo.getBoundingClientRect();
        return {
            x: (e.clientX - r.left) / S,
            y: H - (r.bottom - e.clientY) / S
        };
    };
    function* gozar() {
        yield* espera(.07, "sienta");
        while (reloj - P.mimado < .7) {
            pon("mimo");
            yield;
        }
        yield* espera(.8, "feliz");
        descansa();
    }
    function mimar(primera) {
        P.mimado = reloj;
        ultimaAccion = reloj;
        if (lista() && P.pose !== "mimo") {
            P.guion = gozar();
            P.libre = true;
            P.dormida = false;
        }
        if (!primera && mimoAcum < 70) return;
        mimoAcum = 0;
        sonar("mimo");
        if (o.vibrar) o.vibrar(8);
        corazones(1);
        cuidado("mimo");
    }
    lienzo.addEventListener("pointerdown", e => {
        e.preventDefault();
        try {
            lienzo.setPointerCapture(e.pointerId);
        } catch (x) {}
        const p = punto(e);
        dedo = {
            ...p,
            sobre: enCuerpo(p),
            rec: 0
        };
        ultimaAccion = reloj;
        if (panelAbierto()) return;
        if (herr === "juego" && juguete === "bola") lanzar(p.x, p.y);
    });
    lienzo.addEventListener("pointermove", e => {
        if (!dedo) return;
        const p = punto(e), d = Math.hypot(p.x - dedo.x, p.y - dedo.y);
        dedo.x = p.x;
        dedo.y = p.y;
        dedo.rec += d;
        dedo.sobre = enCuerpo(p);
        ultimaAccion = reloj;
        if (herr === "bano") frotar(p, d);
        if (herr === "mimo" && dedo.sobre && lista() && !panelAbierto()) {
            mimoAcum += d;
            mimar(false);
        }
    });
    const soltar = () => {
        if (dedo && herr === "mimo" && dedo.rec < 6 && lista() && !panelAbierto()) {
            if (dedo.sobre) mimar(true); else if (dedo.y > SUELO - 50) {
                const x = lim(dedo.x, MIN, MAX());
                P.dormida = false;
                P.guion = function*() {
                    yield* ir(x);
                    descansa();
                }();
            }
        }
        dedo = null;
    };
    lienzo.addEventListener("pointerup", soltar);
    lienzo.addEventListener("pointercancel", soltar);
    function* aterriza() {
        while (P.alt > 0) {
            P.vy -= G * .7 * (yield);
            P.alt = Math.max(0, P.alt + P.vy * .016);
            pon("salto");
            P.cuadro = 2;
        }
        P.vy = 0;
        yield* espera(.1, "pie");
        descansa();
    }
    function cambiarHerr(h) {
        herr = h;
        if (h !== "bano") {
            if (tina && !tina.va) tina = null;
            espuma = [];
            enjuaga = false;
        }
        if (h !== "juego") {
            bola = null;
            vara = null;
            cuenta = 0;
        }
        sinPensar = reloj + 1.5;
        lado();
        bandeja();
        ayuda();
    }
    function elegir(h) {
        if (h === "truco") {
            if (reg.nivel(id) < 2) {
                sonar("no");
                return decir("Reach 2 hearts and you'll learn a trick together ♥");
            }
            if (herr === "bano" || !lista() && !vara) return;
            if (vara || bola) cambiarHerr("mimo");
            P.alt = 0;
            return empieza(truco());
        }
        if (h === "moda") {
            sonar("ropa");
            comida = null;
            cambiarHerr("mimo");
            panel(true);
            ayuda();
            P.alt = 0;
            P.giro = 0;
            return empieza(function*() {
                yield* ir(W * .27);
                P.dir = 1;
                descansa();
            }(), true);
        }
        if (h === herr) return;
        if (comida || tina && !tina.lista) return;
        const jugando = herr === "juego", banando = herr === "bano";
        cambiarHerr(h);
        sonar("tecla");
        if (jugando || banando) {
            P.giro = 0;
            empieza(aterriza(), true);
        }
        if (h === "bano") {
            P.alt = 0;
            empieza(alBano());
        }
        if (h === "juego") {
            juguete = "bola";
            sacarBola();
            lado();
            bandeja();
        }
    }
    function elegirJuguete(j) {
        if (juguete === j && (j === "vara" ? vara : bola)) return;
        juguete = j;
        cuenta = 0;
        sonar("tecla");
        if (j === "vara") {
            bola = null;
            vara = {
                x: W * .6,
                y: 30,
                vx: 0,
                huye: 0
            };
            P.alt = 0;
            empieza(perseguir());
        } else {
            vara = null;
            sacarBola();
            empieza(aterriza(), true);
        }
        lado();
        bandeja();
        ayuda();
    }
    function cambiar(d) {
        const L = o.mias(), k = L.indexOf(id);
        id = L[(k + d + L.length) % L.length];
        D = MASCOTAS[id];
        prueba = null;
        comida = null;
        pendiente = null;
        tina = null;
        cambiarHerr("mimo");
        juguete = "bola";
        Object.assign(P, {
            alt: 0,
            v: 0,
            vy: 0,
            giro: 0,
            x: d > 0 ? W - 70 : MIN - 10,
            dir: d > 0 ? -1 : 1,
            mimado: -9
        });
        tira(id, reg.piel(id));
        sonar("hoja");
        empieza(function*() {
            yield* ir(panelAbierto() ? W * .27 : casa());
            P.dir = 1;
            yield* contento(.9, 1);
            descansa();
        }(), true);
        if (panelAbierto()) panel(true);
        pintarTodo();
    }
    raiz.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.h) return elegir(b.dataset.h);
        if (b.dataset.comida) return dar(b.dataset.comida);
        if (b.dataset.juguete) return elegirJuguete(b.dataset.juguete);
        if (b.dataset.piel) {
            const x = b.dataset.piel;
            if (reg.tienePiel(id, x)) {
                reg.ponerPiel(id, x);
                prueba = null;
                guardar();
                sonar("ropa");
                corazones(2);
            } else {
                prueba = x;
                sonar("tecla");
            }
            tira(id, x);
            brillos(12, P.x, SUELO - 28, 28);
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
            corazones(5);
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
    for (const r of [ COSAS, "assets/mascotas/tina_atras.png", "assets/mascotas/tina_frente.png" ]) imagen(r);
    pintarTodo();
    decir(uno([ `${nombre()} is happy to see you ♥`, `Hi! ${nombre()} was waiting for you ♥` ]), 2800);
    empieza(function*() {
        yield* ir(casa());
        yield* contento(1.2, 2);
        descansa();
    }(), true);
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
            comida: comida && {
                ...comida
            },
            bola: bola && {
                ...bola
            },
            vara: vara && {
                ...vara
            },
            tina: !!(tina && tina.lista),
            W: W,
            H: H,
            S: S,
            SUELO: SUELO,
            cuadro: aspecto().n,
            boca: ancla(0),
            reloj: reloj
        })
    };
}