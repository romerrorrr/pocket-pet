import { crearPieza, ponerCuarto } from "./pieza.js";
import { sustituirEnPrevia } from "./decoEspacios.js";

import { abrirNuestroCuarto } from "./nuestroCuarto.js";

import * as Personaje from "./personaje.js";

import { PLANTAS } from "./jardin.js";

import { CANAS } from "./pesca.js";

import { MASCOTAS, vistaMascota, PRECIO_PIEL } from "./mascotas.js";

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const NOMBRE_STAT = {
    hambre: "Food",
    sed: "Water",
    energia: "Energy",
    higiene: "Hygiene",
    felicidad: "Happiness"
};

const MUESTRA = [ [ "m:nc_ventana_lago", 134, 12 ], [ "m:nc_cozy_luces_fotos", 34, 20 ], [ "m:nc_china_farol_seda", 252, 0 ], [ "m:nc_cozy_alfombra_peluda", 138, 134 ], [ "m:mueble_librero", 6, 54 ], [ "m:nc_cozy_ficus", 58, 64 ], [ "m:nc_cozy_sofa", 138, 84 ], [ "m:nc_cozy_lampara_arco", 228, 52 ], [ "depto:tele", 280, 78 ] ];

export function abrirPrevia(o) {
    const {c: c, tienda: tienda, arte: arte} = o;
    const T = c.tipo;
    const enPieza = T === "decoracion" || T === "cuarto" || T === "mascota";
    const enNuestro = T === "mueble" || T === "estilo" || T === "estudio";
    const st = {
        noche: (() => {
            const h = (new Date).getHours();
            return h >= 19 || h < 6;
        })(),
        con: false,
        quien: Personaje.actual(),
        vivo: true
    };
    let vista = null, relojes = [];
    let piel = T === "mascota" ? tienda.mascotitas.piel(c.id) : null;
    const luego = (fn, ms) => relojes.push(setTimeout(() => st.vivo && fn(), ms));
    const raiz = document.createElement("div");
    raiz.className = `previa previa-${T}`;
    raiz.setAttribute("role", "dialog");
    raiz.setAttribute("aria-label", `Preview: ${c.nombre}`);
    document.body.appendChild(raiz);
    const tiene = T !== "comida" && T !== "semilla" && tienda.tiene(c.id);
    function donde() {
        return {
            accesorio: {
                cabeza: "For the head",
                cara: "For the face",
                cuello: "For the neck",
                cuerpo: "Clothes"
            }[Personaje.zonaDe(c.acc || c.id)],
            decoracion: "For your room",
            cuarto: "A whole new room",
            mascota: "A pet for your room",
            mueble: "For Our Room",
            estilo: "For Our Room",
            estudio: "A new place",
            comida: "For the fridge",
            sticker: "For your photos",
            semilla: "For the balcony",
            cana: "For fishing"
        }[T] || "";
    }
    function datos() {
        const L = [];
        if (T === "decoracion") {
            const decos = o.decos || [];
            const reemplaza = tienda.reemplazaDeco(c.id,decos.map(d=>d.id)).map(id=>decos.find(d=>d.id===id)?.nombre || id);
            if (reemplaza.length) L.push(`<div class="pv-dato pv-ojo">${esc("Shares a spot with "+reemplaza.join(", ")+". "+(tiene?"Placing it stores the other item.":"Buying it keeps your current decoration in place."))}</div>`);
        }
        if (T === "comida") {
            const ahora = o.stats();
            for (const [k, n] of Object.entries(c.efecto || {})) {
                const a = Math.round(ahora[k] ?? 0), b = Math.min(100, a + n);
                L.push(`<div class="pv-barra"><span>${NOMBRE_STAT[k] || k}</span><i><em style="width:${b}%"></em><b style="width:${a}%"></b></i><strong>+${n}</strong></div>`);
            }
            if (tienda.cantidadComida(c.id)) L.push(`<div class="pv-dato">You have ×${tienda.cantidadComida(c.id)} in the fridge</div>`);
        } else if (T === "semilla") {
            const p = PLANTAS[c.planta];
            const g = p && p.cosecha || {};
            L.push(`<div class="pv-dato">Grows in <b>${p.dias} days</b></div>`);
            if (g.monedas) L.push(`<div class="pv-dato">Sells for <b>${g.monedas}</b> · you win <b>${g.monedas - c.precio}</b> coins</div>`);
            if (g.comida) L.push(`<div class="pv-dato">Gives <b>${g.n}</b> for the fridge</div>`);
        } else if (T === "cana") {
            const suya = CANAS[o.canaActual()] || CANAS.bambu, n = CANAS[c.id];
            for (const [k, t] of [ [ "linea", "Line" ], [ "carrete", "Reel" ], [ "suerte", "Luck" ] ]) L.push(`<div class="pv-barra"><span>${t}</span><i><em style="width:${n[k] / 1.8 * 100}%"></em><b style="width:${Math.min(n[k], suya[k]) / 1.8 * 100}%"></b></i><strong>×${n[k]}</strong></div>`);
            L.push(`<div class="pv-dato">Yours now: ${esc(suya.nombre)}</div>`);
        } else if (enNuestro && T !== "estudio" && !tienda.tiene("nuestro_cuarto")) L.push(`<div class="pv-dato pv-ojo">You need <b>Our Room</b> first</div>`); else if (T === "estudio") L.push(`<div class="pv-dato">It starts empty. This one is just an example ♥</div>`); else if (T === "mascota") {
            L.push(`<div class="pv-pieles">${MASCOTAS[c.id].pieles.map(p => `<button type="button" class="${p.id === piel ? "puesta" : ""}" data-pv="piel" data-piel="${p.id}" aria-label="${esc(p.nombre)}">${vistaMascota(c.id, p.id, 1)}</button>`).join("")}</div>`);
            L.push(`<div class="pv-dato">Feed, bathe and play together ♥ <b>6 looks</b>: more for ${PRECIO_PIEL} coins each</div>`);
        } else if (T === "sticker") L.push(`<div class="pv-dato"><b>${(c.stickers || []).length}</b> stickers for the camera and the diary</div>`);
        return L.join("");
    }
    const botones = () => {
        const b = [];
        if (enPieza || enNuestro) b.push(`<button class="pv-chip" data-pv="luz">${st.noche ? "☾ Night" : "☀ Day"}</button>`);
        if (T === "decoracion" || T === "mascota" || T === "estilo" || T === "cuarto") b.push(`<button class="pv-chip" data-pv="antes">${st.con ? "See without" : "See with"}</button>`);
        if (T === "accesorio") for (const q of Personaje.IDS) b.push(`<button class="pv-chip ${q === st.quien ? "puesto" : ""}" data-quien="${q}">${Personaje.nombre(q)}</button>`);
        return b.join("");
    };
    const moneda = `<img class="moneda-mini" src="${arte("tienda/moneda.png")}" alt="coins" draggable="false" />`;
    const precio = tienda.precioDe(c), falta = precio - tienda.monedas;
    raiz.innerHTML = `\n      <div class="pv-escena"><div class="pv-lienzo" id="pv-lienzo"></div><div class="pv-botones"></div></div>\n      <div class="pv-ficha papel">\n        <button class="boton-icono pv-cerrar" data-pv="cerrar" aria-label="Close">✕</button>\n        <small class="pv-donde">${donde()}</small>\n        <div class="pv-nombre">${esc(c.nombre)}</div>\n        <div class="pv-texto">${esc(c.texto)}</div>\n        <div class="pv-datos">${datos()}</div>\n        <div class="pv-pie">\n          ${tiene ? `<div class="pv-tuyo">Yours ✓</div>` : `\n          <div class="pv-cuenta">${moneda}${precio < c.precio ? `<s>${c.precio}</s>` : ""}<b>${precio}</b><span>${falta > 0 ? `you need ${falta} more` : `you keep ${tienda.monedas - precio}`}</span></div>\n          <button class="boton pv-comprar" data-pv="comprar" ${falta > 0 ? "disabled" : ""}>${falta > 0 ? "Not enough coins yet" : `Buy for ${precio}`}</button>\n          ${T === "comida" || T === "semilla" ? "" : `<button class="pv-meta ${tienda.meta === c.id ? "puesta" : ""}" data-pv="meta">${tienda.meta === c.id ? "♥ Saving for this" : "♡ Save up for this"}</button>`}`}\n          ${o.regalar ? `<div class="pv-juntos"><button class="pv-regalo" data-pv="regalo"><img src="${arte("ui/together/pestana.png")}" alt="" draggable="false" />Buy as gift</button><button class="pv-deseo" data-pv="deseo" aria-pressed="${o.deseado()}">${o.deseado() ? "♥ On my wishlist" : "♡ Add to wishlist"}</button></div>` : ""}\n        </div>\n      </div>`;
    const lienzo = raiz.querySelector("#pv-lienzo");
    const chips = raiz.querySelector(".pv-botones");
    const pintarChips = () => {
        chips.innerHTML = botones();
    };
    function quitarVista() {
        if (vista && vista.destruir) vista.destruir();
        vista = null;
        lienzo.innerHTML = "";
    }
    function montarPieza() {
        quitarVista();
        if (T === "cuarto") ponerCuarto(st.con ? c.id : tienda.cuarto);
        vista = crearPieza(lienzo, {
            estado: () => {
                const e = o.estadoPieza();
                return {
                    ...e,
                    momento: st.noche ? "noche" : "dia",
                    dormido: false,
                    farol: true,
                    ojos: "ojo_base_energia_alta.png",
                    boca: "boca_base_feliz.png",
                    parpadea: true,
                    avisos: [],
                    npc: null,
                    deseo: null,
                    globo: "",
                    globoCompanero: "",
                    cuarto: T === "cuarto" && st.con ? c.id : e.cuarto,
                    mascota: T === "mascota" ? st.con ? c.id : null : e.mascota,
                    mascotaPiel: T === "mascota" ? piel : e.mascotaPiel,
                    mascotaCuidar: false,
                    decoraciones: T === "decoracion" ? sustituirEnPrevia(e.cuarto,e.decoraciones,c.id,st.con) : T === "cuarto" && st.con ? (o.decos || []).map(d=>d.id).filter(id=>tienda.estaPuesta(id,c.id)) : e.decoraciones
                };
            },
            alTocar: () => {},
            alRayo: () => {}
        });
    }
    function montarNuestro() {
        quitarVista();
        vista = abrirNuestroCuarto({
            ...o.nuestro({
                con: st.con,
                c: c,
                muestra: T === "estudio" ? MUESTRA : null
            }),
            en: lienzo,
            noche: () => st.noche ? 1 : 0,
            mostrar: T === "mueble" && st.con ? `m:${c.id}` : null
        });
    }
    function brillar() {
        const b = document.createElement("div");
        b.className = "pv-destellos";
        b.innerHTML = Array.from({
            length: 9
        }, (_, i) => `<i style="left:${12 + i * 37 % 78}%;top:${14 + i * 53 % 62}%;animation-delay:${i % 5 * 70}ms"></i>`).join("");
        lienzo.appendChild(b);
        luego(() => b.remove(), 1100);
    }
    function montar() {
        if (enPieza) montarPieza(); else if (enNuestro) montarNuestro(); else if (T === "accesorio") {
            const pinta = (pose, ojo, boca, cls) => o.sprite(ojo, boca, cls, {
                quien: st.quien,
                pose: pose
            });
            const a = c.acc || c.id;
            const html = Personaje.conAccesorio(a, () => pinta("parado", "ojo_base_energia_alta.png", "boca_base_feliz.png", "pv-grande") + pinta("sentado", "ojo_especial_enamorado.png", "boca_especial_enamorado.png", "pv-chico"));
            lienzo.innerHTML = `<div class="pv-probador">${html}</div>`;
        } else if (T === "comida") {
            lienzo.innerHTML = `<div class="pv-mesa"><div class="pv-come">${o.sprite("ojo_base_energia_alta.png", "boca_base_feliz.png", "pv-grande")}</div><img class="pv-plato" src="${arte(c.arte)}" alt="" draggable="false" /></div>`;
            const come = lienzo.querySelector(".pv-come"), plato = lienzo.querySelector(".pv-plato");
            const ciclo = () => {
                plato.classList.remove("va");
                void plato.offsetWidth;
                plato.classList.add("va");
                luego(() => {
                    come.innerHTML = o.sprite("ojo_base_energia_alta.png", "boca_especial_sorprendido.png", "pv-grande");
                }, 1100);
                luego(() => {
                    come.innerHTML = o.sprite("ojo_especial_enamorado.png", "boca_especial_enamorado.png", "pv-grande");
                }, 1900);
                luego(() => {
                    come.innerHTML = o.sprite("ojo_base_energia_alta.png", "boca_base_feliz.png", "pv-grande");
                    ciclo();
                }, 4200);
            };
            ciclo();
        } else if (T === "sticker") {
            const f = o.foto();
            const S = c.stickers || [];
            lienzo.innerHTML = `<div class="pv-foto"><div class="pv-foto-img">${f ? `<img src="${f}" alt="" />` : `<span class="pv-foto-falsa">${o.sprite("ojo_especial_enamorado.png", "boca_especial_enamorado.png", "pv-grande")}</span>`}${[ [ 0, 6, 8, -10 ], [ 1, 76, 12, 9 ], [ 1, 10, 62, 6 ], [ 0, 74, 60, -6 ] ].map(([k, x, y, g], i) => `<img class="pv-st" src="${arte(`tienda/sticker_${S[k % S.length]}.png`)}" alt="" style="left:${x}%;top:${y}%;--g:${g}deg;animation-delay:${300 + i * 260}ms" />`).join("")}</div></div>`;
        } else if (T === "semilla") {
            const m = `<img class="pv-maceta" src="${arte("jardin/maceta.png")}" alt="" />`;
            lienzo.innerHTML = `<div class="pv-jardin" style="background-image:url('${arte("jardin/balcon_dia.png")}')">${[ 0, 1, 2, 3 ].map(k => `<div class="pv-planta" style="animation-delay:${k * 380}ms"><span><img src="${arte(`jardin/${c.planta}_${k}.png`)}" alt="" /></span><small>${k === 0 ? "Today" : k === 3 ? `Day ${PLANTAS[c.planta].dias}` : "…"}</small></div>`).join("")}</div>`;
        } else if (T === "cana") {
            lienzo.innerHTML = `<div class="pv-lago" style="background-image:url('${arte("pesca/fondo_atardecer.png")}'),url('${arte("pesca/fondo_dia.png")}')"><img class="pv-cana" src="${arte(c.arte)}" alt="" /></div>`;
        }
        pintarChips();
    }
    function cerrar(comprado = false) {
        if (!st.vivo) return;
        st.vivo = false;
        relojes.forEach(clearTimeout);
        quitarVista();
        raiz.remove();
        o.alCerrar(comprado);
    }
    raiz.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (e.target === raiz) return cerrar();
        if (!b) return;
        if (b.dataset.quien) {
            st.quien = b.dataset.quien;
            o.sonar("tecla");
            return montar();
        }
        switch (b.dataset.pv) {
          case "cerrar":
            o.sonar("tocar");
            return cerrar();

          case "comprar":
            b.disabled = true;
            if (o.comprar(c)) return cerrar(true);
            o.sonar("no");
            return;

          case "meta":
            o.meta(c.id);
            o.sonar("mimo");
            b.classList.toggle("puesta", tienda.meta === c.id);
            b.textContent = tienda.meta === c.id ? "♥ Saving for this" : "♡ Save up for this";
            return;

          case "regalo":
            o.sonar("hoja");
            return o.regalar(piel);

          case "deseo":
            b.disabled = true;
            return Promise.resolve(o.desear()).then(si => {
                if (si === null) return;
                o.sonar(si ? "mimo" : "tocar");
                b.setAttribute("aria-pressed", si);
                b.textContent = si ? "♥ On my wishlist" : "♡ Add to wishlist";
            }).catch(() => o.sonar("no")).finally(() => b.disabled = false);

          case "piel":
            piel = b.dataset.piel;
            o.sonar("ropa");
            for (const x of raiz.querySelectorAll("[data-piel]")) x.classList.toggle("puesta", x === b);
            if (!st.con) st.con = true, pintarChips();
            vista.refrescar();
            return brillar();

          case "luz":
            st.noche = !st.noche;
            o.sonar("tecla");
            if (enPieza) montarPieza();
            return pintarChips();

          case "antes":
            st.con = !st.con;
            o.sonar("tecla");
            if (T === "decoracion" || T === "mascota") vista.refrescar(); else montar();
            if (st.con) brillar();
            return pintarChips();
        }
    });
    if (T === "decoracion" || T === "mascota") {
        montar();
        luego(() => {
            st.con = true;
            vista.refrescar();
            pintarChips();
            brillar();
            o.sonar("guardado");
        }, 750);
    } else {
        st.con = true;
        montar();
        luego(brillar, 250);
    }
    return {
        raiz: raiz,
        cerrar: cerrar,
        st: st
    };
}