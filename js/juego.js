import { selectorJuego } from "./juegoComun.js";
import { crearAmbiente } from "./ambiente.js";

import { HTML_VOLVER, cablearVolver, crearPausa, blindarToques } from "./juegoComun.js";

const DURACION_MS = 4e4;

const CORAZONES = 3;

const CLAVE_RECORD = "baozi_record_juego";

const CLAVE_DIFICULTAD = "baozi_dificultad_juego";

export const DIFICULTADES = {
    easy: {
        nombre: "EASY",
        v0: .32,
        dv: .3,
        cada0: 760,
        cada1: 430,
        ch0: .1,
        dch: .1
    },
    normal: {
        nombre: "NORMAL",
        v0: .46,
        dv: .46,
        cada0: 620,
        cada1: 320,
        ch0: .14,
        dch: .14
    },
    hard: {
        nombre: "HARD",
        v0: .62,
        dv: .62,
        cada0: 500,
        cada1: 250,
        ch0: .18,
        dch: .16
    }
};

const BUENAS = [ "comida/comida_manzana.png", "comida/comida_naranja.png", "comida/comida_bao.png", "comida/comida_onigiri.png", "comida/comida_dumpling.png", "comida/comida_grillo1.png" ];

const PODERES = {
    iman: {
        src: "juegos/poder_iman.png",
        ms: 6e3,
        texto: "MAGNET!"
    },
    reloj: {
        src: "juegos/poder_reloj.png",
        ms: 0,
        texto: "+5 SECONDS!"
    },
    sombrilla: {
        src: "juegos/poder_sombrilla.png",
        ms: 0,
        texto: "UMBRELLA!"
    },
    doble: {
        src: "juegos/poder_doble.png",
        ms: 8e3,
        texto: "DOUBLE!"
    }
};

const TORMENTA_MS = 8e3;

const PEDIDO_PREMIO = 10;

const DORADO = "comida/juego_bao_dorado.png";

const CHILE = "comida/juego_chile.png";

const claveRecord = dif => dif === "normal" ? CLAVE_RECORD : `${CLAVE_RECORD}_${dif}`;

export function leerRecord(dif = null) {
    if (!dif) return Math.max(...Object.keys(DIFICULTADES).map(d => leerRecord(d)));
    try {
        return Number(localStorage.getItem(claveRecord(dif))) || 0;
    } catch (e) {
        return 0;
    }
}

function guardarRecord(dif, n) {
    try {
        localStorage.setItem(claveRecord(dif), String(n));
    } catch (e) {}
}

function leerDificultad() {
    try {
        const d = localStorage.getItem(CLAVE_DIFICULTAD);
        return DIFICULTADES[d] ? d : "normal";
    } catch (e) {
        return "normal";
    }
}

function multiplicador(combo) {
    return combo >= 16 ? 4 : combo >= 10 ? 3 : combo >= 5 ? 2 : 1;
}

export function iniciarJuego(contenedor, opts) {
    const {arte: arte, sprite: sprite, cambiarCara: cambiarCara, sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}} = opts;
    let dif = leerDificultad();
    let D = DIFICULTADES[dif];
    let record = leerRecord(dif);
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-snack con-cuarto" id="area-minijuego">\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip" id="juego-puntos">0</span>\n        <span class="juego-chip juego-combo oculto" id="juego-combo">x2</span>\n        <span class="juego-corazones" id="juego-corazones">${"<i></i>".repeat(CORAZONES)}</span>\n        <span class="juego-chip" id="minijuego-tiempo">40</span>\n      </div>\n      <div class="juego-record" id="juego-record">BEST ${record}</div>\n      <div class="snack-pedido oculto" id="juego-pedido"></div>\n      <div class="snack-poderes" id="juego-poderes"></div>\n      <div class="juego-cielo" id="juego-cielo"></div>\n      <div class="juego-personaje" id="caja-cara-minijuego">${sprite("ojo_base_energia_alta.png", "boca_base_feliz.png")}</div>\n      ${opts.bannerMotion || ""}\n      <div class="pista-minijuego" id="juego-pista">Drag or tilt · catch the snacks, not the chili · fill the order for +10</div>\n      <div class="juego-cuenta oculto" id="juego-cuenta">3</div>\n      <div class="juego-dificultad" id="juego-dificultad">\n        <div class="juego-dificultad-titulo">SNACK RAIN</div>\n        <div class="juego-dificultad-botones">\n          ${Object.entries(DIFICULTADES).map(([id, d]) => `<button class="boton ${id === dif ? "" : "boton-fantasma"}" data-dificultad="${id}">${d.nombre}<small>best ${leerRecord(id)}</small></button>`).join("")}\n        </div>\n      </div>\n    </div>`;
    crearAmbiente(contenedor.querySelector("#area-minijuego"), "snack", opts.arte);
    const area = contenedor.querySelector("#area-minijuego");
    blindarToques(area);
    const menus=[["haws","tea","bun"],["arepa","bunuelos","empanada"],["dango","taiyaki","ice"],["cookie","cocoa","cane"]];
    let market=0, foods=[];
    const today=new Date();
    selectorJuego(area,"Market",["Hangzhou","Colombian bakery","Matsuri","Christmas"],i=>{
        market=i;
        area.dataset.market=i;
        foods=[...menus[i].map(name=>"juegos/snack_"+name+".png"),...BUENAS.slice(0,3)];
    },today.getMonth()===11 && today.getDate()>=20 ? 3 : Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000)%4);
    const cielo = contenedor.querySelector("#juego-cielo");
    const pj = contenedor.querySelector("#caja-cara-minijuego");
    const $ = id => contenedor.querySelector(`#${id}`);
    const st = {
        x: .5,
        objetivo: .5,
        puntos: 0,
        atrapadas: 0,
        combo: 0,
        corazones: CORAZONES,
        items: [],
        empezo: 0,
        ultimo: 0,
        proximo: 0,
        vivo: true,
        terminado: false,
        caraHasta: 0,
        extra: 0,
        poder: {},
        escudo: false,
        proxPoder: 0,
        pedido: [],
        pedidos: 0,
        picantes: 0,
        poderes: 0,
        mejorCombo: 0,
        tormenta: false
    };
    let contando = false;
    const pausa = crearPausa(area, {
        activa: () => st.vivo && !st.terminado && (st.empezo > 0 || contando),
        alSeguir: ms => {
            if (st.empezo) {
                st.empezo += ms;
                st.proximo += ms;
                st.proxPoder += ms;
                for (const k of Object.keys(st.poder)) st.poder[k] += ms;
            }
            if (st.caraHasta) st.caraHasta += ms;
            st.ultimo = 0;
            if (st.empezo && opts.alEmpezar) opts.alEmpezar();
        }
    });
    const mover = clientX => {
        const r = area.getBoundingClientRect();
        st.objetivo = Math.min(.94, Math.max(.06, (clientX - r.left) / r.width));
    };
    let dedoHasta = 0;
    area.addEventListener("pointerdown", e => {
        if (e.target.closest("button")) return;
        dedoHasta = performance.now() + 1200;
        mover(e.clientX);
    });
    const soltarDedo = () => {
        dedoHasta = Math.min(dedoHasta, performance.now() + 250);
    };
    area.addEventListener("pointerup", soltarDedo);
    area.addEventListener("pointercancel", soltarDedo);
    area.addEventListener("pointermove", e => {
        if (e.buttons || e.pointerType === "touch") {
            dedoHasta = performance.now() + 1200;
            mover(e.clientX);
        }
    });
    const teclas = e => {
        if (e.key === "ArrowLeft") st.objetivo = Math.max(.06, st.objetivo - .12);
        if (e.key === "ArrowRight") st.objetivo = Math.min(.94, st.objetivo + .12);
    };
    window.addEventListener("keydown", teclas);
    cablearVolver(contenedor, () => {
        if (!st.vivo || st.terminado) return;
        if (!st.empezo) alSalir(); else terminar();
    });
    function cara(ojo, boca, ms = 380) {
        const el = pj.querySelector(".sprite-cara");
        cambiarCara(el, ojo, boca);
        st.caraHasta = performance.now() + ms;
    }
    function nuevoItem(t) {
        const avance = Math.min(1, (t - st.empezo) / DURACION_MS);
        const r = Math.random();
        let tipo = r < D.ch0 + avance * D.dch ? "chile" : r < D.ch0 + .07 + avance * D.dch ? "dorado" : "buena";
        if (st.tormenta && tipo === "chile") tipo = "buena";
        let poder = null;
        if (!st.tormenta && t > st.proxPoder) {
            const l = [ "iman", "reloj", "doble", ...st.escudo ? [] : [ "sombrilla" ] ].filter(k => k !== st.ultimoPoder);
            poder = st.ultimoPoder = l[Math.floor(Math.random() * l.length)];
            tipo = "poder";
            st.proxPoder = t + 8e3 + Math.random() * 4e3;
        }
        const falta = st.pedido.filter(p => !p.ya);
        const que = falta.length && Math.random() < .42 ? falta[Math.floor(Math.random() * falta.length)].src : foods[Math.floor(Math.random() * foods.length)];
        const src = poder ? PODERES[poder].src : tipo === "chile" ? CHILE : tipo === "dorado" ? DORADO : que;
        const el = document.createElement("img");
        el.className = `juego-item ${tipo}`;
        el.src = arte(src);
        el.alt = "";
        el.draggable = false;
        const item = {
            el: el,
            tipo: tipo,
            poder: poder,
            src: src,
            x: .08 + Math.random() * .84,
            y: -.12,
            v: D.v0 + avance * D.dv + Math.random() * .08,
            giro: (Math.random() - .5) * 40
        };
        cielo.appendChild(el);
        st.items.push(item);
    }
    function quitar(item, clase = "") {
        st.items = st.items.filter(i => i !== item);
        if (clase) {
            item.el.classList.add(clase);
            setTimeout(() => item.el.remove(), 300);
        } else item.el.remove();
    }
    function flotante(texto, x, clase = "") {
        const f = document.createElement("div");
        f.className = `juego-flota ${clase}`;
        f.textContent = texto;
        f.style.left = `${x * 100}%`;
        cielo.appendChild(f);
        setTimeout(() => f.remove(), 700);
    }
    function atrapar(item) {
        if (!st.vivo || st.terminado) return;
        if (item.tipo === "chile" && st.escudo) {
            st.escudo = false;
            sonar("tejo");
            flotante("Phew!", item.x, "oro");
            quitar(item, "comido");
            pintarPoderes();
            return;
        }
        if (item.tipo === "poder") {
            const p = PODERES[item.poder];
            st.poderes += 1;
            if (item.poder === "reloj") st.extra += 5e3; else if (item.poder === "sombrilla") st.escudo = true; else st.poder[item.poder] = performance.now() + p.ms;
            sonar("poder");
            vibrar([ 15, 25, 15 ]);
            cara("ojo_especial_euforico.png", "boca_especial_euforico.png", 600);
            flotante(p.texto, item.x, "oro");
            quitar(item, "comido");
            pintarPoderes();
            return;
        }
        if (item.tipo === "chile") {
            st.picantes += 1;
            st.corazones -= 1;
            st.combo = 0;
            sonar("no");
            vibrar([ 30, 40, 30 ]);
            cara("ojo_especial_asqueado.png", "boca_especial_asqueado.png", 700);
            pj.classList.remove("pica");
            void pj.offsetWidth;
            pj.classList.add("pica");
            flotante("HOT!", item.x, "mal");
            quitar(item, "comido");
            pintarHud();
            if (st.corazones <= 0) terminar();
            return;
        }
        st.combo += 1;
        const base = item.tipo === "dorado" ? 5 : 1;
        st.mejorCombo = Math.max(st.mejorCombo, st.combo);
        const gana = base * multiplicador(st.combo) * (st.poder.doble ? 2 : 1);
        st.puntos += gana;
        st.atrapadas += 1;
        sonar("atrapar");
        vibrar(15);
        cara("ojo_base_energia_alta.png", "boca_especial_sorprendido.png", 260);
        flotante(`+${gana}`, item.x, item.tipo === "dorado" ? "oro" : "");
        quitar(item, "comido");
        servirPedido(item);
        pintarHud();
    }
    function nuevoPedido() {
        const guest=["Lina","Mei","Ming","Sol"][(market+st.pedidos)%4];
        const first=foods[(market+st.pedidos)%3];
        const l = [first,...foods.filter(f=>f!==first).sort(()=>Math.random()-.5).slice(0,2)];
        st.pedido = l.map(src => ({
            src: src,
            ya: false
        }));
        const c = $("juego-pedido");
        c.classList.remove("oculto", "listo");
        c.innerHTML = `<small><img class="mj-guest" src="${arte("npcs/npc_"+["coleccionista","comerciante","fotografo","chef"][(market+st.pedidos)%4]+".png")}" alt="">${guest}</small>${l.map(s => `<span><img src="${arte(s)}" alt="" draggable="false" /></span>`).join("")}<b>+${PEDIDO_PREMIO}</b>`;
    }
    function servirPedido(item) {
        if (item.tipo !== "buena" || !st.pedido.length) return;
        const i = st.pedido.findIndex(p => p.src === item.src && !p.ya);
        if (i < 0) return;
        st.pedido[i].ya = true;
        const c = $("juego-pedido");
        c.querySelectorAll("span")[i].classList.add("ya");
        if (st.pedido.some(p => !p.ya)) return;
        st.pedido = [];
        st.pedidos += 1;
        st.puntos += PEDIDO_PREMIO;
        c.classList.add("listo");
        sonar("guardado");
        flotante(`ORDER! +${PEDIDO_PREMIO}`, st.x, "oro");
        setTimeout(() => st.vivo && !st.terminado && !st.tormenta && nuevoPedido(), 900);
    }
    function pintarPoderes() {
        const c = $("juego-poderes"), t = performance.now();
        const l = Object.keys(st.poder).map(k => [ k, Math.max(0, (st.poder[k] - t) / PODERES[k].ms) ]);
        if (st.escudo) l.push([ "sombrilla", 1 ]);
        const clave = l.map(([k]) => k).join();
        if (c.dataset.clave !== clave) {
            c.dataset.clave = clave;
            c.innerHTML = l.map(([k]) => `<span data-p="${k}"><img src="${arte(PODERES[k].src)}" alt="" /><i></i></span>`).join("");
        }
        for (const [k, f] of l) c.querySelector(`[data-p="${k}"] i`).style.transform = `scaleX(${f.toFixed(2)})`;
        pj.classList.toggle("con-sombrilla", st.escudo);
    }
    function inclinar(objetivo) {
        if (performance.now() < dedoHasta || !Number.isFinite(objetivo)) return;
        st.objetivo = Math.min(.94, Math.max(.06, objetivo));
    }
    function pintarHud() {
        $("juego-puntos").textContent = String(st.puntos);
        const m = multiplicador(st.combo);
        const c = $("juego-combo");
        c.textContent = `x${m}`;
        c.classList.toggle("oculto", m < 2);
        const cs = [ ...$("juego-corazones").children ];
        cs.forEach((h, i) => h.classList.toggle("vacio", i >= st.corazones));
    }
    function cuadro(t) {
        if (!st.vivo) return;
        requestAnimationFrame(cuadro);
        if (!st.empezo) return;
        if (pausa.pausado()) {
            st.ultimo = 0;
            return;
        }
        const dt = Math.min(50, t - (st.ultimo || t)) / 1e3;
        st.ultimo = t;
        if (st.terminado) return;
        const restante = Math.max(0, DURACION_MS + st.extra - (t - st.empezo));
        for (const k of Object.keys(st.poder)) if (t > st.poder[k]) delete st.poder[k];
        pintarPoderes();
        if (!st.tormenta && restante < TORMENTA_MS) {
            st.tormenta = true;
            st.pedido = [];
            $("juego-pedido").classList.add("oculto");
            area.classList.add("tormenta");
            sonar("tormenta");
            vibrar([ 30, 30, 30, 30, 60 ]);
            const b = document.createElement("div");
            b.className = "snack-cartel";
            b.textContent = "SNACK STORM!";
            area.appendChild(b);
            setTimeout(() => b.remove(), 1800);
        }
        $("minijuego-tiempo").textContent = String(Math.ceil(restante / 1e3));
        if (restante <= 0) {
            terminar();
            return;
        }
        st.x += (st.objetivo - st.x) * Math.min(1, dt * 12);
        pj.style.left = `${st.x * 100}%`;
        pj.classList.toggle("mira-izq", st.objetivo < st.x - .01);
        if (st.caraHasta && t > st.caraHasta) {
            st.caraHasta = 0;
            cambiarCara(pj.querySelector(".sprite-cara"), "ojo_base_energia_alta.png", "boca_base_feliz.png");
        }
        if (t > st.proximo) {
            nuevoItem(t);
            const avance = Math.min(1, (t - st.empezo) / DURACION_MS);
            st.proximo = t + (D.cada0 - avance * (D.cada0 - D.cada1) + Math.random() * 200) * (st.tormenta ? .42 : 1);
        }
        for (const it of [ ...st.items ]) {
            it.y += it.v * dt;
            if (st.poder.iman && it.tipo !== "chile" && it.y > .1) {
                const d = st.x - it.x;
                if (Math.abs(d) < .42) it.x += Math.sign(d) * Math.min(Math.abs(d), dt * .75);
            }
            it.el.style.transform = `translate(-50%, -50%) rotate(${it.giro * it.y}deg)`;
            it.el.style.left = `${it.x * 100}%`;
            it.el.style.top = `${it.y * 100}%`;
            if (it.y > .7 && it.y < .88 && Math.abs(it.x - st.x) < .08) {
                atrapar(it);
            } else if (it.y > 1.12) {
                if (it.tipo !== "chile" && it.tipo !== "poder" && !st.tormenta) st.combo = 0;
                quitar(it);
                pintarHud();
            }
        }
    }
    function terminar() {
        if (st.terminado) return;
        st.terminado = true;
        pausa.destruir();
        const nuevoRecord = st.puntos > record;
        if (nuevoRecord) guardarRecord(dif, st.puntos);
        for (const it of st.items) it.el.remove();
        st.items = [];
        setTimeout(() => {
            detener();
            alTerminar({
                puntos: st.puntos,
                atrapadas: st.atrapadas,
                market, pedidos: st.pedidos,
                picantes: st.picantes,
                poderes: st.poderes,
                combo: st.mejorCombo,
                record: Math.max(record, st.puntos),
                nuevoRecord: nuevoRecord,
                dificultad: dif
            });
        }, 400);
    }
    function detener() {
        st.vivo = false;
        pausa.destruir();
        window.removeEventListener("keydown", teclas);
    }
    function arrancar() {
        if (!st.vivo || st.terminado) return;
        const cuenta = $("juego-cuenta");
        cuenta.classList.remove("oculto");
        contando = true;
        let n = 3;
        const tic = setInterval(() => {
            if (!st.vivo || st.terminado) {
                clearInterval(tic);
                return;
            }
            if (pausa.pausado()) return;
            n -= 1;
            if (n > 0) cuenta.textContent = String(n); else {
                clearInterval(tic);
                contando = false;
                cuenta.textContent = "GO!";
                setTimeout(() => cuenta.remove(), 500);
                st.empezo = performance.now();
                st.proximo = st.empezo + 200;
                st.proxPoder = st.empezo + 5e3;
                nuevoPedido();
                if (opts.alEmpezar) opts.alEmpezar();
                const pista = $("juego-pista");
                if (pista) setTimeout(() => pista.classList.add("oculto"), 3500);
            }
        }, 600);
    }
    for (const b of contenedor.querySelectorAll("[data-dificultad]")) {
        b.addEventListener("pointerdown", e => e.stopPropagation());
        b.addEventListener("click", e => {
            e.stopPropagation();
            dif = b.dataset.dificultad;
            D = DIFICULTADES[dif];
            record = leerRecord(dif);
            try {
                localStorage.setItem(CLAVE_DIFICULTAD, dif);
            } catch (err) {}
            $("juego-record").textContent = `${D.nombre} · BEST ${record}`;
            $("juego-dificultad").remove();
            sonar("tocar");
            let espera = null;
            try {
                espera = opts.alElegir ? opts.alElegir() : null;
            } catch (err) {
                espera = null;
            }
            if (espera && typeof espera.then === "function") espera.then(arrancar, arrancar); else arrancar();
        });
    }
    requestAnimationFrame(cuadro);
    return {
        detener: detener,
        inclinar: inclinar,
        terminar: terminar,
        estado: () => st,
        usandoDedo: () => performance.now() < dedoHasta,
        _pausado: () => pausa.pausado()
    };
}

export function ejesDePantalla(ax, ay, az, angulo = 90) {
    const g = 9.81;
    const a = (Math.round(angulo / 90) * 90 % 360 + 360) % 360;
    const der = {
        0: [ 1, 0 ],
        90: [ 0, -1 ],
        180: [ -1, 0 ],
        270: [ 0, 1 ]
    }[a];
    const arr = {
        0: [ 0, 1 ],
        90: [ 1, 0 ],
        180: [ 0, -1 ],
        270: [ -1, 0 ]
    }[a];
    const vertical = (ax * arr[0] + ay * arr[1]) / g;
    return {
        lateral: -(ax * der[0] + ay * der[1]) / g,
        arriba: vertical + az / g,
        vertical: vertical,
        z: az / g
    };
}

const CLAVE_SIGNO = "baozi_volante_signo";

function signoGuardado() {
    try {
        const s = Number(localStorage.getItem(CLAVE_SIGNO));
        return s === 1 || s === -1 ? s : null;
    } catch (e) {
        return null;
    }
}

function guardarSigno(s) {
    try {
        localStorage.setItem(CLAVE_SIGNO, String(s));
    } catch (e) {}
}

export class Volante {
    constructor({rango: rango = .3, calibrar: calibrar = 8, signo: signo = undefined} = {}) {
        this.rango = rango;
        this.calibrar = calibrar;
        this.signoConocido = signo === undefined ? signoGuardado() : signo;
        this.signo = this.signoConocido || 1;
        this.seguro = false;
        this.recalibrar();
    }
    recalibrar() {
        this.faltan = this.calibrar;
        this.suma = 0;
        this.sumaVertical = 0;
        this.sumaZ = 0;
        this.n = 0;
        this.base = 0;
        this.suave = null;
    }
    centrarEn(pos) {
        if (this.faltan > 0 || this.suave === null || !Number.isFinite(pos)) return;
        const f = Math.max(-1, Math.min(1, (pos - .5) / .44));
        const quiero = f * this.rango;
        this.base += this.suave - quiero;
        this.suave = quiero;
    }
    leer(ax, ay, az, angulo) {
        if (![ ax, ay, az ].every(Number.isFinite)) return null;
        const {lateral: lateral, vertical: vertical, z: z} = ejesDePantalla(ax, ay, az, angulo);
        if (this.faltan > 0) {
            this.suma += lateral;
            this.sumaVertical += vertical;
            this.sumaZ += z;
            this.n++;
            this.faltan--;
            if (this.faltan === 0) {
                const ver = this.sumaVertical / this.n;
                if (Math.abs(ver) >= .3) {
                    this.signo = ver < 0 ? -1 : 1;
                    this.seguro = true;
                    if (this.signo !== this.signoConocido) guardarSigno(this.signo);
                    this.signoConocido = this.signo;
                } else if (this.signoConocido) this.signo = this.signoConocido; else this.signo = this.sumaZ / this.n < 0 ? -1 : 1;
                this.base = this.suma / this.n * this.signo;
            }
            return null;
        }
        const v = lateral * this.signo - this.base;
        this.suave = this.suave === null ? v : this.suave + (v - this.suave) * .35;
        const f = Math.max(-1, Math.min(1, this.suave / this.rango));
        return .5 + f * .44;
    }
}