import { contexto, sonidoHabilitado } from "./sonido.js";

import { MUSICA_CLIPS, ESTACIONES_PROPIAS } from "./config.js";

import { arte } from "./arte.js";

import { esNavidadEnCalendario, esTemporadaNavidad } from "./fiestas.js";

const SEMITONO = {
    C: -9,
    D: -7,
    E: -5,
    F: -4,
    G: -2,
    A: 0,
    B: 2
};

function frecuencia(nombre) {
    const m = /^([A-G])(#|b)?(\d)$/.exec(nombre);
    if (!m) return null;
    let n = SEMITONO[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + (Number(m[3]) - 4) * 12;
    return 440 * Math.pow(2, n / 12);
}

function parsear(texto) {
    return texto.trim().split(/\s+/).map(tok => {
        const [n, p] = tok.split("/");
        return {
            frec: n === "-" ? null : frecuencia(n),
            pasos: Number(p || 1)
        };
    });
}

const ACORDES = {
    G: [ "G2", "D3", "G3", "D3" ],
    D: [ "D2", "A2", "D3", "A2" ],
    Em: [ "E2", "B2", "E3", "B2" ],
    C: [ "C3", "G2", "C3", "G2" ],
    Am: [ "A2", "E3", "A3", "E3" ],
    F: [ "F2", "C3", "F3", "C3" ],
    Dm: [ "D2", "A2", "D3", "A2" ],
    Bb: [ "Bb2", "F2", "Bb2", "F2" ],
    A: [ "A2", "E3", "A3", "E3" ],
    Bm: [ "B2", "F#3", "B3", "F#3" ],
    E: [ "E2", "B2", "E3", "B2" ]
};

const ARPEGIOS = {
    G: [ "G4", "B4", "D5", "B4" ],
    D: [ "F#4", "A4", "D5", "A4" ],
    Em: [ "G4", "B4", "E5", "B4" ],
    C: [ "G4", "C5", "E5", "C5" ],
    Am: [ "A4", "C5", "E5", "C5" ],
    F: [ "A4", "C5", "F5", "C5" ],
    Dm: [ "A4", "D5", "F5", "D5" ],
    Bb: [ "Bb4", "D5", "F5", "D5" ],
    A: [ "A4", "C#5", "E5", "C#5" ],
    Bm: [ "F#4", "B4", "D5", "B4" ],
    E: [ "G#4", "B4", "E5", "B4" ]
};

function bajo(acordes, pasosPorNota = 2) {
    return acordes.map(a => ACORDES[a].map(n => `${n}/${pasosPorNota}`).join(" ")).join(" ");
}

function arpegio(acordes) {
    return acordes.map(a => [ ...ARPEGIOS[a], ...ARPEGIOS[a] ].map(n => `${n}/1`).join(" ")).join(" ");
}

function largas(acordes) {
    return acordes.map(a => `${ACORDES[a][0]}/8`).join(" ");
}

function arpegioLento(acordes) {
    return acordes.map(a => ARPEGIOS[a].map(n => `${n}/2`).join(" ")).join(" ");
}

function bajoSaltarin(acordes) {
    return acordes.map(a => {
        const [r, , o] = ACORDES[a];
        return `${r}/1 ${o}/1 ${r}/1 ${o}/1 ${r}/1 ${o}/1 ${r}/1 ${o}/1`;
    }).join(" ");
}

const TE_ACORDES = [ "D", "Bm", "G", "A", "D", "Bm", "G", "D", "G", "A", "D", "Bm", "G", "A", "D", "D" ];

const LAGO_ACORDES = [ "C", "Am", "F", "G", "C", "Am", "Dm", "G", "F", "G", "Em", "Am", "F", "G", "C", "C" ];

const LLUVIA_ACORDES = [ "Am", "F", "C", "G", "Am", "F", "Em", "Am", "Am", "F", "C", "G", "Am", "F", "Em", "Am" ];

const CUMBIA_ACORDES = [ "Am", "Am", "Dm", "Dm", "G", "G", "C", "E", "Am", "Am", "Dm", "Dm", "E", "E", "Am", "Am" ];

function bajoCumbia(acordes) {
    return acordes.map(a => {
        const [r, q] = ACORDES[a];
        return `${r}/2 ${q}/2 ${r}/2 ${q}/2`;
    }).join(" ");
}

function contratiempo(acordes) {
    return acordes.map(a => {
        const n = ARPEGIOS[a];
        return `-/1 ${n[0]}/1 -/1 ${n[1]}/1 -/1 ${n[2]}/1 -/1 ${n[1]}/1`;
    }).join(" ");
}

const NOCHE_ACORDES = [ "Dm", "Bb", "C", "A", "Dm", "Bb", "C", "Dm", "Bb", "C", "Am", "Dm", "Bb", "C", "A", "A" ];

const ESTACIONES_TEMAS = {
    radio_te: {
        bpm: 72,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: `A5/2 F#5/1 E5/1 D5/4  F#5/2 A5/2 B5/3 A5/1  B5/2 A5/1 F#5/1 E5/2 D5/2  E5/6 -/2\n                A5/2 B5/1 A5/1 F#5/2 A5/2  B5/2 D6/2 B5/2 A5/2  F#5/2 E5/1 D5/1 E5/2 F#5/2  D5/6 -/2\n                D6/3 B5/1 A5/2 B5/2  A5/2 F#5/2 E5/4  F#5/2 A5/2 D6/2 B5/2  A5/3 F#5/1 E5/2 D5/2\n                E5/2 F#5/1 A5/1 B5/2 A5/2  F#5/2 E5/2 D5/2 E5/2  D5/2 E5/1 F#5/1 A5/4  D5/8`
        }, {
            onda: "triangle",
            vol: .12,
            notas: bajo(TE_ACORDES)
        }, {
            onda: "pulso12",
            vol: .016,
            notas: arpegio(TE_ACORDES)
        } ]
    },
    radio_lago: {
        bpm: 100,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: `E5/1 G5/1 C6/2 G5/2 E5/2  A5/2 G5/1 E5/1 C5/4  F5/1 A5/1 C6/2 A5/2 F5/2  G5/2 F5/1 E5/1 D5/4\n                E5/1 G5/1 C6/2 E6/2 D6/2  C6/2 A5/2 E5/4  F5/2 A5/2 D6/2 C6/2  B5/4 G5/4\n                A5/2 C6/2 A5/2 F5/2  B5/2 D6/2 B5/2 G5/2  G5/2 E5/2 B4/2 E5/2  A5/4 C6/4\n                D6/2 C6/1 A5/1 F5/4  D6/2 B5/1 D6/1 G5/4  E5/2 G5/2 C6/2 B5/2  C6/6 -/2`
        }, {
            onda: "triangle",
            vol: .12,
            notas: bajo(LAGO_ACORDES)
        }, {
            onda: "pulso12",
            vol: .015,
            notas: arpegio(LAGO_ACORDES)
        } ]
    },
    radio_lluvia: {
        bpm: 66,
        loop: true,
        voces: [ {
            onda: "sine",
            vol: .075,
            notas: `-/2 E5/2 C5/2 A4/2  C5/6 -/2  -/2 G5/2 E5/2 C5/2  D5/6 -/2\n                -/2 A5/2 G5/2 E5/2  F5/4 E5/2 C5/2  B4/6 -/2  A4/8\n                E5/2 A5/2 B5/2 C6/2  A5/6 -/2  G5/2 E5/2 G5/2 C6/2  B5/4 A5/2 G5/2\n                A5/3 G5/1 E5/2 C5/2  D5/2 C5/2 A4/4  B4/2 E5/2 G5/2 B4/2  A4/8`
        }, {
            onda: "triangle",
            vol: .13,
            notas: largas(LLUVIA_ACORDES)
        }, {
            onda: "pulso12",
            vol: .018,
            notas: arpegioLento(LLUVIA_ACORDES)
        } ]
    },
    radio_noche: {
        bpm: 108,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .045,
            notas: `D5/1 F5/1 A5/2 G5/1 F5/1 D5/2  F5/2 D5/1 F5/1 Bb5/4  G5/1 A5/1 G5/1 E5/1 C5/4  E5/2 C#5/2 A4/4\n                D5/1 F5/1 A5/2 D6/2 C6/2  Bb5/2 A5/1 G5/1 F5/4  E5/2 G5/2 C6/2 E5/2  D5/6 -/2\n                D6/2 C6/1 Bb5/1 A5/2 F5/2  G5/2 E5/2 C5/4  A5/1 C6/1 A5/1 E5/1 A5/4  F5/2 E5/2 D5/4\n                F5/1 G5/1 A5/1 Bb5/1 D6/4  C6/2 Bb5/1 A5/1 G5/4  A5/2 E5/2 C#5/2 E5/2  A5/6 -/2`
        }, {
            onda: "triangle",
            vol: .11,
            notas: bajoSaltarin(NOCHE_ACORDES)
        }, {
            onda: "pulso12",
            vol: .014,
            notas: arpegio(NOCHE_ACORDES)
        } ]
    },
    radio_cumbia: {
        bpm: 96,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: `E5/1 A5/1 -/1 A5/1 C6/2 B5/1 A5/1  B5/1 C6/1 B5/1 A5/1 E5/4  F5/1 A5/1 -/1 A5/1 D6/2 C6/1 A5/1  C6/1 D6/1 C6/1 A5/1 F5/4\n                D5/1 G5/1 -/1 G5/1 B5/2 A5/1 G5/1  A5/1 B5/1 D6/1 B5/1 G5/4  E5/1 G5/1 C6/2 E6/2 D6/1 C6/1  B5/2 G#5/2 E5/2 -/2\n                A5/1 C6/1 E6/2 D6/1 C6/1 B5/1 A5/1  C6/2 B5/1 A5/1 E5/2 A5/2  D6/1 F6/1 D6/1 C6/1 A5/2 F5/2  A5/1 C6/1 D6/2 C6/1 A5/1 F5/2\n                G#5/1 B5/1 E6/2 D6/1 B5/1 G#5/2  A5/1 G#5/1 F5/1 E5/1 D5/2 E5/2  C5/1 E5/1 A5/2 G#5/1 A5/1 B5/2  A5/6 -/2`
        }, {
            onda: "triangle",
            vol: .13,
            notas: bajoCumbia(CUMBIA_ACORDES)
        }, {
            onda: "pulso12",
            vol: .016,
            notas: contratiempo(CUMBIA_ACORDES)
        }, {
            onda: "pulso12",
            vol: .005,
            notas: CUMBIA_ACORDES.map(() => "A7/1 -/1 A7/1 A7/1 A7/1 -/1 A7/1 A7/1").join(" ")
        } ]
    }
};

// Canciones originales con aire de película animada japonesa: piano, flauta, cuerdas y caja de música.
// Cada acorde es [bajo, quinta, cuatro notas del arpegio]; las tres últimas también son el colchón de cuerdas.
const CINE = {
    "Am": [ "A2", "E3", "A3", "C4", "E4", "A4" ],
    "Am/G": [ "G2", "E3", "A3", "C4", "E4", "A4" ],
    "Am7": [ "A2", "E3", "G3", "C4", "E4", "G4" ],
    "A7": [ "A2", "E3", "G3", "C#4", "E4", "A4" ],
    "Bbmaj7": [ "Bb2", "F3", "A3", "D4", "F4", "A4" ],
    "Bm7": [ "B2", "F#3", "A3", "D4", "F#4", "A4" ],
    "Bm7b5": [ "B2", "F3", "A3", "D4", "F4", "A4" ],
    "C": [ "C3", "G3", "C4", "E4", "G4", "C5" ],
    "C/E": [ "E2", "C3", "G3", "C4", "E4", "G4" ],
    "C/G": [ "G2", "E3", "G3", "C4", "E4", "G4" ],
    "C7": [ "C3", "G3", "Bb3", "E4", "G4", "Bb4" ],
    "Cadd9": [ "C3", "G3", "C4", "D4", "E4", "G4" ],
    "Cmaj7": [ "C3", "G3", "B3", "E4", "G4", "B4" ],
    "D7": [ "D2", "A2", "F#3", "C4", "D4", "A4" ],
    "D7/F#": [ "F#2", "D3", "A3", "C4", "D4", "A4" ],
    "D/F#": [ "F#2", "D3", "A3", "D4", "F#4", "A4" ],
    "D": [ "D3", "A3", "A3", "D4", "F#4", "A4" ],
    "Dm": [ "D3", "A3", "A3", "D4", "F4", "A4" ],
    "Dm7": [ "D3", "A3", "C4", "D4", "F4", "A4" ],
    "E7": [ "E2", "B2", "G#3", "B3", "D4", "E4" ],
    "E7/G#": [ "G#2", "E3", "B3", "D4", "E4", "G#4" ],
    "Em7": [ "E2", "B2", "G3", "B3", "D4", "G4" ],
    "F": [ "F2", "C3", "A3", "C4", "F4", "A4" ],
    "Fmaj7": [ "F2", "C3", "A3", "C4", "E4", "A4" ],
    "Fm": [ "F2", "C3", "Ab3", "C4", "F4", "Ab4" ],
    "G": [ "G2", "D3", "G3", "B3", "D4", "G4" ],
    "G/B": [ "B2", "G3", "B3", "D4", "G4", "B4" ],
    "G7": [ "G2", "D3", "F3", "B3", "D4", "G4" ],
    "Gm": [ "G2", "D3", "G3", "Bb3", "D4", "G4" ],
    "Gm7": [ "G2", "D3", "F3", "Bb3", "D4", "F4" ]
};

// Una voz por acorde: la plantilla dice qué nota del acorde suena (o "-") y cuántos pasos.
function vozCine(acordes, plantilla) {
    const pasos = plantilla.split(" ").map(t => t.split("/"));
    return acordes.map(a => pasos.map(([i, p]) => `${i === "-" ? "-" : CINE[a][i]}/${p}`).join(" ")).join(" ");
}

function colchon(acordes, pasos, vol) {
    return [ 3, 4, 5 ].map(i => ({
        onda: "cuerdas",
        vol: vol,
        notas: vozCine(acordes, `${i}/${pasos}`)
    }));
}

const VALS_ACORDES = [ "Am", "Am", "Dm7", "G7", "Cmaj7", "Fmaj7", "Bm7b5", "E7", "Am", "Am/G", "F", "D7/F#", "C/G", "E7/G#", "Am", "Am", "F", "G", "Em7", "Am7", "Dm7", "G7", "C", "C7", "F", "G", "E7/G#", "Am", "Bm7b5", "E7", "Am", "Am" ];

const TREN_ACORDES = [ "Bbmaj7", "C", "Am7", "Dm7", "Bbmaj7", "C", "F", "F", "Gm7", "Am7", "Bbmaj7", "C", "Dm7", "Bbmaj7", "C7", "F" ];

const BOSQUE_ACORDES = [ "Dm", "Dm7", "F", "G", "Bbmaj7", "C", "Am7", "Dm", "F", "C", "Gm", "Bbmaj7", "Gm7", "C7", "A7", "Dm" ];

const BICI_ACORDES = [ "G", "D/F#", "Em7", "Bm7", "C", "G/B", "Am7", "D7", "C", "D", "Bm7", "Em7", "C", "D7", "G", "G" ];

const NANA_ACORDES = [ "Cadd9", "G/B", "Am7", "Em7", "F", "C/E", "Dm7", "G7", "Fmaj7", "Fm", "Em7", "Am7", "Dm7", "G7", "Cadd9", "Cadd9" ];

const TEMAS_CINE = {
    radio_vals: {
        bpm: 152,
        loop: true,
        sala: .3,
        voces: [ {
            onda: "piano",
            vol: .1,
            notas: `E5/3 F5/1 E5/2  C5/4 A4/2  D5/3 E5/1 F5/2  B4/6  E5/2 G5/2 B5/2  A5/4 C5/2  D5/3 F5/1 A5/2  G#5/6\n                A5/3 B5/1 C6/2  B5/2 A5/2 E5/2  F5/3 A5/1 C6/2  B5/2 A5/2 F#5/2  G5/3 E5/1 C5/2  B4/2 D5/2 G#5/2  A5/6  -/2 A5/2 B5/2\n                C6/4 A5/2  D6/4 B5/2  B5/2 G5/2 E5/2  C6/6  A5/2 F5/2 D5/2  F5/3 E5/1 D5/2  E5/2 G5/2 C6/2  Bb5/6\n                A5/2 C6/2 F6/2  E6/2 D6/2 B5/2  D6/3 C6/1 B5/2  C6/4 A5/2  F5/2 A5/2 D6/2  B5/2 G#5/2 E5/2  A5/6  -/6`
        }, {
            onda: "piano",
            vol: .075,
            notas: vozCine(VALS_ACORDES, "0/6")
        }, {
            onda: "piano",
            vol: .03,
            notas: vozCine(VALS_ACORDES, "-/2 3/2 3/2")
        }, {
            onda: "piano",
            vol: .03,
            notas: vozCine(VALS_ACORDES, "-/2 4/2 4/2")
        }, ...colchon(VALS_ACORDES, 6, .01) ]
    },
    radio_tren: {
        bpm: 72,
        loop: true,
        sala: .4,
        voces: [ {
            onda: "piano",
            vol: .1,
            notas: `-/2 F5/1 G5/1 A5/3 D5/1  G5/3 F5/1 E5/4  -/2 E5/1 G5/1 C6/3 G5/1  A5/6 -/2\n                -/2 D5/1 F5/1 A5/2 C6/2  Bb5/2 A5/1 G5/1 E5/4  F5/3 G5/1 A5/2 C5/2  F5/6 -/2\n                Bb5/3 A5/1 G5/2 D5/2  C6/3 A5/1 G5/2 E5/2  D6/3 C6/1 A5/2 F5/2  G5/2 A5/2 C6/4\n                D6/2 C6/1 A5/1 F5/4  G5/2 F5/1 D5/1 F5/4  E5/2 G5/2 C5/2 E5/2  F5/8`
        }, {
            onda: "piano",
            vol: .07,
            notas: vozCine(TREN_ACORDES, "0/8")
        }, {
            onda: "piano",
            vol: .032,
            notas: vozCine(TREN_ACORDES, "-/1 1/1 2/1 3/1 4/1 3/1 2/1 3/1")
        }, ...colchon(TREN_ACORDES, 8, .011) ]
    },
    radio_bosque: {
        bpm: 104,
        loop: true,
        sala: .35,
        voces: [ {
            onda: "flauta",
            vol: .07,
            notas: `A5/3 G5/1 F5/1 G5/1 A5/2  D5/6 -/2  F5/1 G5/1 A5/2 C6/2 A5/2  G5/2 B5/2 D5/4\n                D6/3 C6/1 Bb5/2 F5/2  G5/2 E5/2 C5/4  E5/1 G5/1 A5/2 G5/2 E5/2  D5/6 -/2\n                F5/2 A5/2 C6/3 D6/1  C6/2 G5/2 E5/4  Bb5/2 A5/1 G5/1 D5/2 G5/2  F5/4 D5/4\n                G5/2 A5/2 Bb5/2 D6/2  C6/3 Bb5/1 G5/2 E5/2  A5/2 G5/1 E5/1 C#5/2 E5/2  D5/6 -/2`
        }, {
            onda: "piano",
            vol: .07,
            notas: vozCine(BOSQUE_ACORDES, "0/3 1/1 0/2 1/2")
        }, {
            onda: "campanita",
            vol: .028,
            notas: vozCine(BOSQUE_ACORDES, "5/1 -/1 4/1 3/1 -/1 4/1 5/1 -/1")
        }, ...colchon(BOSQUE_ACORDES, 8, .008) ]
    },
    radio_bici: {
        bpm: 126,
        loop: true,
        sala: .25,
        voces: [ {
            onda: "piano",
            vol: .095,
            notas: `D5/1 G5/2 A5/1 B5/2 D6/2  A5/3 F#5/1 D5/4  G5/1 A5/1 B5/2 G5/2 E5/2  F#5/6 D5/2\n                E5/2 G5/2 C6/2 B5/1 A5/1  B5/3 G5/1 D5/4  C5/1 E5/1 A5/2 G5/1 A5/1 C6/2  A5/6 -/2\n                E6/3 D6/1 C6/2 G5/2  D6/3 C6/1 A5/2 F#5/2  B5/2 D6/1 B5/1 F#5/4  G5/1 A5/1 B5/2 E6/4\n                E6/2 D6/1 C6/1 G5/2 C6/2  B5/1 C6/1 A5/2 F#5/2 A5/2  G5/8  -/4 B4/2 C5/2`
        }, {
            onda: "piano",
            vol: .075,
            notas: vozCine(BICI_ACORDES, "0/3 0/1 1/2 0/2")
        }, {
            onda: "piano",
            vol: .032,
            notas: vozCine(BICI_ACORDES, "-/1 3/1 4/1 5/1 -/1 4/1 3/1 4/1")
        }, {
            onda: "flauta",
            vol: .018,
            notas: vozCine(BICI_ACORDES, "5/4 4/4")
        }, ...colchon(BICI_ACORDES, 8, .009) ]
    },
    radio_nana: {
        bpm: 84,
        loop: true,
        sala: .45,
        voces: [ {
            onda: "campanita",
            vol: .085,
            notas: `G5/3 E5/1 G5/2  D6/4 B5/2  C6/3 B5/1 A5/2  G5/6  A5/3 F5/1 A5/2  G5/2 E5/2 C5/2  D5/3 E5/1 F5/2  D5/6\n                A5/2 C6/2 E6/2  D6/3 C6/1 Ab5/2  B5/2 G5/2 E5/2  C6/3 A5/1 E5/2  F5/2 A5/2 D6/2  C6/2 B5/2 G5/2  C6/6  -/6`
        }, {
            onda: "piano",
            vol: .055,
            notas: vozCine(NANA_ACORDES, "0/6")
        }, {
            onda: "campanita",
            vol: .022,
            notas: vozCine(NANA_ACORDES, "-/1 2/1 3/1 4/1 5/1 4/1")
        }, ...colchon(NANA_ACORDES, 6, .01) ]
    }
};

// Canciones chinas originales, en escalas de cinco notas: erhu, guzheng, dizi, pipa, tambores y gong.
const CINCO = {
    A: [ "A2", "E3", "A3", "B3", "E4", "A4" ],
    Ay: [ "A2", "E3", "A3", "C4", "E4", "A4" ],
    B: [ "B2", "F#3", "B3", "D4", "F#4", "B4" ],
    C: [ "C3", "G3", "C4", "D4", "E4", "G4" ],
    D: [ "D3", "A3", "D4", "E4", "F#4", "A4" ],
    Dy: [ "D3", "A3", "D4", "E4", "G4", "A4" ],
    E: [ "E3", "B3", "E4", "F#4", "B4", "E5" ],
    Ey: [ "E3", "B3", "D4", "E4", "G4", "B4" ],
    G: [ "G2", "D3", "G3", "B3", "D4", "G4" ],
    Gy: [ "G2", "D3", "G3", "A3", "D4", "G4" ]
};

function vozChina(acordes, plantilla) {
    const pasos = plantilla.split(" ").map(t => t.split("/"));
    return acordes.map(a => pasos.map(([i, p]) => `${i === "-" ? "-" : CINCO[a][i] || i}/${p}`).join(" ")).join(" ");
}

const repetir = (texto, n) => Array(n).fill(texto).join(" ");

const ERHU_ACORDES = [ "D", "D", "B", "E", "D", "B", "A", "D", "D", "B", "D", "A", "B", "D", "A", "D" ];

const DRAGON_ACORDES = [ "G", "G", "G", "Dy", "G", "Ey", "G", "G", "G", "Ey", "Dy", "G", "G", "Ey", "Dy", "G" ];

const CIRUELO_ACORDES = [ "C", "C", "Ay", "C", "Ay", "Ay", "Gy", "C", "Ay", "Ay", "C", "Gy", "C", "Gy", "Gy", "C" ];

const OPERA_ACORDES = [ "B", "D", "A", "B", "D", "E", "B", "D", "D", "D", "E", "E", "B", "B", "A", "D" ];

const JADE_ACORDES = [ "Ay", "Ay", "Dy", "Ay", "C", "C", "Dy", "Gy", "Ay", "Gy", "C", "Dy", "Ay", "Gy", "C", "Ay" ];

const TEMAS_CHINA = {
    radio_luna: {
        bpm: 60,
        loop: true,
        sala: .5,
        voces: [ {
            onda: "erhu",
            vol: .05,
            notas: `A4/3 B4/1 D5/4  E5/2 D5/1 B4/1 A4/4  F#4/2 A4/2 B4/3 A4/1  E4/8\n                F#4/3 A4/1 B4/2 D5/2  E5/3 F#5/1 E5/1 D5/1 B4/2  A4/2 B4/1 A4/1 F#4/2 E4/2  D4/8\n                A5/4 F#5/2 E5/2  F#5/3 E5/1 D5/2 B4/2  D5/2 E5/1 F#5/1 A5/3 F#5/1  E5/8\n                F#5/2 E5/1 D5/1 B4/3 D5/1  A4/3 B4/1 D5/2 E5/2  B4/2 A4/1 F#4/1 E4/2 F#4/2  D4/8`
        }, {
            onda: "guzheng",
            vol: .034,
            notas: vozChina(ERHU_ACORDES, "0/1 1/1 2/1 3/1 4/1 5/1 4/1 2/1")
        }, {
            onda: "guzheng",
            vol: .02,
            notas: repetir("-/24 -/6 B5/.25 A5/.25 F#5/.25 E5/.25 D5/.25 B4/.25 A4/.25 F#4/.25", 4)
        }, {
            onda: "cuerdas",
            vol: .012,
            notas: vozChina(ERHU_ACORDES, "0/8")
        }, {
            onda: "cuerdas",
            vol: .009,
            notas: vozChina(ERHU_ACORDES, "1/8")
        } ]
    },
    radio_dragon: {
        bpm: 138,
        loop: true,
        sala: .25,
        voces: [ {
            onda: "dizi",
            vol: .05,
            notas: `D5/2 D5/1 E5/1 G5/2 E5/1 D5/1  B4/2 D5/1 B4/1 A4/4  G4/1 A4/1 B4/2 D5/1 E5/1 D5/2  B4/1 A4/1 G4/2 A4/4\n                D5/2 D5/1 E5/1 G5/2 A5/2  B5/2 A5/1 G5/1 E5/4  G5/1 E5/1 D5/2 B4/1 D5/1 A4/2  G4/6 -/2\n                G5/1 G5/1 A5/2 B5/1 A5/1 G5/2  E5/1 G5/1 E5/1 D5/1 E5/4  A5/1 A5/1 B5/2 D6/1 B5/1 A5/2  G5/1 A5/1 G5/1 E5/1 D5/4\n                B4/1 D5/1 E5/2 G5/1 E5/1 D5/2  E5/1 D5/1 B4/1 A4/1 B4/2 D5/2  A4/1 B4/1 D5/1 E5/1 G5/2 A5/2  G5/6 -/2`
        }, {
            onda: "pipa",
            vol: .032,
            notas: vozChina(DRAGON_ACORDES, "2/1 4/.5 4/.5 5/1 4/1 3/1 4/.5 4/.5 5/1 4/1")
        }, {
            onda: "tambor",
            vol: .2,
            notas: repetir("D2/2 D2/1 A2/1 D2/2 A2/1 A2/1  D2/2 D2/1 A2/1 D2/1 A2/.5 A2/.5 A2/1 A2/1", 8)
        }, {
            onda: "madera",
            vol: .03,
            notas: repetir("-/1 A6/1 -/1 A6/1 -/1 A6/1 D6/1 A6/1", 16)
        }, {
            onda: "gong",
            vol: .02,
            notas: repetir("G3/32", 4)
        }, {
            onda: "guzheng",
            vol: .05,
            notas: vozChina(DRAGON_ACORDES, "0/3 0/1 1/2 0/2")
        } ]
    },
    radio_ciruelo: {
        bpm: 84,
        loop: true,
        sala: .4,
        voces: [ {
            onda: "guzheng",
            vol: .07,
            notas: `G4/1 A4/1 C5/2 D5/2 E5/2  G5/3 E5/1 D5/4  E5/1 G5/1 A5/2 G5/1 E5/1 D5/2  C5/6 -/2\n                A4/1 C5/1 D5/2 E5/1 D5/1 C5/2  A4/2 G4/2 A4/4  C5/1 D5/1 E5/1 G5/1 E5/2 D5/2  C5/8\n                A5/3 G5/1 E5/2 G5/2  A5/2 C6/2 A5/1 G5/1 E5/2  G5/1 E5/1 D5/2 C5/1 D5/1 E5/2  D5/6 -/2\n                E5/3 G5/1 A5/2 C6/2  D6/2 C6/1 A5/1 G5/4  E5/1 G5/1 D5/2 E5/1 D5/1 C5/1 A4/1  C5/8`
        }, {
            onda: "guzheng",
            vol: .03,
            notas: vozChina(CIRUELO_ACORDES, "0/1 1/1 2/1 4/1 1/1 2/1 4/1 2/1")
        }, {
            onda: "dizi",
            vol: .018,
            notas: `-/64  E5/8 C6/4 A5/4 G5/8 D5/8  C6/8 A5/4 G5/4 E5/4 D5/4 C5/8`
        }, {
            onda: "campanita",
            vol: .016,
            notas: repetir("-/6 G6/1 E6/1  -/8  -/6 D6/1 A6/1  -/4 C6/1 E6/1 G6/2", 4)
        } ]
    },
    radio_opera: {
        bpm: 116,
        loop: true,
        sala: .2,
        voces: [ {
            onda: "pipa",
            vol: .07,
            notas: `B4/1 D5/1 E5/1 D5/1 B4/1 A4/1 B4/2  D5/1 E5/1 F#5/2 E5/1 D5/1 B4/2  A4/1 B4/1 D5/1 B4/1 A4/1 F#4/1 E4/2  F#4/1 A4/1 B4/6\n                E5/1 F#5/1 A5/2 F#5/1 E5/1 D5/2  E5/1 D5/1 B4/1 D5/1 E5/4  F#5/1 E5/1 D5/1 B4/1 A4/1 B4/1 D5/2  B4/1 A4/1 F#4/1 A4/1 D4/4\n                A5/1 A5/1 B5/1 A5/1 F#5/2 E5/2  F#5/1 F#5/1 A5/1 F#5/1 E5/2 D5/2  E5/1 E5/1 F#5/1 E5/1 D5/1 B4/1 A4/2  B4/1 D5/1 E5/1 F#5/1 E5/4\n                B5/2 A5/1 F#5/1 A5/2 E5/2  F#5/1 E5/1 D5/1 E5/1 B4/4  A4/1 B4/1 D5/1 E5/1 F#5/1 E5/1 D5/1 B4/1  D5/6 -/2`
        }, {
            onda: "erhu",
            vol: .024,
            notas: `B5/4 A5/2 B5/2  D6/2 B5/2 A5/4  A5/4 F#5/2 E5/2  F#5/2 B5/6  E5/2 A5/2 F#5/2 D5/2  E5/2 B5/2 E5/4  F#5/2 D5/2 A5/2 D5/2  B5/2 F#5/2 D5/4\n                A5/2 B5/2 F#5/2 E5/2  F#5/2 A5/2 E5/2 D5/2  E5/2 F#5/2 D5/2 A5/2  B5/2 E5/2 E5/4  B5/4 A5/2 E5/2  F#5/2 D5/2 B5/4  A5/2 D5/2 F#5/2 D5/2  D5/6 -/2`
        }, {
            onda: "pipa",
            vol: .034,
            notas: vozChina(OPERA_ACORDES, "0/2 2/1 2/1 1/2 2/2")
        }, {
            onda: "madera",
            vol: .045,
            notas: repetir("D6/2 A6/1 A6/1 D6/2 A6/2  D6/2 A6/1 A6/1 D6/1 D6/1 A6/.5 A6/.5 A6/1", 8)
        }, {
            onda: "tambor",
            vol: .1,
            notas: repetir("A2/4 A2/4  A2/4 A2/2 D3/1 D3/1", 8)
        }, {
            onda: "gong",
            vol: .014,
            notas: repetir("-/28 B4/2 E4/2", 4)
        } ]
    },
    radio_jade: {
        bpm: 66,
        loop: true,
        sala: .55,
        voces: [ {
            onda: "dizi",
            vol: .045,
            notas: `E4/4 G4/2 A4/2  C5/6 A4/2  D5/3 C5/1 A4/2 G4/2  A4/8  C5/3 D5/1 E5/4  G5/2 E5/2 D5/2 C5/2  D5/2 E5/1 D5/1 C5/2 A4/2  G4/8\n                A5/4 G5/2 E5/2  G5/3 E5/1 D5/4  E5/2 G5/1 E5/1 D5/2 C5/2  D5/8  C5/2 D5/1 C5/1 A4/4  G4/2 A4/2 C5/2 D5/2  E5/3 D5/1 C5/2 G4/2  A4/8`
        }, {
            onda: "guzheng",
            vol: .036,
            notas: vozChina(JADE_ACORDES, "0/2 2/1 4/1 5/2 4/1 2/1")
        }, {
            onda: "campanita",
            vol: .014,
            notas: vozChina(JADE_ACORDES, "-/3 5/1 -/2 4/1 5/1")
        }, {
            onda: "cuerdas",
            vol: .013,
            notas: vozChina(JADE_ACORDES, "0/8")
        }, {
            onda: "cuerdas",
            vol: .009,
            notas: vozChina(JADE_ACORDES, "1/8")
        }, {
            onda: "gong",
            vol: .014,
            notas: repetir("A3/64", 2)
        } ]
    }
};

Object.assign(ESTACIONES_TEMAS, TEMAS_CINE, TEMAS_CHINA);

const PROPUESTA_ACORDES = [ "G", "D", "Em", "C", "G", "D", "C", "D", "Em", "C", "G", "D", "Em", "C", "D", "G" ];

const TEMAS = {
    propuesta: {
        bpm: 76,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .075,
            notas: `D5/2 B4/1 D5/1 G5/3 A5/1  F#5/2 E5/1 D5/1 A4/4  G5/2 F#5/1 E5/1 B4/3 D5/1  E5/2 D5/1 C5/1 G4/4\n                D5/2 B4/1 D5/1 G5/3 B5/1  A5/2 G5/1 F#5/1 E5/2 D5/2  E5/2 G5/2 C6/2 B5/1 A5/1  A5/4 F#5/2 D5/2\n                B5/3 A5/1 G5/2 E5/2  G5/3 F#5/1 E5/2 C5/2  D5/2 G5/2 B5/2 A5/1 G5/1  F#5/4 A5/4\n                G5/2 E5/2 B4/2 E5/2  C6/3 B5/1 A5/2 G5/2  A5/2 D5/2 F#5/2 E5/2  G5/8`
        }, {
            onda: "triangle",
            vol: .16,
            notas: bajo(PROPUESTA_ACORDES)
        }, {
            onda: "pulso12",
            vol: .022,
            notas: arpegio(PROPUESTA_ACORDES)
        } ]
    },
    si: {
        bpm: 132,
        loop: true,
        loopDesde: 8,
        voces: [ {
            onda: "pulso25",
            vol: .08,
            notas: `G4/1 B4/1 D5/1 G5/5\n                G5/1 G5/1 A5/1 B5/1 D6/4  E6/2 D6/1 C6/1 B5/2 A5/2  A5/2 B5/1 A5/1 F#5/2 D5/2  G5/2 B5/2 D6/2 B5/2\n                E6/3 D6/1 B5/2 G5/2  C6/2 A5/2 D6/2 F#5/2  G5/2 D5/2 G5/4  -/8`
        }, {
            onda: "triangle",
            vol: .16,
            notas: `G2/2 G3/2 G2/2 G3/2 ` + [ "G", "C", "D", "G", "Em", "C", "D", "G" ].map(a => {
                const [r, , o] = ACORDES[a];
                return `${r}/1 ${o}/1 ${r}/1 ${o}/1 ${r}/1 ${o}/1 ${r}/1 ${o}/1`;
            }).join(" ")
        }, {
            onda: "pulso12",
            vol: .02,
            notas: `-/8 ` + arpegio([ "G", "C", "D", "G", "Em", "C", "D", "G" ])
        } ]
    },
    busqueda: {
        bpm: 88,
        loop: true,
        voces: [ {
            onda: "pulso12",
            vol: .03,
            notas: arpegio([ "Am", "F", "C", "G", "Am", "F", "C", "G" ])
        }, {
            onda: "triangle",
            vol: .14,
            notas: largas([ "Am", "F", "C", "G", "Am", "F", "C", "G" ])
        }, {
            onda: "sine",
            vol: .07,
            notas: `-/4 E5/2 D5/2  C5/6 -/2  -/4 G5/2 E5/2  D5/8\n                -/4 E5/2 G5/2  A5/6 -/2  G5/2 E5/2 C5/2 E5/2  D5/8`
        } ]
    },
    carta: {
        bpm: 84,
        voces: [ {
            onda: "pulso25",
            vol: .07,
            notas: `A4/2 C5/2 F5/4  E5/2 D5/2 C5/4  D5/2 F5/2 A5/3 G5/1  F5/8`
        }, {
            onda: "triangle",
            vol: .15,
            notas: bajo([ "F", "C", "Dm", "Bb" ])
        } ]
    },
    descubrimiento: {
        bpm: 120,
        voces: [ {
            onda: "pulso25",
            vol: .08,
            notas: `C5/1 E5/1 G5/1 C6/5  A5/2 C6/2 F5/4  G5/2 B5/2 D6/2 B5/2  C6/8`
        }, {
            onda: "triangle",
            vol: .15,
            notas: bajo([ "C", "F", "G", "C" ])
        }, {
            onda: "pulso12",
            vol: .02,
            notas: arpegio([ "C", "F", "G", "C" ])
        } ]
    },
    enamorado: {
        bpm: 96,
        voces: [ {
            onda: "pulso25",
            vol: .075,
            notas: `F#5/2 A5/2 D6/4  C#6/2 B5/2 A5/4  B5/2 G5/2 E5/2 C#5/2  D5/8`
        }, {
            onda: "triangle",
            vol: .15,
            notas: bajo([ "D", "A", "Em", "D" ])
        } ]
    }
};

Object.assign(TEMAS, ESTACIONES_TEMAS);

const B6 = {
    C: [ "C3", "G3" ],
    G: [ "G2", "D3" ],
    F: [ "F2", "C3" ],
    Am: [ "A2", "E3" ],
    Dm: [ "D2", "A2" ],
    E: [ "E2", "B2" ],
    D: [ "D3", "A3" ],
    A: [ "A2", "E3" ],
    Bb: [ "Bb2", "F3" ]
};

function bajo68(acordes) {
    return acordes.map(a => `${B6[a][0]}/3 ${B6[a][1]}/3`).join(" ");
}

function arp68(acordes) {
    return acordes.map(a => {
        const n = ARPEGIOS[a];
        return `${n[0]}/1 ${n[1]}/1 ${n[2]}/1 ${n[1]}/1 ${n[0]}/1 ${n[1]}/1`;
    }).join(" ");
}

function bajoValse(acordes) {
    return acordes.map(a => `${B6[a][0]}/2 ${B6[a][1]}/2 ${B6[a][1]}/2`).join(" ");
}

function tiple(acordes) {
    return acordes.map(a => {
        const n = ARPEGIOS[a];
        return `-/2 ${n[0]}/1 ${n[1]}/1 ${n[0]}/1 ${n[1]}/1`;
    }).join(" ");
}

const PAZ_ACORDES = [ "C", "C", "C", "C", "G", "G", "C", "C", "F", "F", "C", "C", "F", "F", "C", "C", "G", "G", "C", "C", "C", "G", "C", "C" ];

const PAZ_MELODIA = `G5/3 A5/1 G5/2 E5/6  G5/3 A5/1 G5/2 E5/6  D6/4 D6/2 B5/6  C6/4 C6/2 G5/6\n                A5/4 A5/2 C6/3 B5/1 A5/2  G5/3 A5/1 G5/2 E5/6  A5/4 A5/2 C6/3 B5/1 A5/2  G5/3 A5/1 G5/2 E5/6\n                D6/4 D6/2 F6/3 D6/1 B5/2  C6/6 E6/6  C6/3 G5/1 E5/2 G5/3 F5/1 D5/2  C5/6 -/6`;

const AGUINALDO_ACORDES = [ "D", "A", "D", "G", "D", "A", "D", "A", "D", "A", "D", "G", "D", "A", "A", "D" ];

const AGUINALDO_MELODIA = `A4/2 D5/2 F#5/2  E5/3 D5/1 C#5/2  D5/2 F#5/2 A5/2  G5/6\n                F#5/2 E5/2 D5/2  E5/2 F#5/2 G5/2  F#5/3 E5/1 D5/2  A4/6\n                A4/2 D5/2 F#5/2  E5/3 D5/1 C#5/2  D5/2 F#5/2 A5/2  B5/6\n                A5/2 G5/2 F#5/2  E5/2 F#5/2 E5/2  D5/3 C#5/1 E5/2  D5/6`;

const PORRO_ACORDES = [ "F", "Bb", "C", "F", "F", "Bb", "C", "F", "F", "Bb", "F", "C", "Bb", "F", "C", "F" ];

const PORRO_MELODIA = `C5/1 F5/1 A5/2 G5/1 F5/1 C5/2  D5/1 F5/1 Bb5/2 A5/2 G5/2  E5/1 G5/1 C6/2 Bb5/1 G5/1 E5/2  F5/6 -/2\n                A5/1 A5/1 A5/2 G5/1 F5/1 G5/2  Bb5/1 Bb5/1 Bb5/2 A5/1 G5/1 A5/2  C6/2 A5/2 G5/1 F5/1 E5/2  F5/6 C5/2\n                F5/1 A5/1 C6/2 D6/1 C6/1 A5/2  Bb5/1 D6/1 F6/2 D6/1 Bb5/1 G5/2  A5/1 C6/1 F6/2 E6/1 C6/1 G5/2  F5/2 A5/2 C6/2 -/2\n                D6/1 C6/1 Bb5/1 A5/1 G5/2 E5/2  C6/1 Bb5/1 A5/1 G5/1 F5/2 D5/2  C5/2 E5/2 G5/2 Bb5/2  A5/2 F5/2 F5/4`;

const FOGATA_ACORDES = [ "Am", "Am", "Dm", "Am", "Am", "Dm", "E", "Am", "Am", "E", "Am", "Dm", "Dm", "Am", "E", "Am" ];

const FOGATA_MELODIA = `E5/3 A5/3  G5/2 F5/1 E5/3  D5/3 F5/3  E5/6  C5/3 E5/3  A5/2 G5/1 F5/3  E5/3 D5/2 B4/1  A4/6\n                A5/3 C6/3  B5/2 A5/1 G#5/3  A5/3 E5/3  F5/6  D5/3 F5/3  E5/2 D5/1 C5/3  B4/3 E5/2 G#4/1  A4/6`;

const TEMAS_DICIEMBRE = {
    radio_paz: {
        bpm: 76,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: PAZ_MELODIA
        }, {
            onda: "triangle",
            vol: .12,
            notas: bajo68(PAZ_ACORDES)
        }, {
            onda: "pulso12",
            vol: .014,
            notas: arp68(PAZ_ACORDES)
        } ]
    },
    radio_aguinaldo: {
        bpm: 150,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: AGUINALDO_MELODIA
        }, {
            onda: "triangle",
            vol: .12,
            notas: bajoValse(AGUINALDO_ACORDES)
        }, {
            onda: "pulso12",
            vol: .016,
            notas: tiple(AGUINALDO_ACORDES)
        }, {
            onda: "pulso12",
            vol: .004,
            notas: AGUINALDO_ACORDES.map(() => "A7/1 A7/1 -/2 A7/1 -/1").join(" ")
        } ]
    },
    radio_porro: {
        bpm: 116,
        loop: true,
        voces: [ {
            onda: "pulso25",
            vol: .05,
            notas: PORRO_MELODIA
        }, {
            onda: "triangle",
            vol: .13,
            notas: bajoCumbia(PORRO_ACORDES)
        }, {
            onda: "pulso12",
            vol: .016,
            notas: contratiempo(PORRO_ACORDES)
        }, {
            onda: "pulso12",
            vol: .005,
            notas: PORRO_ACORDES.map(() => "A7/1 -/1 A7/1 A7/1 A7/1 -/1 A7/1 A7/1").join(" ")
        } ]
    }
};

const TEMAS_FIESTA = {
    novena: {
        bpm: 66,
        loop: true,
        voces: [ {
            onda: "sine",
            vol: .08,
            notas: PAZ_MELODIA
        }, {
            onda: "triangle",
            vol: .11,
            notas: bajo68(PAZ_ACORDES)
        }, {
            onda: "pulso12",
            vol: .01,
            notas: arp68(PAZ_ACORDES)
        } ]
    },
    aguinaldo: {
        ...TEMAS_DICIEMBRE.radio_aguinaldo,
        bpm: 160
    },
    fogata: {
        bpm: 84,
        loop: true,
        voces: [ {
            onda: "sine",
            vol: .075,
            notas: FOGATA_MELODIA
        }, {
            onda: "triangle",
            vol: .12,
            notas: bajo68(FOGATA_ACORDES)
        }, {
            onda: "pulso12",
            vol: .012,
            notas: arp68(FOGATA_ACORDES)
        } ]
    },
    porro: {
        ...TEMAS_DICIEMBRE.radio_porro,
        bpm: 124
    },
    jingle: {
        bpm: 168,
        voces: [ {
            onda: "pulso25",
            vol: .06,
            notas: "E5/2 E5/2 E5/4 E5/2 E5/2 E5/4 E5/2 G5/2 C5/3 D5/1 E5/8 F5/2 F5/2 F5/3 F5/1 F5/2 E5/2 E5/2 E5/1 E5/1 E5/2 D5/2 D5/2 E5/2 D5/4 G5/4"
        }, {
            onda: "triangle",
            vol: .12,
            notas: "C3/4 G3/4 C3/4 G3/4 C3/4 G3/4 C3/4 G3/4 F3/4 C3/4 C3/4 G3/4 G3/4 D3/4 G3/4 G2/4"
        }, {
            onda: "pulso12",
            vol: .006,
            notas: Array(32).fill("C8/1 E7/1").join(" ")
        } ]
    }
};

// Los peces eternos. 120 por minuto y dos pasos por tiempo: cada paso dura un cuarto de segundo. La cinemática
// (introEterna.js) cuenta con que la explosión sea el paso 24, después de un paso en silencio, y la revelación el 36,
// donde empieza la vuelta.
const SUBE_TAMBOR = "D2/4 D2/4 D2/4 D2/2 D2/2 D2/2  D2/1 D2/1 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5 -/1  D2/2 D2/2 D2/2 D2/1 D2/1 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5 D2/.5";

function temaEterno({ intro, acordes, melodia, canta, pulsa, patron, tambor, arrastre, duo }) {
    const colchones = [ 3, 4, 5 ].map(i => ({
        onda: "cuerdas",
        vol: .02,
        notas: `-/10 ${CINE[acordes[0]][i]}/13 -/1 ${CINE[acordes[0]][i]}/12 ${vozCine(acordes, `${i}/8`)}`
    }));
    return {
        bpm: 120,
        loop: true,
        loopDesde: 36,
        sala: .5,
        voces: [ {
            onda: canta,
            vol: .07,
            notas: `-/36 ${melodia}`
        }, {
            onda: "cuerdas",
            vol: .05,
            notas: `${intro}/23 -/1 ${arrastre} ${vozCine(acordes, "0/8")}`
        }, {
            onda: "tambor",
            vol: .34,
            notas: `${SUBE_TAMBOR} ${repetir(tambor, acordes.length / 2)}`
        }, {
            onda: "gong",
            vol: .05,
            notas: `D3/23 -/1 D3/12 ${repetir("D3/32", acordes.length / 4)}`
        }, {
            onda: pulsa,
            vol: .045,
            notas: `-/36 ${vozCine(acordes, patron)}`
        }, ...duo ? [ {
            onda: duo[0],
            vol: .06,
            notas: `-/36 ${duo[1]}`
        } ] : [], ...colchones ]
    };
}

const TEMAS_ETERNOS = {
    eterno_kunpeng: temaEterno({
        intro: "D2",
        arrastre: "D2/3 E2/3 F2/3 A2/3",
        acordes: [ "Bbmaj7", "C", "Dm", "F", "Bbmaj7", "C", "D", "D" ],
        melodia: "F5/3 A5/1 D6/4  C6/2 G5/2 E5/4  F5/2 A5/2 D6/3 E6/1  C6/6 A5/2  D6/3 C6/1 A5/2 F5/2  G5/2 C6/2 E6/4  F#5/2 A5/2 D6/4  D6/6 -/2",
        canta: "erhu",
        pulsa: "guzheng",
        patron: "0/1 1/1 2/1 3/1 4/1 5/1 4/1 3/1",
        tambor: "D2/3 D2/1 A2/2 D2/2  D2/3 D2/1 A2/1 A2/1 A2/1 A2/1"
    }),
    // a paso de cumbia: la gaita arriba y la tambora empujando el contratiempo
    eterno_yuma: temaEterno({
        intro: "D2",
        arrastre: "D2/3 F2/3 G2/3 A2/3",
        acordes: [ "Dm", "F", "Bbmaj7", "C", "Dm", "F", "C", "D" ],
        melodia: "D5/1 F5/1 A5/2 D6/3 C6/1  A5/2 C6/1 A5/1 G5/2 F5/2  F5/1 G5/1 A5/2 C6/2 D6/2  E6/6 C6/2  F6/2 E6/1 D6/1 C6/2 D6/2  A5/2 C6/2 F5/4  G5/1 A5/1 C6/2 E6/2 G6/2  F#6/6 -/2",
        canta: "flauta",
        pulsa: "madera",
        patron: "-/1 3/1 4/1 5/1 -/1 4/1 5/1 3/1",
        tambor: "D2/1 A2/1 A2/.5 A2/.5 D2/1 D2/1 A2/1 A2/1 A2/1  D2/1 A2/1 A2/.5 A2/.5 D2/1 D2/1 A2/.5 A2/.5 A2/1 A2/1"
    }),
    // el bosque despierta gota a gota: la dizi arriba, el guzheng cayendo como lluvia y un paso de ciervo en el tambor
    eterno_fuzhu: temaEterno({
        intro: "D2",
        arrastre: "D2/3 G2/3 A2/3 C3/3",
        acordes: [ "F", "C", "Dm", "Bbmaj7", "F", "C", "Bbmaj7", "D" ],
        melodia: "A5/2 C6/1 F6/3 E6/1 C6/1  G5/2 C6/2 E6/4  F6/1 E6/1 D6/2 A5/2 F5/2  D6/3 C6/1 A5/4  C6/2 F6/2 A6/3 G6/1  E6/2 G6/2 C6/4  D6/1 F6/1 A6/2 F6/2 D6/2  F#6/6 -/2",
        canta: "dizi",
        pulsa: "guzheng",
        patron: "5/1 4/1 3/1 2/1 4/1 3/1 2/1 1/1",
        tambor: "D2/2 A2/.5 A2/.5 A2/1 D2/2 A2/1 A2/1  D2/2 A2/.5 A2/.5 A2/1 D2/1 A2/1 A2/.5 A2/.5 A2/1"
    }),
    // una vela en la oscuridad: el erhu solo, la pipa como chispas, y el día entra con el tambor grande
    eterno_zhulong: temaEterno({
        intro: "D2",
        arrastre: "D2/3 F2/3 A2/3 D3/3",
        acordes: [ "Dm", "Bbmaj7", "C", "Dm", "F", "C", "Bbmaj7", "D" ],
        melodia: "D5/4 A5/3 G5/1  F5/2 D5/2 F5/4  G5/2 E5/2 C5/2 G5/2  A5/6 C6/2  D6/4 C6/2 A5/2  G5/3 A5/1 C6/4  D6/2 F6/2 E6/2 D6/2  F#6/6 -/2",
        canta: "erhu",
        pulsa: "pipa",
        patron: "0/1 3/.5 3/.5 4/1 3/1 5/1 4/.5 4/.5 3/1 2/1",
        tambor: "D2/3 D2/1 D2/2 A2/1 A2/1  D2/3 D2/1 D2/1 A2/.5 A2/.5 A2/1 A2/1"
    }),
    // dos voces que se persiguen: el erhu es la noche, la dizi es el día, y al final cantan juntas
    eterno_yinyang: temaEterno({
        intro: "D2",
        arrastre: "D2/3 A2/3 C3/3 D3/3",
        acordes: [ "Dm", "Bbmaj7", "F", "C", "Bbmaj7", "C", "Dm", "D" ],
        melodia: "D5/3 F5/1 A5/3 G5/1  F5/6 -/2  A5/3 C6/1 A5/2 F5/2  G5/6 -/2  D5/2 F5/2 A5/2 D6/2  C6/3 D6/1 E6/4  F6/3 E6/1 D6/2 A5/2  D6/6 -/2",
        canta: "erhu",
        duo: [ "dizi", "-/6 A5/1 C6/1  D6/3 F6/1 D6/2 A5/2  C6/6 D6/1 F6/1  E6/3 G6/1 E6/2 C6/2  F6/2 D6/2 F6/2 A6/2  G6/3 F6/1 G6/4  A6/3 G6/1 F6/2 D6/2  F#6/6 -/2" ],
        pulsa: "guzheng",
        patron: "0/1 2/1 3/1 4/1 5/1 4/1 3/1 2/1",
        tambor: "D2/2 A2/1 D2/1 A2/2 D2/1 A2/1  D2/2 A2/1 D2/1 A2/1 A2/.5 A2/.5 D2/1 A2/1"
    })
};

Object.assign(TEMAS, TEMAS_DICIEMBRE, TEMAS_FIESTA, TEMAS_ETERNOS);

const ondasPulso = {};

function ondaPulso(c, ciclo) {
    const clave = String(ciclo);
    if (ondasPulso[clave]) return ondasPulso[clave];
    const n = 32;
    const real = new Float32Array(n);
    const imag = new Float32Array(n);
    for (let k = 1; k < n; k++) imag[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * ciclo);
    ondasPulso[clave] = c.createPeriodicWave(real, imag);
    return ondasPulso[clave];
}

// Instrumentos suaves: armónicos propios, ataque y cola. `suena` es lo mínimo que resuena al soltar la nota.
const INSTRUMENTOS = {
    piano: {
        armonicos: [ 1, .42, .2, .1, .05, .03 ],
        ataque: .006,
        suena: 1.5
    },
    campanita: {
        armonicos: [ 1, .04, .05, .22, .02, .03 ],
        ataque: .003,
        suena: 1.3
    },
    flauta: {
        armonicos: [ 1, .16, .06, .02 ],
        ataque: .07,
        vibrato: 7
    },
    cuerdas: {
        armonicos: [ 1, .5, .3, .18, .11, .07, .04 ],
        ataque: .3,
        cola: .45,
        coro: 6
    },
    guzheng: {
        armonicos: [ 1, .7, .46, .3, .2, .14, .09, .05 ],
        ataque: .004,
        suena: 1.7,
        desliz: -45
    },
    pipa: {
        armonicos: [ 1, .8, .62, .36, .3, .18, .12, .08 ],
        ataque: .003,
        suena: .5
    },
    erhu: {
        armonicos: [ 1, .62, .5, .3, .24, .12, .08, .05 ],
        ataque: .09,
        cola: .16,
        vibrato: 22,
        desliz: -130
    },
    dizi: {
        armonicos: [ 1, .34, .3, .1, .09, .03 ],
        ataque: .035,
        vibrato: 12,
        desliz: -60
    },
    tambor: {
        armonicos: [ 1, .22, .06 ],
        ataque: .003,
        suena: .5,
        cae: 1900
    },
    madera: {
        armonicos: [ 1, .1, .4 ],
        ataque: .002,
        suena: .09
    },
    gong: {
        armonicos: [ 1, .2 ],
        ataque: .02,
        suena: 3.2,
        parciales: [ 1, 1.48, 2.09, 2.77, 3.61 ]
    }
};

function ondaInstrumento(c, nombre) {
    if (ondasPulso[nombre]) return ondasPulso[nombre];
    const imag = new Float32Array([ 0, ...INSTRUMENTOS[nombre].armonicos ]);
    ondasPulso[nombre] = c.createPeriodicWave(new Float32Array(imag.length), imag);
    return ondasPulso[nombre];
}

function tocarInstrumento(c, destino, voz, frec, inicio, dur) {
    const ins = INSTRUMENTOS[voz.onda];
    const g = c.createGain();
    g.gain.setValueAtTime(1e-4, inicio);
    let fin;
    if (ins.suena) {
        // Cuerda golpeada: cae desde el primer instante, y las graves duran más.
        fin = inicio + Math.max(dur, ins.suena) * (frec < 200 ? 1.4 : 1);
        g.gain.exponentialRampToValueAtTime(voz.vol, inicio + ins.ataque);
        g.gain.exponentialRampToValueAtTime(1e-4, fin);
    } else {
        const ataque = Math.min(ins.ataque, dur * .4);
        const cola = ins.cola || .12;
        fin = inicio + dur + cola;
        g.gain.linearRampToValueAtTime(voz.vol, inicio + ataque);
        g.gain.setValueAtTime(voz.vol, inicio + dur * .85);
        g.gain.linearRampToValueAtTime(1e-4, fin);
    }
    g.connect(destino);
    const afinaciones = ins.parciales ? ins.parciales.map(p => 1200 * Math.log2(p)) : ins.coro ? [ -ins.coro, ins.coro ] : [ 0 ];
    for (const d of afinaciones) {
        const osc = c.createOscillator();
        osc.setPeriodicWave(ondaInstrumento(c, voz.onda));
        osc.frequency.setValueAtTime(frec, inicio);
        // La nota entra resbalando: hacia arriba en las cuerdas chinas, hacia abajo en el parche del tambor.
        const entra = ins.cae || (dur > .2 ? ins.desliz : 0) || 0;
        osc.detune.setValueAtTime(d + entra, inicio);
        if (entra) osc.detune.linearRampToValueAtTime(d, inicio + (ins.cae ? .05 : .09));
        if (ins.vibrato && dur > .35) {
            const lfo = c.createOscillator();
            const hondo = c.createGain();
            lfo.frequency.setValueAtTime(5.2, inicio);
            hondo.gain.setValueAtTime(0, inicio + .18);
            hondo.gain.linearRampToValueAtTime(ins.vibrato, inicio + .5);
            lfo.connect(hondo);
            hondo.connect(osc.detune);
            lfo.start(inicio);
            lfo.stop(fin + .02);
        }
        osc.connect(g);
        osc.start(inicio);
        osc.stop(fin + .02);
    }
}

let ecoSala = null;

// La salida de un tema. Los que tienen `sala` suenan además con la reverberación de un cuarto de madera.
export function conectarSalida(c, maestro, escena) {
    maestro.connect(c.destination);
    const tema = TEMAS[escena];
    if (!tema || !tema.sala) return;
    if (!ecoSala || ecoSala.sampleRate !== c.sampleRate) {
        const n = Math.floor(c.sampleRate * 1.8);
        ecoSala = c.createBuffer(2, n, c.sampleRate);
        for (let canal = 0; canal < 2; canal++) {
            const datos = ecoSala.getChannelData(canal);
            let suave = 0;
            for (let i = 0; i < n; i++) {
                suave += (Math.random() * 2 - 1 - suave) * .35;
                datos[i] = suave * Math.pow(1 - i / n, 3);
            }
        }
    }
    const sala = c.createConvolver();
    const nivel = c.createGain();
    sala.buffer = ecoSala;
    nivel.gain.value = tema.sala;
    maestro.connect(sala).connect(nivel).connect(c.destination);
}

let actual = null;

function tocarNota(c, destino, voz, frec, inicio, dur) {
    if (INSTRUMENTOS[voz.onda]) {
        tocarInstrumento(c, destino, voz, frec, inicio, dur);
        return;
    }
    const osc = c.createOscillator();
    const g = c.createGain();
    if (voz.onda === "pulso25") osc.setPeriodicWave(ondaPulso(c, .25)); else if (voz.onda === "pulso12") osc.setPeriodicWave(ondaPulso(c, .125)); else osc.type = voz.onda;
    osc.frequency.setValueAtTime(frec, inicio);
    const sosten = Math.max(.03, dur * .88);
    g.gain.setValueAtTime(1e-4, inicio);
    g.gain.exponentialRampToValueAtTime(voz.vol, inicio + .012);
    g.gain.setValueAtTime(voz.vol, inicio + sosten * .6);
    g.gain.exponentialRampToValueAtTime(1e-4, inicio + sosten);
    osc.connect(g);
    g.connect(destino);
    osc.start(inicio);
    osc.stop(inicio + sosten + .02);
}

function tocarTema(c, tema, maestro, alTerminar, t0Forzado = null, desdePaso = 0) {
    const paso = 60 / tema.bpm / 2;
    const eventos = [];
    let largo = 0;
    for (const voz of tema.voces) {
        let pos = 0;
        for (const n of parsear(voz.notas)) {
            if (n.frec) eventos.push({
                inicio: pos,
                pasos: n.pasos,
                frec: n.frec,
                voz: voz
            });
            pos += n.pasos;
        }
        largo = Math.max(largo, pos);
    }
    eventos.sort((x, y) => x.inicio - y.inicio);
    const loopDesde = tema.loopDesde || 0;
    const primerEventoLoop = Math.max(0, eventos.findIndex(e => e.inicio >= loopDesde));
    const t0 = t0Forzado !== null ? t0Forzado : c.currentTime + .08;
    let base = 0;
    let k = 0;
    if (desdePaso > 0) {
        k = eventos.findIndex(e => e.inicio >= desdePaso - 1e-6);
        if (k < 0) k = eventos.length;
    }
    let vivo = true;
    const tick = () => {
        if (!vivo) return;
        const horizonte = c.currentTime + .25;
        while (vivo) {
            if (k >= eventos.length) {
                if (!tema.loop) {
                    vivo = false;
                    clearInterval(intervalo);
                    const fin = t0 + (base + largo) * paso;
                    setTimeout(() => alTerminar && alTerminar(), Math.max(0, (fin - c.currentTime) * 1e3) + 300);
                    return;
                }
                base += largo - loopDesde;
                k = primerEventoLoop;
            }
            const e = eventos[k];
            const cuando = t0 + (base + e.inicio) * paso;
            if (cuando > horizonte) break;
            tocarNota(c, maestro, e.voz, e.frec, cuando, e.pasos * paso);
            k++;
        }
    };
    const intervalo = setInterval(tick, 40);
    tick();
    return () => {
        vivo = false;
        clearInterval(intervalo);
    };
}

const buffers = {};

const esPropia = escena => ESTACIONES_PROPIAS.some(e => e && e.archivo === escena);

async function cargarClip(c, escena) {
    if (!MUSICA_CLIPS.includes(escena) && !esPropia(escena)) return null;
    if (buffers[escena] !== undefined) return buffers[escena];
    try {
        const r = await fetch(arte(`musica/${escena}.mp3`));
        if (!r.ok) throw new Error(String(r.status));
        const datos = await r.arrayBuffer();
        buffers[escena] = await new Promise((ok, mal) => c.decodeAudioData(datos, ok, mal));
    } catch (e) {
        buffers[escena] = null;
    }
    return buffers[escena];
}

export function precargar(escena) {
    const c = contexto();
    if (c) cargarClip(c, escena);
}

const LOOPEA = new Set([ "propuesta", "si", "busqueda", ...Object.keys(ESTACIONES_TEMAS), ...Object.keys(TEMAS_DICIEMBRE), "novena", "aguinaldo", "fogata", "porro" ]);

const VOLUMEN = {
    radio_te: .55,
    radio_lago: .5,
    radio_lluvia: .6,
    radio_noche: .5,
    radio_cumbia: .5,
    radio_vals: .65,
    radio_tren: .75,
    radio_bosque: .55,
    radio_bici: .5,
    radio_nana: .85,
    radio_luna: .8,
    radio_dragon: .35,
    radio_ciruelo: 1,
    radio_opera: .6,
    radio_jade: .72,
    eterno_kunpeng: .32,
    eterno_yuma: .3,
    eterno_yinyang: .3,
    eterno_fuzhu: .3,
    eterno_zhulong: .3,
    radio_paz: .55,
    radio_aguinaldo: .5,
    radio_porro: .5,
    novena: .6,
    aguinaldo: .45,
    fogata: .55,
    porro: .5,
    jingle: .5
};

const VOLUMEN_PROPIA = .45;

const CLAVE_ESTACION = "baozi_estacion";

const NOMBRES_ESTACIONES = [ {
    id: "radio_te",
    nombre: "Tea House"
}, {
    id: "radio_lago",
    nombre: "West Lake Walk"
}, {
    id: "radio_lluvia",
    nombre: "Rainy Day"
}, {
    id: "radio_noche",
    nombre: "Night Market"
}, {
    id: "radio_cumbia",
    nombre: "Radio Cumbia"
}, {
    id: "radio_vals",
    nombre: "Wind-Up Waltz"
}, {
    id: "radio_tren",
    nombre: "The Quiet Train"
}, {
    id: "radio_bosque",
    nombre: "Whispering Woods"
}, {
    id: "radio_bici",
    nombre: "Seaside Bicycle"
}, {
    id: "radio_nana",
    nombre: "Lantern Lullaby"
}, {
    id: "radio_luna",
    nombre: "Moonlit Erhu"
}, {
    id: "radio_dragon",
    nombre: "Dragon Boat Drums"
}, {
    id: "radio_ciruelo",
    nombre: "Plum Courtyard"
}, {
    id: "radio_opera",
    nombre: "Opera Teahouse"
}, {
    id: "radio_jade",
    nombre: "Jade Mountain Mist"
} ];

export function estacionesDeTemporada(f = new Date) {
    const k = (f.getMonth() + 1) * 100 + f.getDate();
    const navidad = esTemporadaNavidad(f);
    const fin = k >= 1226 || k <= 101;
    return [ ...fin ? [ {
        id: "radio_porro",
        nombre: "New Year's Porro"
    } ] : [], ...navidad ? [ {
        id: "radio_paz",
        nombre: "Noche de Paz"
    }, {
        id: "radio_aguinaldo",
        nombre: "Aguinaldo Radio"
    } ] : [] ];
}

export function estaciones() {
    const propias = ESTACIONES_PROPIAS.filter(e => e && e.archivo).map(e => ({
        id: e.archivo,
        nombre: e.nombre || "Our song",
        propia: true
    }));
    return [ ...estacionesDeTemporada(), ...NOMBRES_ESTACIONES, ...propias ];
}

export function ponerEstacionDeTemporada(f = new Date) {
    // Fuera de fecha las estaciones quedan en la radio, pero no cambian la que estaba puesta.
    const lista = esNavidadEnCalendario(f) ? estacionesDeTemporada(f) : [];
    if (!lista.length) return null;
    const clave = `baozi_estacion_temporada_${f.getMonth() === 0 ? f.getFullYear() - 1 : f.getFullYear()}_${lista[0].id}`;
    try {
        if (localStorage.getItem(clave)) return null;
        localStorage.setItem(clave, "1");
        if (localStorage.getItem(CLAVE_ESTACION) === "off") return null;
        localStorage.setItem(CLAVE_ESTACION, lista[0].id);
    } catch (e) {
        return null;
    }
    return lista[0];
}

export const esEstacion = escena => !!escena && estaciones().some(e => e.id === escena);

export function estacionActual() {
    let id = null;
    try {
        id = localStorage.getItem(CLAVE_ESTACION);
    } catch (e) {
        id = null;
    }
    if (id === "off") return null;
    const lista = estaciones();
    return lista.find(e => e.id === id) || (esNavidadEnCalendario() ? lista[0] : NOMBRES_ESTACIONES[0]);
}

export function siguienteEstacion() {
    const lista = estaciones();
    const act = estacionActual();
    const i = act ? lista.findIndex(e => e.id === act.id) : -1;
    const nueva = act && i === lista.length - 1 ? null : lista[i + 1] || lista[0];
    try {
        localStorage.setItem(CLAVE_ESTACION, nueva ? nueva.id : "off");
    } catch (e) {}
    return nueva;
}

export function numeroDeEstacion(est) {
    const lista = estaciones();
    const i = est ? lista.findIndex(e => e.id === est.id) : -1;
    return i < 0 ? "" : `${i + 1}/${lista.length}`;
}

export async function tocar(escena, opts = {}) {
    if (actual && actual.escena === escena) return;
    detener(.5);
    if (!sonidoHabilitado() && !opts.forzar) return;
    const c = contexto();
    if (!c) return;
    if (c.state !== "running") c.resume().catch(() => {});
    const vol = esPropia(escena) ? VOLUMEN_PROPIA : (TEMAS[escena] && !MUSICA_CLIPS.includes(escena) ? 1.8 : 1) * (VOLUMEN[escena] || 1);
    const maestro = c.createGain();
    maestro.gain.value = opts.fadeIn ? 1e-4 : vol;
    conectarSalida(c, maestro, escena);
    const registro = {
        escena: escena,
        maestro: maestro,
        cortar: null
    };
    actual = registro;
    const buffer = await cargarClip(c, escena);
    if (actual !== registro) return;
    const alTerminar = () => {
        if (actual === registro) actual = null;
    };
    if (buffer) {
        const fuente = c.createBufferSource();
        fuente.buffer = buffer;
        fuente.loop = LOOPEA.has(escena) || esPropia(escena);
        fuente.connect(maestro);
        fuente.onended = alTerminar;
        fuente.start();
        registro.cortar = () => {
            try {
                fuente.stop();
            } catch (e) {}
        };
    } else if (TEMAS[escena]) {
        registro.cortar = tocarTema(c, TEMAS[escena], maestro, alTerminar);
    }
    if (opts.fadeIn && (buffer || TEMAS[escena])) {
        const t = c.currentTime;
        maestro.gain.cancelScheduledValues(t);
        maestro.gain.setValueAtTime(1e-4, t);
        maestro.gain.linearRampToValueAtTime(vol, t + opts.fadeIn);
    }
}

export function detener(fundido = .6) {
    if (!actual) return;
    const {maestro: maestro, cortar: cortar} = actual;
    actual = null;
    const c = contexto();
    try {
        const t = c.currentTime;
        maestro.gain.cancelScheduledValues(t);
        maestro.gain.setValueAtTime(maestro.gain.value, t);
        maestro.gain.linearRampToValueAtTime(1e-4, t + fundido);
    } catch (e) {}
    setTimeout(() => {
        if (cortar) cortar();
        try {
            maestro.disconnect();
        } catch (e) {}
    }, fundido * 1e3 + 60);
}

export function escenaSonando() {
    return actual ? actual.escena : null;
}

export const ESCENAS_MUSICA = Object.keys(TEMAS);

export function estacionesParaJugar() {
    return NOMBRES_ESTACIONES.filter(e => ESTACIONES_TEMAS[e.id]);
}

export function melodiaDe(escena) {
    const tema = ESTACIONES_TEMAS[escena];
    if (!tema) return null;
    const melodia = [];
    let pos = 0;
    for (const n of parsear(tema.voces[0].notas)) {
        if (n.frec) melodia.push({
            inicio: pos,
            pasos: n.pasos,
            frec: n.frec
        });
        pos += n.pasos;
    }
    const largo = Math.max(...tema.voces.map(v => parsear(v.notas).reduce((a, n) => a + n.pasos, 0)));
    const acompanamiento = [];
    tema.voces.slice(1).forEach((v, i) => {
        let p = 0;
        for (const n of parsear(v.notas)) {
            if (n.frec) acompanamiento.push({
                inicio: p,
                pasos: n.pasos,
                frec: n.frec,
                voz: i + 1
            });
            p += n.pasos;
        }
    });
    acompanamiento.sort((a, b) => a.inicio - b.inicio || a.voz - b.voz);
    return {
        melodia: melodia,
        acompanamiento: acompanamiento,
        largo: largo,
        paso: 60 / tema.bpm / 2,
        bpm: tema.bpm
    };
}

export function tocarParaJuego(escena, {adelanto: adelanto = 2} = {}) {
    const m = melodiaDe(escena);
    if (!m) return null;
    detener(.2);
    const c = contexto();
    const conAudio = !!c && sonidoHabilitado();
    const base = {
        paso: m.paso,
        melodia: m.melodia,
        acompanamiento: m.acompanamiento,
        duracion: m.largo * m.paso,
        conAudio: conAudio
    };
    const pagina = () => performance.now() / 1e3;
    let fuente = conAudio ? () => c.currentTime : pagina;
    let corrido = 0;
    let pausaEn = null;
    const reloj = () => pausaEn !== null ? pausaEn : fuente() - corrido;
    if (!conAudio) {
        return {
            ...base,
            reloj: reloj,
            t0: pagina() + adelanto,
            latencia: 0,
            detener: () => {},
            pausar: () => {
                if (pausaEn === null) pausaEn = reloj();
            },
            seguir: async () => {
                if (pausaEn !== null) corrido = fuente() - pausaEn;
                pausaEn = null;
                return true;
            }
        };
    }
    if (c.state !== "running") c.resume().catch(() => {});
    const t0 = c.currentTime + adelanto;
    const tema = {
        ...ESTACIONES_TEMAS[escena],
        loop: false
    };
    let registro = null;
    const sonar = desde => {
        const maestro = c.createGain();
        maestro.gain.value = 1.8 * (VOLUMEN[escena] || 1);
        conectarSalida(c, maestro, escena);
        const parar = tocarTema(c, tema, maestro, null, t0 + corrido, Math.max(0, (desde - t0) / m.paso));
        registro = {
            escena: `juego_${escena}`,
            maestro: maestro,
            cortar: parar
        };
        actual = registro;
    };
    const callar = fundido => {
        if (!registro) return;
        if (actual === registro) detener(fundido); else registro.cortar();
        registro = null;
    };
    sonar(t0);
    const leerLatencia = () => Number.isFinite(c.outputLatency) ? c.outputLatency : Number.isFinite(c.baseLatency) ? c.baseLatency : 0;
    let latencia = null;
    return {
        ...base,
        reloj: reloj,
        t0: t0,
        get latencia() {
            if (latencia !== null) return latencia;
            const l = leerLatencia();
            if (reloj() >= t0) latencia = l;
            return l;
        },
        detener: () => callar(.3),
        pausar: () => {
            if (pausaEn !== null) return;
            pausaEn = reloj();
            callar(.05);
        },
        seguir: async () => {
            if (pausaEn === null) return fuente !== pagina;
            if (fuente !== pagina && c.state !== "running") {
                try {
                    await Promise.race([ c.resume(), new Promise(r => setTimeout(r, 1200)) ]);
                } catch (e) {}
            }
            const desde = pausaEn;
            if (fuente !== pagina && c.state !== "running") fuente = pagina;
            if (fuente === pagina) {
                corrido = fuente() - desde;
                pausaEn = null;
                return false;
            }
            corrido = fuente() + .12 - desde;
            pausaEn = null;
            sonar(desde);
            return true;
        }
    };
}

export function metronomo({bpm: bpm = 80, golpes: golpes = 20, adelanto: adelanto = .8} = {}) {
    const c = contexto();
    if (!c || !sonidoHabilitado()) return null;
    detener(.2);
    if (c.state !== "running") c.resume().catch(() => {});
    const maestro = c.createGain();
    maestro.gain.value = .9;
    maestro.connect(c.destination);
    const t0 = c.currentTime + adelanto;
    const tiempos = [];
    const osciladores = [];
    for (let i = 0; i < golpes; i++) {
        const t = t0 + i * 60 / bpm;
        tiempos.push(t);
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "square";
        o.frequency.value = i % 4 === 0 ? 1320 : 880;
        g.gain.setValueAtTime(1e-4, t);
        g.gain.exponentialRampToValueAtTime(.35, t + .003);
        g.gain.exponentialRampToValueAtTime(1e-4, t + .06);
        o.connect(g).connect(maestro);
        o.start(t);
        o.stop(t + .08);
        osciladores.push(o);
    }
    return {
        reloj: () => c.currentTime,
        tiempos: tiempos,
        detener: () => {
            for (const o of osciladores) {
                try {
                    o.stop();
                } catch (e) {}
            }
            try {
                maestro.disconnect();
            } catch (e) {}
        }
    };
}

export function _duracionesDeVoces() {
    const r = {};
    for (const [k, t] of Object.entries(TEMAS)) {
        r[k] = t.voces.map(v => parsear(v.notas).reduce((a, n) => a + n.pasos, 0));
        r[k].notasInvalidas = t.voces.flatMap(v => v.notas.trim().split(/\s+/).filter(tok => !tok.startsWith("-") && !frecuencia(tok.split("/")[0])));
    }
    return r;
}

export function agendarCompleto(c, escena, destino, vueltas = 1) {
    const tema = TEMAS[escena];
    if (!tema) return 0;
    const paso = 60 / tema.bpm / 2;
    let t = .05;
    let largo = 0;
    for (let v = 0; v < vueltas; v++) {
        for (const voz of tema.voces) {
            let pos = 0;
            for (const n of parsear(voz.notas)) {
                if (n.frec) tocarNota(c, destino, voz, n.frec, t + pos * paso, n.pasos * paso);
                pos += n.pasos;
            }
            largo = Math.max(largo, pos);
        }
        t += largo * paso;
    }
    return t;
}