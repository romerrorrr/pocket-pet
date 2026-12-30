import { COCTELES, UNIDADES, ING, VASOS, ADORNOS, METODOS, cuanto, todoDe, baseDe, pasosEscritos, porId } from "./cocteles.js";

import { dibujarVaso, estadoFinal, fotoCoctel, fotoVaso, fotoAdorno, fotoEnvase, fotoHerramienta, palo, envase, altoVaso, TOPE, CX, SUELO } from "./barArte.js";

import { HTML_VOLVER, cablearVolver, blindarToques, lienzoPixel, imagen, lista, crearPausa } from "./juegoComun.js";

const DIA = 864e5;

const ESPERA = [ 0, 1, 3, 7, 16 ];

export const NIVEL_MAX = 4;

const barajar = l => {
    const a = l.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [ a[j], a[i] ];
    }
    return a;
};

const corto = x => cuanto(x).replace(/teaspoons?/, "tsp");

const uno = l => l[Math.floor(Math.random() * l.length)];

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
}[c]));

const min = t => /^(Campari|Aperol|Angostura|Martinique|Colombiana)/.test(t) ? t : t[0].toLowerCase() + t.slice(1).replace("longjing", "Longjing");

export class Escuela {
    constructor() {
        this.d = {};
        this.noches = {};
    }
    aObjeto() {
        return {
            d: JSON.parse(JSON.stringify(this.d)),
            noches: {
                ...this.noches
            }
        };
    }
    static desdeObjeto(o) {
        const e = new Escuela;
        if (!o || typeof o !== "object") return e;
        for (const [id, x] of Object.entries(o.d || {})) if (porId(id) && x && Number.isFinite(x.n)) e.d[id] = {
            n: Math.max(0, Math.min(NIVEL_MAX, Math.round(x.n))),
            v: Math.max(0, Number(x.v) || 0),
            p: Number(x.p) || 0,
            m: Math.max(0, Math.min(3, Number(x.m) || 0))
        };
        for (const [k, t] of Object.entries(o.noches || {})) if (UNIDADES[k]) e.noches[k] = Number(t) || 1;
        return e;
    }
    nivel(id) {
        return this.d[id] ? this.d[id].n : 0;
    }
    sabe(id) {
        return this.nivel(id) > 0;
    }
    sabidos() {
        return COCTELES.filter(c => this.sabe(c.id));
    }
    porRepasar(ahora = Date.now()) {
        return this.sabidos().filter(c => this.d[c.id].p <= ahora).sort((a, b) => this.d[a.id].p - this.d[b.id].p);
    }
    unidadAbierta(u) {
        return u === 0 || !!this.noches[u - 1];
    }
    abierto(c) {
        if (this.sabe(c.id)) return true;
        if (!this.unidadAbierta(c.u)) return false;
        const l = COCTELES.filter(x => x.u === c.u);
        return l.slice(0, l.indexOf(c)).every(x => this.sabe(x.id));
    }
    nocheAbierta(u) {
        return COCTELES.filter(c => c.u === u).every(c => this.sabe(c.id));
    }
    siguiente() {
        for (let u = 0; u < UNIDADES.length; u++) {
            const c = COCTELES.find(x => x.u === u && !this.sabe(x.id));
            if (c) return {
                c: c
            };
            if (!this.noches[u]) return {
                noche: u
            };
        }
        return null;
    }
    anotar(id, estrellas, ahora = Date.now()) {
        const x = this.d[id] || (this.d[id] = {
            n: 0,
            v: 0,
            p: 0,
            m: 0
        });
        const tocaba = x.p <= ahora;
        x.v += 1;
        x.m = Math.max(x.m, estrellas);
        if (!x.n) x.n = 1; else if (estrellas >= 2) x.n = tocaba ? Math.min(NIVEL_MAX, x.n + 1) : x.n; else x.n = Math.max(1, x.n - 1);
        const dias = estrellas >= 2 ? ESPERA[x.n] : 1;
        if (tocaba || estrellas < 2) x.p = new Date(ahora + dias * DIA).setHours(4, 0, 0, 0);
        return Math.max(1, Math.round((x.p - new Date(ahora).setHours(4, 0, 0, 0)) / DIA));
    }
}

export function resumenBar(e) {
    if (!e || !e.sabidos().length) return "Learn!";
    const n = e.porRepasar().length;
    return n ? "Review time" : "Best " + e.sabidos().length;
}

export function pasosDe(c) {
    const P = [ {
        t: "vaso"
    }, {
        t: "metodo"
    } ];
    const ml = c.i.filter(x => !x[2]), un = c.i.filter(x => x[2]);
    if (c.m === "muddle") {
        P.push({
            t: "echar",
            l: un
        }, {
            t: "majar"
        }, {
            t: "hielo",
            h: c.h
        }, {
            t: "echar",
            l: ml
        }, {
            t: "revolver",
            poco: 1
        });
    } else if (c.m === "build") {
        if (c.h) P.push({
            t: "hielo",
            h: c.h
        });
        P.push({
            t: "echar",
            l: c.i
        }, {
            t: "revolver",
            poco: 1
        });
    } else P.push({
        t: "echar",
        l: c.i
    }, {
        t: "hielo",
        h: "cubos"
    }, {
        t: {
            shake: "agitar",
            stir: "revolver",
            blend: "licuar"
        }[c.m]
    }, {
        t: "colar"
    });
    if (c.a) P.push({
        t: "echar",
        l: c.a,
        encima: 1
    });
    if (c.g) P.push({
        t: "adorno"
    });
    return P;
}

const GEMELOS = [ [ "azucar", "almibar", "miel" ], [ "ronblanco", "ronambar", "ronagri" ], [ "prosecco", "champan" ], [ "gajos", "lima", "limon" ], [ "bourbon", "centeno" ], [ "vodka", "vodkalimon" ], [ "gingerbeer", "gingerale" ], [ "cachaca", "ronblanco" ] ];

const gemelo = (k, ids) => GEMELOS.some(g => g.includes(k) && ids.some(q => q !== k && g.includes(q)));

const otros = (l, no, n) => barajar(l.filter(x => !no.includes(x))).slice(0, n);

export function preguntasDe(c, sabidos = []) {
    const L = [], todos = todoDe(c), ids = todos.map(x => x[0]);
    const foto = fotoCoctel(c);
    const falta = uno(ids.length > 1 ? ids : [ baseDe(c) ]);
    const g = ING[falta].g, resto = ids.filter(k => k !== falta);
    const mismas = Object.keys(ING).filter(k => ING[k].g === g && !ids.includes(k) && !gemelo(k, ids));
    const mal = [ ...otros(mismas, [], 3), ...otros(Object.keys(ING).filter(k => !gemelo(k, ids)), [ ...ids, ...mismas ], 3) ].slice(0, 3);
    L.push({
        id: c.id,
        k: "falta",
        foto: foto,
        q: `What is missing in this ${c.n}?`,
        pista: `${resto.map(k => ING[k].n).join(" + ")} + <u>&nbsp;?&nbsp;</u>`,
        r: falta,
        o: barajar([ falta, ...mal ]).map(k => ({
            k: k,
            t: ING[k].n,
            img: fotoEnvase(k)
        })),
        si: `${c.n}: ${ids.map(k => min(ING[k].n)).join(", ")}.`
    });
    const parecidos = {
        coupe: [ "martini" ],
        martini: [ "coupe" ],
        cobre: [ "highball" ],
        julep: [ "highball", "rocks" ],
        rocks: [],
        highball: []
    }[c.v] || [];
    L.push({
        id: c.id,
        k: "vaso",
        foto: null,
        q: `Where do we serve a ${c.n}?`,
        r: c.v,
        o: barajar([ c.v, ...otros(Object.keys(VASOS), [ c.v, ...parecidos ], 3) ]).map(k => ({
            k: k,
            t: VASOS[k].n,
            img: fotoVaso(k),
            alto: 1
        })),
        si: `${VASOS[c.v].n}: ${VASOS[c.v].t}.`
    });
    if (c.m !== "build" || c.a || c.gas) L.push({
        id: c.id,
        k: "metodo",
        foto: foto,
        q: `How do we make a ${c.n}?`,
        r: c.m,
        o: [ "build", "shake", "stir", "muddle", "blend" ].filter(k => k === c.m || k !== (c.m === "blend" ? "muddle" : "blend")).map(k => ({
            k: k,
            t: METODOS[k].n,
            img: fotoHerramienta(k, c.v),
            alto: 1
        })),
        si: METODOS[c.m].t
    });
    const med = todos.filter(x => !x[2] && x[1] >= 10);
    if (med.length) {
        const [k, q] = uno(med), pos = [ 10, 15, 20, 30, 45, 50, 60, 75, 90, 100, 120, 150 ].filter(x => x !== q).sort((a, b) => Math.abs(a - q) - Math.abs(b - q)).filter(x => Math.abs(x - q) >= Math.max(10, q * .25));
        L.push({
            id: c.id,
            k: "medida",
            foto: fotoEnvase(k),
            chica: 1,
            q: `How much ${min(ING[k].n)} goes in a ${c.n}?`,
            r: String(q),
            o: [ q, pos[0], pos[1] ].sort((a, b) => a - b).map(x => ({
                k: String(x),
                t: `${x} ml`
            })),
            si: `${q} ml of ${min(ING[k].n)}.`
        });
    }
    const rivales = barajar([ ...sabidos.filter(x => x.id !== c.id), ...COCTELES.filter(x => x.u === c.u && x.id !== c.id && !sabidos.includes(x)) ]).slice(0, 3);
    L.push({
        id: c.id,
        k: "cual",
        q: "Which cocktail is this?",
        pista: todos.map(x => `${x[2] ? "" : x[1] + " ml "}${min(ING[x[0]].n)}`).join(" · "),
        r: c.id,
        o: barajar([ c, ...rivales ]).map(x => ({
            k: x.id,
            t: x.n,
            img: fotoCoctel(x),
            alto: 1
        })),
        si: `${c.n}. ${c.t}`
    });
    const intruso = uno(Object.keys(ING).filter(k => !ids.includes(k) && !gemelo(k, ids) && ids.some(j => ING[j].g === ING[k].g)));
    if (ids.length >= 3) L.push({
        id: c.id,
        k: "intruso",
        foto: foto,
        q: `Which one does NOT go in a ${c.n}?`,
        r: intruso,
        o: barajar([ intruso, ...barajar(ids).slice(0, 3) ]).map(k => ({
            k: k,
            t: ING[k].n,
            img: fotoEnvase(k)
        })),
        si: `A ${c.n} has no ${min(ING[intruso].n)}.`
    });
    return L;
}

function preguntaUnidad(u) {
    const [q, o] = UNIDADES[u].p;
    return {
        id: "u" + u,
        k: "idea",
        q: q,
        r: "0",
        o: barajar(o.map((t, k) => ({
            k: String(k),
            t: t
        }))),
        si: METODOS[UNIDADES[u].m].t,
        ancho: 1
    };
}

function parejas(l) {
    const usados = new Set, L = [];
    for (const c of barajar(l)) {
        const b = baseDe(c);
        if (usados.has(b)) continue;
        usados.add(b);
        L.push(c);
        if (L.length === 4) break;
    }
    return L.length >= 3 ? {
        t: "parejas",
        l: L
    } : null;
}

export function leccionNueva(c, e) {
    const viejos = e.sabidos(), q = barajar(preguntasDe(c, viejos).filter(x => x.k !== "cual")), L = [];
    if (COCTELES.find(x => x.u === c.u) === c) L.push({
        t: "tecnica",
        u: c.u
    });
    L.push({
        t: "intro",
        c: c
    }, {
        t: "mezcla",
        c: c,
        guia: true
    }, {
        t: "pregunta",
        p: q[0]
    }, {
        t: "pregunta",
        p: q[1]
    });
    if (viejos.length) L.push({
        t: "pregunta",
        p: uno(preguntasDe(uno(viejos), viejos))
    });
    L.push({
        t: "mezcla",
        c: c,
        guia: false
    });
    return L;
}

export function leccionRepaso(l, e) {
    const L = [];
    for (const c of l) {
        const q = barajar(preguntasDe(c, e.sabidos()));
        L.push({
            t: "pregunta",
            p: q[0]
        });
        if (l.length < 3) L.push({
            t: "pregunta",
            p: q[1]
        });
        L.push({
            t: "mezcla",
            c: c,
            guia: false
        });
    }
    return L;
}

export function leccionNoche(u, e) {
    const l = COCTELES.filter(c => c.u === u), L = [ {
        t: "noche",
        u: u
    } ], b = barajar(l);
    L.push({
        t: "pregunta",
        p: preguntaUnidad(u)
    });
    for (const c of b.slice(0, 2)) L.push({
        t: "pregunta",
        p: uno(preguntasDe(c, l))
    });
    const p = parejas([ ...l, ...e.sabidos().filter(c => c.u !== u) ]);
    if (p) L.push(p);
    const clientes = barajar([ "chagee", "mimi", "ruchong", "usagi" ]);
    L.push({
        t: "mezcla",
        c: b[2],
        guia: false,
        cliente: clientes[0]
    });
    if (b[3]) L.push({
        t: "pregunta",
        p: uno(preguntasDe(b[3], l))
    });
    L.push({
        t: "mezcla",
        c: b[0],
        guia: false,
        cliente: clientes[1]
    });
    return L;
}

const NOMBRE_CLIENTE = {
    chagee: "Chagee",
    mimi: "Mimi",
    ruchong: "Ruchong",
    usagi: "Usagi"
};

const FELIZ = [ "ojo_base_energia_alta.png", "boca_base_feliz.png" ];

const AMOR = [ "ojo_especial_enamorado.png", "boca_especial_enamorado.png" ];

const UY = [ "ojo_base_energia_alta.png", "boca_especial_sorprendido.png" ];

const SERIO = [ "ojo_base_energia_alta.png", "boca_base_neutral.png" ];

export function iniciarBar(contenedor, opts) {
    const {arte: arte, escuela: escuela, sprite: sprite, cambiarCara: cambiarCara, sonar: sonar = () => {}, vibrar: vibrar = () => {}, alSalir: alSalir = () => {}, alGuardar: alGuardar = () => {}, alLeccion: alLeccion = () => 0} = opts;
    contenedor.innerHTML = `\n    <div class="pantalla-juego pantalla-bar" id="area-bar">\n      <div class="bar-escena"></div>\n      <div class="bar-capa"></div>\n    </div>`;
    const area = contenedor.querySelector("#area-bar"), escena = area.querySelector(".bar-escena"), capa = area.querySelector(".bar-capa");
    blindarToques(area);
    const L = lienzoPixel(escena, 195, "juego-lienzo bar-lienzo"), ctx = L.ctx;
    const fondo = imagen(arte("juegos/bar_fondo.png"));
    let vivo = true, mix = null, lec = null, relojes = new Set, enCamino = null;
    const luego = (fn, ms) => {
        const r = setTimeout(() => {
            relojes.delete(r);
            if (vivo) fn();
        }, ms);
        relojes.add(r);
        return r;
    };
    const olvidar = () => {
        area.classList.remove("servido");
        relojes.forEach(clearTimeout);
        relojes.clear();
    };
    const pausa = crearPausa(area, {
        activa: () => !!mix && !!mix.sosten,
        alPausar: () => {
            if (mix) mix.sosten = false;
        }
    });
    const pant = html => {
        capa.innerHTML = html;
    };
    const $ = s => capa.querySelector(s);
    function camino(ir = null) {
        olvidar();
        mix = lec = null;
        enCamino = true;
        area.dataset.modo = "camino";
        const rep = escuela.porRepasar(), sig = escuela.siguiente();
        const nodos = [];
        let n = 0;
        UNIDADES.forEach((u, k) => {
            const l = COCTELES.filter(c => c.u === k), ab = escuela.unidadAbierta(k);
            const O = [ 0, 1, 2, 1 ], onda = () => `--o:${O[n++ % 4]};--d:${O[n % 4] - O[(n - 1) % 4]}`;
            nodos.push(`<section class="bar-unidad ${ab ? "" : "cerrada"}" style="--u:${u.c.join(",")}">\n              <header><small>UNIT ${k + 1}</small><b>${u.n}</b><span>${u.zh} · ${u.s}</span></header>\n              <div class="bar-nodos">${l.map(c => {
                const a = escuela.abierto(c), nv = escuela.nivel(c.id), toca = nv && rep.includes(c), es = sig && sig.c === c;
                return `<button class="bar-nodo ${a ? "" : "cerrado"} ${es ? "sigue" : ""} ${toca ? "toca" : ""} ${nv === NIVEL_MAX ? "maestro" : ""}" data-coctel="${c.id}" style="${onda()}" aria-label="${esc(a ? c.n : "Locked")}">\n                  ${es ? `<em>${nv ? "" : "START"}</em>` : toca ? `<em class="rep">REVIEW</em>` : ""}\n                  <span class="bar-disco"><img src="${fotoCoctel(c, nv ? "" : a ? "" : "sombra")}" alt="" draggable="false" /></span>\n                  <i class="bar-nivel">${[ 1, 2, 3, 4 ].map(q => `<s class="${q <= nv ? "on" : ""}"></s>`).join("")}</i>\n                  <strong>${a ? esc(c.n) : "???"}</strong></button>`;
            }).join("")}<button class="bar-nodo noche ${escuela.nocheAbierta(k) ? "" : "cerrado"} ${sig && sig.noche === k ? "sigue" : ""} ${escuela.noches[k] ? "hecha" : ""}" data-noche="${k}" style="${onda()}">${sig && sig.noche === k ? "<em>START</em>" : ""}<span class="bar-disco"><img src="${arte("juegos/icono_bar.png")}" alt="" draggable="false" /></span><strong>Opening night${escuela.noches[k] ? " ♥" : ""}</strong></button></div></section>`);
        });
        pant(`${HTML_VOLVER}\n          <div class="bar-cima"><b>COCKTAIL BAR</b>\n            ${rep.length ? `<button class="boton bar-rep" data-b="repasar">Review ${rep.length}</button>` : ""}\n            ${escuela.sabidos().length>=3?'<button class="boton bar-rep" data-b="late">After Hours</button>':""}<button class="boton bar-lib" data-b="recetario">Recipes</button></div>\n          <div class="bar-camino" id="bar-camino">${nodos.join("")}<div class="bar-fin">♥</div></div>`);
        cablearVolver(capa, () => alSalir());
        const s = $("#bar-camino"), meta = ir ? s.querySelector(`[data-coctel="${ir}"]`) : s.querySelector(".sigue") || s.lastElementChild;
        if (meta) s.scrollLeft = meta.getBoundingClientRect().left - s.getBoundingClientRect().left + s.scrollLeft - s.clientWidth / 2 + 45;
    }
    // These three builds share the mixing engine, outside the 32 school recipes.
    const soft=[
        {id:"lotustea",n:"Lotus tea",t:"Tea with fresh lime, topped with sparkling water.",i:[["te",100],["lima",10],["soda",60]],col:[188,109,47],g:"menta"},
        {id:"pinkdawn",n:"Pink dawn",t:"I love grapefruit and a splash of grenadine.",i:[["toronja",100],["granadina",10],["soda",60]],col:[221,96,104],g:"naranja"},
        {id:"panela",n:"Andean fizz",t:"Aguapanela and lemon, just like home.",i:[["aguapanela",100],["limon",15],["soda",60]],col:[184,119,60],g:"limon"}
    ].map(c=>({...c,v:"highball",m:"build",h:"cubos",gas:1,u:0,zh:""}));
    function afterHours(zero=false){
        const drinks=barajar(zero?soft:escuela.sabidos()).slice(0,3);
        if(drinks.length<3)return camino();
        const order=uno(drinks);
        const [id,guest]=uno([["chef","Sol"],["comerciante","Mei"],["fotografo","Ming"],["coleccionista","Lina"]]);
        area.dataset.modo="leccion";
        pant(`<div class="mj-late"><section class="papel"><i class="mj-cinta" style="--cinta:2" aria-hidden="true"></i>
          <figure><img src="${arte("npcs/npc_"+id+".png")}" alt="" draggable="false"><figcaption>${guest}</figcaption></figure>
          <div class="mj-pedido"><small>AFTER HOURS</small><h3>${esc(order.t)}</h3>
          <p>Which drink am I thinking of?</p>
          <div class="mj-tragos">${drinks.map(c=>`<button type="button" class="mj-trago" data-serve="${c.id}"><img src="${fotoCoctel(c)}" alt="" draggable="false">${esc(c.n)}</button>`).join("")}</div>
          <div class="mj-pie"><button class="boton chico" data-return-bar><i class="glifo g-atras" aria-hidden="true"></i>Bar</button>
          <button class="boton chico" data-zero>${zero?"Try cocktails":"Try alcohol-free"}</button></div></div></section></div>`);
        $("[data-zero]").onclick=()=>afterHours(!zero);
        $("[data-return-bar]").onclick=()=>camino();
        for(const btn of capa.querySelectorAll("[data-serve]"))btn.onclick=()=>{
            if(!capa.contains(btn))return;
            if(btn.dataset.serve!==order.id){
                btn.disabled=true;sonar("no");
                $(".mj-late p").textContent="Try again · "+ING[baseDe(order)].n+" in a "+VASOS[order.v].n.toLowerCase();
            }else empezar([{t:"mezcla",c:order,guia:zero}],{t:"late",u:order.u,guest,drink:order});
        };
    }
    function hoja(c) {
        const nv = escuela.nivel(c.id), toca = nv && escuela.d[c.id].p <= Date.now();
        const dias = nv ? Math.max(1, Math.ceil((escuela.d[c.id].p - Date.now()) / DIA)) : 0;
        const d = document.createElement("div");
        d.className = "bar-hoja-fondo";
        d.innerHTML = `<div class="bar-hoja papel"><button class="boton-icono bar-x" data-b="cerrar-hoja" aria-label="Close">✕</button>\n          <img class="bar-foto" src="${fotoCoctel(c)}" alt="" draggable="false" />\n          <div><small>${c.casa ? esc(c.casa) : "IBA official cocktail"}</small><h3>${esc(c.n)}</h3><span class="bar-zh">${c.zh}</span><p>${esc(c.t)}</p>\n          ${nv ? `<p class="bar-memoria">${[ "", "Just learned", "Getting there", "You know it", "By heart ♥" ][nv]} · ${toca ? "time to review!" : `review in ${dias} day${dias === 1 ? "" : "s"}`}</p>` : ""}\n          <div class="bar-fila">${nv ? `<button class="boton boton-fantasma" data-receta="${c.id}">Recipe</button>` : ""}<button class="boton bar-si" data-empezar="${c.id}">${nv ? "Practice" : "Learn it"}</button></div></div></div>`;
        capa.appendChild(d);
    }
    function recetario(id = null, volver = "camino") {
        const l = escuela.sabidos();
        area.dataset.modo = "recetario";
        if (id) {
            const c = porId(id);
            pant(`<button class="boton-volver juego-volver" type="button" data-b="${volver === "camino" ? "a-camino" : "recetario"}" aria-label="Back"><i class="glifo g-atras" aria-hidden="true"></i></button>\n            <div class="bar-receta papel"><div class="bar-receta-izq"><img src="${fotoCoctel(c)}" alt="" draggable="false" /><b>${esc(c.n)}</b><span class="bar-zh">${c.zh}</span><small>${VASOS[c.v].n} · ${METODOS[c.m].n}</small></div>\n              <div class="bar-receta-med"><h4>You need</h4><ul>${todoDe(c).map(x => `<li><img src="${fotoEnvase(x[0])}" alt="" /><b>${corto(x)}</b><span>${ING[x[0]].n}<small>${ING[x[0]].zh}</small></span></li>`).join("")}</ul></div>\n              <div class="bar-receta-der"><h4>Make it at home</h4><ol>${pasosEscritos(c).map(p => `<li>${esc(p)}</li>`).join("")}</ol><p>${esc(c.d)}</p></div></div>`);
            return;
        }
        pant(`<button class="boton-volver juego-volver" type="button" data-b="a-camino" aria-label="Back"><i class="glifo g-atras" aria-hidden="true"></i></button>\n          <div class="bar-cima"><b>OUR RECIPES</b></div>\n          <div class="bar-estante">${l.length ? l.map(c => `<button data-receta-lib="${c.id}"><img src="${fotoCoctel(c)}" alt="" draggable="false" /><span>${esc(c.n)}</span></button>`).join("") : `<p>The cocktails you learn stay here, with the real recipe to make them at home ♥</p>`}</div>`);
    }
    function empezar(pasos, info) {
        enCamino = false;
        lec = {
            cola: pasos,
            i: 0,
            total: pasos.length,
            hechas: 0,
            malas: 0,
            info: info,
            mezclas: [],
            estrellas: {}
        };
        sonar("hoja");
        siguiente();
    }
    const barra = (extra = "") => `<div class="bar-lec"><button class="boton-icono bar-dejar" data-b="dejar" aria-label="Leave">✕</button><div class="bar-progreso"><i style="width:${Math.max(3, Math.min(100, lec.hechas / lec.total * 100))}%"></i></div>${extra}</div>`;
    const avanza = () => {
        lec.hechas = Math.min(lec.total, lec.hechas + 1);
        const i = $(".bar-progreso i");
        if (i) i.style.width = `${lec.hechas / lec.total * 100}%`;
    };
    function siguiente() {
        olvidar();
        mix = null;
        const p = lec.cola[lec.i++];
        if (!p) return final();
        area.dataset.modo = p.t === "mezcla" ? "mezcla" : "leccion";
        ({
            tecnica: tecnica,
            intro: intro,
            pregunta: pregunta,
            parejas: emparejar,
            mezcla: mezcla,
            noche: noche
        })[p.t](p);
    }
    function tecnica({u: u}) {
        const U = UNIDADES[u], m = METODOS[U.m];
        pant(`${barra()}<div class="bar-tarjeta papel" style="--u:${U.c.join(",")}"><div class="bar-baozi-chico">${sprite(...FELIZ)}</div><div><small>UNIT ${u + 1} · TECHNIQUE</small><h3>${m.n} <span class="bar-zh">${m.zh}</span></h3><p>${esc(m.t)}</p><button class="boton bar-si" data-b="sigue">Got it</button></div></div>`);
        lec.alSeguir = () => {
            avanza();
            siguiente();
        };
    }
    function noche({u: u}) {
        pant(`${barra()}<div class="bar-tarjeta papel" style="--u:${UNIDADES[u].c.join(",")}"><div class="bar-baozi-chico">${sprite(...AMOR)}</div><div><small>UNIT ${u + 1} · OPENING NIGHT</small><h3>The bar is open!</h3><p>Our friends are coming. A few questions, and two orders from memory.</p><button class="boton bar-si" data-b="sigue">Open the doors</button></div></div>`);
        lec.alSeguir = () => {
            avanza();
            siguiente();
        };
    }
    function intro({c: c}) {
        pant(`${barra()}<div class="bar-intro papel"><div class="bar-intro-foto"><img src="${fotoCoctel(c)}" alt="" draggable="false" /></div><div><small>NEW COCKTAIL${c.casa ? " · " + esc(c.casa) : ""}</small><h3>${esc(c.n)}</h3><span class="bar-zh">${c.zh}</span><p>${esc(c.t)}</p>\n          <div class="bar-ings">${todoDe(c).map(([k]) => `<span><img src="${fotoEnvase(k)}" alt="" />${ING[k].n}</span>`).join("")}</div><p class="bar-dato">${esc(c.d)}</p><button class="boton bar-si" data-b="sigue">Let's make it</button></div></div>`);
        lec.alSeguir = () => {
            avanza();
            siguiente();
        };
    }
    function veredicto(bien, titulo, texto, sigue) {
        const v = document.createElement("div");
        v.className = `bar-veredicto ${bien ? "bien" : "mal"}`;
        v.innerHTML = `<div><b>${titulo}</b><span>${esc(texto)}</span></div><button class="boton" data-b="sigue">Continue</button>`;
        capa.appendChild(v);
        lec.alSeguir = sigue;
    }
    const BIEN = [ "Yes!", "Exactly!", "That's it!", "Perfect!", "Cheers!" ];
    function pregunta(paso) {
        const p = paso.p, img = p.o.some(o => o.img);
        pant(`${barra()}<div class="bar-pregunta papel ${p.ancho ? "ancho" : ""}">\n          <div class="bar-q">${p.foto ? `<img class="${p.chica ? "chica" : ""}" src="${p.foto}" alt="" draggable="false" />` : ""}<div><h3>${esc(p.q)}</h3>${p.pista ? `<p>${p.pista}</p>` : ""}</div></div>\n          <div class="bar-ops ${img ? "con-foto" : ""} n${p.o.length}">${p.o.map(o => `<button data-op="${o.k}">${o.img ? `<img class="${o.alto ? "alto" : ""}" src="${o.img}" alt="" draggable="false" />` : ""}<span>${esc(o.t)}</span></button>`).join("")}</div></div>`);
        lec.alOp = k => {
            lec.alOp = null;
            const bien = k === p.r;
            for (const b of capa.querySelectorAll("[data-op]")) {
                b.disabled = true;
                if (b.dataset.op === p.r) b.classList.add("si"); else if (b.dataset.op === k) b.classList.add("no");
            }
            sonar(bien ? "hallazgo" : "no");
            vibrar(bien ? 20 : [ 40, 40, 40 ]);
            if (bien) avanza(); else {
                lec.malas += 1;
                lec.cola.push({
                    ...paso,
                    p: {
                        ...p,
                        o: barajar(p.o)
                    }
                });
            }
            veredicto(bien, bien ? uno(BIEN) : "Not quite", p.si, siguiente);
        };
    }
    function emparejar({l: l}) {
        const izq = barajar(l), der = barajar(l);
        pant(`${barra()}<div class="bar-pregunta papel pares"><div class="bar-q"><div><h3>Match each cocktail with its main drink</h3></div></div>\n          <div class="bar-parejas"><div>${izq.map(c => `<button data-a="${c.id}"><img src="${fotoCoctel(c)}" alt="" /><span>${esc(c.n)}</span></button>`).join("")}</div><div>${der.map(c => `<button data-z="${c.id}"><img src="${fotoEnvase(baseDe(c))}" alt="" /><span>${ING[baseDe(c)].n}</span></button>`).join("")}</div></div></div>`);
        let a = null, z = null, bien = 0, mal = false;
        lec.alPar = b => {
            const q = b.dataset.a ? "a" : "z";
            for (const x of capa.querySelectorAll(`[data-${q}]`)) x.classList.toggle("elegido", x === b);
            if (q === "a") a = b; else z = b;
            sonar("tecla");
            if (!a || !z) return;
            const si = a.dataset.a === z.dataset.z, par = [ a, z ];
            a = z = null;
            for (const x of par) {
                x.classList.remove("elegido");
                x.classList.add(si ? "si" : "no");
                if (si) x.disabled = true; else luego(() => x.classList.remove("no"), 500);
            }
            sonar(si ? "ficha" : "no");
            if (!si) mal = true;
            if (si && ++bien === l.length) {
                lec.alPar = null;
                avanza();
                if (mal) lec.malas += 1;
                sonar("hallazgo");
                veredicto(true, uno(BIEN), l.map(c => `${c.n}: ${min(ING[baseDe(c)].n)}`).join(" · "), siguiente);
            }
        };
    }
    function mezcla(p) {
        const {c: c, guia: guia, cliente: cliente} = p;
        enCamino = false;
        const enVaso = c.m === "build" || c.m === "muddle";
        mix = {
            c: c,
            guia: guia,
            cliente: cliente,
            pasos: pasosDe(c),
            k: -1,
            fallos: 0,
            miro: false,
            capas: [],
            pon: null,
            vaso: null,
            puesto: null,
            hielo: "",
            nHielo: 0,
            mezcla: 0,
            adorno: null,
            enVaso: enVaso,
            inclina: 0,
            dx: 0,
            dy: 0,
            sosten: false,
            verter: null,
            gesto: null,
            chispas: [],
            listo: false,
            tapa: false,
            trabajo: {
                shake: "coctelera",
                stir: "mezcla",
                blend: "licuadora"
            }[c.m] || null
        };
        pant(`${barra(guia ? "" : `<button class="boton bar-mirar" data-b="mirar">Peek</button>`)}\n          <div class="bar-baozi">${sprite(...FELIZ)}</div>\n          ${cliente ? `<div class="bar-cliente"><img src="${arte(`npcs/npc_${cliente}.png`)}" alt="" /><span>“A ${esc(c.n)}, please!”</span></div>` : ""}\n          <div class="bar-orden" id="bar-orden"></div>\n          <div class="bar-medida oculto" id="bar-medida"><div class="bar-tubo"><i></i><u></u><b></b></div><strong>0 ml</strong></div>\n          <aside class="bar-ficha papel ${guia ? "" : "oculto"}" id="bar-ficha"><b>${esc(c.n)}</b><small>${VASOS[c.v].n} · ${METODOS[c.m].n}</small><ul>${todoDe(c).map(([k, , ], j) => `<li data-li="${j}"><span>${corto(todoDe(c)[j])}</span>${ING[k].n}</li>`).join("")}</ul></aside>\n          <div class="bar-globo oculto" id="bar-globo"></div>\n          <div class="bar-toque" id="bar-toque"></div>\n          <div class="bar-barra vacia" id="bar-barra"></div>`);
        cablearToque($("#bar-toque"));
        area.dataset.ops = "";
        if (!guia) orden(cliente ? `${NOMBRE_CLIENTE[cliente]} wants a ${c.n}` : `Make a ${c.n} from memory`);
        luego(paso, guia ? 250 : 1100);
    }
    const orden = (t, sub = "") => {
        const o = $("#bar-orden");
        if (!o) return;
        const mide = mix && [ "agitar", "revolver", "licuar" ].includes((mix.pasos[mix.k] || {}).t) && !mix.listo;
        o.style.setProperty("--v", "0%");
        o.innerHTML = `<b>${t}</b>${sub ? `<span>${sub}</span>` : ""}${mide ? "<i></i>" : ""}`;
    };
    const cara = q => {
        const s = $(".bar-baozi .sprite-cara");
        if (s) cambiarCara(s, ...q);
    };
    let globoT = null;
    const globo = (t, mal = false, ms = 1900) => {
        const g = $("#bar-globo");
        if (!g) return;
        g.textContent = t;
        g.className = `bar-globo ${mal ? "mal" : ""}`;
        cara(mal ? UY : AMOR);
        clearTimeout(globoT);
        globoT = luego(() => {
            g.classList.add("oculto");
            cara(FELIZ);
        }, ms);
    };
    const fallo = t => {
        mix.fallos += 1;
        sonar("no");
        vibrar([ 30, 40, 30 ]);
        globo(t, true, 2400);
    };
    function opciones(l, alElegir, cls = "") {
        const b = $("#bar-barra");
        area.dataset.ops = "1";
        b.className = `bar-barra ${cls} n${l.length}`;
        b.innerHTML = l.map(o => `<button data-e="${o.k}" class="${o.marca ? "marca" : ""}">${o.img ? `<img src="${o.img}" alt="" draggable="false" class="${o.cls || ""}" />` : ""}<span>${esc(o.t)}</span></button>`).join("");
        mix.alElegir = alElegir;
    }
    const quitarOpciones = () => {
        const b = $("#bar-barra");
        area.dataset.ops = "";
        if (b) {
            b.innerHTML = "";
            b.className = "bar-barra vacia";
        }
        if (mix) mix.alElegir = null;
    };
    const boton = k => capa.querySelector(`#bar-barra [data-e="${k}"]`);
    const mala = (k, bien) => {
        const b = boton(k);
        if (b) {
            b.classList.add("no");
            b.disabled = true;
        }
        if (++mix.tercas >= 2) for (const q of bien) {
            const x = boton(q);
            if (x) x.classList.add("marca");
        }
    };
    function paso() {
        if (!mix) return;
        mix.k += 1;
        mix.tercas = 0;
        mix.gesto = null;
        const p = mix.pasos[mix.k], {c: c, guia: guia} = mix;
        if (!p) return servir();
        switch (p.t) {
          case "vaso":
            {
                const no = {
                    coupe: [ "martini" ],
                    martini: [ "coupe" ],
                    cobre: [ "highball" ],
                    julep: [ "highball", "rocks" ]
                }[c.v] || [];
                orden(guia ? `Take the ${VASOS[c.v].n.toLowerCase()}` : "Which glass?", guia ? VASOS[c.v].t : "");
                opciones(barajar([ c.v, ...otros(Object.keys(VASOS), [ c.v, ...no ], 3) ]).map(k => ({
                    k: k,
                    t: VASOS[k].n,
                    img: fotoVaso(k),
                    cls: "vaso",
                    marca: guia && k === c.v
                })), k => {
                    if (k !== c.v) {
                        mala(k, [ c.v ]);
                        return fallo(`Not the ${VASOS[k].n.toLowerCase()}. It's ${VASOS[k].t.split(",")[0]}.`);
                    }
                    sonar("cristal");
                    mix.vaso = c.v;
                    paso();
                });
                break;
            }

          case "metodo":
            {
                const N = {
                    build: "Straight in the glass",
                    shake: "Shaker",
                    stir: "Mixing glass",
                    muddle: "Muddler",
                    blend: "Blender"
                };
                orden(guia ? `Now the ${N[c.m] === "Straight in the glass" ? "easy way: straight in the glass" : N[c.m].toLowerCase()}` : "How do we make it?", guia ? METODOS[c.m].t : "");
                opciones([ "build", "shake", "stir", "muddle", ...c.m === "blend" ? [ "blend" ] : [] ].map(k => ({
                    k: k,
                    t: N[k],
                    img: fotoHerramienta(k, c.v),
                    cls: "vaso",
                    marca: guia && k === c.m
                })), k => {
                    if (k !== c.m) {
                        mala(k, [ c.m ]);
                        return fallo(METODOS[k].t.split(":")[0] + ". Think again!");
                    }
                    sonar("ficha");
                    mix.puesto = mix.enVaso ? c.v : mix.trabajo;
                    paso();
                });
                break;
            }

          case "echar":
            mix.faltan = p.l.slice();
            echar(p);
            break;

          case "hielo":
            {
                quitarOpciones();
                mix.hielo = p.h;
                mix.nHielo = 0;
                orden(p.h === "picado" ? "Crushed ice" : "Ice", "Tap to drop it in");
                mix.gesto = {
                    t: "hielo",
                    n: 0,
                    meta: 3
                };
                break;
            }

          case "majar":
            quitarOpciones();
            orden("Muddle gently", "Tap to press: soft, not hard");
            mix.gesto = {
                t: "majar",
                n: 0,
                meta: 6,
                y: 0
            };
            break;

          case "agitar":
            quitarOpciones();
            mix.tapa = true;
            orden("Shake it!", "Swipe up and down, fast");
            mix.gesto = {
                t: "agitar",
                v: 0,
                dir: 0
            };
            break;

          case "revolver":
            quitarOpciones();
            orden(p.poco ? "One gentle stir" : "Stir slowly", "Draw circles with your finger");
            mix.gesto = {
                t: "revolver",
                v: 0,
                meta: p.poco ? 1.6 : 5,
                a: 0
            };
            break;

          case "licuar":
            quitarOpciones();
            orden("Blend", "Hold the button until it's smooth");
            mix.gesto = {
                t: "licuar",
                v: 0
            };
            break;

          case "colar":
            quitarOpciones();
            orden(c.h ? "Strain it over fresh ice" : "Strain it into the glass");
            mix.colando = {
                t: 0,
                capas: mix.capas
            };
            sonar("beber");
            break;

          case "adorno":
            orden(guia ? `The final touch: ${ADORNOS[c.g].toLowerCase()}` : "And the garnish?");
            opciones(barajar([ c.g, ...otros(Object.keys(ADORNOS), [ c.g, ...c.g === "saljunto" ? [ "lima" ] : c.g === "lima" ? [ "saljunto", "limon" ] : c.g === "limon" ? [ "lima" ] : [] ], 4) ]).map(k => ({
                k: k,
                t: ADORNOS[k],
                img: fotoAdorno(k),
                cls: "ador",
                marca: guia && k === c.g
            })), k => {
                if (k !== c.g) {
                    mala(k, [ c.g ]);
                    return fallo(`${ADORNOS[k]}? Not on this one.`);
                }
                sonar("ficha");
                mix.adorno = k;
                destellos(8);
                quitarOpciones();
                luego(paso, 500);
            });
            break;
        }
    }
    function echar(p) {
        const {c: c, guia: guia} = mix;
        if (!mix.faltan.length) return luego(paso, 200);
        const sig = mix.faltan[0], enReceta = todoDe(c).map(x => x[0]), quedan = mix.faltan.map(x => x[0]);
        if (!mix.estante || mix.estanteDe !== mix.k) {
            const n = Math.max(1, Math.min(guia ? 2 : 4, 7 - quedan.length)), hermanos = Object.keys(ING).filter(k => !enReceta.includes(k) && !gemelo(k, enReceta) && quedan.some(q => ING[q].g === ING[k].g));
            const extra = [ ...otros(hermanos, [], Math.ceil(n * .75)) ];
            mix.estante = barajar([ ...quedan, ...extra, ...otros(Object.keys(ING).filter(k => !gemelo(k, enReceta)), [ ...enReceta, ...hermanos ], n - extra.length) ]);
            mix.estanteDe = mix.k;
        }
        orden(guia ? `${cuanto(sig)}${sig[2] ? " of" : ""} ${min(ING[sig[0]].n)}` : p.encima ? "What goes on top?" : mix.capas.length || mix.pon ? "What else?" : "What goes in?", guia ? ING[sig[0]].zh : "");
        marcarFicha(sig);
        opciones(mix.estante.map(k => ({
            k: k,
            t: ING[k].n,
            img: fotoEnvase(k),
            cls: "env",
            marca: guia && k === sig[0]
        })), k => {
            const x = mix.faltan.find(q => q[0] === k);
            if (!x) {
                mala(k, quedan);
                mix.estante = mix.estante.filter(q => q !== k);
                return fallo(enReceta.includes(k) ? `${ING[k].n} goes in at another moment.` : `No ${min(ING[k].n)} in a ${c.n}.`);
            }
            mix.estante = mix.estante.filter(q => q !== k);
            sonar([ "champan", "prosecco" ].includes(k) ? "descorchar" : "cristal");
            if (x[2]) contar(x, p); else verter(x, p);
        });
    }
    const marcarFicha = x => {
        const l = todoDe(mix.c).indexOf(x);
        for (const li of capa.querySelectorAll("#bar-ficha li")) li.classList.toggle("ya", Number(li.dataset.li) === l);
    };
    const tachar = x => {
        const li = capa.querySelector(`#bar-ficha li[data-li="${todoDe(mix.c).indexOf(x)}"]`);
        if (li) li.classList.add("hecho");
    };
    function contar(x, p) {
        const [k, q, u] = x, I = ING[k];
        const poner = () => {
            quitarOpciones();
            orden(`${cuanto(x)} of ${min(I.n)}`);
            let n = 0;
            const cae = () => {
                n += 1;
                sonar("tecla");
                if (u === "leaf" || u === "wedge" || u === "cube" || u === "spoon") mix.pon = [ ...mix.pon || [], u === "wedge" ? "gajos" : u === "leaf" ? "hoja" : "azucar" ].slice(0, 14); else mix.capas.push({
                    c: I.c,
                    ml: 1.5
                });
                mix.chispas.push({
                    x: L.W * mix.px + (Math.random() - .5) * 8,
                    y: 88,
                    vy: 50,
                    c: I.c,
                    v: 1,
                    s: 1
                });
                if (n < q) return luego(cae, Math.max(90, 420 / q));
                tachar(x);
                mix.faltan = mix.faltan.filter(z => z !== x);
                luego(() => echar(p), 420);
            };
            luego(cae, 200);
        };
        if (mix.guia || u === "pinch" || u === "cube") return poner();
        const op = [ q, ...[ 1, 2, 3, 4, 6, 8, 10, 12, 16 ].filter(n => Math.abs(n - q) >= (q > 5 ? 4 : 1) && n !== q).sort((a, b) => Math.abs(a - q) - Math.abs(b - q)).slice(0, 2) ].sort((a, b) => a - b);
        orden(`How many ${cuanto([ k, 2, u ]).replace("2 ", "")} of ${min(I.n)}?`);
        mix.tercas = 0;
        opciones(op.map(n => ({
            k: String(n),
            t: cuanto([ k, n, u ])
        })), n => {
            if (Number(n) !== q) {
                mala(n, [ String(q) ]);
                return fallo(`Not ${n}. Try again!`);
            }
            poner();
        }, "texto");
    }
    function verter(x, p) {
        const [k, q] = x;
        quitarOpciones();
        const max = q <= 60 ? 75 : 180, salto = max === 75 ? 15 : 30;
        orden(mix.guia ? `${q} ml of ${min(ING[k].n)}` : `How much ${min(ING[k].n)}?`, "Hold to pour, let go to stop");
        mix.verter = {
            x: x,
            p: p,
            k: k,
            q: q,
            ml: 0,
            v: 0,
            max: max,
            fin: 0,
            capa: {
                c: ING[k].c,
                ml: 0
            }
        };
        mix.capas.push(mix.verter.capa);
        const m = $("#bar-medida");
        m.classList.remove("oculto", "bien", "mal", "medio");
        m.style.setProperty("--l", `rgb(${ING[k].c.join(",")})`);
        m.querySelector("b").innerHTML = Array.from({
            length: max / salto + 1
        }, (_, i) => `<s style="bottom:${i * salto / max * 100}%">${i ? i * salto : ""}</s>`).join("") + (mix.guia ? `<em style="bottom:${q / max * 100}%">${q}</em>` : "");
        m.querySelector("i").style.height = "0%";
        m.querySelector("strong").textContent = "0 ml";
    }
    function soltarChorro() {
        const v = mix && mix.verter;
        if (!v || v.fin || v.ml < 1) return;
        v.fin = 1;
        luego(() => {
            if (!mix || mix.verter !== v) return;
            if (mix.sosten) {
                v.fin = 0;
                return;
            }
            v.fin = 2;
            const d = Math.abs(v.ml - v.q), m = $("#bar-medida"), perf = d <= Math.max(2.6, v.q * .08), ok = d <= Math.max(5, v.q * .22);
            m.classList.add(perf ? "bien" : ok ? "medio" : "mal");
            m.querySelector("strong").textContent = `${v.q} ml`;
            if (perf) {
                sonar("hallazgo");
                destellos(6);
                globo(uno([ "Perfect pour!", "Exactly!", "What a hand!" ]), false, 1200);
            } else if (ok) {
                sonar("guardado");
                globo(`Almost! It's ${v.q} ml`, false, 1500);
            } else if (mix.guia) {
                sonar("tecla");
                globo(`${v.ml > v.q ? "A bit too much" : "A bit more"}: ${v.q} ml`, false, 1700);
            } else fallo(`You poured ${Math.round(v.ml)}. It's ${v.q} ml.`);
            const desde = v.ml, t0 = performance.now();
            v.ajuste = t => {
                const f = Math.min(1, (t - t0) / 350);
                v.ml = desde + (v.q - desde) * f;
            };
            tachar(v.x);
            luego(() => {
                if (!mix || mix.verter !== v) return;
                v.capa.ml = v.q;
                mix.verter = null;
                m.classList.add("oculto");
                mix.faltan = mix.faltan.filter(z => z !== v.x);
                if (v.p.encima) mix.encima = true;
                echar(v.p);
            }, perf ? 900 : 1500);
        }, 420);
    }
    function destellos(n) {
        for (let i = 0; i < n; i++) mix.chispas.push({
            x: L.W * mix.px + (Math.random() - .5) * 40,
            y: 92 + Math.random() * 40,
            vx: (Math.random() - .5) * 40,
            vy: -20 - Math.random() * 40,
            c: uno([ [ 255, 226, 130 ], [ 255, 170, 190 ], [ 255, 255, 240 ] ]),
            v: 1,
            g: 60
        });
    }
    function hecho() {
        mix.gesto = null;
        sonar("guardado");
        vibrar(20);
        luego(paso, 350);
    }
    function cablearToque(z) {
        let ult = null;
        z.addEventListener("pointerdown", e => {
            e.preventDefault();
            if (!mix) return;
            try {
                z.setPointerCapture(e.pointerId);
            } catch (x) {}
            ult = [ e.clientX, e.clientY ];
            mix.sosten = true;
            const g = mix.gesto;
            if (!g) return;
            if (g.t === "hielo") {
                g.n += 1;
                mix.nHielo = g.n / g.meta;
                sonar("hielo");
                vibrar(12);
                for (let k = 0; k < 4; k++) mix.chispas.push({
                    x: L.W * mix.px + (Math.random() - .5) * 14,
                    y: 84,
                    vy: 60,
                    c: [ 226, 244, 255 ],
                    v: .8,
                    s: 2
                });
                if (g.n >= g.meta) hecho();
            } else if (g.t === "majar") {
                g.n += 1;
                g.y = 1;
                sonar("majar");
                vibrar(10);
                if (g.n >= g.meta) hecho();
            }
        });
        z.addEventListener("pointermove", e => {
            if (!mix || !mix.sosten || !ult) return;
            const g = mix.gesto, dx = e.clientX - ult[0], dy = e.clientY - ult[1];
            if (!g) return;
            if (g.t === "agitar") {
                if (Math.abs(dy) + Math.abs(dx) < 5) return;
                const eje = Math.abs(dy) >= Math.abs(dx) ? dy : dx, d = Math.sign(eje);
                g.v = Math.min(1, g.v + Math.min(40, Math.abs(eje)) / 2600);
                if (d !== g.dir) {
                    g.dir = d;
                    g.v = Math.min(1, g.v + .045);
                    sonar("agitar");
                    vibrar(8);
                }
                mix.dy = Math.max(-12, Math.min(12, mix.dy + dy / L.escala * .8));
                mix.dx = Math.max(-10, Math.min(10, mix.dx + dx / L.escala * .6));
                mix.mezcla = g.v;
                ult = [ e.clientX, e.clientY ];
                if (g.v >= 1) {
                    mix.tapa = false;
                    mix.dx = mix.dy = 0;
                    hecho();
                }
            } else if (g.t === "revolver") {
                const r = area.getBoundingClientRect(), cx = r.left + r.width * mix.px, cy = r.top + r.height * .45;
                const a = Math.atan2(e.clientY - cy, e.clientX - cx), b = Math.atan2(ult[1] - cy, ult[0] - cx);
                let da = a - b;
                if (da > Math.PI) da -= Math.PI * 2;
                if (da < -Math.PI) da += Math.PI * 2;
                da = Math.max(-.7, Math.min(.7, da));
                g.a += da;
                const antes = Math.floor(g.v * g.meta * 2);
                g.v = Math.min(1, g.v + Math.abs(da) / (Math.PI * 2 * g.meta));
                if (Math.floor(g.v * g.meta * 2) !== antes) sonar("hielo");
                mix.mezcla = Math.max(mix.mezcla, mix.c.hunde ? 0 : g.v);
                ult = [ e.clientX, e.clientY ];
                if (g.v >= 1) hecho();
            }
        });
        const fin = () => {
            if (!mix) return;
            mix.sosten = false;
            ult = null;
            soltarChorro();
        };
        z.addEventListener("pointerup", fin);
        z.addEventListener("pointercancel", fin);
    }
    function servir() {
        const {c: c, guia: guia, fallos: fallos, miro: miro} = mix, est = guia ? 3 : Math.max(1, 3 - (fallos ? fallos > 2 ? 2 : 1 : 0) - (miro ? 1 : 0));
        mix.listo = true;
        area.classList.add("servido");
        mix.tListo = performance.now();
        mix.mezcla = 1;
        quitarOpciones();
        destellos(18);
        sonar("brindis");
        vibrar([ 20, 40, 20 ]);
        cara(AMOR);
        avanza();
        orden(`${c.n}!`, c.zh);
        if (!guia) lec.estrellas[c.id] = Math.min(lec.estrellas[c.id] || 3, est);
        const txt = guia && lec.info.t==="late" ? "Ready to serve ♥" : guia ? "Now a couple of questions, and then you make it alone." : est === 3 ? "From memory, no mistakes. You own this one." : miro ? "You peeked once. Next time, no peeking!" : fallos > 2 ? "It came out well in the end. We'll review it soon." : "Really good. Just a tiny slip.";
        luego(() => mix && veredicto(true, guia ? "It looks delicious!" : `<i class="est">${"★".repeat(est)}<u>${"★".repeat(3 - est)}</u></i>`, txt, siguiente), 1100);
    }
    function final() {
        const {info: info} = lec;
        const mezclas = Object.entries(lec.estrellas);
        const est = mezclas.length ? Math.round(mezclas.reduce((n, [, e]) => n + e, 0) / mezclas.length) : 2;
        let dias = 1;
        const nuevo = info.t === "nuevo";
        for (const [id, e] of mezclas) if (escuela.sabe(id) || nuevo) dias = escuela.anotar(id, e);
        const primeraNoche = info.t === "noche" && !escuela.noches[info.u];
        if (info.t === "noche") escuela.noches[info.u] = escuela.noches[info.u] || Date.now();
        const c = info.drink || porId(mezclas.length ? mezclas[mezclas.length - 1][0] : "negroni");
        const puntos = (nuevo ? 12 : primeraNoche ? 18 : 6) + est * 2;
        const monedas = alLeccion({
            puntos: puntos,
            nuevo: nuevo,
            memoria: !nuevo || mezclas.length > 0,
            estrellas: est,
            coctel: c.id,
            nombre: c.n,
            served:info.t==="late" && est>=2, noche: primeraNoche
        }) || 0;
        area.dataset.modo = "final";
        mix = null;
        const u = UNIDADES[info.u ?? c.u], ultima = info.t === "noche" && info.u === UNIDADES.length - 1;
        pant(`<div class="bar-final"><div class="bar-final-baozi">${sprite(...AMOR)}</div><img class="bar-final-foto" src="${fotoCoctel(c)}" alt="" />\n          <div class="papel bar-final-carta"><small>${info.t==="late"?"AFTER HOURS":nuevo ? "NEW COCKTAIL LEARNED" : info.t === "noche" ? "OPENING NIGHT" : "REVIEW DONE"}</small><h3>${info.t==="late"?info.guest+(est>=2?" loved it!":" will be back."):nuevo ? esc(c.n) : info.t === "noche" ? esc(u.n) : "Still got it!"}</h3>\n          <div class="bar-estrellas">${[ 1, 2, 3 ].map(k => `<i class="${k <= est ? "on" : ""}" style="--k:${k}">★</i>`).join("")}</div>\n          <p>${info.t==="late"?esc(info.guest)+(est>=2?" · Just what I needed. Thank you ♥":" · Shall we try again?"):nuevo ? `The real recipe is in <b>Recipes</b> now. We'll review it ${dias === 1 ? "tomorrow" : `in ${dias} days`}, so it stays.` : info.t === "noche" ? ultima && primeraNoche ? "You finished the whole school. You're a real bartender now ♥" : primeraNoche ? "Everyone went home happy. The next unit is open!" : "Another full house!" : `Next review ${dias === 1 ? "tomorrow" : `in ${dias} days`}.`}</p>\n          ${monedas ? `<div class="bar-monedas"><img src="${arte("tienda/moneda.png")}" alt="" />+${monedas}</div>` : ""}\n          <button class="boton bar-si" data-b="a-camino">Continue</button></div></div>`);
        sonar("descubrimiento");
        vibrar([ 20, 40, 20, 40, 20 ]);
        alGuardar();
    }
    capa.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) {
            if (e.target.classList.contains("bar-hoja-fondo")) e.target.remove();
            return;
        }
        const D = b.dataset;
        if (D.op && lec && lec.alOp) return lec.alOp(D.op);
        if ((D.a || D.z) && lec && lec.alPar) return lec.alPar(b);
        if (D.e && mix && mix.alElegir) return mix.alElegir(D.e);
        if (D.coctel) {
            const c = porId(D.coctel);
            if (!escuela.abierto(c)) {
                b.classList.add("tiembla");
                luego(() => b.classList.remove("tiembla"), 400);
                return sonar("no");
            }
            sonar("tocar");
            return hoja(c);
        }
        if (D.noche) {
            const u = Number(D.noche);
            if (!escuela.nocheAbierta(u)) {
                b.classList.add("tiembla");
                luego(() => b.classList.remove("tiembla"), 400);
                return sonar("no");
            }
            return empezar(leccionNoche(u, escuela), {
                t: "noche",
                u: u
            });
        }
        if (D.empezar) {
            const c = porId(D.empezar);
            return escuela.sabe(c.id) ? empezar(leccionRepaso([ c ], escuela), {
                t: "repaso"
            }) : empezar(leccionNueva(c, escuela), {
                t: "nuevo",
                u: c.u
            });
        }
        if (D.receta || D.recetaLib) {
            sonar("hoja");
            return recetario(D.receta || D.recetaLib, D.receta ? "camino" : "lista");
        }
        switch (D.b) {
          case "late": return afterHours();
          case "sigue":
            {
                const f = lec && lec.alSeguir;
                if (!f) return;
                lec.alSeguir = null;
                sonar("tocar");
                return f();
            }

          case "a-camino":
            sonar("tocar");
            return camino();

          case "recetario":
            sonar("hoja");
            return recetario();

          case "repasar":
            return empezar(leccionRepaso(escuela.porRepasar().slice(0, 3), escuela), {
                t: "repaso"
            });

          case "cerrar-hoja":
            sonar("tocar");
            return b.closest(".bar-hoja-fondo").remove();

          case "mirar":
            if (!mix || mix.listo) return;
            mix.miro = true;
            sonar("hoja");
            $("#bar-ficha").classList.remove("oculto");
            b.disabled = true;
            luego(() => {
                const f = $("#bar-ficha");
                if (f && mix && !mix.guia) f.classList.add("oculto");
                b.disabled = false;
            }, 4e3);
            return;

          case "dejar":
            {
                const d = document.createElement("div");
                d.className = "bar-hoja-fondo";
                d.innerHTML = `<div class="bar-hoja papel chica"><div><h3>Leave this lesson?</h3><p>It starts again from the beginning next time.</p><div class="bar-fila"><button class="boton boton-fantasma" data-b="a-camino">Leave</button><button class="boton bar-si" data-b="cerrar-hoja">Keep going</button></div></div></div>`;
                sonar("tocar");
                capa.appendChild(d);
            }
        }
    });
    const tmp = document.createElement("canvas");
    tmp.width = 64;
    tmp.height = 100;
    const tg = tmp.getContext("2d");
    function ponerVaso(tipo, estado, x, base, esc = 1, giro = 0) {
        tg.setTransform(1, 0, 0, 1, 0, 0);
        tg.clearRect(0, 0, 64, 100);
        tg.translate(0, 16);
        dibujarVaso(tg, tipo, estado);
        ctx.save();
        ctx.translate(Math.round(x), Math.round(base));
        if (giro) {
            ctx.translate(0, -40 * esc);
            ctx.rotate(giro);
            ctx.translate(0, 40 * esc);
        }
        ctx.drawImage(tmp, -32 * esc, -(SUELO + 16) * esc, 64 * esc, 100 * esc);
        ctx.restore();
    }
    let ultimo = performance.now();
    function cuadro(t) {
        if (!vivo) return;
        requestAnimationFrame(cuadro);
        const dt = Math.min(.05, (t - ultimo) / 1e3);
        ultimo = t;
        const r = escena.getBoundingClientRect();
        if (Math.abs(r.height / 195 - L.escala) > .01 || Math.abs(r.width / L.escala - L.W) > 2) L.medir();
        const W = L.W, H = L.H;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = "#241420";
        ctx.fillRect(0, 0, W, H);
        if (lista(fondo)) {
            const w = fondo.naturalWidth, x = Math.round((W - w) / 2);
            ctx.drawImage(fondo, x, 0);
            if (x > 0) {
                ctx.drawImage(fondo, 0, 0, x, H, 0, 0, x, H);
                ctx.drawImage(fondo, w - x, 0, x, H, x + w, 0, x, H);
            }
        }
        if (mix) dibujarMezcla(t, dt, W);
    }
    function dibujarMezcla(t, dt, W) {
        mix.px = W < 380 ? .43 : .44;
        const X = Math.round(W * mix.px), B = 140, c = mix.c;
        ctx.fillStyle = "rgba(20,10,20,.3)";
        ctx.fillRect(0, 0, W, 137);
        const v = mix.verter;
        if (v) {
            if (mix.sosten && v.fin < 2) {
                v.v = Math.min(v.max === 75 ? 25 : 58, v.v + dt * (v.max === 75 ? 42 : 90));
                v.ml = Math.min(v.max, v.ml + Math.max(5, v.v) * dt);
                if (Math.floor(v.ml / (v.max === 75 ? 3 : 7)) !== v.tic) {
                    v.tic = Math.floor(v.ml / (v.max === 75 ? 3 : 7));
                    sonar("verter");
                }
                if (v.ml >= v.max) {
                    mix.sosten = false;
                    soltarChorro();
                }
            } else v.v = 0;
            if (v.ajuste) v.ajuste(t);
            v.capa.ml = v.ml;
            const m = $("#bar-medida");
            if (m) {
                m.querySelector("i").style.height = `${Math.min(100, v.ml / v.max * 100)}%`;
                if (v.fin < 2) m.querySelector("strong").textContent = mix.guia || v.ml < 1 ? `${Math.round(v.ml)} ml` : `${Math.round(v.ml)} ml`;
            }
        }
        const g = mix.gesto;
        if (g && g.t === "licuar") {
            if (mix.sosten) {
                g.v = Math.min(1, g.v + dt / 2);
                mix.mezcla = g.v;
                mix.dx = Math.round(Math.sin(t / 18));
                if (Math.floor(t / 120) !== g.tic) {
                    g.tic = Math.floor(t / 120);
                    sonar("licuadora");
                }
            } else mix.dx = 0;
            if (g.v >= 1) {
                mix.dx = 0;
                hecho();
            }
        }
        if (g && g.t === "agitar" && !mix.sosten) {
            mix.dx *= .8;
            mix.dy *= .8;
        }
        if (g && g.t === "majar") g.y = Math.max(0, g.y - dt * 4);
        const enVaso = mix.enVaso, tipo = mix.puesto;
        const nH = h => h === "picado" ? 26 : 6;
        const estado = (hielo, tipoV, encimaEsp) => ({
            capas: mix.capas,
            tope: (TOPE[tipoV] || 200) * (c.id === "refajo" && tipoV === c.v ? 1.6 : 1),
            hielo: hielo,
            nHielo: hielo ? Math.round(mix.nHielo * nH(hielo)) : 0,
            col: c.col,
            mezcla: c.hunde || mix.encima && c.flota ? 0 : mix.mezcla,
            gas: c.gas && mix.capas.length > 1,
            hojas: 0,
            pon: mix.pon,
            caliente: c.caliente && mix.capas.length,
            t: t,
            tapada: mix.tapa,
            esp: encimaEsp
        });
        if (mix.listo) {
            const f = Math.min(1, (t - mix.tListo) / 300), sube = Math.round(Math.sin(f * Math.PI) * 6);
            brilloAtras(X, 116, t);
            ponerVaso(c.v, estadoFinal(c, t), X, B - sube);
        } else if (mix.colando) {
            const k = mix.colando;
            k.t += dt / 1.5;
            const f = Math.min(1, Math.max(0, k.t * 1.35 - .25)), tot = k.capas.reduce((n, q) => n + q.ml, 0);
            if (c.v !== mix.trabajo) ponerVaso(c.v, {
                capas: [ {
                    c: c.col,
                    ml: tot * 1.1 * f
                } ],
                tope: TOPE[c.v] * (c.h ? .92 : 1),
                hielo: c.h,
                col: c.col,
                mezcla: 1,
                esp: f > .7 ? c.esp : 0,
                t: t
            }, X, B);
            if (k.t < .95) {
                if (f > 0 && f < 1) chorro(X, B - altoVaso(c.v) - 26, B - altoVaso(c.v) + 14, c.col, t);
                ponerVaso(mix.trabajo, {
                    capas: k.capas.map(q => ({
                        ...q,
                        ml: q.ml * (1 - f)
                    })),
                    tope: TOPE[mix.trabajo],
                    col: c.col,
                    mezcla: 1,
                    t: t
                }, X + 36, B - altoVaso(c.v) - 4, 1, -Math.min(1, k.t * 5) * 1.75);
            }
            if (k.t >= 1.05) {
                mix.colando = null;
                mix.capas = [ {
                    c: c.col,
                    ml: tot * 1.1
                } ];
                mix.puesto = c.v;
                mix.enVaso = true;
                mix.hielo = c.h;
                mix.nHielo = 1;
                mix.pon = null;
                mix.mezcla = 1;
                mix.esp = c.esp;
                paso();
                return;
            }
        } else if (tipo) {
            const h = mix.hielo, e = estado(h, tipo, mix.esp);
            if (mix.adorno) e.g = mix.adorno;
            if (mix.pon && mix.mezcla > .3 && c.hojas && mix.capas.length > 1) {
                e.pon = null;
                e.hojas = c.hojas;
            }
            if (!enVaso) ponerVaso(mix.vaso, {}, X + 44, B, 1);
            if (g && g.t === "revolver") cuchara(X, B, tipo, g, true);
            ponerVaso(tipo, e, X + mix.dx, B + mix.dy);
            if (g && g.t === "revolver") cuchara(X, B, tipo, g, false);
            if (g && g.t === "majar") palo(ctx, X, B - 60 + Math.round((g.y > .5 ? 1 - g.y : g.y) * 2 * 11), 46, 1);
        } else if (mix.vaso) ponerVaso(mix.vaso, {}, X, B); else sombraVaso(X, B, t);
        if (v && tipo) {
            const cae = mix.sosten && v.fin < 2, img = envase(v.k), y = B - altoVaso(tipo) - 14, alto = B - altoVaso(tipo);
            v.g = (v.g || 0) + ((cae ? -1.72 : -1.05) - (v.g || 0)) * Math.min(1, dt * 14);
            if (cae && v.g < -1.45) chorro(X, y + 3, [ "coctelera", "cobre", "julep", "barro" ].includes(tipo) ? alto + 3 : B - 7 - nivel(tipo), ING[v.k].c, t);
            ctx.save();
            ctx.translate(X + 1, y);
            ctx.rotate(v.g);
            ctx.drawImage(img, -12, -1 - bocaDe(v.k));
            ctx.restore();
        }
        if (g && g.v != null) {
            const o = $("#bar-orden");
            if (o) o.style.setProperty("--v", `${Math.round(g.v * 100)}%`);
        }
        for (const q of mix.chispas) {
            q.v -= dt;
            q.vy += (q.g || 160) * dt;
            q.x += (q.vx || 0) * dt;
            q.y += q.vy * dt;
            if (q.y > B - 10 && !q.g) q.v = 0;
            ctx.fillStyle = `rgba(${q.c.join(",")},${Math.max(0, Math.min(1, q.v * 2)).toFixed(2)})`;
            const s = q.s || 2;
            ctx.fillRect(Math.round(q.x), Math.round(q.y), s, s);
        }
        mix.chispas = mix.chispas.filter(q => q.v > 0);
    }
    const nivel = tipo => Math.min(altoVaso(tipo) * .8, mix.capas.reduce((n, q) => n + q.ml, 0) / (TOPE[tipo] || 200) * 38);
    function chorro(x, y0, y1, c, t) {
        for (let y = Math.round(y0); y < y1; y++) {
            const w = (y + Math.floor(t / 40)) % 7 < 2 ? 1 : 2;
            ctx.fillStyle = `rgb(${c.join(",")})`;
            ctx.fillRect(Math.round(x - w / 2), y, w, 1);
            ctx.fillStyle = "rgba(255,255,255,.45)";
            ctx.fillRect(Math.round(x - w / 2), y, 1, 1);
        }
        for (let k = 0; k < 3; k++) {
            ctx.fillStyle = `rgba(${c.join(",")},.9)`;
            ctx.fillRect(Math.round(x + Math.sin(t / 60 + k * 2) * 4), Math.round(y1 - 1 - Math.abs(Math.cos(t / 70 + k)) * 4), 1, 1);
        }
    }
    function brilloAtras(x, y, t) {
        for (let k = 0; k < 12; k++) {
            const a = k / 12 * Math.PI * 2 + t / 2600;
            ctx.fillStyle = k % 2 ? "rgba(255,214,130,.20)" : "rgba(255,240,200,.12)";
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(a - .13) * 84, y + Math.sin(a - .13) * 84);
            ctx.lineTo(x + Math.cos(a + .13) * 84, y + Math.sin(a + .13) * 84);
            ctx.fill();
        }
    }
    function sombraVaso(x, b, t) {
        ctx.fillStyle = `rgba(255,226,160,${(.16 + .08 * Math.sin(t / 300)).toFixed(2)})`;
        for (let k = 0; k < 4; k++) ctx.fillRect(x - 16 + k * 3, b - 3 + k, 32 - k * 6, 1);
    }
    function cuchara(x, b, tipo, g, atras) {
        const s = Math.sin(g.a), c = Math.cos(g.a);
        if (atras !== s < 0) return;
        const px = Math.round(x + c * 6), arr = b - altoVaso(tipo) - 16, ab = b - 7 + Math.round(s * 1.5);
        for (let y = arr; y < ab; y++) {
            const f = (y - arr) / (ab - arr), q = Math.round(px + (x - px) * -.35 * (1 - f));
            ctx.fillStyle = (y >> 1) % 3 ? "#d8e0ea" : "#8c98a8";
            ctx.fillRect(q, y, 1, 1);
        }
        ctx.fillStyle = "#e85c5c";
        ctx.fillRect(Math.round(px + (x - px) * -.35) - 1, arr - 3, 3, 3);
    }
    const bocas = {};
    function bocaDe(k) {
        if (bocas[k] != null) return bocas[k];
        const im = envase(k), d = im.getContext("2d").getImageData(0, 0, im.width, im.height).data;
        let y = 0;
        while (y < im.height && !d.slice(y * im.width * 4, (y + 1) * im.width * 4).some((q, i) => i % 4 === 3 && q > 60)) y++;
        return bocas[k] = ING[k].f === "tacita" || ING[k].f === "olla" ? ING[k].f === "olla" ? 26 : 31 : y;
    }
    requestAnimationFrame(cuadro);
    camino();
    return {
        destruir: () => {
            vivo = false;
            relojes.forEach(clearTimeout);
            pausa.destruir && pausa.destruir();
        },
        estado: () => ({
            modo: area.dataset.modo,
            paso: mix && mix.pasos[mix.k] ? mix.pasos[mix.k].t : null,
            gesto: mix && mix.gesto && mix.gesto.t,
            verter: mix && mix.verter ? {
                q: mix.verter.q,
                ml: mix.verter.ml,
                fin: mix.verter.fin
            } : null,
            faltan: mix && mix.faltan ? mix.faltan.map(x => x[0]) : [],
            fallos: mix && mix.fallos,
            coctel: mix && mix.c.id,
            listo: mix && mix.listo,
            r: lec && lec.cola[lec.i - 1] && lec.cola[lec.i - 1].p ? lec.cola[lec.i - 1].p.r : null
        }),
        abrir: id => {
            const c = porId(id);
            empezar(escuela.sabe(id) ? leccionRepaso([ c ], escuela) : leccionNueva(c, escuela), {
                t: escuela.sabe(id) ? "repaso" : "nuevo",
                u: c.u
            });
        },
        solo: (id, guia) => {
            empezar([ {
                t: "mezcla",
                c: porId(id),
                guia: guia
            } ], {
                t: "repaso"
            });
        },
        noche: u => empezar(leccionNoche(u, escuela), {
            t: "noche",
            u: u
        }),
        camino: camino,
        receta: id => recetario(id)
    };
}