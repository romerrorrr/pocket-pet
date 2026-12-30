export const PREMIO_RETO = 5;

export const PREMIO_TODOS = 15;

const R = (id, juego, texto, cumple) => ({
    id: id,
    juego: juego,
    texto: texto,
    cumple: cumple
});

export const RETOS = [ R("s_pedidos", "snack", "Fill 3 orders in one Snack Rain", r => r.pedidos >= 3), R("s_combo", "snack", "Catch 20 snacks in a row", r => r.combo >= 20), R("s_picante", "snack", "Catch 15 snacks without touching a chili", r => r.picantes === 0 && r.atrapadas >= 15), R("s_poder", "snack", "Catch 3 power-ups in one game", r => r.poderes >= 3), R("s_puntos", "snack", "Score 120 in Snack Rain", r => r.puntos >= 120), R("t_pisos", "torre", "Build a tower 15 floors tall", r => r.pisos >= 15), R("t_techo", "torre", "Reach the kites: 20 floors", r => r.pisos >= 20), R("t_racha", "torre", "5 perfect steamers in a row", r => r.racha >= 5), R("t_oro", "torre", "Stack 2 golden steamers perfectly", r => r.dorados >= 2), R("j_gana", "tejo", "Win a game of Tejo", r => !!r.gano), R("j_mechas", "tejo", "Blow up 4 mechas in one game", r => r.mechas >= 4), R("j_emboca", "tejo", "Land one right in the ring", r => r.embocinadas >= 1), R("j_manos", "tejo", "Win 2 hands in one Tejo", r => r.manos >= 2), R("r_rana", "rana", "Feed the frog: one disc in her mouth", r => r.ranas >= 1), R("r_brilla", "rana", "Hit 2 shining holes in Rana", r => r.doradas >= 2), R("r_puntos", "rana", "Score 250 in Rana", r => r.puntos >= 250), R("f_treinta", "faroles", "A line of 30 lanterns", r => (r.mejorFila ?? r.faroles) >= 30), R("f_fiebre", "faroles", "Start 2 golden rushes", r => r.fiebres >= 2), R("f_ochenta", "faroles", "80 lanterns in the sky", r => r.faroles >= 80), R("p_cinco", "pesca", "Catch 5 fish in one trip", r => (r.pecesLimpios ?? (r.capturas || r.peces || []).length) >= 5), R("p_grande", "pesca", "Catch something bigger than 50 cm", r => (r.capturas || []).some(c => (c.cm || 0) > 50)), R("b_memoria", "bar", "Mix a cocktail with 3 stars", r => r.estrellas >= 3), R("b_leccion", "bar", "Finish any lesson at the Cocktail Bar", () => true) ];

export const NOMBRE_JUEGO = {
    snack: "Snack Rain",
    torre: "Steamer Stack",
    tejo: "Tejo",
    rana: "Rana",
    faroles: "Lanterns",
    pesca: "Fishing",
    bar: "Cocktail Bar"
};

function semilla(t) {
    let h = 2166136261;
    for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    return h;
}

export function retosDe(dia) {
    let s = semilla(`retos ${dia}`);
    const azar = () => (s = Math.imul(s ^ s >>> 15, 2246822507) + 1831565813 >>> 0) / 4294967296;
    const juegos = Object.keys(NOMBRE_JUEGO).map(j => [ azar(), j ]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
    return juegos.map(j => {
        const l = RETOS.filter(r => r.juego === j);
        return l[Math.floor(azar() * l.length)];
    });
}

export class Retos {
    constructor() {
        this.dia = "";
        this.hechos = [];
        this.total = 0;
    }
    deHoy(dia) {
        if (this.dia !== dia) {
            this.dia = dia;
            this.hechos = [];
        }
        return retosDe(dia).map(r => ({
            ...r,
            hecho: this.hechos.includes(r.id)
        }));
    }
    jugar(juego, r, dia) {
        const nuevos = this.deHoy(dia).filter(x => !x.hecho && x.juego === juego && x.cumple(r || {}));
        if (!nuevos.length) return {
            nuevos: nuevos,
            monedas: 0,
            todos: false
        };
        this.hechos.push(...nuevos.map(x => x.id));
        this.total += nuevos.length;
        const todos = this.hechos.length >= 3;
        return {
            nuevos: nuevos,
            monedas: nuevos.length * PREMIO_RETO + (todos ? PREMIO_TODOS : 0),
            todos: todos
        };
    }
    aObjeto() {
        return {
            dia: this.dia,
            hechos: [ ...this.hechos ],
            total: this.total
        };
    }
    static desdeObjeto(o) {
        const r = new Retos;
        if (!o || typeof o !== "object") return r;
        r.dia = typeof o.dia === "string" ? o.dia : "";
        r.hechos = Array.isArray(o.hechos) ? o.hechos.filter(id => RETOS.some(x => x.id === id)).slice(0, 3) : [];
        r.total = Math.max(0, Math.floor(Number(o.total) || 0));
        return r;
    }
}