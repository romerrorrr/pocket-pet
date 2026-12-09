import * as Fiestas from "./fiestas.js";

import * as Sonido from "./sonido.js";

import * as Musica from "./musica.js";

import * as Personaje from "./personaje.js";

import { spriteCara } from "./render.js";

import { escribir } from "./dialogo.js";

import { arte } from "./arte.js";

import { vibrar } from "./actuadores.js";

import * as E from "./fiesta_escena.js";

import { CARTA_NAVIDAD } from "./fiesta_datos.js";

let ctx = null;

let est = nuevoEstado();

let limpiar = [];

function nuevoEstado() {
    return {
        novena: {},
        juegos: {},
        santa: {},
        regalos: {},
        uvas: {},
        maleta: {},
        abrazo: {},
        viejo: {},
        inocentes: {},
        avisos: {}
    };
}

export function iniciar(c) {
    ctx = c;
}

let precargado = false;

function precargar() {
    if (precargado) return;
    precargado = true;
    E.precargar(E.PRECARGA);
}

export function aObjeto() {
    return JSON.parse(JSON.stringify(est));
}

export function desdeObjeto(o) {
    est = nuevoEstado();
    if (!o || typeof o !== "object") return;
    for (const k of Object.keys(est)) if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) est[k] = o[k];
    for (const v of Object.values(est.viejo)) {
        if (!v || typeof v !== "object") continue;
        v.atras = limpiarLista(v.atras, 8);
        v.deseos = limpiarLista(v.deseos, 12);
    }
}

const limpiarLista = (l, n) => (Array.isArray(l) ? l : []).filter(x => typeof x === "string").map(x => x.slice(0, 80)).slice(0, n);

const claveDia = (f = new Date) => `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}-${String(f.getDate()).padStart(2, "0")}`;

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const azar = l => l[Math.floor(Math.random() * l.length)];

function unaVez(grupo, clave) {
    const g = est.avisos[grupo] || (est.avisos[grupo] = {});
    if (g[clave]) return false;
    g[clave] = Date.now();
    return true;
}

export function estadoParaPieza(f = new Date) {
    const anio = Fiestas.anioDeTemporada(f);
    const temporada = Fiestas.esTemporadaNavidad(f);
    const dia = Fiestas.diaDeNovena(f);
    const t = ctx && ctx.tienda();
    const abiertos = !!(est.regalos[anio] && est.regalos[anio].abiertos);
    const conViejo = !!(t && t.tiene("anioviejo") && t.estaPuesta("anioviejo"));
    return {
        pesebre: dia || (temporada ? 10 : 0),
        regalosAbiertos: temporada && abiertos,
        regalosParaAbrir: temporada && Fiestas.regalosAbribles(f) && !abiertos,
        anioViejo: conViejo ? Fiestas.anioQueSeVa(f) : 0,
        maleta: Fiestas.esHoraDeMaleta(f) && !est.maleta[Fiestas.anioQueSeVa(f)]
    };
}

export function accesorioDelDia(f = new Date) {
    if (Fiestas.esDiaDeGorro(f)) return "gorronoel";
    if (Fiestas.esDiaDeAmarillo(f)) return "amarillo";
    return null;
}

let abrazoHasta = 0;

let uvasAutoEn = 0;

export function tick(f = new Date) {
    if (!ctx) return false;
    const t0 = ctx.tienda();
    if (t0 && t0.tiene("anioviejo") && Fiestas.anioViejoVencido(f)) {
        t0.consumir("anioviejo");
        ctx.guardarTodo();
    }
    if (!ctx.puedeContar()) return false;
    const hoy = claveDia(f);
    const anio = Fiestas.anioDeTemporada(f);
    const h = f.getHours();
    const md = (f.getMonth() + 1) * 100 + f.getDate();
    if (Fiestas.esCincoPaLasDoce(f) && unaVez("cinco", String(f.getFullYear()))) {
        abrazoHasta = Date.now() + 4 * 6e4;
        ctx.decirDos("Faltan cinco pa' las doce… five minutes left of this year.", "Thank you for every day of it. Can I have a hug? ♥", 6e3, 9e3);
        ctx.companeroFesteja("Best year of my life. Because of you ♥", 8e3);
        return true;
    }
    const sinUvas = Fiestas.esDiaDeUvas(f) && !est.uvas[f.getFullYear()];
    if (sinUvas && h === 0 && f.getMinutes() < 15 && !uvasAutoEn) {
        uvasAutoEn = Date.now() + 7e3;
        ctx.decir("Quick, quick! The 12 grapes!!", 4e3);
        setTimeout(() => {
            if (ctx.vista() === "cara" && !est.uvas[(new Date).getFullYear()]) abrirUvas();
        }, 7e3);
        return true;
    }
    if (Fiestas.esDiaDeInocentes(f) && !est.inocentes[anio]) {
        est.inocentes[anio] = Date.now();
        ctx.guardarTodo();
        const b = azar([ [ "Oh no… I ate ALL the buñuelos. And the natilla. And your coins fell down the drain…", "¡Inocente palomita! ♥ Just kidding! Today is Día de los Inocentes in Colombia." ], [ "Bad news… the shop closed forever and Santa took the tree back…", "¡Inocente palomita! ♥ December 28th is for pranks in Colombia!" ] ]);
        ctx.decirDos(b[0], b[1], 5500, 7e3);
        ctx.companeroFesteja("Hehe… I knew it the whole time.", 6200);
        return true;
    }
    const nov = Fiestas.nocheDeNovena(f);
    if (nov && !(est.novena[anio] || []).includes(nov) && unaVez("novena", hoy)) {
        ctx.decirDos(nov === 1 ? "Tonight the Novena starts! Nine nights of carols, natilla and buñuelos ♥" : `Novena time! Night ${nov} of 9 ♥`, "Tap the little nativity scene on the tatami and let's pray together ♥");
        ctx.companeroFesteja(nov === 1 ? "I'll bring the buñuelos!" : "I'm ready! ♪");
        return true;
    }
    if (Fiestas.esNocheDeSanta(f) && unaVez("santa", hoy)) {
        ctx.decirDos("Did you hear that? Sleigh bells…", "Keep an eye on the window tonight… if you catch Santa, he drops a present! ♥");
        return true;
    }
    if ((md === 1225 || md === 1226) && !(est.regalos[anio] && est.regalos[anio].abiertos) && unaVez("regalos", hoy)) {
        ctx.decirDos("It's Christmas!! The presents under the tree are for YOU ♥", "Tap them! Tap them!");
        return true;
    }
    const tienda = ctx.tienda();
    const v = est.viejo[Fiestas.anioQueSeVa(f)] || {};
    if (md === 1231 && h >= 18 && tienda && tienda.tiene("anioviejo") && !v.quemado && unaVez("viejo_noche", hoy)) {
        ctx.decirDos("Tonight we burn the Año Viejo! ♥", "Tap him and let's write what we leave behind, and our wishes for next year…");
        return true;
    }
    if (md >= 1226 && md <= 1231 && tienda && !tienda.tiene("anioviejo") && !v.quemado && unaVez("viejo_tienda", hoy)) {
        ctx.decirDos("Psst… there's an Año Viejo in the shop. Just 1 coin!", "We fill him with everything we want to leave behind, and burn him at midnight on the 31st ♥");
        return true;
    }
    if (md >= 101 && md <= 106 && tienda && tienda.tiene("anioviejo") && !v.quemado && (md > 101 || est.uvas[f.getFullYear()]) && unaVez("viejo_1", hoy)) {
        ctx.decirDos("The Año Viejo is still sitting there…", "Tap him and let's burn him! It's never too late to say goodbye to the old year ♥");
        return true;
    }
    if (Fiestas.esDiaDeAmarillo(f) && unaVez("amarillo", hoy)) {
        ctx.decirDos(md === 1231 ? "I'm wearing something yellow… for good luck next year!" : "Still wearing yellow… luck for the whole year ♥", md === 1231 ? "And I put lentils in your pocket. For abundance! That's how we do it in Colombia ♥" : "Happy first day of the year ♥");
        return true;
    }
    if (Fiestas.esHoraDeMaleta(f) && !est.maleta[Fiestas.anioQueSeVa(f)] && unaVez("maleta", hoy)) {
        ctx.decirDos("I packed a little suitcase…", "In Colombia, if you walk around the block with a suitcase, you'll travel a lot next year! Tap it and let's go ♥");
        return true;
    }
    if (sinUvas && unaVez("uvas", hoy)) {
        ctx.decirDos("We didn't eat our 12 grapes yet!", "Tap me and let's do it ♥ Better late than never!");
        return true;
    }
    return false;
}

export function tocarBaozi(f = new Date) {
    if (!ctx) return false;
    if (abrazoHasta && Date.now() < abrazoHasta) {
        abrazoHasta = 0;
        est.abrazo[f.getFullYear()] = Date.now();
        ctx.guardarTodo();
        Sonido.sonar("mimo");
        vibrar([ 20, 40, 20 ]);
        ctx.lanzarCorazones(6);
        ctx.decir("♥ ♥ ♥ Best hug of the year.", 4e3);
        ctx.companeroFesteja("Group hug!! ♥", 900);
        return true;
    }
    if (Fiestas.esDiaDeUvas(f) && !est.uvas[f.getFullYear()]) {
        abrirUvas();
        return true;
    }
    return false;
}

export function tocar(id) {
    if (!ctx) return false;
    Sonido.sonar("tocar");
    if (id === "pesebre") abrirNovena(); else if (id === "regalos") abrirRegalos(); else if (id === "anioviejo") abrirAnioViejo(); else if (id === "santa") atrapeASanta(); else if (id === "maleta") abrirMaleta(); else return false;
    return true;
}

function atrapeASanta() {
    const hoy = claveDia();
    const n = est.santa[hoy] || 0;
    est.santa[hoy] = n + 1;
    Sonido.sonar("cascabel");
    vibrar(20);
    if (!n) {
        ctx.tienda().ganar("fiesta", 20);
        if (ctx.diario()) ctx.diario().anotarHito("We caught Santa flying by the window ♥");
        ctx.guardarTodo();
        ctx.decirYa("YOU CAUGHT SANTA!! He dropped a present on the balcony ♥ +20 coins!", 5500);
        ctx.companeroFesteja("I saw it too!! ♥");
    } else {
        ctx.guardarTodo();
        ctx.decirYa(azar([ "Ho ho ho! ♥", "Santa waved at us!", "He's so fast!!" ]), 3e3);
    }
}

function cerrarPantalla() {
    for (const f of limpiar) {
        try {
            f();
        } catch (e) {}
    }
    limpiar = [];
}

export function cerrar() {
    cerrarPantalla();
}

function despues(fn, ms) {
    const t = setTimeout(fn, ms);
    limpiar.push(() => clearTimeout(t));
}

function cadaFrame(fn) {
    let vivo = true;
    const bucle = t => {
        if (!vivo) return;
        fn(t);
        requestAnimationFrame(bucle);
    };
    requestAnimationFrame(bucle);
    limpiar.push(() => {
        vivo = false;
    });
}

function volverACasa() {
    cerrarPantalla();
    Musica.detener(.4);
    ctx.volverACasa();
}

let caras = {};

function iniciarCaras(mapa) {
    caras = {
        ...mapa
    };
}

const caraDe = quien => caras[quien] || "feliz";

function mascotaHTML(cara = "feliz", quien = Personaje.actual(), clase = "") {
    caras[quien] = cara;
    return E.mascotaCanvasHTML(quien, cara, clase);
}

function ponerCara(raiz, cara, quien = Personaje.actual()) {
    caras[quien] = cara;
    const el = raiz.querySelector(`canvas.fco-mascota[data-quien="${quien}"]`);
    if (el) el.dataset.cara = cara;
}

function parejaEn(g, x, pie, {paso: paso = -1, sep: sep = 50, comp: comp = companero()} = {}) {
    const yo = Personaje.actual();
    if (comp) E.mascotaEn(g, {
        quien: comp,
        cara: caraDe(comp),
        x: x - sep,
        pie: pie,
        paso: paso >= 0 ? paso + 2 : -1
    });
    E.mascotaEn(g, {
        quien: yo,
        cara: caraDe(yo),
        x: x,
        pie: pie,
        paso: paso
    });
}

function pantalla(tema, html) {
    precargar();
    cerrarPantalla();
    ctx.prepararVista("fiesta");
    ctx.pantalla.innerHTML = `\n    <div class="fco fco-t-${tema}" id="fco">\n      <canvas class="fco-lienzo" id="fco-lienzo"></canvas>\n      <button class="fco-salir boton chico boton-fantasma" id="fco-salir" aria-label="Back"><i class="glifo g-atras"></i></button>\n      ${html}\n    </div>`;
    const raiz = ctx.pantalla.querySelector("#fco");
    raiz.querySelector("#fco-salir").addEventListener("click", volverACasa);
    return raiz;
}

function pisoDe(raiz, H) {
    const r = raiz.getBoundingClientRect();
    const c = raiz.querySelector(".fco-dialogo");
    if (!r.height || !c) return H - Math.ceil(H * .38);
    const acc = c.querySelector(".fco-acciones");
    const reserva = acc && !acc.children.length ? 40 : 0;
    const top = c.getBoundingClientRect().top - r.top - reserva;
    return Math.max(Math.round(H * .4), Math.floor(H * top / r.height) - 1);
}

function enArte(el, x, y, k) {
    el.style.left = `${(x * k).toFixed(1)}px`;
    el.style.top = `${(y * k).toFixed(1)}px`;
}

function guion(caja, lineas, fin, {velocidad: velocidad = 34} = {}) {
    if (caja._quitarGuion) caja._quitarGuion();
    const texto = caja.querySelector(".caja-dialogo-texto");
    const sig = caja.querySelector(".caja-dialogo-siguiente");
    let i = 0;
    let escritor = null;
    let listo = false;
    const mostrar = () => {
        if (sig) sig.classList.add("oculto");
        escritor = escribir(texto, lineas[i], {
            velocidad: velocidad,
            alTerminar: () => {
                if (i < lineas.length - 1) {
                    if (sig) sig.classList.remove("oculto");
                } else if (!listo) {
                    listo = true;
                    fin && fin();
                }
            }
        });
    };
    const avanzar = ev => {
        if (ev && ev.target.closest("button,input,textarea")) return;
        if (escritor && escritor.escribiendo && escritor.escribiendo()) {
            escritor.completar();
            return;
        }
        if (i < lineas.length - 1) {
            i += 1;
            Sonido.sonar("tocar");
            mostrar();
        }
    };
    caja.addEventListener("click", avanzar);
    caja._quitarGuion = () => {
        caja.removeEventListener("click", avanzar);
        if (escritor && escritor.cancelar) escritor.cancelar();
        listo = true;
    };
    mostrar();
    limpiar.push(() => escritor && escritor.cancelar && escritor.cancelar());
}

function cajaHTML(nombre = Personaje.nombre().toUpperCase(), acciones = "") {
    return `<div class="caja-dialogo fco-dialogo">\n        <div class="caja-dialogo-nombre">${esc(nombre)}</div>\n        <div class="caja-dialogo-texto"></div>\n        <div class="caja-dialogo-siguiente oculto"><i class="glifo g-der"></i></div>\n        <div class="caja-dialogo-acciones fco-acciones">${acciones}</div>\n      </div>`;
}

const companero = () => ctx.companero();

const NOVENA = [ "Night one. We set up the little stable and the Star of Bethlehem… the Novena begins ♥", "Night two. The ox arrived to keep everyone warm. Who keeps you warm? (Me. I do.)", "Night three. The little donkey made it! It walked all the way from Nazareth, like me walking to you.", "Night four. A shepherd came down the mountain with his staff, following the star.", "Night five. He brought his little sheep… Baa! ♥ Let's count them before we sleep.", "Night six. San José is here. He found a place for everyone, even with no room at the inn.", "Night seven. The Virgin Mary arrived, all in blue. It's almost time…", "Night eight. An angel landed on the roof to tell the whole world the good news!", "Night nine. Christmas Eve! The three Kings are on their way… and at midnight, the Niño Dios arrives ♥" ];

const GOZOS = [ "Dulce Jesús mío,", "mi Niño adorado,", "¡ven a nuestras almas!", "¡Ven, no tardes tanto!" ];

export function abrirNovena(f = new Date) {
    const anio = Fiestas.anioDeTemporada(f);
    const dia = Fiestas.diaDeNovena(f);
    const noche = Fiestas.nocheDeNovena(f);
    const hechas = est.novena[anio] || (est.novena[anio] = []);
    const navidad = !dia && Fiestas.esTemporadaNavidad(f);
    const etapa = Math.max(dia || 0, noche || 0) || (navidad ? 10 : 1);
    const comp = companero();
    const yo = Personaje.actual();
    const rezo = noche || dia;
    iniciarCaras({
        [yo]: "enamorado",
        ...comp ? {
            [comp]: "feliz"
        } : {}
    });
    const raiz = pantalla("novena", `\n      <div class="fco-titulo">${navidad ? "Feliz Navidad" : `Novena de Aguinaldos · ${rezo}/9`}</div>\n      <div class="fco-gozos oculto" id="fco-gozos">${GOZOS.map(l => `<span>${esc(l)}</span>`).join("")}</div>\n      ${cajaHTML()}`);
    const {g: g, W: W, H: H} = E.escena(raiz);
    const deNoche = f.getHours() >= 17 || f.getHours() < 6;
    let piso = 0;
    let fondo = null;
    cadaFrame(t => {
        if (!piso) piso = pisoDe(raiz, H);
        if (!fondo) fondo = E.capa(W, H, h => E.pared(h, W, H, piso));
        g.drawImage(fondo, 0, 0);
        E.guirnalda(g, -2, Math.round(W / 2), 3, 7, t, 0);
        E.guirnalda(g, Math.round(W / 2) - 2, W + 2, 3, 7, t, 3);
        const ancho = E.PESEBRE_W;
        const px = Math.max(4, Math.min(Math.round(W * .42 - ancho / 2), W - ancho - (comp ? 118 : 76)));
        const mesa = piso - 12;
        g.fillStyle = "rgb(70,40,30)";
        g.fillRect(px + 6, mesa, 4, 12);
        g.fillRect(px + ancho - 10, mesa, 4, 12);
        g.fillStyle = "rgb(240,232,214)";
        g.fillRect(px - 4, mesa - 2, ancho + 8, 6);
        g.fillStyle = "rgb(200,60,60)";
        for (let x = px - 4; x < px + ancho + 4; x += 4) g.fillRect(x, mesa + 4, 2, 2);
        g.fillStyle = "rgb(34,24,30)";
        g.fillRect(px - 5, mesa - 3, ancho + 10, 1);
        E.pesebreGrande(g, px, mesa - E.PESEBRE_H + 2, etapa, t, deNoche);
        E.velita(g, px + ancho + 10, piso + 2, t);
        parejaEn(g, W - 40, piso + 2, {
            sep: 52,
            comp: comp
        });
        if (!deNoche) {
            g.fillStyle = "rgba(255,220,170,0.06)";
            g.fillRect(0, 0, W, H);
        }
    });
    const caja = raiz.querySelector(".fco-dialogo");
    const acciones = raiz.querySelector(".fco-acciones");
    const botonesFin = (extra = "") => {
        acciones.innerHTML = `${extra}<button class="boton" id="fco-juegos">Play aguinaldos</button><button class="boton boton-fantasma" id="fco-casa">Home</button>`;
        acciones.querySelector("#fco-juegos").addEventListener("click", () => abrirMenuAguinaldos());
        acciones.querySelector("#fco-casa").addEventListener("click", volverACasa);
    };
    if (navidad) {
        Musica.tocar("novena");
        guion(caja, [ "The Niño Dios is here! ♥ The nativity scene is complete.", "Thank you for doing the Novena with me ♥ We can still play aguinaldos until Reyes (January 6)." ], () => botonesFin());
        return;
    }
    if (!noche) {
        guion(caja, [ `This is our nativity scene ♥ Tonight a new figure arrives: ${[ "the stable", "the ox", "the little donkey", "a shepherd", "the sheep", "San José", "the Virgin Mary", "an angel", "the three Kings" ][dia - 1]}.`, "We pray the Novena at night… come back after 5 pm and we'll do it together ♥" ], () => botonesFin());
        return;
    }
    const yaHecha = hechas.includes(noche);
    const diaN = noche;
    Musica.tocar("novena");
    guion(caja, [ NOVENA[diaN - 1], "Now the gozos… let's sing together! ♪" ], () => {
        acciones.innerHTML = `<button class="boton" id="fco-cantar">♪ Sing</button>`;
        acciones.querySelector("#fco-cantar").addEventListener("click", () => {
            acciones.innerHTML = "";
            const gz = raiz.querySelector("#fco-gozos");
            gz.classList.remove("oculto");
            const spans = [ ...gz.querySelectorAll("span") ];
            ponerCara(raiz, "euforico");
            if (comp) ponerCara(raiz, "euforico", comp);
            spans.forEach((s, i) => despues(() => {
                spans.forEach(x => x.classList.remove("canta"));
                s.classList.add("canta");
                Sonido.sonar("tecla");
            }, 300 + i * 1900));
            despues(() => {
                gz.classList.add("oculto");
                ponerCara(raiz, "enamorado");
                if (comp) ponerCara(raiz, "enamorado", comp);
                if (!yaHecha) {
                    hechas.push(diaN);
                    const comida = diaN % 2 ? "bunuelos" : "natilla";
                    ctx.tienda().darComida(comida, 1);
                    if (ctx.diario() && (diaN === 1 || diaN === 9)) ctx.diario().anotarHito(diaN === 1 ? "We started the Novena together ♥" : "We finished the Novena: nine nights ♥");
                    ctx.guardarTodo();
                    Sonido.sonar("hito");
                }
                const texto = yaHecha ? "Amén ♥ (we already prayed tonight's… but singing twice is fine!)" : `Amén ♥ I left ${diaN % 2 ? "buñuelos" : "natilla"} in the fridge for us. ${diaN === 9 ? "We did all nine nights!!" : `${hechas.length}/9 nights so far.`}`;
                guion(caja, [ texto ], () => botonesFin());
            }, 300 + GOZOS.length * 1900 + 600);
        });
    });
}

const JUEGOS = [ {
    id: "siyno",
    nombre: "Sí y No",
    regla: "I'll ask you questions. Answer anything… except YES or NO!"
}, {
    id: "pajita",
    nombre: "Pajita en boca",
    regla: "When I say “¡Pajita en boca!”, tap the straw fast. But careful: I'll try to trick you!"
}, {
    id: "trespies",
    nombre: "Tres pies",
    regla: "Slip your foot between my two feet when they open. Five times!"
}, {
    id: "dar",
    nombre: "Dar y no recibir",
    regla: "Don't accept ANYTHING I give you. Not even buñuelos. Good luck ♥"
} ];

function juegoDelDia(f = new Date) {
    const d = Fiestas.diaDeNovena(f) || f.getDate();
    return JUEGOS[(d - 1) % JUEGOS.length].id;
}

export function abrirMenuAguinaldos() {
    const hoy = juegoDelDia();
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-titulo">Aguinaldos</div>\n      <div class="fco-menu">\n        ${JUEGOS.map(j => `<button class="fco-carta-juego${j.id === hoy ? " de-hoy" : ""}" data-juego="${j.id}">\n            <span class="fco-carta-nombre">${esc(j.nombre)}</span>\n            <span class="fco-carta-regla">${esc(j.regla)}</span>\n            ${j.id === hoy ? `<span class="fco-carta-hoy">Tonight's game</span>` : ""}\n          </button>`).join("")}\n      </div>\n      <div class="fco-nota">In Colombia, during the Novena people bet a little gift (an “aguinaldo”) on these games. Win today's first game: +15 coins ♥</div>`);
    fondoAguinaldo(raiz);
    Musica.tocar("aguinaldo");
    raiz.querySelectorAll("[data-juego]").forEach(b => b.addEventListener("click", () => {
        Sonido.sonar("tocar");
        jugar(b.dataset.juego);
    }));
}

function fondoAguinaldo(raiz) {
    const {g: g, W: W, H: H} = E.escena(raiz);
    const fondo = E.capa(W, H, h => {
        E.degradado(h, 0, 0, W, H, [ 40, 20, 30 ], [ 92, 42, 46 ], 6);
        h.fillStyle = "rgba(255,210,170,0.07)";
        for (let y = 20; y < H; y += 12) for (let x = y / 12 % 2 * 6; x < W; x += 12) h.fillRect(x, y, 1, 1);
    });
    const tramo = Math.max(60, Math.round(W / 4));
    cadaFrame(t => {
        g.drawImage(fondo, 0, 0);
        for (let x = -4, k = 0; x < W; x += tramo, k++) E.guirnalda(g, x, x + tramo, 2, 6, t, k * 2, 5);
        E.pintarMascotasDOM(raiz);
    });
}

const COLS = E.COLS;

function terminarJuego(id, gano, linea) {
    const hoy = claveDia();
    const primera = gano && !(est.juegos[hoy] && est.juegos[hoy].gano);
    if (gano) {
        est.juegos[hoy] = {
            gano: true,
            juego: id
        };
        if (primera) {
            ctx.tienda().ganar("fiesta", 15);
            if (ctx.diario()) ctx.diario().anotarHito(`We played “${JUEGOS.find(j => j.id === id).nombre}” and you won the aguinaldo ♥`);
        }
    }
    ctx.guardarTodo();
    Sonido.sonar(gano ? "hito" : "no");
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-resultado">\n        ${mascotaHTML(gano ? "sorprendido" : "euforico")}\n        ${cajaHTML(undefined, `<button class="boton" id="fco-otra">Play again</button><button class="boton boton-fantasma" id="fco-menu">Other games</button><button class="boton boton-fantasma" id="fco-casa">Home</button>`)}\n      </div>`);
    fondoAguinaldo(raiz);
    const caja = raiz.querySelector(".fco-dialogo");
    const acc = raiz.querySelector(".fco-acciones");
    acc.classList.add("oculto");
    guion(caja, [ linea, gano ? primera ? "You won tonight's aguinaldo: +15 coins ♥" : "You won again! ♥" : "I win the aguinaldo! Hehe… rematch?" ], () => acc.classList.remove("oculto"));
    raiz.querySelector("#fco-otra").addEventListener("click", () => jugar(id));
    raiz.querySelector("#fco-menu").addEventListener("click", abrirMenuAguinaldos);
    raiz.querySelector("#fco-casa").addEventListener("click", volverACasa);
}

function jugar(id) {
    ({
        siyno: jugarSiYNo,
        pajita: jugarPajita,
        trespies: jugarTresPies,
        dar: jugarDar
    })[id]();
}

function vidasHTML(n, total = 3) {
    return `<div class="fco-vidas">${Array.from({
        length: total
    }, (_, i) => `<span class="${i < n ? "llena" : "vacia"}">♥</span>`).join("")}</div>`;
}

const PREGUNTAS_SIYNO = [ {
    p: "Do you love me?",
    r: [ [ "Yes!", 1 ], [ "No", 1 ], [ "More than buñuelos ♥", 0 ] ]
}, {
    p: "Are you sleepy?",
    r: [ [ "No", 1 ], [ "A tiny bit…", 0 ], [ "Yes", 1 ] ]
}, {
    p: "Is this your first Novena?",
    r: [ [ "It's my first ♥", 0 ], [ "Yes", 1 ], [ "No", 1 ] ]
}, {
    p: "Do you like natilla?",
    r: [ [ "Mmm, delicious", 0 ], [ "Yes!", 1 ], [ "No…", 1 ] ]
}, {
    p: "Can I eat your buñuelo?",
    r: [ [ "No!", 1 ], [ "Over my dead body", 0 ], [ "Yes", 1 ] ]
}, {
    p: "Are you cold?",
    r: [ [ "Yes", 1 ], [ "Hug me and we'll see", 0 ], [ "No", 1 ] ]
}, {
    p: "Is it Christmas yet?",
    r: [ [ "Almost!", 0 ], [ "No", 1 ], [ "Yes", 1 ] ]
}, {
    p: "Did you say yes?",
    r: [ [ "Maybe…", 0 ], [ "Never!", 0 ], [ "No", 1 ] ]
}, {
    p: "Is Baozi the cutest?",
    r: [ [ "Obviously", 0 ], [ "Yes", 1 ], [ "No", 1 ] ]
}, {
    p: "Are you sure?",
    r: [ [ "Yes", 1 ], [ "Totally sure", 0 ], [ "No", 1 ] ]
}, {
    p: "Do you want to stop playing?",
    r: [ [ "No!", 1 ], [ "Keep going!", 0 ], [ "Yes", 1 ] ]
} ];

function jugarSiYNo() {
    const preguntas = [ ...PREGUNTAS_SIYNO ].sort(() => Math.random() - .5).slice(0, 6);
    let i = 0;
    let vidas = 2;
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-juego">\n        <div class="fco-juego-izq">${mascotaHTML("curioso")}<div class="fco-juego-nombre">Sí y No</div><div id="fco-vidas"></div></div>\n        <div class="fco-juego-der">\n          <div class="fco-pregunta" id="fco-pregunta"></div>\n          <div class="fco-tiempo"><span id="fco-barra"></span></div>\n          <div class="fco-opciones" id="fco-opciones"></div>\n        </div>\n      </div>`);
    fondoAguinaldo(raiz);
    const preg = raiz.querySelector("#fco-pregunta");
    const ops = raiz.querySelector("#fco-opciones");
    const barra = raiz.querySelector("#fco-barra");
    let limite = 0;
    let activa = false;
    const pintarVidas = () => raiz.querySelector("#fco-vidas").innerHTML = vidasHTML(vidas, 2);
    const fallo = texto => {
        activa = false;
        vidas -= 1;
        pintarVidas();
        Sonido.sonar("no");
        vibrar(40);
        ponerCara(raiz, "euforico");
        preg.textContent = texto;
        ops.innerHTML = "";
        if (vidas <= 0) despues(() => terminarJuego("siyno", false, "Gotcha! ♥ You said it!"), 1400); else despues(siguiente, 1500);
    };
    const siguiente = () => {
        if (i >= preguntas.length) {
            activa = true;
            ponerCara(raiz, "feliz");
            preg.textContent = "Okay, the game is over! Did you have fun?";
            limite = performance.now() + 6e3;
            ops.innerHTML = `<button class="boton" data-r="1">Yes!</button><button class="boton" data-r="0">So much fun ♥</button>`;
            ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
                if (!activa) return;
                activa = false;
                if (b.dataset.r === "1") terminarJuego("siyno", false, "HA! The game wasn't over! You said “yes” ♥ The oldest trick in the Novena!"); else terminarJuego("siyno", true, "Noooo! You didn't fall for my last trick! You win ♥");
            }));
            return;
        }
        const q = preguntas[i++];
        activa = true;
        ponerCara(raiz, "curioso");
        preg.textContent = q.p;
        limite = performance.now() + 6e3;
        ops.innerHTML = [ ...q.r ].sort(() => Math.random() - .5).map(([t, malo]) => `<button class="boton" data-malo="${malo}">${esc(t)}</button>`).join("");
        ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
            if (!activa) return;
            if (b.dataset.malo === "1") fallo(`You said “${b.textContent}”! ♥`); else {
                activa = false;
                Sonido.sonar("moneda");
                ponerCara(raiz, "sorprendido");
                despues(siguiente, 650);
            }
        }));
    };
    pintarVidas();
    cadaFrame(t => {
        if (!activa) return;
        const q = Math.max(0, (limite - t) / 6e3);
        barra.style.width = `${Math.round(q * 100)}%`;
        if (q <= 0) fallo("Too slow! ♥");
    });
    despues(siguiente, 400);
}

function jugarPajita() {
    const FALSAS = [ "¡Papita en boca!", "¡Pajita en bota!", "¡Pajarito en boca!", "¡Pajita en Bogotá!", "¡Paleta en boca!", "Pa… pa… ¡paella!", "¡Pajita en roca!" ];
    let vidas = 3;
    let aciertos = 0;
    const META = 6;
    let llamada = null;
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-juego">\n        <div class="fco-juego-izq">${mascotaHTML("curioso")}<div class="fco-juego-nombre">Pajita en boca</div><div id="fco-vidas"></div></div>\n        <div class="fco-juego-der">\n          <div class="fco-grito" id="fco-grito">Get ready…</div>\n          <button class="fco-pajita" id="fco-pajita" aria-label="Straw"><img src="${arte("fiesta/pajita.png")}" alt="" draggable="false" /></button>\n          <div class="fco-cuenta" id="fco-cuenta">0/${META}</div>\n        </div>\n      </div>`);
    fondoAguinaldo(raiz);
    const grito = raiz.querySelector("#fco-grito");
    const cuenta = raiz.querySelector("#fco-cuenta");
    const pintarVidas = () => raiz.querySelector("#fco-vidas").innerHTML = vidasHTML(vidas);
    pintarVidas();
    let terminado = false;
    const fin = gano => {
        if (terminado) return;
        terminado = true;
        terminarJuego("pajita", gano, gano ? "Your straw was ready every time! You win ♥" : "Hehe, gotcha! The straw wasn't ready ♥");
    };
    const pierde = texto => {
        vidas -= 1;
        pintarVidas();
        Sonido.sonar("no");
        vibrar(40);
        grito.textContent = texto;
        ponerCara(raiz, "euforico");
        if (vidas <= 0) despues(() => fin(false), 1100);
    };
    const gritar = () => {
        if (terminado || vidas <= 0) return;
        const real = Math.random() < .55;
        llamada = {
            real: real,
            hasta: performance.now() + 1700
        };
        grito.textContent = real ? "¡Pajita en boca!" : azar(FALSAS);
        grito.classList.remove("grita");
        void grito.offsetWidth;
        grito.classList.add("grita");
        ponerCara(raiz, real ? "sorprendido" : "curioso");
        Sonido.sonar("tecla");
        despues(() => {
            if (llamada && llamada.real && !terminado) pierde("Too late! ♥");
            llamada = null;
            if (!terminado && vidas > 0) despues(gritar, 700 + Math.random() * 1300);
        }, 1700);
    };
    raiz.querySelector("#fco-pajita").addEventListener("click", () => {
        if (terminado) return;
        if (llamada && llamada.real) {
            llamada = null;
            aciertos += 1;
            cuenta.textContent = `${aciertos}/${META}`;
            Sonido.sonar("moneda");
            grito.textContent = "¡Pajita! ♥";
            ponerCara(raiz, "triste");
            if (aciertos >= META) despues(() => fin(true), 800);
        } else {
            const habia = llamada;
            llamada = null;
            pierde(habia ? "That wasn't “pajita en boca”! ♥" : "I didn't say anything yet! ♥");
        }
    });
    despues(gritar, 1500);
}

function jugarTresPies() {
    let vidas = 3;
    let aciertos = 0;
    const META = 5;
    let terminado = false;
    let bloqueo = 0;
    let flash = null;
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-juego">\n        <div class="fco-juego-izq">${mascotaHTML("curioso")}<div class="fco-juego-nombre">Tres pies</div><div id="fco-vidas"></div></div>\n        <div class="fco-juego-der">\n          <div class="fco-grito" id="fco-grito">Tap when my feet are open!</div>\n          <canvas class="fco-pies" id="fco-pies" width="120" height="46"></canvas>\n          <div class="fco-cuenta" id="fco-cuenta">0/${META}</div>\n          <button class="boton" id="fco-meter">¡Tres pies!</button>\n        </div>\n      </div>`);
    fondoAguinaldo(raiz);
    const pies = raiz.querySelector("#fco-pies");
    const g = pies.getContext("2d");
    const grito = raiz.querySelector("#fco-grito");
    const pintarVidas = () => raiz.querySelector("#fco-vidas").innerHTML = vidasHTML(vidas);
    pintarVidas();
    g.imageSmoothingEnabled = false;
    const yo = Personaje.actual();
    const cuerpo = E.img(yo === "mantou" ? "mantou/cuerpo.png" : "caras/cuerpo.png");
    const P = yo === "mantou" ? {
        y: 61,
        h: 12,
        izq: [ 37, 8 ],
        der: [ 45, 10 ]
    } : {
        y: 56,
        h: 14,
        izq: [ 33, 13 ],
        der: [ 46, 16 ]
    };
    const PISO = 38;
    const t0 = performance.now();
    let velocidad = 1;
    const estado = t => {
        const s = (t - t0) / 1e3 * velocidad;
        const abre = (Math.sin(s * 2.6) + 1) / 2;
        const pie = 60 + Math.sin(s * 1.7 + 1) * 42;
        return {
            abre: abre,
            pie: pie,
            izq: 60 - 3 - abre * 17,
            der: 60 + 3 + abre * 17
        };
    };
    let pisa = null;
    cadaFrame(t => {
        const e = estado(t);
        g.clearRect(0, 0, 120, 46);
        g.fillStyle = "rgb(86,46,48)";
        g.fillRect(0, 0, 120, PISO);
        g.fillStyle = "rgb(104,58,58)";
        for (let x = 4; x < 120; x += 8) g.fillRect(x, 0, 1, PISO);
        for (let y = PISO; y < 46; y++) {
            g.fillStyle = (y - PISO) % 4 === 0 ? "rgb(150,96,70)" : "rgb(176,116,84)";
            g.fillRect(0, y, 120, 1);
        }
        g.fillStyle = "rgb(150,96,70)";
        for (let x = 0; x < 120; x += 12) g.fillRect(x + Math.floor((46 - PISO) / 4) % 2 * 6, PISO, 1, 8);
        g.fillStyle = "rgba(0,0,0,0.3)";
        g.fillRect(Math.round(e.izq - P.izq[1]), PISO, P.izq[1], 1);
        g.fillRect(Math.round(e.der), PISO, P.der[1], 1);
        if (E.listo(cuerpo)) {
            g.drawImage(cuerpo, P.izq[0], P.y, P.izq[1], P.h, Math.round(e.izq - P.izq[1]), PISO - P.h + 1, P.izq[1], P.h);
            g.drawImage(cuerpo, P.der[0], P.y, P.der[1], P.h, Math.round(e.der), PISO - P.h + 1, P.der[1], P.h);
        }
        let fx = e.pie, fy = 2;
        if (pisa) {
            const q = (t - pisa.t) / 380;
            if (q >= 1) pisa = null; else {
                fx = pisa.x;
                fy = 2 + (q < .5 ? q * 2 : (1 - q) * 2) * (PISO - 13);
            }
        }
        g.fillStyle = "rgba(255,255,255,0.18)";
        g.fillRect(Math.round(fx), fy + 12, 1, PISO - fy - 12);
        E.poner(g, "fiesta/pie_ella.png", Math.round(fx - 8), Math.round(fy));
        if (flash && t - flash.t < 400) {
            g.fillStyle = flash.ok ? "rgba(120,220,140,0.35)" : "rgba(255,90,90,0.35)";
            g.fillRect(0, 0, 120, 46);
        }
    });
    const fin = gano => {
        if (terminado) return;
        terminado = true;
        terminarJuego("trespies", gano, gano ? "Five times between my feet! ¡Tres pies! You win ♥" : "My feet were too fast for you! Hehe ♥");
    };
    raiz.querySelector("#fco-meter").addEventListener("click", () => {
        const t = performance.now();
        if (terminado || t < bloqueo) return;
        bloqueo = t + 500;
        const e = estado(t);
        const ok = e.abre > .55 && e.pie > e.izq + 3 && e.pie < e.der - 3;
        flash = {
            t: t,
            ok: ok
        };
        pisa = {
            t: t,
            x: e.pie
        };
        if (ok) {
            aciertos += 1;
            velocidad += .18;
            raiz.querySelector("#fco-cuenta").textContent = `${aciertos}/${META}`;
            grito.textContent = "¡Tres pies! ♥";
            Sonido.sonar("moneda");
            ponerCara(raiz, "sorprendido");
            if (aciertos >= META) despues(() => fin(true), 700);
        } else {
            vidas -= 1;
            pintarVidas();
            grito.textContent = e.abre <= .55 ? "My feet were closed!" : "You missed the gap!";
            Sonido.sonar("no");
            vibrar(40);
            ponerCara(raiz, "euforico");
            if (vidas <= 0) despues(() => fin(false), 900);
        }
    });
}

const OFERTAS = [ {
    t: "Here, a warm buñuelo for you ♥",
    item: "tienda/comida_bunuelos.png",
    si: "Thank you!",
    no: "No, thanks ♥",
    trampa: true
}, {
    t: "Can you hold my natilla for a second?",
    item: "tienda/comida_natilla.png",
    si: "Sure",
    no: "Nope! ♥",
    trampa: true
}, {
    t: "Could you pass me the remote?",
    item: null,
    si: "Here you go",
    no: "Get it yourself",
    trampa: false,
    dar: true
}, {
    t: "Catch!!",
    item: "tienda/comida_uvas.png",
    si: "Catch it",
    no: "Dodge!",
    trampa: true
}, {
    t: "I made you a tinto… just the way you like it.",
    item: "tienda/comida_tinto.png",
    si: "Aww, thanks",
    no: "Nice try ♥",
    trampa: true
}, {
    t: "Give me a kiss?",
    item: null,
    si: "Mwah ♥",
    no: "Not now",
    trampa: false,
    dar: true
}, {
    t: "Look what I found! It's yours. Free!",
    item: "tienda/comida_manzana_paz.png",
    si: "Ooh, let me see",
    no: "Keep it ♥",
    trampa: true
}, {
    t: "Can you give me a hug?",
    item: null,
    si: "Of course ♥",
    no: "Later",
    trampa: false,
    dar: true
}, {
    t: "You dropped this!",
    item: "tienda/comida_castanas.png",
    si: "Oh, thanks!",
    no: "Not mine ♥",
    trampa: true
}, {
    t: "Take my hand… let's dance a little!",
    item: null,
    si: "Okay!",
    no: "Hmm… no ♥",
    trampa: true
} ];

function jugarDar() {
    const rondas = [ ...OFERTAS ].sort(() => Math.random() - .5).slice(0, 7);
    let i = 0;
    let terminado = false;
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-juego">\n        <div class="fco-juego-izq">${mascotaHTML("feliz")}<div class="fco-juego-nombre">Dar y no recibir</div><div class="fco-cuenta" id="fco-cuenta">0/7</div></div>\n        <div class="fco-juego-der">\n          <div class="fco-pregunta" id="fco-pregunta"></div>\n          <div class="fco-oferta" id="fco-oferta"></div>\n          <div class="fco-tiempo"><span id="fco-barra"></span></div>\n          <div class="fco-opciones" id="fco-opciones"></div>\n        </div>\n      </div>`);
    fondoAguinaldo(raiz);
    const preg = raiz.querySelector("#fco-pregunta");
    const ofe = raiz.querySelector("#fco-oferta");
    const ops = raiz.querySelector("#fco-opciones");
    const barra = raiz.querySelector("#fco-barra");
    let limite = 0;
    let activa = null;
    const fin = gano => {
        if (terminado) return;
        terminado = true;
        terminarJuego("dar", gano, gano ? "Seven times and you didn't take a single thing! You win ♥" : "You took it! ♥ In this game, receiving anything means you lose. Hehe!");
    };
    const siguiente = () => {
        if (i >= rondas.length) return fin(true);
        const r = rondas[i++];
        activa = r;
        raiz.querySelector("#fco-cuenta").textContent = `${i - 1}/${rondas.length}`;
        ponerCara(raiz, r.trampa ? "enamorado" : "curioso");
        preg.textContent = r.t;
        ofe.innerHTML = r.item ? `<img src="${arte(r.item)}" alt="" draggable="false" />` : "";
        ofe.classList.toggle("vuela", !!r.item);
        limite = performance.now() + 5e3;
        ops.innerHTML = [ [ r.si, "si" ], [ r.no, "no" ] ].sort(() => Math.random() - .5).map(([t, k]) => `<button class="boton" data-k="${k}">${esc(t)}</button>`).join("");
        ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
            if (activa !== r || terminado) return;
            activa = null;
            if (b.dataset.k === "si" && r.trampa) {
                ponerCara(raiz, "euforico");
                return fin(false);
            }
            Sonido.sonar("moneda");
            preg.textContent = r.dar && b.dataset.k === "si" ? "Giving is allowed! ♥" : "Hmph. Fine.";
            ponerCara(raiz, r.dar && b.dataset.k === "si" ? "enamorado" : "triste");
            despues(siguiente, 900);
        }));
    };
    ofe.addEventListener("click", () => {
        if (activa && activa.item && !terminado) {
            activa = null;
            ponerCara(raiz, "euforico");
            fin(false);
        }
    });
    cadaFrame(t => {
        if (!activa) return;
        const q = Math.max(0, (limite - t) / 5e3);
        barra.style.width = `${Math.round(q * 100)}%`;
        if (q <= 0) {
            const r = activa;
            activa = null;
            preg.textContent = r.dar ? "You didn't give me anything… that's allowed. Hmph." : "Hmph… you didn't take it.";
            ponerCara(raiz, "triste");
            despues(siguiente, 900);
        }
    });
    despues(siguiente, 400);
}

function abrirRegalos(f = new Date) {
    const anio = Fiestas.anioDeTemporada(f);
    const reg = est.regalos[anio] || (est.regalos[anio] = {});
    const t = ctx.tienda();
    const carta = cartaDeEl();
    const comp = companero();
    const yo = Personaje.actual();
    iniciarCaras({
        [yo]: "enamorado",
        ...comp ? {
            [comp]: "feliz"
        } : {}
    });
    const raiz = pantalla("regalos", `\n      <div class="fco-titulo">Feliz Navidad</div>\n      <button class="fco-regalo" id="fco-r1" aria-label="Present from ${esc(Personaje.nombre())}"><img src="${arte("fiesta/regalo_rojo.png")}" alt="" draggable="false" /><span class="tarjeta">From ${esc(Personaje.nombre())}</span></button>\n      ${carta ? `<button class="fco-regalo" id="fco-r2" aria-label="Present"><img src="${arte("fiesta/regalo_azul.png")}" alt="" draggable="false" /><span class="tarjeta">From ${esc(carta.de)}</span></button>` : ""}\n      ${cajaHTML()}`);
    const {g: g, W: W, H: H, k: k} = E.escena(raiz);
    let piso = 0;
    let fondo = null;
    const sale = [];
    const r1 = raiz.querySelector("#fco-r1");
    const r2 = raiz.querySelector("#fco-r2");
    const arbolX = 44;
    const cajaX = [ 76, 120 ];
    cadaFrame(tt => {
        if (!piso) {
            piso = pisoDe(raiz, H);
            enArte(r1, cajaX[0], piso - 37, k);
            if (r2) enArte(r2, cajaX[1], piso - 37, k);
        }
        if (!fondo) fondo = E.capa(W, H, h => E.pared(h, W, H, piso, {
            col: [ 112, 58, 56 ],
            col2: [ 86, 40, 42 ]
        }));
        g.drawImage(fondo, 0, 0);
        E.ventanaNoche(g, Math.round(W * .46), 20, 50, 38, tt, null);
        E.guirnalda(g, -2, W + 2, 3, 8, tt, 1);
        E.arbolito(g, arbolX, piso + 1, tt);
        for (const s of sale) {
            const q = Math.min(1, (tt - s.t0) / 900);
            if (s.tapa) {
                const x = s.x + q * 18, y = s.y - Math.sin(q * Math.PI) * 26 + q * 30;
                E.poner(g, s.tapa, x, Math.min(y, piso - 10));
            }
            if (s.src) {
                const i = E.img(s.src);
                if (E.listo(i)) {
                    const w = i.naturalWidth;
                    const y = s.y - 4 - (1 - (1 - q) * (1 - q)) * s.sube + Math.round(Math.sin(tt / 300) * (q >= 1 ? 1 : 0));
                    g.drawImage(i, Math.round(s.x + 20 - w / 2), Math.round(y));
                    for (let n = 0; n < 6; n++) {
                        const a = tt / 400 + n * 1.05;
                        if ((Math.floor(tt / 160) + n) % 3) continue;
                        g.fillStyle = "rgb(255,246,200)";
                        g.fillRect(Math.round(s.x + 20 + Math.cos(a) * 24), Math.round(y + w / 2 + Math.sin(a) * 18), 1, 1);
                    }
                }
            }
        }
        parejaEn(g, W - 40, piso + 2, {
            sep: 52,
            comp: comp
        });
    });
    Musica.tocar("jingle");
    const caja = raiz.querySelector(".fco-dialogo");
    const acc = raiz.querySelector(".fco-acciones");
    let abiertos = 0;
    const total = carta ? 2 : 1;
    const cerrarTodo = () => {
        reg.abiertos = Date.now();
        ctx.guardarTodo();
        acc.innerHTML = `<button class="boton" id="fco-casa">Merry Christmas ♥</button>`;
        acc.querySelector("#fco-casa").addEventListener("click", volverACasa);
    };
    const abrir = (b, color, i) => {
        b.classList.add("sacude");
        Sonido.sonar("papel");
        b.disabled = true;
        return new Promise(ok => despues(() => {
            b.classList.remove("sacude");
            b.classList.add("abierta");
            b.querySelector("img").src = arte(`fiesta/regalo_${color}_abierto.png`);
            sale.push({
                tapa: `fiesta/tapa_${color === "rojo" ? "roja" : "azul"}.png`,
                x: cajaX[i],
                y: piso - 44,
                t0: performance.now()
            });
            ok();
        }, 900));
    };
    guion(caja, [ "They've been under the tree all this time… open them! ♥" ], null);
    r1.addEventListener("click", () => {
        if (r1.disabled) return;
        abrir(r1, "rojo", 0).then(() => {
            Sonido.sonar("hito");
            vibrar([ 30, 40, 30 ]);
            let que;
            if (!t.tiene("gorronoel")) {
                t.compradas.add("gorronoel");
                que = {
                    img: "fiesta/gorro_suelto.png",
                    txt: "A Santa hat! It's yours now ♥ (wear it from the shop, any day of the year)"
                };
            } else if (!t.tiene("astas")) {
                t.compradas.add("astas");
                que = {
                    img: "fiesta/astas_sueltas.png",
                    txt: "Reindeer antlers! Jingle jingle ♥ They're in the shop, ready to wear."
                };
            } else {
                t.ganar("fiesta", 50);
                que = {
                    img: "tienda/comida_bunuelos.png",
                    txt: "50 coins and a promise: buñuelos every December, forever ♥"
                };
            }
            t.darComida("bunuelos", 2);
            if (ctx.diario()) ctx.diario().anotarHito("We opened our Christmas presents ♥");
            ctx.guardarTodo();
            sale.push({
                src: que.img,
                x: cajaX[0],
                y: piso - 40,
                sube: 34,
                t0: performance.now()
            });
            ponerCara(raiz, "euforico");
            if (comp) ponerCara(raiz, "euforico", comp);
            abiertos += 1;
            guion(caja, [ que.txt, "And two more buñuelos in the fridge. Merry Christmas! ♥" ], () => {
                if (abiertos >= total) cerrarTodo();
            });
        });
    });
    if (r2) r2.addEventListener("click", () => {
        if (r2.disabled) return;
        abrir(r2, "azul", 1).then(() => {
            Sonido.sonar("carta");
            abiertos += 1;
            const tarjeta = document.createElement("div");
            tarjeta.className = "fco-carta-navidad";
            tarjeta.innerHTML = `<div class="fco-carta-texto">${carta.lineas.map(l => `<p>${esc(l)}</p>`).join("")}</div><div class="fco-carta-firma">— ${esc(carta.de)}</div><button class="boton chico" id="fco-carta-ok">♥</button>`;
            raiz.appendChild(tarjeta);
            tarjeta.querySelector("#fco-carta-ok").addEventListener("click", () => {
                tarjeta.remove();
                if (abiertos >= total) cerrarTodo();
            });
        });
    });
}

function cartaDeEl() {
    try {
        if (!CARTA_NAVIDAD || !CARTA_NAVIDAD.length) return null;
        const txt = decodeURIComponent(escape(atob(CARTA_NAVIDAD)));
        const lineas = txt.split("\n").map(l => l.trim()).filter(Boolean);
        if (!lineas.length) return null;
        const de = lineas[lineas.length - 1].startsWith("—") ? lineas.pop().replace(/^—\s*/, "") : ctx.nombreDeEl() || "me";
        return {
            lineas: lineas,
            de: de
        };
    } catch (e) {
        return null;
    }
}

function abrirMaleta(f = new Date) {
    const anio = Fiestas.anioQueSeVa(f);
    const comp = companero();
    const yo = Personaje.actual();
    iniciarCaras({
        [yo]: "euforico",
        ...comp ? {
            [comp]: "feliz"
        } : {}
    });
    const raiz = pantalla("maleta", cajaHTML());
    const {g: g, W: W, H: H} = E.escena(raiz);
    const t0 = performance.now();
    const DUR = 9e3;
    Musica.tocar("aguinaldo");
    let piso = 0;
    let cielo = null, lejos = null, tira = null;
    const fuegos = [];
    let caminando = true;
    let fin = 0;
    cadaFrame(t => {
        if (!piso) piso = pisoDe(raiz, H);
        const suelo = piso - 13;
        if (!cielo) cielo = E.capa(W, H, h => E.degradado(h, 0, 0, W, suelo, [ 12, 12, 34 ], [ 58, 40, 80 ], 7));
        if (!lejos) lejos = E.cerros(W * 2, H, suelo - 30);
        if (!tira && E.todosListos(E.ARTE_BARRIO)) tira = E.tiraBarrio(suelo);
        const p = Math.min(1, (t - t0) / DUR);
        const anda = caminando ? t - t0 : fin;
        const off = anda * .05;
        g.drawImage(cielo, 0, 0);
        E.estrellas(g, W, suelo - 60, t, 9);
        E.fuegosArtificiales(g, fuegos, W, H, t, .02);
        g.drawImage(lejos, -Math.round(off * .15 % W), 0);
        g.drawImage(lejos, -Math.round(off * .15 % W) + W * 2, 0);
        if (tira) {
            const aw = tira.width;
            const x0 = -Math.round(off % aw);
            for (let x = x0; x < W; x += aw) g.drawImage(tira, x, 0);
            E.lucesBarrio(g, x0, suelo, t, W);
        }
        E.calle(g, W, suelo, H, off);
        const paso = caminando ? (t - t0) / 125 : -1;
        const bx = Math.round(W * .5) - (comp ? 24 : 0);
        const pie = suelo + 5;
        const rebote = caminando && Math.floor((t - t0) / 125) % 2 ? -1 : 0;
        g.fillStyle = "rgba(0,0,0,0.25)";
        g.fillRect(bx - 53, pie, 20, 1);
        E.poner(g, "fiesta/maleta.png", bx - 54, pie - 29 + rebote);
        g.fillStyle = "rgb(60,56,66)";
        for (let i = 0; i <= 14; i++) g.fillRect(bx - 42 + i, Math.round(pie - 29 + rebote + 1 - i * .45), 1, 1);
        parejaEn(g, bx, pie, {
            paso: paso,
            sep: -60,
            comp: comp
        });
    });
    const caja = raiz.querySelector(".fco-dialogo");
    const acc = raiz.querySelector(".fco-acciones");
    guion(caja, [ "Around the block we go! One step for every trip next year…", "Paris? Medellín? Hangzhou again? All of them! ♥" ], null);
    despues(() => {
        caminando = false;
        fin = performance.now() - t0;
        if (!est.maleta[anio]) {
            est.maleta[anio] = Date.now();
            if (ctx.diario()) ctx.diario().anotarHito("We took the suitcase around the block: lots of trips next year ♥");
            ctx.guardarTodo();
        }
        Sonido.sonar("hito");
        ponerCara(raiz, "enamorado");
        if (comp) ponerCara(raiz, "enamorado", comp);
        guion(caja, [ "Done! ♥ Next year we're going to travel so much… together." ], () => {
            acc.innerHTML = `<button class="boton" id="fco-casa">Home ♥</button>`;
            acc.querySelector("#fco-casa").addEventListener("click", volverACasa);
        });
    }, DUR);
}

export function abrirUvas(f = new Date) {
    const anioNuevo = f.getMonth() === 0 ? f.getFullYear() : f.getFullYear() + 1;
    const comp = companero();
    const yo = Personaje.actual();
    iniciarCaras({
        [yo]: "euforico",
        ...comp ? {
            [comp]: "feliz"
        } : {}
    });
    const raiz = pantalla("uvas", `\n      <div class="fco-num" id="fco-num"></div>\n      ${Array.from({
        length: 12
    }, (_, i) => `<button class="fco-uva" data-i="${i}" aria-label="Grape"></button>`).join("")}\n      ${cajaHTML(undefined, `<button class="boton" id="fco-listo">Ready!</button>`)}`);
    const {g: g, W: W, H: H, k: k} = E.escena(raiz);
    const fuegos = [];
    const uvas = [ ...raiz.querySelectorAll(".fco-uva") ];
    const num = raiz.querySelector("#fco-num");
    const comida = new Array(12).fill(0);
    let piso = 0;
    let fondo = null;
    let suena = 0;
    let pos = [];
    const campX = Math.round(W * .2);
    cadaFrame(t => {
        if (!piso) {
            piso = pisoDe(raiz, H);
            const cx = Math.round(W * .5);
            const top = piso - 26 - 12 - 20;
            pos = [];
            [ 5, 4, 3 ].forEach((n, fila) => {
                for (let i = 0; i < n; i++) pos.push([ cx - n * 3.5 + i * 7, top + fila * 6 ]);
            });
            uvas.forEach((u, i) => enArte(u, pos[i][0] - 1, pos[i][1] - 1, k));
            enArte(num, campX + 15, 50, k);
        }
        if (!fondo) fondo = E.capa(W, H, h => {
            E.pared(h, W, H, piso, {
                col: [ 74, 70, 104 ],
                col2: [ 56, 52, 84 ]
            });
        });
        g.drawImage(fondo, 0, 0);
        E.ventanaNoche(g, Math.round(W * .66), 26, 54, 40, t, fuegos);
        E.reloj(g, Math.round(W * .45), 30, 12, 0);
        E.guirnalda(g, -2, Math.round(W / 2), 3, 7, t, 0);
        E.guirnalda(g, Math.round(W / 2) - 2, W + 2, 3, 7, t, 2);
        g.fillStyle = "rgb(178,40,48)";
        g.fillRect(campX + 14, 0, 2, 9);
        const q = (t - suena) / 520;
        const cuadro = suena && q < 1 ? [ 1, 2, 1, 0 ][Math.floor(q * 4)] : 0;
        E.poner(g, `fiesta/campana_${cuadro}.png`, campX, 7);
        if (suena && q < .6) E.brillo(g, campX + 15, 26, "255,230,150", .4 * (1 - q), 22);
        const cx = Math.round(W * .5);
        const mesa = piso - 26;
        g.fillStyle = "rgb(70,42,30)";
        g.fillRect(cx - 44, mesa + 10, 4, 16);
        g.fillRect(cx + 40, mesa + 10, 4, 16);
        g.fillStyle = "rgb(34,24,30)";
        g.fillRect(cx - 51, mesa - 1, 102, 15);
        g.fillStyle = "rgb(190,46,54)";
        g.fillRect(cx - 50, mesa, 100, 13);
        g.fillStyle = "rgb(150,32,42)";
        g.fillRect(cx - 50, mesa + 4, 100, 1);
        g.fillStyle = "rgb(250,244,230)";
        for (let x = cx - 50; x < cx + 50; x += 6) {
            g.fillRect(x + 2, mesa + 8, 2, 2);
            g.fillRect(x + 1, mesa + 12, 4, 1);
        }
        E.poner(g, "fiesta/plato.png", cx - 35, mesa - 14);
        E.poner(g, "fiesta/tallo.png", cx - 5, pos[0] ? pos[0][1] - 7 : 0);
        pos.forEach(([x, y], i) => {
            if (comida[i] && t - comida[i] > 300) return;
            if (comida[i]) {
                E.brillo(g, x + 5, y + 5, "255,240,200", .4, 6);
                return;
            }
            E.poner(g, "fiesta/uva.png", x, y);
        });
        parejaEn(g, W - 40, piso + 2, {
            sep: 52,
            comp: comp
        });
    });
    const caja = raiz.querySelector(".fco-dialogo");
    const acc = raiz.querySelector(".fco-acciones");
    let comidas = 0;
    let campanada = 0;
    let jugando = false;
    guion(caja, [ "When the bells ring, eat one grape for every bell… and make a wish with each one!", "Twelve bells. Twelve grapes. Ready? ♥" ], null);
    uvas.forEach(u => u.addEventListener("click", () => {
        const i = Number(u.dataset.i);
        if (!jugando || comida[i]) return;
        if (comidas >= campanada) {
            u.classList.add("espera");
            setTimeout(() => u.classList.remove("espera"), 300);
            return;
        }
        comida[i] = performance.now();
        u.classList.add("comida");
        comidas += 1;
        Sonido.sonar("uva");
        vibrar(10);
        ponerCara(raiz, "comiendo");
        setTimeout(() => ponerCara(raiz, "euforico"), 350);
    }));
    acc.querySelector("#fco-listo").addEventListener("click", () => {
        acc.innerHTML = "";
        jugando = true;
        if (caja._quitarGuion) caja._quitarGuion();
        caja.querySelector(".caja-dialogo-siguiente").classList.add("oculto");
        caja.querySelector(".caja-dialogo-texto").textContent = "Dong… one grape per bell!";
        for (let i = 1; i <= 12; i++) despues(() => {
            campanada = i;
            num.textContent = String(i);
            suena = performance.now();
            Sonido.sonar("campana");
        }, 600 + (i - 1) * 1500);
        despues(() => {
            jugando = false;
            const todas = comidas >= 12;
            est.uvas[anioNuevo] = {
                comidas: comidas,
                t: Date.now()
            };
            if (ctx.diario()) ctx.diario().anotarHito(`We ate our 12 grapes at New Year (${comidas}/12) ♥`);
            if (todas) ctx.tienda().ganar("fiesta", 12);
            ctx.guardarTodo();
            Sonido.sonar("hito");
            ponerCara(raiz, todas ? "enamorado" : "sorprendido");
            if (comp) ponerCara(raiz, "enamorado", comp);
            Musica.tocar("porro");
            const sigue = ctx.tienda().tiene("anioviejo") && !(est.viejo[anioNuevo - 1] || {}).quemado;
            guion(caja, [ todas ? "ALL TWELVE!! Twelve wishes, a whole year of luck ♥ (+12 coins)" : `${comidas} grape${comidas === 1 ? "" : "s"}! ${comidas ? "Each one is a wish ♥" : "Hehe, the bells were too fast!"}`, sigue ? "And now… the Año Viejo is waiting outside. Let's burn him! ♥" : "Happy New Year, my love ♥" ], () => {
                acc.innerHTML = sigue ? `<button class="boton" id="fco-viejo">Burn the Año Viejo</button><button class="boton boton-fantasma" id="fco-casa">Home</button>` : `<button class="boton" id="fco-casa">Home ♥</button>`;
                acc.querySelector("#fco-casa").addEventListener("click", volverACasa);
                const v = acc.querySelector("#fco-viejo");
                if (v) v.addEventListener("click", () => abrirAnioViejo());
            });
        }, 600 + 12 * 1500 + 600);
    });
}

function papelesDe(anio) {
    return est.viejo[anio] || (est.viejo[anio] = {
        atras: [],
        deseos: [],
        quemado: null
    });
}

export function abrirAnioViejo(f = new Date) {
    const anio = Fiestas.anioQueSeVa(f);
    const v = papelesDe(anio);
    if (v.quemado) {
        ctx.decir("We already burned this year's Año Viejo ♥ Our wishes are flying around up there.", 4e3);
        return;
    }
    const puedeQuemar = Fiestas.esHoraDeQuemar(f);
    const pasado = est.viejo[anio - 1];
    const raiz = pantalla("viejo", `\n      <div class="fco-viejo">\n        <div class="fco-viejo-muneco"></div>\n        <div class="fco-viejo-papeles">\n          <div class="fco-pestanas">\n            <button class="fco-pestana activa" data-p="atras">Leave behind</button>\n            <button class="fco-pestana" data-p="deseos">Wishes for ${anio + 1}</button>\n            ${pasado && pasado.deseos && pasado.deseos.length ? `<button class="fco-pestana" data-p="pasados">Last year's</button>` : ""}\n          </div>\n          <div class="fco-explica" id="fco-explica"></div>\n          <div class="fco-escribir" id="fco-escribir">\n            <input type="text" id="fco-texto" maxlength="70" autocomplete="off" enterkeyhint="done" />\n            <button class="boton chico" id="fco-agregar">Add</button>\n          </div>\n          <ul class="fco-lista" id="fco-lista"></ul>\n        </div>\n      </div>\n      <div class="fco-viejo-pie">\n        <span class="fco-viejo-cuando">${puedeQuemar ? "It's time ♥" : "We burn him at midnight on December 31st"}</span>\n        <button class="boton${puedeQuemar ? "" : " oculto"}" id="fco-quemar">Light the fire</button>\n      </div>`);
    const {g: g, W: W, H: H} = E.escena(raiz);
    const suelo = H - 26;
    let cieloC = null, lejos = null, tira = null;
    cadaFrame(t => {
        if (!cieloC) cieloC = E.capa(W, H, h => E.degradado(h, 0, 0, W, suelo, [ 10, 10, 30 ], [ 58, 40, 80 ], 7));
        if (!lejos) lejos = E.cerros(W, H, suelo - 30);
        if (!tira && E.todosListos(E.ARTE_BARRIO)) tira = E.tiraBarrio(suelo);
        g.drawImage(cieloC, 0, 0);
        E.estrellas(g, W, suelo - 60, t, 13);
        g.drawImage(lejos, 0, 0);
        if (tira) {
            for (let x = -30; x < W; x += tira.width) g.drawImage(tira, x, 0);
            E.lucesBarrio(g, -30, suelo, t, W);
        }
        E.calle(g, W, suelo, H, 0);
        g.fillStyle = "rgba(12,8,22,0.5)";
        g.fillRect(0, 0, W, H);
        const dx = 30;
        const dy = suelo + 4 - 66;
        E.brillo(g, dx + 22, dy + 30, "255,200,140", .16, 34);
        E.poner(g, "fiesta/anioviejo_grande.png", dx, dy);
        E.cartelAnio(g, dx + 14, dy + 33, anio);
    });
    Musica.tocar("fogata");
    let pest = "atras";
    const lista = raiz.querySelector("#fco-lista");
    const explica = raiz.querySelector("#fco-explica");
    const input = raiz.querySelector("#fco-texto");
    const escribirEl = raiz.querySelector("#fco-escribir");
    const MAX = {
        atras: 8,
        deseos: 12
    };
    const pintar = () => {
        raiz.querySelectorAll(".fco-pestana").forEach(b => b.classList.toggle("activa", b.dataset.p === pest));
        if (pest === "pasados") {
            explica.textContent = `Our wishes for ${anio}. Did they come true? ♥`;
            escribirEl.classList.add("oculto");
            const cumplidos = pasado.cumplidos || (pasado.cumplidos = []);
            lista.innerHTML = pasado.deseos.map((d, i) => `<li class="fco-papel deseo${cumplidos.includes(i) ? " cumplido" : ""}" data-i="${i}"><span>${esc(d)}</span><button class="fco-check" data-i="${i}" aria-label="Came true">${cumplidos.includes(i) ? "✓" : "○"}</button></li>`).join("");
            lista.querySelectorAll(".fco-check").forEach(b => b.addEventListener("click", () => {
                const i = Number(b.dataset.i);
                const k = cumplidos.indexOf(i);
                if (k >= 0) cumplidos.splice(k, 1); else {
                    cumplidos.push(i);
                    Sonido.sonar("hito");
                }
                ctx.guardarTodo();
                pintar();
            }));
            return;
        }
        escribirEl.classList.remove("oculto");
        explica.textContent = pest === "atras" ? `What do we leave behind with ${anio}? Write it on a paper… it goes inside the Año Viejo and burns away.` : `What do we wish for ${anio + 1}? Each wish goes into the fire at midnight and flies up to the sky.`;
        input.placeholder = pest === "atras" ? "e.g. being far apart…" : "e.g. traveling together…";
        const l = v[pest];
        lista.innerHTML = l.length ? l.map((d, i) => `<li class="fco-papel ${pest === "deseos" ? "deseo" : ""}"><span>${esc(d)}</span><button class="fco-borrar" data-i="${i}" aria-label="Remove">×</button></li>`).join("") : `<li class="fco-vacio">${pest === "atras" ? "No papers yet." : "No wishes yet."}</li>`;
        lista.querySelectorAll(".fco-borrar").forEach(b => b.addEventListener("click", () => {
            v[pest].splice(Number(b.dataset.i), 1);
            ctx.guardarTodo();
            pintar();
        }));
        input.disabled = l.length >= MAX[pest];
    };
    const agregar = () => {
        const txt = input.value.replace(/\s+/g, " ").trim().slice(0, 70);
        if (!txt || v[pest].length >= MAX[pest]) return;
        v[pest].push(txt);
        input.value = "";
        Sonido.sonar("papel");
        ctx.guardarTodo();
        pintar();
    };
    raiz.querySelector("#fco-agregar").addEventListener("click", agregar);
    input.addEventListener("keydown", ev => {
        if (ev.key === "Enter") agregar();
    });
    raiz.querySelectorAll(".fco-pestana").forEach(b => b.addEventListener("click", () => {
        pest = b.dataset.p;
        Sonido.sonar("tocar");
        pintar();
    }));
    raiz.querySelector("#fco-quemar").addEventListener("click", () => {
        input.blur();
        quemarAnioViejo(anio);
    });
    const reloj = setInterval(() => {
        if (!Fiestas.esHoraDeQuemar(new Date)) return;
        raiz.querySelector("#fco-quemar").classList.remove("oculto");
        raiz.querySelector(".fco-viejo-cuando").textContent = "It's time ♥";
    }, 1e3);
    limpiar.push(() => clearInterval(reloj));
    pintar();
}

function quemarAnioViejo(anio) {
    const v = papelesDe(anio);
    const comp = companero();
    const yo = Personaje.actual();
    iniciarCaras({
        [yo]: "asustado",
        ...comp ? {
            [comp]: "asustado"
        } : {}
    });
    const raiz = pantalla("fogata", `\n      <div class="fco-papelitos" id="fco-papelitos"></div>\n      <div class="fco-quemando" id="fco-quemando"></div>\n      ${cajaHTML(undefined, "")}`);
    const {g: g, W: W, H: H} = E.escena(raiz);
    const caja = raiz.querySelector(".fco-dialogo");
    const acc = raiz.querySelector(".fco-acciones");
    const papelitos = raiz.querySelector("#fco-papelitos");
    const quemando = raiz.querySelector("#fco-quemando");
    const muneco = E.img("fiesta/anioviejo_grande.png");
    let pixMuneco = null;
    const leerMuneco = () => {
        if (pixMuneco || !E.listo(muneco)) return;
        const c = document.createElement("canvas");
        c.width = muneco.naturalWidth;
        c.height = muneco.naturalHeight;
        const x = c.getContext("2d");
        x.drawImage(muneco, 0, 0);
        pixMuneco = x.getImageData(0, 0, c.width, c.height);
    };
    const MX = Math.round(W * .58);
    let SUELO = 0;
    let cielo = null, lejos = null, tira = null;
    const FW = 52;
    const FH = 78;
    const fuego = new Uint8Array(FW * FH);
    const PAL = [ [ 0, 0, 0, 0 ], [ 40, 8, 6, 120 ], [ 70, 14, 8, 170 ], [ 110, 24, 10, 210 ], [ 150, 38, 12, 235 ], [ 190, 60, 14, 255 ], [ 220, 90, 20, 255 ], [ 240, 124, 30, 255 ], [ 250, 160, 44, 255 ], [ 254, 196, 70, 255 ], [ 255, 226, 120, 255 ], [ 255, 246, 190, 255 ] ];
    let fuerza = 0;
    let quemado = 0;
    let encendido = false;
    let fosforo = null;
    let chispas = [];
    let petardos = [];
    let estrellasDeseo = [];
    let fuegosCielo = [];
    let fin = false;
    const stepFuego = () => {
        const base = Math.round(fuerza * (PAL.length - 1));
        for (let x = 0; x < FW; x++) {
            const borde = Math.min(x, FW - 1 - x);
            fuego[(FH - 1) * FW + x] = borde < 10 ? Math.max(0, base - (10 - borde)) : base;
        }
        for (let y = 0; y < FH - 1; y++) for (let x = 0; x < FW; x++) {
            const src = (y + 1) * FW + x;
            const caida = Math.random() < .42 ? 1 : 0;
            const dx = Math.round(Math.random() * 2 - 1);
            const dst = y * FW + Math.min(FW - 1, Math.max(0, x + dx));
            fuego[dst] = Math.max(0, fuego[src] - caida);
        }
    };
    cadaFrame(t => {
        if (!SUELO) SUELO = pisoDe(raiz, H) - 13;
        if (!cielo) cielo = E.capa(W, H, h => E.degradado(h, 0, 0, W, SUELO, [ 8, 8, 26 ], [ 50, 30, 60 ], 7));
        if (!lejos) lejos = E.cerros(W, H, SUELO - 30);
        if (!tira && E.todosListos(E.ARTE_BARRIO)) tira = E.tiraBarrio(SUELO);
        leerMuneco();
        g.drawImage(cielo, 0, 0);
        E.estrellas(g, W, SUELO - 60, t, 21);
        for (const s of estrellasDeseo) {
            const k = Math.min(1, (t - s.t) / 2200);
            const y = s.y0 + (s.y1 - s.y0) * (1 - (1 - k) * (1 - k));
            const x = s.x0 + Math.sin(k * 6 + s.x0) * 3 * (1 - k);
            g.fillStyle = "rgb(255,236,160)";
            g.fillRect(Math.round(x), Math.round(y), 1, 1);
            if (k >= 1 && Math.floor(t / 500 + s.x0) % 3) {
                g.fillStyle = "rgba(255,236,160,0.5)";
                g.fillRect(Math.round(x) - 1, Math.round(y), 3, 1);
                g.fillRect(Math.round(x), Math.round(y) - 1, 1, 3);
            }
            if (k < 1) E.brillo(g, x, y, "255,226,140", .3, 4);
        }
        if (fin) E.fuegosArtificiales(g, fuegosCielo, W, H, t, .05);
        g.drawImage(lejos, 0, 0);
        if (tira) {
            for (let x = -20; x < W; x += tira.width) g.drawImage(tira, x, 0);
            E.lucesBarrio(g, -20, SUELO, t, W);
        }
        E.calle(g, W, SUELO, H, 0);
        g.fillStyle = "rgba(10,6,20,0.38)";
        g.fillRect(0, 0, W, H);
        if (fuerza > 0) {
            E.brillo(g, MX, SUELO - 24, "255,140,50", .26 * fuerza, 60);
            E.brillo(g, MX, SUELO - 10, "255,170,80", .3 * fuerza, 34);
        }
        if (pixMuneco) {
            const mw = pixMuneco.width;
            const mh = pixMuneco.height;
            const x0 = MX - Math.round(mw / 2);
            const y0 = SUELO + 4 - mh;
            const linea = mh * (1 - quemado);
            for (let y = 0; y < mh; y++) {
                if (y > linea + 3) continue;
                for (let x = 0; x < mw; x++) {
                    const i = (y * mw + x) * 4;
                    if (!pixMuneco.data[i + 3]) continue;
                    let r = pixMuneco.data[i];
                    let gg = pixMuneco.data[i + 1];
                    let b = pixMuneco.data[i + 2];
                    if (y > linea - 5) {
                        const k = Math.min(1, (y - (linea - 5)) / 7);
                        r = r * (1 - k) + 40 * k;
                        gg = gg * (1 - k) + 24 * k;
                        b = b * (1 - k) + 20 * k;
                        if (y > linea && (x + y + Math.floor(t / 120)) % 3 === 0) continue;
                    }
                    g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`;
                    g.fillRect(x0 + x, y0 + y, 1, 1);
                }
            }
            if (quemado < .6) E.cartelAnio(g, x0 + 14, y0 + 33, anio);
        }
        if (quemado > .2) {
            g.fillStyle = "rgb(70,62,60)";
            g.fillRect(MX - 16, SUELO + 2, 32, 2);
            g.fillStyle = "rgb(110,60,40)";
            for (let i = 0; i < 8; i++) if ((Math.floor(t / 200) + i) % 3) g.fillRect(MX - 14 + i * 4, SUELO + 2, 1, 1);
        }
        if (encendido) {
            stepFuego();
            const fx0 = MX - FW / 2;
            const fy0 = SUELO + 4 - FH;
            for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) {
                const v = fuego[y * FW + x];
                if (!v) continue;
                const c = PAL[Math.min(PAL.length - 1, v)];
                g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(c[3] / 255).toFixed(2)})`;
                g.fillRect(fx0 + x, fy0 + y, 1, 1);
            }
            if (Math.random() < .4 * fuerza) chispas.push({
                x: MX + (Math.random() - .5) * 26,
                y: SUELO - 50,
                vx: (Math.random() - .5) * .3,
                vy: -.5 - Math.random() * .7,
                vida: 60 + Math.random() * 60
            });
        }
        for (const c of chispas) {
            c.x += c.vx;
            c.y += c.vy;
            c.vida -= 1;
            g.fillStyle = c.vida > 40 ? "rgb(255,210,110)" : "rgb(220,110,40)";
            g.fillRect(Math.round(c.x), Math.round(c.y), 1, 1);
        }
        chispas = chispas.filter(c => c.vida > 0 && c.y > 0);
        if (encendido && !fin && Math.random() < .012) {
            petardos.push({
                x: Math.random() < .5 ? 8 + Math.random() * 40 : W - 48 + Math.random() * 40,
                y: SUELO + 6,
                t: t
            });
            Sonido.sonar("petardo");
        }
        for (const p of petardos) {
            const k = (t - p.t) / 350;
            if (k > 1) continue;
            g.fillStyle = `rgba(255,240,180,${(1 - k).toFixed(2)})`;
            for (let a = 0; a < 8; a++) g.fillRect(Math.round(p.x + Math.cos(a) * k * 7), Math.round(p.y - Math.abs(Math.sin(a)) * k * 7), 1, 1);
            if (k < .3) E.brillo(g, p.x, p.y, "255,230,160", .4, 8);
        }
        petardos = petardos.filter(p => t - p.t < 400);
        parejaEn(g, W - 36, SUELO + 5, {
            sep: 50,
            comp: comp
        });
        if (fosforo) {
            const k = Math.min(1, (t - fosforo.t0) / 900);
            const x = W - 64 + (MX + 8 - (W - 64)) * k;
            const y = SUELO - 40 - Math.sin(k * Math.PI) * 26 + k * 34;
            g.fillStyle = "rgb(230,200,150)";
            g.fillRect(Math.round(x), Math.round(y), 1, 7);
            g.fillStyle = "rgb(190,40,40)";
            g.fillRect(Math.round(x), Math.round(y) - 1, 1, 2);
            const l = Math.floor(t / 90) % 2;
            g.fillStyle = "rgb(255,220,110)";
            g.fillRect(Math.round(x), Math.round(y) - 3 - l, 1, 2);
            E.brillo(g, x, y - 3, "255,200,100", .5, 7);
            if (k >= 1) fosforo = null;
        }
    });
    let crepita = 0;
    const sonidoFuego = setInterval(() => {
        if (encendido && fuerza > .2 && ++crepita % 2) Sonido.sonar("crepitar");
    }, 700);
    limpiar.push(() => clearInterval(sonidoFuego));
    const subirFuerza = (hasta, ms) => {
        const desde = fuerza;
        const t0 = performance.now();
        const id = setInterval(() => {
            const k = Math.min(1, (performance.now() - t0) / ms);
            fuerza = desde + (hasta - desde) * k;
            if (k >= 1) clearInterval(id);
        }, 50);
        limpiar.push(() => clearInterval(id));
    };
    const quemarHasta = (hasta, ms) => {
        const desde = quemado;
        const t0 = performance.now();
        const id = setInterval(() => {
            const k = Math.min(1, (performance.now() - t0) / ms);
            quemado = desde + (hasta - desde) * k;
            if (k >= 1) clearInterval(id);
        }, 50);
        limpiar.push(() => clearInterval(id));
    };
    const quemarTexto = (txt, deseo) => new Promise(ok => {
        const p = document.createElement("div");
        p.className = `fco-papel-grande${deseo ? " deseo" : ""}`;
        p.textContent = txt;
        quemando.innerHTML = "";
        quemando.appendChild(p);
        Sonido.sonar("papel");
        setTimeout(() => {
            p.classList.add("arde");
            Sonido.sonar("crepitar");
            subirFuerza(Math.min(1, fuerza + .08), 300);
            setTimeout(() => subirFuerza(Math.max(.7, fuerza - .08), 900), 400);
        }, 1300);
        setTimeout(() => {
            p.remove();
            if (deseo) estrellasDeseo.push({
                x0: MX + (Math.random() - .5) * 10,
                y0: SUELO - 56,
                y1: 6 + Math.random() * H * .32,
                t: performance.now()
            });
            ok();
        }, 3200);
    });
    const paso1 = () => {
        if (!v.atras.length) return paso2();
        guion(caja, [ "First, the papers with everything we leave behind… tap each one to stuff it inside him." ], null);
        papelitos.innerHTML = v.atras.map((t, i) => `<button class="fco-papelito" data-i="${i}">${esc(t)}</button>`).join("");
        let quedan = v.atras.length;
        papelitos.querySelectorAll(".fco-papelito").forEach(b => b.addEventListener("click", () => {
            if (b.classList.contains("adentro")) return;
            b.classList.add("adentro");
            setTimeout(() => b.remove(), 650);
            Sonido.sonar("papel");
            vibrar(8);
            if (--quedan === 0) despues(() => {
                papelitos.innerHTML = "";
                paso2();
            }, 700);
        }));
    };
    const paso2 = () => {
        ponerCara(raiz, "curioso");
        guion(caja, [ v.atras.length ? "He's full of all the bad stuff. Now… light him up! ♥" : "Light him up! ♥" ], () => {
            acc.innerHTML = `<button class="boton" id="fco-encender">Strike the match</button>`;
            acc.querySelector("#fco-encender").addEventListener("click", () => {
                acc.innerHTML = "";
                fosforo = {
                    t0: performance.now()
                };
                Sonido.sonar("fosforo");
                vibrar([ 20, 30, 60 ]);
                despues(() => {
                    encendido = true;
                    subirFuerza(.85, 2500);
                    quemarHasta(.25, 4e3);
                    Sonido.sonar("petardo");
                    ponerCara(raiz, "euforico");
                    if (comp) ponerCara(raiz, "euforico", comp);
                    despues(paso3, 2600);
                }, 900);
            });
        });
    };
    const paso3 = async () => {
        if (!v.deseos.length) {
            guion(caja, [ "We didn't write any wishes… let's make one now!" ], () => {
                papelitos.innerHTML = `<div class="fco-deseo-fila"><input type="text" class="fco-deseo-rapido" id="fco-deseo-rapido" maxlength="70" placeholder="A wish for next year…" enterkeyhint="done" /><button class="boton chico" id="fco-deseo-ok">Into the fire</button></div>`;
                const inp = papelitos.querySelector("#fco-deseo-rapido");
                const ok = () => {
                    const txt = inp.value.trim().slice(0, 70);
                    inp.blur();
                    v.deseos.push(txt || "To be together, always ♥");
                    ctx.guardarTodo();
                    papelitos.innerHTML = "";
                    paso3();
                };
                papelitos.querySelector("#fco-deseo-ok").addEventListener("click", ok);
                inp.addEventListener("keydown", ev => {
                    if (ev.key === "Enter") ok();
                });
            });
            return;
        }
        guion(caja, [ "Now our wishes. Tap each one to throw it into the fire… it'll fly up and become a star ♥" ], null);
        papelitos.innerHTML = v.deseos.map((t, i) => `<button class="fco-papelito deseo" data-i="${i}">${esc(t)}</button>`).join("");
        let quedan = v.deseos.length;
        let ocupado = false;
        papelitos.querySelectorAll(".fco-papelito").forEach(b => b.addEventListener("click", async () => {
            if (ocupado || b.classList.contains("adentro")) return;
            ocupado = true;
            b.classList.add("adentro");
            setTimeout(() => b.remove(), 650);
            vibrar(8);
            quemarHasta(Math.min(.95, quemado + .7 / v.deseos.length), 2800);
            await quemarTexto(b.textContent, true);
            ocupado = false;
            if (--quedan === 0) paso4();
        }));
    };
    const paso4 = () => {
        papelitos.innerHTML = "";
        quemarHasta(1, 3e3);
        fin = true;
        Musica.tocar("porro");
        ponerCara(raiz, "enamorado");
        if (comp) ponerCara(raiz, "enamorado", comp);
        despues(() => subirFuerza(.25, 4e3), 2500);
        v.quemado = Date.now();
        ctx.tienda().consumir("anioviejo");
        if (ctx.diario()) ctx.diario().anotarHito(`We burned the Año Viejo ${anio} and threw ${v.deseos.length} wish${v.deseos.length === 1 ? "" : "es"} into the fire ♥`);
        ctx.guardarTodo();
        Sonido.sonar("hito");
        vibrar([ 40, 60, 40, 60, 120 ]);
        guion(caja, [ `Goodbye, ${anio}! Everything bad just turned into smoke ♥`, `Look up… our ${v.deseos.length === 1 ? "wish is" : "wishes are"} up there now. Hello, ${anio + 1}! ♥`, "I'll keep them safe. Next December we'll check which ones came true ♥" ], () => {
            acc.innerHTML = `<button class="boton" id="fco-casa">Happy New Year ♥</button>`;
            acc.querySelector("#fco-casa").addEventListener("click", volverACasa);
        });
    };
    Musica.tocar("fogata");
    guion(caja, [ `Here he is: the Año Viejo ${anio}. Tonight he takes away everything we don't want to carry into the new year.` ], () => despues(paso1, 400));
}

export function _estado() {
    return est;
}