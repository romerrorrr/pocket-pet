import { DW, DH, paint } from "./togetherLogic.js";

const MESES = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];

const PUNTOS_ANIMO = {
    genial: 4,
    bien: 3,
    normal: 2,
    cansada: 1,
    triste: 1
};

export const ORDEN_ANIMOS = [ "genial", "bien", "normal", "cansada", "triste" ];

export const nombreDelMes = mes => MESES[Number(mes.slice(5, 7)) - 1] || "";

export const mesDe = clave => String(clave).slice(0, 7);

export function mesAnterior(clave) {
    const [y, m] = clave.split("-").map(Number);
    return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
}

export function mesSiguiente(mes) {
    const [y, m] = mes.split("-").map(Number);
    return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
}

const escrita = e => !!e && (!!e.animo || !!(e.texto && e.texto.trim()));

export function resumenDelMes(mes, datos) {
    const {entradas: entradas = [], fotosDelDia: fotosDelDia = () => [], nombreLugar: nombreLugar = id => id, arteLugar: arteLugar = () => null, conSticker: conSticker = () => false, preguntas: preguntas = [], palabras: palabras = [], puntos: puntosMapa = [], proximo: proximo = [], juntos: juntos = null, antes: antes = null, hastaHoy: hastaHoy = false} = datos;
    const delMes = entradas.filter(e => e && typeof e.fecha === "string" && e.fecha.startsWith(mes)).sort((a, b) => a.fecha < b.fecha ? -1 : 1);
    const conAlgo = delMes.filter(e => e.pasos > 0 || (e.lugares || []).length || escrita(e) || e.fotos > 0 || e.cuidados > 0 || e.juegos > 0);
    if (conAlgo.length < 3) return null;
    const [y, m] = mes.split("-").map(Number);
    const diasDelMes = new Date(y, m, 0).getDate();
    const primerDia = (new Date(y, m - 1, 1).getDay() + 6) % 7;
    const porFecha = new Map(delMes.map(e => [ e.fecha, e ]));
    let pasos = 0;
    let paginas = 0;
    let fotos = 0;
    let juegos = 0;
    let cuidados = 0;
    let mejorPasos = null;
    let diasConPasos = 0;
    const lugares = [];
    const amigos = new Set;
    const conteo = {
        genial: 0,
        bien: 0,
        normal: 0,
        cansada: 0,
        triste: 0
    };
    const dias = [];
    let racha = 0;
    let mejorRacha = 0;
    for (let d = 1; d <= diasDelMes; d++) {
        const clave = `${mes}-${String(d).padStart(2, "0")}`;
        const e = porFecha.get(clave);
        const susFotos = fotosDelDia(clave) || [];
        const nuevos = e ? e.lugares || [] : [];
        if (e) {
            pasos += e.pasos || 0;
            juegos += e.juegos || 0;
            cuidados += e.cuidados || 0;
            if (e.pasos > 0) {
                diasConPasos += 1;
                if (!mejorPasos || e.pasos > mejorPasos.pasos) mejorPasos = {
                    d: d,
                    pasos: e.pasos
                };
            }
            for (const l of nuevos) if (!lugares.includes(l)) lugares.push(l);
            for (const n of e.npcs || []) amigos.add(n);
            if (escrita(e)) paginas += 1;
            if (e.animo && conteo[e.animo] != null) conteo[e.animo] += 1;
        }
        fotos += susFotos.length;
        racha = e && escrita(e) ? racha + 1 : 0;
        mejorRacha = Math.max(mejorRacha, racha);
        const foto = susFotos.length ? susFotos[0].dataUrl : nuevos.length ? arteLugar(nuevos[0]) : null;
        dias.push({
            d: d,
            clave: clave,
            animo: e && e.animo || null,
            foto: foto,
            propia: !!susFotos.length,
            sticker: nuevos.find(l => conSticker(l)) || null,
            pasos: e && e.pasos || 0
        });
    }
    let mejor = null;
    let puntos = -1;
    for (const e of delMes) {
        if (!escrita(e)) continue;
        const st = e.estilo ? (e.estilo.stickers || []).length + (e.estilo.hoja || []).length : 0;
        const p = (PUNTOS_ANIMO[e.animo] || 0) * 10 + (e.texto && e.texto.trim() ? 8 : 0) + Math.min(st, 6) * 2 + ((fotosDelDia(e.fecha) || []).length ? 5 : 0) + ((e.lugares || []).length ? 4 : 0);
        if (p > puntos) {
            puntos = p;
            mejor = e;
        }
    }
    const diaMejor = mejor ? dias.find(x => x.clave === mejor.fecha) : null;
    const mejorDia = mejor ? {
        clave: mejor.fecha,
        d: Number(mejor.fecha.slice(8)),
        animo: mejor.animo,
        texto: (mejor.texto || "").trim(),
        foto: diaMejor && diaMejor.foto
    } : null;
    const conFoto = dias.filter(x => x.foto);
    const elegidas = [];
    if (conFoto.length <= 4) elegidas.push(...conFoto); else for (let k = 0; k < 4; k++) elegidas.push(conFoto[Math.round(k * (conFoto.length - 1) / 3)]);
    const animoMasComun = ORDEN_ANIMOS.reduce((a, b) => conteo[b] > conteo[a] ? b : a, "bien");
    const pregs = (Array.isArray(preguntas) ? preguntas : []).filter(q => q && q.texto);
    const marcador = {
        yo: 0,
        vos: 0,
        ambos: 0
    };
    for (const q of pregs) if (q.tipo === "quien" && marcador[q.respuesta] != null) marcador[q.respuesta] += 1;
    const destacada = pregs.filter(q => q.nota && q.nota.trim()).sort((a, b) => (b.tipo === "abierta") - (a.tipo === "abierta") || b.nota.length - a.nota.length)[0] || null;
    return {
        mes: mes,
        juntos: juntos,
        antes: antes,
        hastaHoy: hastaHoy,
        nombre: nombreDelMes(mes),
        siguiente: nombreDelMes(mesSiguiente(mes)),
        pasos: pasos,
        paginas: paginas,
        fotos: fotos,
        juegos: juegos,
        mejorRacha: mejorRacha,
        lugares: lugares.map(id => ({
            id: id,
            nombre: nombreLugar(id),
            sticker: conSticker(id)
        })),
        primerLugar: lugares.length ? nombreLugar(lugares[0]) : null,
        amigos: [ ...amigos ],
        conteo: conteo,
        diasConAnimo: ORDEN_ANIMOS.reduce((s, a) => s + conteo[a], 0),
        animoMasComun: animoMasComun,
        dias: dias,
        primerDia: primerDia,
        mejorDia: mejorDia,
        fotosDestacadas: elegidas.map(x => ({
            foto: x.foto,
            d: x.d,
            propia: x.propia
        })),
        cuidados: cuidados,
        diasConPasos: diasConPasos,
        mejorPasos: mejorPasos,
        km: kmDePasos(pasos),
        comparacion: comparacionPasos(pasos),
        preguntas: {
            total: pregs.length,
            marcador: marcador,
            quien: marcador.yo + marcador.vos + marcador.ambos,
            destacada: destacada
        },
        palabras: (Array.isArray(palabras) ? palabras : []).filter(w => w && w.es),
        puntos: (Array.isArray(puntosMapa) ? puntosMapa : []).filter(q => q && Number.isFinite(q.lat) && Number.isFinite(q.lon)),
        proximo: [ ...feriadosDe(mesSiguiente(mes)), ...Array.isArray(proximo) ? proximo : [] ].slice(0, 4)
    };
}

export const kmDePasos = pasos => Math.round(Math.max(0, pasos) * .72) / 1e3;

export function comparacionPasos(pasos) {
    const km = kmDePasos(pasos);
    if (km >= 15) {
        const n = Math.round(km / 15);
        return `≈ ${Math.round(km)} km — like walking all the way around West Lake ${n === 1 ? "once" : `${n} times`}`;
    }
    if (km >= 2.8) {
        const n = Math.round(km / 2.8);
        return `≈ ${km.toFixed(1)} km — like crossing the Su Causeway ${n === 1 ? "once" : `${n} times`}`;
    }
    return km > 0 ? `≈ ${km.toFixed(1)} km together` : "";
}

const FERIADOS = {
    1: [ [ 1, "New Year's Day" ] ],
    2: [ [ 14, "Valentine's Day" ] ],
    3: [ [ 8, "Women's Day" ] ],
    10: [ [ 31, "Halloween" ] ],
    12: [ [ 7, "Little Candles Day" ], [ 24, "Christmas Eve" ], [ 25, "Christmas" ], [ 31, "New Year's Eve" ] ]
};

function feriadosDe(mes) {
    const m = Number(mes.slice(5, 7));
    const corto = nombreDelMes(mes).slice(0, 3);
    return (FERIADOS[m] || []).map(([d, n]) => `${corto} ${d} · ${n}`);
}

export function cartaDelMes(r, {nombre: nombre = ""} = {}) {
    const f = [];
    const tristes = (r.conteo.triste || 0) + (r.conteo.cansada || 0);
    const lindos = (r.conteo.genial || 0) + (r.conteo.bien || 0);
    if (r.pasos >= 1e5) f.push("We walked SO much this month. My little legs are very proud."); else if (r.pasos > 0) f.push("Thank you for every walk. I counted all the steps, you know.");
    if (r.lugares.length >= 2) f.push(`We found ${r.lugares.length} new places. I keep all the stickers under my pillow.`); else if (r.lugares.length === 1) f.push(`${r.primerLugar} — our new place. I want to go back with you.`);
    if (r.fotos >= 5) f.push("You took so many photos of us. I look cute in all of them, right?");
    if (tristes >= 3) f.push("Some days were heavy. I'm here on the hard days too, always."); else if (lindos >= 5) f.push("You smiled a lot this month. That's my favorite thing in the world.");
    if (r.juntos && r.juntos.hearts[0] && r.juntos.hearts[1]) f.push(`${r.juntos.hearts[0] + r.juntos.hearts[1]} hearts flew between you two. I felt every one.`); else if (r.juntos && r.juntos.letters) f.push("You two wrote to each other. I didn't read it. Okay, I read a little.");
    if (r.preguntas && r.preguntas.total) f.push("And I loved our little questions at night.");
    if (r.mejorRacha >= 7) f.push(`${r.mejorRacha} diary pages in a row! You're amazing.`);
    if (!f.length) f.push("Every day with you is my favorite day.");
    return {
        saludo: `Dear ${nombre || "you"},`,
        frases: f.slice(0, 3),
        cierre: r.hastaHoy ? `And ${r.nombre} isn't over yet. I love you ♥` : `See you in ${r.siguiente}. I love you ♥`
    };
}

// A small drawing from Together, as an image that can be enlarged without smoothing.
function enImagen(d) {
    const c = document.createElement("canvas");
    c.width = DW * 8;
    c.height = DH * 8;
    paint(c.getContext("2d"), d, 0, 0, 8);
    return c.toDataURL();
}

function comparaMes(r) {
    const mas = r.antes && !r.hastaHoy ? r.pasos - r.antes.pasos : 0;
    return mas >= 1000 && r.antes.pasos ? `<br /><b>+${mil(mas)}</b> steps more than ${r.antes.nombre}` : "";
}

const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[c]));

const mil = n => Number(n || 0).toLocaleString("en-US");

const NOMBRE_ANIMO = {
    genial: "Amazing",
    bien: "Good",
    normal: "Okay",
    cansada: "Tired",
    triste: "Sad"
};

const COLOR_ANIMO = {
    genial: "rgb(250,190,90)",
    bien: "rgb(150,206,120)",
    normal: "rgb(190,200,214)",
    cansada: "rgb(170,150,210)",
    triste: "rgb(120,150,200)"
};

const corto = (mes, d) => `${nombreDelMes(mes).slice(0, 3).toUpperCase()} ${d}`;

const glifo = n => `<i class="glifo g-${n}" aria-hidden="true"></i>`;

const reducido = () => {
    try {
        return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
        return false;
    }
};

export function puntosDelMapa(puntos) {
    const out = [];
    for (const p of [ ...puntos ].sort((a, b) => (a.d || 0) - (b.d || 0))) {
        if (out.some(q => Math.abs(q.lat - p.lat) < .0014 && Math.abs(q.lon - p.lon) < .0016)) continue;
        out.push(p);
        if (out.length >= 40) break;
    }
    return out;
}

export function abrirLibrito(contenedor, r, opts = {}) {
    const {carita: carita = () => "", baozi: baozi = () => "", capas: capas = () => [], sticker: srcSticker = () => "", companero: companero = null, quien: quien = null, nombre: nombre = "", personaje: personaje = "Baozi", arte: arte = x => `assets/${x}`, mapa: mapa = null, guardar: guardar = null, alCerrar: alCerrar = () => {}, sonar: sonar = () => {}, vibrar: vibrar = () => {}} = opts;
    const N = esc(r.nombre.toUpperCase());
    const MES3 = esc(r.nombre.slice(0, 3).toUpperCase());
    const ANIO = esc(r.mes.slice(0, 4));
    const vistas = [];
    const washi = (t, estilo = "", color = "") => `<div class="mz-washi ${color}" style="${estilo}">${t}</div>`;
    const mano = (t, estilo = "") => `<div class="mz-mano mz-aparece" style="${estilo}" data-sin-nombre>${t}</div>`;
    const PIE = {
        baozi: 26 / 96,
        mantou: 23 / 96
    };
    const yoId = quien || (companero === "baozi" ? "mantou" : "baozi");
    const figura = (cara, q, pisa = true) => `<div class="mz-pj ${pisa ? "pisa" : ""}" style="--pie:${PIE[q || yoId] || .25}">${baozi(cara, q || undefined)}</div>`;
    const stickers = (cara, {cara2: cara2 = null, grande: grande = true} = {}) => companero ? `<div class="mz-sticker mz-aparece" style="left:${grande ? 2 : 6}%;bottom:6%;width:${grande ? 54 : 40}%;--r:-3deg;--d:.2">${figura(cara)}</div>\n         <div class="mz-sticker mz-aparece" style="left:${grande ? 46 : 40}%;bottom:6%;width:${grande ? 48 : 36}%;--r:3deg;--d:.35">${figura(cara2 || cara, companero)}</div>` : `<div class="mz-sticker mz-aparece" style="left:${grande ? 18 : 26}%;bottom:6%;width:${grande ? 62 : 46}%;--r:-2deg;--d:.2">${figura(cara)}</div>`;
    let semilla = 7;
    const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
    const estrellas = Array.from({
        length: 64
    }, (_, k) => `<i class="mz-estrella ${k % 9 ? "" : "g"}" style="left:${(azar() * 100).toFixed(1)}%;top:${(azar() * 60).toFixed(1)}%;animation-delay:${(azar() * 2.4).toFixed(2)}s"></i>`).join("");
    const noche = (pjs = "") => `\n    <div class="mz-noche-cielo">${estrellas}</div>\n    <div class="mz-luna"></div>\n    <div class="mz-fugaz"></div>\n    <canvas class="mz-silueta"></canvas>\n    ${pjs}`;
    const pjsNoche = cara => `<div class="mz-noche-pj" style="left:${companero ? 3 : 8}%;bottom:14%;height:58%">${figura(cara)}</div>` + (companero ? `<div class="mz-noche-pj dos" style="left:21%;bottom:14%;height:52%">${figura(cara, companero)}</div>` : "");
    function plantar(escena, colina, H) {
        const cv = escena.querySelector(".mz-silueta");
        if (!cv || !colina) return;
        const rc = cv.getBoundingClientRect();
        for (const pj of escena.querySelectorAll(".mz-noche-pj")) {
            const r = pj.getBoundingClientRect();
            const xl = Math.round((r.left + r.width * .47 - rc.left) / rc.width * 250);
            const ys = colina(Math.max(0, Math.min(249, xl))) / H * rc.height;
            pj.style.bottom = `${(rc.height - ys - 2).toFixed(1)}px`;
        }
    }
    function silueta(cv) {
        if (!cv) return null;
        const W = 250;
        const H = Math.max(80, Math.round(250 * (cv.clientHeight || 342) / (cv.clientWidth || 750)));
        cv.width = W;
        cv.height = H;
        const g = cv.getContext("2d");
        const horizonte = H - 28;
        const loma = x => horizonte - Math.round(9 * Math.exp(-(((x - 206) / 22) ** 2)));
        g.fillStyle = "rgb(44, 32, 64)";
        for (let x = 160; x < W; x++) g.fillRect(x, loma(x), 1, H - loma(x));
        const base = loma(206);
        g.fillStyle = "rgb(30, 22, 48)";
        for (let k = 0; k < 5; k++) {
            const w = 13 - 2 * k;
            const y = base - (k + 1) * 6;
            g.fillRect(206 - Math.floor(w / 2) - 1, y, w + 2, 2);
            g.fillRect(206 - Math.floor((w - 2) / 2), y + 2, w - 2, 4);
        }
        g.fillRect(205, base - 36, 2, 6);
        g.fillStyle = "rgba(255, 200, 120, .9)";
        for (let k = 0; k < 5; k++) g.fillRect(206, base - (k + 1) * 6 + 3, 1, 1);
        for (let x = 96; x < 196; x += 8) {
            const h = 6 + x * 7 % 13;
            g.fillStyle = "rgb(30, 22, 48)";
            g.fillRect(x, horizonte - h, 7, h + 2);
            g.fillStyle = "rgba(255, 210, 140, .85)";
            for (let wy = horizonte - h + 2; wy < horizonte - 1; wy += 3) if ((x + wy) % 3) g.fillRect(x + 1 + wy * 3 % 4, wy, 1, 1);
        }
        g.fillStyle = "rgb(36, 26, 52)";
        for (let x = 0; x < W; x++) {
            const y = horizonte + Math.round(1.5 * Math.sin(x / 17));
            g.fillRect(x, y, 1, H - y);
        }
        const colina = x => H - 10 - Math.round(20 * Math.exp(-(((x - 52) / 62) ** 2)));
        g.fillStyle = "rgb(22, 15, 34)";
        for (let x = 0; x < 170; x++) g.fillRect(x, colina(x), 1, H - colina(x));
        g.fillStyle = "rgb(46, 34, 66)";
        for (let x = 0; x < 170; x++) if (colina(x) < H - 11) g.fillRect(x, colina(x), 1, 1);
        g.fillStyle = "rgb(22, 15, 34)";
        for (let x = 3; x < 160; x += 7) g.fillRect(x, colina(x) - 1, 1, 1);
        return {
            colina: colina,
            H: H
        };
    }
    const titulo = t => {
        let n = 0;
        return t.split(/(<br>)/).map(x => x === "<br>" ? x : [ ...x ].map(c => `<span style="--i:${n++}">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("")).join("");
    };
    vistas.push({
        tipo: "cine",
        clase: "mz-intro",
        html: `${noche(pjsNoche("enamorado"))}\n      <div class="mz-titulo-cine">\n        <h1>${titulo(`OUR<br>${r.nombre.toUpperCase()}`)}</h1>\n        <p>${esc(personaje)} made you a little book about our month ♥</p>\n        <div class="mz-pista">tap to open ›</div>\n      </div>`,
        tarjeta: {
            titulo: `OUR ${r.nombre.toUpperCase()}`,
            noche: true,
            cara: "enamorado",
            lineas: [ "A little book about our month ♥" ]
        },
        alMostrar: (el, ts) => {
            const sil = silueta(el.querySelector(".mz-silueta"));
            if (sil) plantar(el, sil.colina, sil.H);
            ts.push(setTimeout(() => el.querySelector(".mz-fugaz") && el.querySelector(".mz-fugaz").classList.add("va"), 1500));
        }
    });
    vistas.push({
        tipo: "tapa",
        clase: "mz-tapa-vista",
        tarjeta: {
            titulo: `OUR ${r.nombre.toUpperCase()}`,
            cara: "euforico",
            lineas: [ `${ANIO} · our little scrapbook ♥` ],
            fotos: r.fotosDestacadas.slice(0, 3)
        }
    });
    const fotoMini = r.fotosDestacadas.find(f => f.propia) || r.fotosDestacadas[0];
    vistas.push({
        tipo: "libro",
        clase: "mz-numeros",
        izq: `\n      ${washi(`${N} IN NUMBERS`, "left:7%;top:7%;--r:-3deg")}\n      <div class="mz-ticket mz-aparece" style="left:7%;top:24%;width:60%;--r:-2deg;--d:.1"><small>ADMIT TWO · ${MES3} ${ANIO}</small><b data-cuenta="${r.pasos}" data-tic>0</b><span>STEPS TOGETHER</span></div>\n      <div class="mz-estampilla mz-aparece" style="right:8%;top:19%;--r:6deg;--d:.35"><b data-cuenta="${r.lugares.length}">0</b><span>NEW ${r.lugares.length === 1 ? "PLACE" : "PLACES"}</span></div>\n      <div class="mz-recorte mz-aparece" style="left:9%;bottom:9%;--r:2deg;--d:.55"><b data-cuenta="${r.paginas}">0</b><span>diary ${r.paginas === 1 ? "page" : "pages"}${r.mejorRacha > 1 ? `<br />best streak: ${r.mejorRacha} days` : ""}</span></div>\n      <div class="mz-mini-polaroid mz-aparece" style="right:8%;bottom:8%;--r:-5deg;--d:.75"><div class="mz-mp-foto">${fotoMini ? `<img src="${fotoMini.foto}" alt="" draggable="false" />` : glifo("camara")}</div><b data-cuenta="${r.fotos}">0</b><span>${r.fotos === 1 ? "photo" : "photos"}</span></div>`,
        der: `\n      ${mano(`${r.hastaHoy ? "So far, so good" : "What a month"}${nombre ? `, ${esc(nombre)}` : ""}! ♥<br />Look at everything we did…${comparaMes(r)}`, "left:12%;top:12%;--r:-3deg;--d:.9")}\n      ${stickers("euforico", {
            cara2: "enamorado"
        })}`,
        tarjeta: {
            titulo: `${r.nombre.toUpperCase()} IN NUMBERS`,
            cara: "euforico",
            lineas: [ `${mil(r.pasos)} steps together`, `${r.lugares.length} new places`, `${r.paginas} diary pages`, `${r.fotos} photos` ]
        }
    });
    if (r.pasos > 0) {
        const max = Math.max(...r.dias.map(x => x.pasos), 1);
        const mejorD = r.mejorPasos ? r.mejorPasos.d : 0;
        const conPasos = r.dias.filter(x => x.pasos > 0);
        const faroles = conPasos.map((x, k) => `<i class="mz-farol ${x.d === mejorD ? "mejor" : ""}" style="left:${(44 + (x.d - 1) / Math.max(1, r.dias.length - 1) * 51).toFixed(1)}%;top:${(54 - x.pasos / max * 38).toFixed(1)}%;--dy:${(x.pasos / max * 38 + 10).toFixed(0)}vh;--k:${k}"></i>`).join("");
        vistas.push({
            tipo: "cine",
            clase: "mz-pasos",
            html: `\n        <div class="mz-lago"></div>\n        <div class="mz-faroles">${faroles}${Array.from({
                length: 8
            }, (_, k) => `<i class="mz-luciernaga" style="left:${8 + k * 11}%;top:${62 + k % 3 * 6}%;animation-delay:${(k * .37).toFixed(2)}s"></i>`).join("")}</div>\n        <canvas class="mz-frente"></canvas>\n        ${companero ? `<div class="mz-caminante dos" style="left:15%;bottom:7.5%;height:44%"><div class="mz-camina">${figura("feliz", companero)}</div></div>` : ""}\n        <div class="mz-caminante" style="left:${companero ? 27 : 22}%;bottom:6.5%;height:50%"><div class="mz-camina">${figura("feliz")}</div></div>\n        <div class="mz-datos">\n          <small>${N} · ON FOOT</small>\n          <b data-cuenta="${r.pasos}" data-dur="2400" data-tic>0</b>\n          <span>STEPS TOGETHER</span>\n          ${r.comparacion ? `<p>${esc(r.comparacion)} ♥</p>` : ""}\n        </div>\n        ${r.mejorPasos ? `<div class="mz-etiqueta-mejor"><i class="mz-corona"></i>${MES3} ${mejorD} · ${mil(r.mejorPasos.pasos)}</div>` : ""}`,
            tarjeta: {
                titulo: `${r.nombre.toUpperCase()} ON FOOT`,
                grande: `${mil(r.pasos)} steps`,
                lineas: [ r.comparacion ].filter(Boolean),
                cara: "feliz",
                barras: r.dias.map(x => x.pasos),
                mejor: mejorD
            },
            alMostrar: (el, ts) => {
                const cv = el.querySelector(".mz-frente");
                cielo(cv, el);
                ts.push(setTimeout(() => el.classList.add("faroles-suben"), 500));
                ts.push(setTimeout(() => {
                    const m = el.querySelector(".mz-farol.mejor");
                    const e = el.querySelector(".mz-etiqueta-mejor");
                    if (!m || !e) return;
                    const a = m.getBoundingClientRect();
                    const c = el.getBoundingClientRect();
                    e.style.left = `${Math.max(8, Math.min(a.left - c.left - 40, c.width - e.offsetWidth - 14))}px`;
                    e.style.top = `${Math.max(c.height * .09, a.top - c.top - 34)}px`;
                    e.classList.add("ve");
                }, 3900));
            }
        });
    }
    function cielo(cv, escena) {
        if (!cv) return;
        const W = 250;
        const H = Math.max(80, Math.round(250 * (cv.clientHeight || 342) / (cv.clientWidth || 750)));
        cv.width = W;
        cv.height = H;
        for (const c of escena.querySelectorAll(".mz-caminante")) c.style.bottom = `calc(${(20 / H * 100).toFixed(2)}% - 1px)`;
        const g = cv.getContext("2d");
        const largos = Array.from({
            length: 8
        }, (_, i) => Array.from({
            length: 40
        }, (_, k) => 10 + (i * 97 + k * 53) % 23));
        const t0 = performance.now();
        const quieto = reducido();
        const dibujar = ahora => {
            if (!vivo || !cv.isConnected || !escena.classList.contains("activa")) return;
            const v = quieto ? 0 : Math.floor((ahora - t0) / 1e3 * 16);
            const suelo = H - 20;
            g.clearRect(0, 0, W, H);
            g.fillStyle = "rgb(120, 86, 92)";
            g.fillRect(0, suelo, W, H - suelo);
            g.fillStyle = "rgb(214, 150, 120)";
            g.fillRect(0, suelo, W, 1);
            g.fillStyle = "rgb(150, 104, 104)";
            g.fillRect(0, suelo + 1, W, 2);
            g.fillStyle = "rgb(96, 66, 80)";
            for (let x = -(v % 10); x < W; x += 10) {
                g.fillRect(x, suelo + 5, 1, 5);
                g.fillRect(x + 5, suelo + 11, 1, 6);
            }
            g.fillRect(0, suelo + 10, W, 1);
            g.fillStyle = "rgb(70, 62, 66)";
            for (let x = -(v % 6); x < W; x += 6) {
                g.fillRect(x, suelo - 1, 1, 1);
                g.fillRect(x + 2, suelo - 2, 1, 2);
            }
            for (let x = -(v % 120) + 60; x < W + 10; x += 120) {
                g.fillStyle = "rgb(46, 30, 46)";
                g.fillRect(x, suelo - 30, 1, 30);
                g.fillRect(x - 2, suelo - 31, 5, 1);
                g.fillStyle = "rgba(255, 200, 130, .22)";
                g.beginPath();
                g.arc(x + .5, suelo - 34, 6, 0, 7);
                g.fill();
                g.fillStyle = "rgb(255, 214, 140)";
                g.fillRect(x - 1, suelo - 35, 3, 3);
            }
            for (let i = 0; i < 8; i++) {
                const x = ((i * 74 - v) % (8 * 74) + 8 * 74) % (8 * 74) - 40;
                if (x < -40 || x > W + 40) continue;
                g.fillStyle = "rgb(44, 30, 46)";
                g.fillRect(x, suelo - 46, 3, 46);
                g.fillRect(x + 1, suelo - 50, 2, 4);
                for (let k = 0; k < 40; k++) {
                    const top = suelo - 56 + Math.round(Math.abs(k - 20) * .45);
                    g.fillStyle = k % 3 ? "rgb(52, 38, 58)" : "rgb(74, 54, 72)";
                    g.fillRect(x - 18 + k, top, 1, largos[i][k] + 10);
                }
            }
            if (!quieto) requestAnimationFrame(dibujar);
        };
        requestAnimationFrame(dibujar);
    }
    const total = r.diasConAnimo || 1;
    const enOrden = ORDEN_ANIMOS.filter(a => r.conteo[a]);
    const mejor = r.mejorDia;
    const cal = [ "M", "T", "W", "T", "F", "S", "S" ].map(d => `<div class="mz-dsem">${d}</div>`).join("") + `<div></div>`.repeat(r.primerDia) + r.dias.map((x, k) => `<div class="mz-cal-dia ${x.foto ? "con-foto" : ""} ${mejor && x.d === mejor.d ? "mejor" : ""}" style="--d:${(.1 + k * .03).toFixed(2)}">\n          ${x.foto ? `<img class="${x.propia ? "" : "arte"}" src="${x.foto}" alt="" draggable="false" />` : ""}\n          <span class="n">${x.d}</span>\n          ${x.animo ? `<span class="mz-cal-cara">${carita(x.animo)}</span>` : ""}\n          ${x.sticker ? `<img class="mz-cal-sticker" src="${srcSticker(x.sticker)}" alt="" draggable="false" />` : ""}\n        </div>`).join("");
    vistas.push({
        tipo: "libro",
        clase: "mz-animos",
        izq: `${washi(`HOW ${N} FELT`, "left:7%;top:6%;--r:-2deg", "verde")}<div class="mz-cal">${cal}</div>`,
        der: `\n      ${mejor ? `<div class="mz-polaroid mz-aparece" style="left:12%;top:12%;width:56%;--r:-4deg;--d:.2">\n               <div class="mz-cinta"></div>\n               <div class="mz-polaroid-foto">${mejor.foto ? `<img src="${mejor.foto}" alt="" draggable="false" />` : `<span class="mz-polaroid-cara">${carita(mejor.animo)}</span>`}</div>\n               <b>THE BEST DAY · ${MES3} ${mejor.d}</b>\n               ${mejor.texto ? `<span data-sin-nombre>“${esc(mejor.texto)}”</span>` : `<span>${esc(NOMBRE_ANIMO[mejor.animo] || "")}</span>`}\n             </div>` : ""}\n      ${r.diasConAnimo ? `<div class="mz-tiras">${enOrden.map((a, k) => `<div class="mz-tira mz-aparece" style="--w:${Math.max(18, r.conteo[a] / total * 100).toFixed(0)}%;--c:${COLOR_ANIMO[a]};--d:${(.6 + k * .15).toFixed(2)};--r:${k % 2 ? 1 : -1}deg"><span>${NOMBRE_ANIMO[a]}</span><b>${r.conteo[a]}</b></div>`).join("")}</div>` : mano("You didn't write pages this month —<br />that's okay ♥", "left:14%;bottom:20%;--r:-2deg;--d:.4")}`,
        tarjeta: {
            titulo: `HOW ${r.nombre.toUpperCase()} FELT`,
            cara: r.conteo.triste + r.conteo.cansada > r.conteo.genial + r.conteo.bien ? "enamorado" : "euforico",
            animos: enOrden.map(a => [ r.conteo[a], COLOR_ANIMO[a], NOMBRE_ANIMO[a] ]),
            lineas: mejor ? [ `The best day: ${r.nombre} ${mejor.d}`, mejor.texto ? `“${mejor.texto}”` : "" ].filter(Boolean) : []
        }
    });
    const pts = puntosDelMapa(r.puntos);
    const sellos = r.lugares.length ? `<div class="mz-sellos">${r.lugares.slice(0, 6).map((l, k) => `<div class="mz-sello-postal mz-aparece" style="--r:${[ -4, 3, -2, 5, -3, 2 ][k]}deg;--d:${(.3 + k * .18).toFixed(2)}">${l.sticker ? `<img src="${srcSticker(l.id)}" alt="" draggable="false" />` : `<i>✿</i>`}<span>${esc(l.nombre)}</span></div>`).join("")}</div>` : "";
    const notaLugares = `${pts.length >= 2 ? `${pts.length} spots on our map` : r.lugares.length ? "" : "No new places this month…<br />next month, let's find one together!"}${r.lugares.length ? `${pts.length >= 2 ? "<br />" : ""}${r.lugares.length} new ${r.lugares.length === 1 ? "stamp" : "stamps"}${r.lugares.length > 6 ? ` (+${r.lugares.length - 6} more)` : ""} ♥` : ""}${r.amigos.length ? `<br />${r.amigos.length === 1 ? "a friend came to visit" : `${r.amigos.length} friends came to visit`}` : ""}`;
    if (mapa && pts.length >= 2) {
        vistas.push({
            tipo: "libro",
            clase: "mz-mapa",
            izq: `\n        <div class="mz-mapa-papel mz-aparece" data-mapa style="--r:-1.5deg;--d:0">\n          <div class="mz-mapa-recorte"><img class="mes-mapa-img" src="${mapa.src}" alt="" draggable="false" /><svg class="mes-mapa-ruta" xmlns="http://www.w3.org/2000/svg"></svg></div>\n          <div class="mes-mapa-pj">${figura("feliz")}</div>\n          <div class="mz-cinta esq1"></div><div class="mz-cinta esq2"></div>\n        </div>\n        ${washi("WHERE WE WENT", "left:9%;top:4%;--r:-3deg", "azul")}`,
            der: `${sellos}${mano(notaLugares, `left:10%;${r.lugares.length ? "bottom:9%" : "top:24%"};--r:-2deg;--d:.9`)}${r.lugares.length ? "" : stickers("curioso", {
                grande: false
            })}`,
            tarjeta: {
                titulo: "WHERE WE WENT",
                cara: "feliz",
                lineas: [ `${pts.length} spots on our map`, ...r.lugares.slice(0, 3).map(l => `✿ ${l.nombre}`) ]
            },
            alMostrar: (el, ts) => dibujarMapa(el, pts, ts)
        });
    } else {
        vistas.push({
            tipo: "libro",
            clase: "mz-lugares",
            izq: `${washi(r.lugares.length ? "WHERE WE WENT" : "OUR LITTLE WORLD", "left:8%;top:7%;--r:-3deg", "azul")}${sellos}${mano(notaLugares, `left:10%;bottom:9%;--r:-2deg;--d:.9`)}`,
            der: stickers("curioso"),
            tarjeta: {
                titulo: r.lugares.length ? "WHERE WE WENT" : "OUR LITTLE WORLD",
                cara: "curioso",
                lineas: r.lugares.slice(0, 4).map(l => `✿ ${l.nombre}`)
            }
        });
    }
    const P = r.preguntas || {
        total: 0
    };
    if (P.total) {
        const m = P.marcador;
        const tope = Math.max(m.yo, m.vos, m.ambos, 1);
        const gana = P.quien ? [ "yo", "vos", "ambos" ].reduce((a, b) => m[b] > m[a] ? b : a) : null;
        vistas.push({
            tipo: "libro",
            clase: "mz-preguntas",
            izq: `\n        ${washi("OUR NIGHT QUESTIONS", "left:7%;top:7%;--r:-2deg", "lila")}\n        ${mano(`<b data-cuenta="${P.total}" data-tic>0</b> ${P.total === 1 ? "question" : "questions"} answered<br />together, at 10 pm ♥`, "left:10%;top:22%;--r:-2deg;--d:.1")}\n        ${P.quien ? `<div class="mz-marcador">${[ [ "yo", "Me" ], [ "vos", "You" ], [ "ambos", "Both ♥" ] ].map(([id, n], k) => `<div class="mz-marca ${gana === id && m[id] ? "gana" : ""}" style="--h:${Math.max(4, m[id] / tope * 100).toFixed(0)}%;--d:${(.4 + k * .2).toFixed(2)}"><b data-cuenta="${m[id]}">0</b><div class="mz-marca-col"><i></i></div><span>${n}</span></div>`).join("")}</div>` : ""}`,
            der: `\n        ${P.destacada ? `<div class="mz-ficha mz-aparece" style="left:9%;top:12%;width:76%;--r:2deg;--d:.5"><div class="mz-cinta"></div><small>${esc(P.destacada.texto)}</small><span data-sin-nombre>“${esc(P.destacada.nota)}”</span></div>` : mano("Every night a new question…<br />I love hearing your answers ♥", "left:12%;top:20%;--r:-3deg;--d:.4")}\n        <div class="mz-sticker mz-aparece" style="right:6%;bottom:6%;width:40%;--r:4deg;--d:.8">${figura("curioso")}</div>`,
            tarjeta: {
                titulo: "OUR NIGHT QUESTIONS",
                cara: "curioso",
                lineas: [ `${P.total} questions answered together`, P.quien ? `Me ${m.yo} · You ${m.vos} · Both ${m.ambos}` : "", P.destacada ? `“${P.destacada.nota}”` : "" ].filter(Boolean)
            }
        });
    }
    if (r.palabras.length) {
        const ws = r.palabras.slice(0, 6);
        const tarjeta = (w, k) => `<div class="mz-palabra" style="--r:${[ -3, 2, -1, 3, -2, 1 ][k]}deg;--d:${(.8 + k * .35).toFixed(2)}">\n        <div class="mz-palabra-a"><b>${esc(w.es)}</b><small>${esc(w.en)}</small></div>\n        <div class="mz-palabra-b"><b lang="zh-CN">${esc(w.zh)}</b><small>${esc(w.py)}</small></div>\n      </div>`;
        vistas.push({
            tipo: "libro",
            clase: "mz-palabras",
            izq: `\n        ${washi("WORDS WE LEARNED", "left:8%;top:7%;--r:-3deg", "amarillo")}\n        ${mano(`<b data-cuenta="${r.palabras.length}" data-tic>0</b> new ${r.palabras.length === 1 ? "word" : "words"} in Spanish & Chinese`, "left:10%;top:22%;--r:-1deg;--d:.1")}\n        <div class="mz-palabras-grilla">${ws.slice(0, 3).map(tarjeta).join("")}</div>`,
            der: ws.length > 3 ? `<div class="mz-palabras-grilla der">${ws.slice(3).map((w, k) => tarjeta(w, k + 3)).join("")}</div>${stickers("euforico", {
                grande: false
            })}` : stickers("euforico"),
            tarjeta: {
                titulo: "WORDS WE LEARNED",
                cara: "euforico",
                lineas: ws.slice(0, 4).map(w => `${w.es} · ${w.zh} · ${w.en}`)
            }
        });
    }
    if (r.juntos) {
        // What you two shared in Together, on the same scrapbook as everything else.
        const j = r.juntos, corazones = j.hearts[0] + j.hearts[1], ver = n => arte(`ui/together/${n}.png`);
        const cosas = [ [ corazones, "corazon", "heart" ], [ j.letters, "mail", "letter" ], [ j.envelopes, "envelopes", "red envelope" ], [ j.presents, "gifts", "present" ], [ j.visits, "visits", "visit" ], [ j.watered, "tree", "tree day" ], [ j.wishes, "jar", "wish come true" ], [ j.drawn, "drawings", "drawing" ] ].filter(([ n ]) => n > 0).slice(0, 6);
        const plural = (n, t) => n === 1 ? t : t === "wish come true" ? "wishes come true" : t + "s";
        const cuadros = j.drawings.map((x, k) => `<figure class="mz-foto mz-dibujo mz-aparece" style="${j.drawings.length > 1 ? [ "left:7%;top:8%", "left:47%;top:18%" ][k] : "left:22%;top:8%;width:52%"};--r:${[ -4, 3 ][k]}deg;--d:${(.3 + k * .3).toFixed(2)}"><div class="mz-cinta"></div><img src="${enImagen(x.d)}" alt="" draggable="false" /><figcaption>${x.mine ? "DRAWN BY ME" : "DRAWN BY YOU"}</figcaption></figure>`).join("");
        vistas.push({
            tipo: "libro",
            clase: "mz-juntos",
            izq: `\n        ${washi("BETWEEN US", "left:7%;top:7%;--r:-2deg")}\n        ${mano(corazones ? `<b data-cuenta="${corazones}" data-tic>0</b> ${plural(corazones, "heart")} on the red thread` : "Everything we sent each other ♥", "left:10%;top:20%;--r:-1deg;--d:.1")}\n        <div class="mz-hilos${cosas.filter(c => c[1] !== "corazon").length < 4 ? " pocas" : ""}">${cosas.filter(([ , a ]) => a !== "corazon").map(([ n, a, t ], k) => `<div class="mz-cosa mz-aparece" style="--r:${[ -2, 2, -1, 3, -3 ][k % 5]}deg;--d:${(.25 + k * .15).toFixed(2)}"><img src="${ver(a)}" alt="" draggable="false" /><b data-cuenta="${n}">0</b><span>${plural(n, t)}</span></div>`).join("")}</div>`,
            der: `${cuadros}${j.note ? `<div class="mz-ficha mz-aparece" style="left:9%;${cuadros ? "bottom:7%" : "top:14%"};width:76%;--r:-1deg;--d:.9"><div class="mz-cinta"></div><small>You wrote me</small><span data-sin-nombre>“${esc(j.note)}”</span></div>` : cuadros ? mano("our little drawings ♥", "right:9%;bottom:12%;--r:-3deg;--d:1") : ""}${cuadros || j.note ? "" : stickers("enamorado")}`,
            tarjeta: {
                titulo: "BETWEEN US",
                cara: "enamorado",
                lineas: cosas.map(([ n, , t ]) => `${mil(n)} ${plural(n, t)}`),
                fotos: j.drawings.map(x => ({ foto: enImagen(x.d) }))
            }
        });
    }
    const pilas = [ [ r.cuidados, "corazon", r.cuidados === 1 ? "time you took care of me" : "times you took care of me" ], [ r.juegos, "estrella", r.juegos === 1 ? "game we played" : "games we played" ], [ r.fotos, "camara", r.fotos === 1 ? "photo we took" : "photos we took" ] ].filter(([n]) => n > 0);
    const fotos = r.fotosDestacadas.slice(0, 3);
    if (pilas.length || fotos.length) {
        const posFotos = [ [ "left:6%;top:9%", -5 ], [ "left:44%;top:16%", 4 ], [ "left:18%;top:48%", -2 ] ];
        vistas.push({
            tipo: "libro",
            clase: "mz-cuidado",
            izq: `\n        ${washi("TAKING CARE OF EACH OTHER", "left:6%;top:7%;--r:-2deg")}\n        ${pilas.length ? `<div class="mz-pilas">${pilas.map(([n, g, t], j) => `<div class="mz-pila" style="--j:${j}">\n                    <div class="mz-pila-iconos">${Array.from({
                length: Math.min(n, 15)
            }, (_, k) => `<i class="glifo g-${g}" style="--k:${k}"></i>`).join("")}</div>\n                    <b data-cuenta="${n}" ${j ? "" : "data-tic"}>0</b><span>${esc(t)}</span>\n                  </div>`).join("")}</div>` : mano("Thank you for taking care of me ♥", "left:12%;top:30%")}`,
            der: fotos.length ? fotos.map((f, k) => `<figure class="mz-foto mz-aparece" style="${posFotos[k][0]};--r:${posFotos[k][1]}deg;--d:${(.3 + k * .3).toFixed(2)}"><div class="mz-cinta"></div><img class="${f.propia ? "" : "arte"}" src="${f.foto}" alt="" draggable="false" /><figcaption>${corto(r.mes, f.d)}</figcaption></figure>`).join("") + (r.fotos ? "" : mano("the places we stamped ♥", "right:8%;bottom:8%;--r:-3deg;--d:1.2")) : stickers("enamorado"),
            tarjeta: {
                titulo: "TAKING CARE OF EACH OTHER",
                cara: "enamorado",
                lineas: pilas.map(([n, , t]) => `${mil(n)} ${t}`),
                fotos: fotos
            }
        });
    }
    const carta = cartaDelMes(r, {
        nombre: nombre
    });
    vistas.push({
        tipo: "cine",
        clase: "mz-carta",
        html: `${noche(pjsNoche("enamorado"))}\n      <div class="mz-corazones">${Array.from({
            length: 9
        }, (_, k) => `<i style="left:${6 + k * 11}%;--k:${k}"></i>`).join("")}</div>\n      <div class="mz-carta-lado">\n        <div class="mz-carta-papel">\n          <div class="mz-carta-saludo" data-sin-nombre>${esc(carta.saludo)}</div>\n          ${carta.frases.map((f, k) => `<p style="--k:${k}">${esc(f)}</p>`).join("")}\n          <div class="mz-carta-firma" style="--k:${carta.frases.length}">${esc(carta.cierre)}<br />— ${esc(personaje)}</div>\n        </div>\n        ${r.proximo.length ? `<div class="mz-proximo"><b>COMING IN ${esc(r.siguiente.toUpperCase())}</b>${r.proximo.slice(0, 3).map(t => `<span data-sin-nombre>${esc(t)}</span>`).join("")}</div>` : ""}\n        <button class="boton chico" type="button" data-mes-cerrar>Close the book ♥</button>\n      </div>`,
        tarjeta: {
            titulo: `A LETTER FROM ${personaje.toUpperCase()}`,
            noche: true,
            cara: "enamorado",
            lineas: [ carta.saludo, ...carta.frases, carta.cierre ]
        },
        alMostrar: el => {
            const sil = silueta(el.querySelector(".mz-silueta"));
            if (sil) plantar(el, sil.colina, sil.H);
        }
    });
    contenedor.innerHTML = `\n    <div class="pantalla-mes mz" id="pantalla-mes">\n      <div class="mz-mesa" id="mz-mesa">\n        <div class="mz-libro cerrado" id="mz-libro">\n          <div class="mz-hoja izq" id="mz-izq"></div>\n          <div class="mz-hoja der" id="mz-der"></div>\n          <div class="mz-lomo"></div>\n          <div class="mz-tapa" id="mz-tapa">\n            <div class="mz-tapa-frente">\n              <div class="mz-cinta-tapa"></div>\n              <div class="mz-dorado chico">— ${ANIO} —</div>\n              <div class="mz-dorado grande">OUR<br />${N}</div>\n              <div class="mz-ventanita">${figura("euforico", null, false)}</div>\n              <div class="mz-dorado chico">${esc((companero ? `${personaje} & ${companero === "mantou" ? "Mantou" : "Baozi"}` : personaje).toUpperCase())}</div>\n              <div class="mz-cera" id="mz-cera"><span></span></div>\n            </div>\n            <div class="mz-tapa-dorso mz-hoja izq" id="mz-dorso"></div>\n          </div>\n        </div>\n        <div class="mz-pista-libro" id="mz-pista">tap to open ›</div>\n      </div>\n      <div class="mz-cine" id="mz-cine"></div>\n      <button class="boton-volver mes-volver" type="button" data-mes-cerrar aria-label="Close">×</button>\n      ${guardar ? `<button class="mes-guardar" type="button" data-mes-guardar aria-label="Save this page as an image">${glifo("camara")} Save</button>` : ""}\n      <div class="mes-puntos">${vistas.map((_, k) => `<i data-p="${k}"></i>`).join("")}</div>\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const pantalla = $("pantalla-mes");
    const mesa = $("mz-mesa");
    const libro = $("mz-libro");
    const hIzq = $("mz-izq");
    const hDer = $("mz-der");
    const tapa = $("mz-tapa");
    const dorso = $("mz-dorso");
    const cine = $("mz-cine");
    let i = 0;
    let vivo = true;
    let ocupado = false;
    let timers = [];
    let anterior = null;
    function cuentas(el) {
        for (const n of el.querySelectorAll("[data-cuenta]")) {
            const fin = Number(n.dataset.cuenta) || 0;
            if (reducido() || fin === 0) {
                n.textContent = mil(fin);
                continue;
            }
            const dur = Number(n.dataset.dur) || Math.min(1600, 500 + fin * 40);
            const t0 = performance.now() + 300;
            const conTic = n.hasAttribute("data-tic");
            let tic = 0;
            const paso = t => {
                if (!vivo || !n.isConnected) return;
                const x = Math.min(1, Math.max(0, (t - t0) / dur));
                n.textContent = mil(Math.round(fin * (1 - Math.pow(1 - x, 3))));
                if (conTic && x > 0 && x < 1 && t - tic > 110) {
                    tic = t;
                    sonar("tecla");
                }
                if (x < 1) requestAnimationFrame(paso);
            };
            requestAnimationFrame(paso);
        }
    }
    function dibujarMapa(el, puntos, ts) {
        const marco = el.querySelector("[data-mapa]");
        if (!marco) return;
        const recorte = marco.querySelector(".mz-mapa-recorte") || marco;
        const W = recorte.clientWidth || 300;
        const H = recorte.clientHeight || 200;
        const enMapa = puntos.map(p => mapa.pos(p.lat, p.lon)).filter(Boolean);
        if (enMapa.length < 2) return;
        const xs = enMapa.map(p => p.x);
        const ys = enMapa.map(p => p.y);
        let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const minSpan = Math.max(24, mapa.w / 40);
        const padX = Math.max((x1 - x0) * .18, minSpan / 2);
        const padY = Math.max((y1 - y0) * .22, minSpan / 2);
        x0 -= padX;
        x1 += padX;
        y0 -= padY;
        y1 += padY;
        const k = Math.max(W / mapa.w, H / mapa.h, Math.min(W / (x1 - x0), H / (y1 - y0), mapa.max || 4));
        let ox = W / 2 - (x0 + x1) / 2 * k;
        let oy = H / 2 - (y0 + y1) / 2 * k;
        ox = Math.min(0, Math.max(W - mapa.w * k, ox));
        oy = Math.min(0, Math.max(H - mapa.h * k, oy));
        const img = marco.querySelector(".mes-mapa-img");
        Object.assign(img.style, {
            width: `${mapa.w * k}px`,
            height: `${mapa.h * k}px`,
            left: `${ox}px`,
            top: `${oy}px`
        });
        const sp = enMapa.map(p => ({
            x: ox + p.x * k,
            y: oy + p.y * k
        }));
        const svg = marco.querySelector(".mes-mapa-ruta");
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        const d = sp.map((p, j) => `${j ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
        const dur = Math.min(4.5, 1 + sp.length * .35);
        svg.innerHTML = `<path class="ruta-sombra" d="${d}" /><path class="ruta" d="${d}" />${sp.map((p, j) => `<g class="pin" style="--t:${(j / Math.max(1, sp.length - 1) * dur).toFixed(2)}s"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" /><circle class="pin-c" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.5" /></g>`).join("")}`;
        const ruta = svg.querySelector(".ruta");
        let largo = 1e3;
        try {
            largo = ruta.getTotalLength();
        } catch (e) {}
        ruta.style.strokeDasharray = `${largo}`;
        ruta.style.strokeDashoffset = reducido() ? "0" : `${largo}`;
        ruta.style.animationDuration = `${dur}s`;
        const pj = marco.querySelector(".mes-mapa-pj");
        const off = {
            x: recorte.offsetLeft,
            y: recorte.offsetTop
        };
        const ir = j => {
            if (!vivo || !pj.isConnected) return;
            const p = sp[j];
            pj.style.left = `${off.x + p.x}px`;
            pj.style.top = `${off.y + p.y}px`;
            if (j > 0) pj.classList.toggle("al-reves", p.x < sp[j - 1].x);
            if (j < sp.length - 1) ts.push(setTimeout(() => ir(j + 1), dur * 1e3 / Math.max(1, sp.length - 1)));
        };
        pj.classList.add("sin-transicion");
        ir(0);
        void pj.offsetWidth;
        pj.classList.remove("sin-transicion");
        if (!reducido() && sp.length > 1) ts.push(setTimeout(() => ir(1), 300)); else ir(sp.length - 1);
    }
    const vivoLibro = v => {
        for (const h of [ hIzq, hDer ]) h.classList.add("vivo");
        requestAnimationFrame(() => {
            if (!vivo) return;
            if (v.alMostrar) v.alMostrar(libro, timers);
            cuentas(hIzq);
            cuentas(hDer);
        });
    };
    const quietoLibro = () => {
        for (const h of [ hIzq, hDer ]) h.classList.remove("vivo");
    };
    const ponerPliego = v => {
        hIzq.innerHTML = v.izq;
        hDer.innerHTML = v.der;
        hIzq.className = `mz-hoja izq ${v.clase}`;
        hDer.className = `mz-hoja der ${v.clase}`;
    };
    const verMesa = si => {
        mesa.classList.toggle("fuera", !si);
        cine.classList.toggle("fuera", si);
    };
    function mostrarCine(v) {
        const nueva = document.createElement("div");
        nueva.className = `mz-escena ${v.clase}`;
        nueva.innerHTML = v.html;
        cine.appendChild(nueva);
        for (const vieja of [ ...cine.children ]) if (vieja !== nueva) {
            vieja.classList.remove("activa");
            setTimeout(() => vieja.remove(), 900);
        }
        verMesa(false);
        requestAnimationFrame(() => requestAnimationFrame(() => {
            if (!vivo) return;
            nueva.classList.add("activa");
            if (v.alMostrar) v.alMostrar(nueva, timers);
            cuentas(nueva);
        }));
    }
    function cerrarLibro() {
        quietoLibro();
        hIzq.innerHTML = "";
        hDer.innerHTML = "";
        tapa.classList.remove("abierta", "fuera");
        libro.classList.add("cerrado");
        $("mz-pista").classList.remove("oculta");
        const cera = $("mz-cera");
        cera.classList.remove("puesta");
        timers.push(setTimeout(() => {
            if (!vivo) return;
            cera.classList.add("puesta");
            sonar("guardado");
            vibrar(18);
        }, 700));
    }
    function abrirElLibro(v) {
        ocupado = true;
        ponerPliego(v);
        hIzq.innerHTML = "";
        dorso.innerHTML = v.izq;
        dorso.className = `mz-tapa-dorso mz-hoja izq ${v.clase}`;
        $("mz-pista").classList.add("oculta");
        libro.classList.remove("cerrado");
        tapa.classList.add("abierta");
        sonar("hoja");
        timers.push(setTimeout(() => {
            hIzq.innerHTML = v.izq;
            tapa.classList.add("fuera");
            ocupado = false;
            vivoLibro(v);
        }, reducido() ? 0 : 1250));
    }
    function voltear(v, dir) {
        ocupado = true;
        const hoja = document.createElement("div");
        hoja.className = `mz-volteo ${dir > 0 ? "adelante" : "atras"}`;
        const frente = dir > 0 ? hDer : hIzq;
        hoja.innerHTML = `<div class="mz-cara frente ${frente.className.replace("vivo", "")} quieto">${frente.innerHTML}</div><div class="mz-cara dorso mz-hoja ${dir > 0 ? "izq" : "der"} ${v.clase}">${dir > 0 ? v.izq : v.der}</div>`;
        quietoLibro();
        if (dir > 0) {
            hDer.innerHTML = v.der;
            hDer.className = `mz-hoja der ${v.clase}`;
        } else {
            hIzq.innerHTML = v.izq;
            hIzq.className = `mz-hoja izq ${v.clase}`;
        }
        libro.appendChild(hoja);
        requestAnimationFrame(() => requestAnimationFrame(() => hoja.classList.add("gira")));
        timers.push(setTimeout(() => {
            ponerPliego(v);
            hoja.remove();
            ocupado = false;
            vivoLibro(v);
        }, reducido() ? 0 : 720));
    }
    const mostrar = (dir = 0) => {
        timers.forEach(clearTimeout);
        timers = [];
        const v = vistas[i];
        const antes = anterior;
        anterior = v;
        for (const q of contenedor.querySelectorAll(".mes-puntos i")) q.classList.toggle("on", Number(q.dataset.p) === i);
        pantalla.dataset.vista = v.clase;
        if (v.tipo === "cine") {
            mostrarCine(v);
            return;
        }
        const veniaDeCine = !antes || antes.tipo === "cine";
        for (const e of cine.children) e.classList.remove("activa");
        verMesa(true);
        if (v.tipo === "tapa") {
            if (antes && antes.tipo === "libro" && !reducido()) {
                quietoLibro();
                dorso.innerHTML = hIzq.innerHTML;
                tapa.classList.remove("fuera");
                tapa.classList.add("abierta");
                hIzq.innerHTML = "";
                requestAnimationFrame(() => requestAnimationFrame(() => cerrarLibro()));
            } else cerrarLibro();
            return;
        }
        if (antes && antes.tipo === "tapa") {
            abrirElLibro(v);
            return;
        }
        if (antes && antes.tipo === "libro" && !reducido()) {
            sonar("hoja");
            voltear(v, dir);
            return;
        }
        libro.classList.remove("cerrado");
        tapa.classList.add("abierta", "fuera");
        $("mz-pista").classList.add("oculta");
        ponerPliego(v);
        if (veniaDeCine) quietoLibro();
        vivoLibro(v);
    };
    let guardando = false;
    async function guardarVista() {
        if (guardando || !guardar) return;
        guardando = true;
        const b = pantalla.querySelector("[data-mes-guardar]");
        if (b) b.classList.add("ocupado");
        try {
            const url = await dibujarTarjeta(vistas[i].tarjeta, {
                capas: capas,
                companero: companero,
                personaje: personaje,
                mes: r.mes,
                nombreMes: r.nombre
            });
            if (url) await guardar(url, `our-${r.nombre.toLowerCase()}-${i + 1}`);
        } catch (e) {
            console.warn("No se pudo guardar la pagina:", e);
        }
        guardando = false;
        if (b) b.classList.remove("ocupado");
    }
    pantalla.addEventListener("click", e => {
        if (!vivo) return;
        if (e.target.closest("[data-mes-cerrar]")) {
            vivo = false;
            timers.forEach(clearTimeout);
            sonar("tocar");
            alCerrar();
            return;
        }
        if (e.target.closest("[data-mes-guardar]")) {
            sonar("tocar");
            guardarVista();
            return;
        }
        if (ocupado) return;
        const caja = pantalla.getBoundingClientRect();
        const atras = e.clientX < caja.left + caja.width * .28 && i > 0;
        const sig = atras ? i - 1 : Math.min(vistas.length - 1, i + 1);
        if (sig === i) return;
        const dir = sig > i ? 1 : -1;
        i = sig;
        if (vistas[i].tipo === "cine" || anterior && anterior.tipo === "cine") sonar("tocar");
        vibrar(8);
        mostrar(dir);
    });
    mostrar();
    return {
        destruir() {
            vivo = false;
            timers.forEach(clearTimeout);
        },
        _pagina: () => i,
        _paginas: () => vistas.map(v => v.clase),
        _ocupado: () => ocupado,
        _guardar: () => guardarVista()
    };
}

const cargarImg = src => new Promise(res => {
    if (!src) return res(null);
    const im = new Image;
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
});

function renglones(g, texto, ancho) {
    const out = [];
    for (const parrafo of String(texto).split("\n")) {
        let linea = "";
        for (const pal of parrafo.split(" ")) {
            const prueba = linea ? `${linea} ${pal}` : pal;
            if (g.measureText(prueba).width > ancho && linea) {
                out.push(linea);
                linea = pal;
            } else linea = prueba;
        }
        out.push(linea);
    }
    return out;
}

export async function dibujarTarjeta(spec = {}, {capas: capas = () => [], companero: companero = null, personaje: personaje = "Baozi", nombreMes: nombreMes = ""} = {}) {
    const W = 1200;
    const H = 675;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    try {
        await Promise.all([ document.fonts.load('30px "Press Start 2P"'), document.fonts.load('600 30px "Pixelify Sans"') ]);
    } catch (e) {}
    const noche = !!spec.noche;
    const fondo = g.createLinearGradient(0, 0, 0, H);
    fondo.addColorStop(0, noche ? "rgb(52,48,90)" : "rgb(255,236,214)");
    fondo.addColorStop(1, noche ? "rgb(96,70,120)" : "rgb(250,214,200)");
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);
    g.fillStyle = noche ? "rgba(255,230,160,0.8)" : "rgba(255,255,255,0.9)";
    for (const [bx, by] of [ [ 90, 70 ], [ 470, 60 ], [ 540, 170 ], [ 1110, 60 ], [ 380, 120 ], [ 60, 260 ] ]) {
        g.fillRect(bx - 2, by - 8, 4, 16);
        g.fillRect(bx - 8, by - 2, 16, 4);
    }
    g.strokeStyle = "rgb(22,20,22)";
    g.lineWidth = 8;
    g.strokeRect(22, 22, W - 44, H - 44);
    const cara = spec.cara || "feliz";
    if (companero) {
        const comp = (await Promise.all(capas(cara, companero).map(cargarImg))).filter(Boolean);
        for (const im of comp) g.drawImage(im, 150, H - 470, 470, 470);
    }
    const yo = (await Promise.all(capas(cara).map(cargarImg))).filter(Boolean);
    for (const im of yo) g.drawImage(im, -40, H - 560, 580, 580);
    const X = 600;
    const ancho = W - X - 60;
    let y = 96;
    g.textBaseline = "top";
    g.fillStyle = noche ? "rgb(255,200,220)" : "rgb(200,70,100)";
    g.font = '30px "Press Start 2P"';
    for (const l of renglones(g, spec.titulo || "", ancho)) {
        g.fillText(l, X, y);
        y += 44;
    }
    y += 14;
    if (spec.grande) {
        g.fillStyle = noche ? "rgb(250,244,236)" : "rgb(22,20,22)";
        g.font = '44px "Press Start 2P"';
        for (const l of renglones(g, spec.grande, ancho)) {
            g.fillText(l, X, y);
            y += 60;
        }
        y += 6;
    }
    g.fillStyle = noche ? "rgb(250,244,236)" : "rgb(22,20,22)";
    g.font = '600 30px "Pixelify Sans"';
    const tope = spec.barras || spec.animos || spec.fotos && spec.fotos.length ? H - 250 : H - 90;
    for (const linea of spec.lineas || []) {
        for (const l of renglones(g, linea, ancho)) {
            if (y > tope - 36) break;
            g.fillText(l, X, y);
            y += 38;
        }
        y += 6;
    }
    if (spec.barras && spec.barras.length) {
        const max = Math.max(...spec.barras, 1);
        const bx = X;
        const bw = ancho;
        const paso = bw / spec.barras.length;
        const base = H - 80;
        spec.barras.forEach((v, k) => {
            const h = v ? Math.max(6, v / max * 150) : 3;
            g.fillStyle = k + 1 === spec.mejor ? "rgb(232,168,30)" : "rgb(200,70,100)";
            g.fillRect(Math.round(bx + k * paso + 2), base - h, Math.max(3, Math.floor(paso - 4)), h);
        });
    }
    if (spec.animos && spec.animos.length) {
        const tot = spec.animos.reduce((s, a) => s + a[0], 0) || 1;
        let bx = X;
        for (const [n, col] of spec.animos) {
            const w = n / tot * ancho;
            g.fillStyle = col;
            g.fillRect(bx, H - 140, w, 36);
            bx += w;
        }
        g.strokeStyle = "rgb(22,20,22)";
        g.lineWidth = 4;
        g.strokeRect(X, H - 140, ancho, 36);
    }
    if (!spec.barras && !spec.animos && spec.fotos && spec.fotos.length) {
        const fotos = (await Promise.all(spec.fotos.slice(0, 3).map(f => cargarImg(f.foto)))).filter(Boolean);
        fotos.forEach((im, k) => {
            g.save();
            g.translate(X + 20 + k * 175, H - 220);
            g.rotate([ -.06, .05, -.03 ][k]);
            g.fillStyle = "rgb(252,248,236)";
            g.fillRect(-8, -8, 176, 150);
            const s = Math.max(160 / im.width, 120 / im.height);
            const sw = 160 / s;
            const sh = 120 / s;
            g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 0, 0, 160, 120);
            g.restore();
        });
    }
    g.fillStyle = noche ? "rgba(255,240,230,0.7)" : "rgba(22,20,22,0.55)";
    g.font = '14px "Press Start 2P"';
    g.textAlign = "right";
    g.fillText(`OUR ${String(nombreMes).toUpperCase()} · ${String(personaje).toUpperCase()}`, W - 44, H - 50);
    g.textAlign = "left";
    return c.toDataURL("image/png");
}