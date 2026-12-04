import * as Personaje from "./personaje.js";

import { ANCHO_FOTO, ALTO_FOTO, recorte43, medirNiveles, aplicarFiltro, fotoTramada, guardarFoto, abrirCaptura, cargarImagen } from "./camara.js";

import { claveDelDia } from "./diario.js";

import * as Sonido from "./sonido.js";

import { vibrar } from "./actuadores.js";

import { guardarFotoEnGaleria, guardarVideoEnGaleria } from "./galeria.js";

import * as Clips from "./clips.js";

const MS_ENTRE_CUADROS = 45;

const MS_REVELADO_PEDIDO = 1900;

export const FILTROS = [ {
    id: "pixel",
    nombre: "PIXEL"
}, {
    id: "bn",
    nombre: "B&W"
}, {
    id: "sepia",
    nombre: "SEPIA"
}, {
    id: "vintage",
    nombre: "VINTAGE"
}, {
    id: "color",
    nombre: "COLOR"
} ];

const CLAVE_FILTRO = "baozi_filtro";

const MAX_STICKERS = 8;

const ESCALA_CON_STICKERS = 2;

const ESCALA_VIDEO = 4;

const MAX_VIDEO_MS = 2e4;

const BITS_VIDEO = 25e5;

const LADO_TOQUE = 56;

const MARGEN_TOQUE = 10;

function leerFiltro() {
    try {
        const f = localStorage.getItem(CLAVE_FILTRO);
        return FILTROS.some((x => x.id === f)) ? f : "pixel";
    } catch (e) {
        return "pixel";
    }
}

export function camaraEnVivoPosible() {
    return !!(window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
}

function escaparHtml(s) {
    return String(s).replace(/[&<>"]/g, (c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
    }[c])));
}

export function abrirLente(contenedor, opts = {}) {
    const {modo: modo = "foto", lugar: lugar = null, tipoFoto: tipoFoto = "diario", ensayo: ensayo = false, dia: dia = null, titulo: titulo = `${Personaje.nombre().toUpperCase()} LENS`, alGuardar: alGuardar = () => {}, alSalir: alSalir = () => {}} = opts;
    let frontal = !!opts.frontal;
    const esPedido = modo === "pedido";
    let filtro = esPedido ? "pixel" : leerFiltro();
    const catalogo = esPedido ? [] : opts.stickers || [];
    const grupos = (opts.grupos || []).filter((g => catalogo.some((c => c.grupo === g.id))));
    let grupoAbierto = grupos.length ? grupos[0].id : null;
    let poseAbierta = "parado";
    const puestos = [];
    let elegido = null;
    let stickersDeLaFoto = [];
    const conVideo = !esPedido && !!opts.conVideo && Clips.sePuedeGrabar();
    let modoCaptura = "foto";
    let rec = null;
    let clip = null;
    contenedor.innerHTML = `\n    <div class="lente modo-${modo}">\n      <div class="visor" id="visor">\n        <canvas class="visor-lienzo" id="visor-lienzo" width="${ANCHO_FOTO}" height="${ALTO_FOTO}"></canvas>\n        <video class="visor-video" id="visor-video" playsinline muted autoplay></video>\n        <div class="visor-esquinas" aria-hidden="true"><i></i><i></i><i></i><i></i></div>\n        <div class="visor-rotulo"><span class="rec"></span>${escaparHtml(titulo)}<span class="tiempo-rec" id="tiempo-rec"></span></div>\n        ${ensayo ? `<div class="visor-rotulo derecha">REHEARSAL</div>` : ""}\n        <div class="visor-flash" id="visor-flash"></div>\n        <div class="visor-aviso oculto" id="visor-aviso"></div>\n        ${esPedido ? "" : `<div class="capa-stickers" id="capa-stickers"></div>\n               <div class="bandeja-stickers oculto" id="bandeja-stickers" data-sin-nombre>\n                 <div class="bandeja-pestanas">\n                   ${grupos.map((g => `<button class="pestana-sticker" data-grupo="${g.id}">${g.html || escaparHtml(g.nombre)}</button>`)).join("")}\n                   <span class="bandeja-poses">\n                     <button class="chip-filtro" data-pose="parado">STAND</button>\n                     <button class="chip-filtro" data-pose="sentado">SIT</button>\n                   </span>\n                   <button class="bandeja-cerrar" id="bandeja-cerrar" aria-label="Close"><i class="glifo g-cerrar"></i></button>\n                 </div>\n                 <div class="bandeja-grilla" id="bandeja-grilla"></div>\n               </div>\n               <div class="visor-filtros" id="visor-filtros">\n                 ${FILTROS.map((f => `<button class="chip-filtro" data-filtro="${f.id}">${f.nombre}</button>`)).join("")}\n               </div>`}\n      </div>\n      <div class="lente-lateral">\n        <button class="boton-icono" id="lente-volver" aria-label="Back"><i class="glifo g-atras"></i></button>\n        ${esPedido || !catalogo.length ? "" : `<button class="boton-icono boton-sticker" id="lente-sticker" aria-label="Stickers">${opts.iconoSticker || ""}</button>`}\n        <button class="obturador" id="lente-obturador" aria-label="Take photo"><span></span></button>\n        ${conVideo ? `<div class="modo-lente" role="group" aria-label="Photo or video"><button class="chip-modo activo" data-modo="foto" aria-pressed="true">PHOTO</button><button class="chip-modo" data-modo="video" aria-pressed="false">VIDEO</button></div>` : ""}\n        <button class="boton-icono" id="lente-girar" aria-label="Flip camera"><i class="glifo g-girar"></i></button>\n        ${esPedido ? "" : `<button class="boton-icono boton-galeria-lente" id="lente-galeria" aria-label="Choose from Photos"><i class="glifo g-galeria"></i></button>`}\n      </div>\n      <div class="lente-revelado oculto" id="lente-revelado">\n        <div class="revelado-marco">\n          <canvas class="revelado-lienzo" id="revelado-lienzo" width="${ANCHO_FOTO}" height="${ALTO_FOTO}"></canvas>\n          ${conVideo ? `<video class="revelado-video oculto" id="revelado-video" playsinline loop></video><span class="revelado-sonido oculto" id="revelado-sonido">TAP FOR SOUND</span>` : ""}\n        </div>\n        ${esPedido ? "" : `<div class="revelado-botones">\n                 <button class="boton boton-fantasma" id="revelado-otra">Retake</button>\n                 <button class="boton boton-fantasma boton-galeria" id="revelado-galeria" type="button">Save to Photos</button>\n                 <button class="boton" id="revelado-guardar"><i class="glifo g-check"></i> Keep</button>\n               </div>`}\n      </div>\n    </div>\n  `;
    const $ = id => contenedor.querySelector(`#${id}`);
    const lienzo = $("visor-lienzo");
    const vctx = lienzo.getContext("2d");
    const video = $("visor-video");
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    const trabajo = document.createElement("canvas");
    trabajo.width = ANCHO_FOTO;
    trabajo.height = ALTO_FOTO;
    const tctx = trabajo.getContext("2d", {
        willReadFrequently: true
    });
    let stream = null;
    let pedidoCamara = 0;
    let raf = 0;
    let vivo = true;
    let congelado = false;
    let guardando = false;
    let ultimoCuadro = 0;
    let niveles = null;
    function detenerStream() {
        if (stream) {
            for (const pista of stream.getTracks()) pista.stop();
            stream = null;
        }
        video.srcObject = null;
    }
    async function iniciarStream() {
        const miPedido = ++pedidoCamara;
        detenerStream();
        ocultarAviso();
        if (!camaraEnVivoPosible()) {
            mostrarRespaldo("no-soportado");
            return;
        }
        try {
            const nuevo = await navigator.mediaDevices.getUserMedia({
                audio: false,
                video: {
                    facingMode: {
                        ideal: frontal ? "user" : "environment"
                    },
                    width: {
                        ideal: 1280
                    },
                    height: {
                        ideal: 960
                    }
                }
            });
            if (!vivo || miPedido !== pedidoCamara) {
                for (const pista of nuevo.getTracks()) pista.stop();
                return;
            }
            stream = nuevo;
            const pistaVideo = stream.getVideoTracks()[0];
            if (pistaVideo) {
                pistaVideo.addEventListener("ended", (() => {
                    if (vivo && stream === nuevo && document.visibilityState === "visible") iniciarStream();
                }));
            }
            video.srcObject = stream;
            await video.play().catch((() => {}));
        } catch (e) {
            if (miPedido !== pedidoCamara || !vivo) return;
            mostrarRespaldo(e && e.name === "NotAllowedError" ? "permiso" : "sin-camara");
        }
    }
    function cuadro(ts) {
        if (!vivo) return;
        raf = requestAnimationFrame(cuadro);
        if (congelado || ts - ultimoCuadro < MS_ENTRE_CUADROS) return;
        if (!video.videoWidth || video.readyState < 2) return;
        ultimoCuadro = ts;
        const r = recorte43(video.videoWidth, video.videoHeight);
        if (lienzo.width !== ANCHO_FOTO) {
            lienzo.width = ANCHO_FOTO;
            lienzo.height = ALTO_FOTO;
        }
        tctx.save();
        if (frontal) {
            tctx.translate(ANCHO_FOTO, 0);
            tctx.scale(-1, 1);
        }
        tctx.drawImage(video, r.sx, r.sy, r.sw, r.sh, 0, 0, ANCHO_FOTO, ALTO_FOTO);
        tctx.restore();
        const datos = tctx.getImageData(0, 0, ANCHO_FOTO, ALTO_FOTO);
        const medidos = medirNiveles(datos);
        niveles = niveles ? {
            lo: niveles.lo + (medidos.lo - niveles.lo) * .2,
            hi: niveles.hi + (medidos.hi - niveles.hi) * .2
        } : medidos;
        aplicarFiltro(datos, niveles, filtro);
        vctx.putImageData(datos, 0, 0);
        if (rec) cuadroDeVideo();
    }
    function destellar() {
        const f = $("visor-flash");
        if (!f) return;
        f.classList.remove("activo");
        void f.offsetWidth;
        f.classList.add("activo");
    }
    function mostrarRevelado(fuenteLienzo) {
        congelado = true;
        const rev = $("lente-revelado");
        const rl = $("revelado-lienzo");
        rl.width = fuenteLienzo.width;
        rl.height = fuenteLienzo.height;
        rl.getContext("2d").drawImage(fuenteLienzo, 0, 0);
        rev.classList.remove("oculto", "imprimiendo");
        void rev.offsetWidth;
        rev.classList.add("imprimiendo");
        Sonido.sonar("impresora");
        if (esPedido) {
            const volver = $("lente-volver");
            if (volver) volver.disabled = true;
            setTimeout((() => {
                if (vivo) guardarRevelado();
            }), MS_REVELADO_PEDIDO);
        }
    }
    function fotoFinal() {
        const copia = document.createElement("canvas");
        copia.width = ANCHO_FOTO;
        copia.height = ALTO_FOTO;
        copia.getContext("2d").drawImage(lienzo, 0, 0);
        return pegarStickers(copia);
    }
    function pegarStickers(foto) {
        if (!puestos.some(cargado)) return foto;
        const k = ESCALA_CON_STICKERS;
        const c = document.createElement("canvas");
        c.width = foto.width * k;
        c.height = foto.height * k;
        const g = c.getContext("2d");
        g.imageSmoothingEnabled = false;
        g.drawImage(foto, 0, 0, c.width, c.height);
        dibujarStickers(g, c.width, c.height);
        return c;
    }
    const cargado = p => p.imgs.every((i => i.complete && i.naturalWidth));
    function escalaSticker(p) {
        const i0 = p.imgs[0];
        if (!i0 || !i0.naturalWidth) return null;
        const lado = p.def.lado || Math.max(i0.naturalWidth, i0.naturalHeight);
        return Math.max(.5, Math.round(p.s * ALTO_FOTO * ESCALA_CON_STICKERS / lado * 2) / 2);
    }
    function dibujarStickers(g, W, H) {
        const k = H / (ALTO_FOTO * ESCALA_CON_STICKERS);
        for (const p of puestos) {
            if (!cargado(p)) continue;
            const esc = escalaSticker(p) * k;
            for (const i of p.imgs) {
                const w = Math.round(i.naturalWidth * esc);
                const h = Math.round(i.naturalHeight * esc);
                g.drawImage(i, Math.round(p.x * W - w / 2), Math.round(p.y * H - h / 2), w, h);
            }
        }
    }
    function sacarFoto() {
        if (congelado || !video.videoWidth) return;
        Sonido.sonar("obturador");
        vibrar(25);
        destellar();
        const copia = fotoFinal();
        stickersDeLaFoto = puestos.map((p => p.def.id));
        setTimeout((() => {
            if (vivo) mostrarRevelado(copia);
        }), 160);
    }
    async function guardarRevelado() {
        if (guardando) return;
        guardando = true;
        const rl = $("revelado-lienzo");
        const dataUrl = rl.toDataURL("image/png");
        let foto = {
            dataUrl: dataUrl,
            dia: dia || claveDelDia(),
            lugar: lugar,
            tipo: tipoFoto,
            filtro: filtro,
            stickers: stickersDeLaFoto
        };
        if (!ensayo) foto = await guardarFoto(foto);
        if (!esPedido) Sonido.sonar("guardado");
        cerrar();
        alGuardar(foto);
    }
    const tiempoRec = () => $("tiempo-rec");
    const mmss = ms => `${Math.floor(ms / 6e4)}:${String(Math.floor(ms % 6e4 / 1e3)).padStart(2, "0")}`;
    function ponerModo(m) {
        if (rec || congelado || m === modoCaptura) return;
        modoCaptura = m;
        contenedor.querySelector(".lente").classList.toggle("modo-video", m === "video");
        for (const b of contenedor.querySelectorAll("[data-modo]")) {
            b.classList.toggle("activo", b.dataset.modo === m);
            b.setAttribute("aria-pressed", String(b.dataset.modo === m));
        }
        $("lente-obturador").setAttribute("aria-label", m === "video" ? "Record video" : "Take photo");
        Sonido.sonar("tocar");
    }
    function cuadroDeVideo() {
        const {g: g, lienzo: c} = rec;
        g.imageSmoothingEnabled = false;
        g.drawImage(lienzo, 0, 0, c.width, c.height);
        dibujarStickers(g, c.width, c.height);
    }
    async function empezarVideo() {
        if (rec || congelado || !video.videoWidth) return;
        const c = document.createElement("canvas");
        c.width = ANCHO_FOTO * ESCALA_VIDEO;
        c.height = ALTO_FOTO * ESCALA_VIDEO;
        const g = c.getContext("2d");
        const r = {
            lienzo: c,
            g: g,
            partes: [],
            mic: null,
            pistas: [],
            t0: 0,
            timer: 0,
            mr: null,
            mime: "",
            parando: false
        };
        rec = r;
        $("lente-obturador").classList.add("grabando");
        cuadroDeVideo();
        try {
            r.mic = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: false,
                    noiseSuppression: true,
                    autoGainControl: true
                },
                video: false
            });
        } catch (e) {
            r.mic = null;
        }
        if (!vivo || rec !== r) {
            if (r.mic) r.mic.getTracks().forEach((t => t.stop()));
            return;
        }
        const imagen = c.captureStream(24);
        r.pistas = [ ...imagen.getVideoTracks(), ...r.mic ? r.mic.getAudioTracks() : [] ];
        const flujo = new MediaStream(r.pistas);
        const tipo = Clips.tipoParaGrabar();
        try {
            r.mr = new MediaRecorder(flujo, {
                ...tipo ? {
                    mimeType: tipo
                } : {},
                videoBitsPerSecond: BITS_VIDEO
            });
        } catch (e) {
            try {
                r.mr = new MediaRecorder(flujo);
            } catch (e2) {
                r.mr = null;
            }
        }
        if (!r.mr) {
            cortarGrabacion(r);
            mostrarAvisoCorto("Couldn't record here. Photos still work ♥");
            return;
        }
        r.mime = r.mr.mimeType || tipo || "video/mp4";
        r.mr.ondataavailable = e => {
            if (e.data && e.data.size) r.partes.push(e.data);
        };
        r.mr.onstop = () => terminarVideo(r);
        r.mr.start(1e3);
        r.t0 = performance.now();
        contenedor.querySelector(".lente").classList.add("grabando");
        Sonido.sonar("obturador");
        vibrar(20);
        const pintarTiempo = () => {
            const t = performance.now() - r.t0;
            const el = tiempoRec();
            if (el) el.textContent = ` ${mmss(t)} / ${mmss(MAX_VIDEO_MS)}`;
            if (t >= MAX_VIDEO_MS) pararVideo();
        };
        pintarTiempo();
        r.timer = setInterval(pintarTiempo, 250);
    }
    function pararVideo() {
        const r = rec;
        if (!r || r.parando) return;
        r.parando = true;
        clearInterval(r.timer);
        r.dur = performance.now() - r.t0;
        vibrar(20);
        try {
            if (r.mr && r.mr.state !== "inactive") r.mr.stop(); else terminarVideo(r);
        } catch (e) {
            terminarVideo(r);
        }
    }
    function cortarGrabacion(r) {
        clearInterval(r.timer);
        for (const t of r.pistas) t.stop();
        if (r.mic) r.mic.getTracks().forEach((t => t.stop()));
        if (rec === r) rec = null;
        const o = $("lente-obturador");
        if (o) o.classList.remove("grabando");
        const l = contenedor.querySelector(".lente");
        if (l) l.classList.remove("grabando");
        const el = tiempoRec();
        if (el) el.textContent = "";
    }
    function terminarVideo(r) {
        cortarGrabacion(r);
        if (!vivo) return;
        const blob = new Blob(r.partes, {
            type: (r.mime || "video/mp4").split(";")[0]
        });
        if (!blob.size || (r.dur || 0) < 400) return;
        mostrarReveladoVideo(blob, r.dur || 0, r.mime);
    }
    function mostrarAvisoCorto(texto) {
        mostrarAviso(`<div class="aviso-texto">${escaparHtml(texto)}</div>`);
        setTimeout(ocultarAviso, 2600);
    }
    function mostrarReveladoVideo(blob, dur, mime) {
        congelado = true;
        stickersDeLaFoto = puestos.map((p => p.def.id));
        clip = {
            blob: blob,
            url: URL.createObjectURL(blob),
            dur: dur,
            mime: mime
        };
        const rev = $("lente-revelado");
        const v = $("revelado-video");
        const aviso = $("revelado-sonido");
        $("revelado-lienzo").classList.add("oculto");
        v.classList.remove("oculto");
        v.src = clip.url;
        v.muted = false;
        rev.classList.remove("oculto", "imprimiendo");
        rev.classList.add("con-video");
        v.play().catch((() => {
            v.muted = true;
            v.play().catch((() => {}));
            aviso.classList.remove("oculto");
        }));
    }
    function cerrarReveladoVideo() {
        const v = $("revelado-video");
        if (v) {
            v.pause();
            v.removeAttribute("src");
            v.load();
            v.classList.add("oculto");
        }
        const aviso = $("revelado-sonido");
        if (aviso) aviso.classList.add("oculto");
        const rl = $("revelado-lienzo");
        if (rl) rl.classList.remove("oculto");
        const rev = $("lente-revelado");
        if (rev) rev.classList.remove("con-video");
        if (clip) URL.revokeObjectURL(clip.url);
        clip = null;
    }
    async function guardarVideo() {
        if (guardando || !clip) return;
        guardando = true;
        const c = clip;
        const dia = claveDelDia();
        let id = null;
        if (!ensayo) id = await Clips.guardar({
            blob: c.blob,
            dia: dia,
            dur: c.dur,
            mime: c.mime,
            filtro: filtro,
            stickers: stickersDeLaFoto
        });
        if (!ensayo && !id) {
            guardando = false;
            const b = $("revelado-guardar");
            if (b) b.textContent = "No space… try Save to Photos";
            Sonido.sonar("no");
            return;
        }
        Sonido.sonar("guardado");
        cerrarReveladoVideo();
        cerrar();
        alGuardar({
            tipo: "video",
            clip: id,
            dia: dia,
            lugar: lugar,
            filtro: filtro,
            stickers: stickersDeLaFoto
        });
    }
    function mostrarAviso(html) {
        const a = $("visor-aviso");
        a.innerHTML = html;
        a.classList.remove("oculto");
    }
    function ocultarAviso() {
        const a = $("visor-aviso");
        if (a) a.classList.add("oculto");
    }
    function mostrarRespaldo(motivo) {
        const textos = {
            permiso: "Baozi needs permission to see through your camera.",
            "sin-camara": "Baozi can't find a camera right now.",
            "no-soportado": "This browser won't let Baozi look through the camera."
        };
        mostrarAviso(`\n      <div class="aviso-texto">${textos[motivo] || textos["sin-camara"]}</div>\n      <div class="aviso-botones">\n        ${motivo !== "no-soportado" ? `<button class="boton boton-fantasma" id="aviso-reintentar">Try again</button>` : ""}\n        <button class="boton" id="aviso-app"><i class="glifo g-camara"></i> Use camera app</button>\n      </div>\n    `);
        const reintentar = $("aviso-reintentar");
        if (reintentar) reintentar.addEventListener("click", iniciarStream);
        $("aviso-app").addEventListener("click", (() => usarAppDeCamara()));
    }
    async function usarAppDeCamara(galeria = false) {
        if (congelado || rec) return;
        const archivo = await abrirCaptura({
            frontal: frontal,
            galeria: galeria
        });
        if (!archivo || !vivo || congelado) return;
        try {
            const img = await cargarImagen(archivo);
            const lista = pegarStickers(fotoTramada(img, img.naturalWidth, img.naturalHeight, {
                filtro: filtro
            }));
            stickersDeLaFoto = puestos.map((p => p.def.id));
            ocultarAviso();
            mostrarRevelado(lista);
        } catch (e) {}
    }
    function alCambiarVisibilidad() {
        if (!vivo) return;
        if (document.visibilityState === "hidden" && rec) pararVideo();
        if (document.visibilityState === "hidden") detenerStream(); else if (!stream && !congelado) iniciarStream();
    }
    function cerrar() {
        if (!vivo) return;
        vivo = false;
        cancelAnimationFrame(raf);
        if (rec) {
            const r = rec;
            try {
                if (r.mr && r.mr.state !== "inactive") r.mr.stop();
            } catch (e) {}
            cortarGrabacion(r);
        }
        if (clip) cerrarReveladoVideo();
        detenerStream();
        document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    }
    $("lente-volver").addEventListener("click", (() => {
        if ($("lente-volver").disabled) return;
        cerrar();
        alSalir();
    }));
    $("lente-girar").addEventListener("click", (() => {
        frontal = !frontal;
        niveles = null;
        iniciarStream();
    }));
    const btnGaleria = $("lente-galeria");
    if (btnGaleria) btnGaleria.addEventListener("click", (() => {
        if (modoCaptura === "video") return;
        Sonido.sonar("tocar");
        usarAppDeCamara(true);
    }));
    $("lente-obturador").addEventListener("click", (() => {
        if (modoCaptura !== "video") sacarFoto(); else if (rec) pararVideo(); else empezarVideo();
    }));
    for (const b of contenedor.querySelectorAll("[data-modo]")) b.addEventListener("click", (() => ponerModo(b.dataset.modo)));
    if (conVideo) {
        $("revelado-video").addEventListener("click", (() => {
            const v = $("revelado-video");
            v.muted = !v.muted;
            if (v.paused) v.play().catch((() => {}));
            $("revelado-sonido").classList.add("oculto");
        }));
    }
    function marcarFiltro() {
        for (const b of contenedor.querySelectorAll("[data-filtro]")) b.classList.toggle("activo", b.dataset.filtro === filtro);
    }
    for (const b of contenedor.querySelectorAll("[data-filtro]")) {
        b.addEventListener("click", (() => {
            filtro = b.dataset.filtro;
            niveles = null;
            try {
                localStorage.setItem(CLAVE_FILTRO, filtro);
            } catch (e) {}
            Sonido.sonar("tocar");
            marcarFiltro();
        }));
    }
    marcarFiltro();
    const capa = $("capa-stickers");
    const bandeja = $("bandeja-stickers");
    const visorEl = $("visor");
    function ubicar(p) {
        const esc = escalaSticker(p);
        const i0 = p.imgs[0];
        const f = esc ? Math.max(i0.naturalWidth, i0.naturalHeight) * esc / (ALTO_FOTO * ESCALA_CON_STICKERS) : p.s;
        p.el.style.left = `${p.x * 100}%`;
        p.el.style.top = `${p.y * 100}%`;
        p.el.style.height = `${f * 100}%`;
        p.el.style.width = `${f * 75}%`;
    }
    function elegir(p) {
        elegido = p;
        for (const q of puestos) q.el.classList.toggle("elegido", q === p);
    }
    function alFrente(p) {
        const i = puestos.indexOf(p);
        if (i >= 0 && i !== puestos.length - 1) {
            puestos.splice(i, 1);
            puestos.push(p);
        }
        capa.appendChild(p.el);
    }
    function quitar(p) {
        const i = puestos.indexOf(p);
        if (i >= 0) puestos.splice(i, 1);
        p.el.remove();
        if (elegido === p) elegir(puestos[puestos.length - 1] || null);
        if (gesto && gesto.p === p) gesto = null;
        Sonido.sonar("tocar");
    }
    function poner(def) {
        if (puestos.length >= MAX_STICKERS) quitar(puestos[0]);
        const el = document.createElement("div");
        el.className = "visor-sticker";
        el.dataset.sticker = def.id;
        el.innerHTML = `${def.html}<button class="sticker-quitar" aria-label="Remove sticker"><i class="glifo g-cerrar"></i></button>`;
        const n = puestos.length;
        const p = {
            def: def,
            el: el,
            x: Math.min(.85, .5 + (n % 3 - 1) * .18),
            y: .56,
            s: def.grupo === "extras" ? .24 : .62,
            imgs: []
        };
        p.imgs = def.capas.map((src => {
            const i = new Image;
            i.onload = () => ubicar(p);
            i.src = src;
            return i;
        }));
        capa.appendChild(el);
        puestos.push(p);
        ubicar(p);
        elegir(p);
        const x = el.querySelector(".sticker-quitar");
        x.addEventListener("pointerdown", (ev => ev.stopPropagation()));
        x.addEventListener("click", (ev => {
            ev.stopPropagation();
            quitar(p);
        }));
    }
    function stickerEn(cx, cy) {
        for (let i = puestos.length - 1; i >= 0; i--) {
            const r = puestos[i].el.getBoundingClientRect();
            const ex = Math.max(MARGEN_TOQUE, (LADO_TOQUE - r.width) / 2);
            const ey = Math.max(MARGEN_TOQUE, (LADO_TOQUE - r.height) / 2);
            if (cx >= r.left - ex && cx <= r.right + ex && cy >= r.top - ey && cy <= r.bottom + ey) return puestos[i];
        }
        return null;
    }
    const dedos = new Map;
    let gesto = null;
    const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
    function medirDedos() {
        const ps = [ ...dedos.values() ];
        const cx = ps.reduce(((t, q) => t + q.x), 0) / ps.length;
        const cy = ps.reduce(((t, q) => t + q.y), 0) / ps.length;
        const d = ps.length >= 2 ? Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y) : 0;
        return {
            cx: cx,
            cy: cy,
            d: d
        };
    }
    function rearmar() {
        if (!gesto || !dedos.size) return;
        const m = medirDedos();
        gesto.base = {
            x: gesto.p.x,
            y: gesto.p.y,
            s: gesto.p.s,
            ...m
        };
    }
    function soltarDedo(ev) {
        if (!dedos.has(ev.pointerId)) return;
        dedos.delete(ev.pointerId);
        if (!dedos.size) gesto = null; else rearmar();
    }
    if (capa) {
        visorEl.addEventListener("pointerdown", (ev => {
            if (congelado || ev.target.closest(".bandeja-stickers, .visor-filtros, .visor-aviso, button")) return;
            if (!dedos.size) {
                const p = stickerEn(ev.clientX, ev.clientY);
                if (p) {
                    elegir(p);
                    alFrente(p);
                    gesto = {
                        p: p,
                        arrastra: true
                    };
                } else if (elegido) gesto = {
                    p: elegido,
                    arrastra: false
                }; else return;
            } else if (!gesto) return;
            dedos.set(ev.pointerId, {
                x: ev.clientX,
                y: ev.clientY
            });
            try {
                visorEl.setPointerCapture(ev.pointerId);
            } catch (e) {}
            rearmar();
            ev.preventDefault();
        }));
        visorEl.addEventListener("pointermove", (ev => {
            if (!gesto || !dedos.has(ev.pointerId)) return;
            dedos.set(ev.pointerId, {
                x: ev.clientX,
                y: ev.clientY
            });
            const {p: p, arrastra: arrastra, base: base} = gesto;
            if (!base) return;
            const r = visorEl.getBoundingClientRect();
            const m = medirDedos();
            if (dedos.size >= 2 && base.d > 0) p.s = limitar(base.s * (m.d / base.d), .12, 1.3);
            if (dedos.size >= 2 || arrastra) {
                p.x = limitar(base.x + (m.cx - base.cx) / r.width, 0, 1);
                p.y = limitar(base.y + (m.cy - base.cy) / r.height, 0, 1.1);
            }
            ubicar(p);
            ev.preventDefault();
        }));
        visorEl.addEventListener("pointerup", soltarDedo);
        visorEl.addEventListener("pointercancel", soltarDedo);
        visorEl.addEventListener("lostpointercapture", soltarDedo);
        visorEl.addEventListener("wheel", (ev => {
            if (!elegido || congelado) return;
            ev.preventDefault();
            elegido.s = limitar(elegido.s * (ev.deltaY < 0 ? 1.08 : .93), .12, 1.3);
            ubicar(elegido);
        }), {
            passive: false
        });
    }
    function pintarBandeja() {
        if (!bandeja) return;
        for (const b of bandeja.querySelectorAll("[data-grupo]")) b.classList.toggle("activo", b.dataset.grupo === grupoAbierto);
        const conPoses = catalogo.some((c => c.grupo === grupoAbierto && c.pose));
        bandeja.querySelector(".bandeja-poses").classList.toggle("oculto", !conPoses);
        for (const b of bandeja.querySelectorAll("[data-pose]")) b.classList.toggle("activo", b.dataset.pose === poseAbierta);
        const lista = catalogo.filter((c => c.grupo === grupoAbierto && (!conPoses || !c.pose || c.pose === poseAbierta)));
        const grilla = $("bandeja-grilla");
        grilla.innerHTML = lista.map((c => `<button class="item-sticker" data-id="${escaparHtml(c.id)}" aria-label="${escaparHtml(c.nombre || c.id)}">${c.html}</button>`)).join("");
        for (const b of grilla.querySelectorAll("[data-id]")) {
            b.addEventListener("click", (() => {
                const def = catalogo.find((c => c.id === b.dataset.id));
                if (!def) return;
                poner(def);
                Sonido.sonar("tocar");
                bandeja.classList.add("oculto");
                $("lente-sticker").classList.remove("activo");
            }));
        }
    }
    if (bandeja) {
        $("lente-sticker").addEventListener("click", (() => {
            const abrir = bandeja.classList.contains("oculto");
            bandeja.classList.toggle("oculto", !abrir);
            $("lente-sticker").classList.toggle("activo", abrir);
            if (abrir) pintarBandeja();
            Sonido.sonar("tocar");
        }));
        $("bandeja-cerrar").addEventListener("click", (() => {
            bandeja.classList.add("oculto");
            $("lente-sticker").classList.remove("activo");
        }));
        for (const b of bandeja.querySelectorAll("[data-grupo]")) {
            b.addEventListener("click", (() => {
                grupoAbierto = b.dataset.grupo;
                pintarBandeja();
            }));
        }
        for (const b of bandeja.querySelectorAll("[data-pose]")) {
            b.addEventListener("click", (() => {
                poseAbierta = b.dataset.pose;
                pintarBandeja();
            }));
        }
    }
    if (!esPedido) {
        $("revelado-otra").addEventListener("click", (() => {
            if (clip) cerrarReveladoVideo();
            $("lente-revelado").classList.add("oculto");
            congelado = false;
            if (!stream) iniciarStream();
        }));
        $("revelado-guardar").addEventListener("click", (() => clip ? guardarVideo() : guardarRevelado()));
        let guardandoEnGaleria = false;
        $("revelado-galeria").addEventListener("click", (async () => {
            const b = $("revelado-galeria");
            if (guardandoEnGaleria || !b) return;
            guardandoEnGaleria = true;
            Sonido.sonar("tocar");
            const r = clip ? await guardarVideoEnGaleria(clip.blob, "baozi-video") : await guardarFotoEnGaleria($("revelado-lienzo"), lugar ? `baozi-${lugar}` : "baozi");
            guardandoEnGaleria = false;
            const aviso = {
                compartido: "Saved ♥",
                descargado: "Downloaded ♥",
                error: "Couldn't save"
            }[r];
            if (!aviso || !b.isConnected) return;
            if (r !== "error") Sonido.sonar("guardado");
            b.textContent = aviso;
            clearTimeout(b._aviso);
            b._aviso = setTimeout((() => {
                b.textContent = "Save to Photos";
            }), 1800);
        }));
    }
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    vctx.fillStyle = "#181618";
    vctx.fillRect(0, 0, ANCHO_FOTO, ALTO_FOTO);
    iniciarStream();
    raf = requestAnimationFrame(cuadro);
    return {
        cerrar: cerrar
    };
}
