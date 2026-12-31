import * as Fiestas from "./fiestas.js";

import * as Sonido from "./sonido.js";

import * as Musica from "./musica.js";

import * as Personaje from "./personaje.js";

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
        postales: {},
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

export const postales = () => est.postales;
export const jugoUvas = year => !!est.uvas[year];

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
        maleta: Fiestas.esHoraDeMaleta(f)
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
        abrazoHasta = new Date(f.getFullYear()+1,0,1).getTime();
        ctx.decirDos(f.getMinutes() === 55 ? "Faltan cinco pa' las doce… five minutes left of this year." : "Just a few moments left of this year…", "Thank you for every day of it. Can I have a hug? ♥", 6e3, 9e3);
        ctx.companeroFesteja("Best year of my life. Because of you ♥", 8e3);
        return true;
    }
    const sinUvas = Fiestas.esDiaDeUvas(f) && !est.uvas[f.getFullYear()];
    if (sinUvas && h === 0 && f.getMinutes() < 15 && !uvasAutoEn) {
        uvasAutoEn = Date.now() + 7e3;
        ctx.decir("Quick, quick! The 12 grapes!!", 4e3);
        setTimeout(() => {
            if (!document.hidden && ctx.puedeContar() && Fiestas.esDiaDeUvas() && !est.uvas[(new Date).getFullYear()]) abrirUvas();
            else uvasAutoEn = 0;
        }, 7e3);
        return true;
    }
    if (Fiestas.esDiaDeInocentes(f) && !est.inocentes[anio]) {
        est.inocentes[anio] = Date.now();
        ctx.guardarTodo();
        const bromas = [ [ "Oh no… I ate ALL the buñuelos. And the natilla. And your coins fell down the drain…", "¡Inocente palomita! ♥ Just kidding! Today is Día de los Inocentes in Colombia." ], [ "Bad news… the shop closed forever and Santa took the tree back…", "¡Inocente palomita! ♥ December 28th is for pranks in Colombia!" ] ];
        const b = Fiestas.esTemporadaNavidad(f) ? azar(bromas) : bromas[0];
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
    if ((md === 1225 || md === 1226) && Fiestas.esTemporadaNavidad(f) && !(est.regalos[anio] && est.regalos[anio].abiertos) && unaVez("regalos", hoy)) {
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
    if (abrazoHasta && f.getTime() < abrazoHasta && Fiestas.esCincoPaLasDoce(f)) {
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
        guion(caja, [ "The Niño Dios is here! ♥ The nativity scene is complete.", Fiestas.esNavidadEnCalendario(f) ? "Thank you for doing the Novena with me ♥ We can still play aguinaldos until Reyes (January 6)." : "It can stay up as long as you like ♥ Shall we play aguinaldos?" ], () => botonesFin());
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
    regla: "Answer my questions without saying YES or NO (no “yeah”, no “nope”!). Less time every round."
}, {
    id: "pajita",
    nombre: "Pajita en boca",
    regla: "Tap the straw only when I finish saying “¡Pajita en boca!”. I'll try to trick you, and the straw moves!"
}, {
    id: "trespies",
    nombre: "Tres pies",
    regla: "Slip your foot between mine when they're wide open. Careful: sometimes I fake it. Six times!"
}, {
    id: "dar",
    nombre: "Dar y no recibir",
    regla: "Don't accept ANYTHING. Read carefully, I'll word things sneakily… and dodge what I throw!"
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

function fondoAguinaldo(raiz, {juego: juego = false} = {}) {
    const {g: g, W: W, H: H} = E.escena(raiz);
    const piso = H - 30;
    const fondo = E.capa(W, H, h => {
        E.pared(h, W, H, piso, {
            col: [ 112, 46, 54 ],
            col2: [ 84, 34, 42 ]
        });
        if (juego) {
            const tx = Math.round(W * .02), tw = Math.round(W * .2);
            h.fillStyle = "rgb(150,52,56)";
            h.fillRect(tx, piso + 6, tw, 10);
            h.fillStyle = "rgb(236,196,110)";
            for (let x = tx + 2; x < tx + tw - 2; x += 4) h.fillRect(x, piso + 10, 2, 2);
            h.fillStyle = "rgb(110,36,40)";
            h.fillRect(tx, piso + 15, tw, 1);
        }
    });
    const tramo = Math.max(60, Math.round(W / 4));
    const vx = Math.round(W * (juego ? .03 : .62));
    cadaFrame(t => {
        g.drawImage(fondo, 0, 0);
        if (!juego) E.ventanaNoche(g, vx, 30, 46, 34, t, null);
        for (let x = -4, k = 0; x < W; x += tramo, k++) E.guirnalda(g, x, x + tramo, 2, 6, t, k * 2, 5);
        for (let x = 10; x < W; x += Math.max(36, Math.round(W / 9))) E.velita(g, x, piso + 2, t + x * 13);
        E.pintarMascotasDOM(raiz);
    });
}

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

function escenaJuego(id, cara, cuerpo, {meta: meta = 0, vidas: vidas = 3} = {}) {
    const j = JUEGOS.find(x => x.id === id);
    const raiz = pantalla("aguinaldo", `\n      <div class="fco-juego">\n        <div class="fco-juego-izq">${mascotaHTML(cara)}<div class="fco-juego-nombre">${esc(j.nombre)}</div></div>\n        <div class="fco-juego-der fco-tarjeta">\n          <div class="fco-hud"><span id="fco-vidas"></span><span class="fco-pips" id="fco-pips"></span></div>\n          ${cuerpo}\n        </div>\n      </div>`);
    fondoAguinaldo(raiz, {
        juego: true
    });
    const pips = raiz.querySelector("#fco-pips");
    const hud = {
        vidas: (n, total = vidas) => raiz.querySelector("#fco-vidas").innerHTML = vidasHTML(n, total),
        pips: n => pips.innerHTML = Array.from({
            length: meta
        }, (_, i) => `<i class="${i < n ? "si" : ""}"></i>`).join(""),
        sacudir: () => {
            const t = raiz.querySelector(".fco-tarjeta");
            t.classList.remove("sacude");
            void t.offsetWidth;
            t.classList.add("sacude");
        }
    };
    hud.vidas(vidas);
    hud.pips(0);
    return {
        raiz: raiz,
        hud: hud
    };
}

function globo(el, texto, {grita: grita = false} = {}) {
    el.textContent = texto;
    el.classList.remove("grita");
    if (grita) {
        void el.offsetWidth;
        el.classList.add("grita");
    }
}

const TRAMPAS_SIYNO = [ "Yes", "No", "Yeah", "Nope", "Yep", "Nah", "Sí", "No way!", "Yes, of course", "No, never", "Yes ♥", "Noo…" ];

const PREGUNTAS_SIYNO = [ {
    p: "Do you love me?",
    ok: [ "More than buñuelos ♥", "Obviously" ]
}, {
    p: "Are you sleepy?",
    ok: [ "A tiny bit…", "Never!" ]
}, {
    p: "Is this your first Novena?",
    ok: [ "It's my first ♥", "Maybe…" ]
}, {
    p: "Do you like natilla?",
    ok: [ "Mmm, delicious", "I love it" ]
}, {
    p: "Can I eat your buñuelo?",
    ok: [ "Over my dead body", "Hmm… half" ]
}, {
    p: "Are you cold?",
    ok: [ "Hug me and we'll see", "A little" ]
}, {
    p: "Is it Christmas yet?",
    ok: [ "Almost!", "Soon ♥" ]
}, {
    p: "Did you say yes?",
    ok: [ "Never!", "I didn't!" ]
}, {
    p: "Is Baozi the cutest?",
    ok: [ "Obviously", "Of course ♥" ]
}, {
    p: "Do you want to stop playing?",
    ok: [ "Keep going!", "Not yet" ]
}, {
    p: "Can you sing a villancico?",
    ok: [ "Tutaina tuturumá ♪", "Maybe later" ]
}, {
    p: "Did you pray the whole Novena?",
    ok: [ "Every night ♥", "Mostly" ]
}, {
    p: "Is the pesebre ready?",
    ok: [ "Almost done", "It's beautiful" ]
}, {
    p: "Do you want more buñuelos?",
    ok: [ "Always", "Two more ♥" ]
} ];

const RAPIDAS_SIYNO = [ {
    p: "Really?",
    ok: [ "Really!", "Of course" ]
}, {
    p: "Are you sure?",
    ok: [ "Totally sure", "Absolutely" ]
}, {
    p: "Promise?",
    ok: [ "I promise ♥", "Pinky promise" ]
} ];

function jugarSiYNo() {
    const N = 8;
    const preguntas = [ ...PREGUNTAS_SIYNO ].sort(() => Math.random() - .5).slice(0, N);
    let i = 0, vidas = 2, limite = 0, dura = 5e3, activa = false;
    const {raiz: raiz, hud: hud} = escenaJuego("siyno", "curioso", `\n          <div class="fco-globo" id="fco-pregunta"></div>\n          <div class="fco-tiempo"><span id="fco-barra"></span></div>\n          <div class="fco-opciones" id="fco-opciones"></div>`, {
        meta: N,
        vidas: 2
    });
    const preg = raiz.querySelector("#fco-pregunta");
    const ops = raiz.querySelector("#fco-opciones");
    const barra = raiz.querySelector("#fco-barra");
    const mostrar = (q, ms) => {
        activa = true;
        globo(preg, q.p, {
            grita: ms < 2600
        });
        limite = performance.now() + ms;
        dura = ms;
        const malas = [ ...TRAMPAS_SIYNO ].sort(() => Math.random() - .5).slice(0, i > 4 ? 3 : 2);
        const buenas = [ ...q.ok ].sort(() => Math.random() - .5).slice(0, i > 4 ? 1 : 2);
        ops.innerHTML = [ ...malas.map(t => [ t, 1 ]), ...buenas.map(t => [ t, 0 ]) ].sort(() => Math.random() - .5).map(([t, malo]) => `<button class="boton" data-malo="${malo}">${esc(t)}</button>`).join("");
        ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => responder(b)));
    };
    const responder = b => {
        if (!activa) return;
        if (b.dataset.malo === "1") return fallo(`You said “${b.textContent}”! ♥`);
        activa = false;
        Sonido.sonar("moneda");
        ponerCara(raiz, "sorprendido");
        hud.pips(i);
        if (i >= 2 && i < N && Math.random() < .45) {
            const r = RAPIDAS_SIYNO[Math.floor(Math.random() * RAPIDAS_SIYNO.length)];
            despues(() => mostrar(r, 1900), 260);
            return;
        }
        despues(siguiente, 520);
    };
    const fallo = texto => {
        activa = false;
        vidas -= 1;
        hud.vidas(vidas, 2);
        hud.sacudir();
        Sonido.sonar("no");
        vibrar(40);
        ponerCara(raiz, "euforico");
        globo(preg, texto);
        ops.innerHTML = "";
        if (vidas <= 0) despues(() => terminarJuego("siyno", false, "Gotcha! ♥ You said it!"), 1400); else despues(siguiente, 1400);
    };
    const siguiente = () => {
        if (i >= preguntas.length) {
            activa = true;
            ponerCara(raiz, "feliz");
            globo(preg, "Okay, the game is over! You were great. Did you have fun?");
            limite = performance.now() + 5e3;
            dura = 5e3;
            ops.innerHTML = [ [ "Yes!", 1 ], [ "So much fun ♥", 0 ], [ "Yeah ♥", 1 ] ].sort(() => Math.random() - .5).map(([t, m]) => `<button class="boton" data-r="${m}">${esc(t)}</button>`).join("");
            ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
                if (!activa) return;
                activa = false;
                if (b.dataset.r === "1") terminarJuego("siyno", false, `HA! The game wasn't over! You said “${b.textContent}” ♥ The oldest trick in the Novena!`); else terminarJuego("siyno", true, "Noooo! You didn't fall for my last trick! You win ♥");
            }));
            return;
        }
        const q = preguntas[i++];
        ponerCara(raiz, "curioso");
        mostrar(q, 5e3 - (i - 1) / (N - 1) * 2600);
    };
    cadaFrame(t => {
        if (!activa) return;
        const q = Math.max(0, (limite - t) / dura);
        barra.style.width = `${Math.round(q * 100)}%`;
        barra.classList.toggle("apura", q < .35);
        if (q <= 0) fallo("Too slow! ♥");
    });
    despues(siguiente, 500);
}

const PAJITA_FALSAS = [ [ "¡Pajita", "en", "bota!" ], [ "¡Pajita", "en", "boda!" ], [ "¡Pajita", "en", "bolsa!" ], [ "¡Papita", "en", "boca!" ], [ "¡Paleta", "en", "boca!" ], [ "¡Pajita", "en", "Bogotá!" ], [ "¡Pajarito", "en", "boca!" ], [ "¡Pajita", "en…", "…roca!" ], [ "¡Pajita", "en", "bo…", "…la!" ] ];

function jugarPajita() {
    const META = 8;
    let vidas = 3, aciertos = 0, llamada = null, terminado = false, ronda = 0;
    const {raiz: raiz, hud: hud} = escenaJuego("pajita", "curioso", `\n          <div class="fco-globo grande" id="fco-grito">Get ready…</div>\n          <div class="fco-mesa" id="fco-mesa">\n            <button class="fco-pajita" id="fco-pajita" aria-label="Straw"><img src="${arte("fiesta/pajita.png")}" alt="" draggable="false" /></button>\n          </div>`, {
        meta: META
    });
    const grito = raiz.querySelector("#fco-grito");
    const boton = raiz.querySelector("#fco-pajita");
    const SITIOS = [ [ 14, 12 ], [ 50, 8 ], [ 86, 14 ], [ 26, 52 ], [ 74, 54 ], [ 50, 30 ] ];
    let sitio = 5;
    const mover = () => {
        let n;
        do {
            n = Math.floor(Math.random() * SITIOS.length);
        } while (n === sitio);
        sitio = n;
        boton.style.left = `${SITIOS[n][0]}%`;
        boton.style.top = `${SITIOS[n][1]}%`;
    };
    mover();
    const fin = gano => {
        if (terminado) return;
        terminado = true;
        terminarJuego("pajita", gano, gano ? "Your straw was ready every single time! You win ♥" : "Hehe, gotcha! The straw wasn't ready ♥");
    };
    const pierde = texto => {
        vidas -= 1;
        hud.vidas(vidas);
        hud.sacudir();
        Sonido.sonar("no");
        vibrar(40);
        globo(grito, texto);
        ponerCara(raiz, "euforico");
        llamada = null;
        if (vidas <= 0) despues(() => fin(false), 1100); else despues(gritar, 1300);
    };
    const gritar = () => {
        if (terminado || vidas <= 0) return;
        ronda++;
        const real = Math.random() < .5;
        const palabras = real ? [ "¡Pajita", "en", "boca!" ] : azar(PAJITA_FALSAS);
        const ventana = Math.max(650, 1250 - aciertos * 80);
        llamada = {
            real: real,
            completo: false,
            id: ronda
        };
        ponerCara(raiz, "curioso");
        globo(grito, "…");
        if (ronda > 1) mover();
        let k = 0;
        const paso = () => {
            if (terminado || !llamada || llamada.id !== ronda) return;
            globo(grito, palabras.slice(0, k + 1).join(" "), {
                grita: k === palabras.length - 1
            });
            Sonido.sonar("tecla");
            k++;
            if (k < palabras.length) {
                const pausa = palabras[k].startsWith("…") ? 700 : 240 + Math.random() * 160;
                despues(paso, pausa);
                return;
            }
            llamada.completo = true;
            ponerCara(raiz, real ? "sorprendido" : "curioso");
            const id = ronda;
            despues(() => {
                if (!llamada || llamada.id !== id || terminado) return;
                if (llamada.real) return pierde("Too late! ♥");
                llamada = null;
                despues(gritar, 400 + Math.random() * 900);
            }, real ? ventana : 1100);
        };
        despues(paso, 500 + Math.random() * 900);
    };
    boton.addEventListener("click", () => {
        if (terminado) return;
        if (llamada && llamada.real && llamada.completo) {
            llamada = null;
            aciertos += 1;
            hud.pips(aciertos);
            Sonido.sonar("moneda");
            globo(grito, "¡Pajita! ♥");
            boton.classList.add("en-boca");
            despues(() => boton.classList.remove("en-boca"), 400);
            ponerCara(raiz, "triste");
            if (aciertos >= META) despues(() => fin(true), 800); else despues(gritar, 700);
        } else if (llamada && !llamada.completo) pierde("Wait until I finish! ♥"); else if (llamada) pierde("That wasn't “pajita en boca”! ♥"); else pierde("I didn't say anything! ♥");
    });
    despues(gritar, 1200);
}

function jugarTresPies() {
    const META = 6, CW = 160, CH = 64;
    let vidas = 3, aciertos = 0, terminado = false, bloqueo = 0, flash = null, pisa = null;
    const {raiz: raiz, hud: hud} = escenaJuego("trespies", "curioso", `\n          <div class="fco-globo" id="fco-grito">Slip your foot in when my feet are wide open!</div>\n          <canvas class="fco-pies" id="fco-pies" width="${CW}" height="${CH}"></canvas>\n          <button class="boton" id="fco-meter">¡Tres pies!</button>`, {
        meta: META
    });
    const pies = raiz.querySelector("#fco-pies");
    const g = pies.getContext("2d");
    const grito = raiz.querySelector("#fco-grito");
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
    const PISO = 52, CX = CW / 2;
    let fase = {
        de: 0,
        a: 1,
        t0: performance.now(),
        dura: 700
    }, abre = 0, velocidad = 1;
    const nuevaFase = t => {
        const cerrando = fase.a > .5;
        const amago = !cerrando && Math.random() < .3;
        fase = {
            de: abre,
            a: cerrando ? 0 : amago ? .45 + Math.random() * .12 : 1,
            t0: t,
            dura: (cerrando ? 260 + Math.random() * 380 : 300 + Math.random() * 500) / velocidad,
            quieto: cerrando ? 0 : 220 + Math.random() * 420 / velocidad
        };
    };
    const estado = t => {
        const q = clamp01((t - fase.t0) / fase.dura);
        abre = fase.de + (fase.a - fase.de) * (q < .5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q));
        if (q >= 1 && t - fase.t0 - fase.dura > (fase.quieto || 0)) nuevaFase(t);
        const s = t / 1e3 * velocidad;
        const pie = CX + Math.sin(s * 2.1 + 1) * 40 + Math.sin(s * 5.3) * 5;
        return {
            abre: abre,
            pie: pie,
            izq: CX - 3 - abre * 22,
            der: CX + 3 + abre * 22
        };
    };
    cadaFrame(t => {
        const e = estado(t);
        g.clearRect(0, 0, CW, CH);
        g.fillStyle = "rgb(110,48,54)";
        g.fillRect(0, 0, CW, PISO);
        g.fillStyle = "rgb(124,58,62)";
        for (let x = 5; x < CW; x += 10) g.fillRect(x, 0, 1, PISO - 6);
        g.fillStyle = "rgb(76,44,34)";
        g.fillRect(0, PISO - 6, CW, 6);
        g.fillStyle = "rgb(104,66,46)";
        g.fillRect(0, PISO - 6, CW, 1);
        for (let y = PISO; y < CH; y++) {
            g.fillStyle = (y - PISO) % 4 === 0 ? "rgb(150,96,70)" : "rgb(180,120,86)";
            g.fillRect(0, y, CW, 1);
        }
        g.fillStyle = "rgb(150,96,70)";
        for (let x = -40; x < CW + 40; x += 14) g.fillRect(Math.round(CX + (x - CX) * 1.25), PISO + 4, 1, CH - PISO - 4);
        if (e.abre > .68) {
            g.fillStyle = "rgba(140,230,150,0.35)";
            g.fillRect(Math.round(e.izq) + 1, PISO - 2, Math.round(e.der - e.izq) - 1, 4);
        }
        const ZW = 22, ZH = 11;
        const pierna = yo === "mantou" ? [ "rgb(250,248,240)", "rgb(214,206,196)" ] : [ "rgb(34,30,44)", "rgb(70,80,150)" ];
        for (const [x0, lado] of [ [ e.izq - 9, -1 ], [ e.der + 5, 1 ] ]) {
            const x = Math.round(x0);
            g.fillStyle = "rgb(24,22,30)";
            g.fillRect(x - 1, 0, 6, PISO - ZH + 3);
            g.fillStyle = pierna[0];
            g.fillRect(x, 0, 4, PISO - ZH + 3);
            g.fillStyle = pierna[1];
            g.fillRect(lado < 0 ? x : x + 3, 0, 1, PISO - ZH + 3);
        }
        g.fillStyle = "rgba(0,0,0,0.28)";
        g.fillRect(Math.round(e.izq - ZW) + 1, PISO, ZW, 2);
        g.fillRect(Math.round(e.der) - 1, PISO, ZW, 2);
        E.poner(g, "fiesta/zapato_baozi.png", Math.round(e.izq - ZW), PISO - ZH + 1, {
            espejo: true
        });
        E.poner(g, "fiesta/zapato_baozi.png", Math.round(e.der), PISO - ZH + 1);
        let fx = e.pie, fy = 2;
        if (pisa) {
            const q = (t - pisa.t) / 360;
            if (q >= 1) pisa = null; else {
                fx = pisa.x;
                fy = 2 + (q < .5 ? q * 2 : (1 - q) * 2) * (PISO - 17);
            }
        }
        const sx = Math.round(fx - 11), sy = Math.round(fy);
        g.fillStyle = "rgba(0,0,0,0.2)";
        g.fillRect(sx + 3, PISO + 1, 16, 2);
        g.fillStyle = "rgb(24,22,30)";
        g.fillRect(sx + 3, 0, 8, sy + 3);
        g.fillStyle = "rgb(90,120,180)";
        g.fillRect(sx + 4, 0, 6, sy + 3);
        g.fillStyle = "rgb(70,96,150)";
        g.fillRect(sx + 4, 0, 1, sy + 3);
        E.poner(g, "fiesta/zapato_ella.png", sx, sy);
        if (flash && t - flash.t < 380) {
            g.fillStyle = flash.ok ? "rgba(120,220,140,0.32)" : "rgba(255,90,90,0.32)";
            g.fillRect(0, 0, CW, CH);
        }
    });
    const fin = gano => {
        if (terminado) return;
        terminado = true;
        terminarJuego("trespies", gano, gano ? "Six times between my feet! ¡Tres pies! You win ♥" : "My feet were too fast for you! Hehe ♥");
    };
    window.__tresPies = () => {
        const e = estado(performance.now());
        return e.abre > .68 && e.pie > e.izq + 6 && e.pie < e.der - 6;
    };
    raiz.querySelector("#fco-meter").addEventListener("click", () => {
        const t = performance.now();
        if (terminado || t < bloqueo) return;
        bloqueo = t + 450;
        const e = estado(t);
        const ok = e.abre > .68 && e.pie > e.izq + 4 && e.pie < e.der - 4;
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
            velocidad += .15;
            hud.pips(aciertos);
            globo(grito, "¡Tres pies! ♥", {
                grita: true
            });
            Sonido.sonar("moneda");
            ponerCara(raiz, "sorprendido");
            if (aciertos >= META) despues(() => fin(true), 700);
        } else {
            vidas -= 1;
            hud.vidas(vidas);
            hud.sacudir();
            globo(grito, e.abre <= .68 ? "My feet weren't open enough!" : "You missed the gap!");
            Sonido.sonar("no");
            vibrar(40);
            ponerCara(raiz, "euforico");
            if (vidas <= 0) despues(() => fin(false), 900);
        }
    });
}

const clamp01 = x => Math.max(0, Math.min(1, x));

const OFERTAS = [ {
    t: "Here, a warm buñuelo for you ♥",
    item: "tienda/comida_bunuelos.png",
    si: "Thank you!",
    no: "No, thanks ♥"
}, {
    t: "Can you hold my natilla for a second?",
    item: "tienda/comida_natilla.png",
    si: "Sure",
    no: "Nope! ♥"
}, {
    t: "I made you a tinto… just the way you like it.",
    item: "tienda/comida_tinto.png",
    si: "Aww, thanks",
    no: "Nice try ♥"
}, {
    t: "Look what I found! It's yours. Free!",
    item: "tienda/comida_manzana_paz.png",
    si: "Ooh, let me see",
    no: "Keep it ♥"
}, {
    t: "You dropped this!",
    item: "tienda/comida_castanas.png",
    si: "Oh, thanks!",
    no: "Not mine ♥"
}, {
    t: "Take my hand… let's dance a little!",
    item: null,
    si: "Okay!",
    no: "Hmm… later ♥"
}, {
    t: "Will you REFUSE my buñuelo?",
    item: "tienda/comida_bunuelos.png",
    si: "I'd never refuse!",
    no: "I refuse ♥"
}, {
    t: "Should I keep this tinto for myself?",
    item: "tienda/comida_tinto.png",
    si: "No, give it to me",
    no: "Yes, keep it"
}, {
    t: "You DON'T want this natilla, right?",
    item: "tienda/comida_natilla.png",
    si: "I do want it!",
    no: "Right, I don't"
}, {
    t: "Don't take this, okay? It's not for you.",
    item: "tienda/comida_manzana_paz.png",
    si: "Gimme gimme",
    no: "Okay, I won't"
}, {
    t: "Close your eyes and open your hand…",
    item: null,
    si: "*opens hand*",
    no: "Hands in my pockets ♥"
}, {
    t: "Would it be rude to say no to my gift?",
    item: null,
    si: "Very rude, I'll take it",
    no: "Not rude at all"
} ];

const PIDE = [ {
    t: "Could you pass me the remote?",
    si: "Here you go",
    no: "Get it yourself"
}, {
    t: "Give me a kiss?",
    si: "Mwah ♥",
    no: "Not now"
}, {
    t: "Can you give me a hug?",
    si: "Of course ♥",
    no: "Later"
}, {
    t: "Can I have one of your buñuelos?",
    si: "Take two ♥",
    no: "Mine!"
} ];

const LANZA = [ "tienda/comida_uvas.png", "tienda/comida_bunuelos.png", "tienda/comida_castanas.png" ];

function jugarDar() {
    const N = 9;
    const rondas = [ ...[ ...OFERTAS ].sort(() => Math.random() - .5).slice(0, 6).map(o => ({
        ...o,
        tipo: "oferta"
    })), ...[ ...PIDE ].sort(() => Math.random() - .5).slice(0, 1).map(o => ({
        ...o,
        tipo: "pide"
    })), {
        tipo: "lanza",
        t: "Catch!!",
        item: azar(LANZA)
    }, {
        tipo: "lanza",
        t: "Think fast!",
        item: azar(LANZA)
    } ].sort(() => Math.random() - .5);
    let i = 0, terminado = false, limite = 0, dura = 4e3, activa = null;
    const {raiz: raiz, hud: hud} = escenaJuego("dar", "feliz", `\n          <div class="fco-globo" id="fco-pregunta"></div>\n          <div class="fco-oferta" id="fco-oferta"></div>\n          <div class="fco-tiempo"><span id="fco-barra"></span></div>\n          <div class="fco-opciones" id="fco-opciones"></div>`, {
        meta: N,
        vidas: 1
    });
    const preg = raiz.querySelector("#fco-pregunta");
    const ofe = raiz.querySelector("#fco-oferta");
    const ops = raiz.querySelector("#fco-opciones");
    const barra = raiz.querySelector("#fco-barra");
    const fin = (gano, texto) => {
        if (terminado) return;
        terminado = true;
        terminarJuego("dar", gano, texto || (gano ? "Nine times and you didn't take a single thing! You win ♥" : "You took it! ♥ In this game, receiving anything means you lose. Hehe!"));
    };
    const bien = (texto, cara) => {
        activa = null;
        hud.pips(i);
        Sonido.sonar("moneda");
        globo(preg, texto);
        ponerCara(raiz, cara);
        ofe.className = "fco-oferta";
        despues(siguiente, 800);
    };
    const siguiente = () => {
        if (i >= rondas.length) return fin(true);
        const r = rondas[i++];
        activa = r;
        dura = Math.max(2300, 4200 - i * 210);
        limite = performance.now() + dura;
        ponerCara(raiz, r.tipo === "pide" ? "curioso" : "enamorado");
        globo(preg, r.t, {
            grita: r.tipo === "lanza"
        });
        ofe.className = "fco-oferta" + (r.item ? r.tipo === "lanza" ? " lanzado" : " vuela" : "");
        ofe.innerHTML = r.item ? `<img src="${arte(r.item)}" alt="" draggable="false" />` : "";
        if (r.tipo === "lanza") {
            dura = 1150;
            limite = performance.now() + dura;
            ops.innerHTML = `<button class="boton" data-k="esquiva">Dodge!</button>`;
        } else ops.innerHTML = [ [ r.si, "si" ], [ r.no, "no" ] ].sort(() => Math.random() - .5).map(([t, k]) => `<button class="boton" data-k="${k}">${esc(t)}</button>`).join("");
        ops.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
            if (activa !== r || terminado) return;
            const k = b.dataset.k;
            if (k === "esquiva") return bien("Hmph! You dodged it!", "triste");
            if (r.tipo === "oferta" && k === "si") {
                activa = null;
                ponerCara(raiz, "euforico");
                return fin(false, `“${b.textContent}”… so you took it! ♥ Read carefully next time, hehe!`);
            }
            if (r.tipo === "pide" && k === "si") return bien("Giving is allowed! ♥", "enamorado");
            bien("Hmph. Fine.", "triste");
        }));
    };
    ofe.addEventListener("click", () => {
        if (activa && activa.item && !terminado) {
            activa = null;
            ponerCara(raiz, "euforico");
            fin(false, "You touched it! That counts as taking it ♥");
        }
    });
    cadaFrame(t => {
        if (!activa) return;
        const q = Math.max(0, (limite - t) / dura);
        barra.style.width = `${Math.round(q * 100)}%`;
        barra.classList.toggle("apura", q < .35);
        if (q <= 0) {
            const r = activa;
            activa = null;
            if (r.tipo === "lanza") {
                ponerCara(raiz, "euforico");
                return fin(false, "It landed right in your hands! You caught it = you received it ♥");
            }
            bien(r.tipo === "pide" ? "You didn't give me anything… that's allowed. Hmph." : "Hmph… you didn't take it.", "triste");
        }
    });
    despues(siguiente, 500);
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
    const practica = jugoUvas(anioNuevo);
    const raiz = pantalla("uvas", `\n      <div class="fco-num" id="fco-num"></div>\n      ${Array.from({
        length: 12
    }, (_, i) => `<button class="fco-uva" data-i="${i}" aria-label="Grape"></button>`).join("")}\n      ${cajaHTML(undefined, `<button class="boton" id="fco-listo">${practica ? "Practice" : "Ready!"}</button>`)}`);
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
            if (!jugoUvas(anioNuevo)) {
                est.uvas[anioNuevo] = { comidas, t: Date.now() };
                if (ctx.diario()) ctx.diario().anotarHito(`We ate our 12 grapes at New Year (${comidas}/12) ♥`);
                if (todas) ctx.tienda().ganar("fiesta", 12);
                ctx.guardarTodo();
            }
            Sonido.sonar("hito");
            ponerCara(raiz, todas ? "enamorado" : "sorprendido");
            if (comp) ponerCara(raiz, "enamorado", comp);
            Musica.tocar("porro");
            const sigue = ctx.tienda().tiene("anioviejo") && !(est.viejo[anioNuevo - 1] || {}).quemado;
            guion(caja, [ practica ? `Practice ♥ ${comidas}/12 grapes! Your first score stays in the diary.` : todas ? "ALL TWELVE!! Twelve wishes, a whole year of luck ♥ (+12 coins)" : `${comidas} grape${comidas === 1 ? "" : "s"}! ${comidas ? "Each one is a wish ♥" : "Hehe, the bells were too fast!"}`, sigue ? "And now… the Año Viejo is waiting outside. Let's burn him! ♥" : "Happy New Year, my love ♥" ], () => {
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