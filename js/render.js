import { MASCOTAS, vistaMascota } from "./mascotas.js";

import { arte } from "./arte.js";

import { TAM_SEMANALES, VISTA_ACC_SEMANALES } from "./semanal.js";

import { COLECCIONES_2027, PECES_2027 } from "./calendario2027.js";

import * as Personaje from "./personaje.js";

import { TRAITS, TRAIT_NOMBRES, PESO_HISTORICO, PESO_RECIENTE, FELICIDAD_A_BOCA } from "./petState.js";

import { LUGARES_PESCA, ORDEN_LUGARES, fondoPesca } from "./pesca.js";

import { LUGARES, NPCS, VECES_PARA_ENAMORADO, CATEGORIAS, SELLOS_PROPIOS } from "./mundo.js";

import { resumenDelDia, fotoDelDia, fechaLegible, ANIMOS, preguntaDelDia, claveDelDia, claveDelDiaLogico } from "./diario.js";

import { buscarCarta } from "./cartas.js";

import { papelDe, HOJAS, ANILLOS, PAPELES_CUADERNO } from "./estiloDiario.js";

import { SECCIONES_ALBUM, TOTAL_ALBUM, srcStickerLugar, tieneSticker } from "./album.js";

import { fotosDelDia, fotoDeLugar } from "./camara.js";

import * as FotoDia from "./fotoDia.js";

import { delDia as clipsDelDia } from "./clips.js";

import { RESPUESTAS_QUIEN } from "./preguntas.js";

import { AMIGOS, REGALOS, MAX_CORAZONES, esRegaloTematico } from "./amigos.js";

import { CATALOGO } from "./tienda.js";

import { rutaCuarto } from "./pieza.js";

import { mapaDe } from "./mapaDia.js";

import * as Donde from "./dondeEstuvimos.js";

const HAY_BOCA_ABIERTA = true;

const ARCHIVO_BOCA_ABIERTA = "boca_especial_sorprendido.png";

export const ESPECIALES_CON_ARTE = new Set([ "aburrido", "asqueado", "asustado", "curioso", "decepcionado", "enamorado", "euforico", "hambriento", "sorprendido" ]);

function esc(s) {
    return String(s ?? "").replace(/[&<>"]/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
    }[c]));
}

export function glifo(nombre, clase = "") {
    return `<i class="glifo g-${nombre} ${clase}" aria-hidden="true"></i>`;
}

export function spriteCara(archivoOjo, archivoBoca, parpadeando = false, clase = "", opts = {}) {
    const pose = opts.pose || (archivoOjo === "ojo_dormida.png" ? "dormido" : "parado");
    const quien = opts.quien || Personaje.actual();
    const capas = (opts.sinRopa ? Personaje.capasBase : Personaje.capas)(archivoOjo, archivoBoca, pose, quien);
    const imgs = capas.map(c => {
        if (c.tipo === "cara") return `<img class="capa-ojos capa-cara cara-arriba" src="${arte(c.src)}" alt="" draggable="false" /><img class="capa-cara cara-abajo" src="${arte(c.src)}" alt="" draggable="false" />`;
        const cls = c.tipo === "cuerpo" ? "capa-cuerpo" : `capa-${c.tipo}`;
        return `<img class="${cls}" src="${arte(c.src)}" alt="" draggable="false" />`;
    }).join("");
    return `\n    <div class="sprite-cara estilo-${Personaje.estilo(quien)} ${parpadeando ? "parpadeando" : ""} ${clase}" data-ojo="${archivoOjo}" data-boca="${archivoBoca}">\n      ${imgs}\n    </div>\n  `;
}

export function cambiarCara(spriteEl, archivoOjo, archivoBoca) {
    if (!spriteEl) return;
    spriteEl.dataset.ojo = archivoOjo;
    if (Personaje.esMantou()) {
        const src = arte(Personaje.caraMantou(Personaje.estadoDeArchivos(archivoOjo, archivoBoca)));
        spriteEl.querySelectorAll(".capa-cara").forEach(c => c.src = src);
        return;
    }
    const ojos = spriteEl.querySelector(".capa-ojos");
    const boca = spriteEl.querySelector(".capa-boca");
    if (ojos) ojos.src = arte("caras/" + archivoOjo);
    if (boca) boca.src = arte("caras/" + archivoBoca);
}

function esLisa(foto) {
    return !!foto && typeof foto.dataUrl === "string" && foto.dataUrl.startsWith("data:image/jpeg");
}

const ICONOS_LUGAR = [ "nuevo", "comida", "ropa", "casa", "nuestro", "mascotas", "stickers", "jardin", "deshacer", "estilo", "disenos", "decorar", "listo", "voltear", "adelante", "atras", "guardar", "filtro", "volver", "sonido", "lugares", "ayuda", "respaldo", "restaurar", "fotos", "video" ];

export const icono = id => `<i class="ico" style="--i:${ICONOS_LUGAR.indexOf(id)}" aria-hidden="true"></i>`;

function encabezado(titulo, idVolver) {
    return `\n    <div class="encabezado-vista">\n      <button class="boton-volver" id="${idVolver}" aria-label="Back">${glifo("atras")}</button>\n      <div class="titulo-vista">${esc(titulo)}</div>\n    </div>`;
}

const PIPS_POR_STAT = 5;

function pipsLlenos(valor, total = PIPS_POR_STAT) {
    if (valor <= 0) return 0;
    return Math.max(1, Math.min(total, Math.round(valor / (100 / total))));
}

function colorBarraStat(valor) {
    if (valor >= 60) return "verde";
    if (valor >= 30) return "iris";
    return "rojo";
}

function pips(valor) {
    const llenos = pipsLlenos(valor);
    const color = colorBarraStat(valor);
    let html = "";
    for (let i = 0; i < PIPS_POR_STAT; i++) html += `<span class="pip ${i < llenos ? `lleno ${color}` : ""}"></span>`;
    return html;
}

export function renderElegir(container, {cargaFallida: cargaFallida = false} = {}) {
    const tarjeta = (quien, frase) => `\n    <button class="tarjeta-personaje" data-personaje="${quien}" aria-label="${Personaje.nombre(quien)}">\n      <div class="tarjeta-personaje-figura">${spriteCara("ojo_base_energia_neutral.png", "boca_base_neutral.png", false, "", {
        quien: quien
    })}</div>\n      <div class="tarjeta-personaje-nombre">${Personaje.nombre(quien)}</div>\n      <div class="tarjeta-personaje-frase">${frase}</div>\n    </button>`;
    container.innerHTML = `\n    <div class="pantalla-elegir con-cuarto" id="pantalla-elegir">\n      <div class="rotulo-elegir">Who's coming home with you?</div>\n      <div class="fila-personajes">\n        ${tarjeta("baozi", "Spiky, dramatic, secretly soft.")}\n        ${tarjeta("mantou", "White, calm, a little bit judgy.")}\n      </div>\n      <div class="pista-huevo">you can only pick once</div>\n      <div class="restaurar-inicio" style="position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));max-width:46%;display:flex;flex-direction:column;align-items:flex-end;gap:4px;text-align:right;font-size:13px">\n        ${cargaFallida ? `<div class="mensaje-backup error" style="margin:0;font-size:13px">Your saved game couldn't be read. Restore a backup, or start again (the old data stays on this phone).</div>` : ""}\n        <div id="mensaje-restaurar-inicio" class="mensaje-backup" style="margin:0;font-size:13px" aria-live="polite"></div>\n        <label class="enlace-restaurar" style="text-decoration:underline;opacity:.8;cursor:pointer;padding:6px 0">\n          Restore from backup\n          <input type="file" id="input-restaurar-inicio" hidden />\n        </label>\n      </div>\n    </div>`;
}

export const TUTORIAL = [ {
    titulo: "This is your room",
    texto: "Tap anything to use it: the fridge to eat and drink, the bucket for a bath, the lamp to sleep, the TV to play, the camera for photos, the radio for music. Keep Baozi happy!",
    arte: [ "pieza/balde.png", "pieza/tele.png", "pieza/camara.png", "pieza/radio.png" ]
}, {
    titulo: "Your notebook",
    texto: "Tap the notebook on the little table. Its tabs hold everything: your days, Together, friends, the shop, your collections and the settings. Write a page every night.",
    arte: [ "pieza/mesita.png" ]
}, {
    titulo: "Coins and the shop",
    texto: "You earn coins by taking care of Baozi, writing your diary, walking and playing. In the shop there are clothes, decorations, pets and whole new rooms. Tap anything to try it before you buy it.",
    arte: [ "ui/together/moneda.png", "ui/together/gifts.png" ]
}, {
    titulo: "Go out together",
    texto: "Open the app when you're out in Hangzhou: places stamp themselves on the map on the wall. In the evening, tell Baozi your steps from the Health app, or tap Steps in your diary.",
    arte: [ "pieza/corcho.png", "pieza/reloj.png", "pieza/sello_pagoda.png" ]
}, {
    titulo: "Friends and the balcony",
    texto: "Sometimes a friend knocks on the window. Say hi! They'll ask for little favors and send you gifts. When nobody is there, the window takes you to the balcony, where you can grow plants.",
    arte: [ "npcs/npc_usagi.png", "npcs/npc_mimi.png" ]
}, {
    titulo: "Together, for two",
    texto: "Join your partner's phone in the Together tab and send hearts, letters, red envelopes, presents and drawings, or grow a tree between you. Every activity has a How button that explains it.",
    arte: [ "ui/together/mail.png", "ui/together/envelopes.png", "ui/together/tree.png" ]
}, {
    titulo: "Your story is saved",
    texto: "Every month becomes a little book in Collections, under Our months. Save a backup in Settings from time to time. You can see this guide again there too.",
    arte: [ "ui/together/months.png", "ui/together/memories.png" ]
} ];

export function renderTutorial(container, i) {
    const c = TUTORIAL[i];
    const ultima = i === TUTORIAL.length - 1;
    container.innerHTML = `\n    <div class="pantalla-tutorial con-cuarto" id="pantalla-tutorial">\n      <div class="tarjeta-tutorial papel">\n        <div class="tutorial-arte">${c.arte.map(a => `<img src="${arte(a)}" alt="" draggable="false" />`).join("")}</div>\n        <div class="tutorial-titulo">${esc(c.titulo)}</div>\n        <div class="tutorial-texto">${esc(c.texto)}</div>\n        <div class="tutorial-puntos">${TUTORIAL.map((_, k) => `<i class="${k === i ? "activo" : ""}"></i>`).join("")}</div>\n        <div class="fila-botones">\n          ${ultima ? "" : `<button class="boton boton-fantasma" id="tutorial-saltar">Skip</button>`}\n          <button class="boton" id="tutorial-seguir">${ultima ? "Let's go!" : "Next"}</button>\n        </div>\n      </div>\n    </div>`;
    // Every picture of a card at the same whole size, so all the pixels match.
    const im = [ ...container.querySelectorAll(".tutorial-arte img") ], tope = innerHeight <= 400 ? 64 : 90;
    Promise.all(im.map(x => x.decode().catch(() => {}))).then(() => {
        const k = Math.max(1, Math.min(3, Math.floor(tope / Math.max(1, ...im.map(x => x.naturalHeight)))));
        for (const x of im) x.style.cssText = `width:${x.naturalWidth * k}px;height:${x.naturalHeight * k}px`;
    });
}

export function renderHuevo(container) {
    container.innerHTML = `\n    <div class="pantalla-huevo con-cuarto" id="pantalla-huevo">\n      <div class="huevo" id="huevo">\n        <img class="huevo-sprite" src="${arte(Personaje.esMantou() ? "final/huevo_blanco.png" : "final/huevo.png")}" alt="" draggable="false" />\n        <img class="huevo-grieta" src="${arte(Personaje.esMantou() ? "final/grieta_blanco.png" : "final/grieta.png")}" alt="" draggable="false" />\n      </div>\n      <div class="sombra-huevo"></div>\n      <div class="rotulo-huevo" id="rotulo-huevo">Something's hatching…</div>\n      <div class="pista-huevo">tap the egg</div>\n    </div>`;
}

export function renderNombre(container) {
    container.innerHTML = `\n    <div class="pantalla-nombre con-cuarto">\n      <div class="nombre-cara rebote">${spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png")}</div>\n      <div class="nombre-lado">\n        <div class="caja-dialogo">\n          <div class="caja-dialogo-nombre">${Personaje.nombre().toUpperCase()}</div>\n          <div class="caja-dialogo-texto" id="nombre-saludo"></div>\n        </div>\n        <div class="fila-nombre">\n          <input id="input-nombre" type="text" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="your name" aria-label="Your name" />\n          <button class="boton" id="btn-confirmar-nombre">${glifo("check")} OK</button>\n        </div>\n      </div>\n    </div>\n  `;
}

export function necesidades(mascota) {
    const s = mascota.stats;
    const lista = [];
    if (mascota.enferma) lista.push({
        glifo: "exclama",
        objeto: "botiquin",
        texto: "I don't feel so good… medicine?"
    });
    if (s.hambre <= 30) lista.push({
        glifo: "tenedor",
        objeto: "heladera",
        texto: "I'm hungry…"
    });
    if (s.sed <= 30) lista.push({
        glifo: "gota",
        objeto: "heladera",
        texto: "I'm thirsty…"
    });
    if (s.higiene <= 30) lista.push({
        glifo: "burbuja",
        objeto: "balde",
        texto: "I need a bath…"
    });
    if (!mascota.dormida && s.energia <= 20) lista.push({
        glifo: "estrella",
        objeto: "farol",
        texto: "So sleepy…"
    });
    if (!mascota.dormida && s.aburrimiento >= 70) lista.push({
        glifo: "corazon",
        objeto: "tele",
        texto: "Let's play?"
    });
    return lista;
}

export function reloj(fecha = new Date) {
    return `${String(fecha.getHours()).padStart(2, "0")}:${String(fecha.getMinutes()).padStart(2, "0")}`;
}

export function archivosCara(mascota, estado, {especialActiva: especialActiva = null, fotoPedida: fotoPedida = false} = {}) {
    if (especialActiva && ESPECIALES_CON_ARTE.has(especialActiva)) return [ `ojo_especial_${especialActiva}.png`, `boca_especial_${especialActiva}.png` ];
    if (fotoPedida) return [ "ojo_especial_euforico.png", "boca_especial_euforico.png" ];
    if (estado.tipo === "enferma") return [ "ojo_enferma.png", "boca_enferma.png" ];
    if (estado.tipo === "dormida") return [ "ojo_dormida.png", "boca_dormida.png" ];
    if (estado.tipo === "aburrido") return [ "ojo_especial_aburrido.png", "boca_especial_aburrido.png" ];
    return [ `ojo_base_energia_${estado.nivelEnergia}.png`, `boca_base_${FELICIDAD_A_BOCA[estado.nivelFelicidad] ?? "neutral"}.png` ];
}

export function globoCara(mascota, {fotoPedida: fotoPedida = false, saludo: saludo = ""} = {}) {
    if (fotoPedida) return {
        texto: "Are we at the lake? Tap me for a little surprise :)",
        rosa: true
    };
    if (saludo) return {
        texto: saludo,
        rosa: false
    };
    if (mascota.dormida) return {
        texto: "",
        rosa: false
    };
    const lista = necesidades(mascota);
    return {
        texto: lista.length ? lista[0].texto : "",
        rosa: false
    };
}

export const HELADERA = [ {
    src: "comida/comida_bao.png",
    accion: "feed",
    x: 56,
    y: 40,
    nombre: "Bao"
}, {
    src: "comida/comida_onigiri.png",
    accion: "feed",
    x: 84,
    y: 40,
    nombre: "Onigiri"
}, {
    src: "comida/comida_dumpling.png",
    accion: "feed",
    x: 112,
    y: 40,
    nombre: "Dumpling"
}, {
    src: "comida/comida_manzana.png",
    accion: "feed",
    x: 142,
    y: 40,
    nombre: "Cherries"
}, {
    src: "comida/bebida_te.png",
    accion: "water",
    x: 64,
    y: 76,
    nombre: "Milk tea"
}, {
    src: "comida/bebida_agua.png",
    accion: "water",
    x: 92,
    y: 76,
    nombre: "Water"
}, {
    src: "comida/comida_naranja.png",
    accion: "feed",
    x: 128,
    y: 76,
    nombre: "Watermelon"
} ];

// The shop shelf fits four things between the fridge walls. The rest wait on the next page.
export const POR_ESTANTE = 4;
const xTienda = (i, n) => {
    const enFila = Math.min(POR_ESTANTE, n - Math.floor(i / POR_ESTANTE) * POR_ESTANTE);
    return 99 + (i % POR_ESTANTE - (enFila - 1) / 2) * 23;
};
let estanteNevera = 0;

const X_MACETAS = [ 40, 80, 120, 160 ];

const Y_ESTANTE = 92;

function etiquetaMaceta(e) {
    if (!e) return {
        nombre: "",
        estado: "+ Plant",
        clase: "vacia"
    };
    if (e.lista) return {
        nombre: e.nombre,
        estado: "Ready! ♥",
        clase: "lista"
    };
    if (e.mustia) return {
        nombre: e.nombre,
        estado: "Thirsty!",
        clase: "sed"
    };
    return {
        nombre: e.nombre,
        estado: `Day ${e.dia}/${e.dias}${e.regadaHoy ? " ✓" : ""}`,
        clase: e.regadaHoy ? "regada" : ""
    };
}

export function renderJardin(container, {momento: momento = "dia", cuarto: cuarto = "depto", estados: estados = [], semillas: semillas = [], eligiendo: eligiendo = null, aviso: aviso = "", quiereAgua: quiereAgua = false} = {}) {
    const fondoCuarto = cuarto && cuarto !== "depto" ? `jardin/balcon_${cuarto}_${momento}.png` : `jardin/balcon_${momento}.png`;
    const pct = (v, total) => `${(v / total * 100).toFixed(3)}%`;
    const macetas = X_MACETAS.map((x, i) => {
        const e = estados[i] || null;
        const et = etiquetaMaceta(e);
        const planta = e ? `<img class="planta-jardin" src="${arte(`jardin/${e.planta}_${e.etapa}${e.mustia && e.etapa > 0 ? "m" : ""}.png`)}" alt="" draggable="false" />` : "";
        return `\n      <button class="maceta-jardin ${e && e.lista ? "lista" : ""} ${e && e.mustia ? "mustia" : ""}" data-maceta="${i}"\n        style="left:${pct(x - 13, 200)};top:${pct(Y_ESTANTE - 12 - 39, 112)}" aria-label="${esc(e ? `${et.nombre}: ${et.estado}` : "Empty pot: plant a seed")}">\n        ${planta}\n        <img class="maceta-img" src="${arte("jardin/maceta.png")}" alt="" draggable="false" />\n        <span class="etiqueta-maceta ${et.clase}">${et.nombre ? `<b>${esc(et.nombre)}</b>` : ""}${esc(et.estado)}</span>\n      </button>`;
    }).join("");
    const eligiendoHtml = eligiendo === null ? "" : `<div class="semillas-jardin papel" role="dialog" aria-label="Choose a seed">\n          <div class="semillas-titulo">What shall we plant?</div>\n          ${semillas.length ? `<div class="semillas-fila">${semillas.map(s => `<button class="semilla-jardin" data-semilla="${esc(s.planta)}">\n                      <img src="${arte(`jardin/semilla_${s.planta}.png`)}" alt="" draggable="false" />\n                      <span class="semilla-nombre">${esc(s.nombre)}</span>\n                      <span class="semilla-n">×${s.n} · ${s.dias} days</span>\n                    </button>`).join("")}</div>` : `<div class="vacio-suave">No seeds yet. Get some at the shop (notebook → Shop) ♥</div>`}\n          <div class="fila-botones"><button class="boton boton-fantasma chico" id="btn-semilla-cancelar">Not now</button></div>\n        </div>`;
    container.innerHTML = `\n    <div class="pantalla-jardin con-cuarto" data-momento="${esc(momento)}">\n      <div class="jardin-caja">\n        <img class="jardin-fondo" src="${arte(fondoCuarto)}" alt="" draggable="false" />\n        ${macetas}\n        <button class="regadera-jardin ${quiereAgua ? "" : "sin-sed"}" id="btn-regar" style="left:${pct(170, 200)};top:${pct(83, 112)}" aria-label="Water the plants">\n          <img src="${arte("jardin/regadera.png")}" alt="" draggable="false" />\n          <span class="etiqueta-maceta regar">Water ♥</span>\n        </button>\n      </div>\n      <div class="aviso-jardin ${aviso ? "" : "oculto"}" id="aviso-jardin" aria-live="polite">${esc(aviso)}</div>\n      ${eligiendoHtml}\n      <button class="boton-volver volver-flotante" id="btn-volver-jardin" aria-label="Back to the room">${glifo("atras")}</button>\n    </div>`;
}

export function renderHeladera(container, especiales = []) {
    const paginas = Math.max(1, Math.ceil(especiales.length / POR_ESTANTE));
    estanteNevera = Math.min(estanteNevera, paginas - 1);
    const deLaTienda = especiales.map((it, i) => `\n      <button class="item-heladera item-tienda ${it.manana ? "manana" : ""}" data-comida-tienda="${esc(it.id)}" data-estante="${Math.floor(i / POR_ESTANTE)}" ${Math.floor(i / POR_ESTANTE) === estanteNevera ? "" : "hidden"}\n        style="left:${xTienda(i, especiales.length) / 200 * 100}%;top:${98 / 112 * 100}%" aria-label="${esc(it.nombre)} (${it.n})">\n        <img src="${arte(it.arte)}" alt="" draggable="false" />\n        <span class="cuantos-tienda">${it.manana ? "Tomorrow" : `×${it.n}`}</span>\n        <span class="etiqueta-item">${esc(it.nombre)}</span>\n      </button>`).join("");
    const items = deLaTienda + HELADERA.map((it, i) => `\n      <button class="item-heladera" data-comida="${it.accion}" data-item="${it.src}" ${i === 0 ? 'id="btn-heladera-feed"' : it.src.endsWith("agua.png") ? 'id="btn-heladera-water"' : ""}\n        style="left:${it.x / 200 * 100}%;top:${it.y / 112 * 100}%" aria-label="${esc(it.nombre)}">\n        <img src="${arte(it.src)}" alt="" draggable="false" />\n        <span class="etiqueta-item">${esc(it.nombre)}</span>\n      </button>`).join("");
    const flecha = (d, nombre) => `<button class="flecha-nevera ${d < 0 ? "izq" : "der"}" type="button" data-pasa="${d}" aria-label="${nombre}">${glifo("atras")}</button>`;
    const flechas = paginas > 1 ? `${flecha(-1, "Previous shelf")}${flecha(1, "Next shelf")}<span class="pagina-nevera" aria-live="polite"></span>` : "";
    container.innerHTML = `\n    <div class="pantalla-heladera con-cuarto">\n      <div class="heladera-caja">\n        <img class="heladera-fondo" src="${arte(rutaCuarto("heladera_adentro.png"))}" alt="" draggable="false" />\n        ${items}\n        ${flechas}\n      </div>\n      <div class="heladera-espia">${spriteCara("ojo_especial_hambriento.png", "boca_especial_hambriento.png")}</div>\n      <button class="boton-volver volver-flotante" id="btn-volver-heladera" aria-label="Close the fridge">${glifo("atras")}</button>\n    </div>`;
    if (paginas < 2) return;
    const pasar = d => {
        estanteNevera = (estanteNevera + d + paginas) % paginas;
        for (const b of container.querySelectorAll("[data-estante]")) b.hidden = +b.dataset.estante !== estanteNevera;
        container.querySelector(".pagina-nevera").textContent = `${estanteNevera + 1}/${paginas}`;
    };
    for (const b of container.querySelectorAll("[data-pasa]")) b.addEventListener("click", () => pasar(+b.dataset.pasa));
    pasar(0);
}

const MESES = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" ];

function fechaDeMs(ms) {
    const f = new Date(ms);
    return `${MESES[f.getMonth()]} ${f.getDate()}`;
}

const LUGARES_CON_FOTO = new Set([ "westlake", "longjing", "lingyin" ]);

const LUGARES_CON_RECUERDO = new Set([ "westlake", "longjing", "lingyin", "leifeng" ]);

export function arteDeLugar(id) {
    if (LUGARES_CON_FOTO.has(id)) return arte("lugares/lugar_" + id + ".png");
    return arte(LUGARES_CON_RECUERDO.has(id) ? "pieza/recuerdo_" + id + ".png" : "pieza/recuerdo_generico.png");
}

function imagenDePostal(lugar, foto) {
    if (foto) return `<img class="postal-foto-img" src="${foto}" alt="" draggable="false" />`;
    if ([ "westlake", "longjing", "lingyin" ].includes(lugar.id)) return `<img class="postal-foto-img" src="${arte("lugares/lugar_" + lugar.id + ".png")}" alt="" draggable="false" />`;
    return `<div class="postal-sin-foto"><img src="${arte("pieza/sello_" + lugar.sello + ".png")}" alt="" draggable="false" /></div>`;
}

function stickerBaozi() {
    return `<div class="sticker-baozi" aria-hidden="true">${spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png")}</div>`;
}

function formLugar(form) {
    const nuevo = form.modo === "nuevo";
    const sellos = SELLOS_PROPIOS.map(s => `<button class="sello-opcion ${s === form.sello ? "elegido" : ""}" type="button" data-sello="${s}" role="radio" aria-checked="${s === form.sello}" aria-label="${s}">\n      <img src="${arte("pieza/sello_" + s + ".png")}" alt="" draggable="false" />\n    </button>`).join("");
    return `\n    <div class="postal postal-form" id="form-lugar">\n      <div class="postal-nombre">${nuevo ? "A place of ours" : "Our place"}</div>\n      <input id="lugar-nombre" type="text" maxlength="28" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Name it (our first coffee…)" aria-label="Name of the place" value="${esc(form.nombre || "")}" data-sin-nombre />\n      <textarea id="lugar-recuerdo" maxlength="90" rows="2" placeholder="What happened here? (optional)" aria-label="A memory of this place" data-sin-nombre>${esc(form.recuerdo || "")}</textarea>\n      <div class="fila-sellos" role="radiogroup" aria-label="Stamp">${sellos}</div>\n      <div class="aviso-lugar ${form.error ? "error" : ""}" id="aviso-lugar" aria-live="polite">${esc(form.aviso || (nuevo ? "It gets stamped right where you are now." : ""))}</div>\n      <div class="fila-botones">\n        <button class="boton boton-fantasma chico" type="button" id="btn-lugar-cancelar">Cancel</button>\n        ${nuevo ? "" : `<button class="boton boton-fantasma chico" type="button" id="btn-lugar-borrar">${form.borrar ? "Tap again" : "Delete"}</button>`}\n        <button class="boton chico" type="button" id="btn-lugar-ok" ${form.buscando ? "disabled" : ""}>${nuevo ? `${glifo("pin")} Stamp it here` : `${glifo("check")} Save`}</button>\n      </div>\n    </div>`;
}

function htmlSellarIgual(lugar, dia) {
    const hoy = claveDelDia();
    const ayer = claveDelDia(new Date(Date.now() - 864e5));
    const otro = dia !== hoy && dia !== ayer;
    const chip = (clave, texto) => `<button class="chip-dia-sello ${dia === clave ? "activo" : ""}" type="button" data-dia-sello="${clave}" aria-pressed="${dia === clave}">${texto}</button>`;
    return `\n    <div class="postal postal-vacia postal-igual">\n      <div class="postal-nombre">${esc(lugar.nombre)}</div>\n      <img class="postal-igual-sello" src="${arte("pieza/sello_" + lugar.sello + ".png")}" alt="" draggable="false" />\n      <div class="postal-frase">When were you here together?</div>\n      <div class="fila-dias-sello">\n        ${chip(hoy, "Today")}\n        ${chip(ayer, "Yesterday")}\n        <label class="chip-dia-sello chip-otro-dia ${otro ? "activo" : ""}">\n          <span id="texto-otro-dia">${otro ? esc(fechaLegible(dia)) : "Other day"}</span>\n          <input type="date" id="input-dia-sello" max="${hoy}" value="${otro ? dia : ""}" aria-label="Pick the day" />\n        </label>\n      </div>\n      <div class="fila-botones">\n        <button class="boton boton-fantasma chico" type="button" id="btn-igual-cancelar">Cancel</button>\n        <button class="boton chico" type="button" id="btn-igual-sellar">${glifo("check")} Stamp it</button>\n      </div>\n    </div>`;
}

export function renderMapa(container, opts) {
    const {lugares: lugares, sellados: sellados, fechas: fechas, seleccionado: seleccionado, ubicacion: ubicacion, fotoDe: fotoDe, posicion: posicion, form: form = null, puedeAgregar: puedeAgregar = true, real: real = null, armando: armando = false, sellarIgual: sellarIgual = null, ciudad: ciudad = "Hangzhou", ciudades: ciudades = [], dibujo: dibujo = true} = opts;
    const sel = lugares.find(l => l.id === seleccionado) || lugares[0] || null;
    const marcas = lugares.map(l => {
        const hecho = sellados.has(l.id);
        let donde;
        if (real) {
            const p = real.posicion(l.lat, l.lon);
            donde = `data-mx="${p.x}" data-my="${p.y}"`;
        } else {
            const {x: x, y: y} = posicion(l.lat, l.lon);
            donde = `style="left:${(x * 100).toFixed(1)}%;top:${(y * 100).toFixed(1)}%"`;
        }
        return `<button class="sello-mapa ${hecho ? "hecho" : "falta"} ${sel && l.id === sel.id ? "elegido" : ""}" data-lugar="${l.id}" ${donde} aria-label="${esc(l.nombre)}">\n        ${hecho ? `<img src="${arte("pieza/sello_" + l.sello + ".png")}" alt="" draggable="false" />` : "<span>?</span>"}\n      </button>`;
    }).join("");
    const papel = real ? `<div class="mapa-papel real" id="mapa-real">\n          <img class="mapa-real-img" id="mapa-real-img" src="${real.png}" alt="Map of ${esc(ciudad)}" draggable="false" />\n          <div class="mapa-real-sellos">${marcas}</div>\n          <div class="mapa-zoom">\n            <button class="boton-volver" type="button" id="btn-zoom-mas" aria-label="Zoom in">+</button>\n            <button class="boton-volver" type="button" id="btn-zoom-menos" aria-label="Zoom out">−</button>\n          </div>\n          <span class="mapa-credito">© OpenStreetMap</span>\n        </div>` : dibujo ? `<div class="mapa-papel">\n          <img class="mapa-img" src="${arte("pieza/mapa.png")}" alt="Map of Hangzhou" draggable="false" />\n          ${marcas}\n        </div>` : `<div class="mapa-papel mapa-papel-vacio">\n          ${marcas}\n          <span class="mapa-papel-nota">${armando ? `Drawing the map of ${esc(ciudad)}…` : `Map of ${esc(ciudad)}`}</span>\n        </div>`;
    const hecho = !!sel && sellados.has(sel.id);
    let lado;
    if (form) {
        lado = formLugar(form);
    } else if (!sel) {
        lado = `\n      <div class="postal postal-vacia">\n        <div class="postal-nombre">${esc(ciudad)}</div>\n        <div class="postal-hueco">${glifo("pin", "x4")}</div>\n        <div class="postal-frase">No stamps here yet. When we're somewhere special together, tap “+ Our place” and Baozi keeps it ♥</div>\n      </div>`;
    } else if (hecho) {
        lado = `\n      <figure class="postal">\n        <div class="postal-foto">${imagenDePostal(sel, fotoDe(sel.id))}${stickerBaozi()}<button class="boton-foto-postal" type="button" id="btn-foto-postal">${glifo("camara")} ${fotoDe(sel.id) ? "Change photo" : "Add a photo"}</button></div>\n        <img class="postal-sello" src="${arte("pieza/sello_" + sel.sello + ".png")}" alt="" draggable="false" />\n        <figcaption>\n          <div class="postal-nombre" ${sel.deElla ? "data-sin-nombre" : ""}>${esc(sel.nombre)}</div>\n          <div class="postal-fecha">Stamped ${esc(fechaDeMs(fechas[sel.id] || Date.now()))}</div>\n          <div class="postal-frase" ${sel.deElla ? "data-sin-nombre" : ""}>“${esc(sel.recuerdo || sel.frase)}”</div>\n          ${sel.deElla ? `<button class="boton-texto editar-lugar" type="button" id="btn-editar-lugar">Edit</button>` : ""}\n        </figcaption>\n      </figure>`;
    } else if (sellarIgual && sellarIgual.id === sel.id) {
        lado = htmlSellarIgual(sel, sellarIgual.dia);
    } else {
        const accion = ubicacion === "pedir" ? `<button class="boton chico" id="btn-ubicacion">${glifo("pin")} Let Baozi know where we are</button>` : "";
        lado = `\n      <div class="postal postal-vacia">\n        <div class="postal-nombre">${esc(sel.nombre)}</div>\n        <div class="postal-hueco">${glifo("pin", "x4")}</div>\n        <div class="postal-frase">Not stamped yet. Open Baozi when you're there together.</div>\n        ${accion}\n        <button class="boton boton-fantasma chico" type="button" id="btn-sellar-igual">${glifo("corazon")} We were here · stamp it</button>\n      </div>`;
    }
    container.innerHTML = `\n    <div class="pantalla-mapa">\n      <div class="mapa-cabecera">\n        <button class="boton-volver" id="btn-volver-mapa" aria-label="Back">${glifo("atras")}</button>\n        ${ciudades.length > 1 ? `<div class="mapa-ciudades">${ciudades.map(c => `<button class="chip-ciudad ${c.activa ? "activa" : ""}" type="button" data-ciudad="${esc(c.id)}">${esc(c.nombre)} <span>${c.n}/${c.total}</span></button>`).join("")}</div>` : `<div class="titulo-vista">${esc(ciudad)} · ${lugares.filter(l => sellados.has(l.id)).length}/${lugares.length}</div>`}\n        ${armando ? `<span class="mapa-estado">Drawing the real map…</span>` : ""}\n        ${puedeAgregar && !form ? `<button class="boton chico boton-agregar-lugar" type="button" id="btn-agregar-lugar">+ Our place</button>` : ""}\n        <div class="colecciones">${Object.entries(CATEGORIAS).map(([id, nombre]) => {
        const de = lugares.filter(l => (l.categoria || "propio") === id);
        if (!de.length) return "";
        const n = de.filter(l => sellados.has(l.id)).length;
        return `<span class="coleccion ${n === de.length ? "completa" : ""}">${esc(nombre)} ${n}/${de.length}</span>`;
    }).join("")}</div>\n      </div>\n      <div class="mapa-cuerpo">\n        ${papel}\n        <div class="mapa-lado">${lado}</div>\n      </div>\n    </div>`;
}

export function renderSello(container, lugar) {
    container.innerHTML = `\n    <div class="pantalla-sello">\n      <div class="papel-sello">\n        <div class="rotulo-sello">NEW STAMP</div>\n        <div class="nombre-sello">${esc(lugar.nombre)}</div>\n        <div class="huella-sello" id="huella-sello"><img src="${arte("pieza/sello_" + lugar.sello + ".png")}" alt="" draggable="false" /></div>\n        <div class="caja-dialogo frase-sello">\n          <div class="caja-dialogo-nombre">${Personaje.nombre().toUpperCase()}</div>\n          <div class="caja-dialogo-texto" id="frase-sello"></div>\n        </div>\n        ${tieneSticker(lugar.id) ? `<div class="sticker-nuevo oculto" id="sticker-nuevo"><img src="${arte(srcStickerLugar(lugar.id))}" alt="" draggable="false" /><span><b>NEW STICKER!</b>It's in your album, your camera and your diary.</span></div>` : ""}\n        <div class="fila-botones oculto" id="botones-sello">\n          <button class="boton boton-fantasma" id="btn-sello-despues">Later</button>\n          <button class="boton" id="btn-sello-foto">${glifo("camara")} Postcard photo</button>\n        </div>\n      </div>\n    </div>`;
}

export function renderPostal(container, lugar, foto, fechaMs) {
    container.innerHTML = `\n    <div class="pantalla-postal">\n      <figure class="postal grande">\n        <div class="postal-foto">${imagenDePostal(lugar, foto)}${stickerBaozi()}</div>\n        <img class="postal-sello" src="${arte("pieza/sello_" + lugar.sello + ".png")}" alt="" draggable="false" />\n        <figcaption>\n          <div class="postal-nombre">${esc(lugar.nombre)}</div>\n          <div class="postal-fecha">${esc(fechaDeMs(fechaMs))}</div>\n        </figcaption>\n      </figure>\n      <div class="fila-botones">\n        ${foto ? `<button class="boton boton-fantasma boton-galeria" id="btn-postal-guardar" type="button">Save to Photos</button>` : ""}\n        <button class="boton" id="btn-postal-listo">${glifo("pin")} Pin it on the board</button>\n      </div>\n    </div>`;
}

export const PESTANAS_CUADERNO = [ [ "diary", "Days" ], [ "together", "Together" ], [ "npcs", "Friends" ], [ "stats", "Baozi" ], [ "shop", "Shop" ], [ "colecciones", "Collections" ], [ "ajustes", "Settings" ] ];

export function renderCuaderno(container, pestana, contenido, estilo = null) {
    const cl = estilo ? `hojas-${estilo.hojas} anillos-${estilo.anillos}` : "";
    container.innerHTML = `\n    <div class="cuaderno ${cl}" data-pestana="${pestana}">\n      <div class="cuaderno-hoja">\n        <div class="cuaderno-espiral" aria-hidden="true"></div>\n        <div class="cuaderno-contenido">${contenido}</div>\n      </div>\n      <nav class="cuaderno-pestanas">\n        ${PESTANAS_CUADERNO.map(([id, nombre]) => `<button class="pestana ${id === pestana ? "activa" : ""}" data-pestana="${id}">${esc(nombre)}</button>`).join("")}\n      </nav>\n      <button class="boton-volver cuaderno-cerrar" id="btn-volver-consulta" aria-label="Close the notebook">${glifo("cerrar")}</button>\n    </div>`;
}

export function htmlAjustes(sonidoOn, lugaresOn = true, {fotos: fotos = 0, conVideo: conVideo = false, recordatorios = {}, navidad = false} = {}) {
    const campana = `<i class="ico ico-campana" aria-hidden="true"></i>`;
    const llave = (id, ic, nombre, texto, on) => `<button class="aj-fila" id="${id}" type="button" role="switch" aria-checked="${on}">${ic === "campana" ? campana : ic === "arbolito" ? `<i class="ico ico-arbolito" aria-hidden="true"></i>` : icono(ic)}<span class="aj-texto"><b>${nombre}</b><small>${texto}</small></span><span class="aj-llave ${on ? "on" : ""}"><i></i></span></button>`;
    return `\n    <div class="lista-journal aj">\n      <div class="aj-radio" aria-hidden="true">\n        <div class="aj-dial ${sonidoOn ? "on" : ""}"><span></span></div>\n        <div class="aj-bocina"></div>\n        <div class="aj-perillas"><i></i><b>BAOZI FM</b><i></i></div>\n      </div>\n      <div class="aj-lista">\n        ${llave("btn-ajuste-sonido", "sonido", "Sound", "Music and little noises", sonidoOn)}\n        ${llave("btn-ajuste-lugares", "lugares", "Places", "Draws the map of your day. Stays on this phone.", lugaresOn)}\n        ${llave("btn-ajuste-navidad", "arbolito", "Christmas", "Tree, lights, presents, nativity scene and carols, any day of the year.", navidad)}\n        ${recordatorios.soportado && !recordatorios.denegado ? llave("btn-ajuste-recordatorios", "campana", "Gentle reminders", "Up to twice a day, 9–11 am and 7–9 pm, while the app is still running in the background.", recordatorios.activo) : `<div class="aj-fila">${campana}<span class="aj-texto"><b>Gentle reminders</b><small>${recordatorios.denegado ? "Notifications are blocked in your device settings." : "Notifications are unavailable on this device."}</small></span></div>`}\n        <button class="aj-fila" id="btn-ver-tutorial" type="button">${icono("ayuda")}<span class="aj-texto"><b>How to play</b><small>See the first steps again</small></span><span class="aj-flecha">›</span></button>\n        <div class="aj-fila aj-backup">${icono("respaldo")}<span class="aj-texto"><b>Backup</b><small>Baozi lives only on this phone. To move to another one, save a backup file. ${conVideo ? "Includes your photos, clips and our video. Keep it private." : "Includes your photos and clips. Keep it private."}</small></span>\n          <span class="aj-botones"><button class="boton chico" id="btn-exportar-backup">Save backup</button><label class="boton chico">Restore<input type="file" id="input-importar-backup" hidden /></label></span></div>\n        <div class="aj-fila aj-backup aj-export-fotos">${icono("fotos")}<span class="aj-texto"><b>Export photos</b><small><span id="num-exportar-fotos">${fotos}</span> in Baozi's camera · <span id="num-pendientes-fotos">…</span> not yet exported</small><small id="estado-exportar-fotos" aria-live="polite">Export history stays on this device.</small></span><span class="aj-export-controles"><label><span class="solo-lector">Photos</span><select id="modo-exportar-fotos"><option value="pendientes">Not yet exported</option><option value="fecha">From a date</option><option value="todas">All photos</option></select></label><label id="fecha-exportar-fotos-label" hidden><span>From (inclusive)</span><input type="date" id="fecha-exportar-fotos" /></label><button class="boton chico" id="btn-guardar-fotos" type="button">Prepare photos</button></span></div>\n        <div id="mensaje-backup" class="mensaje-backup" aria-live="polite"></div>\n      </div>\n    </div>`;
}

function figuraPrimerPlano(ojo, boca, {clase: clase = "", extra: extra = "", pose: pose = "parado", capas2: capas2 = null, fondo = "", sinRopa = false} = {}) {
    const segunda = capas2 ? `<div class="pp-segunda">${spriteCara(capas2[0], capas2[1], false, "", {
        pose, sinRopa
    })}</div>` : "";
    return `\n    <div class="pp-figura ${clase}">\n      ${fondo}\n      <div class="pp-primera">${spriteCara(ojo, boca, false, "", {
        pose, sinRopa
    })}</div>\n      ${segunda}\n      ${extra}\n    </div>`;
}

function primerPlano({variante: variante = "", figura: figura, titulo: titulo = "", sub: sub = "", fondo: fondo = ""}) {
    return `\n    <div class="primer-plano con-cuarto ${variante}">\n      ${fondo}\n      ${figura}\n      <div class="pp-texto">\n        ${titulo ? `<div class="pp-titulo">${esc(titulo)}</div>` : ""}\n        ${sub ? `<div class="pp-sub">${esc(sub)}</div>` : ""}\n      </div>\n    </div>`;
}

const NOMBRES_COMIDA = {
    "comida/comida_bao.png": "A warm bao!",
    "comida/comida_onigiri.png": "Onigiri time.",
    "comida/comida_dumpling.png": "Dumpliiing.",
    "comida/comida_manzana.png": "Cherries!",
    "comida/comida_naranja.png": "Watermelon!!",
    "comida/comida_grillo1.png": "…a crunchy snack.",
    "comida/comida_grillo2.png": "…a crunchy snack.",
    "comida/comida_grillo3.png": "…a crunchy snack.",
    "comida/bebida_te.png": "Milk tea with pearls.",
    "comida/bebida_agua.png": "Fresh water."
};

export function renderFeedback(container, titulo, opts = {}) {
    const {especial: especial = null, icono: icono = "check", sub: sub = ""} = opts;
    if (especial && ESPECIALES_CON_ARTE.has(especial)) {
        container.innerHTML = primerPlano({
            variante: `pp-${especial}`,
            figura: figuraPrimerPlano(`ojo_especial_${especial}.png`, `boca_especial_${especial}.png`, {
                extra: especial === "enamorado" ? `<span class="pp-corazon c1"></span><span class="pp-corazon c2"></span><span class="pp-corazon c3"></span>` : ""
            }),
            titulo: titulo,
            sub: sub
        });
        return;
    }
    container.innerHTML = primerPlano({
        variante: "pp-simple",
        figura: figuraPrimerPlano("ojo_especial_euforico.png", "boca_especial_euforico.png", {
            extra: `<div class="pp-insignia">${glifo(icono, "x4")}</div>`
        }),
        titulo: titulo,
        sub: sub
    });
}

function utilCuidado(nombre) {
    return `<img class="pp-util pp-util-${nombre}" src="${arte("cuidados/"+nombre+".png")}" alt="" draggable="false" />`;
}

export function renderFeedAccion(container, comidaSrc) {
    const boca = HAY_BOCA_ABIERTA ? ARCHIVO_BOCA_ABIERTA : "boca_especial_hambriento.png";
    container.innerHTML = primerPlano({
        variante: "pp-comer pp-cuidado",
        figura: figuraPrimerPlano("ojo_base_energia_alta.png", boca, {
            pose: "sentado",
            capas2: ["ojo_especial_euforico.png", "boca_base_feliz.png"],
            extra: utilCuidado("bandeja") + `<img class="pp-comida" src="${arte(comidaSrc)}" alt="" draggable="false" /><span class="pp-miga m1"></span><span class="pp-miga m2"></span><span class="pp-miga m3"></span>`
        }),
        titulo: "Yum!",
        sub: NOMBRES_COMIDA[comidaSrc] || ""
    });
}

export function renderBeberAccion(container, bebidaSrc = "comida/bebida_agua.png") {
    container.innerHTML = primerPlano({
        variante: "pp-beber pp-cuidado",
        figura: figuraPrimerPlano("ojo_base_energia_baja.png", "boca_dormida.png", {
            pose: "sentado",
            capas2: ["ojo_especial_euforico.png", "boca_base_feliz.png"],
            extra: utilCuidado("posavasos") + `<img class="pp-comida pp-bebida" src="${arte(bebidaSrc)}" alt="" draggable="false" />` + utilCuidado("destellos")
        }),
        titulo: "A little sip.",
        sub: NOMBRES_COMIDA[bebidaSrc] || ""
    });
}

export function renderCleanAccion(container) {
    container.innerHTML = primerPlano({
        variante: "pp-limpiar pp-cuidado",
        figura: figuraPrimerPlano("ojo_base_energia_baja.png", "boca_base_feliz.png", {
            pose: "sentado",
            sinRopa: true,
            fondo: utilCuidado("tina-fondo"),
            capas2: ["ojo_especial_euforico.png", "boca_especial_euforico.png"],
            extra: utilCuidado("ondas") + utilCuidado("tina-frente") + utilCuidado("espuma") + utilCuidado("enjuague") + utilCuidado("toalla") + utilCuidado("destellos")
        }),
        titulo: "Squeaky clean!"
    });
}

export function renderMedicineAccion(container) {
    container.innerHTML = primerPlano({
        variante: "pp-remedio",
        figura: figuraPrimerPlano("ojo_enferma.png", "boca_enferma.png", {
            capas2: [ "ojo_especial_euforico.png", "boca_especial_euforico.png" ],
            extra: `<span class="pp-pastilla"></span><span class="pp-brillo b1"></span><span class="pp-brillo b2"></span>`
        }),
        titulo: "All better!",
        sub: "Brave little patient."
    });
}

const ESTRELLAS_DORMIR = [ [ 12, 18 ], [ 28, 10 ], [ 78, 14 ], [ 88, 30 ], [ 8, 55 ], [ 92, 60 ], [ 18, 82 ], [ 70, 85 ], [ 45, 8 ], [ 60, 92 ] ];

export function renderSleepAccion(container) {
    const estrellas = ESTRELLAS_DORMIR.map(([x, y]) => `<span class="estrella-fija" style="left:${x}%;top:${y}%"></span>`).join("");
    const zzz = [ [ 0, 0 ], [ 1, .3 ], [ 2, .6 ] ].map(([k, retraso]) => `<span class="pp-zzz" style="--k:${k};animation-delay:${retraso}s">z</span>`).join("");
    container.innerHTML = primerPlano({
        variante: "pp-dormir",
        fondo: `<div class="pp-noche">${estrellas}</div>`,
        figura: figuraPrimerPlano("ojo_dormida.png", "boca_dormida.png", {
            pose: "dormido",
            extra: zzz
        }),
        titulo: "Good night…",
        sub: "Lights off. Sweet dreams."
    });
}

export function renderDespertarAccion(container) {
    container.innerHTML = primerPlano({
        variante: "pp-despertar",
        figura: figuraPrimerPlano("ojo_base_energia_baja.png", "boca_base_neutral.png", {
            capas2: [ "ojo_especial_euforico.png", "boca_especial_euforico.png" ],
            extra: `<span class="pp-sol"></span>`
        }),
        titulo: "Good morning!",
        sub: "*big stretch*"
    });
}

export function renderAviso(container, titulo, subtitulo = "") {
    const dormido = /asleep/i.test(subtitulo);
    const sano = /isn't sick/i.test(subtitulo);
    const [ojo, boca, pose] = dormido ? [ "ojo_dormida.png", "boca_dormida.png", "dormido" ] : sano ? [ "ojo_especial_euforico.png", "boca_especial_euforico.png", "parado" ] : [ "ojo_especial_aburrido.png", "boca_especial_aburrido.png", "parado" ];
    container.innerHTML = primerPlano({
        variante: `pp-aviso ${dormido ? "pp-dormir" : ""}`,
        fondo: dormido ? `<div class="pp-noche"></div>` : "",
        figura: figuraPrimerPlano(ojo, boca, {
            pose: pose,
            extra: dormido ? `<span class="pp-zzz" style="--k:0">z</span><span class="pp-zzz" style="--k:1;animation-delay:.4s">z</span>` : ""
        }),
        titulo: titulo,
        sub: subtitulo
    });
}

const ORDEN_STATS = [ [ "hambre", "Hunger", "tenedor" ], [ "sed", "Thirst", "gota" ], [ "energia", "Energy", "estrella" ], [ "higiene", "Hygiene", "burbuja" ], [ "felicidad", "Happiness", "corazon" ] ];

export function renderStats(container, mascota, opts = {}) {
    const filas = ORDEN_STATS.map(([clave, etiqueta, g]) => `\n      <div class="fila-stat nivel-${mascota.stats[clave] < 35 ? "bajo" : mascota.stats[clave] < 65 ? "medio" : "alto"}">\n        <span class="etiqueta">${glifo(g, "tenue")} ${etiqueta}</span>\n        <span class="pips">${pips(mascota.stats[clave])}</span>\n      </div>`).join("");
    const corazones = pipsLlenos(mascota.stats.vinculo);
    let corazonesHtml = "";
    for (let i = 0; i < PIPS_POR_STAT; i++) corazonesHtml += glifo("corazon", `corazon-vinculo ${i < corazones ? "lleno" : ""}`);
    let aviso = "";
    if (mascota.enferma) aviso = `<div class="aviso-salud alerta">Sick — needs medicine</div>`; else if (mascota.stats.salud < 60) aviso = `<div class="aviso-salud">Not feeling great</div>`;
    const d = opts.deseo;
    const deseoHtml = d ? `<button class="fila-deseo ${d.estado === "cumplido" ? "cumplido" : ""}" data-ver-deseo type="button">\n        <span class="deseo-etiqueta">${glifo("corazon")} Today's wish</span>\n        <span class="deseo-texto">${d.estado === "nuevo" ? "Baozi has a wish… tap to hear it" : esc(d.texto)}</span>\n        <span class="deseo-estado">${d.estado === "cumplido" ? "Came true ✓" : d.real ? "Tap when it's done" : d.meta ? `${Math.min(d.meta, d.progreso)} / ${d.meta}` : ""}</span>\n      </button>` : "";
    container.innerHTML = `\n    ${encabezado("Stats", "btn-volver-consulta")}\n    <div class="lista-journal">\n      ${deseoHtml}\n      ${filas}\n      <div class="fila-stat">\n        <span class="etiqueta rosa">${glifo("corazon")} Bond</span>\n        <span class="pips">${corazonesHtml}</span>\n      </div>\n      ${aviso}\n      ${htmlDiccionario(opts.palabras, opts.totalPalabras, opts.hayVoz)}\n    </div>\n  `;
}

function htmlDiccionario(palabras, total = 0, voz = false) {
    if (!palabras) return "";
    const filas = palabras.length ? palabras.map(p => `<div class="fila-palabra">\n            <span class="pal-es">${esc(p.es)}${p.co ? `<small>CO</small>` : ""}</span>\n            <span class="pal-zh" lang="zh-CN">${esc(p.zh)}</span>\n            <span class="pal-py">${esc(p.py)}</span>\n            <span class="pal-en">${esc(p.en)}</span>\n            ${voz ? `<span class="pal-oir"><button type="button" class="boton-oir" data-oir="${p.i}" data-idioma="es" aria-label="Listen in Spanish">ES</button><button type="button" class="boton-oir" data-oir="${p.i}" data-idioma="zh" aria-label="Listen in Chinese">中</button></span>` : ""}\n          </div>`).join("") : `<div class="vacio-suave">Tap the calendar in the room to learn today's word ♥</div>`;
    return `<div class="subtitulo-lista">Baozi's words · ${palabras.length} of ${total}</div><div class="lista-palabras">${filas}</div>`;
}

export function renderPalabra(container, p, {fecha: fecha = "", voz: voz = false} = {}) {
    container.innerHTML = `\n    <div class="pantalla-palabra con-cuarto">\n      <div class="papel carta-palabra">\n        <div class="hoja-calendario">WORD OF THE DAY · ${esc(fecha)}</div>\n        <div class="fila-palabra-grande">\n          <div class="palabra-baozi">${spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png")}</div>\n          <div class="palabra-textos">\n            <div class="palabra-es">${esc(p.es)}</div>\n            <div class="palabra-zh-fila"><span class="palabra-zh" lang="zh-CN">${esc(p.zh)}</span><span class="palabra-py">${esc(p.py)}</span></div>\n            <div class="palabra-en">${esc(p.en)}${p.co ? ` <small>(Colombian Spanish)</small>` : ""}</div>\n          </div>\n        </div>\n        <div class="palabra-ejemplo">“${esc(p.ejEs)}” — ${esc(p.ejEn)}</div>\n        <div class="fila-botones palabra-botones">\n          ${voz ? `<button class="boton chico boton-fantasma" type="button" id="btn-oir-es">🔈 Español</button><button class="boton chico boton-fantasma" type="button" id="btn-oir-zh">🔈 中文</button>` : ""}\n          <button class="boton chico boton-fantasma" type="button" id="btn-palabra-fechas">${glifo("estrella")} Our dates</button>\n          <button class="boton chico" type="button" id="btn-palabra-listo">Got it ♥</button>\n        </div>\n      </div>\n    </div>`;
}

function htmlPreguntaPolaroid(p, edicion = false) {
    if (!p) return "";
    const tag = edicion ? "div" : "button";
    const resp = p.respuesta ? `<b class="pregunta-polaroid-resp">${esc(p.respuesta)}</b>` : "";
    const nota = p.nota ? `<span class="pregunta-polaroid-nota" data-sin-nombre>“${esc(p.nota)}”</span>` : resp ? "" : `<span class="pregunta-polaroid-nota">We talked about it ♥</span>`;
    return `<${tag} class="pregunta-polaroid" ${edicion ? "" : `type="button" data-ver-pregunta="1"`}>\n      <span class="pregunta-polaroid-q">${esc(p.texto)}</span>\n      <span class="pregunta-polaroid-a">${resp}${nota}</span>\n    </${tag}>`;
}

export function renderPregunta(container, q, {fecha: fecha = "", eleccion: eleccion = null, nota: nota = "", yaRespondida: yaRespondida = false, max: max = 280} = {}) {
    const quien = q.tipo === "quien";
    container.innerHTML = `\n    <div class="pantalla-palabra pantalla-pregunta con-cuarto">\n      <div class="papel carta-palabra carta-pregunta" role="dialog" aria-label="Tonight's question">\n        <div class="hoja-calendario hoja-pregunta-noche">TONIGHT'S QUESTION · ${esc(fecha)}</div>\n        <div class="fila-palabra-grande">\n          <div class="palabra-baozi">${spriteCara("ojo_especial_enamorado.png", "boca_especial_enamorado.png")}</div>\n          <div class="pregunta-texto">${esc(q.texto)}</div>\n        </div>\n        ${quien ? `<div class="fila-respuestas" role="radiogroup" aria-label="Your answer">\n                ${RESPUESTAS_QUIEN.map(r => `<button class="boton chico boton-respuesta ${r.id === eleccion ? "elegido" : ""}" type="button" role="radio" aria-checked="${r.id === eleccion}" data-respuesta="${r.id}">${esc(r.nombre)}</button>`).join("")}\n              </div>` : `<div class="pregunta-pista">Talk about it together ♥ You can write a few words to keep.</div>`}\n        <textarea id="nota-pregunta" maxlength="${max}" rows="2" placeholder="${quien ? "Why? (optional)" : "Your answer (optional)"}" data-sin-nombre>${esc(nota)}</textarea>\n        <div class="fila-botones palabra-botones">\n          <button class="boton chico boton-fantasma" type="button" id="btn-pregunta-luego">${yaRespondida ? "Back" : "Later"}</button>\n          <button class="boton chico" type="button" id="btn-pregunta-guardar">${glifo("check")} ${yaRespondida ? "Update" : "Save"} ♥</button>\n        </div>\n      </div>\n    </div>`;
}

export function renderAlbum(container, {tengo: tengo = new Set, nombre: nombre = id => id} = {}) {
    const n = SECCIONES_ALBUM.reduce((s, sec) => s + sec.lugares.filter(id => tengo.has(id)).length, 0);
    container.innerHTML = `\n    ${encabezado("Sticker album", "btn-volver-consulta")}\n    <div class="lista-journal album">\n      <div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-album-volver" type="button">${glifo("atras")} Diary</button></div>\n      <div class="subtitulo-lista">Sticker album · ${n} of ${TOTAL_ALBUM}</div>\n      <div class="barra-album"><i style="width:${(n / TOTAL_ALBUM * 100).toFixed(1)}%"></i></div>\n      ${SECCIONES_ALBUM.map(sec => `<div class="seccion-album">${sec.nombre}</div>\n          <div class="grilla-album">${sec.lugares.map(id => tengo.has(id) ? `<div class="slot-album tengo"><img src="${arte(srcStickerLugar(id))}" alt="" draggable="false" /><span>${esc(nombre(id))}</span></div>` : `<div class="slot-album"><b>?</b><span>${esc(nombre(id))}</span></div>`).join("")}</div>`).join("")}\n      <div class="vacio-suave">Seal a new place to win its sticker ♥</div>\n    </div>`;
}

// A shelf of little books: this month, still being written, and every month that ended.
export function renderMeses(container, meses, ahora = null) {
    const mil = n => Number(n || 0).toLocaleString("en-US");
    const libro = (m, abierto = false) => `<button class="libro-mes ${abierto ? "abierto" : ""}" type="button" data-abrir-mes="${esc(m.mes)}" data-m="${Number(m.mes.slice(5))}" ${abierto && !m.listo ? "disabled" : ""} aria-label="${esc(abierto ? "Peek at our " + m.nombre + " so far" : "Open our " + m.nombre + " " + m.anio)}">\n          <span class="libro-mes-tapa"><small>OUR</small><b>${esc(m.nombre)}</b><span class="libro-mes-foto">${m.foto ? `<img class="${m.propia ? "propia" : ""}" src="${m.foto}" alt="" draggable="false" />` : `<img class="dos" src="${arte("ui/together/corazon.png")}" alt="" draggable="false" />`}</span><i>${esc(m.anio)}</i></span>\n          <span class="libro-mes-datos">${abierto ? `<strong>${m.listo ? "Peek inside ♥" : "Just beginning…"}</strong>` : ""}<span>${mil(m.pasos)} steps</span><span>${m.paginas} ${m.paginas === 1 ? "page" : "pages"} · ${m.fotos} ${m.fotos === 1 ? "photo" : "photos"}</span>${m.juntos ? `<span>${mil(m.juntos)} shared in Together</span>` : ""}${abierto ? `<em><i style="width:${m.avance}%"></i></em><span>${m.faltan === 0 ? "It’s finished tonight" : m.faltan === 1 ? "Finished tomorrow" : `Finished in ${m.faltan} days`}</span>` : ""}</span>\n        </button>`;
    container.innerHTML = `\n    ${encabezado("Our months", "btn-volver-consulta")}\n    <div class="lista-journal lista-meses">\n      <div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-meses-volver" type="button">${glifo("atras")} Diary</button><button class="boton chico boton-fantasma" id="btn-meses-como" type="button">How</button></div>\n      <div class="subtitulo-lista">Our months</div>\n      <div class="estante-meses">${ahora ? libro(ahora, true) : ""}${meses.map(m => libro(m)).join("")}</div>\n      ${meses.length ? "" : `<div class="vacio-suave">When a month ends, Baozi makes a little book of it for you two ♥</div>`}\n    </div>`;
}

export function renderSobreMes(container, nombre) {
    container.innerHTML = `\n    <div class="pantalla-palabra pantalla-sobre-mes con-cuarto">\n      <div class="papel carta-sobre">\n        <div class="sobre-fila">\n          <div class="palabra-baozi">${spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png")}</div>\n          <div class="sobre-mes" aria-hidden="true"><span>♥</span></div>\n        </div>\n        <div class="titulo-sobre">OUR ${esc(String(nombre).toUpperCase())} IS READY!</div>\n        <div class="texto-sobre">Baozi made you a little book about our month.</div>\n        <div class="fila-botones botones-sobre">\n          <button class="boton boton-fantasma" type="button" id="btn-mes-luego">Later</button>\n          <button class="boton" type="button" id="btn-mes-abrir">Open it ♥</button>\n        </div>\n      </div>\n    </div>`;
}

const TRAIT_DESCRIPCION = {
    explorador: "loves new places",
    sociable: "loves meeting people",
    gourmet: "lives for snacks",
    leal: "just wants cuddles"
};

export function renderTraits(container, mascota) {
    const puntajes = {};
    for (const tr of TRAITS) puntajes[tr] = mascota.traitsHistorico[tr] * PESO_HISTORICO + mascota.traitsReciente[tr] * PESO_RECIENTE;
    const maximo = Math.max(...Object.values(puntajes));
    const dominante = maximo > 0 ? mascota.rasgoDominante() : null;
    const barras = TRAITS.map(rasgo => {
        const esDominante = rasgo === dominante;
        const pct = maximo > 0 ? Math.max(4, Math.round(puntajes[rasgo] / maximo * 100)) : 0;
        return `\n      <div class="barra-trait ${esDominante ? "dominante" : ""}">\n        <div class="etiqueta"><span>${esc(TRAIT_NOMBRES[rasgo])} <small>${TRAIT_DESCRIPCION[rasgo] || ""}</small></span>${esDominante ? glifo("estrella") : ""}</div>\n        <div class="pista"><div class="relleno" style="width:${pct}%"></div></div>\n      </div>`;
    }).join("");
    container.innerHTML = `\n    ${encabezado("Traits", "btn-volver-consulta")}\n    <div class="lista-journal">\n      ${maximo > 0 ? "" : `<div class="vacio-suave">Baozi's personality grows with every place, meal and friend.</div>`}\n      ${barras}\n    </div>\n  `;
}

function relacionAmigo(npcId, npcsReg) {
    const r = npcsReg && npcsReg.relacion ? npcsReg.relacion(npcId) : null;
    if (r === "amor") return ` <span class="relacion-amigo amor">${glifo("corazon")} ${esc(Personaje.nombre())}'s crush</span>`;
    if (r === "amigo") return ` <span class="relacion-amigo amigo">${glifo("estrella")} Best friends</span>`;
    return "";
}

const COLOR_AMIGO = {
    usagi: "#dfe4f4",
    mimi: "#e4f2c6",
    ruchong: "#f8dce2",
    chagee: "#f6d6d0"
};

function estadoMisionHtml(npc, amigos, ctx) {
    const m = amigos.misionActual(npc.id);
    const est = amigos.estado(npc.id);
    const prog = ctx.progreso ? ctx.progreso(npc.id) : "";
    if (est === "activa" && m) return `<span class="am-mision">${glifo("libro")} <span>${esc(m.resumen)}${prog ? ` <small>${esc(prog)}</small>` : ""}</span></span>`;
    if (est === "lista") return `<span class="am-mision lista">${glifo("estrella")} <span>Done! ${esc(npc.nombre)} will bring you a gift</span></span>`;
    if (m && m.favor) return `<span class="am-mision lista">${glifo("corazon")} <span>Story complete ♥ Small favors now and then</span></span>`;
    return `<span class="am-mision tenue">${glifo("nota")} <span>New mission next time ${esc(npc.nombre)} visits</span></span>`;
}

function puntitosMisiones(total, hechas) {
    return `<span class="am-puntos">${Array.from({
        length: total
    }, (_, i) => `<i class="${i < hechas ? "si" : ""}"></i>`).join("")}</span>`;
}

export function renderNpcs(container, npcsReg, amigos = null, ctx = {}) {
    const ver = ctx.verAmigo && NPCS.find(n => n.id === ctx.verAmigo && (npcsReg.vecesEncontrado[n.id] || 0) > 0);
    if (ver && amigos) return renderAmigo(container, ver, npcsReg, amigos, ctx);
    const tarjetas = NPCS.map(npc => {
        const veces = npcsReg.vecesEncontrado[npc.id] || 0;
        if (veces === 0) {
            return `\n        <div class="am-tarjeta sin-conocer">\n          <span class="am-avatar"><img class="silueta" src="${arte("npcs/npc_" + npc.id + ".png")}" alt="" draggable="false" /></span>\n          <span class="am-datos"><span class="am-nombre tenue">Not met yet</span><small class="tenue">Someone might knock on the window…</small></span>\n        </div>`;
        }
        const llenos = amigos ? amigos.corazones(npc.id, npcsReg) : Math.min(veces, VECES_PARA_ENAMORADO);
        let marcas = "";
        for (let i = 0; i < MAX_CORAZONES; i++) marcas += glifo("corazon", `corazon-vinculo ${i < llenos ? "lleno" : ""}`);
        const total = amigos && AMIGOS[npc.id] ? AMIGOS[npc.id].misiones.length : 0;
        const hechas = amigos ? Math.min(total, amigos.misiones[npc.id].n) : 0;
        return `\n      <button class="am-tarjeta" type="button" data-amigo="${npc.id}" style="--color-am:${COLOR_AMIGO[npc.id] || npc.color || "#eee"}">\n        <span class="am-avatar"><img src="${arte("npcs/npc_" + npc.id + ".png")}" alt="" draggable="false" /></span>\n        <span class="am-datos">\n          <span class="am-cabeza"><span class="am-nombre">${esc(npc.nombre)}</span><span class="pips">${marcas}</span></span>\n          ${npc.oficio?`<small class="am-oficio">${esc(npc.oficio)}</small>`:""}${relacionAmigo(npc.id, npcsReg)}\n          ${amigos ? estadoMisionHtml(npc, amigos, ctx) : ""}\n          ${total ? `<span class="am-pie">${puntitosMisiones(total, hechas)}<small>${hechas}/${total}</small></span>` : ""}\n        </span>\n      </button>`;
    }).join("");
    container.innerHTML = `\n    ${encabezado("Friends", "btn-volver-consulta")}\n    <div class="lista-journal am-pagina">\n      <div class="am-grid">${tarjetas}</div>\n    </div>`;
}

function renderAmigo(container, npc, npcsReg, amigos, ctx) {
    const a = AMIGOS[npc.id];
    const van = amigos.misiones[npc.id].n, hechas = Math.min(a.misiones.length, van), favores = van - hechas;
    const est = amigos.estado(npc.id);
    const llenos = amigos.corazones(npc.id, npcsReg);
    let marcas = "";
    for (let i = 0; i < MAX_CORAZONES; i++) marcas += glifo("corazon", `corazon-vinculo ${i < llenos ? "lleno" : ""}`);
    const filas = a.misiones.map((m, i) => {
        const clave = amigos.regalosPorMision[m.id] || (esRegaloTematico(m) ? null : m.regalo);
        const r = REGALOS[clave];
        const premio = i < hechas ? (r ? `<img class="am-premio" src="${arteDeRegalo(clave)}" alt="" title="${esc(r.nombre)}" draggable="false" />` : "") : `<span class="am-premio cerrado">?</span>`;
        if (i < hechas) return `<li class="am-fila hecha">${glifo("check")}<span class="am-texto">${esc(m.resumen)}<small>${esc(r?.nombre || "Gift received")}</small></span>${premio}</li>`;
        if (i === hechas && (est === "activa" || est === "lista")) {
            const prog = ctx.progreso ? ctx.progreso(npc.id) : "";
            return `<li class="am-fila ahora">${glifo(est === "lista" ? "estrella" : "libro")}<span class="am-texto">${esc(m.resumen)}<small>${est === "lista" ? "Done! Gift on the way" : prog ? esc(prog) : "In progress"}</small></span>${premio}</li>`;
        }
        return `<li class="am-fila futura">${glifo("candado")}<span class="am-texto">???<small>${i === hechas ? `Next time ${esc(npc.nombre)} visits` : "Later"}</small></span>${premio}</li>`;
    }).join("");
    const mAhora = amigos.misionActual(npc.id), favor = mAhora && mAhora.favor;
    const filaFavor = favor ? `<div class="subtitulo-lista">Little favors${favores ? ` · ${favores} done` : ""}</div><ol class="am-filas"><li class="am-fila ${est === "ninguna" ? "futura" : "ahora"}">${glifo(est === "lista" ? "estrella" : "corazon")}<span class="am-texto">${est === "ninguna" ? "Something small" : esc(mAhora.resumen)}<small>${est === "lista" ? "Done! Gift on the way" : est === "ninguna" ? `Next time ${esc(npc.nombre)} visits` : ctx.progreso && ctx.progreso(npc.id) || "In progress"}</small></span></li></ol>` : "";
    const [tg, tp] = amigos.tejo[npc.id] || [ 0, 0 ];
    const tejo = tg + tp ? `<span class="am-tejo">Tejo · you ${tg} – ${tp} ${esc(npc.nombre)}</span>` : "";
    const secretos = a.secretos.map(sx => {
        const l = LUGARES.find(x => x.id === sx.lugar) || {};
        return amigos.revelados.has(sx.lugar) ? `<span class="am-secreto">${glifo("pin")} ${esc(l.nombre || "")}</span>` : `<span class="am-secreto cerrado">${glifo("candado")} ${sx.corazones} ${glifo("corazon")}</span>`;
    }).join("");
    const dice = amigos.lineaPara(npc.id, npcsReg, ctx.progreso ? ctx.progreso(npc.id) : "");
    container.innerHTML = `\n    ${encabezado(npc.nombre, "btn-volver-consulta")}\n    <div class="lista-journal am-pagina am-detalle" style="--color-am:${COLOR_AMIGO[npc.id] || npc.color || "#eee"}">\n      <div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-amigos-volver" type="button">${glifo("atras")} Friends</button></div>\n      <div class="am-perfil">\n        <div class="am-lado">\n          <span class="am-avatar grande"><img src="${arte("npcs/npc_" + npc.id + ".png")}" alt="" draggable="false" /></span>\n          <span class="am-nombre">${esc(npc.nombre)}</span>\n          ${npc.oficio?`<small class="am-oficio">${esc(npc.oficio)}</small>`:""}<span class="pips">${marcas}</span>\n          ${relacionAmigo(npc.id, npcsReg)}\n          ${tejo}\n          <span class="am-globo">“${esc(dice)}”</span>\n        </div>\n        <div class="am-lista">\n          ${filaFavor}<div class="subtitulo-lista">Missions · ${hechas}/${a.misiones.length}</div>\n          <ol class="am-filas">${filas}</ol>\n          ${a.secretos.length ? `<div class="subtitulo-lista">Secret places</div><div class="am-secretos">${secretos}</div>`:""}\n        </div>\n      </div>\n    </div>`;
}

export function renderBaozi(container, mascota, opts, amigos, accTienda = [], {quien: quien = Personaje.actual(), dos: dos = false, zona: zona = "todo"} = {}) {
    const tmp = document.createElement("div");
    renderStats(tmp, mascota, {
        ...opts,
        palabras: null
    });
    const stats = tmp.querySelector(".lista-journal");
    const deTienda = id => CATALOGO.find(x => x.tipo === "accesorio" && (x.acc || x.id) === id);
    const nombreDe = id => (REGALOS[`acc:${id}`] || {}).nombre || (deTienda(id) || {}).nombre || "";
    const arteDe = id => (REGALOS[`acc:${id}`] || {}).arte || (deTienda(id) || {}).arte;
    const mias = [ ...accTienda.filter(deTienda), ...amigos.accesorios() ];
    const Z = Personaje.ZONAS.map(([z, n]) => [ z, n, mias.filter(a => Personaje.zonaDe(a) === z).length ]).filter(([, , n]) => n).reverse();
    const sel = Z.some(([z]) => z === zona) ? zona : "todo";
    const tile = id => {
        const puesto = amigos.lleva(id, quien);
        return `<button class="prenda-baozi ${puesto ? "puesto" : ""}" type="button" data-accesorio="${id}" aria-pressed="${puesto}"><span class="prenda-caja">${vistaAcc(arteDe(id), id)}</span><span class="prenda-nombre">${esc(nombreDe(id))}</span></button>`;
    };
    const orden = Z.map(([z]) => z);
    const tiles = mias.filter(a => sel === "todo" || Personaje.zonaDe(a) === sel).sort((a, b) => orden.indexOf(Personaje.zonaDe(a)) - orden.indexOf(Personaje.zonaDe(b))).map(tile);
    if (sel === "todo" || sel === "cabeza") for (const id of [ "orejas", "antenas", "boina", "corona" ]) if (!amigos.accesorios().includes(id)) {
        const de = Object.keys(AMIGOS).find(n => AMIGOS[n].misiones.some(m => m.regalo === `acc:${id}`));
        const nombre = (NPCS.find(n => n.id === de) || {}).nombre || "a friend";
        tiles.push(`<div class="prenda-baozi bloqueada" title="A gift from ${esc(nombre)}"><span class="prenda-caja">${glifo("candado")}</span><span class="prenda-nombre">${esc(nombre)}</span></div>`);
    }
    const otros = [ ...amigos.premios ].filter(k => REGALOS[k] && [ "sticker", "decoracion", "tienda" ].includes(REGALOS[k].tipo));
    const lista = otros.length ? otros.map(k => `<div class="fila-regalo"><img src="${arteDeRegalo(k)}" alt="" draggable="false" /><span>${esc(REGALOS[k].nombre)}</span><small class="tenue">${REGALOS[k].tipo === "sticker" ? "in your camera" : (REGALOS[k].tipo === "tienda" && CATALOGO.some(c => c.id === REGALOS[k].id && c.tipo === "accesorio")) ? "in your Closet" : "in your room"}</small></div>`).join("") : `<div class="vacio-suave">Help your friends with their missions and they'll send you gifts.</div>`;
    const lleva = amigos.puestos(quien).map(nombreDe).filter(Boolean);
    const algo = lleva.length > 0;
    const looks = amigos.looks.map((l, i) => l ? `<span class="look"><button type="button" class="look-ver" data-look="${i}" aria-label="Wear look ${i + 1}">${Personaje.conRopa(l, quien, () => spriteCara("ojo_base_energia_alta.png", "boca_base_feliz.png", false, "", {
        quien: quien
    }))}</button><button type="button" class="look-x" data-borrar-look="${i}" aria-label="Forget look ${i + 1}">✕</button></span>` : `<button type="button" class="look vacio" data-look="${i}" ${algo ? "" : "disabled"}>+<small>Save look</small></button>`).join("");
    container.innerHTML = `\n    ${encabezado(Personaje.nombre(), "btn-volver-consulta")}\n    <div class="lista-journal pestana-baozi">\n      <div class="baozi-arriba">\n        <div class="baozi-figura"><div class="closet-figura espejo">${spriteCara("ojo_base_energia_alta.png", "boca_base_feliz.png", false, "", {
        quien: quien
    })}</div>${dos ? `<div class="vestir-a" role="group" aria-label="Who are we dressing?">${Personaje.IDS.map(q => `<button type="button" data-vestir-a="${q}" class="${q === quien ? "puesto" : ""}" aria-pressed="${q === quien}">${Personaje.nombre(q)}</button>`).join("")}</div>` : ""}<div class="baozi-lleva">${algo ? `Wearing: ${esc(lleva.join(", "))}` : "Nothing on · tap something below"}</div></div>\n        <div class="baozi-resto">\n        <div class="baozi-stats">${stats ? stats.innerHTML : ""}</div>\n      <div class="subtitulo-lista">Clothes · mix and match</div>\n      <div class="ropa-barra"><span class="ropa-zonas" role="group" aria-label="Kind of clothes"><button type="button" data-zona-ropa="todo" class="${sel === "todo" ? "puesto" : ""}">All</button>${Z.map(([z, n, c]) => `<button type="button" data-zona-ropa="${z}" class="${sel === z ? "puesto" : ""}">${n}<small>${c}</small></button>`).join("")}</span>${mias.length > 1 ? `<button type="button" class="boton chico ropa-azar" data-sorpresa>Surprise me!</button>` : ""}${algo ? `<button type="button" class="boton chico boton-fantasma ropa-nada" data-desvestir>Take off</button>` : ""}</div>\n      <div class="ropa-baozi">${tiles.join("")}</div>\n      ${mias.length > 1 ? `<div class="subtitulo-lista">Our looks</div><div class="looks">${looks}</div>` : ""}\n      <div class="subtitulo-lista">Gifts for your room</div>\n      ${lista}\n      </div></div>\n    </div>`;
}

export function renderColecciones(container, cartas) {
    const barra = (n, t, k = 10) => t ? `<span class="col-barra">${Array.from({
        length: k
    }, (_, i) => `<i class="${i < Math.round(n / t * k) ? "si" : ""}"></i>`).join("")}</span>` : "";
    container.innerHTML = `\n    ${encabezado("Collections", "btn-volver-consulta")}\n    <div class="lista-journal col-pagina">\n      <div class="col-intro">Everything you've been collecting together, in one place.</div>\n      <div class="col-grid">${cartas.map(c => `\n        <button class="col-tarjeta" type="button" data-coleccion="${c.id}" style="--fondo-col:${c.fondo};--color-col:${c.color}">\n          <span class="col-arte">${c.arte}</span>\n          <span class="col-datos"><span class="col-nombre">${esc(c.nombre)}</span><span class="col-pie">${barra(c.n, c.total) || `<span class="col-que">${esc(c.que)}</span>`}<span class="col-num">${c.total ? `${c.n} / ${c.total}` : esc(c.cuenta || String(c.n))}</span></span></span>\n          ${c.nuevo ? `<span class="col-nuevo">NEW</span>` : ""}\n        </button>`).join("")}\n      </div>\n    </div>`;
}

export function renderPalabrasLista(container, palabras, total, voz) {
    container.innerHTML = `\n    ${encabezado("Baozi's words", "btn-volver-consulta")}\n    <div class="lista-journal">\n      <div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-col-volver" type="button">${glifo("atras")} Collections</button></div>\n      ${palabras && palabras.length ? htmlDiccionario(palabras, total, voz) : `<div class="subtitulo-lista">Baozi's words · 0 of ${total}</div><div class="vacio-suave">Tap the calendar in the room to learn today's word ♥</div>`}\n    </div>`;
}

const TAM_ARTE_TIENDA = {
    cana_fibra: [ 32, 16 ],
    cana_carbono: [ 32, 16 ],
    cana_oro: [ 32, 16 ],
    cana_jade: [ 32, 16 ],
    anioviejo: [ 22, 32 ],
    depto: [ 92, 52 ],
    te: [ 92, 52 ],
    bote: [ 92, 52 ],
    cabana: [ 92, 52 ],
    finca: [ 92, 52 ],
    guatape: [ 92, 52 ],
    chiva: [ 24, 15 ],
    orquidea: [ 16, 26 ],
    banderin: [ 132, 9 ],
    saco: [ 18, 20 ],
    gato: [ 22, 21 ],
    perro: [ 22, 21 ],
    serpiente: [ 22, 21 ],
    farolitos: [ 58, 17 ],
    pecera: [ 17, 15 ],
    bonsai: [ 15, 14 ],
    poster: [ 18, 24 ],
    luces: [ 70, 9 ],
    peluche: [ 18, 18 ],
    loto: [ 13, 13 ],
    corazones: [ 13, 13 ],
    cartagena: [ 92, 52 ],
    chunjie: [ 92, 52 ],
    capibara: [ 22, 21 ],
    cabra: [ 22, 21 ],
    estufa: [ 30, 31 ],
    bola_nieve: [ 9, 11 ],
    postal: [ 17, 12 ],
    gato_suerte: [ 12, 13 ],
    fu: [ 13, 13 ],
    velitas: [ 13, 13 ],
    nieve: [ 13, 13 ],
    navidad: [ 13, 13 ],
    fuegos: [ 13, 13 ],
    caribe: [ 13, 13 ],
    capibaras: [ 13, 13 ],
    tinta: [ 13, 13 ],
    suerte: [ 13, 13 ],
    cabra_st: [ 13, 13 ]
};

const DESPLAZAR_ACC_VISTA = {
    lentes: -32,
    ruana: -57,
    mochila: -63,
    bufanda: -57,
    gafasfiesta: -29,
    orejeras: -16
};

Object.assign(TAM_ARTE_TIENDA, TAM_SEMANALES);

Object.assign(DESPLAZAR_ACC_VISTA, VISTA_ACC_SEMANALES);

function vistaAcc(rutaArte, id) {
    const top = DESPLAZAR_ACC_VISTA[id];
    return `<span class="acc-vista"><img src="${arte(rutaArte)}" alt="" draggable="false"${top !== undefined ? ` style="top:${top}px"` : ""} /></span>`;
}

export function vistaTienda(c, peluche) {
    if (c.tipo === "accesorio") return vistaAcc(c.arte, c.acc || c.id);
    if (c.tipo === "comida" || c.tipo === "semilla") return `<span class="vista-tienda vista-comida"><img src="${arte(c.arte)}" alt="" draggable="false" /></span>`;
    if (c.tipo === "estilo") return `<span class="vista-tienda"><span class="vista-estilo ${c.parte}" style="background-image:url('${arte(c.arte)}')"></span></span>`;
    if (c.tipo === "mascota") return `<span class="vista-tienda">${vistaMascota(c.id, c.piel || MASCOTAS[c.id].pieles[0].id, 2)}</span>`;
    const src = c.id === "peluche" ? `tienda/deco_peluche_${peluche}.png` : c.arte;
    const [w, h] = c.tam || TAM_ARTE_TIENDA[c.id] || [ 16, 16 ];
    const k = Math.max(1, Math.min(Math.floor(92 / w), Math.floor(52 / h)));
    return `<span class="vista-tienda"><img src="${arte(src)}" alt="" draggable="false" style="width:${w * k}px;height:${h * k}px" /></span>`;
}

function estadoTienda(c, tienda, puestos) {
    if (c.tipo === "comida") return tienda.cantidadComida(c.id) ? `×${tienda.cantidadComida(c.id)} in the fridge` : "";
    if (c.tipo === "semilla") return tienda.cantidadSemillas(c.planta) ? `×${tienda.cantidadSemillas(c.planta)} for the garden` : "";
    if (!tienda.tiene(c.id)) return "";
    if (c.tipo === "accesorio") return puestos.includes(c.acc || c.id) ? "Wearing it ✓" : "In your closet ✓";
    if (c.tipo === "sticker") return "In your camera ✓";
    if (c.tipo === "cuarto") return "Yours ✓";
    if (c.tipo === "estudio") return "Yours ✓ · the door in your room";
    if (c.tipo === "mueble") return "In Our Room's drawer ✓";
    if (c.tipo === "estilo") return "Yours ✓ · in Our Room's ✿ Style";
    if (c.tipo === "mascota") return "Yours ✓";
    if (c.tipo === "cana") return "For fishing ✓";
    return tienda.estaPuesta(c.id) ? "In your room ✓" : "In storage";
}

function tarjetaTienda(c, tienda, {nuevas: nuevas, confirmar: confirmar, recien: recien, puestos: puestos, peluche: peluche, falta: falta, decos = []}) {
    const tiene = c.tipo !== "comida" && c.tipo !== "semilla" && tienda.tiene(c.id);
    const estado = estadoTienda(c, tienda, puestos);
    const reemplaza = c.tipo === "decoracion" ? tienda.reemplazaDeco(c.id,decos.map(d=>d.id)).map(id=>decos.find(d=>d.id===id)?.nombre || id) : [];
    const nota = reemplaza.length && (!tiene || !tienda.estaPuesta(c.id)) ? `<span class="texto-tienda deco-reemplaza">${esc(tiene ? "Replaces: " + reemplaza.join(", ") : "Stored if you buy · shares a spot with " + reemplaza.join(", "))}</span>` : "";
    const moneda = `<img class="moneda-mini" src="${arte("tienda/moneda.png")}" alt="coins" draggable="false" />`;
    let pie;
    if (tiene && c.tipo === "decoracion") {
        const puesta = tienda.estaPuesta(c.id);
        pie = `<span class="estado-tienda ${puesta ? "" : "guardada"}">${esc(estado)}</span>\n      <button class="boton ${puesta ? "boton-fantasma" : ""} chico boton-deco" data-alternar-deco="${esc(c.id)}">${puesta ? "Put away" : "Place"}</button>`;
    } else if (tiene) {
        pie = `<span class="estado-tienda">${esc(estado)}</span>`;
    } else {
        const precio = tienda.precioDe(c), caro = tienda.monedas < precio;
        pie = `<button class="precio-tienda ${caro ? "caro" : ""}" data-comprar="${esc(c.id)}" aria-label="See ${esc(c.nombre)}, ${precio} coins">${moneda}${precio < c.precio ? `<s>${c.precio}</s>` : ""}${precio}</button>\n      ${estado ? `<span class="estado-tienda">${esc(estado)}</span>` : ""}\n      ${falta === c.id ? `<span class="falta-tienda">You need ${c.precio - tienda.monedas} more</span>` : ""}`;
    }
    return `\n    <div class="tarjeta-tienda ${tiene ? "tengo" : ""} ${recien === c.id ? "recien" : ""}" data-producto="${esc(c.id)}">\n      ${!tiene && tienda.precioDe(c) < c.precio ? `<span class="nuevo-tienda rebaja">-30%</span>` : nuevas.has(c.id) ? `<span class="nuevo-tienda">NEW</span>` : ""}\n      <button class="ver-tienda" type="button" data-previa="${esc(c.id)}" aria-label="Preview ${esc(c.nombre)}">${vistaTienda(c, peluche)}<i class="lupa-tienda" aria-hidden="true"></i></button>\n      <span class="nombre-tienda">${esc(c.nombre)}</span>\n      <span class="texto-tienda">${esc(c.texto)}</span>\n      ${recien === c.id ? `<span class="recien-tienda">${c.tipo === "comida" ? "In the fridge! ♥" : c.tipo === "semilla" ? "Plant it on the balcony! ♥" : "It's yours! ♥"}</span>` : ""}\n      ${pie}${nota}\n    </div>`;
}

const NOMBRE_DEPTO = "Apartment";

function tarjetaPropia({attr: attr, id: id, nombre: nombre, vista: vista, puesta: puesta, si: si, no: no, lupa: lupa, extra: extra = "", clase: clase = ""}) {
    return `<div class="tarjeta-tienda carta-mia ${puesta ? "puesta" : ""} ${clase}">\n      <button class="cm-toca" type="button" ${attr}="${esc(id)}" aria-pressed="${!!puesta}" aria-label="${esc(nombre)}: ${esc(puesta ? si : no)}"></button>\n      ${vista}\n      <span class="nombre-tienda">${esc(nombre)}</span>\n      <span class="cm-estado"><i aria-hidden="true"></i>${esc(puesta ? si : no)}</span>\n      ${extra}${lupa ? `<button class="cm-lupa" type="button" data-previa="${esc(id)}" aria-label="Preview ${esc(nombre)}"><i class="lupa-tienda" aria-hidden="true"></i></button>` : ""}\n    </div>`;
}

const grillaMia = l => `<div class="grilla-tienda grilla-mia">${l.join("")}</div>`;

function misCuartos(tienda, filtro = () => true) {
    const l = [ {
        id: "depto",
        nombre: NOMBRE_DEPTO,
        tipo: "cuarto",
        arte: "tienda/cuarto_depto.png"
    }, ...tienda.cuartos().map(id => CATALOGO.find(c => c.id === id)) ];
    return grillaMia(l.filter(filtro).map(c => tarjetaPropia({
        attr: "data-poner-cuarto",
        id: c.id,
        nombre: c.nombre,
        vista: vistaTienda(c),
        puesta: tienda.cuarto === c.id,
        si: "You live here",
        no: "Move here",
        lupa: c.id !== "depto",
        clase: "es-cuarto"
    })));
}

function misDecos(decos, peluche) {
    return grillaMia(decos.map(d => {
        const c = CATALOGO.find(x => x.id === d.id && x.tipo === "decoracion");
        return tarjetaPropia({
            attr: "data-alternar-deco",
            id: d.id,
            nombre: d.nombre,
            vista: c ? vistaTienda(c, peluche) : `<span class="vista-tienda"><img class="cm-regalo" src="${arte(d.arte)}" alt="" draggable="false" /></span>`,
            puesta: d.puesta,
            si: "In your room",
            no: "Stored",
            extra: !d.puesta && d.reemplaza?.length ? `<span class="texto-tienda deco-reemplaza">${esc("Replaces: "+d.reemplaza.join(", "))}</span>` : "",
            lupa: !!c
        });
    }));
}

function misMascotas(tienda, filtro = () => true) {
    return grillaMia(tienda.mascotas().filter(id => filtro(CATALOGO.find(x => x.id === id))).map(id => {
        const c = CATALOGO.find(x => x.id === id), m = tienda.mascotitas, n = m.nivel(id), aqui = tienda.mascota === id;
        return tarjetaPropia({
            attr: "data-poner-mascota",
            id: aqui ? "" : id,
            nombre: m.nombre(id),
            vista: vistaTienda({
                ...c,
                piel: m.piel(id)
            }),
            puesta: aqui,
            si: "In your room",
            no: "Tap to invite",
            clase: "es-mascota",
            extra: `<span class="cm-corazones" aria-label="Friendship ${n} of 5">${[ 1, 2, 3, 4, 5 ].map(k => `<i class="${k <= n ? "si" : ""}"></i>`).join("")}</span><button class="boton chico cm-jugar" type="button" data-jardin-mascota="${esc(id)}">Care & play</button>`
        });
    }));
}

export const CATEGORIAS_TIENDA = [ {
    id: "nuevo",
    nombre: "New"
}, {
    id: "comida",
    nombre: "Food",
    tipos: [ "comida" ]
}, {
    id: "ropa",
    nombre: "Clothes",
    tipos: [ "accesorio" ]
}, {
    id: "casa",
    nombre: "Home",
    tipos: [ "cuarto", "decoracion" ]
}, {
    id: "nuestro",
    nombre: "Our Room",
    tipos: [ "estudio", "mueble", "estilo" ]
}, {
    id: "mascotas",
    nombre: "Pets",
    tipos: [ "mascota" ]
}, {
    id: "stickers",
    nombre: "Stickers",
    tipos: [ "sticker" ]
}, {
    id: "jardin",
    nombre: "Garden",
    tipos: [ "semilla", "cana" ]
} ];

const SECCIONES_NUESTRO = [ "Furniture", "Seating", "Lights", "Plants", "Wall", "Windows", "Rugs", "Decor", "Styles" ];

const TEMAS_TIENDA = [ [ "todos", "All styles" ], [ "china", "West Lake" ], [ "colombia", "Colombia" ], [ "cozy", "Cozy" ] ];

const ORDEN_TEMA_TIENDA = {
    china: 0,
    colombia: 1,
    cozy: 2,
    ventana: 3,
    estilo: 4
};

function cuerpoNuestro(lista, tienda, o, grilla, tieneYa) {
    const estudio = lista.find(c => c.tipo === "estudio");
    const tieneCuarto = tienda.tiene("nuestro_cuarto");
    const sub = SECCIONES_NUESTRO.includes(o.sub) ? o.sub : "All";
    const tema = TEMAS_TIENDA.some(([id]) => id === o.temaTienda) ? o.temaTienda : "todos";
    const cosas = lista.filter(c => c.tipo !== "estudio");
    const deTema = c => tema === "todos" || c.tema === tema || ![ "china", "colombia", "cozy" ].includes(c.tema);
    const pasa = c => (sub === "All" || c.seccion === sub) && deTema(c);
    const enSeccion = n => cosas.filter(c => c.seccion === n && deTema(c));
    const ordenar = l => l.slice().sort((a, b) => (ORDEN_TEMA_TIENDA[a.tema] ?? 9) - (ORDEN_TEMA_TIENDA[b.tema] ?? 9) || a.precio - b.precio);
    const nuevos = n => (n === "All" ? cosas.filter(deTema) : enSeccion(n)).filter(c => !tieneYa(c)).length;
    const filtros = `<div class="tb-filtros"><span class="tb-temas" role="group" aria-label="Style">${TEMAS_TIENDA.map(([id, n]) => `<button class="tb-tema tema-${id} ${id === tema ? "puesto" : ""}" aria-pressed="${id === tema}" data-tema-tienda="${id}">${id === "todos" ? "" : `<i></i>`}${id === "todos" ? "All" : n}</button>`).join("")}</span><span class="tb-secciones" role="group" aria-label="Sections">${[ "All", ...SECCIONES_NUESTRO ].filter(n => n === "All" || enSeccion(n).length).map(n => `<button class="tb-sec ${n === sub ? "puesto" : ""}" aria-pressed="${n === sub}" data-sub-tienda="${n}">${n === "All" ? "Everything" : n}<small>${nuevos(n)}</small></button>`).join("")}</span></div>`;
    const cabeza = `<div class="tienda-nota-nuestro">${tieneCuarto ? "These go into <b>Our Room</b>. Open it and tap <b>Decorate</b> to place them." : "First get <b>Our Room</b>, an empty room just for you two. Everything else here is for decorating it ♥"}</div>`;
    const arribaEstudio = estudio && !tieneYa(estudio) ? grilla([ estudio ]) : "";
    const visibles = cosas.filter(pasa);
    let bloques = "";
    if (sub === "All") {
        for (const n of SECCIONES_NUESTRO) {
            const l = ordenar(visibles.filter(c => c.seccion === n && !tieneYa(c)));
            if (l.length) bloques += `<div class="subtitulo-lista seccion-nuestro">${n}</div>${grilla(l)}`;
        }
    } else {
        const l = ordenar(visibles.filter(c => !tieneYa(c)));
        if (l.length) bloques = grilla(l);
    }
    if (!bloques) bloques = `<div class="vacio-suave">${visibles.length ? "You have everything here ♥" : "Nothing here yet ♥"}</div>`;
    const mias = ordenar(visibles.filter(tieneYa));
    o.filtros = filtros;
    return `${cabeza}${arribaEstudio}${bloques}${mias.length ? `<div class="subtitulo-lista">Yours</div>${grilla(mias)}` : ""}${estudio && tieneYa(estudio) ? `<div class="subtitulo-lista">The room</div>${grilla([ estudio ])}` : ""}`;
}

const COLECCIONES_TIENDA = [
    ...COLECCIONES_2027,
    [ "Flower market", ["carrito_flores","regadera_ramo","flores_secas","capa_hojas","collar_margaritas","gorro_tulipan"] ],
    [ "Cloudtop Observatory", ["observatorio","telescopio","planetario","movil_lunas","capa_estrellas","collar_saturno","gorro_astronomo"] ],
    [ "Firefly Express", [ "expreso", "maletas", "locomotora", "pendulo", "cartera_expreso", "bufanda_expreso", "gorra_expreso" ] ],
    [ "Pottery studio", [ "ceramica", "kintsugi", "tanuki", "furin", "delantal", "panuelo_indigo", "pin_ume" ] ],
    [ "New Year", [ "uvas", "gafasfiesta", "gorrofiesta", "fuegos", "anioviejo" ] ],
    [ "Christmas", [ "manzana_paz", "gorronoel", "astas", "navidad" ] ],
    [ "Winter", [ "castanas", "orejeras", "bola_nieve", "nieve", "cabana", "natilla", "bufanda", "velitas", "estufa" ] ]
];

const COLECCION_POR_TEMA = {
    china: "West Lake",
    colombia: "Colombia",
    cozy: "Cozy"
};

const COLECCION_POR_FECHA = {
    "2026-12-21": "Dongzhi",
    "2026-12-22": "Christmas",
    "2027-01-23": "Spring Festival"
};

const ORDENES_TIENDA = [ [ "", "Sort by" ], [ "nuevo", "Newest" ], [ "precio", "Price" ], [ "nombre", "Name" ] ];

const ESTADOS_TIENDA = [ [ "", "All items" ], [ "comprar", "To buy" ], [ "mio", "Mine" ] ];

const coleccionDe = c => (COLECCIONES_TIENDA.find(([, ids]) => ids.includes(c.id)) || [])[0] || COLECCION_POR_TEMA[c.tema] || COLECCION_POR_FECHA[c.fecha] || "";

const sinTildes = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// The words search the whole shop. The filters alone stay in the open section ("New" counts as the whole shop).
function buscarEnTienda(cat, todas, tienda, o, ahora, grilla) {
    const palabras = sinTildes(o.busqueda).split(/\s+/).filter(Boolean);
    const coleccion = o.coleccion || "", orden = o.orden || "", estado = o.estado || "";
    const tengo = c => c.tipo === "comida" ? tienda.cantidadComida(c.id) > 0 : c.tipo === "semilla" ? tienda.cantidadSemillas(c.planta) > 0 : tienda.tiene(c.id);
    const enTodo = palabras.length > 0 || cat.id === "nuevo";
    const secciones = CATEGORIAS_TIENDA.filter(s => s.tipos && (enTodo || s === cat));
    const universo = CATALOGO.filter(c => (todas.includes(c) || tengo(c)) && secciones.some(s => s.tipos.includes(c.tipo)));
    const colecciones = [ ...new Set([ ...universo.map(coleccionDe), coleccion ]) ].filter(Boolean).sort();
    const opciones = (l, sel) => l.map(([id, n]) => `<option value="${esc(id)}" ${id === sel ? "selected" : ""}>${esc(n)}</option>`).join("");
    const lista = (id, nombre, l, sel) => `<select class="${sel ? "puesto" : ""}" data-filtro-tienda="${id}" aria-label="${nombre}">${opciones(l, sel)}</select>`;
    const fila = `<form class="tb-buscar" role="search"><input name="q" type="search" enterkeyhint="search" autocomplete="off" maxlength="60" value="${esc(o.busqueda || "")}" placeholder="Search the shop" aria-label="Search the shop" />${lista("coleccion", "Collection", [ [ "", "Collection" ], ...colecciones.map(n => [ n, n ]) ], coleccion)}${lista("estado", "Show", ESTADOS_TIENDA, estado)}${lista("orden", "Sort by", ORDENES_TIENDA, orden)}</form>`;
    if (!palabras.length && !coleccion && !orden && !estado) return {
        fila: fila,
        cuerpo: null
    };
    const dice = texto => palabras.every(p => sinTildes(texto).includes(p));
    const pasa = c => dice(`${c.nombre} ${c.texto || ""} ${coleccionDe(c)}`) && (!coleccion || coleccionDe(c) === coleccion) && (!estado || (estado === "mio") === tengo(c));
    const comparar = {
        precio: (a, b) => tienda.precioDe(a, ahora) - tienda.precioDe(b, ahora),
        nombre: (a, b) => a.nombre.localeCompare(b.nombre),
        nuevo: (a, b) => (tienda.llegada(b, ahora) || 0) - (tienda.llegada(a, ahora) || 0)
    }[orden];
    const ordenar = l => comparar ? l.slice().sort(comparar) : l;
    const encontrados = ordenar(universo.filter(pasa));
    // Rooms, decorations and pets you own keep their own cards, so they can still be placed from here.
    const propia = c => [ "cuarto", "decoracion", "mascota" ].includes(c.tipo) && tienda.tiene(c.id) && c.id !== o.recien;
    const bloques = secciones.map(s => {
        const l = encontrados.filter(c => s.tipos.includes(c.tipo));
        const sueltas = l.filter(c => !propia(c));
        let mias = "", n = l.length;
        if (s.id === "casa") {
            const depto = estado !== "comprar" && !coleccion && dice(NOMBRE_DEPTO);
            const deco = d => {
                const c = CATALOGO.find(x => x.id === d.id && x.tipo === "decoracion");
                return c ? l.includes(c) && propia(c) : estado !== "comprar" && !coleccion && dice(d.nombre);
            };
            const decos = (o.decos || []).filter(deco);
            const sitio = d => encontrados.findIndex(c => c.id === d.id);
            if (comparar) decos.sort((a, b) => sitio(a) - sitio(b));
            const cuartos = l.filter(c => c.tipo === "cuarto" && propia(c));
            if (depto || cuartos.length) mias += misCuartos(tienda, c => c.id === "depto" ? depto : cuartos.includes(c));
            if (decos.length) mias += misDecos(decos, o.peluche);
            n = sueltas.length + cuartos.length + decos.length + (depto ? 1 : 0);
        } else if (s.id === "mascotas" && l.some(propia)) mias = misMascotas(tienda, c => l.includes(c) && propia(c));
        return n ? `<div class="subtitulo-lista">${esc(s.nombre)} <span class="cm-cuenta">${n}</span></div>${sueltas.length ? grilla(sueltas) : ""}${mias}` : "";
    }).join("");
    return {
        fila: fila,
        cuerpo: bloques || `<div class="vacio-suave">Nothing matches. Try another word or filter ♥</div>`,
        enTodo: enTodo
    };
}

// Fish are not for sale: the shop only says who arrived this week and where to look.
function pecesDeLaSemana(ahora) {
    const nuevos = PECES_2027.filter(p => {
        const dias = (ahora - new Date(`${p.fecha}T00:00:00`).getTime()) / 864e5;
        return dias >= 0 && dias < 7;
    });
    if (!nuevos.length) return "";
    const tarjetas = nuevos.map(p => `<div class="tarjeta-tienda pez-tienda">\n      <span class="vista-tienda"><img src="${arte(`pesca/pez_${p.id}.png`)}" alt="" draggable="false" /></span>\n      <span class="nombre-tienda">${esc(p.nombre)}</span>\n      <span class="texto-tienda">${LUGARES_PESCA[p.lugar].nombre}</span>\n    </div>`).join("");
    return `<div class="subtitulo-lista">New fish this week</div><div class="grilla-tienda">${tarjetas}</div>`;
}

export function renderTienda(container, tienda, opts = {}) {
    const o = {
        nuevas: new Set,
        confirmar: null,
        recien: null,
        falta: null,
        puestos: [],
        peluche: "baozi",
        ...opts
    };
    const ahora = opts.ahora || Date.now();
    const todas = tienda.disponibles(ahora);
    const semana = tienda.deEstaSemana(ahora).filter(c => todas.includes(c));
    const faltan = tienda.quedanPorLlegar(ahora);
    const items = cat => cat.id === "nuevo" ? semana : todas.filter(c => cat.tipos.includes(c.tipo));
    const destacados = tienda.recomendados(ahora);
    const cats = CATEGORIAS_TIENDA.filter(cat => items(cat).length || cat.id === "nuevo" && (tienda.ofertas(ahora).length || destacados.length) || cat.id === "casa" && tienda.cuartos().length || cat.id === "mascotas" && tienda.mascotas().length);
    let cat = cats.find(c => c.id === o.cat) || cats.find(c => c.id === (semana.length ? "nuevo" : "comida")) || cats[0];
    const tieneYa = c => c.tipo !== "comida" && c.tipo !== "semilla" && tienda.tiene(c.id) && c.id !== o.recien;
    const lista = items(cat);
    const porComprar = cat.id === "nuevo" ? lista : lista.filter(c => !tieneYa(c));
    const mias = cat.id === "nuevo" ? [] : lista.filter(tieneYa);
    const grilla = l => `<div class="grilla-tienda">${l.map(c => tarjetaTienda(c, tienda, o)).join("")}</div>`;
    const busca = o.buscando ? buscarEnTienda(cat, todas, tienda, o, ahora, grilla) : null;
    const marcada = c => c === cat && !(busca && busca.cuerpo && busca.enTodo);
    const pestanas = `<div class="tabs-tienda" role="tablist" aria-label="Shop sections">${cats.map(c => {
        const hayNuevo = c !== cat && c.id !== "nuevo" && items(c).some(x => o.nuevas.has(x.id));
        return `<button class="tab-tienda ${marcada(c) ? "activa" : ""}" role="tab" aria-selected="${marcada(c)}" data-cat-tienda="${c.id}">${icono(c.id)}<span>${esc(c.nombre)}</span>${hayNuevo ? `<span class="punto-tienda" aria-label="new"></span>` : ""}</button>`;
    }).join("")}</div>`;
    const arriba = "";
    const titulo = cat.id === "nuevo" ? "New this week" : arriba ? "To buy" : "";
    let cuerpo = `${arriba}\n      ${porComprar.length ? `${titulo ? `<div class="subtitulo-lista">${titulo}</div>` : ""}${grilla(porComprar)}` : `<div class="vacio-suave">${lista.length ? "You have everything here ♥" : "Nothing here yet ♥"}</div>`}\n      ${mias.length ? `<div class="subtitulo-lista">Yours</div>${grilla(mias)}` : ""}`;
    const ofertas = tienda.ofertas(ahora);
    if (cat.id === "nuevo" && ofertas.length) cuerpo = `<div class="subtitulo-lista">Today only · 30% off</div>${grilla(ofertas)}${semana.length ? `<div class="subtitulo-lista">New this week</div>${grilla(semana)}` : ""}`;
    if (cat.id === "nuevo" && destacados.length) {
        if (!semana.length && !ofertas.length) cuerpo = "";
        cuerpo += `<div class="subtitulo-lista">This week’s picks</div>${grilla(destacados)}`;
    }
    if (cat.id === "nuevo") cuerpo += pecesDeLaSemana(ahora);
    let filtrosCasa = "";
    if (cat.id === "casa") {
        const decos = o.decos || [], hay = decos.length + tienda.cuartos().length;
        const ver = o.recien && !tieneYa(CATALOGO.find(c => c.id === o.recien) || {}) ? "comprar" : o.subCasa || (hay ? "mio" : "comprar");
        const cuartos = porComprar.filter(c => c.tipo === "cuarto"), cosas = porComprar.filter(c => c.tipo === "decoracion");
        filtrosCasa = `<div class="tb-filtros tb-casa"><span class="tb-secciones" role="group" aria-label="Home">${[ [ "mio", "My things", hay ], [ "comprar", "To buy", porComprar.length ] ].map(([id, n, k]) => `<button class="tb-sec ${id === ver ? "puesto" : ""}" aria-pressed="${id === ver}" data-sub-casa="${id}">${n}<small>${k}</small></button>`).join("")}</span></div>`;
        if (ver === "mio") cuerpo = `<div class="subtitulo-lista">Your room</div>${misCuartos(tienda)}${decos.length ? `<div class="subtitulo-lista">Decorations <span class="cm-cuenta">${decos.filter(d => d.puesta).length} of ${decos.length} out</span></div><div class="cm-ayuda">Tap a card to place or store it in this room. Shared spots are marked.</div>${misDecos(decos, o.peluche)}` : `<div class="vacio-suave">Your decorations will show up here ♥</div>`}`; else cuerpo = `${cuartos.length ? `<div class="subtitulo-lista">Rooms</div>${grilla(cuartos)}` : ""}${cosas.length ? `<div class="subtitulo-lista">Decorations</div>${grilla(cosas)}` : ""}${porComprar.length ? "" : `<div class="vacio-suave">You have everything here ♥</div>`}`;
    }
    if (cat.id === "mascotas") {
        const mis = tienda.mascotas(), faltanM = lista.filter(c => !tienda.tiene(c.id));
        cuerpo = `${mis.length ? `<div class="subtitulo-lista">Your pets</div><div class="cm-ayuda">Tap a card to choose who lives in your room.</div>${misMascotas(tienda)}` : ""}${faltanM.length ? `<div class="subtitulo-lista">${mis.length ? "More friends" : "Pick a friend"}</div>${grilla(faltanM)}` : ""}`;
    }
    const cMeta = tienda.meta && CATALOGO.find(c => c.id === tienda.meta), pMeta = cMeta && tienda.precioDe(cMeta);
    if (cMeta) cuerpo = `<button type="button" class="tienda-meta" data-previa="${esc(cMeta.id)}"><span class="tm-arte">${vistaTienda(cMeta, o.peluche)}</span><span class="tm-datos"><b>Saving for: ${esc(cMeta.nombre)}</b><span class="tm-barra"><i style="width:${Math.min(100, Math.round(tienda.monedas / pMeta * 100))}%"></i></span><small>${tienda.monedas >= pMeta ? "You have enough! ♥" : `${tienda.monedas} / ${pMeta} · ${pMeta - tienda.monedas} to go`}</small></span></button>${cuerpo}`;
    if (cat.id === "nuestro") cuerpo = cuerpoNuestro(lista, tienda, o, grilla, tieneYa);
    if (busca && busca.cuerpo) cuerpo = busca.cuerpo;
    const lupa = `<button type="button" class="tb-lupa ${busca ? "puesta" : ""}" data-buscar-tienda aria-expanded="${!!busca}" aria-label="${busca ? "Close search and filters" : "Search and filter"}">${busca ? glifo("cerrar") : `<i class="lupa-tienda" aria-hidden="true"></i>`}</button>`;
    container.innerHTML = `\n    ${encabezado("Shop", "btn-volver-consulta")}\n    <div class="lista-journal tienda">\n      <div class="tienda-barra">\n        <div class="tb-linea"><div class="billetera" aria-label="${tienda.monedas} coins"><img src="${arte("tienda/moneda.png")}" alt="" draggable="false" /><b id="monedas-tienda">${tienda.monedas}</b></div>${pestanas}${lupa}</div>\n        ${busca ? busca.fila : cat.id === "nuestro" ? o.filtros || "" : filtrosCasa}\n      </div>\n      ${cuerpo}\n      <div class="tienda-ayuda">${faltan ? "New things arrive every week ♥ " : ""}Earn coins by caring for Baozi, writing your diary, telling Baozi your steps, playing and taking photos.</div>\n    </div>`;
}

export function renderProgress(container, mascota, lugaresReg) {
    const filas = LUGARES.map(lugar => {
        const desbloqueado = lugaresReg.desbloqueados.has(lugar.id);
        const propia = desbloqueado ? fotoDeLugar(lugar.id) : null;
        const miniatura = desbloqueado ? `<img class="miniatura-lugar ${propia ? "propia" : ""}" src="${propia || arteDeLugar(lugar.id)}" alt="" draggable="false" />` : `<span class="miniatura-lugar bloqueada">${glifo("candado")}</span>`;
        return `\n      <div class="fila-lugar ${desbloqueado ? "" : "tenue"}">\n        ${miniatura}\n        <span class="nombre-fila-lugar">${desbloqueado ? esc(lugar.nombre) : "???"}</span>\n        ${desbloqueado ? glifo("check", "verde") : ""}\n      </div>`;
    }).join("");
    container.innerHTML = `\n    ${encabezado("Places", "btn-volver-consulta")}\n    <div class="lista-journal">\n      <div class="fila-stat"><span class="etiqueta">${glifo("pie", "tenue")} Steps</span><span class="numero">${mascota.pasosTotales.toLocaleString("en-US")}</span></div>\n      <div class="subtitulo-lista">Places</div>\n      ${filas}\n    </div>\n  `;
}

function escenaEncuentro(contenidoNpc, franja, opts = {}) {
    const {clase: clase = ""} = opts;
    return `\n    <div class="pantalla-encuentro ${clase}">\n      <i class="clima-aqui"></i>\n      <div class="escenario-npc">${contenidoNpc}</div>\n      <div class="franja-lugar">${franja}</div>\n    </div>\n  `;
}

function spriteNpc(npc, saludando = false) {
    const archivo = saludando ? `npc_${npc.id}_saludo.png` : `npc_${npc.id}.png`;
    return `<img class="npc-grande" src="${arte("npcs/" + archivo)}" alt="" draggable="false" />`;
}

export function renderEncuentroAnuncio(container, npc = null) {
    container.innerHTML = escenaEncuentro(npc ? `<img class="npc-grande npc-sombra" src="${arte("npcs/npc_" + npc.id + ".png")}" alt="" draggable="false" />` : `<div class="silueta-npc" aria-hidden="true">?</div>`, `<div class="etiqueta-lugar">Knock knock…</div>\n     <button id="btn-continuar-encuentro" class="boton">Open the window</button>`);
}

export function renderEncuentroEleccion(container, npc) {
    container.innerHTML = escenaEncuentro(spriteNpc(npc), `<div class="etiqueta-lugar">At the window</div>\n     <div class="titulo-lugar">${esc(npc.nombre)}</div>\n     <div class="fila-botones">\n       <button class="boton boton-fantasma" data-eleccion="seguir">Not now</button>\n       <button class="boton" data-eleccion="saludar">${glifo("corazon")} Say hi</button>\n     </div>`);
}

export function renderEncuentroDialogo(container, npc, linea) {
    container.innerHTML = escenaEncuentro(spriteNpc(npc, true), `<div class="titulo-lugar">${esc(npc.nombre)}</div>\n     <div class="texto-lugar globo-dialogo">“${esc(linea)}”</div>\n     <button id="btn-continuar-encuentro" class="boton">Continue</button>`, {
        clase: "hablando"
    });
}

export function arteDeRegalo(clave) {
    const r = REGALOS[clave];
    if (!r) return "";
    if (clave === "deco:cuadro") return arte(`amigos/deco_cuadro_${Personaje.actual()}.png`);
    return arte(r.arte);
}

function htmlRegalo(clave) {
    const r = REGALOS[clave];
    if (!r) return "";
    if (r.tipo === "accesorio") {
        return `<div class="regalo-muestra con-personaje">${spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png")}<img class="regalo-acc-encima" src="${arte(r.arte)}" alt="" draggable="false" /></div>`;
    }
    return `<div class="regalo-muestra"><img class="regalo-arte ${r.tipo}" src="${arteDeRegalo(clave)}" alt="" draggable="false" /></div>`;
}

export function renderEncuentroRegalo(container, npc, texto, clave) {
    const r = REGALOS[clave] || {};
    const tipo = {
        sticker: "A new sticker for your camera",
        accesorio: "Something to wear (see the Closet)",
        decoracion: "For your room",
        tienda: CATALOGO.find(c => c.id === r.id)?.tipo === "accesorio" ? "Something to wear (see the Closet)" : "For your room",
        monedas: "For the shop",
        comida: "For Baozi's snacks",
        semilla: "For the balcony garden",
        lote: r.detalle
    }[r.tipo] || "";
    container.innerHTML = escenaEncuentro(`${spriteNpc(npc, true)}${htmlRegalo(clave)}`, `<div class="titulo-lugar">${esc(npc.nombre)}</div>\n     <div class="texto-lugar globo-dialogo">“${esc(texto)}”</div>\n     <div class="etiqueta-lugar regalo-nombre">${glifo("estrella")} ${esc(r.nombre || "")} · ${esc(tipo)}</div>\n     <button id="btn-continuar-encuentro" class="boton">${glifo("corazon")} Thank you!</button>`, {
        clase: "hablando con-regalo"
    });
}

export function renderEncuentroSecreto(container, npc, texto, lugar) {
    container.innerHTML = escenaEncuentro(spriteNpc(npc, true), `<div class="titulo-lugar">${esc(npc.nombre)}</div>\n     <div class="texto-lugar globo-dialogo">“${esc(texto)}”</div>\n     <div class="etiqueta-lugar regalo-nombre">${glifo("pin")} New on your map: ${esc(lugar ? lugar.nombre : "")}</div>\n     <button id="btn-continuar-encuentro" class="boton">Continue</button>`, {
        clase: "hablando"
    });
}

export function renderEncuentroMision(container, npc, mision) {
    container.innerHTML = escenaEncuentro(spriteNpc(npc, true), `<div class="titulo-lugar">${esc(npc.nombre)}</div>\n     <div class="texto-lugar globo-dialogo">“${esc(mision.pide)}”</div>\n     <div class="etiqueta-lugar regalo-nombre">${glifo("libro")} ${esc(mision.resumen)}</div>\n     <div class="fila-botones">\n       <button class="boton boton-fantasma" data-mision="despues">Later</button>\n       <button class="boton" data-mision="si">${glifo("check")} Okay!</button>\n     </div>`, {
        clase: "hablando"
    });
}

export function renderEncuentroDespedida(container, npc = null) {
    container.innerHTML = escenaEncuentro(npc ? spriteNpc(npc) : `<div class="silueta-npc" aria-hidden="true">·</div>`, `<div class="titulo-lugar">See you around!</div>`, {
        clase: "yendose"
    });
}

function fotoArteDelDia(entrada) {
    const foto = fotoDelDia(entrada);
    if (foto.tipo === "lugar") return `<img class="imagen-polaroid" src="${arteDeLugar(foto.id)}" alt="" draggable="false" />`;
    if (foto.tipo === "npc") return `<img class="imagen-polaroid retrato" src="${arte("npcs/npc_" + foto.id + "_saludo.png")}" alt="" draggable="false" />`;
    const boca = foto.id === "feliz" ? "boca_base_feliz.png" : "boca_base_neutral.png";
    return `<div class="imagen-polaroid cara-polaroid">${spriteCara("ojo_base_energia_alta.png", boca)}</div>`;
}

export const htmlFotoArteDelDia = e => fotoArteDelDia(e);

const animoDe = id => ANIMOS.find(a => a.id === id) || null;

export const caritaAnimo = id => caraAnimo(id, "");

function caraAnimo(id, clase = "") {
    const a = animoDe(id);
    if (!a) return `<span class="animo-vacio ${clase}"></span>`;
    return `<span class="animo-cara ${clase}">${spriteCara(a.ojo, a.boca)}</span>`;
}

function tarjetaPasos(p) {
    const etiqueta = p.cuando === "yesterday" ? "Yesterday's steps" : "Steps today";
    const valor = p.anotados ? Number(p.pasos || 0).toLocaleString("en-US") : "+ add";
    return `<button class="tarjeta-pasos ${p.anotados ? "" : "pendiente"}" id="btn-anotar-pasos-diario" type="button">${glifo("pie")} <span>${etiqueta}</span><b>${valor}</b></button>`;
}

function cabezaDiario(diario, cartas = 0, extra = {}) {
    if (!diario) return "";
    const hoy = diario.entrada(claveDelDiaLogico());
    const escrita = diario.hoyEscrito();
    const racha = diario.racha();
    const semana = diario.semana();
    const DIAS_1 = [ "S", "M", "T", "W", "T", "F", "S" ];
    const tira = semana.map(d => {
        const [y, m, dd] = d.clave.split("-").map(Number);
        const letra = DIAS_1[new Date(y, m - 1, dd).getDay()];
        return `<div class="dia-semana ${d.escrita ? "escrito" : ""} ${d.clave === claveDelDiaLogico() ? "hoy" : ""}">${caraAnimo(d.animo, "mini")}<span>${letra}</span></div>`;
    }).join("");
    const rachaTxt = racha > 1 ? `${racha} days in a row` : racha === 1 ? "1 day — keep it going" : "Start a streak tonight";
    const puntos = `<span class="racha-puntos" aria-hidden="true">${semana.map(d => `<i class="${d.escrita ? "si" : ""} ${d.clave === claveDelDiaLogico() ? "hoy" : ""}"></i>`).join("")}</span>`;
    const tarjetaHoy = escrita ? `<button class="tarjeta-hoy escrita" id="btn-escribir-hoy">\n         ${caraAnimo(hoy.animo, "grande")}\n         <div class="tarjeta-hoy-texto">\n           <div class="tarjeta-hoy-titulo">Today</div>\n           <div class="tarjeta-hoy-frase">${hoy.texto ? esc(hoy.texto) : esc(animoDe(hoy.animo)?.nombre || "")}</div>\n           <div class="tarjeta-hoy-racha">${puntos}<span>${esc(rachaTxt)}</span></div>\n         </div>\n       </button>` : `<button class="tarjeta-hoy" id="btn-escribir-hoy">\n         <span class="tarjeta-hoy-lapiz">${glifo("nota", "x2")}</span>\n         <div class="tarjeta-hoy-texto">\n           <div class="tarjeta-hoy-titulo">Write today's page</div>\n           <div class="tarjeta-hoy-frase">${esc(preguntaDelDia())}</div>\n           <div class="tarjeta-hoy-racha">${puntos}<span>${esc(rachaTxt)}</span></div>\n         </div>\n       </button>`;
    const recuerdo = diario.recuerdo();
    const tarjetaRecuerdo = recuerdo ? `<div class="tarjeta-recuerdo">\n         <div class="tarjeta-recuerdo-cuando">${glifo("estrella")} ${esc(recuerdo.cuando)}</div>\n         <div class="tarjeta-recuerdo-texto">${caraAnimo(recuerdo.entrada.animo, "mini")} ${esc(recuerdo.entrada.texto || animoDe(recuerdo.entrada.animo)?.nombre || "")}</div>\n       </div>` : "";
    const p = extra.pasos;
    const pasosCorto = p && p.anotados ? Number(p.pasos || 0) >= 1e4 ? `${(Number(p.pasos) / 1e3).toFixed(0)}k` : Number(p.pasos || 0) >= 1e3 ? `${(Number(p.pasos) / 1e3).toFixed(1)}k` : String(p.pasos || 0) : "+";
    const ico = (id, icono, nombre, badge = "", clase = "") => `<button class="icono-diario ${clase}" id="${id}" type="button">${icono}<span>${nombre}</span>${badge ? `<b class="icono-badge">${badge}</b>` : ""}</button>`;
    const iconos = [ extra.paginas ? ico("btn-ver-calendario", `<i class="icono-calendario" aria-hidden="true"></i>`, "Calendar") : "", p ? ico("btn-anotar-pasos-diario", glifo("pie"), p.cuando === "yesterday" ? "Yesterday" : "Steps", pasosCorto, p.anotados ? "" : "pendiente") : "", extra.video ? ico("btn-ver-video", glifo("corazon"), "Our video", "▶", "icono-video") : "", extra.preguntaNoche ? ico("btn-pregunta-noche", glifo("corazon"), "Question", extra.preguntaNoche.respondida ? "✓" : "NEW", `tarjeta-pregunta ${extra.preguntaNoche.respondida ? "respondida" : ""}`) : "", ico("btn-estilo-cuaderno", `<span class="muestra-estilo" aria-hidden="true"></span>`, "Style") ].filter(Boolean);
    return `\n    <div class="cabeza-diario cabeza-v113">\n      ${tarjetaHoy}\n      <div class="iconos-diario n${iconos.length}">${iconos.join("")}</div>\n      ${tarjetaRecuerdo}\n    </div>`;
}

export function itemsDelDia(dia) {
    const fotos = fotosDelDia(dia);
    const final = fotos.find(f => f.tipo === "final");
    const resto = fotos.filter(f => f !== final);
    const m = mapaDe(dia);
    const mapa = m ? [ {
        tipo: "mapa",
        dataUrl: m.mini
    } ] : [];
    const fb = FotoDia.de(dia);
    const baozi = fb ? [ {
        tipo: "baozi",
        dataUrl: fb.dataUrl,
        clave: ""
    } ] : [];
    const base = final ? [ final, ...resto, ...baozi ] : [ ...resto, ...baozi ];
    return [ ...base.slice(0, 1), ...mapa, ...base.slice(1) ];
}

function imagenDeItem(item, i = 0) {
    if (item.tipo === "baozi") return `<img class="imagen-polaroid foto-baozi" src="${item.dataUrl}" alt="" draggable="false" data-item="${i}" data-tipo="baozi" />`;
    if (item.tipo === "mapa") return `<img class="imagen-polaroid mapa-polaroid" src="${item.dataUrl}" alt="" draggable="false" data-item="${i}" />`;
    return `<img class="imagen-polaroid foto-real ${esLisa(item) ? "lisa" : ""}" src="${item.dataUrl}" alt="" draggable="false" data-item="${i}" data-clave="${esc(item.clave || "")}" data-tipo="${esc(item.tipo || "")}" />`;
}

export function clasesPagina(e, cuaderno) {
    const st = e.estilo || {};
    const c = [ `papel-${papelDe(st, cuaderno, e.fecha)}` ];
    if (st.papel) c.push("papel-elegido");
    if (st.cinta) c.push(`cinta-${st.cinta}`);
    if (st.tinta) c.push(`tinta-${st.tinta}`);
    if (st.giro != null) c.push(`giro-${st.giro < 0 ? "izq" : st.giro > 0 ? "der" : "recta"}`);
    return c.join(" ");
}

export function htmlStickersPagina(stickers, htmlSticker) {
    if (!stickers || !stickers.length || !htmlSticker) return `<div class="stickers-pagina" aria-hidden="true"></div>`;
    return `<div class="stickers-pagina" aria-hidden="true">${stickers.map((st, i) => {
        const h = htmlSticker(st.id);
        if (!h) return "";
        return `<div class="sticker-pagina" data-sticker="${i}" style="left:${st.x}px;top:${st.y}px;width:${st.s}px;height:${st.s}px;transform:translate(-50%,-50%) rotate(${st.r}deg)">${h}</div>`;
    }).join("")}</div>`;
}

export function htmlPolaroid(e, {puedeRepetirFinal: puedeRepetirFinal = false, htmlSticker: htmlSticker = null, cuaderno: cuaderno = null, edicion: edicion = false, preguntaDe: preguntaDe = null} = {}) {
    const items = itemsDelDia(e.fecha);
    const hayMapa = items.some(x => x.tipo === "mapa");
    const dorada = items.some(x => x.tipo === "final") || e.hitos.some(h => h.startsWith("The day you said yes"));
    const notas = e.cartas.map(id => buscarCarta(id)).filter(Boolean).map(c => `<button class="nota-polaroid" type="button" data-leer-carta="${esc(c.id)}">${glifo("corazon")} ${esc(c.titulo)}</button>`).join("");
    const hitos = e.hitos.slice(-2).map(h => `<div class="hito-polaroid">${glifo("estrella")} ${esc(h)}</div>`).join("");
    const imagen = items.length ? imagenDeItem(items[0]) : fotoArteDelDia(e);
    const lugares = Donde.pinesDe(e.fecha).pines.length;
    return `\n    <figure class="polaroid ${dorada ? "dorada" : ""} ${clasesPagina(e, cuaderno)}" data-dia="${e.fecha}" data-indice="0" data-total="${items.length}">\n      <div class="marco-imagen">\n        ${imagen}\n        ${items.length > 1 ? `<span class="contador-fotos">1/${items.length}</span>` : ""}\n        ${dorada && puedeRepetirFinal ? `<button class="boton chico repetir-final" data-repetir-final="1">${glifo("corazon")} Relive</button>` : ""}\n      </div>\n      <figcaption>\n        <div class="fecha-polaroid">${esc(fechaPolaroid(e.fecha))} ${e.animo ? caraAnimo(e.animo, "mini") : ""}</div>\n        ${e.texto ? `<div class="escrito-polaroid" data-sin-nombre>${esc(e.texto)}</div>` : ""}\n        <div class="texto-polaroid ${e.texto ? "chico" : ""}">${esc(resumenDelDia(e, lugares))}</div>\n        ${hitos}${notas}\n        ${htmlPreguntaPolaroid(preguntaDe && preguntaDe(e.fecha), edicion)}\n        ${edicion ? "" : `<div class="botones-polaroid">\n          ${hayMapa ? `<button class="boton-mapa-dia" data-ver-mapa="1" type="button">${glifo("pin")} Our day's map</button>` : ""}\n          ${clipsDelDia(e.fecha).length ? `<button class="boton-mapa-dia boton-clips" data-ver-clips="1" type="button">${glifo("camara")} ${clipsDelDia(e.fecha).length === 1 ? "Our video" : `Our videos (${clipsDelDia(e.fecha).length})`}</button>` : ""}\n          ${items.length ? `<button class="boton chico boton-fantasma boton-galeria" data-guardar-foto="1" type="button">Save to Photos</button>` : ""}\n          ${items.some(x => x.tipo !== "mapa" && x.tipo !== "final" && x.tipo !== "baozi") ? `<button class="boton-mapa-dia boton-borrar-foto ${items[0].tipo === "mapa" || items[0].tipo === "final" || items[0].tipo === "baozi" ? "oculto" : ""}" data-borrar-foto="1" type="button" aria-label="Delete this photo">🗑 Delete</button>` : ""}\n        </div>`}\n      </figcaption>\n      ${htmlStickersPagina(edicion && e.estilo && e.estilo.stickers, htmlSticker)}\n    </figure>`;
}

export function renderDiario(container, diario, opts = {}) {
    const v = opts.ventana || {
        entradas: diario ? diario.entradasRecientes(VENTANA_DIARIO) : [],
        masNuevas: false,
        masViejas: false
    };
    const entradas = v.entradas;
    const punta = cual => `<button class="pagina-mas" type="button" data-mover-paginas="${cual}">\n       ${glifo(cual === "nuevas" ? "izq" : "der", "x2")}\n       <span>${cual === "nuevas" ? "Newer pages" : "Older pages"}</span>\n     </button>`;
    const cuerpo = entradas.length ? `<div class="tira-diario">${v.masNuevas ? punta("nuevas") : ""}${entradas.map(e => htmlPolaroid(e, opts)).join("")}${v.masViejas ? punta("viejas") : ""}</div>` : `<div class="vacio-suave">No pages yet. Take care of Baozi and go places together — this notebook writes itself.</div>`;
    container.innerHTML = `\n    ${encabezado("Diary", "btn-volver-consulta")}\n    ${cabezaDiario(diario, opts.cartas || 0, {
        preguntaNoche: opts.preguntaNoche || null,
        meses: opts.meses || 0,
        album: opts.album || 0,
        paginas: diario ? diario.entradas.length : 0,
        pasos: opts.pasos || null,
        video: !!opts.video
    })}\n    ${cuerpo}\n  `;
}

export const VENTANA_DIARIO = 21;

const FILTROS_CAL = [ [ "todo", "All", "" ], [ "fotos", "Photos", "camara" ], [ "cartas", "Letters", "corazon" ], [ "lugares", "Places", "pin" ] ];

const clave2 = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export function sumarMes(mes, n) {
    const [y, m] = mes.split("-").map(Number);
    const f = new Date(y, m - 1 + n, 1);
    return `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}`;
}

export function marcasDelDia(e) {
    if (!e) return null;
    const fotos = fotosDelDia(e.fecha).filter(f => f.dataUrl);
    return {
        fotos: fotos.length > 0,
        cartas: e.cartas.length > 0,
        lugares: e.lugares.length > 0 || Donde.pinesDe(e.fecha).pines.length > 0,
        hitos: e.hitos.length > 0,
        foto: fotos.find(f => f.tipo === "final") || fotos[0] || null
    };
}

function miniDelDia(e, m) {
    if (m.foto) return `<img class="cal-mini foto-real" src="${m.foto.dataUrl}" alt="" draggable="false" />`;
    const fb = FotoDia.de(e.fecha);
    if (fb) return `<img class="cal-mini foto-baozi" src="${fb.dataUrl}" alt="" draggable="false" />`;
    const f = fotoDelDia(e);
    if (f.tipo === "lugar") return `<img class="cal-mini" src="${arteDeLugar(f.id)}" alt="" draggable="false" />`;
    if (f.tipo === "npc") return `<img class="cal-mini retrato" src="${arte("npcs/npc_" + f.id + "_saludo.png")}" alt="" draggable="false" />`;
    if (e.animo) return caraAnimo(e.animo, "cal-cara");
    return `<span class="animo-cara cal-cara sin-animo">${spriteCara("ojo_base_energia_alta.png", f.id === "feliz" ? "boca_base_feliz.png" : "boca_base_neutral.png")}</span>`;
}

export function renderCalendario(container, diario, {mes: mes, filtro: filtro = "todo", marcado: marcado = null, hoy: hoy, primera: primera = null, saltos: saltos = []} = {}) {
    const [y, m] = mes.split("-").map(Number);
    const primerDiaSemana = new Date(y, m - 1, 1).getDay();
    const diasMes = new Date(y, m, 0).getDate();
    let celdas = "";
    for (let i = 0; i < primerDiaSemana; i++) celdas += `<div class="cal-dia vacio"></div>`;
    let cuenta = 0;
    for (let d = 1; d <= diasMes; d++) {
        const clave = clave2(y, m, d);
        const e = diario ? diario.entrada(clave) : null;
        const mk = marcasDelDia(e);
        const pasa = !!mk && (filtro === "todo" || mk[filtro]);
        if (pasa) cuenta += 1;
        const cl = [ "cal-dia", e ? "con-pagina" : "sin", e && !pasa ? "filtrado" : "", clave === hoy ? "hoy" : "", clave === marcado ? "marcado" : "", clave > hoy ? "futuro" : "" ].filter(Boolean).join(" ");
        const marcas = mk ? [ mk.cartas ? glifo("corazon") : "", mk.lugares ? glifo("pin") : "", mk.hitos ? glifo("estrella") : "" ].join("") : "";
        celdas += e ? `<button class="${cl}" type="button" data-cal-dia="${clave}" aria-label="${esc(fechaLegible(clave))}"><span class="cal-num">${d}</span>${pasa ? miniDelDia(e, mk) : ""}${pasa && marcas ? `<span class="cal-marcas">${marcas}</span>` : ""}</button>` : `<div class="${cl}"><span class="cal-num">${d}</span></div>`;
    }
    const mesHoy = hoy.slice(0, 7);
    const hayAntes = primera && mes > primera.slice(0, 7);
    const hayDespues = mes < mesHoy;
    const que = filtro === "todo" ? cuenta === 1 ? "page" : "pages" : filtro === "fotos" ? "with photos" : filtro === "cartas" ? "with letters" : "with places";
    container.innerHTML = `\n    ${encabezado("Calendar", "btn-volver-consulta")}\n    <div class="calendario-diario">\n      <div class="cal-lado">\n        <button class="boton chico boton-fantasma cal-volver" id="btn-calendario-volver" data-cal-volver type="button">${glifo("atras")} Pages</button>\n        <div class="cal-saltos">\n          ${saltos.map(s => `<button class="boton chico cal-salto" type="button" data-cal-ir="${s.id}">${glifo(s.glifo)} ${esc(s.nombre)}</button>`).join("")}\n        </div>\n        <div class="cal-solo">Show only</div>\n        <div class="cal-filtros">\n          ${FILTROS_CAL.map(([id, nombre, g]) => `<button class="cal-filtro ${id === filtro ? "activo" : ""}" type="button" data-cal-filtro="${id}" aria-pressed="${id === filtro}">${g ? glifo(g) : ""}${nombre}</button>`).join("")}\n        </div>\n      </div>\n      <div class="cal-mes">\n        <div class="cal-cabeza">\n          <button class="boton chico boton-fantasma cal-volver-chico" type="button" data-cal-volver aria-label="Back to the pages">${glifo("atras")}</button>\n          <button class="boton chico boton-fantasma cal-flecha" type="button" data-cal-mes="-1" ${hayAntes ? "" : "disabled"} aria-label="Previous month">${glifo("izq")}</button>\n          <div class="cal-titulo"><b>${MESES_LARGOS[m - 1]} ${y}</b><span>${cuenta} ${que}</span></div>\n          <button class="boton chico boton-fantasma cal-flecha" type="button" data-cal-mes="1" ${hayDespues ? "" : "disabled"} aria-label="Next month">${glifo("der")}</button>\n        </div>\n        <div class="cal-semana">${[ "S", "M", "T", "W", "T", "F", "S" ].map(x => `<span>${x}</span>`).join("")}</div>\n        <div class="cal-grilla">${celdas}</div>\n      </div>\n    </div>`;
}

export function renderEscribir(container, {entrada: entrada = null, foto: foto = null, clave: clave = null} = {}) {
    const animo = entrada && entrada.animo ? entrada.animo : null;
    const a = animoDe(animo) || ANIMOS[1];
    const pasado = !!clave;
    const pregunta = entrada && entrada.pregunta || preguntaDelDia(clave || undefined);
    container.innerHTML = `\n    <div class="pantalla-escribir con-cuarto">\n      <div class="escribir-personaje" id="escribir-personaje">${spriteCara(a.ojo, a.boca)}</div>\n      <div class="hoja-escribir papel">\n        <div class="hoja-fecha">${esc(fechaLegible(clave || claveDelDiaLogico()))}</div>\n        <div class="hoja-pregunta">${esc(pregunta)}</div>\n        <div class="fila-animos" role="radiogroup" aria-label="How was today?">\n          ${ANIMOS.map(x => `<button class="boton-animo ${x.id === animo ? "elegido" : ""}" data-animo="${x.id}" role="radio" aria-checked="${x.id === animo}" aria-label="${x.nombre}">${caraAnimo(x.id, "mini")}<span>${x.nombre}</span></button>`).join("")}\n        </div>\n        <textarea id="texto-hoy" maxlength="400" rows="3" placeholder="A few words about today…" data-sin-nombre>${esc(entrada && entrada.texto || "")}</textarea>\n        <div class="hoja-pie">\n          ${foto ? `<img class="hoja-foto ${esLisa(foto) ? "lisa" : ""}" src="${foto.dataUrl}" alt="" />` : pasado ? "<span></span>" : `<button class="boton boton-fantasma chico" id="btn-foto-hoy">${glifo("camara")} Photo</button>`}\n          <div class="hoja-botones">\n            <button class="boton boton-fantasma" id="btn-cancelar-hoy">Later</button>\n            <button class="boton" id="btn-guardar-hoy">${glifo("check")} Save</button>\n          </div>\n        </div>\n      </div>\n    </div>`;
}

const DIAS_CORTOS = [ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat" ];

const MESES_CORTOS = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" ];

function fechaPolaroid(clave) {
    const [y, m, d] = clave.split("-").map(Number);
    return `${DIAS_CORTOS[new Date(y, m - 1, d).getDay()]} ${MESES_CORTOS[m - 1]} ${d}`;
}

export function siguienteFotoPolaroid(figura) {
    const items = itemsDelDia(figura.dataset.dia);
    if (items.length < 2) return;
    const i = (Number(figura.dataset.indice) + 1) % items.length;
    figura.dataset.indice = String(i);
    const img = figura.querySelector(".imagen-polaroid");
    if (img) img.outerHTML = imagenDeItem(items[i], i);
    const c = figura.querySelector(".contador-fotos");
    if (c) c.textContent = `${i + 1}/${items.length}`;
    const b = figura.querySelector("[data-borrar-foto]");
    if (b) b.classList.toggle("oculto", items[i].tipo === "mapa" || items[i].tipo === "final" || items[i].tipo === "baozi");
}

export function renderMapaDia(container, {dia: dia, mapa: mapa, pines: pines, puntos: puntos, fotos: fotos = 0}) {
    const chips = pines.map((p, i) => `<span class="chip-hora" data-pin="${i}">${esc(p.horas.map(Donde.hora).join(" · "))}</span>`).join("");
    const lista = puntos.map(p => `<li>${glifo("pin")} ${esc(Donde.hora(p.min))}</li>`).join("");
    container.innerHTML = `\n    <div class="pantalla-mapa-dia">\n      <div class="mapa-dia-marco" id="mapa-dia-marco">\n        <img class="mapa-dia-img" src="${mapa.grande}" alt="" draggable="false" />\n        ${chips}\n        <div class="mapa-dia-personaje" id="mapa-dia-personaje">${spriteCara("ojo_base_energia_alta.png", "boca_base_feliz.png")}</div>\n        ${mapa.real && !mapa.osm ? `<span class="mapa-dia-credito">© OpenStreetMap</span>` : ""}\n      </div>\n      <div class="mapa-dia-hoja">\n        <div class="mapa-dia-fecha">${esc(fechaPolaroid(dia))}</div>\n        <div class="mapa-dia-titulo">Our day</div>\n        <ol class="mapa-dia-horas">${lista}</ol>\n        ${fotos ? `<div class="mapa-dia-extra">${glifo("camara")} ${fotos} photo${fotos === 1 ? "" : "s"}</div>` : ""}\n        ${mapa.real ? "" : `<div class="mapa-dia-extra tenue">The real map shows up when there's internet.</div>`}\n        <button class="boton chico" id="btn-volver-mapa-dia">${glifo("atras")} Back</button>\n      </div>\n    </div>`;
}

export function renderPreguntaPasos(container, {clave: clave, cuando: cuando = "today", contados: contados = 0, anotados: anotados = null} = {}) {
    const ya = anotados != null ? anotados : 0;
    container.innerHTML = `\n    <div class="pantalla-escribir con-cuarto pantalla-pasos">\n      <div class="escribir-personaje">${spriteCara("ojo_base_energia_alta.png", "boca_base_feliz.png")}</div>\n      <div class="hoja-escribir papel">\n        <div class="hoja-fecha">${esc(fechaLegible(clave))}</div>\n        <div class="hoja-pregunta">How many steps did we walk ${cuando === "yesterday" ? "yesterday" : "today"}?</div>\n        <div class="pasos-ayuda">${glifo("pie")} Look in the Health app on your phone ♥</div>\n        <label class="fila-pasos">\n          <input id="input-pasos" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" placeholder="${Math.max(contados, ya) || "0"}" aria-label="Steps" />\n          <span>steps</span>\n        </label>\n        <div class="pasos-ayuda tenue" id="pasos-nota">${contados > 0 ? `I counted ${contados.toLocaleString("en-US")} steps while we walked together.` : ""}</div>\n        <div class="hoja-botones">\n          <button class="boton boton-fantasma" id="btn-pasos-luego">Not now</button>\n          <button class="boton" id="btn-pasos-guardar">${glifo("check")} Save</button>\n        </div>\n      </div>\n    </div>`;
}

const MESES_LARGOS = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];

export const NOMBRE_MES = mes => MESES_LARGOS[mes - 1] || "";

function iconoFecha(tipo) {
    if (tipo === "boda") return `<img class="icono-fecha" src="${arte("final/anillo.png")}" alt="" draggable="false" />`;
    return glifo({
        aniversario: "corazon",
        cumple: "estrella",
        otra: "nota"
    }[tipo] || "nota", "icono-fecha");
}

export function renderFechas(container, {cabeza: cabeza = "", filas: filas = [], form: form = null, tipos: tipos = [], borrar: borrar = null, puedeAgregar: puedeAgregar = true, enamorado: enamorado = false} = {}) {
    let cuerpo;
    if (form) {
        const anioActual = (new Date).getFullYear();
        const anios = [];
        for (let a = anioActual + 6; a >= 1950; a--) anios.push(a);
        cuerpo = `\n      <div class="form-fecha" id="form-fecha">\n        <input id="fecha-nombre" type="text" maxlength="28" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="What is it? (her birthday…)" aria-label="Name of the date" value="${esc(form.nombre || "")}" data-sin-nombre />\n        <div class="fila-selects">\n          <select id="fecha-mes" aria-label="Month">${MESES_LARGOS.map((m, i) => `<option value="${i + 1}" ${form.mes === i + 1 ? "selected" : ""}>${m}</option>`).join("")}</select>\n          <select id="fecha-dia" aria-label="Day">${Array.from({
            length: 31
        }, (_, i) => `<option value="${i + 1}" ${form.dia === i + 1 ? "selected" : ""}>${i + 1}</option>`).join("")}</select>\n          <select id="fecha-anio" aria-label="Year (optional)"><option value="">Year (optional)</option>${anios.map(a => `<option value="${a}" ${form.anio === a ? "selected" : ""}>${a}</option>`).join("")}</select>\n        </div>\n        <div class="fila-tipos" role="radiogroup" aria-label="Kind">\n          ${tipos.map(t => `<button class="chip-elegir ${t.id === form.tipo ? "puesto" : ""}" type="button" data-tipo-fecha="${t.id}" role="radio" aria-checked="${t.id === form.tipo}">${iconoFecha(t.id)} ${esc(t.nombre)}</button>`).join("")}\n        </div>\n        <div class="aviso-lugar ${form.error ? "error" : ""}" id="aviso-fecha" aria-live="polite">${esc(form.aviso || "")}</div>\n        <div class="hoja-botones">\n          <button class="boton boton-fantasma" type="button" id="btn-fecha-cancelar">Cancel</button>\n          <button class="boton" type="button" id="btn-fecha-guardar">${glifo("check")} Save</button>\n        </div>\n      </div>`;
    } else {
        const lista = filas.length ? `<ul class="lista-fechas">${filas.map(f => `<li class="fila-fecha ${f.hoy ? "hoy" : ""}">\n              <span class="tipo-fecha">${iconoFecha(f.tipo)}</span>\n              <span class="nombre-fecha" data-sin-nombre>${esc(f.nombre)}<small>${esc(f.fecha)}</small></span>\n              <span class="falta-fecha">${esc(f.falta)}</span>\n              ${f.fija ? `<span class="borrar-fecha" aria-hidden="true"></span>` : `<button class="borrar-fecha ${borrar === f.id ? "seguro" : ""}" type="button" data-borrar-fecha="${esc(f.id)}" aria-label="Delete ${esc(f.nombre)}">${borrar === f.id ? "Sure?" : glifo("cerrar")}</button>`}\n            </li>`).join("")}</ul>` : `<ul class="lista-fechas"><li class="vacio-suave">No dates yet. Add the ones that matter to you two ♥</li></ul>`;
        cuerpo = `\n      ${lista}\n      <div class="hoja-botones">\n        <button class="boton boton-fantasma" type="button" id="btn-fechas-cerrar">${glifo("atras")} Back</button>\n        ${puedeAgregar ? `<button class="boton" type="button" id="btn-fecha-agregar">+ Add a date</button>` : ""}\n      </div>`;
    }
    container.innerHTML = `\n    <div class="pantalla-escribir con-cuarto pantalla-fechas">\n      <div class="escribir-personaje">${enamorado ? spriteCara("ojo_especial_enamorado.png", "boca_especial_enamorado.png") : spriteCara("ojo_base_energia_alta.png", "boca_base_feliz.png")}</div>\n      <div class="hoja-escribir papel fechas-hoja">\n        <div class="hoja-fecha">${form ? "A new date" : "Our dates"}</div>\n        ${form ? "" : `<div class="hoja-pregunta">${esc(cabeza)}</div>`}\n        ${cuerpo}\n      </div>\n    </div>`;
}

export function renderMudanza(container, {quien: quien = "baozi", texto: texto = ""} = {}) {
    container.innerHTML = `\n    <div class="primer-plano con-cuarto pp-mudanza">\n      <div class="pp-figura">\n        <div class="pp-primera">${spriteCara("ojo_especial_enamorado.png", "boca_especial_enamorado.png", false, "", {
        quien: quien
    })}</div>\n        <img class="mudanza-valija" src="${arte("tienda/valija.png")}" alt="" draggable="false" />\n      </div>\n      <div class="pp-texto deseo-hoja papel">\n        <div class="pp-titulo">Knock knock…</div>\n        <div class="deseo-grande" data-sin-nombre>“${esc(texto)}”</div>\n        <div class="fila-botones"><button class="boton" id="btn-mudanza-si">${glifo("corazon")} Yes ♥</button></div>\n      </div>\n    </div>`;
}

export function renderJuegos(container, {recordSnack: recordSnack = 0, recordPesca: recordPesca = 0, recordTorre: recordTorre = 0, recordTejo: recordTejo = 0, recordRana: recordRana = 0, recordFaroles: recordFaroles = 0, cocteles: cocteles = "", retos: retos = [], libro: libro = [], primeras: primeras = {}} = {}) {
    const pescados = libro.filter(p => p.n > 0).length;
    const moneda = j => primeras[j] ? `<span class="juego-moneda" title="Improve your daily best for coins"><img src="${arte("tienda/moneda.png")}" alt="coins today" draggable="false" /></span>` : "";
    const ESCENA = {
        snack: "juegos/fondo_snack.png",
        pesca: "pesca/fondo_dia.png",
        torre: "juegos/fondo_torre.png",
        bar: "juegos/bar_mini.png",
        tejo: "juegos/tejo_fondo.png",
        rana: "juegos/rana_fondo.png",
        faroles: "pesca/fondo_noche.png"
    };
    let nTarjeta = 0;
    const tarjeta = (id, juego, icono, nombre, best) => `\n        <button class="tarjeta-juego ${retos.some(r => r.juego === juego && !r.hecho) ? "con-reto" : ""}" id="${id}" style="--i:${nTarjeta++}">\n          ${juego ? moneda(juego) : ""}\n          <span class="juego-arte" style="background-image:url('${arte(ESCENA[juego] || "juegos/fondo_snack.png")}')"><img src="${arte(`juegos/${icono}.png`)}" alt="" draggable="false" /></span>\n          <span class="juego-nombre">${nombre}</span>\n          <span class="juego-best ${/^Best [1-9]/.test(best) ? "con-record" : ""}">${/^Best [1-9]/.test(best) ? `★ ${best.replace("Best ", "")}` : best}</span>\n        </button>`;
    container.innerHTML = `\n    <div class="pantalla-juegos con-cuarto">\n      <button class="boton-volver volver-flotante" id="btn-volver-juegos" aria-label="Back">${glifo("atras")}</button>\n      <div class="juegos-titulo">What shall we play?</div>\n      ${retos.length ? `<div class="retos ${retos.every(r => r.hecho) ? "todos" : ""}"><b>${retos.every(r => r.hecho) ? "ALL DONE! ♥" : "TODAY"}</b>${retos.map(r => `<button type="button" class="reto ${r.hecho ? "hecho" : ""}" data-reto="${r.juego}"><i></i><span>${esc(r.texto)}</span></button>`).join("")}<small>${retos.every(r => r.hecho) ? "" : `<img src="${arte("tienda/moneda.png")}" alt="" />5 each · all 3: +15`}</small></div>` : ""}\n      <div class="juegos-grilla">${tarjeta("btn-juego-snack", "snack", "icono_snack", "Snack Rain", `Best ${recordSnack}`)}${tarjeta("btn-juego-pesca", "pesca", "icono_pesca", "Fishing", `Best ${recordPesca}`)}${tarjeta("btn-juego-torre", "torre", "icono_torre", "Steamer Stack", `Best ${recordTorre}`)}${tarjeta("btn-juego-bar", "bar", "icono_bar", "Cocktail Bar", cocteles || "Learn!")}${tarjeta("btn-juego-tejo", "tejo", "icono_tejo", "Tejo", `Best ${recordTejo}`)}${tarjeta("btn-juego-rana", "rana", "icono_rana", "Rana", `Best ${recordRana}`)}${tarjeta("btn-juego-faroles", "faroles", "icono_faroles", "Lanterns", `Best ${recordFaroles.toLocaleString("en-US")}`)}\n      </div>\n    </div>`;
}

export function htmlLibroPeces(libro = []) {
    const pescados = libro.filter(p => p.n > 0).length;
    const orden = p => p.eterno ? -1 : p.celestial ? 0 : p.mitico ? 1 : p.rareza >= 5 ? 2 : 7 - p.rareza;
    const cuando = p => {
        const c = p.cuando || {};
        const t = [ ...c.hora || [] ];
        if (c.lluvia) t.push("lluvia");
        if (c.estacion) t.push("estacion");
        if (!t.length) t.push("siempre");
        return t.join(" ");
    };
    const tile = p => `<button class="libro-pez ${p.n ? "" : "sin"} ${p.nuevo ? "nuevo" : ""} ${p.hd ? "hd" : ""} ${p.eterno ? `mitico celestial eterno e-${p.id}` : p.celestial ? "mitico celestial" : p.mitico ? "mitico" : p.rareza >= 5 ? "leyenda" : p.rareza === 4 ? "epico" : ""}" data-pez="${p.id}" data-r="${p.mitico ? 5 : p.rareza}" data-c="${cuando(p)}" data-ahora="${p.ahora ? 1 : 0}">${p.mitico && !p.n ? `<img class="libro-sellado" src="${arte(p.eterno ? "pesca/eterno_sellado.png" : p.celestial ? "pesca/celestial_sellado.png" : "pesca/mitico_sellado.png")}" alt="" draggable="false" loading="lazy" />` : `<img src="${arte(`pesca/pez_${p.id}.png`)}" alt="" draggable="false" loading="lazy" />`}<span>${p.n ? esc(p.nombre.replace(/…$/, "")) : "???"}</span>${p.rareza ? `<small class="estrellas r${p.rareza}">${"★".repeat(p.rareza)}</small>` : ""}</button>`;
    const chips = (grupo, l) => `<div class="lf-grupo" role="group" aria-label="${grupo === "r" ? "Rarity" : "When"}" data-grupo="${grupo}">${l.map(([v, n], k) => `<button class="lf-chip ${k ? "" : "puesto"}" data-lf-${grupo}="${v}" aria-pressed="${!k}">${n}</button>`).join("")}</div>`;
    const filtros = `<div class="libro-filtros">\n        ${chips("r", [ [ "todos", "All" ], [ "1", "1★" ], [ "2", "2★" ], [ "3", "3★" ], [ "4", "4★" ], [ "5", "5★" ] ])}\n        ${chips("c", [ [ "todos", "Any" ], [ "ahora", "Now" ], [ "amanecer", "Dawn" ], [ "dia", "Day" ], [ "atardecer", "Sunset" ], [ "noche", "Night" ], [ "lluvia", "Rain" ], [ "estacion", "Season" ] ])}\n        <button class="lf-chip lf-falta" data-lf-falta aria-pressed="false">Missing</button>\n      </div>`;
    return `<div class="libro-hoja en-cuaderno" id="libro-hoja" role="dialog" aria-label="Fish book: ${pescados} of ${libro.length}">\n        <div class="libro-peces">\n          <div class="libro-cabeza"><span class="libro-titulo">Fish book ${pescados}/${libro.length}</span><span class="libro-pestanas">${ORDEN_LUGARES.map(id => [ id, LUGARES_PESCA[id].nombre ]).map(([id, n], k) => `<button class="chip-elegir ${k ? "" : "puesto"}" data-libro-lugar="${id}">${n} <small>${libro.filter(p => p.lugar === id && p.n).length}/${libro.filter(p => p.lugar === id).length}</small>${libro.some(p => p.lugar === id && p.nuevo) ? `<i class="libro-nuevos">${libro.filter(p => p.lugar === id && p.nuevo).length} new</i>` : ""}</button>`).join("")}</span><button class="boton-icono" id="btn-libro-cerrar" aria-label="Close">${glifo("cerrar")}</button></div>\n          ${filtros}\n          ${ORDEN_LUGARES.map((id, k) => `<div class="libro-lista ${k ? "oculto" : ""}" data-libro-pagina="${id}" style="background-image:linear-gradient(rgba(246,240,226,0.86),rgba(246,240,226,0.93)),url('${arte(fondoPesca(id, "dia"))}')">${libro.filter(p => p.lugar === id).sort((a, b) => orden(a) - orden(b)).map(tile).join("")}</div>`).join("")}\n          <div class="libro-vacio oculto" id="libro-vacio">No fish here yet ♥</div>\n          <div class="libro-paginas" id="libro-paginas"><button class="lf-flecha" id="libro-ant" aria-label="Previous page">‹</button><span id="libro-num">1 / 1</span><button class="lf-flecha" id="libro-sig" aria-label="Next page">›</button></div>\n          <div class="libro-detalle oculto" id="libro-detalle"></div>\n        </div>\n      </div>`;
}

export function htmlDetallePez(p) {
    const RAREZA = [ "Odd find", "Common", "Uncommon", "Rare", "Super rare", "Legendary" ];
    if (p.mitico) RAREZA[5] = p.eterno ? "Eternal" : p.celestial ? "Celestial" : "Mythic";
    const visto = p.n > 0, tramo = p.eterno ? 8 : p.celestial ? 7 : p.mitico ? 6 : p.rareza;
    const hora = p.eterno ? p.cuando.hora.at(-1) : p.mitico ? "noche" : p.cuando && p.cuando.hora ? p.cuando.hora[0] : "dia";
    const escena = arte(fondoPesca(p.lugar, hora));
    const [donde, ...cuando] = p.pista.split(" · ");
    const dato = (n, v) => `<span class="ld-dato"><small>${n}</small><b>${v}</b></span>`;
    const datos = visto ? [ dato("Caught", `×${p.n}`), p.grande ? dato("Our biggest", `${p.grande} cm`) : "", p.cm && !p.mitico ? dato("Size", `${p.cm[0]}–${p.cm[1]} cm`) : "" ].join("") : "";
    const especial = visto && (p.mitico || p.rareza >= 5);
    const chispas = visto && p.rareza >= 4 ? Array.from({
        length: especial ? 9 : 4
    }, (_, i) => `<i class="ld-chispa" style="left:${[ 14, 82, 26, 70, 90, 8, 52, 40, 62 ][i]}%;top:${[ 24, 16, 72, 84, 56, 52, 10, 88, 34 ][i]}%;--d:${(i * .43 % 2.6).toFixed(2)}s"></i>`).join("") : "";
    return `<i class="ld-fondo" aria-hidden="true"></i><button class="boton-icono libro-volver" id="btn-libro-detalle-volver" aria-label="Back">${glifo("atras")}</button>\n      ${p.nuevo ? '<span class="libro-sello-nuevo" aria-hidden="true">NEW!</span>' : ""}\n      <span class="libro-detalle-arte con-escena ${visto ? "" : "sin"} ${p.hd ? "hd" : ""} ${p.mitico ? "mitico" : visto && p.rareza >= 5 ? "leyenda" : ""}" style="background-image:url('${escena}')">${especial ? '<i class="ld-rayos" aria-hidden="true"></i>' : ""}${p.mitico && !visto ? `<img class="libro-sellado grande" src="${arte(p.eterno ? "pesca/eterno_sellado.png" : p.celestial ? "pesca/celestial_sellado.png" : "pesca/mitico_sellado.png")}" alt="" draggable="false" />` : `<img src="${arte(p.celestial ? `pesca/celestial_${p.id}.png` : p.mitico ? `pesca/mitico_${p.id}.webp` : `pesca/pez_${p.id}.png`)}" alt="" draggable="false" />`}${chispas}</span>\n      <span class="libro-detalle-texto">\n        <span class="ld-num">Nº ${String(p.num || 0).padStart(3, "0")}</span>\n        <span class="ld-cinta"><i>${RAREZA[p.rareza]}</i>${p.rareza ? `<span class="ld-estrellas" aria-label="${tramo} stars">${"★".repeat(tramo)}</span>` : ""}</span>\n        <b class="ld-nombre">${visto ? esc(p.nombre.replace(/…$/, "")) : "???"}</b>\n        <i class="ld-adorno" aria-hidden="true"></i>\n        ${datos ? `<span class="ld-datos">${datos}</span>` : `<span class="ld-falta">Not caught yet. Look for it here:</span>`}\n        <span class="ld-lugar">${glifo("pin")} <span><b>${esc(donde)}</b>${cuando.length ? ` · ${esc(cuando.join(" · "))}` : ""}</span></span>\n        ${visto && p.nota ? `<span class="ld-nota">${esc(p.nota)}</span>` : ""}\n        ${visto && p.mitico ? '<button type="button" class="boton chico ld-replay" data-replay-catch>▶ Replay catch</button>' : ""}\n      </span>\n      <i class="ld-marco" aria-hidden="true"></i>${especial ? '<i class="ld-brillo" aria-hidden="true"></i>' : ""}`;
}

export function renderDeseo(container, {texto: texto, real: real = false, estado: estado = "escuchado", progreso: progreso = 0, meta: meta = 0} = {}) {
    const cumplido = estado === "cumplido";
    const pie = cumplido ? `<button class="boton" id="btn-deseo-ok">${glifo("corazon")} Yay!</button>` : real ? `<button class="boton boton-fantasma" id="btn-deseo-luego">Later</button><button class="boton" id="btn-deseo-hecho">${glifo("check")} Done ♥</button>` : `<button class="boton" id="btn-deseo-ok">${glifo("corazon")} Okay!</button>`;
    container.innerHTML = `\n    <div class="primer-plano con-cuarto pp-deseo">\n      ${figuraPrimerPlano(cumplido ? "ojo_especial_euforico.png" : "ojo_especial_curioso.png", cumplido ? "boca_especial_euforico.png" : "boca_especial_curioso.png")}\n      <div class="pp-texto deseo-hoja papel">\n        <div class="pp-titulo">${cumplido ? "My wish came true!" : "Baozi's wish"}</div>\n        <div class="deseo-grande">“${esc(texto)}”</div>\n        ${!cumplido && meta ? `<div class="deseo-progreso">${Math.min(meta, progreso)} / ${meta}</div>` : ""}\n        <div class="deseo-nota">${cumplido ? "Thank you ♥ (+10 coins)" : real ? "A wish for real life. Tap Done when you did it ♥" : "It comes true by itself when you do it. +10 coins"}</div>\n        <div class="fila-botones">${pie}</div>\n      </div>\n    </div>`;
}

export function renderCarta(container, carta, {releer: releer = false, fecha: fecha = ""} = {}) {
    if (!carta) return;
    container.innerHTML = `\n    <div class="papel carta-papel ${releer ? "releida" : ""}">\n      <div class="sello-carta">${glifo("corazon", "x4")}</div>\n      <div class="carta-titulo">${esc(carta.titulo)}</div>\n      <div class="carta-texto" data-sin-nombre>${esc(carta.texto)}</div>\n      ${releer && fecha ? `<div class="carta-fecha">${esc(fecha)}</div>` : ""}\n      <button id="btn-continuar-carta" class="boton">${releer ? "Back" : "Continue"}</button>\n    </div>\n  `;
}

export function htmlEstiloCuaderno(estilo) {
    const op = (grupo, x, actual, muestra) => `<button class="op-estilo ${x.id === actual ? "puesto" : ""}" type="button" data-estilo-${grupo}="${x.id}" aria-pressed="${x.id === actual}"><i class="muestra-${grupo} muestra-${grupo}-${x.id}" ${muestra ? `style="background:${muestra}"` : ""}></i><span>${esc(x.nombre)}</span></button>`;
    return `\n    <div class="velo-estilo" id="velo-estilo">\n      <div class="papel cartel-estilo" role="dialog" aria-label="Notebook style">\n        <div class="titulo-estilo">NOTEBOOK STYLE</div>\n        <div class="fila-estilo"><span class="etiqueta-estilo">Pages</span><div class="ops-estilo">${HOJAS.map(x => op("hojas", x, estilo.hojas)).join("")}</div></div>\n        <div class="fila-estilo"><span class="etiqueta-estilo">Rings</span><div class="ops-estilo">${ANILLOS.map(x => op("anillos", x, estilo.anillos, x.color)).join("")}</div></div>\n        <div class="fila-estilo"><span class="etiqueta-estilo">Page color</span><div class="ops-estilo">${PAPELES_CUADERNO.map(x => op("papel", x, estilo.papel)).join("")}</div></div>\n        <div class="pie-estilo"><span>Pages you decorate keep their own paper.</span><button class="boton chico" id="btn-estilo-listo" type="button">${glifo("check")} Done</button></div>\n      </div>\n    </div>`;
}

export function renderCartas(container, cartas) {
    container.innerHTML = `\n    ${encabezado("Letters", "btn-volver-consulta")}\n    <div class="lista-journal lista-cartas">\n      <div class="fila-botones"><button class="boton chico boton-fantasma" id="btn-cartas-volver" type="button">${glifo("atras")} Diary</button></div>\n      <div class="subtitulo-lista">Letters</div>\n      ${cartas.length ? cartas.map(c => `<button class="fila-carta" type="button" data-leer-carta="${esc(c.id)}">\n                  <span class="fila-carta-sello">${glifo("corazon")}</span>\n                  <span class="fila-carta-titulo">${esc(c.titulo)}</span>\n                  ${c.fecha ? `<span class="fila-carta-fecha">${esc(c.fecha)}</span>` : ""}\n                </button>`).join("") : `<div class="vacio-suave">No letters yet.</div>`}\n    </div>`;
}

export function htmlClips({dia: dia, i: i = 0, total: total = 1, dur: dur = 0}) {
    const seg = Math.max(1, Math.round(dur / 1e3));
    return `\n    <div class="velo-estilo velo-clips" id="velo-clips">\n      <div class="papel cartel-clips" role="dialog" aria-label="Our videos">\n        <div class="titulo-estilo">${esc(fechaPolaroid(dia).toUpperCase())}${total > 1 ? ` · ${i + 1}/${total}` : ""} · ${seg}s</div>\n        <div class="clips-marco">\n          ${total > 1 ? `<button class="boton-icono flecha-clip" type="button" data-ir-clip="-1" aria-label="Previous video" ${i === 0 ? "disabled" : ""}>${glifo("izq")}</button>` : ""}\n          <video class="clip-video" playsinline loop controls></video>\n          ${total > 1 ? `<button class="boton-icono flecha-clip" type="button" data-ir-clip="1" aria-label="Next video" ${i === total - 1 ? "disabled" : ""}>${glifo("der")}</button>` : ""}\n        </div>\n        <div class="pie-estilo">\n          <button class="boton chico boton-fantasma" type="button" id="btn-clip-borrar">Delete</button>\n          <button class="boton chico boton-fantasma boton-galeria" type="button" id="btn-clip-galeria">Save to Photos</button>\n          <button class="boton chico" type="button" id="btn-clips-cerrar">${glifo("check")} Done</button>\n        </div>\n      </div>\n    </div>`;
}