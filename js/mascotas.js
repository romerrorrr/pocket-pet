const T = (id, nombre) => ({
    id: id,
    nombre: nombre
});

export const MASCOTAS = {
    gato: {
        zancada: [ 20, 34 ],
        especie: "Cat",
        w: 22,
        vel: 20,
        comidas: [ "pescado", "huevo", "bao" ],
        bola: "ovillo",
        vara: "pluma",
        truco: "voltereta",
        trucoNombre: "Backflip",
        pieles: [ T("negro", "Midnight"), T("atigrado", "Ginger"), T("gris", "Blue gray"), T("siames", "Siamese"), T("calico", "Calico"), T("blanco", "Snow") ]
    },
    perro: {
        zancada: [ 22, 38 ],
        especie: "Dog",
        w: 22,
        vel: 26,
        comidas: [ "hueso", "bao", "zanahoria" ],
        bola: "pelota",
        vara: "mariposa",
        truco: "rodar",
        trucoNombre: "Roll over",
        pieles: [ T("shiba", "Shiba"), T("negro", "Black & tan"), T("crema", "Cream"), T("husky", "Husky"), T("chocolate", "Cocoa"), T("dalmata", "Dalmatian") ]
    },
    serpiente: {
        zancada: [ 26, 30 ],
        especie: "Snake",
        w: 32,
        vel: 8,
        comidas: [ "huevo", "manzana", "bao" ],
        bola: "pelota",
        vara: "mariposa",
        truco: "baile",
        trucoNombre: "Dance",
        pieles: [ T("blanca", "White snake"), T("verde", "Green snake"), T("coral", "Coral"), T("maiz", "Sunset"), T("lavanda", "Lavender"), T("dorada", "Golden") ]
    },
    panda: {
        zancada: [ 17, 30 ],
        especie: "Panda",
        w: 24,
        vel: 12,
        comidas: [ "bambu", "manzana", "bao" ],
        bola: "pelota",
        vara: "mariposa",
        truco: "rodar",
        trucoNombre: "Somersault",
        pieles: [ T("clasico", "Classic"), T("qinling", "Qinling"), T("rojo", "Red panda"), T("tinta", "Ink blue"), T("sakura", "Sakura"), T("bambu", "Bamboo") ]
    },
    dragon: {
        zancada: [ 20, 34 ],
        especie: "Baby dragon",
        w: 30,
        vel: 20,
        comidas: [ "pitaya", "bao", "pescado" ],
        bola: "pelota",
        vara: "perla",
        truco: "nube",
        trucoNombre: "Cloud dance",
        pieles: [ T("jade", "Jade"), T("festivo", "Festival red"), T("imperial", "Imperial gold"), T("rio", "River blue"), T("durazno", "Peach blossom"), T("estrella", "Starry night") ]
    },
    alien: {
        zancada: [16, 28],
        especie: "Little Alien",
        w: 24,
        vel: 17,
        comidas: ["pitaya", "bao", "yuzu"],
        bola: "pelota",
        vara: "perla",
        truco: "levitar",
        trucoNombre: "Levitation",
        pieles: [ T("verde", "Green"), T("lavanda", "Lavender"), T("durazno", "Peach"), T("luna", "Moon blue"), T("limon", "Lemon"), T("cosmico", "Aurora") ]
    },
    nutria: {
        zancada: [22, 36],
        especie: "Otter",
        w: 28,
        vel: 22,
        comidas: ["pescado", "huevo", "bao"],
        bola: "pelota",
        vara: "pluma",
        truco: "malabares",
        trucoNombre: "Pebble juggling",
        pieles: [ T("rio", "River"), T("cacao", "Cocoa"), T("miel", "Honey"), T("plata", "Silver"), T("crema", "Cream"), T("perla", "Koi") ]
    },
    conejo: {
        zancada: [18, 32],
        especie: "Lop Bunny",
        w: 26,
        vel: 24,
        comidas: ["zanahoria", "manzana", "bao"],
        bola: "pelota",
        vara: "mariposa",
        truco: "saltitos",
        trucoNombre: "Twirl hop",
        pieles: [ T("crema", "Cream"), T("canela", "Cinnamon"), T("moca", "Mocha"), T("nube", "Cloud"), T("moteado", "Spotted"), T("lunar", "Sakura") ]
    },
    buho: {
        zancada: [15, 26],
        especie: "Little Owl",
        w: 24,
        vel: 15,
        comidas: ["huevo", "pescado", "bao"],
        bola: "pelota",
        vara: "pluma",
        truco: "aleteo",
        trucoNombre: "Fly & look around",
        pieles: [ T("bosque", "Woodland"), T("lechuz", "Barn owl"), T("nieve", "Snow"), T("rojizo", "Russet"), T("ocaso", "Twilight"), T("estelar", "Peacock") ]
    },
    tortuguita: {
        zancada: [14, 22], especie: "Turtle", w: 30, vel: 11,
        comidas: ["zanahoria", "manzana", "pitaya"], bola: "ovillo", vara: "mariposa",
        truco: "florecer", trucoNombre: "Shell bloom",
        pieles: [ T("jade","Jade"), T("mandarina","Tangerine"), T("laguna","Lagoon"),
            T("sakura","Cherry blossom"), T("tinta","Ink"), T("luna","Moon garden") ]
    },
    armadillo: {
        zancada: [20, 32],
        especie: "Armadillo",
        w: 30,
        vel: 13,
        comidas: ["manzana", "huevo", "bao"],
        bola: "pelota",
        vara: "mariposa",
        truco: "enrollar",
        trucoNombre: "Shell roll",
        pieles: [ T("tierra", "Earth"), T("arena", "Sand"), T("cobre", "Copper"), T("pizarra", "Slate"), T("marfil", "Ivory"), T("dorado", "El Dorado") ]
    }
};

export const PRECIO_PIEL = 80;

export const NIVELES = [ 0, 10, 28, 54, 90, 140 ];

export const COSITAS = [ "pescado", "hueso", "huevo", "yuzu", "zanahoria", "bambu", "bao", "manzana", "pitaya", "leche", "pelota", "ovillo", "pluma", "perla", "mariposa", "esponja", "ducha", "mano", "truco", "moda", "patita" ];

export const NOMBRE_COSITA = {
    pescado: "Fish",
    hueso: "Bone",
    huevo: "Egg",
    yuzu: "Yuzu",
    zanahoria: "Carrot",
    bambu: "Bamboo",
    bao: "Bun",
    manzana: "Apple",
    pitaya: "Dragon fruit",
    leche: "Milk",
    pelota: "Ball",
    ovillo: "Yarn",
    pluma: "Feather",
    perla: "Pearl",
    mariposa: "Butterfly"
};

const CUIDADOS = {
    mimo: [ 1, 4 ],
    comida: [ 2, 3 ],
    bano: [ 4, 1 ],
    juego: [ 1, 6 ]
};

const DESEOS = [ "comida", "bano", "juego", "mimo" ];

const clave = t => {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const esMascota = id => Object.prototype.hasOwnProperty.call(MASCOTAS, id);

export class Mascotas {
    constructor() {
        this.fichas = {};
    }
    ficha(id) {
        if (!this.fichas[id]) this.fichas[id] = {
            nombre: "",
            piel: MASCOTAS[id].pieles[0].id,
            pieles: [],
            pts: 0,
            hoy: {
                dia: "",
                por: {},
                deseo: false
            },
            limpia: 0
        };
        return this.fichas[id];
    }
    piel(id) {
        return esMascota(id) ? this.fichas[id] ? this.fichas[id].piel : MASCOTAS[id].pieles[0].id : null;
    }
    nombre(id, porDefecto = MASCOTAS[id].especie) {
        return this.fichas[id] && this.fichas[id].nombre || porDefecto;
    }
    nivel(id) {
        const p = this.fichas[id] ? this.fichas[id].pts : 0;
        let n = 0;
        while (n + 1 < NIVELES.length && p >= NIVELES[n + 1]) n++;
        return n;
    }
    avance(id) {
        const n = this.nivel(id), p = this.ficha(id).pts;
        return n >= NIVELES.length - 1 ? 1 : (p - NIVELES[n]) / (NIVELES[n + 1] - NIVELES[n]);
    }
    tienePiel(id, piel) {
        const L = MASCOTAS[id].pieles, i = L.findIndex(p => p.id === piel);
        return i === 0 || i === L.length - 1 && this.nivel(id) >= 5 || this.ficha(id).pieles.includes(piel);
    }
    esRegalo(id, piel) {
        const L = MASCOTAS[id].pieles;
        return L[L.length - 1].id === piel;
    }
    ponerPiel(id, piel) {
        if (!esMascota(id) || !MASCOTAS[id].pieles.some(p => p.id === piel) || !this.tienePiel(id, piel)) return false;
        this.ficha(id).piel = piel;
        return true;
    }
    _hoy(id, ahora) {
        const f = this.ficha(id), d = clave(ahora);
        if (f.hoy.dia !== d) f.hoy = {
            dia: d,
            por: {},
            deseo: false
        };
        return f.hoy;
    }
    deseo(id, ahora = Date.now()) {
        const h = this._hoy(id, ahora);
        if (h.deseo) return null;
        let n = 0;
        for (const c of h.dia + id) n = n * 31 + c.charCodeAt(0) >>> 0;
        return DESEOS[n % DESEOS.length];
    }
    cuidar(id, que, ahora = Date.now()) {
        const h = this._hoy(id, ahora), f = this.ficha(id), antes = this.nivel(id);
        const [vale, tope] = CUIDADOS[que] || [ 0, 0 ];
        const deseado = this.deseo(id, ahora) === que;
        let pts = 0;
        if ((h.por[que] || 0) < tope) {
            h.por[que] = (h.por[que] || 0) + 1;
            pts = vale;
        }
        if (deseado) {
            h.deseo = true;
            pts += 3;
        }
        f.pts += pts;
        if (que === "bano") f.limpia = ahora;
        const nivel = this.nivel(id);
        return {
            pts: pts,
            deseado: deseado,
            subio: nivel > antes ? nivel : 0
        };
    }
    brilla(id, ahora = Date.now()) {
        const f = this.fichas[id];
        return !!f && ahora - (f.limpia || 0) < 6 * 36e5;
    }
    aObjeto() {
        return this.fichas;
    }
    static desdeObjeto(datos) {
        const m = new Mascotas;
        if (!datos || typeof datos !== "object") return m;
        for (const id of Object.keys(MASCOTAS)) {
            const d = datos[id];
            if (!d || typeof d !== "object") continue;
            const f = m.ficha(id), ids = MASCOTAS[id].pieles.map(p => p.id);
            if (typeof d.nombre === "string") f.nombre = d.nombre.slice(0, 12);
            if (Array.isArray(d.pieles)) f.pieles = [ ...new Set(d.pieles.filter(p => ids.includes(p))) ];
            f.pts = Number.isFinite(d.pts) ? Math.max(0, Math.floor(d.pts)) : 0;
            f.limpia = Number.isFinite(d.limpia) ? d.limpia : 0;
            if (d.hoy && typeof d.hoy.dia === "string" && d.hoy.por && typeof d.hoy.por === "object") {
                f.hoy = {
                    dia: d.hoy.dia,
                    por: {},
                    deseo: d.hoy.deseo === true
                };
                for (const k of Object.keys(CUIDADOS)) if (Number.isFinite(d.hoy.por[k])) f.hoy.por[k] = d.hoy.por[k];
            }
            if (typeof d.piel === "string") m.ponerPiel(id, d.piel);
        }
        return m;
    }
}

export const ANCLAS = {
    gato: [ [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ 2, 0, 1, 10 ], [ 2, -1, 1, 9 ], [ 11, 11, 1, 17 ], [ 11, 11, 1, 17 ], [ 11, 11, 1, 17 ], [ 11, 11, 1, 17 ] ],
    perro: [ [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ -2, 11, -3, 21 ], [ 2, -2, 1, 8 ], [ 1, -3, 0, 7 ], [ 11, 11, 2, 17 ], [ 11, 11, 2, 17 ], [ 11, 11, 2, 17 ], [ 11, 11, 2, 17 ] ],
    serpiente: [ [ 8, 16, 2, 20 ], [ 8, 17, 2, 21 ], [ 8, 16, 2, 20 ], [ 10, 15, 2, 20 ], [ 10, 11, 2, 14 ], [ 10, 11, 2, 14 ], [ 16, 11, 10, 15 ], [ 16, 11, 10, 15 ], [ 16, 11, 10, 15 ], [ 16, 11, 10, 15 ], [ 16, 11, 10, 15 ], [ 16, 11, 10, 15 ] ],
    panda: [ [ 0, 9, -1, 22 ], [ 0, 8, -1, 21 ], [ 0, 9, -1, 22 ], [ 0, 9, -1, 22 ], [ 2, 0, 1, 13 ], [ 2, 0, 1, 13 ], [ 12, 11, 5, 19 ], [ 12, 10, 5, 18 ], [ 12, 11, 5, 19 ], [ 12, 10, 5, 18 ] ],
    dragon: [ [ -2, 9, -3, 25 ], [ -2, 8, -3, 24 ], [ -2, 9, -3, 25 ], [ -2, 9, -3, 25 ], [ 3, -3, 2, 13 ], [ 1, -3, 0, 13 ], [ 15, 12, 5, 22 ], [ 15, 11, 5, 21 ], [ 15, 12, 5, 22 ], [ 15, 11, 5, 21 ] ],
    alien: [[0, 9, 0, 25], [0, 9, 0, 25], [0, 9, 0, 25], [0, 9, 0, 25], [0, 9, 0, 25], [0, 9, 0, 25], [2, 9, 1, 25], [2, 9, 1, 25], [2, 9, 1, 25], [2, 9, 1, 25]],
    nutria: [[-1, 12, 0, 21], [-1, 12, 0, 21], [-1, 12, 0, 21], [-1, 12, 0, 21], [11, 5, 7, 13], [11, 5, 7, 13], [12, 11, 6, 18], [12, 11, 6, 18], [12, 11, 6, 18], [12, 11, 6, 18]],
    conejo: [[-1, 13, 0, 22], [-1, 13, 0, 22], [-1, 13, 0, 22], [-1, 13, 0, 22], [11, 5, 8, 13], [11, 5, 8, 13], [12, 12, 5, 19], [12, 12, 5, 19], [12, 12, 5, 19], [12, 12, 5, 19]],
    buho: [[0, 12, 0, 23], [0, 12, 0, 23], [0, 12, 0, 23], [0, 12, 0, 23], [0, 8, 0, 15], [0, 8, 0, 15], [11, 13, 3, 21], [11, 13, 3, 21], [11, 13, 3, 21], [11, 13, 3, 21]],
    tortuguita: [[9,7,8,15],[9,6,8,14],[9,7,8,15],[9,7,8,15],[11,3,6,10],[11,3,6,10],
        [13,7,8,14],[13,5,8,12],[13,6,8,13],[13,7,8,14]],
    armadillo: [[13, 9, 8, 21], [13, 9, 8, 21], [13, 9, 8, 21], [13, 9, 8, 21], [8, 5, 5, 14], [8, 5, 5, 14], [12, 9, 6, 18], [12, 9, 6, 18], [12, 9, 6, 18], [12, 9, 6, 18]]
};

const tiras = new Map, cuadros = new Map;

export const rutaTira = (id, piel) => `assets/mascotas/p_${id}_${piel}.png`;

// Cuadros propios del gesto especial: celdas de 48x44 con los pies en la última fila.
export const CELDA_GESTO = 48;

export function tiraGesto(id, piel) {
    const k = `gesto_${id}_${piel}`;
    if (!tiras.has(k)) {
        const i = new Image;
        i.src = `assets/mascotas/t_${id}_${piel}.png`;
        tiras.set(k, i);
    }
    return tiras.get(k);
}

export function cuadroGesto(id, piel, n) {
    if (!esMascota(id)) return null;
    piel ||= MASCOTAS[id].pieles[0].id;
    const i = tiraGesto(id, piel);
    if (!i.complete || !i.naturalWidth) return null;
    const k = `gesto_${id}_${piel}_${n}`;
    if (!cuadros.has(k)) {
        const c = document.createElement("canvas");
        c.width = CELDA_GESTO;
        c.height = i.naturalHeight;
        c.getContext("2d").drawImage(i, -CELDA_GESTO * n, 0);
        cuadros.set(k, c);
    }
    return cuadros.get(k);
}

export function tira(id, piel) {
    const k = `${id}_${piel}`;
    if (!tiras.has(k)) {
        const i = new Image;
        i.src = rutaTira(id, piel);
        tiras.set(k, i);
    }
    return tiras.get(k);
}

// Logical pixels above the ground. Keep the shadow on the floor.
export function alturaAlien(ms, sleeping) {
    if (sleeping) return 5 + Math.sin(ms * 2 * Math.PI / 3800) * 1.25;
    // Six seconds grounded, then a gentle takeoff, glide and landing.
    const phase = ms % 14000;
    const u = Math.max(0, Math.min(1, (phase - 6000) / 850, (14000 - phase) / 850));
    return u * u * (3 - 2 * u) * (5 + Math.sin(ms * 2 * Math.PI / 2400));
}

export function haloAlien(ctx, x, y, k, height, ms) {
    if (height < 2) return;
    ctx.save();
    ctx.globalAlpha *= Math.min(1, (height - 2) / 2);
    const dot = (dx, dy, width, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x) + dx * k, Math.round(y) + dy * k, width * k, k);
    };
    const mint = "#9eeed6";
    dot(-4, -1, 8, mint);
    dot(-6, 0, 2, mint);
    dot(4, 0, 2, mint);
    dot(-4, 1, 8, mint);
    dot(Math.round(Math.sin(ms / 530) * 3) - 1, 1, 2, "#f3ffdf");
    ctx.restore();
}

export function cuadroDe(id, pose, ahora = 0) {
    const alt = ms => Math.floor(ahora / ms) % 2;
    switch (pose) {
      case "camina":
        if (id === "alien" && alturaAlien(ahora, false) > 1) return 6;
        return 6 + (id === "serpiente" ? Math.floor(ahora / 120) % 6 : Math.floor(ahora / (id === "perro" ? 120 : 150)) % 4);

      case "duerme":
        return 4 + alt(1100);

      case "contento":
        return 3;

      case "parpadeo":
        return 2;

      case "otro":
        return 1;
    }
    return 0;
}

export function cuadroPiel(id, piel, n) {
    if (!esMascota(id)) return null;
    const i = tira(id, piel || MASCOTAS[id].pieles[0].id);
    if (!i.complete || !i.naturalWidth) return null;
    const k = `${id}_${piel}_${n}`;
    if (!cuadros.has(k)) {
        const w = MASCOTAS[id].w, c = document.createElement("canvas");
        c.width = w;
        c.height = i.naturalHeight;
        c.getContext("2d").drawImage(i, -w * n, 0);
        cuadros.set(k, c);
    }
    return cuadros.get(k);
}

export function vistaMascota(id, piel, k = 2, clase = "") {
    const w = MASCOTAS[id].w, n = id === "serpiente" ? 12 : 10;
    return `<span class="mv-mini ${clase}" style="width:${w * k}px;height:${26 * k}px"><img src="${rutaTira(id, piel)}" alt="" draggable="false" style="width:${w * n * k}px" /></span>`;
}