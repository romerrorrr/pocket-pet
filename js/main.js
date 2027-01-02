import { explain } from "./togetherHow.js";
import { CuadernoJuegos, iconoMini, total as totalLogros } from "./minijuegos.js";
import { leerPisos } from "./torre.js";
import { RIVALES } from "./tejo.js";
import { PetState, estadoCara, especialPorEstado } from "./petState.js";

import * as Personaje from "./personaje.js";

import { iniciarJuego, Volante } from "./juego.js";

import { RegistroNPCs, RegistroLugares, LUGARES, NPCS, VECES_PARA_ENAMORADO, SELLOS_PROPIOS, MAX_LUGARES_DE_ELLA, ponerLugaresDeElla, lugarDeEllaValido, CIUDADES, ciudadDe } from "./mundo.js";

import * as storage from "./storage.js";

import { ejecutarItemMenu, ControladorVistas, MOTIVOS_ACCION_FALLIDA } from "./gameController.js";

import * as R from "./render.js";

import { confirmar, informar, pedirNota } from "./avisos.js";
import * as Recordatorios from "./recordatorios.js";

import * as FotoDia from "./fotoDia.js";

import { abrirLibro, cerrarLibro, libroAbierto, renderEscribirLibro } from "./libro.js";

import * as Sensores from "./sensores.js";

import { vibrar } from "./actuadores.js";

import * as Sonido from "./sonido.js";

import * as Musica from "./musica.js";

import { Diario, claveDelDia, claveDelDiaLogico, fechaLegible, ANIMOS, preguntaDelDia } from "./diario.js";

import { cartaPendiente, cartaAtrasada, buscarCarta } from "./cartas.js";

import * as Camara from "./camara.js";

import { abrirLente } from "./lente.js";

import * as Final from "./final.js";

import * as Director from "./director.js";

import { escribir, conNombre } from "./dialogo.js";

import { arte } from "./arte.js";

import { prepararAvisoGirar } from "./girar.js";

import { FINAL, FECHAS, DESEOS_PROPIOS, MUDANZA } from "./config.js";

import { Deseos } from "./deseos.js";

import { ponerRecuerdos } from "./decoEspacios.js";

import { crearPieza, posicionEnMapa, dentroDelDibujo, ponerCuarto, reencenderVelitas } from "./pieza.js";

import * as Clima from "./clima.js";

import { climaDe, ponerClimaAfuera } from "./climaAfuera.js";

import { RegistroAmigos, LUGARES_SECRETOS, lugarCercano, progresoDe, registrarAccesoriosExtra } from "./amigos.js";

import { Tienda, porId as productoTienda } from "./tienda.js";

import { leerRecord } from "./juego.js";

import { NuestroCuarto, catalogo as catalogoNuestro, abrirNuestroCuarto, MUEBLES_TIENDA } from "./nuestroCuarto.js";

import { NC_ITEMS, NC_ESTILOS } from "./nuestroCatalogo.js";

import { iniciarPesca, soltarPeces, leerRecordPesca, PECES, pecesConHistorial, PECES_HD, pezDelDia, encargosDelDia, cuentaPara, PREMIO_PEZ_DEL_DIA, premiosEspeciales, reproducirCaptura, pezPorId, esPezRegistrable, esBasura, momentoDelDia as momentoDePesca, estacionDe, pistaDe, notaDe, ORDEN_CANAS, ORDEN_LUGARES, disponible as pezDisponible } from "./pesca.js";

import { iniciarTorre, leerRecordTorre } from "./torre.js";

import { Restaurante, abrirRestaurante, RECETAS as RECETAS_REST } from "./restaurante.js";

import { iniciarFaroles, leerRecordFaroles } from "./faroles.js";

import { iniciarBar, resumenBar, Escuela } from "./bar.js";

import { abrirPrevia } from "./previa.js";

import { abrirMascota } from "./mascotaVista.js";

import { Retos } from "./retos.js";

import { iniciarTejo, leerRecordTejo } from "./tejo.js";

import { iniciarRana, leerRecordRana } from "./rana.js";

import * as Galeria from "./galeria.js";
import * as ExportarFotos from "./exportarFotos.js";

import * as Clips from "./clips.js";

import * as Grabacion from "./grabacion.js";

import * as Donde from "./dondeEstuvimos.js";

import * as MapaDia from "./mapaDia.js";

import * as Corcho from "./corchoReal.js";

import { crearVisor, separarPuntos } from "./visorMapa.js";

import * as Fechas from "./fechas.js";

import * as Fiestas from "./fiestas.js";

import { celebracion, fechaFiesta, recuerdos } from "./medianoche.js";
import * as FiestaCo from "./fiesta_co.js";

import { Jardin, PLANTAS as PLANTAS_JARDIN, SEMILLAS_DE_REGALO } from "./jardin.js";

import { abrirDecorar } from "./decorar.js";

import { limpiarCuaderno } from "./estiloDiario.js";

import { Palabras, PALABRAS, decirEnVoz, hayVoz } from "./palabras.js";

import { paint as paintTogether, drawing as leerDibujo, monthTogether } from "./togetherLogic.js";
import { MASCOTAS, PRECIO_PIEL } from "./mascotas.js";
import { Together } from "./together.js";
import { PreguntasPareja, RESPUESTAS_QUIEN, MAX_NOTA } from "./preguntas.js";

import { tieneSticker, srcStickerLugar, cuantosTiene, TOTAL_ALBUM } from "./album.js";

import { resumenDelMes, abrirLibrito, mesDe, mesAnterior, nombreDelMes } from "./nuestroMes.js";

const NOMBRE_POR_DEFECTO = "friend";

const DURACION_ESPECIAL_MS = 3e3;

const DURACION_FEEDBACK_MS = 1600;

const COOLDOWN_ESPECIAL_ESTADO_MS = 3e4;

const COMIDA_REL = [ "comida/comida_manzana.png", "comida/comida_naranja.png", "comida/comida_grillo1.png", "comida/comida_grillo2.png", "comida/comida_grillo3.png" ];

const screenEl = document.getElementById("screen");

const marcoEl = document.querySelector(".marco-manito");

const VISTAS_SIN_MARGEN = new Set([ "intro", "escribir", "pasos", "deseo", "juegos", "pesca", "mudanza", "elegir", "huevo", "nombre", "feedback", "cara", "encuentro", "carta", "final", "lente", "heladera", "mapa", "sello", "postal", "consulta", "mapadia", "torre", "bar", "tejo", "rana", "fechas", "jardin", "decorar", "palabra", "mes", "sobremes", "restaurante", "faroles", "pregunta", "fiesta" ]);

const veloEl = document.getElementById("velo-transicion");

const DURACION_VELO_MS = 130;

const VISTAS_EN_VERTICAL = new Set([ "final" ]);

function actualizarMarco() {
    if (!marcoEl) return;
    marcoEl.classList.add("pantalla-completa");
    document.body.classList.toggle("permite-vertical", VISTAS_EN_VERTICAL.has(controller.vista));
}

let restaurandoBackup = false;

let together = null;
let receivedTogether = new Set();
// Entries of the Together book this save already has (see togetherLink.js), and the drawing on the easel.
let libroTogether = new Set(), dibujoTogether = null, visitaTogether = null;
const DIBUJO = "dibujo_juntos";
function aplicarLibro(libro) {
    if (!mascota || !tienda || restaurandoBackup) return;
    let nuevas = 0, entran = 0;
    for (const [clave, e] of Object.entries(libro || {})) {
        if (libroTogether.has(clave) || !e) continue;
        libroTogether.add(clave);
        nuevas++;
        const antes = tienda.monedas;
        if (e.item) recibirRegalo(e); else tienda.monedas = Math.max(0, tienda.monedas + (Number.isSafeInteger(e.coins) ? e.coins : 0));
        entran += Math.max(0, tienda.monedas - antes);
    }
    if (!nuevas) return;
    guardarTodo();
    mostrarMonedas(entran);
}
const pielDeRegalo = (id, piel) => piel && MASCOTAS[id]?.pieles.some((p, i) => p.id === piel && i) && !tienda.mascotitas.esRegalo(id, piel) ? piel : null;
// What the other one already has becomes its price in coins: a present is never lost.
function recibirRegalo({item, piel, price}) {
    const c = productoTienda(item), tope = Number.isSafeInteger(price) ? Math.max(0, price) : 0;
    if (!c || c.noSeVende) { tienda.monedas += tope; return; }
    const suPiel = c.tipo === "mascota" ? pielDeRegalo(item, piel) : null;
    if (c.tipo === "comida") tienda.darComida(item); else if (c.tipo === "semilla") tienda.darSemillas(c.planta);
    else if (tienda.tiene(item)) tienda.monedas += Math.min(tope, c.precio);
    else {
        tienda.compradas.add(item);
        if (c.tipo === "decoracion") tienda.recibirDeco(item, [...amigos.decoraciones(), ...tienda.decoraciones()]);
    }
    if (suPiel) {
        if (tienda.mascotitas.tienePiel(item, suPiel)) tienda.monedas += Math.min(tope, PRECIO_PIEL);
        else { tienda.mascotitas.ficha(item).pieles.push(suPiel); tienda.mascotitas.ponerPiel(item, suPiel); }
    }
    tienda.vistas.add(item);
}
const isoDia = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
// The framed drawing hangs on the wall in Our Room: only the frame, without the easel.
function cuadroColgado() {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = 36; c.height = 28;
    for (const [x, y, w, h, q] of [[0,0,36,28,"#2a1418"],[1,1,34,26,"#c88c4c"],[1,1,34,1,"#f0c484"],[1,1,1,26,"#f0c484"],[1,26,34,1,"#8a5430"],[34,2,1,25,"#8a5430"]]) { g.fillStyle = q; g.fillRect(x, y, w, h); }
    paintTogether(g, dibujoTogether, 2, 2);
    return c.toDataURL();
}
function outfitTogether(look) {
    return Object.fromEntries(Personaje.ZONAS.map(([slot])=>[slot,look?.[slot]])
        .filter(([,id])=>typeof id==="string" && /^[a-zA-Z0-9_]{1,65}$/.test(id) && !(id in Object.prototype)));
}
const apiTogether = {
    sound: tipo => Sonido.sonar(tipo),
    badge: () => marcarPestanaTogether(),
    notice: text => {if (controller.vista==="cara") decir(text,4000)},
    answer: day => preguntasReg.respondida(day),
    memory: day => diario.entradaDe(day)?.texto || "",
    steps: day => diario.entradaDe(day)?.pasos || 0,
    photos: day => [FotoDia.de(day)?.dataUrl,...Camara.fotosDelDia(day).filter(f=>f.tipo!=="final").map(f=>f.dataUrl)]
        .filter(src=>typeof src==="string" && /^data:image\/(png|webp|jpeg);base64,/i.test(src)),
    records: () => ({snack:leerRecord(),pesca:leerRecordPesca(),torre:leerRecordTorre(),tejo:leerRecordTejo(),
        rana:leerRecordRana(),faroles:leerRecordFaroles(),bar:escuelaBar.sabidos().length}),
    look: () => ({who:Personaje.actual(),outfit:outfitTogether(Personaje.ropaDe())}),
    portrait: (root,d,love,asleep) => {
        if(!Personaje.IDS.includes(d.who))return;
        const sprite=document.createElement("span");
        sprite.className="tg-portrait";
        sprite.innerHTML=Personaje.conRopa(outfitTogether(d.outfit),d.who,()=>
            R.spriteCara(asleep?"ojo_dormida.png":love?"ojo_especial_enamorado.png":"ojo_base_energia_alta.png",asleep?"boca_dormida.png":love?"boca_especial_enamorado.png":"boca_base_feliz.png",false,"",{quien:d.who,pose:"sentado"}));
        root.append(sprite);
    },
    claimed: id => receivedTogether.has(id),
    claim: (id,item) => {
        if(restaurandoBackup||receivedTogether.has(id)||!["arepa","longjing","osmanto"].includes(item)||
            !together.link.mail.some(x=>!x.mine&&x.id===id&&["gift","visit"].includes(x.data.type)&&x.data.item===item))throw Error("gift");
        if(!tienda.darComida(item))throw Error("gift");
        receivedTogether.add(id);
        if(!guardarTodo()){
            receivedTogether.delete(id);
            tienda.usarComida(item);
            guardarTodo();
            throw Error("storage");
        }
    },
    coins: () => tienda.monedas,
    book: aplicarLibro,
    buzz: ms => vibrar(ms),
    name: quien => Personaje.nombre(Personaje.IDS.includes(quien) ? quien : Personaje.actual()),
    rain: () => Clima.llueve(Clima.tipo()),
    tell: (titulo,texto) => informar(titulo,texto),
    thing: (id,piel) => {
        const c=productoTienda(id);
        if(!c||c.noSeVende)return null;
        const suya=c.tipo==="mascota"?pielDeRegalo(id,piel):null;
        return {name:c.nombre,price:tienda.precioDe(c)+(suya?PRECIO_PIEL:0),html:R.vistaTienda({...c,...suya?{piel:suya}:{}},Personaje.IDS.find(q=>q!==Personaje.actual())),
            where:{comida:"It’s in your fridge.",semilla:"Plant it on the balcony.",accesorio:"It’s in your closet.",decoracion:"It’s with your decorations.",cuarto:"Move in from the shop, whenever you like.",mascota:"It’s waiting in your collection.",cana:"Take it fishing.",sticker:"Find it in the camera."}[c.tipo]||"It’s ready in Our Room."};
    },
    owns: (id,piel) => {
        const c=productoTienda(id);
        return !!c&&!["comida","semilla"].includes(c.tipo)&&tienda.tiene(id)&&(c.tipo!=="mascota"||!pielDeRegalo(id,piel)||tienda.mascotitas.tienePiel(id,piel));
    },
    shop: () => screenEl.querySelector('.cuaderno-pestanas [data-pestana="shop"]')?.click(),
    preview: id => verPrevia(id,()=>together.render()),
    dates: () => todasLasFechas().map(f=>({name:f.nombre,days:Fechas.diasHasta(f),day:isoDia(Fechas.proximaVez(f))})).sort((a,b)=>a.days-b.days),
    bloom: () => {
        for(let k=0;k<3;k++){
            const d=new Date;d.setDate(d.getDate()-k);
            const f=todasLasFechas().find(f=>["aniversario","boda"].includes(f.tipo)&&Fechas.diasHasta(f,d)===0);
            if(f)return f.nombre;
        }
        return "";
    },
    framed: () => dibujoTogether&&tienda.tiene(DIBUJO)&&tienda.estaPuesta(DIBUJO)?dibujoTogether.c.join()+dibujoTogether.p:"",
    frame: async d => {
        const ids=()=>[...amigos.decoraciones(),...tienda.decoraciones()];
        if(!d){
            if(tienda.estaPuesta(DIBUJO))tienda.alternarDeco(DIBUJO,ids());
        }else{
            const suyas=decosDelCuarto(),quita=tienda.reemplazaDeco(DIBUJO,suyas.map(x=>x.id)).map(id=>suyas.find(x=>x.id===id)?.nombre||id);
            if(quita.length&&!(tienda.tiene(DIBUJO)&&tienda.estaPuesta(DIBUJO))&&
                !await confirmar("Put it in your room?",`${quita.join(", ")} will go into storage in this room. Nothing will be lost.`,{aceptar:"Frame it",imagen:arte("tienda/deco_dibujo_juntos_muestra.png")}))return;
            dibujoTogether=d;
            if(!tienda.tiene(DIBUJO)){tienda.compradas.add(DIBUJO);tienda.vistas.add(DIBUJO);tienda.recibirDeco(DIBUJO,ids())}
            if(!tienda.estaPuesta(DIBUJO))tienda.alternarDeco(DIBUJO,ids());
            Sonido.sonar("guardado");
        }
        guardarTodo();
    },
    months: mes => {
        if(mes&&resumenDe(mes)){abrirMes(mes,"together");return}
        resetSubvistas();
        subDe="colecciones";verMeses=mesesDeTogether=true;
        controller.abrirConsulta("colecciones");
        renderVistaActual();
    },
    room: () => talVezTogether()
};
// Together in the room: hearts that were sent while you were away, and what a visit left on the floor.
function talVezTogether() {
    if(!together||controller.vista!=="cara"||!mascota||finalOcupado())return;
    const {hearts,visit}=together.inRoom;
    visitaTogether=visit;
    if(!hearts||visita||document.hidden)return;
    together.shownInRoom("h");
    const capa=document.createElement("div");
    capa.className="tg-roomhearts";capa.setAttribute("aria-hidden","true");
    const n=movimientoReducido()?1:Math.min(14,6+hearts*2);
    for(let i=0;i<n;i++){
        const c=document.createElement("img");
        c.src=arte("ui/together/corazon.png");c.alt="";
        c.style.left=8+i*61%84+"%";c.style.animationDelay=i*170+"ms";
        capa.append(c);
    }
    document.getElementById("app").append(capa);
    setTimeout(()=>capa.remove(),6000);
    Sonido.sonar("mimo");vibrar([20,60,20]);
    if(!mascota.dormida)decir(hearts===1?"Someone is thinking of you ♥":`${hearts} hearts for you! Someone is thinking of you ♥`,5000);
}
function movimientoReducido() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }
async function verVisita() {
    const x=visitaTogether;
    if(!x)return;
    const quien=apiTogether.name(x.data.who),item=["arepa","longjing","osmanto"].includes(x.data.item)?x.data.item:"",c=item&&productoTienda(item);
    Sonido.sonar("hallazgo");
    if(!await informar(`${quien} came by ♥`,c?`They knocked, looked around your room and left you this: ${c.nombre}.`:"They only wanted to give you a hug. There are paw prints all over the floor.",{aceptar:c?"Keep it":"Hug back",imagen:arte(c?c.arte:"ui/together/corazon.png")}))return;
    try{if(c&&!receivedTogether.has(x.id))apiTogether.claim(x.id,item)}catch{}
    together.shownInRoom("v");visitaTogether=null;
    if(!c)together.post("heart").catch(()=>{});
    decir(c?"It smells so good! ♥":"I sent a hug back ♥",3000);
}
function preguntaDeEstaNoche(clave) {
    return preguntasReg.deLaNoche(clave,together?.question(clave));
}


function guardarTodo() {
    if (restaurandoBackup || !mascota) return false;
    const guardado = storage.guardar(mascota, npcsReg, lugaresReg, diario, cartasEntregadas, {
        final: Final.estadoParaGuardar(),
        personaje: Personaje.actual(),
        amigos: amigos.aObjeto(),
        tienda: tienda.aObjeto(),
        deseos: deseos.aObjeto(),
        pesca: pescaReg,
        mudanza: mudanza,
        lugaresPropios: lugaresDeElla,
        fechasPropias: fechasDeElla,
        jardin: jardin.aObjeto(),
        cuaderno: estiloCuaderno,
        palabras: palabras.aObjeto(),
        preguntas: preguntasReg.aObjeto(),
        ...(receivedTogether.size?{receivedTogether:[...receivedTogether]}:{}),
        ...(libroTogether.size?{libroTogether:[...libroTogether]}:{}),
        ...(dibujoTogether?{dibujoTogether}:{}),
        meses: mesesReg,
        restaurante: restauranteReg.aObjeto(),
        bar: escuelaBar.aObjeto(),
        retos: retos.aObjeto(),
        juegos,
        fiestaCo: FiestaCo.aObjeto(),
        nuestroCuarto: nuestroReg.aObjeto()
    });
    if (guardado && avisoSinGuardar) {
        avisoSinGuardar = 0;
        if (controller.vista === "cara") decir("All saved again ♥", 4e3);
    }
    return guardado;
}

const REPETIR_SIN_GUARDAR_MS = 15 * 60 * 1e3;

let avisoSinGuardar = 0;

// Si el teléfono no tiene espacio, se dice en un momento tranquilo y se ofrece la copia de seguridad.
async function talVezAvisarSinGuardar(ahora = Date.now()) {
    if (!storage.progresoSinGuardar() || restaurandoBackup || document.hidden) return;
    if (!momentoTranquiloParaActualizar() || document.querySelector("dialog[open]")) return;
    if (avisoSinGuardar && ahora - avisoSinGuardar < REPETIR_SIN_GUARDAR_MS) return;
    avisoSinGuardar = ahora;
    const si = await confirmar("I couldn't save", "This phone may be out of space, so today's progress could be lost if you close me. Save a backup now, then free up some space.", {aceptar: "Save backup", cancelar: "Later"});
    if (!si) return;
    conTransicion(() => {
        controller.abrirConsulta("ajustes");
        renderVistaActual();
        document.getElementById("btn-exportar-backup")?.scrollIntoView({block: "center"});
    });
}

const SW_BUSCAR_CADA_MS = 6 * 60 * 60 * 1e3;

const SW_APLICAR_TRAS_MS = 30 * 60 * 1e3;
const SW_PRECARGAR_CADA_MS = 30 * 60 * 1e3;
// Borrar el caché de la versión anterior solo cuando la app ya abrió con calma.
const SW_LIMPIAR_TRAS_MS = 15e3;

function momentoTranquiloParaActualizar() {
    return !!mascota && controller.vista === "cara" && !lenteAbierto && !finalOcupado() && !Final.secuenciaEnCurso();
}

function registrarServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!location.protocol.startsWith("http")) return;
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js", {
            updateViaCache: "none"
        }).then(reg => {
            if (!reg) return;
            let ultimaBusqueda = Date.now();
            let guardadaDesde = 0;
            let pedimosActivar = false;
            let ultimaPrecarga = null;
            let diaPrecarga = null;
            const precargarFechas = (forzar = false) => {
                const activo = navigator.serviceWorker.controller;
                if (!activo || navigator.onLine === false || document.hidden) return;
                const ahora = Date.now(), dia = claveDelDia();
                if (!forzar && dia === diaPrecarga && ultimaPrecarga !== null && ahora - ultimaPrecarga < SW_PRECARGAR_CADA_MS) return;
                try {
                    activo.postMessage({tipo: "precargar_fechas"});
                    ultimaPrecarga = ahora;
                    diaPrecarga = dia;
                } catch (e) {}
            };
            precargarFechas(true);
            setTimeout(() => navigator.serviceWorker.controller?.postMessage({tipo: "limpiar_viejos"}), SW_LIMPIAR_TRAS_MS);
            window.addEventListener("online", () => precargarFechas(true));
            // También si se deja el juego abierto al cambiar de día.
            setInterval(() => precargarFechas(), SW_PRECARGAR_CADA_MS);
            const recargar = () => {
                if (pedimosActivar === "recargando") return;
                pedimosActivar = "recargando";
                location.reload();
            };
            navigator.serviceWorker.addEventListener("controllerchange", () => {
                if (pedimosActivar) recargar();
                else precargarFechas(true);
            });
            document.addEventListener("visibilitychange", () => {
                if (document.visibilityState === "hidden") {
                    guardadaDesde = Date.now();
                    return;
                }
                precargarFechas();
                const largaPausa = guardadaDesde && Date.now() - guardadaDesde >= SW_APLICAR_TRAS_MS;
                guardadaDesde = 0;
                if (reg.waiting && largaPausa && !pedimosActivar && momentoTranquiloParaActualizar()) {
                    if (!guardarTodo()) return;
                    pedimosActivar = true;
                    try { reg.waiting.postMessage({tipo: "activar"}); } catch (e) { pedimosActivar = false; }
                    setTimeout(() => { if (pedimosActivar === true && reg.waiting) pedimosActivar = false; }, 15e3);
                    return;
                }
                if (Date.now() - ultimaBusqueda >= SW_BUSCAR_CADA_MS) {
                    ultimaBusqueda = Date.now();
                    reg.update().catch(() => {});
                }
            });
        }).catch(() => {});
    });
}

function conTransicion(fn) {
    if (!veloEl) {
        fn();
        return;
    }
    veloEl.classList.add("activo");
    clearTimeout(conTransicion._guardia);
    conTransicion._guardia = setTimeout(() => veloEl.classList.remove("activo"), 1500);
    setTimeout(() => {
        try {
            fn();
        } finally {
            requestAnimationFrame(() => veloEl.classList.remove("activo"));
        }
    }, DURACION_VELO_MS);
}

function sinZoom() {
    // El juego mantiene su escala normal; no interceptamos desplazamientos internos ni el teclado.
    for (const ev of [ "gesturestart", "gesturechange", "gestureend" ]) document.addEventListener(ev, e => e.preventDefault(), {
        passive: false
    });
    const vv = window.visualViewport;
    const meta = document.querySelector('meta[name="viewport"]');
    if (!meta) return;
    const original = meta.getAttribute("content");
    let pendientes = [], restaurarMeta = null, intentoZoom = false;
    const escribiendo = () => {
        const el = document.activeElement;
        return el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    };
    const ajustar = () => {
        if (document.hidden || escribiendo()) return;
        // iOS puede dejar el documento desplazado al cerrar el teclado o reabrir en horizontal.
        // Nunca modificamos el scroll de las listas, menús o del diario.
        const raiz = document.scrollingElement;
        if (window.scrollX || window.scrollY || raiz && (raiz.scrollTop || raiz.scrollLeft)) {
            window.scrollTo(0, 0);
        }
        if (vv && vv.scale <= 1.02) intentoZoom = false;
        if (vv && vv.scale > 1.02 && !intentoZoom && restaurarMeta === null) {
            intentoZoom = true;
            meta.setAttribute("content", original + ", minimum-scale=1");
            restaurarMeta = setTimeout(() => {
                meta.setAttribute("content", original);
                restaurarMeta = null;
            }, 300);
        }
    };
    const recuperar = () => {
        for (const id of pendientes) clearTimeout(id);
        // Safari puede comunicar la orientación antes de estabilizar la ventana.
        pendientes = [ 0, 120, 400, 800 ].map(ms => setTimeout(ajustar, ms));
    };
    const reabrir = () => { intentoZoom = false; recuperar(); };
    window.addEventListener("pageshow", reabrir);
    window.addEventListener("orientationchange", reabrir);
    window.addEventListener("resize", recuperar);
    document.addEventListener("focusout", recuperar);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reabrir(); });
    if (vv) {
        vv.addEventListener("resize", recuperar);
        vv.addEventListener("scroll", recuperar);
    }
    recuperar();
}

sinZoom();

let mascota, npcsReg, lugaresReg, diario;

let amigos = new RegistroAmigos;

let tienda = new Tienda;

let nuestroReg = new NuestroCuarto;

let deseos = Deseos.desdeObjeto(null, DESEOS_PROPIOS);

let jardin = new Jardin;

let estiloCuaderno = limpiarCuaderno(null);

let palabras = new Palabras;

let preguntasReg = new PreguntasPareja;

let preguntaAbierta = null;

let restauranteReg = new Restaurante;

let escuelaBar = new Escuela;

let retos = new Retos;
let juegos = new CuadernoJuegos();
let paginaJuegos = "";

let restaurante = null;

let mesesReg = {
    entregados: []
};

const cargarMeses = d => ({
    entregados: (d && Array.isArray(d.entregados) ? d.entregados : []).filter(m => typeof m === "string" && /^\d{4}-\d{2}$/.test(m))
});

let mudanza = {
    estado: "no",
    desde: 0
};

function cargarMudanza(datos) {
    mudanza = {
        estado: "no",
        desde: 0
    };
    if (datos && [ "no", "llega", "vive" ].includes(datos.estado)) mudanza = {
        estado: datos.estado,
        desde: Number.isFinite(datos.desde) ? datos.desde : 0
    };
}

let pescaReg = {
    libro: {},
    pecera: [],
    grande: {}
};

const PECES_DE_PECERA = new Set([ "dorado", "koi", "koi_dorado", "koi_porcelana", "ryukin_cobre", "medaka_azul", "ascua", "lucero", "ciruela", "eclipse", "perla_celeste" ]);

function cargarPesca(datos) {
    pescaReg = {
        libro: {},
        pecera: [],
        grande: {}
    };
    if (!datos || typeof datos !== "object") return;
    for (const [id, cm] of Object.entries(datos.grande || {})) if (esPezRegistrable(id) && Number.isFinite(cm) && cm > 0) pescaReg.grande[id] = Math.round(cm);
    for (const [id, n] of Object.entries(datos.libro || {})) if (esPezRegistrable(id) && Number.isFinite(n) && n > 0) pescaReg.libro[id] = Math.floor(n);
    pescaReg.pecera = (datos.pecera || []).filter(id => PECES_DE_PECERA.has(id)).slice(-4);
    pescaReg.vistos = {};
    if (datos.vistos && typeof datos.vistos === "object") {
        for (const id of Object.keys(datos.vistos)) if (esPezRegistrable(id)) pescaReg.vistos[id] = 1;
    } else for (const id of Object.keys(pescaReg.libro)) pescaReg.vistos[id] = 1;
    if (datos.miticos && typeof datos.miticos === "object") {
        pescaReg.miticos = {};
        for (const l of ORDEN_LUGARES) if (Number.isFinite(datos.miticos[l])) pescaReg.miticos[l] = datos.miticos[l];
    }
    for (const p of PECES) if (p.mitico && !p.celestial && pescaReg.libro[p.id] && !(pescaReg.miticos && pescaReg.miticos[p.lugar])) pescaReg.miticos = {
        ...pescaReg.miticos || {},
        [p.lugar]: Date.now()
    };
    pescaReg.espera = {};
    for (const p of PECES) {
        const n = datos.espera?.[p.id];
        if (p.celestial && !pescaReg.libro[p.id] && Number.isSafeInteger(n) && n > 0) pescaReg.espera[p.id] = Math.min(180,n);
    }
    pescaReg.intentos = {};
    for(const l of ORDEN_LUGARES) if(Number.isFinite(datos.intentos?.[l])) pescaReg.intentos[l]=datos.intentos[l];
    const d = datos.dia;
    if (d && typeof d === "object" && typeof d.fecha === "string") {
        pescaReg.dia = {
            fecha: d.fecha
        };
        for (const l of ORDEN_LUGARES) {
            const x = d[l] || {};
            pescaReg.dia[l] = {
                prog: [ 0, 1, 2 ].map(i => Math.max(0, Math.floor(Number((x.prog || [])[i]) || 0))),
                hecho: [ 0, 1, 2 ].map(i => !!(x.hecho || [])[i]),
                pez: !!x.pez
            };
        }
    }
}

function diaDePesca() {
    const hoy = claveDelDia();
    if (!pescaReg.dia || pescaReg.dia.fecha !== hoy) {
        pescaReg.dia = {
            fecha: hoy
        };
        for (const l of ORDEN_LUGARES) pescaReg.dia[l] = {
            prog: [ 0, 0, 0 ],
            hecho: [ false, false, false ],
            pez: false
        };
    }
    return pescaReg.dia;
}

function delDiaPesca(lugar) {
    const d = diaDePesca();
    const x = d[lugar];
    return {
        pez: pezDelDia(d.fecha, lugar),
        pagado: x.pez,
        encargos: encargosDelDia(d.fecha, lugar).map((e, i) => ({
            ...e,
            prog: Math.min(e.n, x.prog[i]),
            hecho: x.hecho[i]
        }))
    };
}

registrarAccesoriosExtra(() => tienda.accesorios());

let lugaresDeElla = [];

function cargarLugaresDeElla(datos) {
    lugaresDeElla = (Array.isArray(datos) ? datos : []).map(lugarDeEllaValido).filter(Boolean).slice(0, MAX_LUGARES_DE_ELLA);
    ponerLugaresDeElla(lugaresDeElla);
}

let fechasDeElla = [];

function cargarFechasDeElla(datos) {
    fechasDeElla = (Array.isArray(datos) ? datos : []).map(Fechas.fechaValida).filter(Boolean).slice(0, Fechas.MAX_FECHAS);
}

const todasLasFechas = () => [ ...Fechas.fechasDeConfig(FECHAS), ...fechaDelCompromiso(), ...fechasDeElla ];

function fechaDelCompromiso() {
    const si = Final.dijoQueSi() && Final.fechaDelSi();
    if (!si) return [];
    const d = new Date(si);
    return [ {
        id: "compromiso",
        nombre: "Our engagement",
        mes: d.getMonth() + 1,
        dia: d.getDate(),
        anio: d.getFullYear(),
        tipo: "aniversario",
        fija: true
    } ];
}

const bodaEsHoy = () => Fechas.bodaEsHoy(fechasDeElla);

let cartasEntregadas = [];

let cartaActual = null;

let cartaReleida = false;

let verCartas = false;

let verAlbum = false;

let verMeses = false;
let mesesDeTogether = false;

let verCalendario = false;

let cal = {
    mes: null,
    filtro: "todo",
    marcado: null
};

let anclaDiario = null;

let recienElegida = null;

const controller = new ControladorVistas;

let guardadoAuto;

let encuentro = null;

let minijuego = null;

let lenteAbierto = null;

let especialActiva = null;

let especialHastaMs = 0;

let proximoEspecialPermitidoMs = 0;

let pieza = null;

let globoTemporal = "";

let timeoutGlobo = null;

let visita = null;

let proximaConsultaVisitaMs = Date.now() + 4e4;

let proximoClimaMs = Date.now() + 3e3;

let ultimaPosicion = null;

let mapaSeleccion = null;

let proximaLecturaLugaresMs = 0;

let timeoutBlink = null;

let saludoPendiente = "";

const CLAVE_ULTIMA_VISTA = "baozi_ultima_vista";

function ultimaVista() {
    try {
        return Number(localStorage.getItem(CLAVE_ULTIMA_VISTA)) || 0;
    } catch (e) {
        return 0;
    }
}

function marcarVista() {
    try {
        localStorage.setItem(CLAVE_ULTIMA_VISTA, String(Date.now()));
    } catch (e) {}
}

let permisoMotionEstado = Sensores.motionRequierePermiso() ? "unknown" : Sensores.motionDisponible() ? "granted" : "unnecessary";

let volanteJuego = null;

let detenerMotionMinijuego = null;

function diaEspecialHoy(ahora = new Date) {
    try {
        const p = proximaFecha(ahora);
        if (p && p.dias === 0) return true;
        const si = Final.dijoQueSi() && Final.fechaDelSi();
        return !!si && claveDelDia(new Date(si)) === claveDelDia(ahora);
    } catch (e) {
        return false;
    }
}

function proximaFecha(ahora = new Date) {
    return Fechas.proxima(todasLasFechas(), ahora);
}

const CLAVE_PEDIDO_DIARIO = "baozi_pedido_diario";

function esHoraDeEscribir(h = (new Date).getHours()) {
    return h >= 19 || h < 3;
}

const HORA_PASOS = 18;

const CLAVE_PASOS_LUEGO = "baozi_pasos_luego";

const MAX_PASOS_DIA = 8e4;

const MS_PASOS_LUEGO = 36e5;

let preguntaPasos = null;

function diaParaPreguntarPasos(ahora = new Date) {
    if (!diario) return null;
    const hoy = claveDelDia(ahora);
    if (ahora.getHours() >= HORA_PASOS) return diario.pasosAnotados(hoy) ? null : {
        clave: hoy,
        cuando: "today"
    };
    const ayer = claveDelDia(new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() - 1));
    return diario.entradaDe(ayer) && !diario.pasosAnotados(ayer) ? {
        clave: ayer,
        cuando: "yesterday"
    } : null;
}

function diaDeLaTarjetaPasos(ahora = new Date) {
    return diaParaPreguntarPasos(ahora) || {
        clave: claveDelDia(ahora),
        cuando: "today"
    };
}

function pasosDeLaTarjeta() {
    if (!diario) return null;
    const d = diaDeLaTarjetaPasos();
    const e = diario.entradaDe(d.clave);
    return {
        cuando: d.cuando,
        anotados: diario.pasosAnotados(d.clave),
        pasos: e ? e.pasos : 0
    };
}

function talVezPreguntarPasos() {
    const now = new Date();
    if (fechaFiesta(now).eve || (fechaFiesta(now).jan && now.getHours() === 0 && now.getMinutes() < 15)) return false;
    if (!mascota || !diario || controller.vista !== "cara" || visita || !puedeComentar()) return false;
    if ([ "armado", "pedido", "en_curso" ].includes(Final.fase())) return false;
    const dia = diaParaPreguntarPasos();
    if (!dia) return false;
    try {
        const luego = JSON.parse(localStorage.getItem(CLAVE_PASOS_LUEGO) || "null");
        if (luego && luego.clave === dia.clave && Date.now() < luego.hasta) return false;
    } catch (e) {
        return false;
    }
    abrirPreguntaPasos(dia);
    return true;
}

function abrirPreguntaPasos(dia, {volverA: volverA = "cara"} = {}) {
    if (dia.cuando === "today") diario.hoy();
    preguntaPasos = {
        ...dia,
        volverA: volverA
    };
    Sonido.sonar("tocar");
    conTransicion(() => {
        controller.vista = "pasos";
        renderVistaActual();
    });
}

function wirePreguntaPasos() {
    const p = preguntaPasos;
    const input = document.getElementById("input-pasos");
    const nota = document.getElementById("pasos-nota");
    const salir = () => {
        preguntaPasos = null;
        if (p.volverA === "diario") abrirCuaderno("diary"); else conTransicion(irACasa);
    };
    input.addEventListener("input", () => {
        const limpio = input.value.replace(/[^0-9]/g, "").slice(0, 6);
        if (limpio !== input.value) input.value = limpio;
    });
    input.addEventListener("keydown", ev => {
        if (ev.key === "Enter") document.getElementById("btn-pasos-guardar").click();
    });
    document.getElementById("btn-pasos-luego").addEventListener("click", () => {
        try {
            localStorage.setItem(CLAVE_PASOS_LUEGO, JSON.stringify({
                clave: p.clave,
                hasta: Date.now() + MS_PASOS_LUEGO
            }));
        } catch (e) {}
        salir();
    });
    document.getElementById("btn-pasos-guardar").addEventListener("click", () => {
        const n = Number(input.value.replace(/[^0-9]/g, ""));
        if (!input.value || !Number.isFinite(n)) {
            nota.textContent = "Write the number of steps ♥";
            input.focus();
            return;
        }
        if (n > MAX_PASOS_DIA) {
            nota.textContent = `${n.toLocaleString("en-US")}?! That's too many for one day. Check it again?`;
            input.focus();
            return;
        }
        input.blur();
        guardarPasosAnotados(p, n);
    });
}

function guardarPasosAnotados(p, n) {
    const nuevos = diario.anotarPasosDelDia(p.clave, n);
    let hito = false;
    if (nuevos > 0) hito = mascota.registrarPasos(nuevos, Date.now(), {
        anotados: true
    });
    if (hito) diario.anotarHito(`${mascota.pasosTotales.toLocaleString("en-US")} steps`);
    const e = diario.entradaDe(p.clave);
    const delDia = e ? e.pasos : n;
    eventoAmigos({
        ...estadoParaAmigos(),
        pasosHoy: Math.max(diario.hoy().pasos, delDia)
    }, {
        sinVisita: true
    });
    const monedas = tienda.ganarPorPasos(p.clave, delDia);
    eventoDeseo({
        tipo: "pasos",
        pasos: delDia,
        hoy: p.clave === claveDelDia()
    });
    if(guardarTodo()) together?.auto("steps",{day:p.clave,n:delDia});
    if (monedas) setTimeout(() => mostrarMonedas(monedas), 500);
    preguntaPasos = null;
    vibrar([ 20, 40, 20 ]);
    Sonido.sonar(nuevos > 0 ? "hito" : "tocar");
    const titulo = `${Math.max(n, delDia).toLocaleString("en-US")} steps!`;
    const sub = n >= 8e3 ? "We walked so much together!" : n >= 3e3 ? "Thank you for walking with me ♥" : "Every step counts ♥";
    controller.vista = "feedback";
    conTransicion(() => R.renderFeedback(screenEl, titulo, {
        icono: "pie",
        sub: sub
    }));
    setTimeout(() => {
        if (controller.vista !== "feedback") return;
        if (mostrarCartaSiCorresponde({
            pasosTotales: mascota.pasosTotales
        })) return;
        if (p.volverA === "diario") abrirCuaderno("diary"); else conTransicion(irACasa);
    }, DURACION_FEEDBACK_MS + 300);
}

function talVezPedirDiario() {
    if (!mascota || !diario || controller.vista !== "cara" || mascota.dormida || !puedeComentar()) return;
    if (!esHoraDeEscribir() || diario.hoyEscrito()) return;
    const clave = claveDelDiaLogico();
    try {
        if (localStorage.getItem(CLAVE_PEDIDO_DIARIO) === clave) return;
        localStorage.setItem(CLAVE_PEDIDO_DIARIO, clave);
    } catch (e) {
        return;
    }
    decir(`How was your day, ${mascota.nombre}? Tell me in the notebook ♥`, 6e3);
}

const CLAVE_AVISO_BACKUP = "baozi_aviso_backup";

const SEMANA_MS = 7 * 864e5;

const CLAVE_AVISO_BACKUP_SI = "baozi_aviso_backup_si";

function talVezAvisarBackup(ahora = Date.now()) {
    if (!mascota || controller.vista !== "cara" || visita || !puedeComentar() || finalOcupado()) return false;
    const hora = new Date(ahora).getHours();
    if (hora < 10 || hora >= 22) return false;
    const si = Final.dijoQueSi() && Final.fechaDelSi();
    if (si && ahora - si > 4 * 36e5 && (storage.ultimoBackup() || 0) < si) {
        const hoy = claveDelDia(new Date(ahora));
        try {
            if (localStorage.getItem(CLAVE_AVISO_BACKUP_SI) === hoy) return false;
            localStorage.setItem(CLAVE_AVISO_BACKUP_SI, hoy);
        } catch (e) {
            return false;
        }
        const hayVideo = !!(Final.estadoParaGuardar().videoDelSi || (Final.estadoParaGuardar().videos || []).length);
        if (hayVideo) decirDos("Let's keep our video safe ♥ It's at the top of the diary: Save to Photos.", "And a backup too: Notebook → Settings → Save backup ♥", 7e3, 7e3); else decir("Let's keep that day safe ♥ Notebook → Settings → Save backup", 7e3);
        return true;
    }
    const desde = storage.ultimoBackup() || mascota.creadoEn || ahora;
    if (ahora - desde < SEMANA_MS) return false;
    try {
        if (ahora - (Number(localStorage.getItem(CLAVE_AVISO_BACKUP)) || 0) < SEMANA_MS) return false;
        localStorage.setItem(CLAVE_AVISO_BACKUP, String(ahora));
    } catch (e) {
        return false;
    }
    decir("Psst… let's save a backup of me? Notebook → Settings → Save backup ♥", 7e3);
    return true;
}

function nombrarTextos(raiz) {
    if (!Personaje.esMantou() || !raiz) return;
    const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const cambiar = [];
    while (recorrido.nextNode()) {
        const n = recorrido.currentNode;
        if (/\bBaozi\b/.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest("[data-sin-nombre]"))) cambiar.push(n);
    }
    for (const n of cambiar) n.nodeValue = Personaje.conNombre(n.nodeValue);
}

if (typeof MutationObserver !== "undefined" && screenEl) {
    new MutationObserver(() => nombrarTextos(screenEl)).observe(screenEl, {
        childList: true,
        subtree: true,
        characterData: true
    });
}

function arrancar() {
    actualizarFondoPorHora();
    Sonido.despertarConPrimerToque();
    registrarServiceWorker();
    storage.pedirAlmacenamientoPersistente();
    const fotosListas = Camara.precargarFotos();
    fotosListasPromesa = fotosListas;
    Corcho.precargar();
    FotoDia.precargar().then(() => {
        if (controller.vista === "consulta" && controller.consultaActual === "diary") renderVistaActual();
    });
    MapaDia.precargarMapas().then(() => {
        if (controller.vista === "consulta" && controller.consultaActual === "diary") renderVistaActual();
    });
    Clips.precargar().then(n => {
        if (n && controller.vista === "consulta" && controller.consultaActual === "diary") renderVistaActual();
    });
    fotosListas.then(() => {
        if (controller.vista === "consulta" && controller.consultaActual === "diary") renderVistaActual();
    });
    Final.iniciar({
        pantalla: screenEl,
        datos: () => ({
            mascota: mascota,
            diario: diario,
            lugaresReg: lugaresReg,
            npcsReg: npcsReg
        }),
        prepararVista: prepararVista,
        abrirLente: opts => abrirLenteEnPantalla(opts),
        volverACasa: () => conTransicion(irACasa),
        abrirDirector: () => conTransicion(abrirDirector),
        abrirPin: opts => conTransicion(() => abrirPin(opts)),
        guardarTodo: guardarTodo,
        estadoPieza: estadoPieza
    });
    FiestaCo.iniciar({
        pantalla: screenEl,
        prepararVista: prepararVista,
        volverACasa: () => conTransicion(irACasa),
        tienda: () => tienda,
        diario: () => diario,
        companero: () => mudanza && mudanza.estado === "vive" ? companeroId() : null,
        decir: decir,
        decirDos: decirDos,
        decirYa: decirYa,
        companeroFesteja: companeroFesteja,
        guardarTodo: guardarTodo,
        puedeContar: () => puedeContarFiesta() && !finalEnMarcha() && !medianoche.active(),
        vista: () => controller.vista,
        nombreDeEl: () => FINAL.nombreDeEl || "",
        lanzarCorazones: n => {
            const caja = screenEl.querySelector(".caja-cara");
            if (caja) for (let i = 0; i < n; i++) setTimeout(() => lanzarCorazon(caja), i * 160);
        }
    });
    Personaje.ponerAccesorioDeFiesta(FiestaCo.accesorioDelDia());
    const guardado = storage.cargar();
    guardadoAuto = new storage.GuardadoAutomatico;
    if (guardado) {
        ({mascota: mascota, npcs: npcsReg, lugares: lugaresReg, diario: diario, cartasEntregadas: cartasEntregadas} = guardado);
        cargarLugaresDeElla(guardado.extras && guardado.extras.lugaresPropios);
        cargarFechasDeElla(guardado.extras && guardado.extras.fechasPropias);
        Final.restaurarDesdeGuardado(guardado.extras && guardado.extras.final);
        Personaje.restaurar(guardado.extras && guardado.extras.personaje);
        tienda = Tienda.desdeObjeto(guardado.extras && guardado.extras.tienda);
        soltarPeces(Date.now(), tienda.todoDesbloqueado);
        aplicarCuarto();
        deseos = Deseos.desdeObjeto(guardado.extras && guardado.extras.deseos, DESEOS_PROPIOS);
        cargarPesca(guardado.extras && guardado.extras.pesca);
        cargarMudanza(guardado.extras && guardado.extras.mudanza);
        cargarAmigos(guardado.extras && guardado.extras.amigos);
        tienda.recuerdoDelHilo(pescaReg.libro, amigos.decoraciones());
        jardin = Jardin.desdeObjeto(guardado.extras && guardado.extras.jardin);
        estiloCuaderno = limpiarCuaderno(guardado.extras && guardado.extras.cuaderno);
        palabras = Palabras.desdeObjeto(guardado.extras && guardado.extras.palabras);
        if(Array.isArray(guardado.extras?.receivedTogether)) receivedTogether=new Set(guardado.extras.receivedTogether.filter(id=>typeof id==="string"&&/^[a-f0-9]{32}$/.test(id)));
        libroTogether = new Set((Array.isArray(guardado.extras?.libroTogether) ? guardado.extras.libroTogether : []).filter(k => typeof k === "string" && /^[srb][a-f0-9]{32}$/.test(k)));
        dibujoTogether = leerDibujo(guardado.extras?.dibujoTogether);
        preguntasReg = PreguntasPareja.desdeObjeto(guardado.extras && guardado.extras.preguntas);
        mesesReg = cargarMeses(guardado.extras && guardado.extras.meses);
        restauranteReg = Restaurante.desdeObjeto(guardado.extras && guardado.extras.restaurante);
        escuelaBar = Escuela.desdeObjeto(guardado.extras && guardado.extras.bar);
        retos = Retos.desdeObjeto(guardado.extras && guardado.extras.retos);
        juegos = new CuadernoJuegos(guardado.extras?.juegos);
        FiestaCo.desdeObjeto(guardado.extras && guardado.extras.fiestaCo);
        nuestroReg = NuestroCuarto.desdeObjeto(guardado.extras && guardado.extras.nuestroCuarto);
        if (restauranteReg.reembolso) {
            tienda.monedas += restauranteReg.reembolso;
            restauranteReg.reembolso = 0;
        }
        const vista = ultimaVista() || Number(guardado.guardadoEn) || Date.now();
        const horasSinVerla = (Date.now() - Math.max(mascota.ultimaInteraccion || 0, vista)) / 36e5;
        const velada = Fiestas.esVeladaDeAnioNuevo();
        mascota.actualizarTiempo(Date.now(), {
            suenioAuto: ![ "pedido", "en_curso" ].includes(Final.fase()) && !velada
        });
        if (!velada) mascota.revisarSuenioAutomatico(Date.now());
        mascota.decaerRasgosPorDias(Date.now());
        cuidarParaElFinal();
        programarProximoParpadeo();
        if (Final.hayQueRetomar()) {
            Promise.race([ fotosListas, new Promise(r => setTimeout(r, 2500)) ]).then(() => Final.pantallaRetomar());
            return;
        }
        const laExtrano = horasSinVerla >= 18 && !mascota.dormida && !mascota.enferma && !Final.fotoPedida() && !finalOcupado();
        const hora = (new Date).getHours();
        const saludoHora = hora >= 5 && hora < 11 ? `Good morning, ${mascota.nombre}!` : hora >= 22 || hora < 4 ? `Still up, ${mascota.nombre}?` : `Hi, ${mascota.nombre}!`;
        saludoPendiente = laExtrano ? "You're back… I missed you!" : mascota.nombre ? saludoHora : "";
        setTimeout(() => {
            saludoPendiente = "";
            if (controller.vista === "cara") renderVistaActual();
        }, 4500);
        controller.irACara();
        renderVistaActual();
        if (laExtrano) mostrarEspecial("decepcionado", 2600, {
            nombre: "euforico",
            ms: 2400
        });
        if (Final.fotoPedida()) {
            setTimeout(() => conTransicion(() => Final.abrirPedido()), 900);
        }
        vigilarLugarFinal();
        setTimeout(() => revisarLugares(true), 2500);
    } else {
        diario = new Diario;
        cartasEntregadas = [];
        controller.vista = "elegir";
        renderVistaActual();
    }
}

const TOQUES_PARA_ECLOSIONAR = 3;

function wireHuevo() {
    let toques = 0;
    const pantalla = document.getElementById("pantalla-huevo");
    const huevo = document.getElementById("huevo");
    pantalla.addEventListener("click", () => {
        if (toques >= TOQUES_PARA_ECLOSIONAR) return;
        toques += 1;
        huevo.classList.remove("tiembla");
        void huevo.offsetWidth;
        huevo.classList.add("tiembla");
        huevo.dataset.grietas = String(toques);
        vibrar(25 * toques);
        Sonido.sonar("grieta");
        if (toques >= TOQUES_PARA_ECLOSIONAR) {
            pantalla.classList.add("eclosiona");
            Sonido.sonar("eclosion");
            setTimeout(() => {
                controller.vista = "nombre";
                renderVistaActual();
            }, 900);
        }
    });
}

function wireElegir() {
    const input = document.getElementById("input-restaurar-inicio");
    const mensajeEl = document.getElementById("mensaje-restaurar-inicio");
    if (input && mensajeEl) {
        input.addEventListener("change", () => {
            const archivo = input.files[0];
            input.value = "";
            if (!archivo) return;
            restaurarDesdeArchivo(archivo, (texto, clase = "") => {
                mensajeEl.textContent = texto;
                mensajeEl.className = `mensaje-backup ${clase}`;
            });
        });
    }
    for (const b of screenEl.querySelectorAll("[data-personaje]")) {
        b.addEventListener("click", () => {
            Personaje.elegir(b.dataset.personaje);
            Sonido.sonar("tocar");
            b.classList.add("elegida");
            setTimeout(() => {
                conTransicion(() => abrirTutorial(() => {
                    controller.vista = "huevo";
                    renderVistaActual();
                }));
            }, 350);
        });
    }
}

function abrirTutorial(alTerminar) {
    let i = 0;
    const mostrar = () => {
        controller.vista = "tutorial";
        screenEl.classList.add("sin-margen");
        R.renderTutorial(screenEl, i);
        const saltar = document.getElementById("tutorial-saltar");
        if (saltar) saltar.addEventListener("click", () => conTransicion(alTerminar));
        document.getElementById("tutorial-seguir").addEventListener("click", () => {
            Sonido.sonar("tocar");
            if (i >= R.TUTORIAL.length - 1) conTransicion(alTerminar); else {
                i += 1;
                mostrar();
            }
        });
    };
    mostrar();
}

function wireNombre() {
    const saludo = document.getElementById("nombre-saludo");
    escribir(saludo, `Hi!! I'm ${Personaje.nombre()}. What's your name?`);
    const input = document.getElementById("input-nombre");
    document.getElementById("btn-confirmar-nombre").addEventListener("click", confirmarNombre);
    input.addEventListener("keydown", e => {
        if (e.key === "Enter") confirmarNombre();
    });
    setTimeout(() => input.focus(), 300);
}

function confirmarNombre() {
    const input = document.getElementById("input-nombre");
    const nombre = (input.value || "").trim().slice(0, 12) || NOMBRE_POR_DEFECTO;
    mascota = new PetState(nombre, Date.now());
    npcsReg = new RegistroNPCs;
    lugaresReg = new RegistroLugares;
    tienda = new Tienda;
    // A new game starts clean: what the Together book already moved belongs to the old one.
    libroTogether = new Set(Object.keys(together?.link?.book || {}));
    dibujoTogether = null;
    aplicarCuarto();
    deseos = Deseos.desdeObjeto(null, DESEOS_PROPIOS);
    cargarPesca(null);
    cargarMudanza(null);
    cargarAmigos(null);
    jardin = new Jardin;
    estiloCuaderno = limpiarCuaderno(null);
    palabras = new Palabras;
    preguntasReg = new PreguntasPareja;
    mesesReg = cargarMeses(null);
    restauranteReg = new Restaurante;
    cargarLugaresDeElla(null);
    cargarFechasDeElla(null);
    diario = diario || new Diario;
    cartasEntregadas = [];
    guardarTodo();
    Sonido.sonar("guardado");
    saludoPendiente = `Nice to meet you, ${nombre}!`;
    setTimeout(() => {
        saludoPendiente = "";
        if (controller.vista === "cara") renderVistaActual();
    }, 5e3);
    conTransicion(() => {
        controller.irACara();
        renderVistaActual();
        programarProximoParpadeo();
    });
}

function prepararVista(nombre) {
    if (medianoche.active() && controller.vista !== nombre) medianoche.stop();
    if (lenteAbierto && nombre !== "lente") cerrarLente();
    if (nombre !== "fiesta") FiestaCo.cerrar();
    controller.vista = nombre;
    actualizarMarco();
    screenEl.classList.toggle("sin-margen", VISTAS_SIN_MARGEN.has(nombre));
}

function irACasa() {
    if (lenteAbierto) cerrarLente();
    FiestaCo.cerrar();
    if (minijuego) {
        const m = minijuego;
        minijuego = null;
        m.detener();
    }
    if (pesca) {
        const q = pesca;
        pesca = null;
        q.destruir();
    }
    if (juegoTele) {
        const j = juegoTele;
        juegoTele = null;
        j.destruir();
    }
    if (restaurante) {
        const r = restaurante;
        restaurante = null;
        r.destruir();
    }
    controller.irACara();
    renderVistaActual();
    if (deseos.celebrar) setTimeout(celebrarDeseo, 700);
}

function musicaDeFondo() {
    const est = Musica.estacionActual();
    const enCasa = controller.vista === "cara" && !finalOcupado() && Sonido.sonidoHabilitado() && !(mascota && mascota.dormida);
    const sonando = Musica.escenaSonando();
    const esRadio = Musica.esEstacion(sonando);
    if (enCasa && est && (!sonando || esRadio && sonando !== est.id)) Musica.tocar(est.id); else if (esRadio && (!enCasa || !est)) Musica.detener(.8);
}

function renderVistaActual() {
    if (libroAbierto() && !(controller.vista === "consulta" && controller.consultaActual === "diary")) cerrarLibro();
    musicaDeFondo();
    sonidoDelClima();
    actualizarMarco();
    screenEl.classList.toggle("sin-margen", VISTAS_SIN_MARGEN.has(controller.vista));
    switch (controller.vista) {
      case "escribir":
        abrirEscribir();
        break;

      case "decorar":
        if (decorando) abrirDecorarDia(decorando.clave, decorando.estilo, false); else irACasa();
        break;

      case "palabra":
        renderPalabraActual();
        break;

      case "pregunta":
        renderPreguntaActual();
        break;

      case "mes":
        renderMesActual();
        break;

      case "sobremes":
        renderSobreMesActual();
        break;

      case "elegir":
        R.renderElegir(screenEl, {
            cargaFallida: storage.estadoDeCarga().fallida
        });
        wireElegir();
        break;

      case "huevo":
        R.renderHuevo(screenEl);
        wireHuevo();
        break;

      case "nombre":
        R.renderNombre(screenEl);
        wireNombre();
        break;

      case "cara":
        if (pieza && pieza.vivo()) pieza.refrescar(); else pieza = crearPieza(screenEl, {
            estado: estadoPieza,
            alTocar: tocarObjeto,
            alRayo: alRayo
        });
        talVezTogether();
        break;

      case "heladera":
        R.renderHeladera(screenEl, Object.keys(tienda.comida).map(id => productoTienda(id)).filter(Boolean).map(c => ({
            id: c.id,
            arte: c.arte,
            nombre: c.nombre,
            n: tienda.cantidadComida(c.id),
            manana: !tienda.puedeUsarHoy(c.id)
        })));
        wireHeladera();
        break;

      case "mapa":
        renderMapaActual();
        break;

      case "jardin":
        renderJardinActual();
        break;

      case "mapadia":
        renderMapaDiaActual();
        break;

      case "fechas":
        renderFechasActual();
        break;

      case "consulta":
        renderConsulta();
        break;

      case "encuentro":
        renderEncuentro();
        break;

      case "mudanza":
        R.renderMudanza(screenEl, {
            quien: companeroId(),
            texto: MUDANZA.llegada
        });
        wireMudanza();
        break;

      case "juegos":
        R.renderJuegos(screenEl, {
            recordSnack: leerRecord(),
            recordPesca: leerRecordPesca(),
            recordTorre: leerRecordTorre(),
            recordTejo: leerRecordTejo(),
            recordRana: leerRecordRana(),
            recordFaroles: leerRecordFaroles(),
            cocteles: resumenBar(escuelaBar),
            retos: retos.deHoy(claveDelDia()),
            libro: pecesConHistorial(pescaReg.libro).map(p => ({
                id: p.id,
                hd: PECES_HD.has(p.id),
                mitico: !!p.mitico,
                nombre: p.nombre,
                lugar: p.lugar,
                rareza: p.rareza,
                pista: pistaDe(p),
                grande: pescaReg.grande[p.id] || 0,
                n: pescaReg.libro[p.id] || 0
            })),
            primeras: Object.fromEntries([ "snack", "pesca", "torre", "bar", "tejo", "rana", "faroles" ].map(j => [ j, tienda.primeraDelDia(j) ]))
        });
        document.getElementById("btn-juego-snack").addEventListener("click", () => conTransicion(iniciarMinijuego));
        document.getElementById("btn-juego-pesca").addEventListener("click", () => conTransicion(iniciarPescaJuego));
        document.getElementById("btn-juego-torre").addEventListener("click", () => conTransicion(() => iniciarJuegoTele("torre")));
        document.getElementById("btn-juego-bar").addEventListener("click", () => conTransicion(() => iniciarJuegoTele("bar")));
        document.getElementById("btn-juego-tejo").addEventListener("click", () => conTransicion(() => iniciarJuegoTele("tejo")));
        document.getElementById("btn-juego-rana").addEventListener("click", () => conTransicion(() => iniciarJuegoTele("rana")));
        document.getElementById("btn-juego-faroles").addEventListener("click", () => conTransicion(() => iniciarJuegoTele("faroles")));
        for (const b of screenEl.querySelectorAll("[data-reto]")) b.addEventListener("click", () => document.getElementById(`btn-juego-${b.dataset.reto}`).click());
        document.getElementById("btn-volver-juegos").addEventListener("click", () => conTransicion(irACasa));
        break;

      case "deseo":
        {
            const d = deseos.actual();
            if (!d) {
                controller.vista = "cara";
                renderVistaActual();
                break;
            }
            R.renderDeseo(screenEl, {
                texto: d.texto,
                real: !!d.real,
                estado: deseos.estado,
                progreso: deseos.progreso,
                meta: d.meta || 0
            });
            wireDeseo();
            break;
        }

      case "pasos":
        if (!preguntaPasos) {
            controller.vista = "cara";
            renderVistaActual();
            break;
        }
        R.renderPreguntaPasos(screenEl, {
            clave: preguntaPasos.clave,
            cuando: preguntaPasos.cuando,
            contados: (diario.entradaDe(preguntaPasos.clave) || {
                pasos: 0
            }).pasos,
            anotados: (diario.entradaDe(preguntaPasos.clave) || {}).pasosAnotados ?? null
        });
        wirePreguntaPasos();
        break;

      case "carta":
        if (cartaReleida) {
            R.renderCarta(screenEl, cartaActual, {
                releer: true,
                fecha: fechaDeCarta(cartaActual && cartaActual.id)
            });
            document.getElementById("btn-continuar-carta").addEventListener("click", () => {
                Sonido.sonar("tocar");
                conTransicion(() => {
                    cartaActual = null;
                    cartaReleida = false;
                    controller.abrirConsulta("diary");
                    controller.vista = "consulta";
                    renderVistaActual();
                });
            });
            break;
        }
        R.renderCarta(screenEl, cartaActual);
        document.getElementById("btn-continuar-carta").addEventListener("click", () => {
            Musica.detener();
            conTransicion(() => {
                cartaActual = null;
                irACasa();
            });
        });
        break;

      case "director":
        abrirDirector();
        break;

      case "restaurante":
        if (!restaurante) abrirElRestaurante();
        break;

      case "minijuego":
      case "pesca":
      case "torre":
      case "bar":
      case "tejo":
      case "rana":
      case "faroles":
      case "lente":
      case "final":
      case "intro":
        break;
    }
}

const MESES_CORTOS = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" ];

function fechaCorta(ms) {
    const f = new Date(ms);
    return `${MESES_CORTOS[f.getMonth()]} ${f.getDate()}`;
}

const COOLDOWN_MIMO_MS = 6e4;

let proximoMimoConEfectoMs = 0;

let toquesReloj = [];

let proximaRevisionFecha = 0, fechaEnCuarto = false;
function estadoPieza() {
    const relojFecha = performance.now();
    if (relojFecha >= proximaRevisionFecha) {
        fechaEnCuarto = diaEspecialHoy();
        proximaRevisionFecha = relojFecha + 1000;
    }
    const estado = estadoCara(mascota);
    const fotoPedida = Final.fotoPedida();
    const [ojos, boca] = R.archivosCara(mascota, estado, {
        especialActiva: especialActiva,
        fotoPedida: fotoPedida
    });
    const dormido = mascota.dormida && !fotoPedida;
    const globo = globoTemporal ? {
        texto: globoTemporal,
        rosa: false
    } : R.globoCara(mascota, {
        fotoPedida: fotoPedida,
        saludo: saludoPendiente
    });
    return {
        momento: momentoActual || "dia",
        dormido: dormido,
        farol: !dormido,
        sonido: Sonido.sonidoHabilitado() && !!Musica.estacionActual(),
        ojos: ojos,
        boca: boca,
        parpadea: !dormido && !especialActiva && !fotoPedida && (estado.tipo === "base" || estado.tipo === "aburrido"),
        quieto: fotoPedida || mascota.enferma || finalOcupado(),
        recuerdos: [ ...lugaresReg.desbloqueados ],
        pines: LUGARES.filter(l => lugaresReg.desbloqueados.has(l.id) && dentroDelDibujo(l.lat, l.lon)).map(l => ({
            lat: l.lat,
            lon: l.lon,
            color: l.color
        })),
        dia: (new Date).getDate(),
        anillo: Final.dijoQueSi(),
        cuarto: tienda.cuarto || "depto",
        mascota: tienda.mascota || null,
        mascotaPiel: tienda.mascota ? tienda.mascotitas.piel(tienda.mascota) : null,
        mascotaBrilla: !!tienda.mascota && tienda.mascotitas.brilla(tienda.mascota),
        mascotaCuidar: !dormido && !fotoPedida && !finalOcupado(),
        avisos: fotoPedida ? [] : [ ...new Set([ ...dormido ? [] : R.necesidades(mascota).map(n => n.objeto).filter(Boolean), ...esHoraDeEscribir() && diario && !diario.hoyEscrito() ? [ "mesita" ] : [], ...puedeComentar() && !finalEnMarcha() && !palabras.vioLaDeHoy(claveDelDia()) ? [ "calendario" ] : [], ...visita && visita.regalo ? [ "ventana" ] : [], ...puedeComentar() && !finalEnMarcha() && (jardin.hayCosecha(claveDelDia()) || jardin.quiereAgua(claveDelDia()) && (new Date).getHours() >= 8) ? [ "ventana" ] : [], ...puedeComentar() && ![ "armado", "pedido", "en_curso" ].includes(Final.fase()) && tienda.nuevas().length ? [ "mesita" ] : [] ]) ],
        npc: visita ? visita.npc.id : null,
        decoraciones: (ponerRecuerdos(lugaresReg.desbloqueados.size), tienda.decosVisibles([ ...amigos.decoraciones(), ...tienda.decoraciones() ])),
        deseo: deseos.estado === "nuevo" && !fotoPedida && !finalEnMarcha() && !enCalma("deseo") ? "nuevo" : null,
        peluche: Personaje.IDS.find(q => q !== Personaje.actual()) || "baozi",
        pecera: tienda.tiene("pecera") ? pescaReg.pecera : [],
        companero: mudanza.estado === "vive" ? {
            quien: companeroId(),
            valija: Date.now() - mudanza.desde < 3 * 864e5
        } : null,
        globoCompanero: globoCompanero,
        fotoAnillo: Final.dijoQueSi() ? fotoDelAnillo() : null,
        dibujo: dibujoTogether,
        huellas: !!visitaTogether && !finalOcupado(),
        clima: Clima.tipo(),
        temperatura: Clima.temperatura(),
        diaEspecial: fechaEnCuarto,
        velitas: Fiestas.esNocheDeVelitas(),
        fiestas: Fiestas.estadoFiestas(),
        fiestaCo: FiestaCo.estadoParaPieza(),
        jardin: jardin.estados(claveDelDia()),
        globo: globo.texto,
        globoRosa: globo.rosa
    };
}

function fotoDelAnillo() {
    const finales = Camara.todasLasFotos().filter(f => f.tipo === "final" && f.dataUrl);
    return finales.length ? finales[finales.length - 1].dataUrl : null;
}

let hablandoHasta = 0;

const estaHablando = () => Date.now() < hablandoHasta;

function decir(texto, ms = 2600) {
    hablandoHasta = Math.max(hablandoHasta, Date.now() + ms);
    globoTemporal = Personaje.conNombre(texto);
    clearTimeout(timeoutGlobo);
    timeoutGlobo = setTimeout(() => {
        globoTemporal = "";
        if (controller.vista === "cara") renderVistaActual();
    }, ms);
    if (controller.vista === "cara") renderVistaActual();
}

function tocarObjeto(id) {
    if (!mascota) return;
    switch (id) {
      case "baozi":
        tocarBaozi();
        break;

      case "companero":
        tocarCompanero();
        break;

      case "mascota":
        Sonido.sonar("mimo");
        vibrar(12);
        if (tienda.mascota) {
            const q = tienda.mascotitas, r = q.cuidar(tienda.mascota, "mimo");
            const n = (r.deseado ? 5 : 0) + ({
                3: 20,
                4: 30
            }[r.subio] || 0);
            if (n) tienda.ganar("mascota", n);
            if (r.subio) decir(`${q.nombre(tienda.mascota)} loves you more every day! ♥ ${r.subio} of 5`, 4e3); else if (r.deseado) decir(`${q.nombre(tienda.mascota)} just wanted a cuddle ♥ +5 coins`, 3500);
            guardarTodo();
        }
        break;

      case "mascota_jardin":
        abrirJardinMascota(tienda.mascota);
        break;

      case "reloj":
        tocarReloj();
        break;

      case "heladera":
        Sonido.sonar("tocar");
        conTransicion(() => {
            prepararVista("heladera");
            renderVistaActual();
        });
        break;

      case "botiquin":
        manejarTapItem("medicine");
        break;

      case "balde":
        manejarTapItem("clean");
        break;

      case "farol":
        manejarTapItem("sleep");
        break;

      case "tele":
        manejarTapItem("play");
        break;

      case "camara":
        if (Final.fotoPedida()) manejarTapItem("lens"); else abrirMenuCamara();
        break;

      case "radio":
        {
            let est;
            if (!Sonido.sonidoHabilitado()) {
                Sonido.alternarSonido();
                est = Musica.estacionActual() || Musica.siguienteEstacion();
            } else est = Musica.siguienteEstacion();
            Sonido.sonar("tocar");
            musicaDeFondo();
            if (est && mascota && mascota.dormida) decir(`♪ ${est.nombre}… I'll play it when I wake up.`, 3200); else decir(est ? `♪ ${est.nombre} (${Musica.numeroDeEstacion(est)})` : "Radio off. Shh…", 3200);
            if (est) eventoDeseo({
                tipo: "radio",
                estacion: est.id
            });
            break;
        }

      case "huellas":
        verVisita();
        break;

      case "mesita":
        Sonido.sonar("tocar");
        abrirCuaderno("diary");
        break;

      case "corcho":
        Sonido.sonar("tocar");
        abrirMapa();
        break;

      case "cartel":
        Sonido.sonar("tocar");
        conTransicion(abrirElRestaurante);
        break;

      case "calendario":
        Sonido.sonar("tocar");
        abrirPalabra();
        break;

      case "ventana":
        tocarVentana();
        break;

      default:
        FiestaCo.tocar(id);
    }
}

function tocarBaozi() {
    const caja = screenEl.querySelector(".caja-cara");
    if (Final.fotoPedida() && mascota) {
        if (mascota.dormida) {
            mascota.alternarDormir(Date.now());
            guardarTodo();
        }
        conTransicion(() => Final.abrirPedido());
        return;
    }
    if (!mascota) return;
    if (mascota.dormida) {
        suenoDeBaozi();
        return;
    }
    if (!finalEnMarcha() && FiestaCo.tocarBaozi()) return;
    const ahora = Date.now();
    if (!finalEnMarcha() && !enCalma("deseo") && deseos.actual()) {
        const d = deseos.actual();
        if (deseos.estado === "nuevo" || d.real && deseos.estado === "escuchado" && ahora - ultimaTarjetaDeseo > 10 * 6e4) {
            abrirDeseo();
            return;
        }
    }
    eventoDeseo({
        tipo: "mimo"
    });
    if (mudanza.estado === "vive" && Math.random() < .35) decirCompanero(MUDANZA.celoso || "Me too!", 2200);
    if (ahora >= proximoMimoConEfectoMs) {
        mascota.mimar(ahora);
        proximoMimoConEfectoMs = ahora + COOLDOWN_MIMO_MS;
        guardarTodo();
    }
    Sonido.sonar("mimo");
    vibrar(15);
    if (caja) lanzarCorazon(caja);
}

function tocarReloj() {
    const ahora = Date.now();
    toquesReloj = toquesReloj.filter(t => ahora - t < 3e3);
    toquesReloj.push(ahora);
    if (toquesReloj.length >= 5) {
        toquesReloj = [];
        conTransicion(abrirPin);
    }
}

function abrirMenuCamara() {
    const viejo = document.getElementById("menu-camara");
    if (viejo) {
        viejo.remove();
        return;
    }
    Sonido.sonar("tocar");
    const obj = document.getElementById("obj-camara");
    const r = obj ? obj.getBoundingClientRect() : {
        left: innerWidth / 2,
        right: innerWidth / 2,
        bottom: innerHeight / 3
    };
    const m = document.createElement("div");
    m.id = "menu-camara";
    m.className = "menu-camara";
    m.innerHTML = `<button class="boton chico" type="button" data-cam="lente">${R.glifo("camara")} Camera</button><button class="boton chico" type="button" data-cam="cuarto">✿ Room photo</button>`;
    document.getElementById("app").appendChild(m);
    const w = m.offsetWidth;
    m.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, (r.left + r.right) / 2 - w / 2))}px`;
    m.style.top = `${Math.min(innerHeight - m.offsetHeight - 8, r.bottom + 6)}px`;
    const cerrar = ev => {
        if (ev && m.contains(ev.target)) return;
        m.remove();
        document.removeEventListener("pointerdown", cerrar, true);
    };
    setTimeout(() => document.addEventListener("pointerdown", cerrar, true), 0);
    m.addEventListener("click", ev => {
        const b = ev.target.closest("[data-cam]");
        if (!b) return;
        cerrar();
        if (b.dataset.cam === "lente") manejarTapItem("lens"); else fotoDelCuarto();
    });
}

function fotoDelCuarto() {
    const url = pieza && pieza.vivo() && pieza.fotoDelDia ? pieza.fotoDelDia() : null;
    if (!url) {
        Sonido.sonar("no");
        return;
    }
    Sonido.sonar("obturador");
    vibrar(20);
    const flash = document.createElement("div");
    flash.className = "flash-camara";
    document.getElementById("app").appendChild(flash);
    setTimeout(() => flash.remove(), 700);
    FotoDia.guardar(claveDelDiaLogico(), url).then(() => {
        decir("Click! It's in today's page ♥", 3e3);
    });
}

function mostrarMonedas(n) {
    pintarReto();
    if (!n) return;
    const app = document.getElementById("app");
    if (!app) return;
    const el = document.createElement("div");
    el.className = "pop-monedas";
    el.setAttribute("aria-live", "polite");
    el.innerHTML = `<img src="${arte("tienda/moneda.png")}" alt="" draggable="false" /><span>+${n}</span>`;
    app.appendChild(el);
    Sonido.sonar("moneda");
    setTimeout(() => el.remove(), 2e3);
}

function ganarMonedas(fuente, cantidad) {
    if (!mascota) return 0;
    const n = tienda.ganar(fuente, cantidad);
    if (n) {
        guardarTodo();
        mostrarMonedas(n);
    }
    return n;
}

const finalEnMarcha = () => [ "armado", "pedido", "en_curso" ].includes(Final.fase());

const CALMA_MS = {
    deseo: 2 * 6e4,
    visita: 3.5 * 6e4
};

const enCalma = que => !!mascota && Date.now() - (mascota.creadoEn || 0) < CALMA_MS[que];

function contextoDeseos(ahora = new Date) {
    return {
        hora: ahora.getHours(),
        finDeSemana: ahora.getDay() === 0 || ahora.getDay() === 6,
        tieneRopa: amigos.accesorios().length + tienda.accesorios().length > 0,
        muchaRopa: new Set([ ...amigos.accesorios(), ...tienda.accesorios() ].map(a => Personaje.zonaDe(a))).size > 2,
        quedanLugares: !!lugaresReg && lugaresReg.pendientes().length > 0,
        tienePlantas: jardin.hayPlantas()
    };
}

function elegirDeseo() {
    if (!mascota) return;
    if (deseos.elegir(claveDelDia(), contextoDeseos())) guardarTodo();
}

function eventoDeseo(ev) {
    if (mascota) {
        const antes = JSON.stringify(amigos.misiones);
        eventoAmigos({
            tipo: "hacer",
            ev: {
                hora: (new Date).getHours(),
                ...ev
            }
        });
        if (JSON.stringify(amigos.misiones) !== antes) guardarTodo();
    }
    if (!mascota || enCalma("deseo")) return;
    elegirDeseo();
    const antes = deseos.progreso;
    if (deseos.evento({
        hora: (new Date).getHours(),
        ...ev
    })) cumplirDeseo(); else if (deseos.progreso !== antes) guardarTodo();
}

function cumplirDeseo() {
    tienda.ganar("deseo", 10);
    mascota.stats.felicidad = Math.min(100, mascota.stats.felicidad + 10);
    diario.anotarHito("A wish came true ♥");
    guardarTodo();
    if (controller.vista === "cara") celebrarDeseo();
}

function celebrarDeseo() {
    if (!deseos.celebrar || controller.vista !== "cara" || !mascota || mascota.dormida) return false;
    deseos.celebrar = false;
    guardarTodo();
    Sonido.sonar("hallazgo");
    vibrar([ 20, 40, 20 ]);
    mostrarEspecial("euforico", 3500);
    decir("My wish came true! Thank you ♥", 4200);
    setTimeout(() => mostrarMonedas(10), 400);
    return true;
}

let ultimaTarjetaDeseo = 0;

function abrirDeseo(desde = "cara") {
    const d = deseos.actual();
    if (!d) return;
    deseos.escuchar();
    ultimaTarjetaDeseo = Date.now();
    guardarTodo();
    Sonido.sonar("carta");
    conTransicion(() => {
        controller.vista = "deseo";
        vistaDeseoDesde = desde;
        renderVistaActual();
    });
}

let vistaDeseoDesde = "cara";

function wireDeseo() {
    const volver = () => {
        if (vistaDeseoDesde === "stats") {
            controller.abrirConsulta("stats");
            conTransicion(renderVistaActual);
        } else conTransicion(irACasa);
    };
    const ok = document.getElementById("btn-deseo-ok");
    if (ok) ok.addEventListener("click", volver);
    const luego = document.getElementById("btn-deseo-luego");
    if (luego) luego.addEventListener("click", volver);
    const hecho = document.getElementById("btn-deseo-hecho");
    if (hecho) {
        hecho.addEventListener("click", () => {
            if (deseos.hecho()) {
                tienda.ganar("deseo", 10);
                mascota.stats.felicidad = Math.min(100, mascota.stats.felicidad + 10);
                diario.anotarHito("A wish came true ♥");
                guardarTodo();
            }
            volver();
        });
    }
}

let formFecha = null;

let borrarFecha = null;

function abrirFechas() {
    formFecha = null;
    borrarFecha = null;
    conTransicion(() => {
        prepararVista("fechas");
        renderVistaActual();
    });
}

function cabezaDeFechas() {
    const p = proximaFecha();
    const cuenta = p ? p.dias === 0 ? `Today: ${p.nombre} ♥` : p.dias === 1 ? `Tomorrow: ${p.nombre}!` : `${p.dias} days until ${p.nombre}.` : "";
    const si = Final.dijoQueSi() && Final.fechaDelSi();
    if (si) return `Engaged since ${fechaCorta(si)} ♥${cuenta ? ` ${cuenta}` : ""}`;
    return cuenta || `Today is ${fechaCorta(Date.now())}.`;
}

function renderFechasActual() {
    const ahora = new Date;
    const filas = Fechas.ordenadas(todasLasFechas(), ahora).map(f => {
        const dias = Fechas.diasHasta(f, ahora);
        const veces = Fechas.vecesCumplidas(f, ahora);
        return {
            id: f.id,
            nombre: f.nombre,
            tipo: f.tipo,
            fija: !!f.fija,
            fecha: `${MESES_CORTOS[f.mes - 1]} ${f.dia}${f.anio != null ? `, ${f.anio}` : ""}${veces > 0 ? ` · ${veces} ${veces === 1 ? "year" : "years"}` : ""}`,
            falta: dias === 0 ? "Today! ♥" : dias === 1 ? "tomorrow" : `in ${dias} days`,
            hoy: dias === 0
        };
    });
    const tipos = Fechas.TIPOS_FECHA.filter(t => t !== "boda" || Final.dijoQueSi()).map(id => ({
        id: id,
        nombre: Fechas.NOMBRES_TIPO[id]
    }));
    R.renderFechas(screenEl, {
        cabeza: cabezaDeFechas(),
        filas: filas,
        form: formFecha,
        tipos: tipos,
        borrar: borrarFecha,
        puedeAgregar: fechasDeElla.length < Fechas.MAX_FECHAS,
        enamorado: Final.dijoQueSi()
    });
    wireFechas();
}

function wireFechas() {
    const $ = id => document.getElementById(id);
    if (!formFecha) {
        const lista = screenEl.querySelector(".lista-fechas");
        if (lista) {
            const especial = todasLasFechas().find(f => ["cumple", "aniversario", "boda"].includes(f.tipo) && Fechas.diasHasta(f) === 0);
            const fila = document.createElement("li");
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "boton chico";
            const saludo = especial?.tipo === "cumple" ? "Happy birthday" : especial ? "Happy anniversary" : "Thinking of you";
            if (especial) {
                const regalo = document.createElement("img");
                regalo.src = arte("fiesta/regalo_rojo.png");
                regalo.alt = "";
                regalo.height = 24;
                regalo.style.imageRendering = "pixelated";
                fila.append(regalo);
                if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) regalo.animate?.([{transform:"translateY(0)"},{transform:"translateY(-4px)"},{transform:"translateY(0)"}], {duration:600,iterations:2});
                boton.onclick = () => {
                    regalo.src = arte("fiesta/regalo_rojo_abierto.png");
                    boton.replaceWith(document.createTextNode(saludo + " ♥ " + (especial.tipo === "cumple" ? "A little wish for a year full of adventures together." : "Another page in our story together.")));
                    Sonido.sonar("tocar");
                };
                boton.textContent = "Open today's gift";
                fila.append(boton);
                lista.prepend(fila);
            }
            const nota = document.createElement("li");
            const archivo = document.createElement("input");
            archivo.type = "file";
            archivo.accept = ".txt,text/plain";
            archivo.hidden = true;
            const accion = (titulo, fn) => {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "boton chico";
                b.textContent = titulo;
                b.onclick = fn;
                nota.append(b, " ");
            };
            const prefijo = "Baozi & Mantou ♥\n";
            if (navigator.share) accion("Share a note", async () => {
                const texto = await pedirNota("Share a note", "Only this note will be shared.", saludo + " ♥");
                if (!texto) return;
                if (texto.length > 500) return informar("A little too long", "Please keep your note under 501 characters.");
                try { await navigator.share({text:texto}); }
                catch (e) { if (e.name !== "AbortError") informar("Something went wrong", "Couldn't share this note. Try again?"); }
            });
            accion("Send a letter", async () => {
                const texto = await pedirNota("Send a letter", "A little letter to open in Our dates.", saludo + " ♥", {aceptar:"Send"});
                if (!texto) return;
                if (texto.length > 500) return informar("A little too long", "Please use 500 characters or fewer.");
                try {
                    const file = new File([prefijo + texto], "Baozi-letter.txt", {type:"text/plain"});
                    if (navigator.canShare?.({files:[file]})) await navigator.share({files:[file]});
                    else {
                        const link = document.createElement("a");
                        link.href = URL.createObjectURL(file);
                        link.download = file.name;
                        link.click();
                        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
                    }
                } catch (e) { if (e.name !== "AbortError") informar("Something went wrong", "Couldn't send your letter. Try again?"); }
            });
            accion("Open letter", () => archivo.click());
            archivo.onchange = async () => {
                const file = archivo.files[0];
                archivo.value = "";
                if (!file) return;
                try {
                    if (file.size > 4096) throw Error();
                    const raw = await file.text();
                    const body = raw.slice(prefijo.length).trim();
                    if (!raw.startsWith(prefijo) || !body || body.length > 500) throw Error();
                    const carta = document.createElement("li");
                    carta.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;padding:8px";
                    carta.textContent = body + "\n";
                    const cerrar = document.createElement("button");
                    cerrar.className = "boton chico";
                    cerrar.textContent = "Close letter";
                    cerrar.onclick = () => carta.remove();
                    carta.append(cerrar);
                    lista.prepend(carta);
                    lista.scrollTop = 0;
                } catch { informar("Open a letter", "Choose a Baozi letter made with Send a letter."); }
            };
            nota.append(archivo);
            lista.append(nota);
        }
        $("btn-fechas-cerrar").addEventListener("click", () => conTransicion(irACasa));
        const agregar = $("btn-fecha-agregar");
        if (agregar) {
            agregar.addEventListener("click", () => {
                Sonido.sonar("tocar");
                const hoy = new Date;
                formFecha = {
                    nombre: "",
                    mes: hoy.getMonth() + 1,
                    dia: hoy.getDate(),
                    anio: null,
                    tipo: "aniversario"
                };
                borrarFecha = null;
                renderFechasActual();
            });
        }
        for (const b of screenEl.querySelectorAll("[data-borrar-fecha]")) {
            b.addEventListener("click", () => {
                const id = b.dataset.borrarFecha;
                if (borrarFecha !== id) {
                    borrarFecha = id;
                    Sonido.sonar("tocar");
                    renderFechasActual();
                    return;
                }
                fechasDeElla = fechasDeElla.filter(f => f.id !== id);
                borrarFecha = null;
                guardarTodo();
                Sonido.sonar("tocar");
                renderFechasActual();
            });
        }
        return;
    }
    const f = formFecha;
    const nombre = $("fecha-nombre");
    const leer = () => {
        f.nombre = nombre.value;
        f.mes = Number($("fecha-mes").value);
        f.dia = Number($("fecha-dia").value);
        f.anio = $("fecha-anio").value ? Number($("fecha-anio").value) : null;
    };
    for (const id of [ "fecha-nombre", "fecha-mes", "fecha-dia", "fecha-anio" ]) $(id).addEventListener("change", leer);
    nombre.addEventListener("input", leer);
    for (const b of screenEl.querySelectorAll("[data-tipo-fecha]")) {
        b.addEventListener("click", () => {
            leer();
            f.tipo = b.dataset.tipoFecha;
            Sonido.sonar("tocar");
            renderFechasActual();
        });
    }
    $("btn-fecha-cancelar").addEventListener("click", () => {
        formFecha = null;
        Sonido.sonar("tocar");
        renderFechasActual();
    });
    $("btn-fecha-guardar").addEventListener("click", () => {
        leer();
        const aviso = texto => {
            f.aviso = texto;
            f.error = true;
            Sonido.sonar("no");
            const el = $("aviso-fecha");
            if (el) {
                el.textContent = texto;
                el.classList.add("error");
            }
        };
        if (!f.nombre.trim()) {
            aviso("Give it a name ♥");
            nombre.focus();
            return;
        }
        const nueva = Fechas.fechaValida({
            nombre: f.nombre,
            mes: f.mes,
            dia: f.dia,
            anio: f.anio,
            tipo: f.tipo,
            id: `fecha_${Date.now().toString(36)}`
        });
        if (!nueva) {
            aviso(`${R.NOMBRE_MES(f.mes)} doesn't have a ${f.dia}${f.anio ? ` in ${f.anio}` : ""}.`);
            return;
        }
        nombre.blur();
        fechasDeElla = [ ...fechasDeElla, nueva ];
        formFecha = null;
        guardarTodo();
        Sonido.sonar("guardado");
        renderFechasActual();
    });
}

const companeroId = () => Personaje.IDS.find(q => q !== Personaje.actual()) || "baozi";

let globoCompanero = "";

let timeoutGloboComp = null;

let ultimaFraseComp = -1;

function decirCompanero(texto, ms = 3600) {
    globoCompanero = texto;
    clearTimeout(timeoutGloboComp);
    timeoutGloboComp = setTimeout(() => {
        globoCompanero = "";
    }, ms);
}

function talVezMudanza() {
    if (!mascota) return false;
    if (mudanza.estado === "no" && Final.dijoQueSi() && Final.fechaDelSi() && claveDelDia() > claveDelDia(new Date(Final.fechaDelSi()))) {
        mudanza.estado = "llega";
        guardarTodo();
    }
    if (mudanza.estado !== "llega" || controller.vista !== "cara" || visita || mascota.dormida || finalEnMarcha()) return false;
    Sonido.sonar("encuentro");
    vibrar([ 30, 80, 30 ]);
    conTransicion(() => {
        controller.vista = "mudanza";
        renderVistaActual();
    });
    return true;
}

function wireMudanza() {
    document.getElementById("btn-mudanza-si").addEventListener("click", () => {
        mudanza = {
            estado: "vive",
            desde: Date.now()
        };
        diario.anotarHito(`${Personaje.nombre(companeroId())} moved in ♥`);
        guardarTodo();
        Sonido.sonar("hallazgo");
        vibrar([ 20, 40, 20, 40, 20 ]);
        controller.vista = "feedback";
        conTransicion(() => R.renderFeedback(screenEl, MUDANZA.siSeQueda, {
            especial: "enamorado"
        }));
        setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS + 1600);
    });
}

function tocarCompanero() {
    if (mudanza.estado !== "vive" || !mascota) return;
    if (mascota.dormida) {
        decirCompanero("Zzz…", 1800);
        return;
    }
    const frases = (MUDANZA.frases || []).filter(f => typeof f === "string" && f.trim());
    if (!frases.length) return;
    let i = Math.floor(Math.random() * frases.length);
    if (frases.length > 1 && i === ultimaFraseComp) i = (i + 1) % frases.length;
    ultimaFraseComp = i;
    Sonido.sonar("mimo");
    vibrar(15);
    decirCompanero(frases[i], 4200);
}

function aplicarCuarto() {
    const id = ponerCuarto(tienda.cuarto);
    document.documentElement.dataset.cuarto = id;
}

function talVezAvisarTienda() {
    soltarPeces(Date.now(), tienda.todoDesbloqueado);
    if (!mascota || controller.vista !== "cara" || visita || !puedeComentar()) return false;
    if ([ "armado", "pedido", "en_curso" ].includes(Final.fase())) return false;
    const entrega = tienda.ultimaEntrega();
    if (entrega <= tienda.avisoEntrega || !tienda.nuevas().length) return false;
    const primera = tienda.avisoEntrega < 0;
    tienda.avisoEntrega = entrega;
    tienda.avisoSemana = Math.max(tienda.avisoSemana, tienda.semanaActual());
    guardarTodo();
    const nuevas = tienda.nuevas();
    const texto = primera ? "I opened a little shop in the notebook! ♪" : nuevas.some(c => c.tipo === "cuarto") ? "A whole new room at the shop! ♪" : nuevas.some(c => c.tipo === "mascota") ? "There's a little friend waiting at the shop! ♪" : "New things at the shop! ♪";
    decir(texto, 5e3);
    return true;
}

function cargarAmigos(datos) {
    amigos = RegistroAmigos.desdeObjeto(datos);
    Personaje.vestir(amigos.ropa);
}

function contextoAmigos() {
    return {
        pasosHoy: diario ? diario.hoy().pasos : 0,
        racha: diario ? diario.racha() : 0,
        sellados: lugaresReg ? lugaresReg.desbloqueados : new Set,
        record: leerRecord()
    };
}

function estadoParaAmigos() {
    return {
        tipo: "estado",
        ...contextoAmigos()
    };
}

function eventoAmigos(ev, {sinVisita: sinVisita = false} = {}) {
    if (!mascota) return;
    const listos = amigos.evento(ev);
    if (!listos.length) return;
    guardarTodo();
    if (sinVisita) return;
    if (controller.vista === "cara" && !visita && !mascota.dormida && !finalOcupado()) {
        const npc = NPCS.find(n => n.id === listos[0]);
        if (npc) anunciarVisita(npc, {
            regalo: true
        });
    }
}

function alSellar(idLugar) {
    if (LUGARES_SECRETOS.has(idLugar)) amigos.revelar(idLugar);
    eventoAmigos({
        tipo: "sello",
        lugar: idLugar
    });
    eventoAmigos(estadoParaAmigos());
    const lugar = LUGARES.find(l => l.id === idLugar);
    ganarMonedas(lugar && lugar.deElla ? "propio" : "sello");
    eventoDeseo({
        tipo: "sello",
        lugar: idLugar,
        categoria: lugar && lugar.categoria,
        deElla: !!(lugar && lugar.deElla)
    });
}

function fotoParaAmigos(foto) {
    ganarMonedas("foto");
    eventoDeseo({
        tipo: "foto",
        filtro: foto.filtro,
        stickers: foto.stickers || [],
        momento: momentoActual
    });
    const base = {
        tipo: "foto",
        filtro: foto.filtro,
        stickers: foto.stickers || [],
        momento: momentoActual
    };
    if (foto.lugar) {
        eventoAmigos({
            ...base,
            lugar: foto.lugar
        });
        return;
    }
    const conPosicion = (lat, lon) => {
        const l = lugarCercano(lat, lon);
        eventoAmigos({
            ...base,
            lugar: l ? l.id : null
        });
    };
    if (ultimaPosicion && Date.now() - (ultimaPosicion.t || 0) < 5 * 6e4) {
        conPosicion(ultimaPosicion.lat, ultimaPosicion.lon);
        return;
    }
    if (estadoUbicacion === "ok" && Sensores.geolocationDisponible()) {
        navigator.geolocation.getCurrentPosition(pos => {
            ultimaPosicion = {
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
                t: Date.now()
            };
            anotarDondeEstamos(pos);
            conPosicion(pos.coords.latitude, pos.coords.longitude);
        }, () => eventoAmigos({
            ...base,
            lugar: null
        }), {
            enableHighAccuracy: true,
            timeout: 1e4,
            maximumAge: 12e4
        });
        return;
    }
    eventoAmigos({
        ...base,
        lugar: null
    });
}

function tocarVentana() {
    if (visita) {
        const npc = visita.npc;
        visita = null;
        encuentro = {
            npc: npc,
            paso: "anuncio",
            pendienteEnamorado: false
        };
        diario.anotarNpc(npc.id);
        guardarTodo();
        conTransicion(() => {
            controller.vista = "encuentro";
            renderVistaActual();
        });
        return;
    }
    abrirJardin();
}

function fraseDeLaVentana() {
    const frases = {
        amanecer: "Good morning, lake!",
        dia: "The lake looks so pretty today.",
        atardecer: "Look at that sky…",
        noche: "The city lights are on."
    };
    const delClima = {
        nublado: "Cloudy today. Cozy.",
        niebla: "I can't even see the pagoda…",
        llovizna: "Tiny raindrops on the glass.",
        lluvia: "Listen to the rain…",
        tormenta: "Stay inside with me, okay?",
        nieve: "SNOW! Everything's white!"
    };
    return delClima[Clima.tipo()] || frases[momentoActual] || frases.dia;
}

function talVezVisita() {
    if (fechaFiesta(new Date()).eve || medianoche.active()) return;
    if (!mascota || mascota.dormida || visita || controller.vista !== "cara" || enCalma("visita")) return;
    if ([ "armado", "pedido", "en_curso" ].includes(Final.fase())) return;
    const conRegalo = amigos.regaloPendiente();
    if (conRegalo) {
        const npc = NPCS.find(n => n.id === conRegalo);
        if (npc) {
            anunciarVisita(npc, {
                regalo: true
            });
            return;
        }
    }
    const ahora = Date.now();
    if (ahora < proximaConsultaVisitaMs) return;
    proximaConsultaVisitaMs = ahora + 5 * 6e4;
    const npc = npcsReg.talVezVisitar(ahora, undefined, amigos);
    if (!npc) return;
    guardarTodo();
    anunciarVisita(npc);
}

function anunciarVisita(npc, {regalo: regalo = false} = {}) {
    // Las recompensas no esperan al sorteo ni reinician el intervalo de visitas aleatorias.
    if (regalo) {
        npcsReg.registrarVisita(npc.id);
        guardarTodo();
    }
    visita = {
        npc: npc,
        hastaMs: regalo ? Infinity : Date.now() + 35e3,
        regalo: regalo
    };
    Sonido.sonar("encuentro");
    vibrar(30);
    sorpresa(2500, {
        nombre: "curioso",
        ms: 5500
    });
    decir(regalo ? `${npc.nombre} is at the window with a gift!` : "Knock knock… someone's at the window!", 4e3);
}

let timeoutEspecial = null;

function mostrarEspecial(nombre, ms, luego = null) {
    if (!mascota || mascota.dormida || mascota.enferma || Final.fotoPedida() || finalOcupado()) return;
    const ahora = Date.now();
    clearTimeout(timeoutEspecial);
    especialActiva = nombre;
    especialHastaMs = ahora + ms + 6e3;
    proximoEspecialPermitidoMs = Math.max(proximoEspecialPermitidoMs, ahora + ms + (luego ? luego.ms : 0) + 5e3);
    timeoutEspecial = setTimeout(() => {
        timeoutEspecial = null;
        if (especialActiva !== nombre) return;
        especialActiva = null;
        if (luego) mostrarEspecial(luego.nombre, luego.ms, luego.luego || null); else if (controller.vista === "cara") renderVistaActual();
    }, ms);
    if (controller.vista === "cara") renderVistaActual();
}

function primeraVez(clave) {
    try {
        if (localStorage.getItem(clave)) return false;
        localStorage.setItem(clave, "1");
        return true;
    } catch (e) {
        return false;
    }
}

function puedeContarFiesta() {
    return !!mascota && !mascota.dormida && controller.vista === "cara" && !visita && puedeComentar();
}

function companeroFesteja(texto, retraso = 1800) {
    if (mudanza.estado !== "vive") return;
    setTimeout(() => {
        if (controller.vista === "cara" && mascota && !mascota.dormida) decirCompanero(texto, 5200);
    }, retraso);
}

let timerDecirDos = 0;

function decirDos(a, b, ms1 = 6e3, ms2 = 6500) {
    decir(a, ms1);
    hablandoHasta = Math.max(hablandoHasta, Date.now() + ms1 + 400 + ms2);
    clearTimeout(timerDecirDos);
    timerDecirDos = setTimeout(() => {
        if (controller.vista === "cara" && mascota && !mascota.dormida) decir(b, ms2);
    }, ms1 + 400);
}

function decirYa(texto, ms = 4e3) {
    clearTimeout(timerDecirDos);
    hablandoHasta = 0;
    decir(texto, ms);
}

function talVezContarVelitas() {
    if (!Fiestas.esNocheDeVelitas() || !puedeContarFiesta()) return false;
    if (!primeraVez(`baozi_velitas_${(new Date).getFullYear()}`)) return false;
    if (diario) diario.anotarHito("Día de las Velitas ♥");
    guardarTodo();
    decirDos("It's the Day of the Little Candles! In Colombia we light them tonight ♥", "Every little candle is a wish… let's make one together ♥");
    companeroFesteja("I lit one for us ♥");
    return true;
}

function talVezContarNavidad() {
    if (!Fiestas.esTemporadaNavidad() || !puedeContarFiesta()) return false;
    const hoy = new Date;
    const anio = hoy.getMonth() === 0 ? hoy.getFullYear() - 1 : hoy.getFullYear();
    if (Fiestas.esNevadaNavidena(hoy)) {
        if (!primeraVez(`baozi_navidad_${anio}`)) return false;
        primeraVez(`baozi_arbol_${anio}`);
        tienda.darComida("bunuelos", 3);
        if (diario) diario.anotarHito("Christmas ♥");
        guardarTodo();
        Sonido.sonar("hito");
        const otra = hoy.getDate() === 24 ? "In China, people give apples on Christmas Eve… for a peaceful year ♥" : "You're my favorite present ♥";
        decirDos("Merry Christmas!! ♥ I left you buñuelos in the fridge.", otra);
        companeroFesteja("Merry Christmas! Our first one together in this room ♥");
        return true;
    }
    const noches = Fiestas.nochesParaNavidad(hoy);
    if (noches === null || noches < 1) return false;
    if (!primeraVez(`baozi_arbol_${anio}`)) return false;
    const otra = hoy.getDate() === 16 ? "Tonight the Novena starts in Colombia: nine nights of carols and buñuelos!" : noches === 1 ? "Only one more sleep until Christmas!" : `Only ${noches} more sleeps until Christmas!`;
    decirDos("I put up our Christmas tree! ♥", otra);
    companeroFesteja("I put the star on top!");
    return true;
}

function talVezContarAnioNuevo() {
    if (!puedeContarFiesta()) return false;
    const hoy = new Date;
    const m = hoy.getMonth();
    const d = hoy.getDate();
    if (m === 0 && d === 1) {
        const anio = hoy.getFullYear();
        if (!primeraVez(`baozi_anio_nuevo_${anio}`)) return false;
        if (diario) diario.anotarHito(`Happy New Year ${anio} ♥`);
        guardarTodo();
        Sonido.sonar("hito");
        decirDos("Happy New Year!! ♥", "Here's to another year together… let's make it the best one yet ♥");
        companeroFesteja("Happy New Year!! ♥", 900);
        return true;
    }
    if (m === 11 && d === 31 && hoy.getHours() >= 20 && Fiestas.segundosParaAnioNuevo(hoy) === null) {
        if (!primeraVez(`baozi_nochevieja_${hoy.getFullYear()}`)) return false;
        decirDos("It's New Year's Eve! ♥ Look out the window, the fireworks started!", "In Colombia we eat 12 grapes at midnight… one wish for each!");
        companeroFesteja("I already know all twelve of my wishes ♥");
        return true;
    }
    return false;
}

function talVezPreguntaDeLaNoche() {
    if (!mascota || controller.vista !== "cara" || visita || lenteAbierto || Final.fotoPedida() || finalOcupado()) return false;
    if (!PreguntasPareja.esHora()) return false;
    const clave = claveDelDiaLogico();
    if (preguntasReg.avisada === clave || preguntasReg.respondida(clave)) return false;
    preguntasReg.avisada = clave;
    preguntaDeEstaNoche(clave);
    guardarTodo();
    if (mascota.dormida) {
        abrirPregunta(clave, "casa");
        return true;
    }
    decir("It's question time ♥ Tonight's one is for both of you.", 3600);
    setTimeout(() => {
        if (controller.vista === "cara" && !lenteAbierto) abrirPregunta(clave, "casa");
    }, 3e3);
    return true;
}

function abrirPregunta(clave, volver = "casa") {
    const ya = preguntasReg.porDia[clave];
    preguntaDeEstaNoche(clave);
    preguntaAbierta = {
        clave: clave,
        volver: volver,
        eleccion: ya && ya.respuesta || null,
        nota: ya && ya.nota || ""
    };
    conTransicion(() => {
        prepararVista("pregunta");
        renderVistaActual();
    });
}

function renderPreguntaActual() {
    if (!preguntaAbierta) return conTransicion(irACasa);
    const {clave: clave} = preguntaAbierta;
    const q = preguntaDeEstaNoche(clave);
    const r = preguntasReg.porDia[clave];
    R.renderPregunta(screenEl, q, {
        fecha: fechaLegible(clave),
        eleccion: preguntaAbierta.eleccion,
        nota: preguntaAbierta.nota,
        yaRespondida: !!(r && r.t),
        max: MAX_NOTA
    });
    const guardar = document.getElementById("btn-pregunta-guardar");
    const nota = document.getElementById("nota-pregunta");
    const listo = () => {
        if (guardar) guardar.disabled = q.tipo === "quien" && !preguntaAbierta.eleccion;
    };
    listo();
    for (const b of screenEl.querySelectorAll("[data-respuesta]")) b.addEventListener("click", () => {
        Sonido.sonar("tocar");
        preguntaAbierta.eleccion = b.dataset.respuesta;
        for (const x of screenEl.querySelectorAll("[data-respuesta]")) {
            x.classList.toggle("elegido", x === b);
            x.setAttribute("aria-checked", String(x === b));
        }
        listo();
    });
    if (nota) nota.addEventListener("input", () => preguntaAbierta.nota = nota.value);
    const despues = document.getElementById("btn-pregunta-luego");
    if (despues) despues.addEventListener("click", () => {
        Sonido.sonar("tocar");
        const v = preguntaAbierta.volver;
        preguntaAbierta = null;
        conTransicion(v === "diario" ? irAlDiario : irACasa);
    });
    if (guardar) guardar.addEventListener("click", () => {
        if (q.tipo === "quien" && !preguntaAbierta.eleccion) return;
        guardar.disabled = true;
        const primera = preguntasReg.responder(clave, {
            respuesta: preguntaAbierta.eleccion,
            nota: nota ? nota.value : preguntaAbierta.nota
        });
        if (diario) diario._entradaCreando(clave);
        const monedas = primera ? tienda.ganar("pregunta") : 0;
        guardarTodo();
        Sonido.sonar("guardado");
        const v = preguntaAbierta.volver;
        const sub = q.tipo === "quien" && preguntaAbierta.eleccion === "ambos" ? "Both of you. Of course ♥" : "It's in tonight's diary page.";
        preguntaAbierta = null;
        paginaParaMostrar = clave;
        controller.vista = "feedback";
        conTransicion(() => R.renderFeedback(screenEl, primera ? "Answer saved ♥" : "Answer updated ♥", {
            especial: "enamorado",
            sub: sub
        }));
        if (monedas) setTimeout(() => mostrarMonedas(monedas), 700);
        setTimeout(() => conTransicion(v === "diario" ? irAlDiario : irACasa), DURACION_FEEDBACK_MS + 900);
    });
}

function preguntaParaCabeza() {
    if (!PreguntasPareja.esHora()) return null;
    const r = preguntasReg.porDia[claveDelDiaLogico()];
    return {
        respondida: !!(r && r.t)
    };
}

function preguntaParaPolaroid(dia) {
    const r = preguntasReg.respondida(dia);
    if (!r || !r.pregunta) return null;
    const quien = RESPUESTAS_QUIEN.find(x => x.id === r.respuesta);
    return {
        texto: r.pregunta.texto,
        respuesta: quien ? quien.nombre : "",
        nota: r.nota || ""
    };
}

function talVezAniversarioDelSi() {
    const si = Final.dijoQueSi() && Final.fechaDelSi();
    if (!si || !puedeContarFiesta()) return false;
    const d = new Date(si);
    const hoy = new Date;
    const anios = hoy.getFullYear() - d.getFullYear();
    if (anios < 1 || hoy.getMonth() !== d.getMonth() || hoy.getDate() !== d.getDate()) return false;
    if (!primeraVez(`baozi_aniv_si_${hoy.getFullYear()}`)) return false;
    if (diario) diario.anotarHito(`${anios} ${anios === 1 ? "year" : "years"} engaged ♥`);
    guardarTodo();
    Sonido.sonar("hito");
    mostrarEspecial("enamorado", 5e3);
    decirDos(`Happy anniversary!! ♥ ${anios === 1 ? "One year" : `${anios} years`} since you said yes.`, "I'd say yes all over again ♥");
    companeroFesteja("Best day ever. Still. ♥", 2500);
    return true;
}

function guardarPostal(year) {
    const book = FiestaCo.postales();
    const card = book[year] || (book[year] = {});
    if (!card.stats && Camara.fotosCargadas()) {
        const fish = Object.entries(pescaReg.libro).reduce((n,[id,count]) =>
            n + (esBasura(pezPorId(id)) ? 0 : count),0);
        card.stats = recuerdos(year, diario.entradas, preguntasReg.porDia, Camara.todasLasFotos(), fish);
    }
    diario.anotarHito(`Happy New Year ${year} ♥`, new Date(year,0,1));
    guardarTodo();
}

const medianoche = celebracion({
    book: FiestaCo.postales,
    ready: () => !!mascota && !!diario && !restaurandoBackup && !finalEnMarcha() && !finalOcupado(),
    home: () => controller.vista === "cara" && !lenteAbierto && !nuestroAbierto && !Final.fotoPedida(),
    arrive: guardarPostal,
    photosReady: Camara.fotosCargadas,
    save: guardarTodo,
    paired: () => !!together?.link?.linked,
    send: (text, unlock) => together.post("capsule", {text}, unlock),
    played: FiestaCo.jugoUvas,
    grapes: () => FiestaCo.abrirUvas()
});
function relojDeFiesta() {
    medianoche.clock(new Date());
}
setInterval(relojDeFiesta, 1000);
document.addEventListener("visibilitychange", relojDeFiesta);

function puedeComentar() {
    return !!mascota && !mascota.dormida && !Final.fotoPedida() && !finalOcupado();
}

function sorpresa(ms = 3e3, luego = null) {
    mostrarEspecial("sorprendido", ms, luego);
}

let proximoSustoMs = 0;

function alRayo() {
    Clima.trueno();
    const ahora = Date.now();
    if (controller.vista !== "cara" || ahora < proximoSustoMs || especialActiva && especialActiva !== "asustado") return;
    proximoSustoMs = ahora + 2e4;
    mostrarEspecial("asustado", 2600);
    if (especialActiva === "asustado" && Math.random() < .35) decir([ "Eek!!", "That was loud…", "I'm not scared. You're scared." ][Math.floor(Math.random() * 3)], 2400);
}

async function revisarClima() {
    const ahora = Date.now();
    if (ahora < proximoClimaMs) return;
    proximoClimaMs = ahora + 20 * 6e4;
    const {antes: antes, ahora: nuevo} = await Clima.actualizar(ultimaPosicion);
    if (nuevo && nuevo !== antes && Clima.esMalo(nuevo) && controller.vista === "cara" && puedeComentar()) {
        sorpresa(3500);
        decir(Clima.FRASES[nuevo] || "Look outside!", 4e3);
    }
    sonidoDelClima();
}

function sonidoDelClima() {
    const t = Clima.tipo();
    let nivel = controller.vista === "cara" && mascota && Clima.llueve(t) ? {
        llovizna: .3,
        lluvia: .7,
        tormenta: 1
    }[t] : 0;
    if (tienda && tienda.cuarto === "cabana") nivel = t === "tormenta" ? .25 : 0;
    Clima.sonidoLluvia(nivel);
}

let jardinUI = {
    eligiendo: null,
    aviso: ""
};

let timeoutAvisoJardin = null;

function abrirJardin() {
    Sonido.sonar("tocar");
    jardinUI = {
        eligiendo: null,
        aviso: ""
    };
    if (!jardin.regalo) {
        jardin.regalo = true;
        for (const p of SEMILLAS_DE_REGALO) tienda.darSemillas(p, 1);
        guardarTodo();
        jardinUI.aviso = "Our balcony! Here are two seeds to start: sunflower and Longjing tea ♥";
    } else if (Clima.llueve(Clima.tipo()) && jardin.hayPlantas()) jardinUI.aviso = "The rain is watering our plants ♪";
    conTransicion(() => {
        prepararVista("jardin");
        renderVistaActual();
    });
}

function avisoJardin(texto, ms = 3200) {
    jardinUI.aviso = texto;
    const el = document.getElementById("aviso-jardin");
    if (el) {
        el.textContent = texto;
        el.classList.toggle("oculto", !texto);
    }
    clearTimeout(timeoutAvisoJardin);
    timeoutAvisoJardin = setTimeout(() => {
        jardinUI.aviso = "";
        const e2 = document.getElementById("aviso-jardin");
        if (e2) e2.classList.add("oculto");
    }, ms);
}

function renderJardinActual() {
    const hoy = claveDelDia();
    R.renderJardin(screenEl, {
        momento: momentoActual || "dia",
        cuarto: tienda.cuarto || "depto",
        estados: jardin.estados(hoy),
        semillas: Object.keys(PLANTAS_JARDIN).filter(p => tienda.cantidadSemillas(p) > 0).map(p => ({
            planta: p,
            nombre: PLANTAS_JARDIN[p].nombre,
            n: tienda.cantidadSemillas(p),
            dias: PLANTAS_JARDIN[p].dias
        })),
        eligiendo: jardinUI.eligiendo,
        aviso: jardinUI.aviso,
        quiereAgua: jardin.quiereAgua(hoy)
    });
    climaEnFondo(screenEl.querySelector(".jardin-fondo"), "jardin/vidrio_", 260, 112, "en-balcon");
    if (jardinUI.aviso) avisoJardin(jardinUI.aviso, 4200);
    wireJardin();
}

function climaEnFondo(despuesDe, ruta, w, h, clase, fin = "") {
    const cuarto = tienda.cuarto || "depto";
    ponerClimaAfuera(despuesDe, {
        tipo: climaDe(cuarto, Clima.tipo()),
        ambiente: ["expreso","observatorio","libreria"].includes(cuarto) ? cuarto : cuarto === "ceramica",
        momento: momentoActual || "dia",
        mascara: arte(`${ruta}${cuarto}${fin}.png`),
        w: w,
        h: h,
        clase: clase
    });
}

function wireJardin() {
    const hoy = claveDelDia();
    document.getElementById("btn-volver-jardin").addEventListener("click", () => {
        jardinUI = {
            eligiendo: null,
            aviso: ""
        };
        conTransicion(() => {
            irACasa();
            if (puedeComentar()) decir(fraseDeLaVentana(), 2600);
        });
    });
    for (const b of screenEl.querySelectorAll("[data-maceta]")) {
        b.addEventListener("click", () => tocarMaceta(Number(b.dataset.maceta)));
    }
    for (const b of screenEl.querySelectorAll("[data-semilla]")) {
        b.addEventListener("click", () => {
            const i = jardinUI.eligiendo;
            const p = b.dataset.semilla;
            if (i === null || !tienda.cantidadSemillas(p) || !jardin.sembrar(i, p, hoy)) return;
            tienda.usarSemilla(p);
            jardinUI.eligiendo = null;
            guardarTodo();
            Sonido.sonar("guardado");
            vibrar(15);
            jardinUI.aviso = `${PLANTAS_JARDIN[p].nombre} planted! Water it every day ♥`;
            renderJardinActual();
        });
    }
    const cancelar = document.getElementById("btn-semilla-cancelar");
    if (cancelar) {
        cancelar.addEventListener("click", () => {
            jardinUI.eligiendo = null;
            Sonido.sonar("tocar");
            renderJardinActual();
        });
    }
    document.getElementById("btn-regar").addEventListener("click", regarJardin);
}

function tocarMaceta(i) {
    const hoy = claveDelDia();
    const e = jardin.estado(i, hoy);
    if (!e) {
        Sonido.sonar("tocar");
        jardinUI.eligiendo = i;
        jardinUI.aviso = "";
        renderJardinActual();
        return;
    }
    if (e.lista) {
        cosecharMaceta(i);
        return;
    }
    Sonido.sonar("tocar");
    const faltan = e.dias - e.dia;
    if (e.mustia) avisoJardin(`The ${e.nombre.toLowerCase()} is so thirsty… water it! (it won't die ♥)`); else if (!e.regadaHoy) avisoJardin(`${e.nombre}: ${faltan} more ${faltan === 1 ? "day" : "days"} of water. Let's water it today!`); else avisoJardin(`${e.nombre}: watered today ✓ ${faltan} more ${faltan === 1 ? "day" : "days"} to go.`);
}

function regarJardin() {
    const hoy = claveDelDia();
    if (!jardin.hayPlantas()) {
        Sonido.sonar("no");
        avisoJardin("Plant a seed first ♥ (tap an empty pot)");
        return;
    }
    const n = jardin.regar(hoy);
    if (!n) {
        Sonido.sonar("tocar");
        avisoJardin(jardin.hayCosecha(hoy) && !jardin.quiereAgua(hoy) ? "Already watered! Something is ready to pick ♥" : "Already watered today ✓ See you tomorrow!");
        return;
    }
    guardarTodo();
    Sonido.sonar("beber");
    vibrar([ 15, 30, 15 ]);
    if (diario) diario.anotarCuidado();
    ganarMonedas("cuidar");
    eventoDeseo({
        tipo: "regar"
    });
    const regadera = document.getElementById("btn-regar");
    if (regadera) regadera.classList.add("regando");
    setTimeout(() => {
        if (controller.vista !== "jardin") return;
        jardinUI.aviso = n === 1 ? "Glug glug… watered! ♥" : `Glug glug… ${n} plants watered! ♥`;
        renderJardinActual();
    }, 1e3);
}

function cosecharMaceta(i) {
    const hoy = claveDelDia();
    const r = jardin.cosechar(i, hoy);
    if (!r) return;
    let texto;
    if (r.cosecha.monedas) {
        const n = tienda.ganar("cosecha", r.cosecha.monedas);
        setTimeout(() => mostrarMonedas(n), 300);
        texto = `${r.nombre}! Sold for ${n} coins ♥`;
    } else {
        tienda.darComida(r.cosecha.comida, r.cosecha.n);
        const c = productoTienda(r.cosecha.comida);
        texto = `+${r.cosecha.n} ${c ? c.nombre : r.nombre} in the fridge ♥`;
    }
    if (diario) diario.anotarHito(r.primera ? `Our first harvest: ${r.nombre} ♥` : `Harvest: ${r.nombre}`);
    guardarTodo();
    Sonido.sonar("hallazgo");
    vibrar([ 20, 40, 20 ]);
    jardinUI.aviso = texto;
    renderJardinActual();
}

function talVezLluviaRiega() {
    if (!mascota || !jardin.hayPlantas() || !Clima.llueve(Clima.tipo())) return;
    const hoy = claveDelDia();
    if (!jardin.quiereAgua(hoy)) return;
    jardin.regar(hoy);
    guardarTodo();
}

function talVezContarLluvia() {
    const hoy = claveDelDia();
    if (!mascota || controller.vista !== "cara" || visita || !puedeComentar() || jardin.lluviaAvisada === hoy) return false;
    if (!jardin.hayPlantas() || !Clima.llueve(Clima.tipo()) || jardin.quiereAgua(hoy)) return false;
    if (!jardin.estados(hoy).some(e => e && e.regadaHoy)) return false;
    jardin.lluviaAvisada = hoy;
    guardarTodo();
    decir("The rain is watering our plants ♪", 4200);
    return true;
}

function wireHeladera() {
    document.getElementById("btn-volver-heladera").addEventListener("click", () => conTransicion(irACasa));
    for (const b of screenEl.querySelectorAll("[data-comida-tienda]")) {
        b.addEventListener("click", () => {
            const c = productoTienda(b.dataset.comidaTienda);
            if (!c || !tienda.cantidadComida(c.id)) return;
            if (!tienda.puedeUsarHoy(c.id)) {
                Sonido.sonar("no");
                vibrar(30);
                b.classList.remove("sacude");
                void b.offsetWidth;
                b.classList.add("sacude");
                return;
            }
            const ok = manejarTapItem(c.accion, {
                item: c.arte
            });
            if (!ok) return;
            tienda.usarComida(c.id);
            tienda.marcarUsadoHoy(c.id);
            for (const [stat, v] of Object.entries(c.efecto || {})) {
                if (stat in mascota.stats) mascota.stats[stat] = Math.max(0, Math.min(100, mascota.stats[stat] + v));
            }
            guardarTodo();
        });
    }
    for (const b of screenEl.querySelectorAll("[data-comida]")) {
        b.addEventListener("click", () => {
            const ok = manejarTapItem(b.dataset.comida, {
                item: b.dataset.item
            });
            if (ok && (b.dataset.item || "").endsWith("bebida_te.png")) eventoAmigos({
                tipo: "comer",
                item: "te"
            });
        });
    }
}

function abrirCuaderno(pestana) {
    conTransicion(() => {
        controller.abrirConsulta(pestana);
        renderVistaActual();
    });
}

const CLAVE_UBICACION = "baozi_ubicacion";

function ubicacionActivada() {
    try {
        return localStorage.getItem(CLAVE_UBICACION) === "1";
    } catch (e) {
        return false;
    }
}

async function permisoUbicacion() {
    try {
        if (!navigator.permissions) return "desconocido";
        return (await navigator.permissions.query({
            name: "geolocation"
        })).state;
    } catch (e) {
        return "desconocido";
    }
}

let estadoUbicacion = "pedir";

async function actualizarEstadoUbicacion() {
    if (!Sensores.geolocationDisponible()) {
        estadoUbicacion = "sin";
        return estadoUbicacion;
    }
    const p = await permisoUbicacion();
    if (p === "denied") estadoUbicacion = "sin"; else if (p === "granted" || ubicacionActivada()) estadoUbicacion = "ok"; else estadoUbicacion = "pedir";
    return estadoUbicacion;
}

function cuidarParaElFinal() {
    if (!mascota) return;
    const fase = Final.fase();
    if (![ "armado", "pedido", "en_curso" ].includes(fase)) return;
    mascota.prepararParaElFinal({
        despierta: fase !== "armado"
    });
}

function finalOcupado() {
    return [ "armado", "pedido", "en_curso" ].includes(Final.fase());
}

function anotarDondeEstamos(pos) {
    if (!pos || !pos.coords || !diario) return;
    if (!Donde.anotar(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy)) return;
    diario.hoy();
    guardarTodo();
}

async function revisarLugares(forzar = false) {
    if (!mascota || controller.vista !== "cara" || finalOcupado()) return;
    const ahora = Date.now();
    if (!forzar && ahora < proximaLecturaLugaresMs) return;
    proximaLecturaLugaresMs = ahora + 12e4;
    if (await actualizarEstadoUbicacion() !== "ok") return;
    navigator.geolocation.getCurrentPosition(pos => {
        ultimaPosicion = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            t: Date.now()
        };
        anotarDondeEstamos(pos);
        eventoAmigos({
            tipo: "posicion",
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
        });
        const lugar = lugaresReg.lugarEnRango(pos.coords.latitude, pos.coords.longitude, Date.now());
        if (lugar && controller.vista === "cara" && !finalOcupado()) abrirSello(lugar);
    }, () => {}, {
        enableHighAccuracy: true,
        timeout: 15e3,
        maximumAge: 6e4
    });
}

let mapaCiudad = null;

const ciudadDeLugar = l => ciudadDe(l.lat, l.lon);

function lugaresDeCiudad(c, sellados = lugaresReg.desbloqueados) {
    return LUGARES.filter(l => amigos.lugarVisible(l.id, sellados) && ciudadDeLugar(l).id === c.id);
}

function nombreDeCiudad(c) {
    if (!c.lejos) return c.nombre;
    const primero = LUGARES.find(l => ciudadDeLugar(l).id === c.id);
    return primero ? primero.nombre : "Here";
}

function ciudadesDelMapa() {
    const lista = new Map;
    lista.set(CIUDADES[0].id, CIUDADES[0]);
    for (const l of LUGARES) {
        if (!amigos.lugarVisible(l.id, lugaresReg.desbloqueados)) continue;
        const c = ciudadDeLugar(l);
        if (!lista.has(c.id)) lista.set(c.id, c);
    }
    if (ultimaPosicion) {
        const c = ciudadDe(ultimaPosicion.lat, ultimaPosicion.lon);
        if (!lista.has(c.id)) lista.set(c.id, c);
    }
    if (mapaCiudad && !lista.has(mapaCiudad.id)) lista.set(mapaCiudad.id, mapaCiudad);
    return [ ...lista.values() ];
}

function elegirCiudad(c) {
    if (mapaCiudad && c && mapaCiudad.id === c.id) return;
    mapaCiudad = c;
    Corcho.ponerCiudad(c);
    vistaMapa = null;
}

function asegurarCorcho() {
    const c = mapaCiudad;
    Corcho.asegurar(LUGARES).then(nuevo => {
        if (nuevo && controller.vista === "mapa" && !formLugar && mapaCiudad === c) renderMapaActual();
    });
}

function posicionEnPapel(c) {
    if (c.id === "hangzhou") return posicionEnMapa;
    const ls = LUGARES.filter(l => ciudadDeLugar(l).id === c.id);
    if (!ls.length) return () => ({
        x: .5,
        y: .5
    });
    const lats = ls.map(l => l.lat), lons = ls.map(l => l.lon);
    const la0 = Math.min(...lats), la1 = Math.max(...lats), lo0 = Math.min(...lons), lo1 = Math.max(...lons);
    const dla = Math.max(la1 - la0, .01), dlo = Math.max(lo1 - lo0, .01);
    return (lat, lon) => ({
        x: .12 + .76 * (lon - (lo0 + lo1) / 2 + dlo / 2) / dlo,
        y: .12 + .76 * ((la0 + la1) / 2 + dla / 2 - lat) / dla
    });
}

function abrirMapa(seleccion = null) {
    if (seleccion) mapaSeleccion = seleccion;
    const lsel = seleccion && LUGARES.find(l => l.id === seleccion);
    if (lsel) elegirCiudad(ciudadDeLugar(lsel)); else if (!mapaCiudad) elegirCiudad(ultimaPosicion && Date.now() - ultimaPosicion.t < 12 * 36e5 ? ciudadDe(ultimaPosicion.lat, ultimaPosicion.lon) : CIUDADES[0]);
    formLugar = null;
    sellarIgual = null;
    vistaMapa = null;
    asegurarCorcho();
    const eligioAlguien = !!lsel;
    actualizarEstadoUbicacion().then(estado => {
        if (estado !== "ok" || eligioAlguien || !Sensores.geolocationDisponible()) return;
        navigator.geolocation.getCurrentPosition(pos => {
            ultimaPosicion = {
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
                t: Date.now()
            };
            const c = ciudadDe(pos.coords.latitude, pos.coords.longitude);
            if (controller.vista !== "mapa" || formLugar || sellarIgual) return;
            if (!mapaCiudad || c.id !== mapaCiudad.id) {
                elegirCiudad(c);
                mapaSeleccion = null;
                asegurarCorcho();
            }
            renderMapaActual();
        }, () => {}, {
            enableHighAccuracy: false,
            timeout: 8e3,
            maximumAge: 10 * 6e4
        });
    });
    actualizarEstadoUbicacion().then(() => {
        conTransicion(() => {
            prepararVista("mapa");
            renderVistaActual();
        });
    });
}

let visor = null;

let vistaMapa = null;

function montarVisor(real) {
    if (visor) visor.destruir();
    visor = null;
    const caja = document.getElementById("mapa-real");
    const img = document.getElementById("mapa-real-img");
    if (!caja || !img) return;
    const sellos = [ ...caja.querySelectorAll(".sello-mapa") ];
    if (!vistaMapa) {
        const l = LUGARES.find(x => x.id === mapaSeleccion);
        const p = l ? Corcho.posicion(l.lat, l.lon) : {
            x: real.enc.w / 2,
            y: real.enc.h / 2
        };
        vistaMapa = {
            cx: p.x,
            cy: p.y,
            s: caja.clientWidth / Corcho.pxPorKm(11)
        };
    }
    let escala = null, sitios = [];
    visor = crearVisor(caja, {
        capa: img,
        w: real.enc.w,
        h: real.enc.h,
        vista: vistaMapa,
        alMover: ({s: s, tx: tx, ty: ty}) => {
            if (s !== escala) {
                escala = s;
                sitios = separarPuntos(sellos.map(b => ({x: Number(b.dataset.mx) * s, y: Number(b.dataset.my) * s})), SEPARACION_SELLOS_PX);
            }
            sellos.forEach((b, i) => {
                b.style.left = `${tx + sitios[i].x}px`;
                b.style.top = `${ty + sitios[i].y}px`;
            });
            if (visor) vistaMapa = visor.vista();
        }
    });
    vistaMapa = visor.vista();
    document.getElementById("btn-zoom-mas").addEventListener("click", () => visor.zoomEn(1.6));
    document.getElementById("btn-zoom-menos").addEventListener("click", () => visor.zoomEn(1 / 1.6));
}

function renderMapaActual() {
    const sellados = lugaresReg.desbloqueados;
    if (!mapaCiudad) elegirCiudad(CIUDADES[0]);
    const deAca = lugaresDeCiudad(mapaCiudad, sellados);
    if (!mapaSeleccion || !deAca.some(l => l.id === mapaSeleccion)) mapaSeleccion = (deAca.find(l => sellados.has(l.id)) || deAca[0] || {}).id || null;
    const real = Corcho.listo();
    if (!real && !Corcho.armando()) asegurarCorcho();
    const ciudades = ciudadesDelMapa();
    R.renderMapa(screenEl, {
        ciudad: nombreDeCiudad(mapaCiudad),
        dibujo: mapaCiudad.id === "hangzhou",
        ciudades: ciudades.map(c => {
            const ls = lugaresDeCiudad(c, sellados);
            return {
                id: c.id,
                nombre: nombreDeCiudad(c),
                activa: c.id === mapaCiudad.id,
                n: ls.filter(l => sellados.has(l.id)).length,
                total: ls.length
            };
        }),
        lugares: deAca,
        sellados: sellados,
        fechas: lugaresReg.fechas,
        seleccionado: mapaSeleccion,
        ubicacion: estadoUbicacion,
        fotoDe: id => Camara.fotoDeLugar(id),
        posicion: posicionEnPapel(mapaCiudad),
        form: formLugar,
        puedeAgregar: lugaresDeElla.length < MAX_LUGARES_DE_ELLA,
        real: real ? {
            png: real.png,
            w: real.enc.w,
            h: real.enc.h,
            posicion: Corcho.posicion
        } : null,
        armando: Corcho.armando(),
        sellarIgual: sellarIgual
    });
    if (real) montarVisor(real); else if (visor) {
        visor.destruir();
        visor = null;
    }
    document.getElementById("btn-volver-mapa").addEventListener("click", () => {
        formLugar = null;
        sellarIgual = null;
        conTransicion(irACasa);
    });
    for (const b of screenEl.querySelectorAll("[data-ciudad]")) {
        b.addEventListener("click", () => {
            const c = ciudades.find(x => x.id === b.dataset.ciudad);
            if (!c || c.id === mapaCiudad.id) return;
            Sonido.sonar("tocar");
            formLugar = null;
            sellarIgual = null;
            elegirCiudad(c);
            mapaSeleccion = null;
            asegurarCorcho();
            renderMapaActual();
        });
    }
    if (!real) separarSellosDelDibujo();
    for (const b of screenEl.querySelectorAll("[data-lugar]")) {
        b.addEventListener("click", e => {
            Sonido.sonar("tocar");
            mapaSeleccion = lugarMasCercano(e, b);
            formLugar = null;
            sellarIgual = null;
            renderMapaActual();
        });
    }
    wireLugaresDeElla();
    wireSellarIgual();
    const btnFotoPostal = document.getElementById("btn-foto-postal");
    if (btnFotoPostal) {
        btnFotoPostal.addEventListener("click", () => {
            const lugar = LUGARES.find(l => l.id === mapaSeleccion);
            if (!lugar || !lugaresReg.desbloqueados.has(lugar.id)) return;
            Sonido.sonar("tocar");
            const fecha = new Date(lugaresReg.fechas[lugar.id] || Date.now());
            const id = lugar.id;
            conTransicion(() => abrirLenteEnPantalla({
                modo: "foto",
                lugar: id,
                titulo: lugar.nombre.toUpperCase(),
                dia: claveDelDia(fecha),
                alGuardar: () => {
                    if (mascota) diario.anotarFoto(fecha);
                    guardarTodo();
                    abrirMapa(id);
                },
                alSalir: () => abrirMapa(id)
            }));
        });
    }
    const btnUbicacion = document.getElementById("btn-ubicacion");
    if (btnUbicacion) {
        btnUbicacion.addEventListener("click", () => {
            btnUbicacion.disabled = true;
            navigator.geolocation.getCurrentPosition(pos => {
                try {
                    localStorage.setItem(CLAVE_UBICACION, "1");
                } catch (e) {}
                estadoUbicacion = "ok";
                ultimaPosicion = {
                    lat: pos.coords.latitude,
                    lon: pos.coords.longitude,
                    t: Date.now()
                };
                anotarDondeEstamos(pos);
                eventoAmigos({
                    tipo: "posicion",
                    lat: pos.coords.latitude,
                    lon: pos.coords.longitude
                });
                const lugar = lugaresReg.lugarEnRango(pos.coords.latitude, pos.coords.longitude, Date.now());
                if (lugar) abrirSello(lugar); else renderMapaActual();
            }, err => {
                estadoUbicacion = err && err.code === 1 ? "sin" : "pedir";
                renderMapaActual();
            }, {
                enableHighAccuracy: true,
                timeout: 15e3,
                maximumAge: 0
            });
        });
    }
    const btnAqui = document.getElementById("btn-aqui");
    if (btnAqui) {
        btnAqui.addEventListener("click", () => {
            const lugar = LUGARES.find(l => l.id === mapaSeleccion);
            if (lugar && !lugaresReg.desbloqueados.has(lugar.id)) abrirSello(lugar);
        });
    }
}

// Las zonas para tocar son más grandes que los puntos: gana el punto más cercano al dedo.
function lugarMasCercano(e, boton) {
    if (!e.clientX && !e.clientY) return boton.dataset.lugar;
    let mejor = boton, cerca = Infinity;
    for (const b of screenEl.querySelectorAll("[data-lugar]")) {
        const r = b.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY);
        if (d < cerca) {
            cerca = d;
            mejor = b;
        }
    }
    return mejor.dataset.lugar;
}

const SEPARACION_SELLOS_PX = 22;

function separarSellosDelDibujo() {
    const caja = screenEl.querySelector(".mapa-papel:not(.real)");
    if (!caja || !caja.clientWidth) return;
    const w = caja.clientWidth, h = caja.clientHeight, sellos = [ ...caja.querySelectorAll(".sello-mapa") ];
    const p = separarPuntos(sellos.map(b => ({x: parseFloat(b.style.left) / 100 * w, y: parseFloat(b.style.top) / 100 * h})), SEPARACION_SELLOS_PX, {w, h, borde: 9});
    sellos.forEach((b, i) => {
        b.style.left = `${p[i].x / w * 100}%`;
        b.style.top = `${p[i].y / h * 100}%`;
    });
}

let formLugar = null;

let sellarIgual = null;

function mediodiaDe(clave) {
    const [y, m, d] = clave.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
}

function wireSellarIgual() {
    const abrir = document.getElementById("btn-sellar-igual");
    if (abrir) {
        abrir.addEventListener("click", () => {
            Sonido.sonar("tocar");
            formLugar = null;
            sellarIgual = {
                id: mapaSeleccion,
                dia: claveDelDia()
            };
            renderMapaActual();
        });
    }
    if (!sellarIgual) return;
    for (const b of screenEl.querySelectorAll("[data-dia-sello]")) {
        b.addEventListener("click", () => {
            Sonido.sonar("tocar");
            sellarIgual.dia = b.dataset.diaSello;
            renderMapaActual();
        });
    }
    const input = document.getElementById("input-dia-sello");
    if (input) {
        input.addEventListener("change", () => {
            const v = input.value;
            if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > claveDelDia()) return;
            sellarIgual.dia = v;
            renderMapaActual();
        });
    }
    const cancelar = document.getElementById("btn-igual-cancelar");
    if (cancelar) {
        cancelar.addEventListener("click", () => {
            Sonido.sonar("tocar");
            sellarIgual = null;
            renderMapaActual();
        });
    }
    const sellar = document.getElementById("btn-igual-sellar");
    if (sellar) {
        sellar.addEventListener("click", () => {
            const {id: id, dia: dia} = sellarIgual;
            const lugar = LUGARES.find(l => l.id === id);
            sellarIgual = null;
            if (!lugar || lugaresReg.desbloqueados.has(lugar.id)) {
                renderMapaActual();
                return;
            }
            abrirSello(lugar, {
                dia: dia
            });
        });
    }
}

function wireLugaresDeElla() {
    const agregar = document.getElementById("btn-agregar-lugar");
    if (agregar) {
        agregar.addEventListener("click", () => {
            Sonido.sonar("tocar");
            sellarIgual = null;
            formLugar = {
                modo: "nuevo",
                nombre: "",
                recuerdo: "",
                sello: SELLOS_PROPIOS[0]
            };
            renderMapaActual();
        });
    }
    const editar = document.getElementById("btn-editar-lugar");
    if (editar) {
        editar.addEventListener("click", () => {
            const l = lugaresDeElla.find(x => x.id === mapaSeleccion);
            if (!l) return;
            Sonido.sonar("tocar");
            formLugar = {
                modo: "editar",
                id: l.id,
                nombre: l.nombre,
                recuerdo: l.recuerdo,
                sello: l.sello
            };
            renderMapaActual();
        });
    }
    if (!formLugar) return;
    const f = formLugar;
    const nombre = document.getElementById("lugar-nombre");
    const recuerdo = document.getElementById("lugar-recuerdo");
    nombre.addEventListener("input", () => f.nombre = nombre.value);
    recuerdo.addEventListener("input", () => f.recuerdo = recuerdo.value);
    nombre.addEventListener("keydown", e => {
        if (e.key === "Enter") recuerdo.focus();
    });
    for (const b of screenEl.querySelectorAll("[data-sello]")) {
        b.addEventListener("click", () => {
            f.sello = b.dataset.sello;
            for (const o of screenEl.querySelectorAll("[data-sello]")) {
                o.classList.toggle("elegido", o === b);
                o.setAttribute("aria-checked", String(o === b));
            }
            Sonido.sonar("tocar");
        });
    }
    document.getElementById("btn-lugar-cancelar").addEventListener("click", () => {
        formLugar = null;
        Sonido.sonar("tocar");
        renderMapaActual();
    });
    const borrar = document.getElementById("btn-lugar-borrar");
    if (borrar) {
        borrar.addEventListener("click", () => {
            if (!f.borrar) {
                f.borrar = true;
                borrar.textContent = "Tap again";
                return;
            }
            borrarLugarDeElla(f.id);
        });
    }
    document.getElementById("btn-lugar-ok").addEventListener("click", () => {
        const texto = nombre.value.trim();
        if (!texto) {
            avisoLugar("Give it a name ♥", true);
            Sonido.sonar("no");
            nombre.focus();
            return;
        }
        f.nombre = texto;
        f.recuerdo = recuerdo.value.trim();
        nombre.blur();
        recuerdo.blur();
        if (f.modo === "editar") guardarLugarEditado(f); else sellarLugarNuevo(f);
    });
}

function avisoLugar(texto, error = false) {
    if (formLugar) {
        formLugar.aviso = texto;
        formLugar.error = error;
    }
    const el = document.getElementById("aviso-lugar");
    if (!el) return;
    el.textContent = texto;
    el.classList.toggle("error", error);
}

function sellarLugarNuevo(f) {
    if (!Sensores.geolocationDisponible()) {
        avisoLugar("This phone can't tell where we are.", true);
        return;
    }
    f.buscando = true;
    const ok = document.getElementById("btn-lugar-ok");
    if (ok) ok.disabled = true;
    avisoLugar("Finding where we are…");
    const pedir = intento => navigator.geolocation.getCurrentPosition(pos => {
        if (formLugar !== f) return;
        const precision = pos.coords.accuracy;
        if (Number.isFinite(precision) && precision > PRECISION_LUGAR_PROPIO_M) {
            if (intento < 2) {
                avisoLugar("Getting a better signal…");
                pedir(intento + 1);
                return;
            }
            f.buscando = false;
            f.aviso = `The signal is weak here (±${Math.round(precision)} m). Try again outside or near a window?`;
            f.error = true;
            renderMapaActual();
            return;
        }
        try {
            localStorage.setItem(CLAVE_UBICACION, "1");
        } catch (e) {}
        estadoUbicacion = "ok";
        ultimaPosicion = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            t: Date.now()
        };
        anotarDondeEstamos(pos);
        const nuevo = lugarDeEllaValido({
            id: `propio_${Date.now().toString(36)}`,
            nombre: f.nombre,
            recuerdo: f.recuerdo,
            sello: f.sello,
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            creado: Date.now()
        });
        formLugar = null;
        if (!nuevo) {
            renderMapaActual();
            return;
        }
        lugaresDeElla = [ ...lugaresDeElla, nuevo ];
        ponerLugaresDeElla(lugaresDeElla);
        mapaSeleccion = nuevo.id;
        elegirCiudad(ciudadDe(nuevo.lat, nuevo.lon));
        asegurarCorcho();
        guardarTodo();
        abrirSello(LUGARES.find(l => l.id === nuevo.id));
    }, err => {
        if (formLugar !== f) return;
        f.buscando = false;
        if (err && err.code === 1) estadoUbicacion = "sin";
        f.aviso = err && err.code === 1 ? "Baozi needs to know where you are: allow location for Baozi in the phone settings." : "Couldn't find where we are. Try again in a moment?";
        f.error = true;
        renderMapaActual();
    }, {
        enableHighAccuracy: true,
        timeout: 15e3,
        maximumAge: intento === 1 ? 3e4 : 0
    });
    pedir(1);
}

const PRECISION_LUGAR_PROPIO_M = 100;

function guardarLugarEditado(f) {
    lugaresDeElla = lugaresDeElla.map(l => l.id === f.id ? lugarDeEllaValido({
        ...l,
        nombre: f.nombre,
        recuerdo: f.recuerdo,
        sello: f.sello
    }) || l : l);
    ponerLugaresDeElla(lugaresDeElla);
    formLugar = null;
    guardarTodo();
    Sonido.sonar("guardado");
    renderMapaActual();
}

function borrarLugarDeElla(id) {
    lugaresDeElla = lugaresDeElla.filter(l => l.id !== id);
    ponerLugaresDeElla(lugaresDeElla);
    lugaresReg.desbloqueados.delete(id);
    delete lugaresReg.fechas[id];
    delete lugaresReg.ultimaOfertaMs[id];
    formLugar = null;
    mapaSeleccion = null;
    guardarTodo();
    Sonido.sonar("tocar");
    renderMapaActual();
}

let lugarDelSello = null;

let diaDelSello = null;

function abrirSello(lugar, {dia: dia = null} = {}) {
    if (!mascota || lugaresReg.desbloqueados.has(lugar.id)) return;
    lugarDelSello = lugaresReg.descubrir(mascota, lugar.id, Date.now()) || lugar;
    diaDelSello = dia && dia !== claveDelDia() ? dia : null;
    if (diaDelSello) lugaresReg.fechas[lugar.id] = mediodiaDe(diaDelSello).getTime();
    diario.anotarLugar(lugar.id, diaDelSello ? mediodiaDe(diaDelSello) : new Date);
    alSellar(lugar.id);
    guardarTodo();
    Musica.tocar("descubrimiento");
    conTransicion(() => {
        prepararVista("sello");
        R.renderSello(screenEl, lugarDelSello);
        wireSello(lugarDelSello);
    });
}

function wireSello(lugar) {
    const huella = document.getElementById("huella-sello");
    setTimeout(() => {
        if (!huella || !huella.isConnected) return;
        huella.classList.add("cae");
        Sonido.sonar("hallazgo");
        vibrar([ 40, 30, 80 ]);
    }, 500);
    setTimeout(() => {
        const texto = document.getElementById("frase-sello");
        if (!texto || !texto.isConnected) return;
        escribir(texto, lugar.frase || lugar.dialogo || "", {
            alTerminar: () => {
                const b = document.getElementById("botones-sello");
                if (b) b.classList.remove("oculto");
                const st = document.getElementById("sticker-nuevo");
                if (st) st.classList.remove("oculto");
            }
        });
    }, 1300);
    document.getElementById("btn-sello-despues").addEventListener("click", () => terminarSello(lugar));
    document.getElementById("btn-sello-foto").addEventListener("click", () => {
        Musica.detener(.3);
        conTransicion(() => abrirLenteEnPantalla({
            modo: "foto",
            lugar: lugar.id,
            titulo: lugar.nombre.toUpperCase(),
            dia: diaDelSello,
            alGuardar: () => {
                if (mascota) diario.anotarFoto(diaDelSello ? mediodiaDe(diaDelSello) : new Date);
                guardarTodo();
                mostrarPostal(lugar);
            },
            alSalir: () => mostrarPostal(lugar)
        }));
    });
}

function mostrarPostal(lugar) {
    conTransicion(() => {
        prepararVista("postal");
        const fotoPostal = Camara.fotoDeLugar(lugar.id);
        R.renderPostal(screenEl, lugar, fotoPostal, lugaresReg.fechas[lugar.id] || Date.now());
        const guardarPostal = document.getElementById("btn-postal-guardar");
        if (guardarPostal && fotoPostal) guardarPostal.addEventListener("click", () => Galeria.guardarFotoEnGaleria(fotoPostal, `baozi-${lugar.id}`));
        document.getElementById("btn-postal-listo").addEventListener("click", () => {
            Sonido.sonar("guardado");
            terminarSello(lugar);
        });
    });
}

function terminarSello(lugar) {
    lugarDelSello = null;
    diaDelSello = null;
    mapaSeleccion = lugar.id;
    if (mostrarCartaSiCorresponde({
        lugarDescubierto: lugar.id
    })) return;
    Musica.detener();
    conTransicion(irACasa);
}

function lanzarCorazon(caja) {
    const corazon = document.createElement("img");
    corazon.className = "corazon-mimo";
    corazon.src = arte("final/corazon_rosa.png");
    corazon.alt = "";
    corazon.style.left = `${35 + Math.random() * 30}%`;
    caja.appendChild(corazon);
    corazon.addEventListener("animationend", () => corazon.remove());
}

function abrirPin(opts = {}) {
    prepararVista("director");
    Director.renderPin(screenEl, {
        alOk: () => conTransicion(abrirDirector),
        alSalir: () => conTransicion(() => {
            if (!(opts.alSalir && opts.alSalir())) irACasa();
        })
    });
}

function abrirDirector() {
    Musica.detener();
    prepararVista("director");
    Director.renderDirector(screenEl, {
        sonidoHabilitado: Sonido.sonidoHabilitado,
        cerrar: () => conTransicion(() => {
            if (!Final.retomarDespuesDelDirector()) irACasa();
        }),
        probarGPS: probarGPSDirector,
        ensayar: () => conTransicion(() => Final.abrirPedido({
            ensayo: true
        })),
        pedirYa: () => {
            if (Final.fase() === "dormido") Final.armar();
            conTransicion(() => Final.abrirPedido());
        },
        empezarYa: () => Final.empezarYa(),
        mudanza: {
            estado: () => mudanza.estado,
            previa: () => {
                mudanza = {
                    estado: "llega",
                    desde: 0
                };
                guardarTodo();
                conTransicion(irACasa);
                setTimeout(() => talVezMudanza(), 900);
            },
            deshacer: () => {
                mudanza = {
                    estado: "no",
                    desde: 0
                };
                guardarTodo();
            }
        },
        probarCocina: () => conTransicion(abrirCocinaDePrueba),
        tienda: {
            sumar: n => {
                tienda.monedas += n;
                guardarTodo();
                return tienda.monedas;
            },
            todo: () => tienda.todoDesbloqueado,
            alternarTodo: () => {
                tienda.todoDesbloqueado = !tienda.todoDesbloqueado;
                soltarPeces(Date.now(), tienda.todoDesbloqueado);
                guardarTodo();
            }
        }
    });
}

let watchFinal = null;

let pedidoPendiente = false;

const VISTAS_INTERRUMPIBLES = new Set([ "cara", "consulta", "heladera", "mapa", "mapadia", "jardin" ]);

function dejarDeVigilar() {
    if (watchFinal !== null) {
        Sensores.detenerSeguimientoGPS(watchFinal);
        watchFinal = null;
    }
}

function vigilarLugarFinal() {
    const debe = !!mascota && Final.armada() && document.visibilityState === "visible" && Sensores.geolocationDisponible();
    if (debe && watchFinal === null) {
        watchFinal = Sensores.iniciarSeguimientoGPS((lat, lon, precision) => {
            if (Final.posicionRecibida(lat, lon, precision)) {
                pedidoPendiente = true;
                dejarDeVigilar();
                intentarPedido();
            }
        }, () => {});
    } else if (!debe) {
        dejarDeVigilar();
    }
}

function intentarPedido() {
    if (!pedidoPendiente) return;
    if (!Final.armada() && !Final.fotoPedida()) {
        pedidoPendiente = false;
        return;
    }
    if (!VISTAS_INTERRUMPIBLES.has(controller.vista) || minijuego) return;
    pedidoPendiente = false;
    conTransicion(() => Final.abrirPedido());
}

function probarGPSDirector(el) {
    if (!el) return;
    if (!Sensores.geolocationDisponible()) {
        el.textContent = "No GPS in this browser.";
        return;
    }
    el.textContent = "Locating…";
    navigator.geolocation.getCurrentPosition(pos => {
        const {latitude: latitude, longitude: longitude, accuracy: accuracy} = pos.coords;
        const d = Final.distanciaAlLugar(latitude, longitude);
        const dentro = Final.dentroDelLugar(latitude, longitude, accuracy);
        el.textContent = `${Math.round(d)} m from ${FINAL.lugar.nombre} (±${Math.round(accuracy)} m) — ${dentro ? "INSIDE ✓" : "outside"}`;
        el.className = `director-gps ${dentro ? "ok" : ""}`;
    }, err => {
        el.textContent = err && err.code === 1 ? "Location permission denied." : "No GPS fix right now.";
    }, {
        enableHighAccuracy: true,
        timeout: 15e3,
        maximumAge: 0
    });
}

function cerrarLente() {
    if (lenteAbierto) {
        lenteAbierto.cerrar();
        lenteAbierto = null;
    }
}

const CARAS_STICKER = [ [ "feliz", "ojo_base_energia_alta.png", "boca_base_feliz.png" ], [ "euforico", "ojo_especial_euforico.png", "boca_especial_euforico.png" ], [ "enamorado", "ojo_especial_enamorado.png", "boca_especial_enamorado.png" ], [ "sorprendido", "ojo_especial_sorprendido.png", "boca_especial_sorprendido.png" ], [ "curioso", "ojo_especial_curioso.png", "boca_especial_curioso.png" ], [ "hambriento", "ojo_especial_hambriento.png", "boca_especial_hambriento.png" ], [ "aburrido", "ojo_especial_aburrido.png", "boca_especial_aburrido.png" ], [ "triste", "ojo_especial_decepcionado.png", "boca_especial_decepcionado.png" ], [ "asustado", "ojo_especial_asustado.png", "boca_especial_asustado.png" ], [ "asqueado", "ojo_especial_asqueado.png", "boca_especial_asqueado.png" ], [ "cansada", "ojo_base_energia_baja.png", "boca_base_neutral.png" ], [ "dormida", "ojo_dormida.png", "boca_dormida.png" ] ];

function catalogoStickers() {
    const suya = Personaje.actual();
    const quienes = [ suya, ...Personaje.IDS.filter(q => q !== suya) ];
    const stickers = [];
    for (const quien of quienes) {
        for (const pose of [ "parado", "sentado" ]) {
            for (const [nombre, ojo, boca] of CARAS_STICKER) {
                const p = nombre === "dormida" ? pose === "parado" ? null : "dormido" : pose;
                if (!p) continue;
                stickers.push({
                    id: `${quien}-${pose}-${nombre}`,
                    nombre: `${Personaje.nombre(quien)} ${nombre}`,
                    grupo: quien,
                    pose: pose,
                    html: R.spriteCara(ojo, boca, false, "", {
                        pose: p,
                        quien: quien
                    }),
                    capas: Personaje.capas(ojo, boca, p, quien).map(c => arte(c.src)),
                    lado: 96
                });
            }
        }
    }
    const extras = [ [ "corazon", "final/corazon_rojo.png" ], [ "corazon-rosa", "final/corazon_rosa.png" ], [ "destello", "final/destello.png" ], [ "estrella", "ui/g_estrella@4.png" ], ...Final.dijoQueSi() ? [ [ "anillo", "final/anillo.png" ] ] : [], ...tienda.stickers().map(id => [ `tienda-${id}`, `tienda/sticker_${id}.png` ]) ];
    for (const [id, src] of extras) {
        stickers.push({
            id: `extra-${id}`,
            nombre: id,
            grupo: "extras",
            html: `<img class="sticker-extra" src="${arte(src)}" alt="" draggable="false" />`,
            capas: [ arte(src) ]
        });
    }
    for (const id of amigos.stickers()) {
        const npc = NPCS.find(n => n.id === id);
        if (!npc) continue;
        const src = arte(`npcs/npc_${id}.png`);
        stickers.push({
            id: `npc-${id}`,
            nombre: npc.nombre,
            grupo: "amigos",
            html: `<img class="sticker-extra sticker-npc" src="${src}" alt="" draggable="false" />`,
            capas: [ src ],
            lado: 80
        });
    }
    const deLugares = [ ...lugaresReg.desbloqueados ].filter(tieneSticker);
    for (const id of deLugares) {
        const src = arte(srcStickerLugar(id));
        stickers.push({
            id: `lugar-${id}`,
            nombre: nombreDeLugar(id),
            grupo: "lugares",
            html: `<img class="sticker-extra" src="${src}" alt="" draggable="false" />`,
            capas: [ src ],
            lado: 64
        });
    }
    const mini = quien => R.spriteCara("ojo_especial_euforico.png", "boca_especial_euforico.png", false, "mini", {
        quien: quien
    });
    return {
        stickers: stickers,
        grupos: [ ...quienes.map(q => ({
            id: q,
            nombre: Personaje.nombre(q),
            html: `${mini(q)}<span>${Personaje.nombre(q)}</span>`
        })), {
            id: "extras",
            nombre: "Extras",
            html: `<img class="sticker-extra" src="${arte("final/corazon_rojo.png")}" alt="" /><span>Extras</span>`
        }, ...amigos.stickers().length ? [ {
            id: "amigos",
            nombre: "Friends",
            html: `<img class="sticker-extra" src="${arte(`npcs/npc_${amigos.stickers()[0]}.png`)}" alt="" /><span>Friends</span>`
        } ] : [], ...deLugares.length ? [ {
            id: "lugares",
            nombre: "Places",
            html: `<img class="sticker-extra" src="${arte(srcStickerLugar(deLugares[0]))}" alt="" /><span>Places</span>`
        } ] : [] ],
        iconoSticker: mini(suya)
    };
}

function abrirLenteEnPantalla(opts = {}) {
    cerrarLente();
    prepararVista("lente");
    lenteAbierto = abrirLente(screenEl, {
        ...catalogoStickers(),
        ...opts,
        alSalir: () => {
            lenteAbierto = null;
            (opts.alSalir || (() => conTransicion(irACasa)))();
        },
        alGuardar: foto => {
            lenteAbierto = null;
            if (opts.modo !== "pedido" && opts.tipoFoto !== "final" && foto && !opts.ensayo) fotoParaAmigos(foto);
            (opts.alGuardar || (() => conTransicion(irACasa)))(foto);
        }
    });
}

function abrirLenteDesdeMenu() {
    abrirLenteEnPantalla({
        modo: "foto",
        conVideo: true,
        alGuardar: foto => {
            if (mascota) diario.anotarFoto();
            guardarTodo();
            conTransicion(() => {
                R.renderFeedback(screenEl, foto && foto.tipo === "video" ? "Video saved to the diary" : "Saved to the diary", {
                    icono: "camara"
                });
                prepararVista("feedback");
                setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS + 200);
            });
        }
    });
}

function manejarTapItem(itemId, opts = {}) {
    const resultado = ejecutarItemMenu(itemId, mascota, Date.now());
    if (!resultado) return false;
    if (resultado.tipo === "accion") {
        if (resultado.ok) {
            mostrarFeedbackAccion(itemId, opts);
            guardarTodo();
            return true;
        } else {
            const [titulo, subtitulo] = MOTIVOS_ACCION_FALLIDA[itemId] || [ "Not now", "" ];
            Sonido.sonar("no");
            mostrarAviso(titulo, subtitulo);
        }
        guardarTodo();
    } else if (resultado.tipo === "minijuego") {
        if (mascota.dormida) {
            const [titulo, subtitulo] = MOTIVOS_ACCION_FALLIDA.play;
            Sonido.sonar("no");
            mostrarAviso(titulo, subtitulo);
        } else {
            Sonido.sonar("tocar");
            conTransicion(() => {
                controller.vista = "juegos";
                renderVistaActual();
            });
        }
    } else if (resultado.tipo === "lente") {
        if (Final.fotoPedida()) conTransicion(() => Final.abrirPedido()); else conTransicion(abrirLenteDesdeMenu);
    }
}

function etiquetaFeedback(itemId) {
    return {
        feed: "Yum!",
        water: "Gulp gulp!",
        clean: "Squeaky clean!",
        sleep: mascota.dormida ? "Good night…" : "Good morning!",
        medicine: "All better!"
    }[itemId] || "Done!";
}

const DURACION_FEEDBACK_ACCION_MS = 2400;

const SONIDO_POR_ACCION = {
    feed: "comer",
    water: "beber",
    clean: "limpiar",
    medicine: "medicina"
};

function mostrarFeedbackAccion(itemId, opts = {}) {
    Sonido.sonar(itemId === "sleep" ? mascota.dormida ? "dormir" : "despertar" : SONIDO_POR_ACCION[itemId] || "mimo");
    diario.anotarCuidado();
    ganarMonedas("cuidar");
    if (itemId === "feed" || itemId === "water") eventoDeseo({
        tipo: "comer",
        item: opts.item || (itemId === "water" ? "comida/bebida_agua.png" : "")
    }); else eventoDeseo({
        tipo: "cuidar",
        accion: itemId
    });
    if (itemId === "feed") {
        const comida = opts.item || COMIDA_REL[Math.floor(Math.random() * COMIDA_REL.length)];
        conTransicion(() => R.renderFeedAccion(screenEl, comida));
    } else if (itemId === "water") {
        conTransicion(() => R.renderBeberAccion(screenEl, opts.item || "comida/bebida_agua.png"));
    } else if (itemId === "sleep" && !mascota.dormida) {
        conTransicion(() => R.renderDespertarAccion(screenEl));
    } else if (itemId === "clean") {
        conTransicion(() => R.renderCleanAccion(screenEl));
    } else if (itemId === "medicine") {
        conTransicion(() => R.renderMedicineAccion(screenEl));
    } else if (itemId === "sleep" && mascota.dormida) {
        conTransicion(() => R.renderSleepAccion(screenEl));
    } else {
        mostrarFeedback(etiquetaFeedback(itemId), {
            icono: itemId === "water" ? "gota" : "check"
        });
        return;
    }
    controller.vista = "feedback";
    setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_ACCION_MS);
}

function mostrarFeedback(titulo, opts = {}) {
    controller.vista = "feedback";
    conTransicion(() => R.renderFeedback(screenEl, titulo, opts));
    setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS);
}

function mostrarAviso(titulo, subtitulo) {
    controller.vista = "feedback";
    conTransicion(() => R.renderAviso(screenEl, titulo, subtitulo));
    setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS + 300);
}

let verPalabras = false;

let amigoVisto = null;

let subDe = null;

function resetSubvistas() {
    paginaJuegos = "";
    mesesDeTogether = verCartas = verAlbum = verMeses = verCalendario = verPalabras = false;
    subDe = null;
}

function sincronizarJuegos() {
    juegos.sync(pecesConHistorial(pescaReg.libro).filter(p=>p.rareza && pescaReg.libro[p.id]), escuelaBar, amigos.tejo,
        Math.max(...["easy","normal","hard"].map(leerPisos)));
}

function datosColecciones() {
    sincronizarJuegos();
    const pecesLibro = pecesConHistorial(pescaReg.libro);
    const pescados = pecesLibro.filter(p => pescaReg.libro[p.id]).length;
    const cartas = cartasQueLlegaron().length;
    const meses = mesesDisponibles().length;
    const sellos = LUGARES.filter(l => lugaresReg.desbloqueados.has(l.id)).length;
    const img = (src, w, h) => `<img src="${arte(src)}" alt="" draggable="false" style="width:${w}px;height:${h}px">`;
    return [ {
        id: "album",
        nombre: "Sticker album",
        que: "From the places you visit",
        arte: img("stickers/sticker_westlake.png", 60, 50),
        n: cuantosTiene(lugaresReg.desbloqueados),
        total: TOTAL_ALBUM,
        fondo: "rgb(232,242,226)",
        color: "rgb(120,170,110)"
    }, {
        id: "peces",
        nombre: "Fish book",
        que: "West Lake & Río Magdalena",
        arte: `<span class="col-peces">${img("pesca/pez_koi_dragon.png", 56, 26)}${img("pesca/pez_mandarin.png", 44, 24)}</span>`,
        n: pescados,
        total: pecesLibro.length,
        fondo: "rgb(222,236,244)",
        color: "rgb(96,150,196)"
    }, {
        id: "sellos",
        nombre: "Place stamps",
        que: "One stamp for each place",
        arte: img("pieza/sello_pagoda.png", 56, 56),
        n: sellos,
        total: LUGARES.length,
        fondo: "rgb(246,230,214)",
        color: "rgb(206,120,80)"
    }, {
        id: "palabras",
        nombre: "Baozi's words",
        que: "A new word every day",
        arte: img("ui/col_palabras.png", 64, 52),
        n: palabras.diccionario().length,
        total: PALABRAS.length,
        fondo: "rgb(250,232,236)",
        color: "rgb(206,96,120)"
    }, {
        id: "cartas",
        nombre: "Letters",
        que: "From friends",
        arte: img("ui/col_cartas.png", 64, 52),
        n: cartas,
        total: 0,
        cuenta: cartas === 1 ? "1 letter" : `${cartas} letters`,
        fondo: "rgb(252,236,236)",
        color: "rgb(206,84,96)"
    }, {
        id: "games", nombre: "Minigames", que: "Awards, catches & Tejo",
        arte: img("ui/col_juegos.png",64,52), n: juegos.earned, total: totalLogros,
        fondo: "rgb(252,236,207)", color: "rgb(173,89,54)"
    }, {
        id: "meses",
        nombre: "Our months",
        que: "One a month",
        arte: img("ui/col_meses.png", 64, 52),
        n: meses,
        total: 0,
        cuenta: meses === 1 ? "1 book" : `${meses} books`,
        fondo: "rgb(250,242,220)",
        color: "rgb(214,160,60)"
    } ];
}

function renderConsulta() {
    if (controller.consultaActual === "closet") controller.abrirConsulta("stats");
    const tipo = controller.consultaActual;
    if (subDe && subDe !== tipo) resetSubvistas();
    const tmp = document.createElement("div");
    if (tipo === "colecciones") {
        if (verCartas) R.renderCartas(tmp, cartasQueLlegaron()); else if (verAlbum) R.renderAlbum(tmp, {
            tengo: lugaresReg.desbloqueados,
            nombre: nombreDeLugar
        }); else if (verMeses) R.renderMeses(tmp, mesesDisponibles().map(tapaDelMes), mesEnCurso()); else if (verPalabras) R.renderPalabrasLista(tmp, palabras.diccionario(), PALABRAS.length, hayVoz()); else if (paginaJuegos) {
            sincronizarJuegos();
            tmp.innerHTML = juegos.html(paginaJuegos,arte,pezPorId,amigos.tejo,RIVALES,claveDelDia());
        } else R.renderColecciones(tmp, datosColecciones());
    } else if (tipo === "diary") {
        if (verCartas) R.renderCartas(tmp, cartasQueLlegaron()); else if (verAlbum) R.renderAlbum(tmp, {
            tengo: lugaresReg.desbloqueados,
            nombre: nombreDeLugar
        }); else if (verMeses) R.renderMeses(tmp, mesesDisponibles().map(tapaDelMes), mesEnCurso()); else if (verCalendario) R.renderCalendario(tmp, diario, {
            ...cal,
            hoy: claveDelDia(),
            primera: diario.primeraFecha(),
            saltos: saltosCalendario()
        }); else R.renderDiario(tmp, diario, {
            puedeRepetirFinal: Final.dijoQueSi(),
            cartas: cartasQueLlegaron().length,
            meses: mesesDisponibles().length,
            album: cuantosTiene(lugaresReg.desbloqueados),
            pasos: pasosDeLaTarjeta(),
            ventana: ventanaDiario(),
            preguntaNoche: preguntaParaCabeza(),
            video: Final.dijoQueSi(),
            ...opcionesPagina()
        });
    } else if (tipo === "stats") {
        elegirDeseo();
        const d = deseos.actual();
        R.renderBaozi(tmp, mascota, {
            deseo: d && !finalEnMarcha() && !enCalma("deseo") ? {
                texto: d.texto,
                real: !!d.real,
                estado: deseos.estado,
                progreso: deseos.progreso,
                meta: d.meta || 0
            } : null,
            hayVoz: hayVoz()
        }, amigos, tienda.accesorios(), {
            quien: vistiendoA(),
            dos: hayDosParaVestir(),
            zona: zonaRopa
        });
    } else if (tipo === "traits") R.renderTraits(tmp, mascota); else if (tipo === "npcs") R.renderNpcs(tmp, npcsReg, amigos, {
        progreso: id => amigos.progresoTexto(id, contextoAmigos()),
        verAmigo: amigoVisto
    }); else if (tipo === "shop") {
        if (!estadoTiendaUI.nuevas) {
            estadoTiendaUI.nuevas = new Set(tienda.nuevas().map(c => c.id));
            if (estadoTiendaUI.nuevas.size) catTienda = "nuevo";
            if ([ ...estadoTiendaUI.nuevas ].some(id => /^(nc_|estilo_)/.test(id))) catTienda = "nuestro";
        }
        tienda.marcarVistas();
        R.renderTienda(tmp, tienda, {
            ...estadoTiendaUI,
            cat: catTienda,
            puestos: amigos.puestos(Personaje.actual()),
            peluche: Personaje.IDS.find(q => q !== Personaje.actual()) || "baozi",
            decos: decosDelCuarto()
        });
    } else if (tipo === "ajustes" || tipo === "backup") tmp.innerHTML = R.htmlAjustes(Sonido.sonidoHabilitado(), Donde.activo(), {
        fotos: Camara.cantidadDeFotos(),
        conVideo: Final.dijoQueSi(),
        recordatorios: Recordatorios.estadoRecordatorios(),
        navidad: Fiestas.esTemporadaNavidad()
    }); else if (tipo === "together") tmp.innerHTML = '<div class="tg"></div>'; else R.renderProgress(tmp, mascota, lugaresReg);
    const cabecera = tmp.querySelector(".encabezado-vista");
    if (cabecera) cabecera.remove();
    R.renderCuaderno(screenEl, tipo === "backup" ? "ajustes" : tipo, tmp.innerHTML, estiloCuaderno);
    if (tipo !== "shop") estadoTiendaUI = {};
    if (tipo !== "diary" && tipo !== "colecciones") {
        resetSubvistas();
        anclaDiario = null;
    }
    encuadrarAccesorios(screenEl);
    if (tipo === "shop") wireTienda();
    if (tipo === "together") together?.mount(screenEl.querySelector(".tg"));
    marcarPestanaTogether();
    const pestanaTienda = screenEl.querySelector('.cuaderno-pestanas [data-pestana="shop"]');
    if (pestanaTienda && tienda.nuevas().length) pestanaTienda.classList.add("con-novedad");
    if (tipo === "diary") wireDiario();
    if (tipo === "colecciones") wireColecciones();
    if (tipo !== "npcs") amigoVisto = null; else {
        for (const b of screenEl.querySelectorAll("[data-amigo]")) b.addEventListener("click", () => {
            Sonido.sonar("hoja");
            amigoVisto = b.dataset.amigo;
            renderConsulta();
            const c = screenEl.querySelector(".cuaderno-contenido");
            if (c) c.scrollTop = 0;
        });
        const v = document.getElementById("btn-amigos-volver");
        if (v) v.addEventListener("click", () => {
            Sonido.sonar("tocar");
            amigoVisto = null;
            renderConsulta();
        });
    }
    if (tipo === "diary" || tipo === "colecciones") {
        if (tipo === "colecciones") for (const b of screenEl.querySelectorAll("#btn-cartas-volver, #btn-album-volver, #btn-meses-volver")) b.innerHTML = `${R.glifo("atras")} ${mesesDeTogether && b.id === "btn-meses-volver" ? "Together" : "Collections"}`;
        const ver = document.getElementById("btn-ver-cartas");
        if (ver) ver.addEventListener("click", () => {
            Sonido.sonar("tocar");
            verCartas = true;
            subDe = tipo;
            renderConsulta();
        });
        const volver = document.getElementById("btn-cartas-volver");
        if (volver) volver.addEventListener("click", () => {
            Sonido.sonar("tocar");
            verCartas = false;
            renderConsulta();
        });
        if (verCartas) for (const b of screenEl.querySelectorAll("[data-leer-carta]")) b.addEventListener("click", () => releerCarta(b.dataset.leerCarta));
        const sub = (id, fn) => {
            const b = document.getElementById(id);
            if (b) b.addEventListener("click", () => {
                Sonido.sonar("tocar");
                fn();
                subDe = tipo;
                renderConsulta();
            });
        };
        sub("btn-ver-album", () => verAlbum = true);
        const bPasos = document.getElementById("btn-anotar-pasos-diario");
        if (bPasos) bPasos.addEventListener("click", () => {
            try {
                localStorage.removeItem(CLAVE_PASOS_LUEGO);
            } catch (e) {}
            abrirPreguntaPasos(diaDeLaTarjetaPasos(), {
                volverA: "diario"
            });
        });
        sub("btn-album-volver", () => verAlbum = false);
        sub("btn-ver-meses", () => verMeses = true);
        document.getElementById("btn-meses-como")?.addEventListener("click", () => explain("Our months", t => Sonido.sonar(t)));
        if (mesesDeTogether) document.getElementById("btn-meses-volver")?.addEventListener("click", () => {
            Sonido.sonar("tocar");
            resetSubvistas();
            controller.abrirConsulta("together");
            renderVistaActual();
        }); else sub("btn-meses-volver", () => verMeses = false);
        for (const b of screenEl.querySelectorAll("[data-abrir-mes]")) b.addEventListener("click", () => abrirMes(b.dataset.abrirMes, verMeses ? { tipo: tipo, together: mesesDeTogether } : "diario"));
        const abrirCal = () => {
            verCalendario = true;
            const dia = anclaDiario ? centroDeVentana() : claveDelDia();
            cal = {
                mes: dia.slice(0, 7),
                filtro: cal.filtro || "todo",
                marcado: dia
            };
        };
        sub("btn-ver-calendario", abrirCal);
        sub("btn-semana-calendario", abrirCal);
        for (const b of screenEl.querySelectorAll("[data-cal-volver]")) b.addEventListener("click", () => {
            Sonido.sonar("tocar");
            verCalendario = false;
            renderConsulta();
        });
        if (verCalendario) wireCalendario();
        for (const b of screenEl.querySelectorAll("[data-mover-paginas]")) b.addEventListener("click", () => moverPaginas(b.dataset.moverPaginas));
        const estilo = document.getElementById("btn-estilo-cuaderno");
        if (estilo) estilo.addEventListener("click", () => {
            Sonido.sonar("tocar");
            abrirEstiloCuaderno();
        });
        if (paginaParaMostrar && !verCalendario) {
            const fig = screenEl.querySelector(`.polaroid[data-dia="${paginaParaMostrar}"]`);
            if (fig) fig.scrollIntoView({
                block: "nearest",
                inline: "center"
            });
            if (fig && recienElegida === paginaParaMostrar) {
                fig.classList.add("recien-elegida");
                setTimeout(() => fig.classList.remove("recien-elegida"), 1600);
            }
            paginaParaMostrar = recienElegida = null;
        }
    }
    if (tipo === "stats") {
        const b = screenEl.querySelector("[data-ver-deseo]");
        if (b) b.addEventListener("click", () => abrirDeseo("stats"));
        for (const o of screenEl.querySelectorAll("[data-oir]")) o.addEventListener("click", () => oirPalabra(PALABRAS[Number(o.dataset.oir)], o.dataset.idioma));
    }
    if (tipo === "stats") {
        const quien = vistiendoA();
        const cambio = (son = "guardado") => {
            Personaje.vestir(amigos.ropa);
            {
                const ropa = amigos.puestos(quien);
                if (ropa.length) eventoDeseo({
                    tipo: "estado",
                    puesto: ropa[0],
                    ropa: ropa
                });
            }
            if(guardarTodo()&&quien===Personaje.actual()) together?.auto("look",apiTogether.look());
            Sonido.sonar(son);
            const s = screenEl.querySelector(".cuaderno-contenido"), y = s ? s.scrollTop : 0;
            renderConsulta();
            const s2 = screenEl.querySelector(".cuaderno-contenido");
            if (s2) s2.scrollTop = y;
        };
        for (const b of screenEl.querySelectorAll("[data-accesorio]")) b.addEventListener("click", () => {
            const id = b.dataset.accesorio, llevaba = amigos.lleva(id, quien);
            if (llevaba) amigos.quitar(id, quien); else amigos.poner(id, quien);
            cambio(llevaba ? "tocar" : "ropa");
        });
        for (const b of screenEl.querySelectorAll("[data-vestir-a]")) b.addEventListener("click", () => {
            vestirA = b.dataset.vestirA;
            cambio("tecla");
        });
        for (const b of screenEl.querySelectorAll("[data-zona-ropa]")) b.addEventListener("click", () => {
            zonaRopa = b.dataset.zonaRopa;
            cambio("tecla");
        });
        for (const b of screenEl.querySelectorAll("[data-look]")) b.addEventListener("click", () => {
            const i = Number(b.dataset.look);
            if (amigos.looks[i]) amigos.usarLook(i, quien); else amigos.guardarLook(i, quien);
            cambio();
        });
        for (const b of screenEl.querySelectorAll("[data-borrar-look]")) b.addEventListener("click", () => {
            amigos.looks[Number(b.dataset.borrarLook)] = null;
            cambio("hoja");
        });
        const nada = screenEl.querySelector("[data-desvestir]");
        if (nada) nada.addEventListener("click", () => {
            amigos.desvestir(quien);
            cambio("tocar");
        });
        const azar = screenEl.querySelector("[data-sorpresa]");
        if (azar) azar.addEventListener("click", () => {
            const mia = [ ...amigos.accesorios(), ...tienda.accesorios() ];
            amigos.desvestir(quien);
            for (const [z] of Personaje.ZONAS) {
                const l = mia.filter(a => Personaje.zonaDe(a) === z);
                if (l.length && Math.random() < (z === "cuerpo" || z === "cabeza" ? .85 : .5)) amigos.poner(l[Math.floor(Math.random() * l.length)], quien);
            }
            if (!amigos.puestos(quien).length && mia.length) amigos.poner(mia[Math.floor(Math.random() * mia.length)], quien);
            cambio("hallazgo");
        });
    }
    if (tipo === "ajustes" || tipo === "backup") {
        wireBackup();
        const btnRecordar=document.getElementById("btn-ajuste-recordatorios");
        btnRecordar?.addEventListener("click",async()=>{
            await Recordatorios.alternarRecordatorios();
            if (controller.consultaActual === "ajustes" || controller.consultaActual === "backup") renderConsulta();
        });
        document.getElementById("btn-ver-tutorial").addEventListener("click", () => conTransicion(() => abrirTutorial(() => {
            controller.abrirConsulta("ajustes");
            controller.vista = "consulta";
            renderVistaActual();
        })));
        document.getElementById("btn-ajuste-lugares").addEventListener("click", () => {
            Donde.ponerActivo(!Donde.activo());
            Sonido.sonar("tocar");
            renderConsulta();
        });
        document.getElementById("btn-ajuste-navidad").addEventListener("click", () => {
            Fiestas.ponerNavidad(!Fiestas.esTemporadaNavidad());
            Personaje.ponerAccesorioDeFiesta(FiestaCo.accesorioDelDia());
            Sonido.sonar("tocar");
            renderConsulta();
        });
        document.getElementById("btn-ajuste-sonido").addEventListener("click", () => {
            Sonido.alternarSonido();
            if (!Sonido.sonidoHabilitado()) Musica.detener(.1);
            sonidoDelClima();
            renderConsulta();
        });
    }
    for (const b of screenEl.querySelectorAll(".cuaderno-pestanas [data-pestana]")) {
        // Our months opened from Together: it is still Together's tab.
        if (mesesDeTogether) b.classList.toggle("activa", b.dataset.pestana === "together");
        b.addEventListener("click", () => {
            if (mesesDeTogether) resetSubvistas(); else if (b.dataset.pestana === controller.consultaActual) return;
            Sonido.sonar("tocar");
            controller.abrirConsulta(b.dataset.pestana);
            renderConsulta();
        });
    }
    document.getElementById("btn-volver-consulta").addEventListener("click", () => {
        estadoTiendaUI = {};
        resetSubvistas();
        anclaDiario = null;
        conTransicion(irACasa);
    });
}

function decosDelCuarto() {
    const peluche = Personaje.IDS.find(q => q !== Personaje.actual()) || "baozi";
    const compradas = tienda.decoraciones().map(id => {
        const c = productoTienda(id);
        return {
            id: id,
            nombre: c.nombre,
            arte: id === "peluche" ? `tienda/deco_peluche_${peluche}.png` : c.arte
        };
    });
    const regaladas = amigos.delTipo("decoracion").map(r => ({
        id: r.id,
        nombre: r.nombre,
        arte: r.id === "cuadro" ? `amigos/deco_cuadro_${Personaje.actual()}.png` : r.arte
    }));
    const todas = [...compradas,...regaladas];
    const ids = todas.map(d=>d.id);
    return todas.map(d => ({
        ...d,
        puesta: tienda.estaPuesta(d.id),
        reemplaza: tienda.reemplazaDeco(d.id,ids).map(id=>todas.find(x=>x.id===id)?.nombre || id)
    }));
}

function abrirLibroPeces() {
    const viejo = document.getElementById("libro-hoja");
    if (viejo) viejo.remove();
    if (!pescaReg.vistos) pescaReg.vistos = {};
    const ahoraMismo = {
        momento: momentoDePesca(new Date),
        lluvia: Clima.llueve(Clima.tipo()),
        estacion: estacionDe(new Date)
    };
    const numeros = {};
    const datosLibro = pecesConHistorial(pescaReg.libro).map(p => ({
        id: p.id,
        num: numeros[p.lugar] = (numeros[p.lugar] || 0) + 1,
        hd: PECES_HD.has(p.id),
        mitico: !!p.mitico,
        celestial: !!p.celestial,
        eterno: !!p.eterno,
        nombre: p.nombre,
        lugar: p.lugar,
        rareza: p.rareza,
        cuando: p.cuando || null,
        ahora: PECES.includes(p) && pezDisponible(p, {
            ...ahoraMismo,
            lugar: p.lugar
        }),
        pista: pistaDe(p),
        nota: notaDe(p.id),
        cm: p.cm || null,
        grande: pescaReg.grande[p.id] || 0,
        n: pescaReg.libro[p.id] || 0,
        nuevo: (pescaReg.libro[p.id] || 0) > 0 && !pescaReg.vistos[p.id]
    }));
    screenEl.insertAdjacentHTML("beforeend", R.htmlLibroPeces(datosLibro));
    const hoja = document.getElementById("libro-hoja");
    const cerrarLibro = () => {
        Sonido.sonar("tocar");
        hoja.remove();
    };
    const detalle = document.getElementById("libro-detalle");
    const fl = {
        lugar: "lago",
        r: "todos",
        c: "todos",
        falta: false,
        pag: 0
    };
    const pasa = t => (fl.r === "todos" || t.dataset.r === fl.r) && (fl.c === "todos" || (fl.c === "ahora" ? t.dataset.ahora === "1" : t.dataset.c.split(" ").includes(fl.c))) && (!fl.falta || t.classList.contains("sin"));
    const claseDe = t => t.classList.contains("mitico") || t.classList.contains("leyenda") ? "leyendas" : `r${t.dataset.r}`;
    const pintarLibro = () => {
        const lista = hoja.querySelector(`[data-libro-pagina="${fl.lugar}"]`);
        const tiles = [ ...lista.querySelectorAll("[data-pez]") ];
        const cols = Math.max(3, Math.floor((lista.clientWidth + 4) / 96));
        const alto = Math.max(168, parseFloat(getComputedStyle(lista).maxHeight) || 168);
        const paginas = [ [] ];
        let usado = 0, seccion = null, enFila = 0;
        for (const t of tiles.filter(pasa)) {
            const s = claseDe(t), grande = s === "leyendas";
            const porFila = grande ? Math.max(1, Math.floor(cols / 2)) : cols;
            const nueva = s !== seccion;
            if (nueva || enFila >= porFila) {
                const fila = grande ? 143 : 71;
                if (usado + fila + (nueva ? 25 : 0) > alto + 5 && paginas[paginas.length - 1].length) {
                    paginas.push([]);
                    usado = 25;
                } else if (nueva) usado += 25;
                usado += fila;
                seccion = s;
                enFila = 0;
            }
            enFila++;
            paginas[paginas.length - 1].push(t);
        }
        fl.pag = Math.max(0, Math.min(fl.pag, paginas.length - 1));
        const ver = new Set(paginas[fl.pag]), secciones = new Set(paginas[fl.pag].map(claseDe));
        for (const t of tiles) t.classList.toggle("oculto", !ver.has(t));
        for (const h of lista.querySelectorAll(".libro-seccion")) h.classList.toggle("oculto", !secciones.has(h.dataset.tier));
        document.getElementById("libro-vacio").classList.toggle("oculto", ver.size > 0);
        document.getElementById("libro-num").textContent = `${fl.pag + 1} / ${paginas.length}`;
        document.getElementById("libro-ant").disabled = fl.pag === 0;
        document.getElementById("libro-sig").disabled = fl.pag >= paginas.length - 1;
        lista.scrollTop = 0;
    };
    for (const grupo of [ "r", "c" ]) for (const b of hoja.querySelectorAll(`[data-lf-${grupo}]`)) b.addEventListener("click", () => {
        Sonido.sonar("tocar");
        fl[grupo] = b.getAttribute(`data-lf-${grupo}`);
        fl.pag = 0;
        for (const o of hoja.querySelectorAll(`[data-lf-${grupo}]`)) {
            o.classList.toggle("puesto", o === b);
            o.setAttribute("aria-pressed", String(o === b));
        }
        pintarLibro();
    });
    const bFalta = hoja.querySelector("[data-lf-falta]");
    bFalta.addEventListener("click", () => {
        Sonido.sonar("tocar");
        fl.falta = !fl.falta;
        fl.pag = 0;
        bFalta.classList.toggle("puesto", fl.falta);
        bFalta.setAttribute("aria-pressed", String(fl.falta));
        pintarLibro();
    });
    document.getElementById("libro-ant").addEventListener("click", () => {
        Sonido.sonar("tocar");
        fl.pag--;
        pintarLibro();
    });
    document.getElementById("libro-sig").addEventListener("click", () => {
        Sonido.sonar("tocar");
        fl.pag++;
        pintarLibro();
    });
    for (const b of hoja.querySelectorAll("[data-libro-lugar]")) {
        b.addEventListener("click", () => {
            Sonido.sonar("tocar");
            detalle.classList.add("oculto");
            for (const o of hoja.querySelectorAll("[data-libro-lugar]")) o.classList.toggle("puesto", o === b);
            for (const pg of hoja.querySelectorAll("[data-libro-pagina]")) pg.classList.toggle("oculto", pg.dataset.libroPagina !== b.dataset.libroLugar);
            fl.lugar = b.dataset.libroLugar;
            fl.pag = 0;
            pintarLibro();
        });
    }
    pintarLibro();
    queueMicrotask(pintarLibro);
    setTimeout(pintarLibro, 60);
    for (const b of hoja.querySelectorAll("[data-pez]")) {
        b.addEventListener("click", () => {
            const p = datosLibro.find(x => x.id === b.dataset.pez);
            if (!p) return;
            Sonido.sonar("tocar");
            detalle.innerHTML = R.htmlDetallePez(p);
            detalle.className = `libro-detalle t-${p.eterno ? `celestial t-eterno e-${p.id}` : p.celestial ? "celestial" : p.mitico ? "mitico" : `r${p.rareza}`}${p.n ? "" : " sin-pescar"}`;
            encuadrarPez(detalle.querySelector(".libro-detalle-arte"));
            if (p.nuevo) {
                p.nuevo = false;
                pescaReg.vistos[p.id] = 1;
                b.classList.remove("nuevo");
                Sonido.sonar("hallazgo");
                guardarTodo();
                const pest = hoja.querySelector(`[data-libro-lugar="${p.lugar}"] .libro-nuevos`);
                const quedan = datosLibro.filter(x => x.lugar === p.lugar && x.nuevo).length;
                if (pest) quedan ? pest.textContent = `${quedan} new` : pest.remove();
            }
            document.getElementById("btn-libro-detalle-volver").addEventListener("click", () => detalle.classList.add("oculto"));
            const repetir = detalle.querySelector("[data-replay-catch]");
            if (repetir) repetir.addEventListener("click", () => {
                if (hoja.querySelector(".libro-replay") || !(pescaReg.libro[p.id] > 0)) return;
                const sala = document.createElement("div");
                sala.className = "libro-replay";
                sala.setAttribute("role", "dialog");
                sala.setAttribute("aria-label", "Replay " + p.nombre);
                sala.setAttribute("aria-modal", "true");
                hoja.appendChild(sala);
                detalle.inert = true;
                const volver = document.createElement("button");
                volver.type = "button";
                volver.className = "boton chico libro-replay-volver";
                volver.textContent = "← Back";
                const cerrar = () => {
                    if (!sala.isConnected) return;
                    sala.remove();
                    detalle.inert = false;
                    repetir.focus({ preventScroll: true });
                };
                let escena;
                try {
                    escena = reproducirCaptura(sala, p.id, {
                        libro: pescaReg.libro, arte, sonar: n => Sonido.sonar(n), vibrar,
                        alCerrar: () => setTimeout(cerrar, 700)
                    });
                } catch (e) { cerrar(); console.error("Could not replay catch", e); return; }
                if (!escena) { cerrar(); return; }
                const salir = () => { escena.cancelar?.(); cerrar(); };
                volver.addEventListener("pointerdown", e => e.stopPropagation());
                volver.addEventListener("click", e => { e.stopPropagation(); salir(); });
                sala.addEventListener("keydown", e => {
                    if (e.key === "Escape") { e.preventDefault(); salir(); }
                });
                sala.appendChild(volver);
                volver.focus({ preventScroll: true });
            });

        });
    }
    document.getElementById("btn-libro-cerrar").addEventListener("click", cerrarLibro);
    hoja.addEventListener("click", e => {
        if (e.target === hoja) cerrarLibro();
    });
}

function encuadrarPez(caja) {
    const im = caja && caja.querySelector("img");
    if (!im || im.classList.contains("libro-sellado")) return;
    const poner = () => {
        const w = im.naturalWidth, h = im.naturalHeight, W = caja.clientWidth - 14, H = caja.clientHeight - 22;
        if (!w || W < 40 || H < 40) return;
        const cabe = Math.min(W / w, H / h), k = w > 120 ? cabe : Math.max(1, Math.min(5, Math.floor(cabe), Math.max(3, Math.round(130 / w))));
        im.style.cssText = `zoom:1;width:${Math.round(w * k)}px;height:${Math.round(h * k)}px;max-width:none;max-height:none`;
    };
    im.complete && im.naturalWidth ? poner() : im.addEventListener("load", poner, {
        once: true
    });
}

function wireColecciones() {
    for(const btn of screenEl.querySelectorAll("[data-page-game]")) btn.onclick=()=>{
        Sonido.sonar("hoja");
        paginaJuegos=btn.dataset.pageGame;
        renderConsulta();
    };
    for (const b of screenEl.querySelectorAll("[data-coleccion]")) {
        b.addEventListener("click", () => {
            Sonido.sonar("tocar");
            const que = b.dataset.coleccion;
            if (que === "games") paginaJuegos = "games";
            if (que === "peces") {
                abrirLibroPeces();
                return;
            }
            if (que === "sellos") {
                resetSubvistas();
                conTransicion(() => abrirMapa());
                return;
            }
            if (que === "album") verAlbum = true; else if (que === "cartas") verCartas = true; else if (que === "meses") verMeses = true; else if (que === "palabras") verPalabras = true;
            subDe = "colecciones";
            renderConsulta();
            const c = screenEl.querySelector(".cuaderno-contenido");
            if (c) c.scrollTop = 0;
        });
    }
    const volver = document.getElementById("btn-col-volver");
    if (volver) volver.addEventListener("click", () => {
        Sonido.sonar("tocar");
        resetSubvistas();
        renderConsulta();
    });
    for (const o of screenEl.querySelectorAll("[data-oir]")) o.addEventListener("click", () => oirPalabra(PALABRAS[Number(o.dataset.oir)], o.dataset.idioma));
}

let vestirA = null;

let zonaRopa = "todo";

const hayDosParaVestir = () => !!mudanza && mudanza.estado === "vive";

const vistiendoA = () => hayDosParaVestir() && Personaje.IDS.includes(vestirA) ? vestirA : Personaje.actual();

let estadoTiendaUI = {};

const cajaAcc = new Map;

function encuadrarAccesorios(raiz) {
    for (const im of raiz.querySelectorAll(".acc-vista img")) {
        const poner = () => {
            let c = cajaAcc.get(im.src);
            if (!c) {
                const w = im.naturalWidth, h = im.naturalHeight;
                if (!w) return;
                const l = document.createElement("canvas");
                l.width = w;
                l.height = h;
                const x = l.getContext("2d", {
                    willReadFrequently: true
                });
                x.drawImage(im, 0, 0);
                const d = x.getImageData(0, 0, w, h).data;
                let x0 = w, y0 = h, x1 = -1, y1 = -1;
                for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 20) {
                    x0 = Math.min(x0, i);
                    x1 = Math.max(x1, i);
                    y0 = Math.min(y0, j);
                    y1 = Math.max(y1, j);
                }
                if (x1 < 0) return;
                c = [ x0, y0, x1 - x0 + 1, y1 - y0 + 1, w, h ];
                cajaAcc.set(im.src, c);
            }
            const [x0, y0, cw, ch, w, h] = c, v = im.parentElement, vw = v.clientWidth || 64, vh = v.clientHeight || 44;
            const k = Math.min((vw - 4) / cw, (vh - 4) / ch, 4 * 154 / w);
            im.style.cssText = `width:${w * k}px;height:${h * k}px;left:${(vw - cw * k) / 2 - x0 * k}px;top:${(vh - ch * k) / 2 - y0 * k}px`;
        };
        im.complete && im.naturalWidth ? poner() : im.addEventListener("load", poner, {
            once: true
        });
    }
}

let catTienda = null;

function wireTienda() {
    const repintar = cambios => {
        estadoTiendaUI = {
            ...estadoTiendaUI,
            ...cambios
        };
        const scroll = screenEl.querySelector(".cuaderno-contenido");
        const y = cambios.sub || cambios.temaTienda || cambios.arriba ? 0 : scroll ? scroll.scrollTop : 0;
        const fila = screenEl.querySelector(".tb-filtros");
        const x = fila ? fila.scrollLeft : 0;
        renderConsulta();
        const scroll2 = screenEl.querySelector(".cuaderno-contenido");
        if (scroll2) scroll2.scrollTop = y;
        const fila2 = screenEl.querySelector(".tb-filtros");
        if (fila2) fila2.scrollLeft = x;
    };
    for (const b of screenEl.querySelectorAll("[data-cat-tienda]")) {
        b.addEventListener("click", () => {
            if (catTienda === b.dataset.catTienda && b.classList.contains("activa")) return;
            for (const t of screenEl.querySelectorAll("[data-producto]")) if (catTienda !== "nuevo" && estadoTiendaUI.nuevas) estadoTiendaUI.nuevas.delete(t.dataset.producto);
            catTienda = b.dataset.catTienda;
            Sonido.sonar("tocar");
            estadoTiendaUI = {
                ...estadoTiendaUI,
                busqueda: "",
                confirmar: null,
                recien: null,
                falta: null
            };
            renderConsulta();
            const scroll = screenEl.querySelector(".cuaderno-contenido");
            if (scroll) scroll.scrollTop = 0;
        });
    }
    const buscador = screenEl.querySelector(".tb-buscar");
    const filtrar = cambios => repintar({
        busqueda: buscador ? buscador.elements.q.value.trim() : "",
        recien: null,
        falta: null,
        ...cambios,
        arriba: true
    });
    screenEl.querySelector("[data-buscar-tienda]")?.addEventListener("click", () => {
        Sonido.sonar("tecla");
        filtrar({
            buscando: !estadoTiendaUI.buscando,
            busqueda: "",
            coleccion: "",
            orden: "",
            estado: ""
        });
    });
    if (buscador) {
        buscador.addEventListener("submit", e => {
            e.preventDefault();
            filtrar({});
        });
        buscador.elements.q.addEventListener("input", e => {
            if (!e.target.value && estadoTiendaUI.busqueda) filtrar({});
        });
        for (const f of buscador.querySelectorAll("[data-filtro-tienda]")) f.addEventListener("change", () => filtrar({
            [f.dataset.filtroTienda]: f.value
        }));
    }
    for (const b of screenEl.querySelectorAll("[data-sub-tienda], [data-tema-tienda]")) {
        b.addEventListener("click", () => {
            Sonido.sonar("tecla");
            repintar(b.dataset.subTienda ? {
                sub: b.dataset.subTienda
            } : {
                temaTienda: b.dataset.temaTienda
            });
        });
    }
    for (const b of screenEl.querySelectorAll("[data-comprar], [data-previa]")) b.addEventListener("click", () => verPrevia(b.dataset.comprar || b.dataset.previa, repintar));
    for (const b of screenEl.querySelectorAll("[data-alternar-deco]")) {
        b.addEventListener("click", async () => {
            const id = b.dataset.alternarDeco;
            const propias = decosDelCuarto(), d = propias.find(x=>x.id===id);
            if (!d) return;
            const cuarto=tienda.cuarto;
            if (!d.puesta && d.reemplaza.length &&
                !await confirmar(`Place ${d.nombre}?`, `${d.reemplaza.join(", ")} will go into storage in this room. Nothing will be lost.`, {aceptar:"Place",imagen:arte(d.arte)})) return;
            if(tienda.cuarto!==cuarto)return;
            const puesta = tienda.alternarDeco(id,propias.map(x=>x.id));
            guardarTodo();
            Sonido.sonar(puesta ? "guardado" : "tocar");
            repintar({
                confirmar: null,
                recien: null,
                falta: null
            });
        });
    }
    for (const b of screenEl.querySelectorAll("[data-poner-cuarto]")) {
        b.addEventListener("click", () => {
            if (!tienda.ponerCuarto(b.dataset.ponerCuarto)) return;
            aplicarCuarto();
            guardarTodo();
            Sonido.sonar("guardado");
            repintar({
                confirmar: null,
                recien: null,
                falta: null
            });
        });
    }
    for (const b of screenEl.querySelectorAll("[data-jardin-mascota]")) b.addEventListener("click", () => abrirJardinMascota(b.dataset.jardinMascota));
    for (const b of screenEl.querySelectorAll("[data-sub-casa]")) {
        b.addEventListener("click", () => {
            Sonido.sonar("tecla");
            repintar({
                subCasa: b.dataset.subCasa,
                sub: estadoTiendaUI.sub || "All"
            });
        });
    }
    for (const b of screenEl.querySelectorAll("[data-poner-mascota]")) {
        b.addEventListener("click", () => {
            if (!tienda.ponerMascota(b.dataset.ponerMascota || null)) return;
            guardarTodo();
            Sonido.sonar(tienda.mascota ? "guardado" : "tocar");
            repintar({
                confirmar: null,
                recien: null,
                falta: null
            });
        });
    }
}

let jardinMascota = null;

function abrirJardinMascota(id, extra = {}) {
    if (jardinMascota || !id || !tienda.tiene(id) || finalOcupado()) return null;
    jardinMascota = abrirMascota({
        id: id,
        reg: tienda.mascotitas,
        tienda: tienda,
        mias: () => tienda.mascotas(),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        guardar: guardarTodo,
        ganar: n => tienda.ganar("mascota", n),
        comprarPiel: (q, piel) => {
            const ok = tienda.comprarPiel(q, piel);
            if (ok) guardarTodo();
            return ok;
        },
        alCerrar: () => {
            jardinMascota = null;
            renderVistaActual();
        },
        ...extra
    });
    return jardinMascota;
}

let previaAbierta = null;

function comprarEnTienda(c) {
    if (!c || tienda.comprar(c.id) !== "ok") return false;
    if (c.tipo === "decoracion") tienda.recibirDeco(c.id,[...amigos.decoraciones(),...tienda.decoraciones()]);
    if (c.tipo === "accesorio") {
        amigos.poner(c.acc || c.id, Personaje.actual());
        Personaje.vestir(amigos.ropa);
    }
    if (c.tipo === "cuarto") {
        tienda.ponerCuarto(c.id);
        aplicarCuarto();
    }
    if (c.tipo === "mascota") tienda.ponerMascota(c.id);
    Sonido.sonar("compra");
    vibrar([ 15, 30, 15 ]);
    if (diario) diario.anotarHito(`Bought: ${c.nombre}`);
    guardarTodo();
    return true;
}

function nuestroDePrueba({con: con, c: c, muestra: muestra}) {
    const cuarto = NuestroCuarto.desdeObjeto(nuestroReg.aObjeto());
    const muebles = [ ...MUEBLES_TIENDA.map(m => m[0]), ...NC_ITEMS.map(m => m[0]) ].filter(id => muestra || id === c.id || tienda.tiene(id));
    if (muestra) {
        cuarto.piezas = muestra.map(([id, x, y]) => ({
            id: id,
            x: x,
            y: y,
            f: false
        }));
        cuarto.estilo = {
            pared: "n_flores",
            zocalo: "depto",
            piso: "depto"
        };
    }
    if (c.tipo === "estilo" && con) cuarto.estilo[c.parte] = c.estilo;
    return {
        arte: arte,
        cuarto: cuarto,
        catalogo: catalogoNuestro({
            cuartos: tienda.cuartos(),
            decos: decosDelCuarto(),
            peces: pecesConHistorial(pescaReg.libro).filter(p => (pescaReg.libro[p.id] || 0) > 0 && p.rareza > 0),
            sellados: [ ...lugaresReg ? lugaresReg.desbloqueados : [] ],
            muebles: muebles,
            estilos: []
        }),
        personajes: [ Personaje.actual() ],
        mascota: null,
        alGuardar: () => {}
    };
}

function verPrevia(id, repintar = () => {}) {
    const c = productoTienda(id);
    if (!c || previaAbierta) return null;
    Sonido.sonar("hoja");
    previaAbierta = abrirPrevia({
        c: c,
        tienda: tienda,
        arte: arte,
        sprite: (ojo, boca, clase = "", opts = {}) => R.spriteCara(ojo, boca, false, clase, opts),
        sonar: n => Sonido.sonar(n),
        stats: () => mascota.stats,
        canaActual: () => ORDEN_CANAS.filter(q => q === "bambu" || tienda.tiene(q)).pop(),
        estadoPieza: estadoPieza,
        decos: decosDelCuarto(),
        nuestro: nuestroDePrueba,
        foto: () => {
            const f = Camara.todasLasFotos().filter(x => x.dataUrl && x.tipo !== "final");
            return f.length ? f[f.length - 1].dataUrl : null;
        },
        comprar: comprarEnTienda,
        regalar: tienda.disponibles().includes(c) ? piel => {
            previaAbierta?.cerrar();
            const suya = c.tipo === "mascota" ? pielDeRegalo(c.id, piel) : null, t = apiTogether.thing(c.id, suya);
            together?.wrap({id: c.id, piel: suya, name: t.name, html: t.html, price: t.price}, () => {
                if (controller.vista === "consulta") repintar({recien: null, falta: null});
            });
        } : null,
        deseado: () => !!together?.wished(c.id),
        desear: () => together?.link?.linked ? together.wish(c.id) : (apiTogether.tell("Together first", "Link your two phones in the Together tab, and they will see your wishlist."), null),
        meta: id => {
            tienda.ponerMeta(id);
            guardarTodo();
        },
        alCerrar: comprado => {
            previaAbierta = null;
            aplicarCuarto();
            if (controller.vista !== "consulta") return;
            repintar({
                recien: comprado ? c.id : null,
                falta: null
            });
        }
    });
    return previaAbierta;
}

let urlVideoDiario = null;

let decorando = null;

let paginaParaMostrar = null;

function opcionesPagina() {
    const cat = catalogoStickers();
    const html = new Map(cat.stickers.map(s => [ s.id, s.html ]));
    return {
        htmlSticker: id => html.get(id) || "",
        cuaderno: estiloCuaderno,
        preguntaDe: preguntaParaPolaroid
    };
}

function abrirDecorarDia(clave, estilo = undefined, transicion = true) {
    const entrada = diario && diario.entradaDe(clave);
    if (!entrada) return;
    const empezar = () => {
        if (decorando && decorando.ui) decorando.ui.destruir();
        controller.vista = "decorar";
        actualizarMarco();
        screenEl.classList.add("sin-margen");
        const inicial = estilo !== undefined ? estilo : entrada.estilo || null;
        decorando = {
            clave: clave,
            estilo: inicial,
            ui: null
        };
        const cat = catalogoStickers();
        const op = {
            puedeRepetirFinal: false,
            htmlSticker: id => (cat.stickers.find(s => s.id === id) || {}).html || "",
            cuaderno: estiloCuaderno,
            edicion: true
        };
        decorando.ui = abrirDecorar(screenEl, {
            entrada: entrada,
            estilo: inicial,
            catalogo: {
                stickers: cat.stickers,
                grupos: cat.grupos
            },
            htmlPagina: e => R.htmlPolaroid({
                ...entrada,
                estilo: e
            }, op),
            sonar: n => Sonido.sonar(n),
            alCambiar: e => {
                if (decorando) decorando.estilo = e;
            },
            alListo: e => {
                diario.ponerEstilo(clave, e);
                guardarTodo();
                Sonido.sonar("guardado");
                terminarDecorar(clave, irAlDiario);
            },
            alPalabras: e => {
                diario.ponerEstilo(clave, e);
                guardarTodo();
                terminarDecorar(clave, () => abrirEscribir({
                    clave: clave,
                    alDiario: true
                }));
            }
        });
    };
    if (transicion) conTransicion(empezar); else empezar();
}

function terminarDecorar(clave, despues) {
    if (decorando && decorando.ui) decorando.ui.destruir();
    decorando = null;
    paginaParaMostrar = clave;
    conTransicion(despues);
}

function abrirEstiloCuaderno() {
    const viejo = document.getElementById("velo-estilo");
    if (viejo) viejo.remove();
    screenEl.insertAdjacentHTML("beforeend", R.htmlEstiloCuaderno(estiloCuaderno));
    const velo = document.getElementById("velo-estilo");
    velo.addEventListener("click", e => {
        if (e.target === velo || e.target.closest("#btn-estilo-listo")) {
            Sonido.sonar("tocar");
            velo.remove();
            return;
        }
        const b = e.target.closest("[data-estilo-hojas], [data-estilo-anillos], [data-estilo-papel]");
        if (!b) return;
        const campo = b.dataset.estiloHojas ? "hojas" : b.dataset.estiloAnillos ? "anillos" : "papel";
        estiloCuaderno = limpiarCuaderno({
            ...estiloCuaderno,
            [campo]: b.dataset[`estilo${campo[0].toUpperCase()}${campo.slice(1)}`]
        });
        guardarTodo();
        Sonido.sonar("tocar");
        const scroll = screenEl.querySelector(".tira-diario");
        const x = scroll ? scroll.scrollLeft : 0;
        renderConsulta();
        const scroll2 = screenEl.querySelector(".tira-diario");
        if (scroll2) scroll2.scrollLeft = x;
        abrirEstiloCuaderno();
    });
}

const nombreDeLugar = id => (LUGARES.find(l => l.id === id) || {}).nombre || "a special place";

const LUGARES_CON_FOTO_ARTE = new Set([ "westlake", "longjing", "lingyin" ]);

const arteDeRecuerdo = id => LUGARES_CON_FOTO_ARTE.has(id) ? arte(`lugares/lugar_${id}.png`) : tieneSticker(id) ? arte(srcStickerLugar(id)) : null;

function fechaCortaHoy() {
    const f = new Date;
    return `${f.toLocaleString("en-US", {
        month: "short"
    }).toUpperCase()} ${f.getDate()}`;
}

function abrirElRestaurante() {
    if (restaurante) restaurante.destruir();
    prepararVista("restaurante");
    Musica.detener(.3);
    restaurante = abrirRestaurante(screenEl, {
        arte: arte,
        clima: () => Clima.tipo(),
        sprite: (ojo, boca) => R.spriteCara(ojo, boca),
        cambiarCara: (el, ojo, boca) => R.cambiarCara(el, ojo, boca),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        reg: restauranteReg,
        tienda: tienda,
        sellados: lugaresReg.desbloqueados,
        nombreLugar: nombreDeLugar,
        amigos: NPCS.filter(n => !n.hefang).map(n => ({
            id: n.id,
            nombre: n.nombre,
            conocido: (npcsReg.vecesEncontrado[n.id] || 0) > 0
        })),
        nombre: Personaje.nombre(),
        guardar: () => guardarTodo(),
        alSalir: () => conTransicion(irACasa),
        alCerrarTurno: ({paga: paga, felices: felices, sobras: sobras, visita, completo, platos, notasVisita}) => {
            // Meeting a special guest at the restaurant introduces them in Friends once.
            const invitado = NPCS.find(n => n.hefang && n.id === visita);
            const nuevoAmigo = !!(invitado && notasVisita?.length && !npcsReg.vecesEncontrado[invitado.id]);
            if (nuevoAmigo) npcsReg.vecesEncontrado[invitado.id] = 1;
            if (completo) eventoAmigos({tipo:"hacer", ev:{tipo:"restaurante", completo, felices, platos:platos||[]}}, {sinVisita:true});
            if (paga) tienda.ganar("restaurante", paga);
            for (const id of sobras) tienda.darComida(id, 1);
            if (felices) {
                mascota.resultadoMinijuego(Math.min(felices, 10), Date.now());
                diario.anotarJuego(paga);
            }
            if (paga) setTimeout(() => mostrarMonedas(paga), 400);
            return nuevoAmigo ? invitado.nombre : null;
        }
    });
}

function abrirCocinaDePrueba() {
    if (restaurante) restaurante.destruir();
    prepararVista("restaurante");
    Musica.detener(.3);
    const reg = new Restaurante;
    for (const r of RECETAS_REST) reg.compradas.add(r.id);
    restaurante = abrirRestaurante(screenEl, {
        prueba: true,
        arte: arte,
        sprite: (ojo, boca) => R.spriteCara(ojo, boca),
        cambiarCara: (el, ojo, boca) => R.cambiarCara(el, ojo, boca),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        reg: reg,
        tienda: {
            monedas: 0,
            gastar: () => false,
            ganar: () => {},
            darComida: () => {}
        },
        sellados: new Set,
        nombreLugar: nombreDeLugar,
        amigos: NPCS.filter(n => !n.hefang).map(n => ({
            id: n.id,
            nombre: n.nombre,
            conocido: true
        })),
        nombre: Personaje.nombre(),
        guardar: () => {},
        alSalir: () => {
            if (restaurante) restaurante.destruir();
            restaurante = null;
            conTransicion(abrirDirector);
        },
        alCerrarTurno: () => {}
    });
}

function abrirPalabra() {
    palabras.ver(claveDelDia());
    guardarTodo();
    conTransicion(() => {
        prepararVista("palabra");
        renderVistaActual();
    });
}

function oirPalabra(p, idioma) {
    if (!p) return;
    const ok = idioma === "zh" ? decirEnVoz(p.zh, "zh-CN") : decirEnVoz(p.es.replace(/[¡!¿?]/g, ""), "es-ES");
    if (!ok) Sonido.sonar("no");
}

function renderPalabraActual() {
    const p = palabras.deHoy(claveDelDia());
    R.renderPalabra(screenEl, p, {
        fecha: fechaCortaHoy(),
        voz: hayVoz()
    });
    const en = (id, fn) => {
        const b = document.getElementById(id);
        if (b) b.addEventListener("click", fn);
    };
    en("btn-oir-es", () => oirPalabra(p, "es"));
    en("btn-oir-zh", () => oirPalabra(p, "zh"));
    en("btn-palabra-fechas", () => {
        Sonido.sonar("tocar");
        abrirFechas();
    });
    en("btn-palabra-listo", () => {
        Sonido.sonar("tocar");
        conTransicion(irACasa);
    });
}

function haceCuanto(clave) {
    const [y, m, d] = clave.split("-").map(Number);
    const dias = Math.round(((new Date).setHours(12, 0, 0, 0) - new Date(y, m - 1, d, 12).getTime()) / 864e5);
    if (dias <= 1) return "yesterday";
    if (dias < 14) return `${dias} days ago`;
    if (dias < 60) return `${Math.round(dias / 7)} weeks ago`;
    return `${Math.round(dias / 30)} months ago`;
}

let ultimoSueno = "";

function suenoDeBaozi() {
    const hoy = claveDelDia();
    const recuerdos = [];
    for (const f of Camara.todasLasFotos()) {
        if (!f || !f.dataUrl || !f.dia || f.dia === hoy || f.tipo === "final") continue;
        recuerdos.push({
            clave: `f${f.clave || f.t}`,
            src: f.dataUrl,
            que: f.lugar ? nombreDeLugar(f.lugar) : "a photo we took",
            dia: f.dia,
            propia: true
        });
    }
    for (const id of lugaresReg.desbloqueados) {
        const src = arteDeRecuerdo(id);
        const t = lugaresReg.fechas && lugaresReg.fechas[id];
        if (!src || !t) continue;
        const dia = claveDelDia(new Date(t));
        if (dia === hoy) continue;
        recuerdos.push({
            clave: `l${id}`,
            src: src,
            que: nombreDeLugar(id),
            dia: dia,
            propia: false
        });
    }
    const opciones = recuerdos.length > 1 ? recuerdos.filter(r => r.clave !== ultimoSueno) : recuerdos;
    const aniversarios = opciones.filter(o => o.propia && typeof o.dia === "string" && o.dia < hoy && o.dia.slice(5) === hoy.slice(5));
    const grupo = aniversarios.length && Math.random() < .5 ? aniversarios : opciones;
    const r = grupo.length ? grupo[Math.floor(Math.random() * grupo.length)] : null;
    if (r) ultimoSueno = r.clave;
    const viejo = screenEl.querySelector(".burbuja-sueno");
    if (viejo) viejo.remove();
    if (globoTemporal) {
        globoTemporal = "";
        clearTimeout(timeoutGlobo);
        renderVistaActual();
    }
    const caja = screenEl.querySelector(".caja-cara");
    const pant = screenEl.getBoundingClientRect();
    const c = caja ? caja.getBoundingClientRect() : {
        left: pant.left + pant.width / 2,
        top: pant.top + pant.height / 2,
        width: 0,
        height: 0
    };
    const x = Math.min(pant.width - 250, Math.max(8, c.left - pant.left + c.width * .55));
    const y = Math.max(6, c.top - pant.top - 150);
    const el = document.createElement("div");
    el.className = "burbuja-sueno";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = r ? `<span class="sueno-bolita sb1"></span><span class="sueno-bolita sb2"></span><div class="nube-sueno"><img class="${r.propia ? "" : "arte"}" src="${r.src}" alt="" draggable="false" /><div class="texto-sueno"><b>${Personaje.nombre().toUpperCase()} IS DREAMING OF…</b>${r.que}, ${haceCuanto(r.dia)}</div></div>` : `<span class="sueno-bolita sb1"></span><span class="sueno-bolita sb2"></span><div class="nube-sueno"><img class="arte" src="${arte("comida/comida_dumpling.png")}" alt="" draggable="false" /><div class="texto-sueno"><b>${Personaje.nombre().toUpperCase()} IS DREAMING OF…</b>a mountain of dumplings</div></div>`;
    screenEl.appendChild(el);
    Sonido.sonar("tocar");
    const quitar = () => {
        el.classList.add("se-va");
        setTimeout(() => el.remove(), 400);
    };
    el.addEventListener("click", quitar);
    setTimeout(() => el.isConnected && quitar(), 6500);
}

function resumenDe(mes, conExtras = false) {
    return resumenDelMes(mes, {
        entradas: diario ? diario.entradas : [],
        fotosDelDia: k => Camara.fotosDelDia(k).filter(f => f.tipo !== "final"),
        nombreLugar: nombreDeLugar,
        arteLugar: arteDeRecuerdo,
        conSticker: tieneSticker,
        ...conExtras ? extrasDelMes(mes) : {}
    });
}

function extrasDelMes(mes) {
    const [y, m] = mes.split("-").map(Number);
    const dias = new Date(y, m, 0).getDate();
    const claves = Array.from({
        length: dias
    }, (_, k) => `${mes}-${String(k + 1).padStart(2, "0")}`);
    const hoy = claveDelDia();
    const preguntas = claves.map(k => {
        const q = preguntasReg.respondida(k);
        return q && q.pregunta ? {
            texto: q.pregunta.texto,
            tipo: q.pregunta.tipo,
            respuesta: q.respuesta,
            nota: q.nota,
            d: Number(k.slice(8))
        } : null;
    }).filter(Boolean);
    const aUTC = k => Date.UTC(Number(k.slice(0, 4)), Number(k.slice(5, 7)) - 1, Number(k.slice(8, 10)));
    const vistas = new Set(palabras.vistas);
    const idx = [];
    if (palabras.desde) for (const k of claves) {
        if (k < palabras.desde || k > hoy) continue;
        const i = Math.round((aUTC(k) - aUTC(palabras.desde)) / 864e5) % PALABRAS.length;
        if (vistas.has(i) && !idx.includes(i)) idx.push(i);
    }
    const puntos = [];
    for (const k of claves) for (const p of Donde.pinesDe(k).pines) puntos.push({
        lat: p.lat,
        lon: p.lon,
        d: Number(k.slice(8))
    });
    for (const [id, t] of Object.entries(lugaresReg ? lugaresReg.fechas : {})) {
        const k = claveDelDia(new Date(t));
        const l = LUGARES.find(x => x.id === id);
        if (l && k.startsWith(mes)) puntos.push({
            lat: l.lat,
            lon: l.lon,
            d: Number(k.slice(8))
        });
    }
    const sig = m === 12 ? 1 : m + 1;
    const corto = MESES_CORTOS[sig - 1];
    const proximo = todasLasFechas().filter(f => f.mes === sig).sort((a, b) => a.dia - b.dia).map(f => `${corto} ${f.dia} · ${f.nombre}`);
    const anterior = mesAnterior(`${mes}-01`), previo = resumenDe(anterior);
    return {
        juntos: juntosDelMes(mes),
        antes: previo ? { nombre: nombreDelMes(anterior), pasos: previo.pasos } : null,
        hastaHoy: mes === mesDe(hoy),
        preguntas: preguntas,
        palabras: idx.map(i => PALABRAS[i]),
        puntos: puntos,
        proximo: proximo
    };
}

function mapaParaElMes(puntos = []) {
    const cuenta = {};
    for (const p of puntos) {
        const c = ciudadDe(p.lat, p.lon);
        cuenta[c.id] = (cuenta[c.id] || 0) + 1;
    }
    const masVisitada = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a])[0];
    const otra = masVisitada && masVisitada !== "hangzhou" ? Corcho.listo(masVisitada) : null;
    if (otra) return {
        src: otra.png,
        w: otra.enc.w,
        h: otra.enc.h,
        pos: (la, lo) => Corcho.posicion(la, lo, masVisitada),
        max: 3
    };
    const real = Corcho.listo("hangzhou");
    if (real) return {
        src: real.png,
        w: real.enc.w,
        h: real.enc.h,
        pos: (la, lo) => Corcho.posicion(la, lo, "hangzhou"),
        max: 3
    };
    return {
        src: arte("pieza/mapa.png"),
        w: 320,
        h: 150,
        pos: (la, lo) => {
            const p = posicionEnMapa(la, lo);
            return {
                x: p.x * 320,
                y: p.y * 150
            };
        },
        max: 5
    };
}

const CARAS_MES = {
    feliz: [ "ojo_base_energia_alta.png", "boca_base_feliz.png" ],
    dormida: [ "ojo_dormida.png", "boca_dormida.png" ]
};

const caraMes = cara => CARAS_MES[cara] || [ `ojo_especial_${cara}.png`, `boca_especial_${cara}.png` ];

function mesesDisponibles() {
    if (!diario) return [];
    const actual = mesDe(claveDelDia());
    const meses = [ ...new Set(diario.entradas.map(e => mesDe(e.fecha))) ].filter(m => /^\d{4}-\d{2}$/.test(m) && m < actual).sort().reverse();
    return meses.filter(m => resumenDe(m));
}

// Everything shared in Together that month, for its book and for its cover.
const juntosDelMes = mes => together?.link?.linked ? monthTogether(together.rows, mes) : null;
function tapaDelMes(mes) {
    const r = resumenDe(mes), j = juntosDelMes(mes), foto = r?.fotosDestacadas.find(f => f.propia) || r?.fotosDestacadas[0];
    return {
        mes: mes,
        nombre: nombreDelMes(mes),
        anio: mes.slice(0, 4),
        foto: foto?.foto || null,
        propia: !!foto?.propia,
        pasos: r?.pasos || 0,
        paginas: r?.paginas || 0,
        fotos: r?.fotos || 0,
        juntos: j ? j.hearts[0] + j.hearts[1] + j.letters + j.envelopes + j.presents + j.visits + j.answers + j.photos + j.drawn + j.wishes : 0
    };
}
function mesEnCurso() {
    const hoy = claveDelDia(), mes = mesDe(hoy), dias = new Date(Number(hoy.slice(0, 4)), Number(hoy.slice(5, 7)), 0).getDate(), d = Number(hoy.slice(8, 10));
    return { ...tapaDelMes(mes), listo: !!resumenDe(mes), faltan: dias - d, avance: Math.round(d / dias * 100) };
}

let mesAbierto = null;

let librito = null;

let mesRevisado = null;

function entregarMes(mes) {
    if (!mesesReg.entregados.includes(mes)) mesesReg.entregados.push(mes);
    guardarTodo();
}

function abrirMes(mes, volver) {
    // Peeking at this month doesn't replace the finished book that arrives on the 1st.
    if (mes < mesDe(claveDelDia())) entregarMes(mes);
    mesAbierto = {
        mes: mes,
        volver: volver
    };
    conTransicion(() => {
        prepararVista("mes");
        renderVistaActual();
    });
}

function renderMesActual() {
    const r = mesAbierto && resumenDe(mesAbierto.mes, true);
    if (!r) {
        mesAbierto = null;
        irACasa();
        return;
    }
    if (librito) librito.destruir();
    if (Sonido.sonidoHabilitado() && Musica.escenaSonando() !== "carta") Musica.tocar("carta");
    librito = abrirLibrito(screenEl, r, {
        carita: a => R.caritaAnimo(a),
        baozi: (cara, quien) => R.spriteCara(...caraMes(cara), false, "", quien ? {
            quien: quien
        } : {}),
        capas: (cara, quien) => Personaje.capas(...caraMes(cara), "parado", quien || Personaje.actual()).map(c => arte(c.src)),
        sticker: id => arte(srcStickerLugar(id)),
        companero: mudanza.estado === "vive" ? companeroId() : null,
        quien: Personaje.actual(),
        nombre: mascota ? mascota.nombre : "",
        personaje: Personaje.nombre(),
        mapa: mapaParaElMes(r.puntos || []),
        guardar: (url, nombre) => Galeria.guardarFotoEnGaleria(url, nombre),
        arte: arte,
        vibrar: ms => vibrar(ms),
        sonar: n => Sonido.sonar(n),
        alCerrar: () => {
            const volver = mesAbierto ? mesAbierto.volver : "casa";
            librito = null;
            mesAbierto = null;
            Musica.detener();
            conTransicion(volver?.tipo ? () => {
                // Back on the shelf, where this little book came from.
                resetSubvistas();
                if (volver.tipo === "colecciones") subDe = "colecciones";
                verMeses = true;
                mesesDeTogether = volver.together;
                controller.abrirConsulta(volver.tipo);
                controller.vista = "consulta";
                renderVistaActual();
            } : volver === "diario" ? irAlDiario : volver === "together" ? () => {
                controller.abrirConsulta("together");
                controller.vista = "consulta";
                renderVistaActual();
            } : irACasa);
        }
    });
}

function talVezEntregarMes() {
    if (!mascota || controller.vista !== "cara" || visita || !puedeComentar() || finalEnMarcha()) return false;
    if (performance.now() - abiertaDesdeMs < 8e3) return false;
    const mes = mesAnterior(claveDelDia());
    if (mesesReg.entregados.includes(mes) || mesRevisado === mes) return false;
    if (!resumenDe(mes)) {
        mesRevisado = mes;
        return false;
    }
    Musica.tocar("carta");
    vibrar([ 20, 60, 20 ]);
    conTransicion(() => {
        prepararVista("sobremes");
        renderVistaActual();
    });
    return true;
}

function renderSobreMesActual() {
    const mes = mesAnterior(claveDelDia());
    R.renderSobreMes(screenEl, nombreDelMes(mes));
    document.getElementById("btn-mes-luego").addEventListener("click", () => {
        entregarMes(mes);
        Musica.detener();
        Sonido.sonar("tocar");
        conTransicion(irACasa);
    });
    document.getElementById("btn-mes-abrir").addEventListener("click", () => {
        Sonido.sonar("tocar");
        abrirMes(mes, "casa");
    });
}

function ventanaDiario() {
    const todas = diario.todasRecientes();
    const N = R.VENTANA_DIARIO;
    const maxInicio = Math.max(0, todas.length - N);
    let inicio = 0;
    const buscar = c => todas.findIndex(e => e.fecha === c);
    if (paginaParaMostrar && buscar(paginaParaMostrar) >= 0) {
        const i = buscar(paginaParaMostrar);
        const actual = anclaDiario ? Math.max(0, buscar(anclaDiario)) : 0;
        inicio = i >= actual && i < actual + N ? actual : Math.min(maxInicio, Math.max(0, i - Math.floor(N / 2)));
    } else if (anclaDiario) {
        const i = buscar(anclaDiario);
        inicio = i < 0 ? 0 : Math.min(maxInicio, i);
    }
    anclaDiario = inicio > 0 ? todas[inicio].fecha : null;
    return {
        entradas: todas.slice(inicio, inicio + N),
        masNuevas: inicio > 0,
        masViejas: inicio + N < todas.length
    };
}

function centroDeVentana() {
    const v = ventanaDiario();
    return v.entradas.length ? v.entradas[Math.floor(v.entradas.length / 2)].fecha : claveDelDia();
}

function moverPaginas(hacia) {
    Sonido.sonar("tocar");
    const todas = diario.todasRecientes();
    const N = R.VENTANA_DIARIO;
    const actual = anclaDiario ? Math.max(0, todas.findIndex(e => e.fecha === anclaDiario)) : 0;
    const paso = N - 3;
    const inicio = hacia === "nuevas" ? Math.max(0, actual - paso) : Math.min(Math.max(0, todas.length - N), actual + paso);
    anclaDiario = inicio > 0 ? todas[inicio].fecha : null;
    renderConsulta();
    const tira = screenEl.querySelector(".tira-diario");
    if (tira && hacia === "nuevas") tira.scrollLeft = tira.scrollWidth;
}

function saltosCalendario() {
    const hoy = claveDelDia();
    const primera = diario.primeraFecha();
    const [y, m, d] = hoy.split("-").map(Number);
    const s = [ {
        id: "hoy",
        nombre: "Today",
        glifo: "check"
    } ];
    if (primera && primera < hoy) s.push({
        id: "primero",
        nombre: "Our first day",
        glifo: "corazon"
    });
    const haceMes = claveDelDia(new Date(y, m - 2, Math.min(d, new Date(y, m - 1, 0).getDate())));
    const haceAnio = claveDelDia(new Date(y - 1, m - 1, Math.min(d, new Date(y - 1, m, 0).getDate())));
    if (primera && haceMes >= primera.slice(0, 7) + "-01") s.push({
        id: "mes",
        nombre: "1 month ago",
        glifo: "girar"
    });
    if (primera && haceAnio >= primera.slice(0, 7) + "-01") s.push({
        id: "anio",
        nombre: "1 year ago",
        glifo: "girar"
    });
    return s;
}

function destinoSalto(id) {
    const hoy = claveDelDia();
    const [y, m, d] = hoy.split("-").map(Number);
    if (id === "primero") return diario.primeraFecha() || hoy;
    if (id === "mes") return claveDelDia(new Date(y, m - 2, Math.min(d, new Date(y, m - 1, 0).getDate())));
    if (id === "anio") return claveDelDia(new Date(y - 1, m - 1, Math.min(d, new Date(y - 1, m, 0).getDate())));
    return hoy;
}

function wireCalendario() {
    const cont = screenEl.querySelector(".calendario-diario");
    if (!cont) return;
    cont.addEventListener("click", e => {
        const flecha = e.target.closest("[data-cal-mes]");
        if (flecha && !flecha.disabled) {
            Sonido.sonar("tocar");
            cal.mes = R.sumarMes(cal.mes, Number(flecha.dataset.calMes));
            renderConsulta();
            return;
        }
        const salto = e.target.closest("[data-cal-ir]");
        if (salto) {
            Sonido.sonar("tocar");
            const dia = destinoSalto(salto.dataset.calIr);
            cal.mes = dia.slice(0, 7);
            cal.marcado = dia;
            renderConsulta();
            return;
        }
        const filtro = e.target.closest("[data-cal-filtro]");
        if (filtro) {
            Sonido.sonar("tocar");
            cal.filtro = filtro.dataset.calFiltro;
            renderConsulta();
            return;
        }
        const dia = e.target.closest("[data-cal-dia]");
        if (dia) {
            Sonido.sonar("tocar");
            cal.marcado = dia.dataset.calDia;
            verCalendario = false;
            paginaParaMostrar = recienElegida = dia.dataset.calDia;
            renderConsulta();
        }
    });
}

let diaVideoSi = null;

function abrirVideoSi() {
    Final.videosDelSi().then(vs => {
        const v = vs.find(x => x.principal) || vs[0];
        if (!v) return;
        Sonido.sonar("tocar");
        const otros = vs.filter(x => x !== v);
        const viejo = document.getElementById("velo-video");
        if (viejo) viejo.remove();
        if (urlVideoDiario) URL.revokeObjectURL(urlVideoDiario);
        const url = urlVideoDiario = URL.createObjectURL(v.blob);
        const velo = document.createElement("div");
        velo.id = "velo-video";
        velo.className = "velo-video";
        velo.setAttribute("role", "dialog");
        velo.setAttribute("aria-label", "Our video");
        velo.innerHTML = `<button class="boton-volver velo-video-cerrar" type="button" aria-label="Close">${R.glifo("cerrar")}</button>\n          <div class="velo-video-caja">\n            <div class="velo-video-titulo">OUR VIDEO ♥<span>${fechaLegible(claveDelDia(new Date(v.empezo)))}</span></div>\n            <video src="${url}" controls playsinline autoplay preload="metadata"></video>\n            <div class="velo-video-botones"><button class="boton chico" type="button" data-guardar-video="principal">Save to Photos</button>${otros.map(o => `<button class="boton chico boton-fantasma" type="button" data-guardar-video="${o.parte}">Save clip ${o.parte}</button>`).join("")}</div>\n          </div>`;
        document.getElementById("app").appendChild(velo);
        const cerrar = () => {
            const vid = velo.querySelector("video");
            if (vid) vid.pause();
            velo.remove();
        };
        velo.addEventListener("click", ev => {
            if (ev.target === velo || ev.target.closest(".velo-video-cerrar")) {
                Sonido.sonar("tocar");
                cerrar();
                return;
            }
            const b = ev.target.closest("[data-guardar-video]");
            if (!b) return;
            if (b.dataset.guardarVideo === "principal") Galeria.guardarVideoEnGaleria(v.blob, "nuestro-video"); else {
                const o = otros.find(x => String(x.parte) === b.dataset.guardarVideo);
                if (o) Galeria.guardarVideoEnGaleria(o.blob, `nuestro-video-${o.parte}`);
            }
        });
    }).catch(() => {});
}

function wireDiario() {
    medianoche.diary(screenEl.querySelector(".cabeza-diario"));
    if (Final.dijoQueSi()) {
        Final.videosDelSi().then(vs => {
            const v = vs.find(x => x.principal) || vs[0];
            diaVideoSi = v && v.empezo ? claveDelDia(new Date(v.empezo)) : null;
        }).catch(() => {});
    }
    const verVideo = document.getElementById("btn-ver-video");
    if (verVideo) verVideo.addEventListener("click", () => abrirVideoSi());
    const escribirBtn = document.getElementById("btn-escribir-hoy");
    if (escribirBtn) escribirBtn.addEventListener("click", () => conTransicion(() => abrirEscribir({
        clave: null,
        alDiario: false
    })));
    const preguntaBtn = document.getElementById("btn-pregunta-noche");
    if (preguntaBtn) preguntaBtn.addEventListener("click", () => {
        Sonido.sonar("tocar");
        abrirPregunta(claveDelDiaLogico(), "diario");
    });
    for (const fig of screenEl.querySelectorAll(".polaroid")) wirePolaroid(fig);
    const dias = [ ...screenEl.querySelectorAll(".polaroid") ].map(f => f.dataset.dia).filter(d => Donde.hayMapa(d));
    MapaDia.hacerPendientes(dias, refrescarPolaroid);
}

function confirmarBorrarFoto(clave, src) {
    Sonido.sonar("tocar");
    const capa = document.createElement("div");
    capa.className = "capa-borrar-foto";
    capa.innerHTML = `\n    <div class="papel hoja-borrar-foto" role="dialog" aria-label="Delete photo">\n      <img src="${src}" alt="" draggable="false" />\n      <div class="hoja-borrar-texto"><b>Delete this photo?</b><small>It can't be undone.</small></div>\n      <div class="fila-botones">\n        <button class="boton boton-fantasma" id="btn-borrar-no" type="button">Keep it</button>\n        <button class="boton boton-peligro" id="btn-borrar-si" type="button">Delete</button>\n      </div>\n    </div>`;
    document.getElementById("app").appendChild(capa);
    const cerrar = () => capa.remove();
    capa.querySelector("#btn-borrar-no").addEventListener("click", () => {
        Sonido.sonar("tocar");
        cerrar();
    });
    capa.addEventListener("click", e => {
        if (e.target === capa) cerrar();
    });
    capa.querySelector("#btn-borrar-si").addEventListener("click", async () => {
        capa.querySelector("#btn-borrar-si").disabled = true;
        await Camara.borrarFoto(clave);
        Sonido.sonar("mimo");
        cerrar();
        renderVistaActual();
    });
}

function guardarFotoBaozi(src, dia) {
    const im = new Image;
    im.onload = () => {
        const c = document.createElement("canvas");
        c.width = im.naturalWidth * 5;
        c.height = im.naturalHeight * 5;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = false;
        x.drawImage(im, 0, 0, c.width, c.height);
        Galeria.guardarFotoEnGaleria(c.toDataURL("image/png"), "baozi-dia-" + dia);
    };
    im.src = src;
}

function wirePolaroid(fig) {
    fig.addEventListener("click", e => {
        if (e.target.closest("[data-decorar]")) {
            Sonido.sonar("tocar");
            abrirDecorarDia(fig.dataset.dia);
            return;
        }
        const nota = e.target.closest("[data-leer-carta]");
        if (nota) {
            releerCarta(nota.dataset.leerCarta);
            return;
        }
        if (e.target.closest("[data-ver-clips]")) {
            Sonido.sonar("tocar");
            abrirClips(fig.dataset.dia);
            return;
        }
        if (e.target.closest("[data-ver-pregunta]")) {
            Sonido.sonar("tocar");
            paginaParaMostrar = fig.dataset.dia;
            abrirPregunta(fig.dataset.dia, "diario");
            return;
        }
        if (e.target.closest("[data-ver-mapa]")) {
            Sonido.sonar("tocar");
            abrirMapaDia(fig.dataset.dia);
            return;
        }
        if (e.target.closest("[data-guardar-foto]")) {
            const img = fig.querySelector("img.imagen-polaroid");
            if (img && img.classList.contains("mapa-polaroid")) {
                const m = MapaDia.mapaDe(fig.dataset.dia);
                if (m) Galeria.guardarFotoEnGaleria(m.grande, "baozi-mapa-" + fig.dataset.dia);
            } else if (img && img.classList.contains("foto-real")) Galeria.guardarFotoEnGaleria(img.src, "baozi-" + fig.dataset.dia); else if (img && img.classList.contains("foto-baozi")) guardarFotoBaozi(img.src, fig.dataset.dia);
            return;
        }
        if (e.target.closest("[data-repetir-final]")) {
            conTransicion(() => Final.repetir());
            return;
        }
        if (e.target.closest("[data-borrar-foto]")) {
            const img = fig.querySelector("img.imagen-polaroid.foto-real");
            if (img && img.dataset.clave && img.dataset.tipo !== "final") confirmarBorrarFoto(img.dataset.clave, img.src);
            return;
        }
        if (e.target.closest("button, a")) return;
        Sonido.sonar("hoja");
        abrirLibroEn(fig.dataset.dia);
    });
}

function abrirLibroEn(dia) {
    if (!diario || !diario.entrada(dia)) return;
    const op = opcionesPagina();
    abrirLibro(document.getElementById("app"), dia, {
        dias: () => [ ...diario.entradas ].map(e => e.fecha).sort(),
        entrada: k => diario.entrada(k),
        htmlSticker: op.htmlSticker,
        catalogo: () => catalogoStickers(),
        alGuardarEstilo: (d, estilo) => {
            diario.ponerEstilo(d, estilo);
            guardarTodo();
        },
        nombreLugar: nombreDeLugar,
        buscarCarta: id => cartasEntregadas.includes(id) ? buscarCarta(id) : null,
        preguntaDe: preguntaParaPolaroid,
        lugaresDelDia: d => Donde.pinesDe(d).pines.length,
        fotoT: d => (FotoDia.de(d) || {}).t || 0,
        videoDe: d => !!diaVideoSi && d === diaVideoSi,
        alVerVideo: () => abrirVideoSi(),
        sonar: n => Sonido.sonar(n),
        alDecorar: d => {
            Sonido.sonar("tocar");
            abrirDecorarDia(d);
        },
        alEscribir: d => {
            Sonido.sonar("tocar");
            conTransicion(() => abrirEscribir({
                clave: d === claveDelDiaLogico() ? null : d,
                alDiario: true
            }));
        },
        alLeerCarta: id => {
            cerrarLibro();
            releerCarta(id);
        },
        alVerPregunta: d => {
            Sonido.sonar("tocar");
            paginaParaMostrar = d;
            abrirPregunta(d, "diario");
        },
        alCerrar: d => {
            paginaParaMostrar = d;
            if (controller.vista === "consulta" && controller.consultaActual === "diary") renderConsulta();
        }
    });
}

async function abrirClips(dia, i = 0) {
    const lista = Clips.delDia(dia);
    const viejo = document.getElementById("velo-clips");
    if (viejo) viejo.remove();
    if (!lista.length) return;
    i = Math.max(0, Math.min(lista.length - 1, i));
    const c = lista[i];
    const blob = await Clips.video(c.id);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    screenEl.insertAdjacentHTML("beforeend", R.htmlClips({
        dia: dia,
        i: i,
        total: lista.length,
        dur: c.dur
    }));
    const velo = document.getElementById("velo-clips");
    const v = velo.querySelector("video");
    v.src = url;
    v.play().catch(() => {});
    let borrar = false;
    const cerrarlo = () => {
        v.pause();
        URL.revokeObjectURL(url);
        velo.remove();
    };
    velo.addEventListener("click", async ev => {
        const b = ev.target.closest("button");
        if (ev.target === velo || b && b.id === "btn-clips-cerrar") {
            Sonido.sonar("tocar");
            cerrarlo();
            return;
        }
        if (!b) return;
        if (b.dataset.irClip) {
            Sonido.sonar("tocar");
            cerrarlo();
            abrirClips(dia, i + Number(b.dataset.irClip));
        } else if (b.id === "btn-clip-galeria") {
            const r = await Galeria.guardarVideoEnGaleria(blob, `baozi-video-${dia}`);
            if (r === "compartido" || r === "descargado") {
                Sonido.sonar("guardado");
                b.textContent = "Saved ♥";
            }
        } else if (b.id === "btn-clip-borrar") {
            if (!borrar) {
                borrar = true;
                b.textContent = "Tap again";
                return;
            }
            await Clips.borrar(c.id);
            cerrarlo();
            Sonido.sonar("tocar");
            refrescarPolaroid(dia);
            if (Clips.delDia(dia).length) abrirClips(dia, i);
        }
    });
}

function refrescarPolaroid(dia) {
    if (controller.vista === "mapadia" && mapaDiaAbierto === dia) {
        renderMapaDiaActual();
        return;
    }
    if (controller.vista !== "consulta" || controller.consultaActual !== "diary") return;
    const vieja = screenEl.querySelector(`.polaroid[data-dia="${dia}"]`);
    const e = diario && diario.entradaDe(dia);
    if (!vieja || !e) return;
    const caja = document.createElement("div");
    caja.innerHTML = R.htmlPolaroid(e, {
        puedeRepetirFinal: Final.dijoQueSi(),
        ...opcionesPagina()
    });
    const nueva = caja.firstElementChild;
    vieja.replaceWith(nueva);
    wirePolaroid(nueva);
}

let mapaDiaAbierto = null;

let relojesMapaDia = [];

function abrirMapaDia(dia) {
    if (!MapaDia.mapaDe(dia)) return;
    mapaDiaAbierto = dia;
    conTransicion(() => {
        prepararVista("mapadia");
        renderVistaActual();
    });
    MapaDia.hacerPendientes([ dia ], refrescarPolaroid);
}

function volverAlDiario() {
    relojesMapaDia.forEach(clearTimeout);
    relojesMapaDia = [];
    mapaDiaAbierto = null;
    conTransicion(() => {
        controller.abrirConsulta("diary");
        renderVistaActual();
    });
}

function renderMapaDiaActual() {
    relojesMapaDia.forEach(clearTimeout);
    relojesMapaDia = [];
    const dia = mapaDiaAbierto;
    const mapa = dia && MapaDia.mapaDe(dia);
    if (!mapa) {
        controller.abrirConsulta("diary");
        renderVistaActual();
        return;
    }
    const {pines: pines, orden: orden} = Donde.pinesDe(dia);
    R.renderMapaDia(screenEl, {
        dia: dia,
        mapa: mapa,
        pines: pines,
        puntos: Donde.puntosDe(dia),
        fotos: Camara.fotosDelDia(dia).length
    });
    document.getElementById("btn-volver-mapa-dia").addEventListener("click", volverAlDiario);
    acomodarMapaDia(mapa, orden);
}

function acomodarMapaDia(mapa, orden) {
    const marco = document.getElementById("mapa-dia-marco");
    const hoja = screenEl.querySelector(".mapa-dia-hoja");
    if (!marco || !hoja) return;
    const W = MapaDia.GRANDE.w, H = MapaDia.GRANDE.h;
    const libreAncho = screenEl.clientWidth - hoja.offsetWidth - 52;
    const libreAlto = screenEl.clientHeight - 28;
    let k = Math.min(2, libreAncho / W, libreAlto / H);
    if (k >= 2) k = 2;
    k = Math.max(1, k);
    marco.style.width = `${Math.round(W * k)}px`;
    marco.style.height = `${Math.round(H * k)}px`;
    const pos = (mapa.pos || []).map(([x, y]) => [ x * k, y * k ]);
    const puestas = [];
    for (const chip of marco.querySelectorAll(".chip-hora")) {
        const p = pos[Number(chip.dataset.pin)];
        if (!p) continue;
        const w = chip.offsetWidth, h = chip.offsetHeight;
        const x = Math.max(2, Math.min(W * k - w - 2, p[0] - w / 2));
        const opciones = [ p[1] + 4, p[1] - 16 - h, p[1] - h / 2 ];
        let y = opciones[0];
        for (const yy of opciones) {
            const dentro = yy >= 2 && yy + h <= H * k - 2;
            const choca = puestas.some(q => x < q.x + q.w + 2 && q.x < x + w + 2 && yy < q.y + q.h + 2 && q.y < yy + h + 2);
            if (dentro && !choca) {
                y = yy;
                break;
            }
        }
        y = Math.max(2, Math.min(H * k - h - 2, y));
        puestas.push({
            x: x,
            y: y,
            w: w,
            h: h
        });
        chip.style.left = `${Math.round(x)}px`;
        chip.style.top = `${Math.round(y)}px`;
    }
    const pj = document.getElementById("mapa-dia-personaje");
    if (!pj || !orden.length) return;
    const lado = pj.offsetWidth || 44;
    const ponerEn = (i, mirarA) => {
        const p = pos[i];
        if (!p) return;
        pj.style.left = `${Math.round(p[0] - lado / 2)}px`;
        pj.style.top = `${Math.round(p[1] - lado + 4)}px`;
        if (mirarA !== undefined && pos[mirarA]) pj.classList.toggle("al-reves", pos[mirarA][0] < p[0]);
    };
    pj.classList.add("sin-transicion");
    ponerEn(orden[0], orden[1]);
    void pj.offsetWidth;
    pj.classList.remove("sin-transicion");
    orden.slice(1).forEach((i, n) => {
        relojesMapaDia.push(setTimeout(() => {
            if (controller.vista !== "mapadia") return;
            const antes = orden[n];
            pj.classList.toggle("al-reves", pos[i] && pos[antes] && pos[i][0] < pos[antes][0]);
            ponerEn(i);
        }, 700 + n * 1100));
    });
}

let borradorHoy = null;

let escribiendo = {
    clave: null,
    alDiario: false
};

function irAlDiario() {
    mesesDeTogether = verCartas = verAlbum = verMeses = verCalendario = false;
    controller.abrirConsulta("diary");
    controller.vista = "consulta";
    renderVistaActual();
}

function abrirEscribir(como = null) {
    if (como) escribiendo = {
        clave: como.clave || null,
        alDiario: !!como.alDiario
    };
    controller.vista = "escribir";
    actualizarMarco();
    screenEl.classList.add("sin-margen");
    const claveHoy = claveDelDiaLogico();
    const pasado = !!escribiendo.clave && escribiendo.clave !== claveHoy;
    const clave = pasado ? escribiendo.clave : claveHoy;
    const guardada = diario.entrada(clave);
    const entrada = !pasado && borradorHoy ? {
        ...guardada || {},
        ...borradorHoy
    } : guardada;
    const fotos = pasado ? Camara.fotosDelDia(clave) : [ ...Camara.fotosDelDia(claveHoy), ...claveHoy !== claveDelDia() ? Camara.fotosDelDia(claveDelDia()) : [] ];
    renderEscribirLibro(screenEl, {
        entrada: entrada,
        foto: fotos.length ? fotos[fotos.length - 1] : null,
        fotoBaozi: (FotoDia.de(clave) || {}).dataUrl || null,
        clave: pasado ? clave : null
    });
    let animo = entrada && entrada.animo ? entrada.animo : null;
    const texto = document.getElementById("texto-hoy");
    const personaje = document.getElementById("escribir-personaje");
    const recordar = () => {
        if (!pasado) borradorHoy = {
            animo: animo,
            texto: texto.value
        };
    };
    for (const b of screenEl.querySelectorAll("[data-animo]")) {
        b.addEventListener("click", () => {
            animo = b.dataset.animo;
            for (const o of screenEl.querySelectorAll("[data-animo]")) {
                o.classList.toggle("elegido", o === b);
                o.setAttribute("aria-checked", String(o === b));
            }
            const a = ANIMOS.find(x => x.id === animo);
            personaje.innerHTML = R.spriteCara(a.ojo, a.boca, false, "rebote");
            const grande = screenEl.querySelector(".libro-cara-grande");
            if (grande && grande !== personaje) grande.innerHTML = R.spriteCara(a.ojo, a.boca);
            Sonido.sonar("tocar");
            recordar();
        });
    }
    texto.addEventListener("input", recordar);
    const foto = document.getElementById("btn-foto-hoy");
    if (foto) {
        foto.addEventListener("click", () => {
            recordar();
            conTransicion(() => abrirLenteEnPantalla({
                modo: "foto",
                alGuardar: () => {
                    diario.anotarFoto();
                    guardarTodo();
                    conTransicion(abrirEscribir);
                },
                alSalir: () => conTransicion(abrirEscribir)
            }));
        });
    }
    document.getElementById("btn-cancelar-hoy").addEventListener("click", () => {
        recordar();
        conTransicion(escribiendo.alDiario ? irAlDiario : irACasa);
    });
    document.getElementById("btn-guardar-hoy").addEventListener("click", () => {
        if (!animo && !texto.value.trim()) {
            const fila = screenEl.querySelector(".fila-animos");
            fila.classList.remove("sacude");
            void fila.offsetWidth;
            fila.classList.add("sacude");
            Sonido.sonar("no");
            return;
        }
        if (pasado) {
            diario.escribirDia(clave, {
                animo: animo,
                texto: texto.value.trim()
            });
            guardarTodo();
            Sonido.sonar("guardado");
            paginaParaMostrar = clave;
            controller.vista = "feedback";
            conTransicion(() => R.renderFeedback(screenEl, "Page updated ♥", {
                especial: "euforico",
                sub: fechaLegible(clave)
            }));
            setTimeout(() => conTransicion(irAlDiario), DURACION_FEEDBACK_MS + 300);
            return;
        }
        diario.escribirHoy({
            animo: animo,
            texto: texto.value.trim(),
            pregunta: preguntaDelDia()
        });
        borradorHoy = null;
        eventoAmigos(estadoParaAmigos());
        if (mascota) mascota._marcarInteraccion?.(Date.now());
        const racha = diario.racha();
        const monedasDiario = tienda.ganar("diario") + tienda.ganarPorRacha(racha);
        eventoDeseo({
            tipo: "diario"
        });
        guardarTodo();
        Sonido.sonar("guardado");
        if (monedasDiario) setTimeout(() => mostrarMonedas(monedasDiario), 700);
        const frases = {
            genial: "Best kind of day!",
            bien: "A good one.",
            normal: "Okay days count too.",
            cansada: "Rest well tonight.",
            triste: "Sending you a big hug. I'm here."
        };
        const sub = `${frases[animo] || "Saved."}${racha > 1 ? ` ${racha} days in a row.` : ""}`;
        controller.vista = "feedback";
        conTransicion(() => R.renderFeedback(screenEl, "Page saved ♥", {
            especial: animo === "triste" ? "enamorado" : "euforico",
            sub: sub
        }));
        if (escribiendo.alDiario) paginaParaMostrar = claveHoy;
        setTimeout(() => conTransicion(escribiendo.alDiario ? irAlDiario : irACasa), DURACION_FEEDBACK_MS + 900);
    });
}

let fotosListasPromesa = Promise.resolve();

function marcarPestanaTogether() {
    screenEl.querySelector('.cuaderno-pestanas [data-pestana="together"]')?.classList.toggle("con-novedad", !!together?.unread());
}

function wireBackup() {
    const mensajeEl = document.getElementById("mensaje-backup");
    const mensaje = (texto, clase = "") => {
        mensajeEl.textContent = texto;
        mensajeEl.className = `mensaje-backup ${clase}`;
    };
    const btnBackup = document.getElementById("btn-exportar-backup");
    let preparado = null, parcial = false;
    btnBackup.addEventListener("click", async () => {
        btnBackup.disabled = true;
        try {
            if (preparado) {
                const nombre = storage.nombreDelBackup().replace("baozi-backup-", parcial ? "baozi-backup-partial-" : "baozi-backup-");
                const r = await Galeria.guardarBlob(preparado, nombre);
                if (r === "compartido" || r === "descargado") {
                    if (!parcial) storage.marcarBackup();
                    mensaje(parcial ? "Partial backup exported. Try a full backup again later." : "Backup exported ♥ Keep it somewhere safe (Files, iCloud…).", "ok");
                    preparado = null;
                    btnBackup.textContent = "Save backup";
                } else if (r !== "cancelado") mensaje("Couldn't export the backup. Try again?", "error");
                return;
            }
            if (!guardarTodo() && !storage.progresoSinGuardar()) throw new Error("couldn't save current progress");
            mensaje("Preparing your full backup…");
            await fotosListasPromesa;
            const resultados = await Promise.allSettled([Camara.fotosParaBackup(), FotoDia.fotosParaBackup(), Final.dijoQueSi() ? Grabacion.videosParaBackup() : Promise.resolve([]), Clips.clipsParaBackup()]);
            parcial = resultados.some(r => r.status === "rejected");
            if (parcial && !await confirmar("Partial backup?", "Some memories could not be read. Export a partial backup with the available memories and game progress?", {aceptar:"Prepare"})) {
                mensaje("No backup exported. You can try again.", "error");
                return;
            }
            const de = (n, alternativa) => resultados[n].status === "fulfilled" ? resultados[n].value : alternativa;
            preparado = storage.armarBackup({fotos: de(0, Camara.todasLasFotos()), fotosDia: de(1, FotoDia.todas()), videos: de(2, []), clips: de(3, [])});
            if (!preparado) throw new Error("nothing to save");
            btnBackup.textContent = "Export backup";
            mensaje(parcial ? "Partial backup ready. Tap Export backup to save it." : "Ready! Tap Export backup to save it.", "ok");
        } catch (e) {
            mensaje("Couldn't prepare the full backup. Try again?", "error");
        } finally {
            btnBackup.disabled = false;
        }
    });
    const btnFotos = document.getElementById("btn-guardar-fotos");
    if (btnFotos) {
        const modo = document.getElementById("modo-exportar-fotos");
        const fecha = document.getElementById("fecha-exportar-fotos");
        const etiquetaFecha = document.getElementById("fecha-exportar-fotos-label");
        const estado = document.getElementById("estado-exportar-fotos");
        const cuenta = document.getElementById("num-exportar-fotos");
        const pendientes = document.getElementById("num-pendientes-fotos");
        let listas = null;
        const elegidas = () => ExportarFotos.seleccionarFotos(Camara.todasLasFotos(), modo.value, fecha.value);
        const actualizar = () => {
            listas = null;
            const todas = Camara.todasLasFotos();
            cuenta.textContent = todas.length;
            pendientes.textContent = ExportarFotos.seleccionarFotos(todas).length;
            etiquetaFecha.hidden = modo.value !== "fecha";
            const n = elegidas().length;
            btnFotos.disabled = !n;
            btnFotos.textContent = n ? `Prepare ${n} ${n === 1 ? "photo" : "photos"}` : "Prepare photos";
            estado.textContent = modo.value === "fecha" && !fecha.value ? "Choose the first day to include." : n ? "Share to Photos or download. Export history stays on this device." : "No photos match this selection.";
        };
        const ocupar = on => { btnFotos.disabled = on; modo.disabled = on; fecha.disabled = on; };
        modo.addEventListener("change", actualizar);
        fecha.addEventListener("change", actualizar);
        fecha.max = ExportarFotos.diaDeFoto({t: Date.now()});
        if (Camara.fotosCargadas()) actualizar(); else {
            ocupar(true);
            estado.textContent = "Loading camera photos…";
            fotosListasPromesa.then(() => { if (btnFotos.isConnected) { ocupar(false); actualizar(); } });
        }
        btnFotos.addEventListener("click", async () => {
            ocupar(true);
            try {
                if (listas) {
                    const r = await Galeria.guardarVarios(listas.archivos, listas.zip);
                    if (r === "compartido" || r === "descargado") {
                        const n = listas.claves.length;
                        const registrado = ExportarFotos.marcarExportadas(listas.claves);
                        actualizar();
                        estado.textContent = registrado ? `${n} exported. Check Photos or Downloads to confirm they arrived.` : "Export started, but this device couldn't remember it.";
                    } else if (r !== "cancelado") estado.textContent = "Couldn't export the photos. Try again?";
                    return;
                }
                const seleccion = elegidas();
                if (!seleccion.length) return;
                estado.textContent = "Getting your photos ready…";
                listas = await Galeria.prepararExportacion(seleccion);
                if (!listas.archivos.length) {
                    listas = null;
                    estado.textContent = "Couldn't read these photos.";
                    return;
                }
                const n = listas.archivos.length;
                btnFotos.textContent = `Export ${n} ${n === 1 ? "photo" : "photos"} ♥`;
                estado.textContent = n === seleccion.length ? "Ready to export." : `${n} of ${seleccion.length} ready. Others remain pending.`;
                Sonido.sonar("tocar");
            } catch (e) {
                listas = null;
                estado.textContent = "Couldn't prepare the photos. Try again?";
            } finally {
                ocupar(false);
                if (!listas) btnFotos.disabled = !elegidas().length;
            }
        });
    }
    const inputArchivo = document.getElementById("input-importar-backup");
    inputArchivo.addEventListener("change", () => {
        const archivo = inputArchivo.files[0];
        inputArchivo.value = "";
        if (archivo) restaurarDesdeArchivo(archivo, mensaje);
    });
}

function mensajeErrorBackup(e) {
    const m = String(e && e.message || "");
    if (e && (e.name === "QuotaExceededError" || e.code === 22) || /quota|exceeded|space/i.test(m)) {
        return "There isn't enough space on this phone to restore it. Free up some space and try again?";
    }
    if (m === "vacio") return "That backup looks empty or damaged. Try another file?";
    if (/^that (file|backup) /.test(m)) return m.charAt(0).toUpperCase() + m.slice(1);
    return "Couldn't read that file. Is it a Baozi backup?";
}

async function restaurarDesdeArchivo(archivo, mensaje) {
    if (restaurandoBackup) return;
    restaurandoBackup = true;
    screenEl.inert = true;
    {
        mensaje("Reading the backup…");
        try {
            const datos = await storage.leerBackup(archivo);
            storage.validarRestauracion(datos.progreso);
            const resumen = `${datos.fotos.length} camera photos · ${datos.fotosDia.length} daily photos · ${datos.videos.length} videos · ${datos.clips.length} clips`;
            if (!await confirmar("Restore this backup?", `${resumen}\nCurrent game progress will be replaced. Existing photos will be kept.`, {aceptar:"Restore",peligro:true})) {
                restaurandoBackup = false;
                screenEl.inert = false;
                mensaje("Restore cancelled. Nothing changed.");
                return;
            }
            await together?.pause();
            const nFotosDia = await FotoDia.importarFotos(datos.fotosDia);
            const nFotos = await Camara.importarFotos(datos.fotos);
            await Grabacion.importarVideos(datos.videos);
            await Clips.importarClips(datos.clips);
            storage.restaurarBackup(datos);
            const totalFotos = nFotos + nFotosDia;
            mensaje(`Backup restored${totalFotos ? ` (+${totalFotos} ${totalFotos === 1 ? "photo" : "photos"})` : ""}. Welcome back, Baozi!`, "ok");
            setTimeout(() => location.reload(), 600);
        } catch (e) {
            restaurandoBackup = false;
            screenEl.inert = false;
            console.warn("No se pudo restaurar el backup:", e);
            mensaje(mensajeErrorBackup(e), "error");
        }
    }
}

function huboCartaHoy() {
    const e = diario && diario.entradaDe(claveDelDia());
    return !!e && e.cartas.length > 0;
}

function mostrarCartaSiCorresponde(contexto) {
    const carta = cartaPendiente({
        ...contexto,
        sinPasos: huboCartaHoy()
    }, cartasEntregadas);
    if (!carta) return false;
    entregarCarta(carta);
    return true;
}

const abiertaDesdeMs = performance.now();

function diasTrasElSi(ahora = new Date) {
    const si = Final.dijoQueSi() && Final.fechaDelSi();
    if (!si) return null;
    const d0 = new Date(si);
    const a = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate());
    const b = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    return Math.round((b - a) / 864e5);
}

function talVezCartaAtrasada() {
    if (!mascota || controller.vista !== "cara" || visita || !puedeComentar()) return false;
    if (performance.now() - abiertaDesdeMs < 1e4) return false;
    const boda = bodaEsHoy() && !cartasEntregadas.includes("boda");
    if (huboCartaHoy() && !boda) return false;
    const enamorado = NPCS.some(n => !n.hefang && (npcsReg.vecesEncontrado[n.id] || 0) >= VECES_PARA_ENAMORADO);
    const carta = boda ? cartaAtrasada(cartasEntregadas, {
        boda: true
    }) : cartaAtrasada(cartasEntregadas, {
        sellados: lugaresReg.desbloqueados,
        enamorado: enamorado,
        diasTrasElSi: diasTrasElSi(),
        boda: false
    });
    if (!carta) return false;
    entregarCarta(carta);
    return true;
}

function cartasQueLlegaron() {
    return [ ...new Set(cartasEntregadas) ].map(id => buscarCarta(id)).filter(Boolean).map(c => ({
        id: c.id,
        titulo: c.titulo,
        fecha: fechaDeCarta(c.id)
    }));
}

function fechaDeCarta(id) {
    const e = id && diario && diario.entradas.find(x => (x.cartas || []).includes(id));
    return e ? fechaLegible(e.fecha) : "";
}

function releerCarta(id) {
    const carta = buscarCarta(id);
    if (!carta || !cartasEntregadas.includes(id)) return;
    Sonido.sonar("tocar");
    cartaActual = carta;
    cartaReleida = true;
    conTransicion(() => {
        controller.vista = "carta";
        renderVistaActual();
    });
}

function entregarCarta(carta) {
    cartasEntregadas.push(carta.id);
    cartaActual = carta;
    cartaReleida = false;
    diario.anotarCarta(carta.id);
    guardarTodo();
    Musica.tocar("carta");
    vibrar([ 20, 60, 20 ]);
    conTransicion(() => {
        controller.vista = "carta";
        renderVistaActual();
    });
}

function renderEncuentro() {
    const {npc: npc, paso: paso} = encuentro;
    if (paso === "anuncio") {
        R.renderEncuentroAnuncio(screenEl, encuentro && encuentro.npc);
        document.getElementById("btn-continuar-encuentro").addEventListener("click", () => {
            conTransicion(() => {
                encuentro.paso = "eleccion";
                renderVistaActual();
            });
        });
    } else if (paso === "eleccion") {
        R.renderEncuentroEleccion(screenEl, npc);
        for (const boton of screenEl.querySelectorAll("[data-eleccion]")) {
            boton.addEventListener("click", () => manejarEleccionEncuentro(boton.dataset.eleccion));
        }
    } else if (paso === "dialogo") {
        const m = amigos.misionActual(npc.id);
        R.renderEncuentroDialogo(screenEl, npc, amigos.lineaPara(npc.id, npcsReg, amigos.progresoTexto(npc.id, contextoAmigos())) || npcsReg.lineaPara(npc));
        document.getElementById("btn-continuar-encuentro").addEventListener("click", () => seguirEncuentro());
    } else if (paso === "regalo") {
        const entregado = encuentro.entregado;
        R.renderEncuentroRegalo(screenEl, npc, entregado.gracias, entregado.clave);
        Musica.tocar("descubrimiento");
        Sonido.sonar("hallazgo");
        vibrar([ 30, 40, 60 ]);
        document.getElementById("btn-continuar-encuentro").addEventListener("click", () => seguirEncuentro());
    } else if (paso === "secreto") {
        const secreto = encuentro.secreto;
        R.renderEncuentroSecreto(screenEl, npc, secreto.texto, LUGARES.find(l => l.id === secreto.lugar));
        Sonido.sonar("descubrimiento");
        document.getElementById("btn-continuar-encuentro").addEventListener("click", () => seguirEncuentro());
    } else if (paso === "mision") {
        R.renderEncuentroMision(screenEl, npc, encuentro.mision);
        for (const b of screenEl.querySelectorAll("[data-mision]")) {
            b.addEventListener("click", () => {
                if (b.dataset.mision === "si") {
                    amigos.aceptar(npc.id);
                    Sonido.sonar("guardado");
                    eventoAmigos(estadoParaAmigos(), {
                        sinVisita: true
                    });
                    guardarTodo();
                } else Sonido.sonar("tocar");
                seguirEncuentro();
            });
        }
    } else if (paso === "despedida") {
        R.renderEncuentroDespedida(screenEl, npc);
        setTimeout(terminarEncuentro, DURACION_FEEDBACK_MS);
    }
    climaEnFondo(screenEl.querySelector(".pantalla-encuentro > .clima-aqui"), "encuentro/", 260, 130, "en-visita", "_vidrio");
}

function darRegaloDeAmigo(r) {
    if (!r) return;
    if (r.tipo === "lote") { for (const item of r.items) darRegaloDeAmigo(item); return; }
    if (r.tipo === "decoracion") tienda.recibirDeco(r.id,[...amigos.decoraciones(),...tienda.decoraciones()]);
    if (r.tipo === "monedas") tienda.ganar("mision", r.n); else if (r.tipo === "comida") tienda.darComida(r.id, r.n); else if (r.tipo === "semilla") tienda.darSemillas(r.planta, r.n); else if (r.tipo === "tienda") {
        if (tienda.tiene(r.id)) tienda.ganar("mision", 150); else {
            tienda.compradas.add(r.id);
            tienda.vistas.add(r.id);
            if (productoTienda(r.id)?.tipo === "decoracion") tienda.recibirDeco(r.id,[...amigos.decoraciones(),...tienda.decoraciones()]);
        }
    }
}

function seguirEncuentro() {
    if (!encuentro) return;
    const npc = encuentro.npc;
    let siguiente = "despedida";
    if (amigos.premioPendiente(npc.id)) {
        encuentro.entregado = amigos.entregar(npc.id, tienda);
        if (encuentro.entregado) darRegaloDeAmigo(encuentro.entregado.regalo);
        if (encuentro.entregado && !encuentro.entregado.reposicion) ganarMonedas("mision");
        {
            const g = encuentro.entregado && encuentro.entregado.regalo;
            if (g && g.tipo === "accesorio") amigos.poner(g.id, Personaje.actual());
        }
        Personaje.vestir(amigos.ropa);
        if (pieza) pieza.refrescar();
        diario.anotarHito(`${npc.nombre}: ${encuentro.entregado.regalo.nombre}`);
        siguiente = "regalo";
    } else if (!encuentro.secretoVisto && amigos.secretoNuevo(npc.id, npcsReg)) {
        encuentro.secreto = amigos.secretoNuevo(npc.id, npcsReg);
        encuentro.secretoVisto = true;
        amigos.revelar(encuentro.secreto.lugar);
        siguiente = "secreto";
    } else if (!encuentro.misionVista && amigos.misionParaOfrecer(npc.id, npcsReg)) {
        encuentro.mision = amigos.misionParaOfrecer(npc.id, npcsReg);
        encuentro.misionVista = true;
        siguiente = "mision";
    }
    guardarTodo();
    conTransicion(() => {
        encuentro.paso = siguiente;
        renderVistaActual();
    });
}

function manejarEleccionEncuentro(eleccion) {
    const resultado = npcsReg.procesarEncuentro(mascota, encuentro.npc, eleccion, Date.now());
    const huboEnamorado = resultado === "amor";
    if (resultado === "amigo") encuentro.pendienteMejorAmigo = true;
    encuentro.paso = eleccion === "saludar" ? "dialogo" : "despedida";
    if (eleccion !== "saludar") encuentro.desairado = true; else ganarMonedas("saludo");
    if (huboEnamorado) encuentro.pendienteEnamorado = true;
    guardarTodo();
    conTransicion(renderVistaActual);
}

function terminarEncuentro() {
    if (!encuentro) return;
    const pendienteEnamorado = encuentro.pendienteEnamorado;
    const pendienteMejorAmigo = encuentro.pendienteMejorAmigo;
    const encuentroNombre = encuentro.npc.nombre;
    const desairado = encuentro.desairado;
    encuentro = null;
    if (pendienteEnamorado && mostrarCartaSiCorresponde({
        huboEnamorado: true
    })) return;
    conTransicion(() => {
        controller.irACara();
        if (pendienteEnamorado) {
            controller.vista = "feedback";
            Musica.tocar("enamorado");
            R.renderFeedback(screenEl, "In love! ♥", {
                especial: "enamorado"
            });
            setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS + 900);
        } else if (pendienteMejorAmigo) {
            controller.vista = "feedback";
            Sonido.sonar("hallazgo");
            R.renderFeedback(screenEl, "Best friends!", {
                especial: "euforico",
                sub: `${Personaje.nombre()} and ${encuentroNombre} are inseparable.`
            });
            setTimeout(() => conTransicion(irACasa), DURACION_FEEDBACK_MS + 600);
        } else {
            renderVistaActual();
            if (desairado) {
                mostrarEspecial("decepcionado", 3e3);
                decir("Maybe next time…", 2800);
            }
        }
    });
}

let pesca = null;

function iniciarPescaJuego() {
    controller.vista = "pesca";
    actualizarMarco();
    screenEl.classList.add("sin-margen");
    const ahora = new Date;
    pesca = iniciarPesca(screenEl, {
        arte: arte,
        momento: momentoDePesca(ahora),
        lluvia: Clima.llueve(Clima.tipo()),
        estacion: estacionDe(ahora),
        cana: ORDEN_CANAS.filter(id => id === "bambu" || tienda.tiene(id)).pop(),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        alTerminar: terminarPesca,
        alSalir: volverALaTele,
        delDia: delDiaPesca,
        yaCelestial: id => (pescaReg.libro[id] || 0) > 0,
        yaEnLibro: id => (pescaReg.libro[id] || 0) > 0,
        grandeDe: id => pescaReg.grande[id] || 0,
        espera: pescaReg.espera ??= {},
        miticoBloqueado: lugar => Date.now() - (pescaReg.miticos?.[lugar] || 0) < 864e5,
        alPicarMitico: (lugar, pez) => {
            if (!pez.celestial) pescaReg.intentos = {...pescaReg.intentos, [lugar]: Date.now()};
            guardarTodo();
        }
    });
}

function terminarPesca(r = {}) {
    const {puntos: puntos = 0, peces: peces = [], capturas: capturas = [], record: record = 0, nuevoRecord: nuevoRecord = false} = r;
    if (pesca) pesca.destruir();
    pesca = null;
    const buenos = peces.filter(id => !esBasura(pezPorId(id)));
    const nuevos = [ ...new Set(peces) ].filter(id => !pescaReg.libro[id]);
    const premios = premiosEspeciales(peces, pescaReg.libro);
    for (const id of peces) pescaReg.libro[id] = (pescaReg.libro[id] || 0) + 1;
    if (peces.includes("hilo_rojo")) tienda.recuerdoDelHilo(pescaReg.libro, amigos.decoraciones());
    for (const c of capturas) if (c.cm && c.cm > (pescaReg.grande[c.id] || 0)) pescaReg.grande[c.id] = c.cm;
    if (tienda.tiene("pecera")) {
        for (const id of peces) if (PECES_DE_PECERA.has(id)) pescaReg.pecera = [ ...pescaReg.pecera, id ].slice(-4);
    }
    mascota.resultadoMinijuego(buenos.length, Date.now());
    diario.anotarJuego(puntos);
    const miticos = peces.map(pezPorId).filter(p => p && p.mitico);
    if(miticos.some(p => !p.celestial)) pescaReg.miticos = {...pescaReg.miticos,[r.lugar]: Date.now()};
    r.pecesLimpios = buenos.length;
    for (const p of miticos) if(nuevos.includes(p.id)) diario.anotarHito("Caught " + p.nombre);
    const monedasMitico = premios.reduce((n, premio) => n + tienda.ganar("mitico", premio), 0);
    let monedasDia = 0;
    const hechos = [];
    if (ORDEN_LUGARES.includes(r.lugar)) {
        const d = diaDePesca();
        const x = d[r.lugar];
        const pz = pezDelDia(d.fecha, r.lugar);
        if (!x.pez && peces.includes(pz)) {
            x.pez = true;
            monedasDia += tienda.ganar("pez_dia", PREMIO_PEZ_DEL_DIA);
        }
        encargosDelDia(d.fecha, r.lugar).forEach((e, i) => {
            if (x.hecho[i]) return;
            for (const c of capturas) x.prog[i] += cuentaPara(e, c);
            if (x.prog[i] >= e.n) {
                x.hecho[i] = true;
                monedasDia += tienda.ganar("encargo", e.premio);
                hechos.push(e);
            }
        });
    }
    const monedasPesca = cobrarRetos("pesca", r) + tienda.ganarPorJuego("pesca", r).monedas + (nuevoRecord && puntos > 0 ? tienda.ganar("record") : 0) + monedasMitico + monedasDia;
    eventoDeseo({
        tipo: "pesca",
        peces: peces,
        capturas: capturas,
        lugar: r.lugar
    });
    guardarTodo();
    if (monedasPesca) setTimeout(() => mostrarMonedas(monedasPesca), 600);
    vibrar(buenos.length ? [ 20, 40, 20 ] : 20);
    Sonido.sonar(buenos.length ? "hito" : "mimo");
    controller.vista = "feedback";
    const titulo = miticos.length ? `${miticos[0].nombre}!!` : nuevoRecord && puntos > 0 ? `New record: ${puntos}!` : buenos.length ? `${buenos.length} fish!` : "No fish today…";
    const nombres = nuevos.map(id => pezPorId(id).nombre.replace(/…$/, "")).join(", ");
    const sub = nuevos.length ? `New in your fish book: ${nombres}` : hechos.length ? `Dock board: ${hechos.map(e => e.texto).join(" · ")} ✓` : `${puntos} points · best ${record}`;
    finDePartida("pesca", titulo, {
        especial: buenos.length ? "euforico" : "decepcionado",
        sub: sub
    });
}

function finDePartida(id,titulo,opts,round) {
    conTransicion(()=>{
        R.renderFeedback(screenEl,titulo,opts);
        const row=document.createElement("div");
        row.className="mj-actions";
        const again=id==="pesca"?iniciarPescaJuego:id==="snack"?iniciarMinijuego:()=>iniciarJuegoTele(id);
        for(const [label,go,dibujo] of [["Play again",()=>conTransicion(again),"otravez"],["Games",volverALaTele,"juegos"],["Home",()=>conTransicion(irACasa),"casa"]]){
            const btn=document.createElement("button");
            btn.className="boton";
            btn.innerHTML=iconoMini(dibujo)+label;
            btn.onclick=()=>{
                for(const b of row.children)b.disabled=true;
                go();
            };
            row.appendChild(btn);
        }
        if(id==="torre" && round?.pisos){
            const tour=document.createElement("button");
            tour.className="boton";tour.innerHTML=iconoMini("torre")+"View tower";
            tour.onclick=()=>{
                const view=document.createElement("div");view.className="mj-panorama";
                const paper=document.createElement("canvas");
                const scale=Math.min(9,1400/round.vista.length);
                paper.width=200;paper.height=Math.ceil(32+round.vista.length*scale);
                const g=paper.getContext("2d");
                g.fillStyle="#303057";g.fillRect(0,0,200,paper.height);
                for(let i=0;i<paper.height;i+=13){
                    g.fillStyle="#ffe3a6";g.fillRect((i*37)%200,i,1,1);
                }
                round.vista.forEach(([x,w,gold],i)=>{
                    const y=paper.height-10-Math.round(i*scale);
                    g.fillStyle=gold?"#ffc33c":"#a2603e";
                    g.fillRect(100+Math.round(x),y,Math.ceil(w),Math.ceil(scale));
                    g.fillStyle=gold?"#fff9bd":"#f6d199";
                    g.fillRect(101+Math.round(x),y+1,Math.max(1,Math.ceil(w)-2),Math.max(1,Math.ceil(scale)-3));
                });
                view.append(paper);
                const close=document.createElement("button");close.className="boton chico";close.textContent=round.pisos+" floors · Back";
                close.onclick=()=>view.remove();view.append(close);
                screenEl.append(view);
            };
            row.append(tour);
        }
        screenEl.appendChild(row);
        pintarReto();
    });
}

function iniciarMinijuego() {
    controller.vista = "minijuego";
    actualizarMarco();
    screenEl.classList.add("sin-margen");
    minijuego = iniciarJuego(screenEl, {
        arte: arte,
        sprite: (ojo, boca) => R.spriteCara(ojo, boca),
        cambiarCara: (el, ojo, boca) => R.cambiarCara(el, ojo, boca),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        alTerminar: terminarMinijuego,
        alSalir: volverALaTele,
        alElegir: () => {
            if (permisoMotionEstado !== "unknown") return null;
            return Sensores.pedirPermisoMotion().then(r => {
                permisoMotionEstado = r;
                if (r === "granted" && minijuego) activarVolante();
            });
        },
        alEmpezar: () => {
            if (volanteJuego) volanteJuego.recalibrar();
        }
    });
    wireMinijuego();
    if (permisoMotionEstado === "granted") activarVolante();
}

function wireMinijuego() {
    const btnMotion = document.getElementById("btn-habilitar-motion");
    if (btnMotion) {
        btnMotion.addEventListener("click", async e => {
            e.stopPropagation();
            permisoMotionEstado = await Sensores.pedirPermisoMotion();
            btnMotion.remove();
            if (permisoMotionEstado === "granted" && minijuego) activarVolante();
        });
    }
}

function anguloPantalla() {
    try {
        if (screen.orientation && Number.isFinite(screen.orientation.angle)) return screen.orientation.angle;
    } catch (e) {}
    return Number.isFinite(window.orientation) ? (window.orientation + 360) % 360 : 90;
}

function activarVolante() {
    if (detenerMotionMinijuego) return;
    volanteJuego = new Volante;
    detenerMotionMinijuego = Sensores.iniciarEscuchaMotion((x, y, z) => {
        if (!minijuego || !volanteJuego) return;
        const pos = volanteJuego.leer(x, y, z, anguloPantalla());
        if (pos === null) return;
        if (minijuego.usandoDedo && minijuego.usandoDedo()) volanteJuego.centrarEn(minijuego.estado().objetivo); else minijuego.inclinar(pos);
    });
}

function soltarVolante() {
    if (detenerMotionMinijuego) {
        detenerMotionMinijuego();
        detenerMotionMinijuego = null;
    }
    volanteJuego = null;
}

function volverALaTele() {
    if (minijuego) minijuego.detener();
    minijuego = null;
    soltarVolante();
    if (pesca) pesca.destruir();
    pesca = null;
    if (juegoTele) juegoTele.destruir();
    juegoTele = null;
    Sonido.sonar("tocar");
    conTransicion(() => {
        controller.vista = "juegos";
        renderVistaActual();
    });
}

function terminarMinijuego(r = {}) {
    const {puntos: puntos = 0, atrapadas: atrapadas = 0, record: record = 0, nuevoRecord: nuevoRecord = false} = r;
    minijuego = null;
    soltarVolante();
    mascota.resultadoMinijuego(atrapadas, Date.now());
    diario.anotarJuego(puntos);
    eventoAmigos({
        tipo: "juego",
        puntos: puntos
    });
    const monedasJuego = cobrarRetos("snack", r) + tienda.ganarPorJuego("snack", r).monedas + (nuevoRecord && puntos > 0 ? tienda.ganar("record") : 0);
    eventoDeseo({
        ...r,
        tipo: "juego",
        puntos: puntos,
        atrapadas: atrapadas
    });
    guardarTodo();
    if (monedasJuego) setTimeout(() => mostrarMonedas(monedasJuego), 600);
    vibrar(puntos > 0 ? [ 20, 40, 20, 40, 20 ] : 20);
    Sonido.sonar(puntos > 0 ? "hito" : "mimo");
    controller.vista = "feedback";
    const titulo = nuevoRecord && puntos > 0 ? `New record: ${puntos}!` : puntos ? `${puntos} points!` : "So close!";
    const sub = nuevoRecord && puntos > 0 ? "Best snack catcher in Hangzhou." : `Caught ${atrapadas} · best ${record}`;
    finDePartida("snack", titulo, {
        especial: puntos ? "euforico" : "decepcionado",
        sub: sub
    });
}

let juegoTele = null;

function iniciarJuegoTele(cual) {
    controller.vista = cual;
    actualizarMarco();
    screenEl.classList.add("sin-margen");
    Musica.detener(.3);
    const comunes = {
        arte: arte,
        sprite: (ojo, boca) => R.spriteCara(ojo, boca),
        cambiarCara: (el, ojo, boca) => R.cambiarCara(el, ojo, boca),
        sonar: n => Sonido.sonar(n),
        vibrar: vibrar,
        alSalir: volverALaTele,
        best: juegos.best[cual]
    };
    if (cual === "torre") juegoTele = iniciarTorre(screenEl, {
        ...comunes,
        alTerminar: r => terminarJuegoTele("torre", r)
    }); else if (cual === "bar") juegoTele = iniciarBar(screenEl, {
        ...comunes,
        escuela: escuelaBar,
        alGuardar: () => guardarTodo(),
        alLeccion: r => cobrarLeccionBar(r)
    }); else if (cual === "faroles") juegoTele = iniciarFaroles(screenEl, {
        ...comunes,
        alTerminar: r => terminarJuegoTele("faroles", r)
    }); else if (cual === "rana") juegoTele = iniciarRana(screenEl, {
        ...comunes,
        alTerminar: r => terminarJuegoTele("rana", r)
    }); else juegoTele = iniciarTejo(screenEl, {
        ...comunes,
        rival: amigos.rivalDeTejo(NPCS.map(n => n.id).filter(id => npcsReg.vecesEncontrado[id] > 0)),
        alTerminar: r => terminarJuegoTele("tejo", r)
    });
}

function terminarJuegoTele(cual, r) {
    if (juegoTele) juegoTele.destruir();
    juegoTele = null;
    const puntos = r.puntos || 0;
    if(r.local) {
        const [a,b]=r.scores||[puntos,r.puntosRival];
        controller.vista="feedback";
        finDePartida(cual,!r.completo?"Match ended":a===b?"Tie!":a>b?"P1 wins!":"P2 wins!",{sub:`P1  ${a}  ·  ${b}  P2`});
        return;
    }
    let monedas = 0;
    let titulo;
    let sub;
    let bien;
    if (cual === "torre") {
        bien = r.pisos > 0;
        titulo = r.nuevoRecord && puntos > 0 ? `New record: ${puntos}!` : r.pisos ? `${r.pisos} steamers tall!` : "Oops!";
        sub = `${puntos} points · best ${r.record}`;
    } else if (cual === "faroles") {
        bien = puntos > 0;
        titulo = bien ? (r.nuevoRecord ? "New record!" : "Festival Fever") : "The lake is quiet tonight…";
        sub = `${puntos.toLocaleString("en-US")} pts · peak ${r.pico.toLocaleString("en-US")} · best ${r.record.toLocaleString("en-US")} · ${r.faroles.toLocaleString("en-US")} lights · ×${r.combo} · ${r.festivales} fever${r.festivales===1?"":"s"}`;
    } else if (cual === "rana") {
        bien = puntos > 0;
        const ranas = r.ranas || 0;
        titulo = r.nuevoRecord && puntos > 0 ? `New record: ${puntos} pts!` : ranas ? `${ranas === 1 ? "One" : ranas} in the frog's mouth!` : puntos ? `${puntos} points!` : "The frog wins this time…";
        sub = `${r.huecos || 0} in the holes · best ${r.record} pts`;
    } else {
        bien = puntos > 0;
        const mechas = r.mechas || 0;
        titulo = r.completo ? r.gano ? `You beat ${r.nombreRival} ${puntos}–${r.puntosRival}!` : puntos === r.puntosRival ? `A tie with ${r.nombreRival}!` : `${r.nombreRival} wins ${r.puntosRival}–${puntos}` : mechas ? `${mechas} mecha${mechas === 1 ? "" : "s"} exploded!` : puntos ? `${puntos} points!` : "Not this time…";
        sub = r.nuevoRecord && puntos > 0 ? `New record: ${puntos} pts!` : r.completo ? `“${r.frase}”` : `best ${r.record} pts`;
    }
    if(r.precisionMode){
        titulo=r.precision>=3?"Three targets!":`${r.precision} targets`;
        sub="Aim for the shining holes";
    }
    if (cual === "tejo" && r.completo && r.rival && puntos !== r.puntosRival) amigos.anotarTejo(r.rival, r.gano);
    monedas = tienda.ganarPorJuego(cual, r).monedas + cobrarRetos(cual, r);
    if (r.nuevoRecord && puntos > 0) monedas += tienda.ganar("record");
    const logros = cual === "torre" ? r.pisos || 0 : cual === "faroles" ? Math.floor((r.faroles || 0) / 3) : cual === "rana" ? (r.ranas || 0) * 2 + Math.floor((r.huecos || 0) / 3) : (r.mechas || 0) + (r.embocinadas || 0);
    mascota.resultadoMinijuego(logros, Date.now());
    diario.anotarJuego(puntos);
    eventoDeseo({
        tipo: cual,
        ...r,
        puntos: puntos
    });
    guardarTodo();
    if (monedas) setTimeout(() => mostrarMonedas(monedas), 600);
    vibrar(bien ? [ 20, 40, 20 ] : 20);
    Sonido.sonar(bien ? "hito" : "mimo");
    controller.vista = "feedback";
    finDePartida(cual, titulo, {
        especial: bien ? "euforico" : "decepcionado",
        sub: sub
    },r);
}

let avisoReto = "";

function cobrarRetos(cual, r) {
    together?.auto("round",{game:cual});
    if(together?.link?.state?.prefs.records) together.auto("records",{scores:apiTogether.records()});
    const hito=juegos.play(cual,r,claveDelDia(),pezPorId);
    sincronizarJuegos();
    if(hito) diario.anotarHito(hito);
    const x = retos.jugar(cual, r, claveDelDia());
    if (!x.nuevos.length) return 0;
    avisoReto = x.todos ? "All 3 dares of today done!" : `Dare done: ${x.nuevos[0].texto}`;
    if (diario && x.todos) diario.anotarHito("All 3 dares of the day");
    return tienda.ganar("reto", x.monedas);
}

function pintarReto() {
    if (!avisoReto) return;
    const t = avisoReto;
    avisoReto = "";
    const b = document.createElement("div");
    b.className = "reto-listo";
    b.innerHTML = `<i></i><span></span>`;
    b.querySelector("span").textContent = t;
    document.body.appendChild(b);
    setTimeout(() => Sonido.sonar("hallazgo"), 500);
    setTimeout(() => b.remove(), 3400);
}

function cobrarLeccionBar(r) {
    const monedas = tienda.ganarPorJuego("bar", r).monedas + cobrarRetos("bar", r);
    pintarReto();
    mascota.resultadoMinijuego(r.puntos || 0, Date.now());
    diario.anotarJuego(r.puntos || 0);
    if (r.nuevo) diario.anotarHito(`Learned to make a ${r.nombre}`);
    eventoDeseo({
        tipo: "bar",
        ...r
    });
    guardarTodo();
    return monedas;
}

function programarProximoParpadeo() {
    if (timeoutBlink) clearTimeout(timeoutBlink);
    const esperaMs = (3 + Math.random() * 5) * 1e3;
    timeoutBlink = setTimeout(() => {
        const estado = mascota ? estadoCara(mascota) : null;
        const caraViva = estado && (estado.tipo === "base" || estado.tipo === "aburrido") && !Final.fotoPedida();
        if (controller.vista === "cara" && !especialActiva && caraViva) {
            const spriteEl = screenEl.querySelector(".sprite-cara");
            if (spriteEl) {
                spriteEl.classList.add("parpadeando");
                setTimeout(() => {
                    spriteEl.classList.remove("parpadeando");
                }, 250);
            }
        }
        programarProximoParpadeo();
    }, esperaMs);
}

function revisarEspecialPorEstado(ahora) {
    if (especialActiva || controller.vista !== "cara" || ahora < proximoEspecialPermitidoMs) return;
    if (Final.fotoPedida()) return;
    const estado = estadoCara(mascota);
    if (estado.tipo !== "base") return;
    let candidata = especialPorEstado(mascota);
    if (!candidata && Final.dijoQueSi() && Math.random() < .12) candidata = "enamorado";
    if (candidata && R.ESPECIALES_CON_ARTE.has(candidata)) {
        especialActiva = candidata;
        especialHastaMs = ahora + DURACION_ESPECIAL_MS;
        proximoEspecialPermitidoMs = ahora + COOLDOWN_ESPECIAL_ESTADO_MS;
        renderVistaActual();
    }
}

function momentoDelDia(horaLocal) {
    return horaLocal >= 5 && horaLocal < 8 ? "amanecer" : horaLocal >= 8 && horaLocal < 17 ? "dia" : horaLocal >= 17 && horaLocal < 19 ? "atardecer" : "noche";
}

let momentoActual = null;

function actualizarFondoPorHora() {
    const momento = momentoDelDia((new Date).getHours());
    if (momento === momentoActual) return;
    momentoActual = momento;
    document.documentElement.dataset.momento = momento;
    document.documentElement.style.setProperty("--fondo", `var(--fondo-${momento})`);
}

function tick() {
    if (restaurandoBackup) return;
    if (!mascota) return;
    const ahora = Date.now();
    const sinSuenioAuto = [ "pedido", "en_curso" ].includes(Final.fase());
    const {suenio: suenioEnElTiempo} = mascota.actualizarTiempo(ahora, {
        suenioAuto: !sinSuenioAuto && !Fiestas.esVeladaDeAnioNuevo()
    });
    actualizarFondoPorHora();
    if (!document.hidden) marcarVista();
    const relojEl = document.getElementById("reloj");
    if (relojEl && !relojEl.classList.contains("toque-objeto")) relojEl.textContent = R.reloj();
    Final.revisarArmadoPorFecha(ahora);
    if (Final.tocaPedirSinGPS(ahora)) pedidoPendiente = true;
    vigilarLugarFinal();
    intentarPedido();
    cuidarParaElFinal();
    const cambioSuenio = (sinSuenioAuto || Fiestas.esVeladaDeAnioNuevo() ? null : mascota.revisarSuenioAutomatico(ahora)) || suenioEnElTiempo;
    if (cambioSuenio) {
        Sonido.sonar(cambioSuenio === "durmio" ? "dormir" : "despertar");
        guardarTodo();
        if (controller.vista === "cara") renderVistaActual();
    }
    if (especialActiva && ahora >= especialHastaMs) {
        especialActiva = null;
        if (controller.vista === "cara") renderVistaActual();
    } else {
        revisarEspecialPorEstado(ahora);
    }
    mascota.decaerRasgosPorDias(ahora);
    if (visita && ahora > visita.hastaMs) {
        visita = null;
        if (controller.vista === "cara" && puedeComentar()) {
            mostrarEspecial("decepcionado", 3500);
            decir("Aw… they left.", 3e3);
        }
    }
    elegirDeseo();
    {
        const ropa = amigos.puestos(Personaje.actual());
        if (deseos.pendiente() && ropa.length) eventoDeseo({
            tipo: "estado",
            puesto: ropa[0],
            ropa: ropa
        });
    }
    talVezLluviaRiega();
    Personaje.ponerAccesorioDeFiesta(FiestaCo.accesorioDelDia());
    Musica.ponerEstacionDeTemporada();
    const festive = fechaFiesta(new Date());
    if (!document.hidden && !medianoche.active() && festive.eve && !estaHablando()) FiestaCo.tick();
    if (!medianoche.active() && !festive.eve && !estaHablando() && !talVezMudanza() && !talVezPreguntarPasos() && !talVezContarVelitas() && !talVezContarNavidad() && !talVezContarAnioNuevo() && !FiestaCo.tick() && !talVezAniversarioDelSi() && !talVezPreguntaDeLaNoche() && !talVezAvisarTienda() && !talVezContarLluvia() && !celebrarDeseo() && !talVezEntregarMes() && !talVezCartaAtrasada() && !talVezAvisarBackup(ahora)) {
        talVezVisita();
        talVezPedirDiario();
    }
    revisarLugares();
    revisarClima();
    sonidoDelClima();
    musicaDeFondo();
    if (document.hidden && Recordatorios.estadoRecordatorios().activo) {
        void Recordatorios.talVezRecordar(new Date(ahora),{
            enPrimerPlano:!document.hidden, dormido:mascota.dormida,
            eventoDelicado:finalEnMarcha() || finalOcupado(),
            nombre:Personaje.nombre(), enferma:mascota.enferma, hambre:mascota.stats.hambre, sed:mascota.stats.sed,
            cosecha:jardin.hayCosecha(claveDelDia()), visita:!!visita,
            diarioPendiente:!!diario && !diario.hoyEscrito()
        });
    }
    if (controller.vista === "cara" && !especialActiva) renderVistaActual();
    if (guardadoAuto.deberiaGuardar(ahora)) {
        if (guardarTodo()) guardadoAuto.marcarGuardado(ahora);
    }
    void talVezAvisarSinGuardar(ahora);
}

setInterval(tick, 5e3);

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && mascota) {
        tick();
        setTimeout(() => revisarLugares(true), 1500);
    } else if (document.visibilityState === "hidden" && mascota) {
        dejarDeVigilar();
        guardarTodo();
    }
});

window.addEventListener("beforeunload", () => {
    if (mascota) guardarTodo();
});

window.__mochi = {
    bar: () => escuelaBar,
    enBar: () => juegoTele,
    enSnack: () => minijuego,
    jardinMascota: (id, extra) => abrirJardinMascota(id || tienda.mascota, extra),
    previa: id => verPrevia(id),
    libroPeces: () => abrirLibroPeces(),
    nuestro: () => nuestroReg,
    abrirNuestro: () => abrirNuestro(),
    get vista() {
        return controller.vista;
    },
    final: Final,
    fiestaCo: FiestaCo,
    config: FINAL,
    lente: () => lenteAbierto,
    conNombre: conNombre,
    fechaLegible: fechaLegible,
    claveDelDia: claveDelDia,
    sellar: id => {
        const l = LUGARES.find(x => x.id === id);
        if (l) abrirSello(l);
    },
    visita: id => {
        const npc = NPCS.find(n => n.id === id);
        if (!npc) return;
        anunciarVisita(npc);
        if (controller.vista === "cara") renderVistaActual();
    },
    mascota: () => mascota,
    amigos: () => amigos,
    eventoAmigos: ev => eventoAmigos(ev),
    npcs: () => npcsReg,
    especial: () => especialActiva,
    terminarJuego: () => minijuego && minijuego.terminar(),
    personaje: quien => {
        Personaje.elegir(quien);
        guardarTodo();
        if (pieza) pieza.destruir();
        pieza = null;
        renderVistaActual();
    },
    guardar: () => guardarTodo(),
    preguntas: () => preguntasReg,
    abrirMes: mes => abrirMes(mes, "casa"),
    librito: () => librito,
    palabras: () => palabras,
    abrirPregunta: (clave, volver) => abrirPregunta(clave || claveDelDiaLogico(), volver),
    diario: () => diario,
    donde: Donde,
    lugares: () => lugaresReg,
    mapaDia: MapaDia,
    tick: () => tick(),
    tienda: () => tienda,
    fotoDia: () => FotoDia.todas().map(f => [ f.dia, f.dataUrl.length ]),
    jardin: () => jardin,
    decosPuestas: () => estadoPieza().decoraciones,
    estadoPiezaAvisos: () => estadoPieza().avisos || [],
    tocar: id => tocarObjeto(id),
    aCasa: () => conTransicion(irACasa),
    deseos: () => deseos,
    pesca: () => pesca,
    juegoTele: () => juegoTele,
    restaurante: () => restaurante,
    restauranteReg: () => restauranteReg,
    mudanza: () => mudanza,
    pescaReg: () => pescaReg,
    velitas: si => {
        Fiestas.forzar("velitas", si);
        reencenderVelitas();
    },
    fiesta: (que, si) => {
        Fiestas.forzar(que, si);
    },
    sinVisita: () => {
        visita = null;
    },
    estadoPasos: () => ({
        vista: controller.vista,
        dormida: mascota && mascota.dormida,
        visita: !!visita,
        fase: Final.fase(),
        dia: diaParaPreguntarPasos()
    }),
    musica: () => Musica.escenaSonando(),
    clima: t => {
        Clima.forzar(t);
        if (t && Clima.esMalo(t)) {
            sorpresa(3500);
            decir(Clima.FRASES[t] || "Look outside!", 4e3);
        }
        sonidoDelClima();
        if (controller.vista === "cara") renderVistaActual();
    }
};

together = new Together(apiTogether);
arrancar();

let nuestroAbierto = null;

function abrirNuestro() {
    if (nuestroAbierto || !tienda.tiene("nuestro_cuarto")) return null;
    const peces = pecesConHistorial(pescaReg.libro).filter(p => (pescaReg.libro[p.id] || 0) > 0 && p.rareza > 0);
    const cat = catalogoNuestro({
        cuartos: tienda.cuartos(),
        todos: tienda.todoDesbloqueado,
        decos: decosDelCuarto(),
        peces: peces,
        sellados: [ ...lugaresReg ? lugaresReg.desbloqueados : [] ],
        muebles: [ ...MUEBLES_TIENDA.map(m => m[0]), ...NC_ITEMS.map(m => m[0]) ].filter(id => tienda.tiene(id)),
        estilos: NC_ESTILOS.filter(([t, id]) => tienda.tiene(`estilo_${t}_${id}`)).map(([, id]) => id)
    });
    const companero = mudanza && mudanza.estado === "vive" ? companeroId() : null;
    Sonido.sonar("tocar");
    const colgado = dibujoTogether && cuadroColgado();
    nuestroAbierto = abrirNuestroCuarto({
        arte: rel => colgado && rel === "tienda/deco_dibujo_juntos_muestra.png" ? colgado : arte(rel),
        cuarto: nuestroReg,
        catalogo: cat,
        sonar: n => Sonido.sonar(n),
        personajes: [ Personaje.actual(), companero ].filter(Boolean),
        mascota: tienda.mascota || null,
        mascotaPiel: tienda.mascota ? tienda.mascotitas.piel(tienda.mascota) : null,
        alGuardar: () => guardarTodo(),
        alUsar: id => setTimeout(() => tocarObjeto(id), 60),
        alCerrar: () => {
            nuestroAbierto = null;
        }
    });
    return nuestroAbierto;
}

(() => {
    const b = document.createElement("button");
    b.className = "nc-puerta oculto";
    b.type = "button";
    b.setAttribute("aria-label", "Our Room");
    b.textContent = "OUR ROOM";
    b.addEventListener("click", () => abrirNuestro());
    document.body.appendChild(b);
    setInterval(() => {
        const ver = !medianoche.active() && !!mascota && controller.vista === "cara" && !nuestroAbierto && tienda.tiene("nuestro_cuarto") && !lenteAbierto && !finalOcupado();
        b.classList.toggle("oculto", !ver);
    }, 400);
})();

prepararAvisoGirar(() => [ Personaje.actual(), mudanza && mudanza.estado === "vive" ? companeroId() : null ].filter(Boolean));
