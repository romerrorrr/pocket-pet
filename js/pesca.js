import * as E from "./fiesta_escena.js";

import { PECES_V130, NOTAS_V130 } from "./pecesNuevos.js";

import { PECES_SEMANALES, PECES_HD_SEMANALES, NOTAS_PECES_SEMANALES } from "./semanal.js";

import { PECES_2027 } from "./calendario2027.js";

import { PECES_MATCHA, NOTAS_MATCHA } from "./pecesMatcha.js";

import { CUADROS_ETERNOS } from "./cuadrosEternos.js";
import { escenaMariposas, prologoMariposas } from "./prologoMariposas.js";
import { ETERNOS, cieloEterno, avisoEterno, saltoEterno, cinematicaEterna } from "./pescaEterna.js";

import { HTML_VOLVER, cablearVolver, crearPausa, blindarToques } from "./juegoComun.js";

const DURACION_MS = 8e4;

const CLAVE_RECORD = "baozi_record_pesca_";

const CLAVE_DIFICULTAD = "baozi_dificultad_pesca";

const CLAVE_LUGAR = "baozi_lugar_pesca";

const MW = 360;

const MH = 160;

export const DIFICULTADES_PESCA = {
    easy: {
        nombre: "EASY",
        ventana: 1200,
        tension: .7,
        recoge: 1.15,
        red: .33,
        anillo: 1.4
    },
    normal: {
        nombre: "NORMAL",
        ventana: 900,
        tension: 1,
        recoge: 1,
        red: .27,
        anillo: 1.15
    },
    hard: {
        nombre: "HARD",
        ventana: 650,
        tension: 1.15,
        recoge: .95,
        red: .22,
        anillo: .9
    }
};

export const LUGARES_PESCA = {
    lago: {
        nombre: "West Lake",
        sub: "Hangzhou",
        fondo: ""
    },
    matcha: {
        nombre: "Matcha Lake",
        sub: "Hangzhou",
        fondo: "matcha_"
    },
    rio: {
        nombre: "Río Magdalena",
        sub: "Colombia",
        fondo: "rio_"
    }
};

export const ORDEN_LUGARES = Object.keys(LUGARES_PESCA);

export const fondoPesca = (lugar, momento) => `pesca/fondo_${(LUGARES_PESCA[lugar] || LUGARES_PESCA.lago).fondo}${momento}.png`;

export const CANAS = {
    bambu: {
        nombre: "Bamboo rod",
        linea: 1,
        carrete: 1,
        suerte: 1
    },
    cana_fibra: {
        nombre: "Fiberglass rod",
        linea: 1.25,
        carrete: 1.12,
        suerte: 1.2
    },
    cana_carbono: {
        nombre: "Carbon rod",
        linea: 1.5,
        carrete: 1.25,
        suerte: 1.45
    },
    cana_oro: {
        nombre: "Golden rod",
        linea: 1.8,
        carrete: 1.4,
        suerte: 1.8
    },
    cana_jade: {
        nombre: "Jade rod",
        linea: 1.8,
        carrete: 1.4,
        suerte: 1.8,
        suerteEspecial: 1.15
    },
    cana_eterna: {
        nombre: "Eternal rod",
        linea: 1.8,
        carrete: 1.4,
        suerte: 1.8,
        suerteEspecial: 1.15,
        suerteEterna: 1.5
    }
};

export const ORDEN_CANAS = [ "bambu", "cana_fibra", "cana_carbono", "cana_oro", "cana_jade", "cana_eterna" ];

export const PECES = [ {
    id: "carpa",
    nombre: "Carp",
    lugar: "lago",
    puntos: 1,
    peso: 45,
    rareza: 1,
    cm: [ 25, 60 ],
    fuerza: .35,
    estilo: "tranquilo"
}, {
    id: "dorado",
    nombre: "Goldfish",
    lugar: "lago",
    puntos: 2,
    peso: 25,
    rareza: 1,
    cm: [ 8, 20 ],
    fuerza: .2,
    estilo: "nervioso"
}, {
    id: "koi",
    nombre: "Koi",
    lugar: "lago",
    puntos: 4,
    peso: 10,
    rareza: 2,
    cm: [ 30, 70 ],
    fuerza: .45,
    estilo: "tranquilo"
}, {
    id: "koi_dorado",
    nombre: "Golden koi",
    lugar: "lago",
    puntos: 10,
    peso: 3,
    rareza: 4,
    cm: [ 40, 80 ],
    fuerza: .6,
    estilo: "tirones"
}, {
    id: "sandalia",
    nombre: "An old sandal…",
    lugar: "lago",
    puntos: 0,
    peso: 8,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "hoja",
    nombre: "A lotus leaf…",
    lugar: "lago",
    puntos: 0,
    peso: 9,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "camaron",
    nombre: "Longjing shrimp",
    lugar: "lago",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 4, 9 ],
    fuerza: .15,
    estilo: "nervioso"
}, {
    id: "mandarin",
    nombre: "Mandarin fish",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 20, 45 ],
    fuerza: .5,
    estilo: "tirones"
}, {
    id: "cangrejo",
    nombre: "Hairy crab",
    lugar: "lago",
    puntos: 3,
    peso: 8,
    rareza: 2,
    cm: [ 6, 12 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "tortuga",
    nombre: "Turtle",
    lugar: "lago",
    puntos: 5,
    peso: 5,
    rareza: 3,
    cm: [ 15, 30 ],
    fuerza: .55,
    estilo: "pesado"
}, {
    id: "bagre",
    nombre: "Catfish",
    lugar: "lago",
    puntos: 3,
    peso: 12,
    rareza: 2,
    cm: [ 30, 80 ],
    fuerza: .55,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "luna",
    nombre: "Moon fish",
    lugar: "lago",
    puntos: 8,
    peso: 4,
    rareza: 4,
    cm: [ 20, 40 ],
    fuerza: .5,
    estilo: "saltarin",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "raiz",
    nombre: "A lotus root…",
    lugar: "lago",
    puntos: 0,
    peso: 6,
    rareza: 0,
    cm: null,
    fuerza: .1,
    estilo: "pesado"
}, {
    id: "botella",
    nombre: "A message in a bottle!",
    lugar: "lago",
    puntos: 0,
    peso: 2,
    rareza: 3,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "carpa_plata",
    nombre: "Silver carp",
    lugar: "lago",
    puntos: 1,
    peso: 30,
    rareza: 1,
    cm: [ 30, 80 ],
    fuerza: .45,
    estilo: "saltarin"
}, {
    id: "carpa_hierba",
    nombre: "Grass carp",
    lugar: "lago",
    puntos: 2,
    peso: 22,
    rareza: 1,
    cm: [ 40, 100 ],
    fuerza: .5,
    estilo: "pesado"
}, {
    id: "brema",
    nombre: "Wuchang bream",
    lugar: "lago",
    puntos: 3,
    peso: 10,
    rareza: 2,
    cm: [ 25, 45 ],
    fuerza: .4,
    estilo: "tranquilo"
}, {
    id: "cabeza_serpiente",
    nombre: "Snakehead",
    lugar: "lago",
    puntos: 5,
    peso: 5,
    rareza: 3,
    cm: [ 40, 90 ],
    fuerza: .75,
    estilo: "tirones"
}, {
    id: "anguila",
    nombre: "Rice-field eel",
    lugar: "lago",
    puntos: 3,
    peso: 8,
    rareza: 2,
    cm: [ 30, 60 ],
    fuerza: .5,
    estilo: "nervioso",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "locha",
    nombre: "Pond loach",
    lugar: "lago",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 8, 18 ],
    fuerza: .2,
    estilo: "nervioso",
    cuando: {
        lluvia: true
    }
}, {
    id: "amarga",
    nombre: "Rosy bitterling",
    lugar: "lago",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 4, 8 ],
    fuerza: .1,
    estilo: "nervioso",
    cuando: {
        hora: [ "amanecer" ]
    }
}, {
    id: "salamandra",
    nombre: "Giant salamander",
    lugar: "lago",
    puntos: 9,
    peso: 2,
    rareza: 4,
    cm: [ 60, 150 ],
    fuerza: .8,
    estilo: "pesado",
    cuando: {
        lluvia: true
    }
}, {
    id: "esturion",
    nombre: "Chinese sturgeon",
    lugar: "lago",
    puntos: 20,
    peso: .8,
    rareza: 5,
    cm: [ 120, 300 ],
    fuerza: .95,
    estilo: "pesado",
    cuando: {
        estacion: "invierno"
    }
}, {
    id: "koi_dragon",
    nombre: "Dragon koi",
    lugar: "lago",
    puntos: 25,
    peso: .6,
    rareza: 5,
    cm: [ 80, 120 ],
    fuerza: .9,
    estilo: "tirones",
    cuando: {
        hora: [ "amanecer" ]
    }
}, {
    id: "almeja",
    nombre: "A pearl clam!",
    lugar: "lago",
    puntos: 4,
    peso: 4,
    rareza: 3,
    cm: [ 8, 15 ],
    fuerza: .1,
    estilo: "pesado"
}, {
    id: "moneda",
    nombre: "An old copper coin",
    lugar: "lago",
    puntos: 3,
    peso: 3,
    rareza: 3,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "farolillo",
    nombre: "A paper lantern…",
    lugar: "lago",
    puntos: 0,
    peso: 6,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo",
    cuando: {
        estacion: "invierno"
    }
}, {
    id: "bocachico",
    nombre: "Bocachico",
    lugar: "rio",
    puntos: 1,
    peso: 35,
    rareza: 1,
    cm: [ 20, 40 ],
    fuerza: .35,
    estilo: "tranquilo"
}, {
    id: "cachama",
    nombre: "Cachama",
    lugar: "rio",
    puntos: 2,
    peso: 25,
    rareza: 1,
    cm: [ 25, 60 ],
    fuerza: .45,
    estilo: "pesado"
}, {
    id: "mojarra",
    nombre: "Mojarra",
    lugar: "rio",
    puntos: 1,
    peso: 30,
    rareza: 1,
    cm: [ 15, 30 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "nicuro",
    nombre: "Nicuro",
    lugar: "rio",
    puntos: 2,
    peso: 18,
    rareza: 1,
    cm: [ 20, 35 ],
    fuerza: .35,
    estilo: "tranquilo"
}, {
    id: "capaz",
    nombre: "Capaz",
    lugar: "rio",
    puntos: 3,
    peso: 10,
    rareza: 2,
    cm: [ 25, 50 ],
    fuerza: .5,
    estilo: "pesado"
}, {
    id: "bagre_rayado",
    nombre: "Tiger catfish",
    lugar: "rio",
    puntos: 6,
    peso: 5,
    rareza: 3,
    cm: [ 60, 140 ],
    fuerza: .85,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "blanquillo",
    nombre: "Blanquillo",
    lugar: "rio",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 40, 80 ],
    fuerza: .55,
    estilo: "tranquilo",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "dorada",
    nombre: "Dorada",
    lugar: "rio",
    puntos: 4,
    peso: 8,
    rareza: 2,
    cm: [ 25, 50 ],
    fuerza: .6,
    estilo: "saltarin"
}, {
    id: "cucha",
    nombre: "Cucha",
    lugar: "rio",
    puntos: 2,
    peso: 12,
    rareza: 1,
    cm: [ 15, 35 ],
    fuerza: .3,
    estilo: "pesado",
    cuando: {
        hora: [ "noche", "atardecer" ]
    }
}, {
    id: "tetra",
    nombre: "Neon tetra",
    lugar: "rio",
    puntos: 1,
    peso: 14,
    rareza: 1,
    cm: [ 2, 4 ],
    fuerza: .05,
    estilo: "nervioso",
    cuando: {
        hora: [ "amanecer", "dia" ]
    }
}, {
    id: "pirana",
    nombre: "Piranha",
    lugar: "rio",
    puntos: 3,
    peso: 10,
    rareza: 2,
    cm: [ 15, 30 ],
    fuerza: .55,
    estilo: "nervioso",
    cuando: {
        hora: [ "atardecer", "noche" ]
    }
}, {
    id: "sabalo",
    nombre: "Sábalo",
    lugar: "rio",
    puntos: 9,
    peso: 2.5,
    rareza: 4,
    cm: [ 80, 200 ],
    fuerza: .9,
    estilo: "saltarin"
}, {
    id: "arawana",
    nombre: "Arawana",
    lugar: "rio",
    puntos: 8,
    peso: 2.5,
    rareza: 4,
    cm: [ 50, 100 ],
    fuerza: .7,
    estilo: "saltarin"
}, {
    id: "raya",
    nombre: "River stingray",
    lugar: "rio",
    puntos: 8,
    peso: 2,
    rareza: 4,
    cm: [ 30, 80 ],
    fuerza: .75,
    estilo: "pesado",
    cuando: {
        lluvia: true
    }
}, {
    id: "charapa",
    nombre: "Charapa turtle",
    lugar: "rio",
    puntos: 5,
    peso: 4,
    rareza: 3,
    cm: [ 30, 70 ],
    fuerza: .5,
    estilo: "pesado"
}, {
    id: "pirarucu",
    nombre: "Pirarucú",
    lugar: "rio",
    puntos: 25,
    peso: .6,
    rareza: 5,
    cm: [ 150, 300 ],
    fuerza: 1,
    estilo: "pesado",
    cuando: {
        hora: [ "atardecer" ]
    }
}, {
    id: "esmeralda",
    nombre: "A Colombian emerald!",
    lugar: "rio",
    puntos: 10,
    peso: 1.2,
    rareza: 4,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "bota",
    nombre: "A rubber boot…",
    lugar: "rio",
    puntos: 0,
    peso: 8,
    rareza: 0,
    cm: null,
    fuerza: .1,
    estilo: "pesado"
}, {
    id: "sombrero",
    nombre: "A sombrero vueltiao!",
    lugar: "rio",
    puntos: 0,
    peso: 4,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "carasio",
    nombre: "Crucian carp",
    lugar: "lago",
    puntos: 1,
    peso: 28,
    rareza: 1,
    cm: [ 10, 25 ],
    fuerza: .25,
    estilo: "tranquilo"
}, {
    id: "qingyu",
    nombre: "Black carp",
    lugar: "lago",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 40, 120 ],
    fuerza: .55,
    estilo: "pesado"
}, {
    id: "yongyu",
    nombre: "Bighead carp",
    lugar: "lago",
    puntos: 2,
    peso: 16,
    rareza: 1,
    cm: [ 40, 110 ],
    fuerza: .5,
    estilo: "pesado"
}, {
    id: "huangsang",
    nombre: "Yellow catfish",
    lugar: "lago",
    puntos: 2,
    peso: 12,
    rareza: 1,
    cm: [ 12, 30 ],
    fuerza: .3,
    estilo: "nervioso",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "medaka",
    nombre: "Ricefish",
    lugar: "lago",
    puntos: 1,
    peso: 14,
    rareza: 1,
    cm: [ 2, 4 ],
    fuerza: .05,
    estilo: "nervioso",
    cuando: {
        hora: [ "amanecer", "dia" ]
    }
}, {
    id: "culter",
    nombre: "Topmouth culter",
    lugar: "lago",
    puntos: 4,
    peso: 7,
    rareza: 2,
    cm: [ 25, 60 ],
    fuerza: .6,
    estilo: "saltarin",
    cuando: {
        hora: [ "amanecer", "atardecer" ]
    }
}, {
    id: "paraiso",
    nombre: "Paradise fish",
    lugar: "lago",
    puntos: 3,
    peso: 8,
    rareza: 2,
    cm: [ 5, 10 ],
    fuerza: .2,
    estilo: "nervioso",
    cuando: {
        hora: [ "dia" ]
    }
}, {
    id: "yanzhi",
    nombre: "Chinese sucker",
    lugar: "lago",
    puntos: 6,
    peso: 3.5,
    rareza: 3,
    cm: [ 30, 60 ],
    fuerza: .6,
    estilo: "tirones"
}, {
    id: "jiayu",
    nombre: "Softshell turtle",
    lugar: "lago",
    puntos: 5,
    peso: 4,
    rareza: 3,
    cm: [ 20, 40 ],
    fuerza: .6,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "koi_mariposa",
    nombre: "Butterfly koi",
    lugar: "lago",
    puntos: 6,
    peso: 3,
    rareza: 3,
    cm: [ 30, 60 ],
    fuerza: .5,
    estilo: "saltarin",
    cuando: {
        estacion: "primavera"
    }
}, {
    id: "medusa",
    nombre: "Peach-blossom jellyfish",
    lugar: "lago",
    puntos: 8,
    peso: 2.5,
    rareza: 4,
    cm: [ 1, 3 ],
    fuerza: .05,
    estilo: "tranquilo",
    cuando: {
        estacion: "verano"
    }
}, {
    id: "pulsera",
    nombre: "A jade bracelet!",
    lugar: "lago",
    puntos: 8,
    peso: 1.2,
    rareza: 4,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "koi_jade",
    nombre: "Jade koi",
    lugar: "lago",
    puntos: 25,
    peso: .8,
    rareza: 5,
    cm: [ 70, 110 ],
    fuerza: .9,
    estilo: "tirones",
    cuando: {
        hora: [ "noche" ],
        lluvia: true
    }
}, {
    id: "paraguas",
    nombre: "An oil-paper umbrella…",
    lugar: "lago",
    puntos: 0,
    peso: 5,
    rareza: 0,
    cm: null,
    fuerza: .1,
    estilo: "tranquilo",
    cuando: {
        lluvia: true
    }
}, {
    id: "castana",
    nombre: "Some water caltrops…",
    lugar: "lago",
    puntos: 0,
    peso: 6,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo",
    cuando: {
        estacion: "otono"
    }
}, {
    id: "tilapia",
    nombre: "Red tilapia",
    lugar: "rio",
    puntos: 1,
    peso: 28,
    rareza: 1,
    cm: [ 15, 35 ],
    fuerza: .35,
    estilo: "tranquilo"
}, {
    id: "arenca",
    nombre: "Arenca",
    lugar: "rio",
    puntos: 1,
    peso: 22,
    rareza: 1,
    cm: [ 12, 25 ],
    fuerza: .2,
    estilo: "saltarin"
}, {
    id: "comelon",
    nombre: "Comelón",
    lugar: "rio",
    puntos: 2,
    peso: 16,
    rareza: 1,
    cm: [ 15, 30 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "coroncoro",
    nombre: "Coroncoro",
    lugar: "rio",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 15, 35 ],
    fuerza: .4,
    estilo: "pesado"
}, {
    id: "mojarra_amarilla",
    nombre: "Yellow mojarra",
    lugar: "rio",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 12, 25 ],
    fuerza: .35,
    estilo: "nervioso",
    cuando: {
        hora: [ "amanecer", "dia" ]
    }
}, {
    id: "moncholo",
    nombre: "Moncholo",
    lugar: "rio",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 25, 50 ],
    fuerza: .6,
    estilo: "tirones",
    cuando: {
        hora: [ "atardecer", "noche" ]
    }
}, {
    id: "doncella",
    nombre: "Doncella",
    lugar: "rio",
    puntos: 4,
    peso: 6,
    rareza: 2,
    cm: [ 40, 80 ],
    fuerza: .6,
    estilo: "tranquilo",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "mayupa",
    nombre: "Mayupa",
    lugar: "rio",
    puntos: 3,
    peso: 8,
    rareza: 2,
    cm: [ 20, 50 ],
    fuerza: .3,
    estilo: "nervioso",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "cangrejo_azul",
    nombre: "Blue land crab",
    lugar: "rio",
    puntos: 3,
    peso: 7,
    rareza: 2,
    cm: [ 6, 12 ],
    fuerza: .3,
    estilo: "nervioso",
    cuando: {
        lluvia: true
    }
}, {
    id: "patalo",
    nombre: "Pataló",
    lugar: "rio",
    puntos: 5,
    peso: 4,
    rareza: 3,
    cm: [ 25, 50 ],
    fuerza: .6,
    estilo: "tirones"
}, {
    id: "tucunare",
    nombre: "Peacock bass",
    lugar: "rio",
    puntos: 6,
    peso: 4,
    rareza: 3,
    cm: [ 30, 70 ],
    fuerza: .8,
    estilo: "saltarin",
    cuando: {
        hora: [ "dia" ]
    }
}, {
    id: "babilla",
    nombre: "A baby babilla!",
    lugar: "rio",
    puntos: 7,
    peso: 2,
    rareza: 4,
    cm: [ 30, 60 ],
    fuerza: .7,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "tunjo",
    nombre: "A golden tunjo!",
    lugar: "rio",
    puntos: 12,
    peso: 1,
    rareza: 4,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "el_dorado",
    nombre: "El Dorado",
    lugar: "rio",
    puntos: 25,
    peso: .6,
    rareza: 5,
    cm: [ 80, 130 ],
    fuerza: .95,
    estilo: "saltarin",
    cuando: {
        hora: [ "amanecer" ]
    }
}, {
    id: "coco",
    nombre: "A coconut…",
    lugar: "rio",
    puntos: 0,
    peso: 7,
    rareza: 0,
    cm: null,
    fuerza: .1,
    estilo: "pesado"
}, {
    id: "gancho",
    nombre: "Hook-snout carp",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 10, 20 ],
    fuerza: .35,
    estilo: "nervioso",
    cuando: {
        hora: [ "amanecer", "dia" ]
    }
}, {
    id: "canjo",
    nombre: "Sharpbelly",
    lugar: "lago",
    puntos: 1,
    peso: 24,
    rareza: 1,
    cm: [ 8, 16 ],
    fuerza: .1,
    estilo: "nervioso"
}, {
    id: "dormilon",
    nombre: "Chinese sleeper",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 10, 25 ],
    fuerza: .4,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "pez_hielo",
    nombre: "Icefish",
    lugar: "lago",
    puntos: 4,
    peso: 10,
    rareza: 2,
    cm: [ 6, 12 ],
    fuerza: .1,
    estilo: "nervioso",
    cuando: {
        estacion: "invierno"
    }
}, {
    id: "huagu",
    nombre: "Spotted steed",
    lugar: "lago",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 20, 45 ],
    fuerza: .45,
    estilo: "tirones"
}, {
    id: "gan",
    nombre: "Yellowcheek",
    lugar: "lago",
    puntos: 6,
    peso: 3.5,
    rareza: 3,
    cm: [ 80, 180 ],
    fuerza: .8,
    estilo: "tirones"
}, {
    id: "caracol",
    nombre: "River snail",
    lugar: "lago",
    puntos: 1,
    peso: 18,
    rareza: 1,
    cm: [ 3, 6 ],
    fuerza: .05,
    estilo: "tranquilo",
    cuando: {
        lluvia: true
    }
}, {
    id: "rana_arroz",
    nombre: "Paddy frog",
    lugar: "lago",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 6, 10 ],
    fuerza: .3,
    estilo: "saltarin",
    cuando: {
        lluvia: true
    }
}, {
    id: "lata_te",
    nombre: "A tin of Longjing tea…",
    lugar: "lago",
    puntos: 0,
    peso: 5,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "remo",
    nombre: "A dragon-boat paddle…",
    lugar: "lago",
    puntos: 0,
    peso: 4,
    rareza: 0,
    cm: null,
    fuerza: .15,
    estilo: "pesado"
}, {
    id: "picuda",
    nombre: "Picuda",
    lugar: "rio",
    puntos: 6,
    peso: 3.5,
    rareza: 3,
    cm: [ 40, 80 ],
    fuerza: .75,
    estilo: "saltarin"
}, {
    id: "vizcaina",
    nombre: "Vizcaína",
    lugar: "rio",
    puntos: 1,
    peso: 24,
    rareza: 1,
    cm: [ 12, 25 ],
    fuerza: .2,
    estilo: "tranquilo"
}, {
    id: "barbudo",
    nombre: "Barbudo",
    lugar: "rio",
    puntos: 3,
    peso: 10,
    rareza: 2,
    cm: [ 20, 45 ],
    fuerza: .45,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "liso",
    nombre: "Liso",
    lugar: "rio",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 20, 40 ],
    fuerza: .35,
    estilo: "tranquilo"
}, {
    id: "agujeta",
    nombre: "Agujeta",
    lugar: "rio",
    puntos: 3,
    peso: 9,
    rareza: 2,
    cm: [ 15, 30 ],
    fuerza: .3,
    estilo: "nervioso"
}, {
    id: "pacora",
    nombre: "Pácora",
    lugar: "rio",
    puntos: 4,
    peso: 8,
    rareza: 2,
    cm: [ 30, 70 ],
    fuerza: .55,
    estilo: "tirones",
    cuando: {
        hora: [ "atardecer" ]
    }
}, {
    id: "iguana",
    nombre: "A swimming iguana!",
    lugar: "rio",
    puntos: 5,
    peso: 4,
    rareza: 3,
    cm: [ 60, 150 ],
    fuerza: .6,
    estilo: "pesado",
    cuando: {
        hora: [ "dia" ]
    }
}, {
    id: "sardinata",
    nombre: "Sardinata",
    lugar: "rio",
    puntos: 2,
    peso: 14,
    rareza: 1,
    cm: [ 20, 45 ],
    fuerza: .35,
    estilo: "nervioso"
}, {
    id: "tinto",
    nombre: "A cup of tinto…",
    lugar: "rio",
    puntos: 0,
    peso: 5,
    rareza: 0,
    cm: null,
    fuerza: .05,
    estilo: "tranquilo"
}, {
    id: "guacharaca",
    nombre: "A guacharaca…",
    lugar: "rio",
    puntos: 0,
    peso: 4,
    rareza: 0,
    cm: null,
    fuerza: .1,
    estilo: "tranquilo"
}, {
    id: "dragon_jade",
    nombre: "The Jade Dragon",
    lugar: "lago",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: [ 600, 1200 ],
    fuerza: 1.15,
    estilo: "tirones"
}, {
    id: "mohan",
    nombre: "El Mohán",
    lugar: "rio",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.1,
    estilo: "pesado"
}, {
    id: "qilin_lunar",
    nombre: "The Moonlit Qilin",
    lugar: "lago",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.12,
    estilo: "saltarin"
}, {
    id: "fenix_tinta",
    nombre: "The Ink Phoenix",
    lugar: "lago",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.15,
    estilo: "tirones"
}, {
    id: "madre_rio",
    nombre: "La Madre del Río",
    lugar: "rio",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.16,
    estilo: "pesado"
}, {
    id: "colibri_tormenta",
    nombre: "El Colibrí de la Tormenta",
    lugar: "rio",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.11,
    estilo: "nervioso"
}, {
    id: "conejo_luna",
    nombre: "The Jade Rabbit",
    lugar: "matcha",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.1,
    estilo: "saltarin"
}, {
    id: "bixi",
    nombre: "Bixi, the Keeper of the Stone",
    lugar: "matcha",
    puntos: 50,
    peso: 0,
    rareza: 5,
    mitico: true,
    monedas: 500,
    cm: null,
    fuerza: 1.16,
    estilo: "pesado"
}, {
    id: "bai_suzhen",
    nombre: "Bai Suzhen, the White Snake",
    lugar: "lago",
    puntos: 100,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    monedas: 1000,
    cm: null,
    fuerza: 1.25,
    estilo: "saltarin",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "hilo_rojo",
    nombre: "Guardian of the Red Thread",
    lugar: "rio",
    puntos: 100,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    monedas: 1000,
    cm: null,
    fuerza: 1.25,
    estilo: "pesado",
    prob: 1 / 210,
    cuando: {
        hora: [ "atardecer", "noche" ]
    }
}, {
    id: "mariposas",
    nombre: "The Butterfly Lovers",
    lugar: "matcha",
    puntos: 100,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    monedas: 1000,
    cm: null,
    fuerza: 1.25,
    estilo: "nervioso",
    prob: 1 / 210,
    cuando: {
        hora: [ "atardecer" ]
    }
}, {
    id: "kunpeng",
    nombre: "Kun Peng, the Fish That Became the Sky",
    lugar: "lago",
    puntos: 250,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    eterno: true,
    monedas: 2000,
    cm: null,
    fuerza: 1.35,
    estilo: "saltarin",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "yinyang",
    nombre: "Yin & Yang, the Endless Chase",
    lugar: "lago",
    puntos: 250,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    eterno: true,
    monedas: 2000,
    cm: null,
    fuerza: 1.35,
    estilo: "tirones",
    cuando: {
        hora: [ "amanecer", "atardecer" ]
    }
}, {
    id: "fuzhu",
    nombre: "Fuzhu, the Deer That Flooded the Forest",
    lugar: "matcha",
    puntos: 250,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    eterno: true,
    monedas: 2000,
    cm: null,
    fuerza: 1.35,
    estilo: "saltarin",
    cuando: {
        hora: [ "amanecer", "atardecer" ]
    }
}, {
    id: "zhulong",
    nombre: "Zhulong, the Eyes of Heaven",
    lugar: "matcha",
    puntos: 250,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    eterno: true,
    monedas: 2000,
    cm: null,
    fuerza: 1.35,
    estilo: "pesado",
    cuando: {
        hora: [ "noche" ]
    }
}, {
    id: "yuma",
    nombre: "Yuma, the River That Woke Up",
    lugar: "rio",
    puntos: 250,
    peso: 0,
    rareza: 5,
    mitico: true,
    celestial: true,
    eterno: true,
    monedas: 2000,
    cm: null,
    fuerza: 1.35,
    estilo: "pesado",
    cuando: {
        hora: [ "amanecer", "noche" ]
    }
} ];

(function sumarV130() {
    const tot = {}, cnt = {};
    const clave = p => p.lugar + p.rareza;
    for (const p of PECES) if (!p.mitico && p.peso > 0) {
        tot[clave(p)] = (tot[clave(p)] || 0) + p.peso;
        cnt[clave(p)] = (cnt[clave(p)] || 0) + 1;
    }
    for (const p of PECES_V130) PECES.push({
        ...p,
        peso: (tot[clave(p)] || 1) / (cnt[clave(p)] || 1)
    });
    const nuevo = {};
    for (const p of PECES) if (!p.mitico && p.peso > 0) nuevo[clave(p)] = (nuevo[clave(p)] || 0) + p.peso;
    for (const p of PECES) if (!p.mitico && p.peso > 0 && tot[clave(p)]) p.peso *= tot[clave(p)] / nuevo[clave(p)];
})();

export const PECES_HD = new Set([ ...PECES_V130.map(p => p.id), "amarga", "anguila", "arenca", "bagre", "blanquillo", "bocachico", "bota", "brema", "cabeza_serpiente", "cachama", "camaron", "capaz", "carasio", "carpa", "carpa_hierba", "carpa_plata", "castana", "coco", "comelon", "coroncoro", "cucha", "culter", "doncella", "dorada", "dorado", "farolillo", "hoja", "huangsang", "koi", "locha", "mandarin", "mayupa", "medaka", "mojarra", "mojarra_amarilla", "moncholo", "nicuro", "paraguas", "paraiso", "pirana", "qingyu", "raiz", "sandalia", "sombrero", "tetra", "tilapia", "yongyu", "el_dorado", "koi_dragon", "koi_jade", "esturion", "pirarucu", "koi_dorado", "luna", "salamandra", "sabalo", "arawana", "raya", "babilla", "medusa", "esmeralda", "pulsera", "tunjo", "tortuga", "charapa", "botella", "almeja", "moneda", "bagre_rayado", "yanzhi", "jiayu", "koi_mariposa", "patalo", "tucunare", "cangrejo_azul", "cangrejo", "gancho", "canjo", "dormilon", "pez_hielo", "huagu", "gan", "caracol", "rana_arroz", "lata_te", "remo", "picuda", "vizcaina", "barbudo", "liso", "agujeta", "pacora", "iguana", "sardinata", "tinto", "guacharaca" ]);

PECES.push(...PECES_SEMANALES, ...PECES_MATCHA);

// Los peces de 2027 empiezan a picar el lunes de su semana. Al entrar, cada rareza conserva la probabilidad que ya tenía.
const claseDe = p => p.lugar + p.rareza;

const PESO_BASE = new Map(PECES.filter(p => !p.mitico && p.peso > 0).map(p => [ p, p.peso ]));

const PESO_CLASE = sumarPorClase(PESO_BASE);
// Conservar el peso original incluso al activar y desactivar el modo de prueba.
const PESO_2027 = new Map(PECES_2027.map(p => [p, p.peso]));

function sumarPorClase(pesos) {
    const s = {};
    for (const [p, w] of pesos) s[claseDe(p)] = (s[claseDe(p)] || 0) + w;
    return s;
}

export function soltarPeces(ahora = Date.now(), todos = false) {
    let nuevos = 0, cambio = false;
    for (const p of PECES_2027) {
        const i = PECES.indexOf(p);
        const disponible = todos || new Date(`${p.fecha}T00:00:00`).getTime() <= ahora;
        if (disponible && i < 0) {
            PECES.push(p);
            PESO_BASE.set(p, PESO_2027.get(p));
            nuevos++;
            cambio = true;
        } else if (!disponible && i >= 0) {
            PECES.splice(i, 1);
            PESO_BASE.delete(p);
            p.peso = PESO_2027.get(p);
            cambio = true;
        }
    }
    if (cambio) {
        const ahoraSuman = sumarPorClase(PESO_BASE);
        for (const [p, w] of PESO_BASE) p.peso = w * (PESO_CLASE[claseDe(p)] || ahoraSuman[claseDe(p)]) / ahoraSuman[claseDe(p)];
    }
    return nuevos;
}

soltarPeces();

for (const id of [ ...PECES_HD_SEMANALES, ...PECES_2027.map(p => p.id), ...PECES_MATCHA.map(p => p.id) ]) PECES_HD.add(id);

export const PROB_MITICO = 1 / 120;

export const PROB_CELESTIAL = 1 / 170;

// Los eternos van por encima de los celestiales. La primera captura mantiene sus probabilidades y protección.
// En cada lugar y a cada hora hay uno solo: no se reparten la suerte entre ellos.
export const PROB_ETERNO = 1 / 360;

// Volver a encontrarlos es posible, pero no se puede cultivar su premio inicial.
export const FACTOR_RECAPTURA_CELESTIAL = 1 / 3;
export const FACTOR_RECAPTURA_ETERNO = 1 / 4;
export const premioCapturaEspecial = (p, recaptura = false) => !p?.mitico ? 0 :
    recaptura ? (p.eterno ? 500 : p.celestial ? 250 : 100) : (p.monedas || 0);

// Usar el libro ANTES de registrar la partida, incluso si trae dos capturas de la misma especie.
export function premiosEspeciales(peces, libro = {}) {
    const vistos = new Set(Object.keys(libro).filter(id => libro[id] > 0));
    return peces.map(id => {
        const p = pezPorId(id), premio = premioCapturaEspecial(p, vistos.has(id));
        vistos.add(id);
        return premio;
    }).filter(n => n > 0);
}

export const esCelestial = p => !!(p && p.celestial);

const ORBES_SERPIENTE = [ [ 25.2, 7.9, 7.4 ], [ 79.6, 16.5, 7.4 ], [ 13.8, 22.9, 7.4 ], [ 90.5, 42.4, 6.2 ], [ 9.6, 46.6, 7.9 ], [ 90.7, 58.9, 6.2 ] ];

const CIELO_MITICO = {
    conejo_luna: {
        arriba: [ 10, 20, 46 ],
        horizonte: [ 70, 124, 122 ],
        agua: [ 16, 50, 62 ],
        nube: [ 28, 48, 78 ],
        acento: [ 206, 246, 176 ],
        lluvia: [ 222, 246, 220 ],
        rayo: [ 255, 244, 196 ]
    },
    bixi: {
        arriba: [ 6, 24, 32 ],
        horizonte: [ 56, 116, 104 ],
        agua: [ 10, 48, 52 ],
        nube: [ 20, 50, 56 ],
        acento: [ 255, 214, 120 ],
        lluvia: [ 176, 232, 214 ],
        rayo: [ 255, 236, 178 ]
    },
    mariposas: {
        celeste: true,
        arriba: [ 44, 20, 68 ],
        horizonte: [ 236, 120, 92 ],
        agua: [ 92, 40, 78 ],
        acento: [ 255, 196, 140 ],
        lluvia: [ 255, 216, 196 ],
        rayo: [ 255, 240, 206 ],
        aurora: [ [ 108, 200, 255 ], [ 255, 150, 180 ], [ 255, 214, 130 ] ]
    },
    qilin_lunar: {
        arriba: [9, 17, 51],
        horizonte: [66, 103, 170],
        agua: [16, 38, 85],
        nube: [33, 49, 94],
        acento: [163, 223, 255],
        lluvia: [184, 227, 255],
        rayo: [255, 238, 180]
    },
    fenix_tinta: {
        arriba: [20, 13, 36],
        horizonte: [133, 94, 138],
        agua: [49, 33, 66],
        nube: [61, 44, 75],
        acento: [236, 201, 255],
        lluvia: [246, 221, 238],
        rayo: [255, 164, 136]
    },
    madre_rio: {
        arriba: [3, 29, 34],
        horizonte: [40, 110, 83],
        agua: [7, 53, 54],
        nube: [11, 57, 48],
        acento: [221, 248, 123],
        lluvia: [189, 255, 193],
        rayo: [255, 211, 120]
    },
    colibri_tormenta: {
        arriba: [20, 10, 61],
        horizonte: [83, 64, 161],
        agua: [29, 24, 86],
        nube: [47, 35, 97],
        acento: [114, 255, 235],
        lluvia: [175, 174, 255],
        rayo: [233, 246, 255]
    },
    dragon_jade: {
        arriba: [ 4, 26, 24 ],
        horizonte: [ 22, 96, 76 ],
        agua: [ 8, 46, 40 ],
        nube: [ 10, 40, 36 ],
        acento: [ 120, 255, 190 ],
        lluvia: [ 170, 255, 220 ],
        rayo: [ 205, 255, 232 ]
    },
    mohan: {
        arriba: [ 28, 12, 4 ],
        horizonte: [ 130, 64, 18 ],
        agua: [ 58, 32, 12 ],
        nube: [ 40, 20, 8 ],
        acento: [ 255, 184, 90 ],
        lluvia: [ 255, 220, 170 ],
        rayo: [ 255, 232, 190 ]
    },
    bai_suzhen: {
        celeste: true,
        arriba: [ 6, 10, 30 ],
        horizonte: [ 60, 84, 140 ],
        agua: [ 16, 26, 58 ],
        acento: [ 200, 228, 255 ],
        lluvia: [ 210, 230, 255 ],
        rayo: [ 236, 246, 255 ],
        aurora: [ [ 150, 230, 255 ], [ 220, 240, 255 ], [ 190, 170, 255 ] ]
    },
    hilo_rojo: {
        celeste: true,
        arriba: [ 22, 3, 12 ],
        horizonte: [ 150, 28, 52 ],
        agua: [ 56, 8, 22 ],
        acento: [ 255, 96, 120 ],
        lluvia: [ 255, 190, 200 ],
        rayo: [ 255, 200, 210 ],
        aurora: [ [ 255, 70, 100 ], [ 255, 160, 190 ], [ 255, 210, 140 ] ]
    }
};

const acentoDe = id => ETERNOS[id]?.oro || (CIELO_MITICO[id] || CIELO_MITICO.dragon_jade).acento;

const LEYENDA_CELESTIAL = {
    mariposas: "Liang and Zhu studied side by side in Hangzhou. Nothing could keep them apart, so they came back with wings…",
    bai_suzhen: "Under the rain on the Broken Bridge, she came back for love…",
    hilo_rojo: "Beneath the Magdalena, the Guardian carries two pearls on a single thread. Even an ocean cannot pull them apart…"
};

const BAYER4 = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];

function nubeTormenta(w, h, P, semilla) {
    let r = semilla * 9301 + 49297;
    const azar = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const g = cv.getContext("2d"), id = g.createImageData(w, h), d = id.data;
    const n = Math.max(3, Math.round(w / 11)), bolas = [];
    for (let i = 0; i < n; i++) {
        const t = i / (n - 1), rr = h * (.32 + .3 * Math.sin(t * Math.PI)) * (.8 + azar() * .3);
        bolas.push([ w * (.1 + .8 * t) + (azar() - .5) * 5, h - 3 - rr * .75, rr ]);
    }
    const dentro = (x, y) => y < h - 2 && bolas.some(([bx, by, br]) => (x - bx) ** 2 + ((y - by) * 1.15) ** 2 <= br * br);
    const osc = P.nube.map(v => v * .55), luz = P.nube.map((v, i) => v + (P.acento[i] - v) * .38), borde = P.acento.map(v => Math.min(255, v + 30));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (!dentro(x, y)) continue;
        const arriba = !dentro(x, y - 1), arriba2 = !dentro(x, y - 2) || !dentro(x - 1, y - 2);
        const b = BAYER4[y % 4 * 4 + x % 4] / 16, abajo = y / h;
        const c = arriba ? borde : arriba2 ? luz : abajo > .62 + b * .25 ? osc : P.nube;
        const o = (y * w + x) * 4;
        d[o] = c[0];
        d[o + 1] = c[1];
        d[o + 2] = c[2];
        d[o + 3] = arriba ? 220 : 245;
    }
    g.putImageData(id, 0, 0);
    return cv;
}

function siluetaPez(m, x, y, dir, largo, t, a, col = "16,46,66") {
    const cola = Math.sin(t * 9) * 1.4;
    const capa = (ex, al) => {
        m.fillStyle = `rgba(${col},${al})`;
        m.beginPath();
        m.ellipse(x, y, largo / 2 + ex, largo * .19 + ex, 0, 0, Math.PI * 2);
        m.fill();
        const tx = x - dir * (largo / 2 + 1), ab = largo * .22;
        m.beginPath();
        m.moveTo(tx + dir * 2, y);
        m.lineTo(tx - dir * (ab + 1 + ex), y - ab - ex + cola);
        m.lineTo(tx - dir * (ab + 1 + ex), y + ab + ex + cola);
        m.fill();
    };
    capa(1.5, a * .28);
    capa(0, a * .6);
}

export const corazonPunto = t => {
    const s = Math.sin(t);
    return [ 16 * s * s * s, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) ];
};

export function trazoSeda(g, pts, w, a = 1, brillo = 1) {
    if (pts.length < 2) return;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.globalCompositeOperation = "lighter";
    g.strokeStyle = `rgba(255,40,70,${.1 * a * brillo})`;
    g.lineWidth = w * 7;
    g.stroke();
    g.strokeStyle = `rgba(255,70,95,${.26 * a * brillo})`;
    g.lineWidth = w * 2.8;
    g.stroke();
    g.globalCompositeOperation = "source-over";
    g.strokeStyle = `rgba(110,4,22,${.85 * a})`;
    g.lineWidth = w * 1.4;
    g.stroke();
    g.strokeStyle = `rgba(222,28,56,${a})`;
    g.lineWidth = w;
    g.stroke();
    g.strokeStyle = `rgba(255,178,182,${.7 * a})`;
    g.lineWidth = Math.max(.6, w * .3);
    g.stroke();
}

function cuerda(g, camino, w) {
    g.lineCap = g.lineJoin = "round";
    camino();
    g.strokeStyle = "#5e0414";
    g.lineWidth = w * 1.55;
    g.stroke();
    g.strokeStyle = "#d2203c";
    g.lineWidth = w;
    g.stroke();
    g.strokeStyle = "rgba(255,150,160,.75)";
    g.lineWidth = w * .32;
    g.stroke();
}

export function dibujarNudo(g, x, y, r, e = 0, escala = 1) {
    if (escala <= 0) return;
    g.save();
    g.translate(x, y + r);
    g.rotate(Math.sin(e * 1.3) * .04);
    g.scale(escala, escala);
    const w = Math.max(1.4, r * .13);
    const by = r + r * .32, largo = r * 2.1;
    const TONOS = [ "#9e0f28", "#c41a36", "#d92644", "#e8455c", "#b5142f", "#f06a7c" ];
    for (let i = 0; i < 36; i++) {
        const k = i / 35 - .5, ox = k * r * .8, vaiven = Math.sin(e * 1.6 + i * .4) * r * .06;
        g.strokeStyle = TONOS[i * 7 % TONOS.length];
        g.lineWidth = Math.max(.8, r * .035);
        g.beginPath();
        g.moveTo(ox * .4, by + r * .2);
        g.quadraticCurveTo(ox * 1.1, by + largo * .5, ox * 1.45 + vaiven, by + largo);
        g.stroke();
    }
    const oro = (yy, rr) => {
        const gr = g.createRadialGradient(-rr * .35, yy - rr * .35, rr * .1, 0, yy, rr);
        gr.addColorStop(0, "#fff4c8");
        gr.addColorStop(.5, "#f0c15a");
        gr.addColorStop(1, "#8a5a14");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(0, yy, rr, 0, Math.PI * 2);
        g.fill();
    };
    oro(r + r * .16, r * .2);
    g.fillStyle = "#d9a740";
    g.fillRect(-r * .2, by + r * .12, r * .4, r * .16);
    g.fillStyle = "rgba(255,240,190,.8)";
    g.fillRect(-r * .2, by + r * .12, r * .4, r * .04);
    g.save();
    g.rotate(Math.PI / 4);
    const a = r / Math.SQRT2, n = 4, paso = 2 * a / n;
    for (let lado = 0; lado < 4; lado++) {
        g.save();
        g.rotate(lado * Math.PI / 2);
        for (const sg of [ -1, 1 ]) cuerda(g, () => {
            g.beginPath();
            g.ellipse(sg * a * .45, -a - a * .22, a * .2, a * .3, 0, Math.PI * .95, Math.PI * 2.05);
        }, w * .85);
        g.restore();
    }
    for (let i = 0; i < n; i++) {
        const v = -a + (i + .5) * paso;
        cuerda(g, () => {
            g.beginPath();
            g.moveTo(-a, v);
            g.lineTo(a, v);
        }, w);
    }
    for (let i = 0; i < n; i++) {
        const v = -a + (i + .5) * paso;
        cuerda(g, () => {
            g.beginPath();
            g.moveTo(v, -a);
            g.lineTo(v, a);
        }, w);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) % 2 === 0) {
        const vx = -a + (j + .5) * paso, vy = -a + (i + .5) * paso;
        cuerda(g, () => {
            g.beginPath();
            g.moveTo(vx - paso * .32, vy);
            g.lineTo(vx + paso * .32, vy);
        }, w);
    }
    cuerda(g, () => {
        g.beginPath();
        g.rect(-a, -a, 2 * a, 2 * a);
    }, w * .9);
    g.restore();
    g.restore();
}

function hacerPrologo(cv, pez, arte) {
    const g = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    const suave = u => (u = Math.max(0, Math.min(1, u)), u * u * (3 - 2 * u));
    const lerp = (a, b, u) => a + (b - a) * u;
    const serp = pez.id === "bai_suzhen";
    let img = null;
    if (serp) {
        img = new Image;
        img.src = arte(`pesca/celestial_${pez.id}_pintura.png`);
    }
    const bokeh = Array.from({
        length: 26
    }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: .02 + Math.random() * .07,
        v: (Math.random() - .5) * .03,
        a: .05 + Math.random() * .14,
        oro: Math.random() < .4
    }));
    const lugar = serp ? "WEST LAKE  ·  HANGZHOU" : "RÍO MAGDALENA  ·  COLOMBIA";
    let off = null, og = null;
    const pintarBokeh = (W, H, t, tinte) => {
        g.globalCompositeOperation = "lighter";
        for (const b of bokeh) {
            const x = ((b.x + b.v * t) % 1 + 1) % 1 * W, y = b.y * H, r = b.r * H;
            const gr = g.createRadialGradient(x, y, r * .6, x, y, r);
            const c = b.oro ? "255,205,130" : tinte;
            gr.addColorStop(0, `rgba(${c},${b.a})`);
            gr.addColorStop(.85, `rgba(${c},${b.a * .8})`);
            gr.addColorStop(1, `rgba(${c},0)`);
            g.fillStyle = gr;
            g.beginPath();
            g.arc(x, y, r, 0, Math.PI * 2);
            g.fill();
        }
        g.globalCompositeOperation = "source-over";
    };
    const destello = (W, H, k, c = "255,230,200") => {
        if (k <= 0) return;
        g.globalCompositeOperation = "lighter";
        const gr = g.createLinearGradient(0, 0, W, H);
        gr.addColorStop(0, `rgba(${c},${.55 * k})`);
        gr.addColorStop(.5, `rgba(${c},${.1 * k})`);
        gr.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = gr;
        g.fillRect(0, 0, W, H);
        g.globalCompositeOperation = "source-over";
    };
    const plano = (W, H, cx, cy, ancho, giro = 0) => {
        if (!img || !img.complete || !img.naturalWidth) return false;
        const k = W / ancho;
        g.save();
        g.translate(W / 2, H / 2);
        g.rotate(giro);
        g.scale(k, k);
        g.translate(-cx, -cy);
        g.imageSmoothingEnabled = false;
        g.drawImage(img, 0, 0);
        g.restore();
        return true;
    };
    const seda = (W, H, t) => {
        const cy = H * (.5 + Math.sin(t * .8) * .03), A = H * .095, lam = W * .5, gro = H * .085;
        g.save();
        g.translate(W / 2, cy);
        g.rotate(-.14 + t * .02);
        const segs = [];
        for (let h = 0; h < 2; h++) for (let i = 0; i < 180; i++) {
            const x = -W * .65 + i / 179 * W * 1.3, f = x / lam * Math.PI * 2 + t * 3.2 + h * Math.PI;
            segs.push({
                x: x,
                y: Math.sin(f) * A,
                z: Math.cos(f),
                h: h
            });
        }
        segs.sort((a, b) => a.z - b.z);
        g.lineCap = "round";
        for (const q of segs) {
            const l = .5 + .5 * q.z, w = gro * (.82 + .18 * q.z);
            g.strokeStyle = `rgb(${Math.round(lerp(70, 226, l))},${Math.round(lerp(4, 40, l))},${Math.round(lerp(18, 62, l))})`;
            g.lineWidth = w;
            g.beginPath();
            g.moveTo(q.x - 3, q.y);
            g.lineTo(q.x + 3, q.y);
            g.stroke();
            if (q.z > .3) {
                g.strokeStyle = `rgba(255,190,195,${(q.z - .3) * .7})`;
                g.lineWidth = w * .18;
                g.beginPath();
                g.moveTo(q.x - 3, q.y - w * .22);
                g.lineTo(q.x + 3, q.y - w * .22);
                g.stroke();
            }
        }
        g.strokeStyle = "rgba(255,120,140,.35)";
        g.lineWidth = 1 * dpr;
        for (let i = 0; i < 40; i++) {
            const x = -W * .6 + i * 97 % 120 / 120 * W * 1.2, y = Math.sin(x / lam * Math.PI * 2 + t * 3.2) * A;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + (i % 7 - 3) * 3 * dpr, y + (i % 2 ? -1 : 1) * gro * (.55 + i % 5 * .08));
            g.stroke();
        }
        g.restore();
    };
    return (t, dt) => {
        const W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
        if (cv.width !== W || cv.height !== H) {
            cv.width = W;
            cv.height = H;
        }
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.fillStyle = "#000";
        g.fillRect(0, 0, W, H);
        let corte = 0;
        if (serp) {
            g.fillStyle = "#0b1020";
            g.fillRect(0, 0, W, H);
            if (t < 1.7) {
                plano(W, H, lerp(170, 330, suave(t / 1.7)), lerp(470, 490, t / 1.7), 290, -.05);
                g.globalCompositeOperation = "lighter";
                const bx = lerp(-.3, 1.3, t / 1.7) * W, gr = g.createLinearGradient(bx - W * .2, 0, bx + W * .2, H);
                gr.addColorStop(0, "rgba(255,215,140,0)");
                gr.addColorStop(.5, "rgba(255,215,140,.28)");
                gr.addColorStop(1, "rgba(255,215,140,0)");
                g.fillStyle = gr;
                g.fillRect(0, 0, W, H);
                g.globalCompositeOperation = "source-over";
            } else if (t < 2.9) {
                const u = (t - 1.7) / 1.2;
                plano(W, H, lerp(380, 270, suave(u)), lerp(585, 565, u), lerp(250, 220, u), .06 - u * .05);
                corte = t - 1.7;
            } else {
                const u = (t - 2.9) / 2.1, z = t < 4.5 ? lerp(215, 175, suave(u * 1.3)) : lerp(175, 30, Math.pow((t - 4.5) / .5, 2));
                const cx = t < 4.5 ? 202 : lerp(202, 175, suave((t - 4.5) / .5)), cy = t < 4.5 ? 196 : lerp(196, 204, suave((t - 4.5) / .5));
                plano(W, H, cx, cy, z);
                const k = W / z, ojo = (x, y) => [ W / 2 + (x - cx) * k, H / 2 + (y - cy) * k ];
                g.globalCompositeOperation = "lighter";
                const brillo = suave((t - 3.3) / .4) * (.75 + .25 * Math.sin(t * 9));
                for (const [x, y] of [ ojo(175, 204), ojo(228, 204) ]) {
                    const rr = 8 * k, gr = g.createRadialGradient(x, y, 0, x, y, rr);
                    gr.addColorStop(0, `rgba(255,90,70,${.9 * brillo})`);
                    gr.addColorStop(1, "rgba(255,40,40,0)");
                    g.fillStyle = gr;
                    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
                }
                const fl = suave((t - 3.7) / .2) * (1 - suave((t - 4.1) / .4));
                if (fl > 0) {
                    const [x, y] = ojo(201, 168);
                    g.fillStyle = `rgba(255,240,220,${fl})`;
                    g.fillRect(x - 60 * dpr, y - .8 * dpr, 120 * dpr, 1.6 * dpr);
                    g.fillRect(x - .8 * dpr, y - 30 * dpr, 1.6 * dpr, 60 * dpr);
                    const gr = g.createRadialGradient(x, y, 0, x, y, 24 * dpr);
                    gr.addColorStop(0, `rgba(255,255,255,${fl})`);
                    gr.addColorStop(1, "rgba(255,80,80,0)");
                    g.fillStyle = gr;
                    g.fillRect(x - 24 * dpr, y - 24 * dpr, 48 * dpr, 48 * dpr);
                }
                g.globalCompositeOperation = "source-over";
                const ab = suave((t - 3) / .55) * H * .5;
                g.fillStyle = "#000";
                g.fillRect(0, 0, W, H / 2 - ab);
                g.fillRect(0, H / 2 + ab, W, H / 2 - ab + 1);
                corte = t - 2.9;
            }
        } else {
            if (t < 1.7) {
                pintarBokeh(W, H, t, "255,80,110");
                seda(W, H, t);
            } else if (t < 3) {
                const u = (t - 1.7) / 1.3;
                pintarBokeh(W, H, t, "255,80,110");
                if (!off || off.width !== W || off.height !== H) {
                    off = document.createElement("canvas");
                    off.width = W;
                    off.height = H;
                    og = off.getContext("2d");
                }
                og.setTransform(1, 0, 0, 1, 0, 0);
                og.clearRect(0, 0, W, H);
                const r = H * lerp(.62, .7, u);
                og.translate(W * .5, H * .5);
                og.rotate(lerp(-.18, .08, suave(u)));
                og.translate(-W * .5, -H * .5);
                dibujarNudo(og, W * lerp(.46, .54, u), H * .5 - r, r, t, 1);
                og.setTransform(1, 0, 0, 1, 0, 0);
                og.globalCompositeOperation = "source-atop";
                const bx = lerp(-.2, 1.2, u) * W, gr = og.createLinearGradient(bx - W * .15, 0, bx + W * .15, H * .3);
                gr.addColorStop(0, "rgba(255,240,220,0)");
                gr.addColorStop(.5, "rgba(255,240,220,.45)");
                gr.addColorStop(1, "rgba(255,240,220,0)");
                og.fillStyle = gr;
                og.fillRect(0, 0, W, H);
                og.globalCompositeOperation = "source-over";
                g.drawImage(off, 0, 0);
                corte = t - 1.7;
            } else if (t < 4.1) {
                const u = (t - 3) / 1.1, r = H * .42, top = H * lerp(.5, .38, suave(u)) - 2.3 * r;
                pintarBokeh(W, H, t + 3, "255,120,140");
                dibujarNudo(g, W * .5, top, r, t * 1.4, 1);
                const by = top + r + r * 1.16, fl = suave((u - .35) / .15) * (1 - suave((u - .6) / .35));
                if (fl > 0) {
                    g.globalCompositeOperation = "lighter";
                    g.fillStyle = `rgba(255,240,200,${fl})`;
                    g.fillRect(W * .5 - 90 * dpr, by - r * .3, 180 * dpr, 1.6 * dpr);
                    g.fillRect(W * .5 - .8 * dpr, by - r * .3 - 40 * dpr, 1.6 * dpr, 80 * dpr);
                    g.globalCompositeOperation = "source-over";
                }
                corte = t - 3;
            } else {
                const u = (t - 4.1) / .9, R = H * lerp(.7, .5, suave(u)), mx = W * .6, my = H * .62;
                const gl = g.createRadialGradient(mx, my, R * .9, mx, my, R * 1.8);
                gl.addColorStop(0, "rgba(255,170,180,.35)");
                gl.addColorStop(1, "rgba(255,120,150,0)");
                g.fillStyle = gl;
                g.fillRect(0, 0, W, H);
                const gm = g.createRadialGradient(mx - R * .3, my - R * .3, R * .1, mx, my, R);
                gm.addColorStop(0, "#fff7f2");
                gm.addColorStop(.7, "#f2d8d2");
                gm.addColorStop(1, "#c9a7a8");
                g.fillStyle = gm;
                g.beginPath();
                g.arc(mx, my, R, 0, Math.PI * 2);
                g.fill();
                const pts = [], fin = suave(u * 1.4);
                for (let i = 0; i <= 80 * fin; i++) {
                    const k = i / 80;
                    pts.push([ lerp(-.05, 1.05, k) * W, H * (.5 + .16 * Math.sin(k * Math.PI * 1.2 + .3) - .06 * k) ]);
                }
                trazoSeda(g, pts, 3.4 * dpr, 1, 1.4);
                corte = t - 4.1;
            }
        }
        destello(W, H, corte > 0 && corte < .35 ? 1 - corte / .35 : 0, serp ? "255,225,180" : "255,170,180");
        const lt = suave(t / .6) * (1 - suave((t - 1.35) / .35));
        if (lt > 0) {
            g.fillStyle = `rgba(255,240,225,${.85 * lt})`;
            g.font = `italic ${Math.round(H * .045)}px Georgia, serif`;
            g.textAlign = "center";
            g.letterSpacing = `${Math.round(H * .012)}px`;
            g.fillText(lugar, W / 2, H * .83);
            g.letterSpacing = "0px";
        }
        const vg = g.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .65);
        vg.addColorStop(0, "rgba(0,0,0,0)");
        vg.addColorStop(1, "rgba(0,0,0,.75)");
        g.fillStyle = vg;
        g.fillRect(0, 0, W, H);
        g.fillStyle = "#000";
        g.fillRect(0, 0, W, H * .1);
        g.fillRect(0, H * .9, W, H * .1 + 1);
        const negro = Math.max(1 - suave(t / .5), suave((t - 4.65) / .35));
        if (negro > 0) {
            g.fillStyle = `rgba(0,0,0,${negro})`;
            g.fillRect(0, 0, W, H);
        }
    };
}

const BASURA_FACTOR = .75;

// La caña de jade mejora solo los sorteos especiales, no la tabla de pesos normal.
const suerteEspecial = cana => (1 + Math.max(0, cana.suerte - 1) * .5) * (cana.suerteEspecial ?? 1);

export const probMitico = (cana = CANAS.bambu) => PROB_MITICO * suerteEspecial(cana);

export const esMitico = p => !!(p && p.mitico);

const LEYENDA_MITICO = {
    conejo_luna: "The moon ran out of matcha, so it came down for more…",
    bixi: "The dragon’s eldest son. The stone on his back remembers every name…",
    dragon_jade: "It came back for the pearl of West Lake…",
    mohan: "The old man of the river let you see him…",
    qilin_lunar: "Four hoofprints linger on the water. Each holds a moon…",
    fenix_tinta: "A drop of ink fell into the lake and spread its wings…",
    madre_rio: "For a heartbeat the whole river flowed upstream…",
    colibri_tormenta: "You heard the beat of tiny wings before the thunder…",
};

const SE_ESCAPO_MITICO = {
    conejo_luna: "Who left a mortar in the lake?",
    bixi: "The little island just swam away!",
    dragon_jade: "Was that… a dragon?!",
    mohan: "Was that… the Mohán?!",
    qilin_lunar: "Did the moon just leap?",
    fenix_tinta: "Only a brushstroke remained…",
    madre_rio: "Even the fireflies went quiet…",
    colibri_tormenta: "Gone between two flashes!",
};

// Reconocer capturas ya guardadas aunque su fecha aún no haya llegado.
export const pezPorId = id => PECES.find(p => p.id === id) || PECES_2027.find(p => p.id === id) || null;
export function pecesConHistorial(libro = {}) {
    return [...PECES, ...PECES_2027.filter(p => !PECES.includes(p) && libro[p.id] > 0)];
}

// Preserve past catches in saves/backups, but retired fish are not playable or displayed.
const PECES_RETIRADOS = new Set([ "buey_dorado", "hombre_caiman" ]);
export const esPezRegistrable = id => !!pezPorId(id) || PECES_RETIRADOS.has(id);

export const esBasura = p => !p || p.rareza === 0;

const NOTAS_ESPECIALES = {
    pulsera: "It looks just your size ♥",
    tunjo: "A little gold from El Dorado ♥",
    paraguas: "Like on the Broken Bridge…",
    babilla: "Back to mommy, little one!",
    medusa: "It only comes out in summer ♥",
    tinto: "Still warm, somehow ☕",
    guacharaca: "Now we just need an accordion",
    lata_te: "Smells like Longjing ♥",
    pez_hielo: "Clear as winter glass"
};

Object.assign(NOTAS_ESPECIALES, NOTAS_V130);

Object.assign(NOTAS_ESPECIALES, NOTAS_PECES_SEMANALES, NOTAS_MATCHA);

export const NOTAS_BOTELLA = [ "“You're my favorite catch.”", "“Meet me by the lake?”", "“Dumplings later? ♥”", "“The lake says hi.”", "“Found you!”", "“I ♥ fishing with you.”" ];

const semillaDe = txt => {
    let h = 2166136261;
    for (const c of String(txt)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
        h = Math.imul(h ^ h >>> 15, 2246822507);
        h = Math.imul(h ^ h >>> 13, 3266489909);
        return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
};

const siempre = (lugar, min = 1, max = 3) => PECES.filter(p => p.lugar === lugar && !p.cuando && !p.mitico && p.rareza >= min && p.rareza <= max && p.peso > 0);

export const PREMIO_PEZ_DEL_DIA = 30;

export function pezDelDia(fecha, lugar) {
    const az = semillaDe(`dia-${fecha}-${lugar}`);
    const lista = siempre(lugar, 1, 3);
    return lista[Math.floor(az() * lista.length)].id;
}

const QUIENES = [ "Usagi", "Mimi", "Ruchong", "Chagee", "The restaurant" ];

export function encargosDelDia(fecha, lugar) {
    const az = semillaDe(`tablero-${fecha}-${lugar}`);
    const comunes = siempre(lugar, 1, 2);
    const pez = comunes[Math.floor(az() * comunes.length)];
    const n = 2 + Math.floor(az() * 2);
    const quien = QUIENES[Math.floor(az() * QUIENES.length)];
    const cm = [ 40, 50, 60, 80 ][Math.floor(az() * 4)];
    return [ {
        id: "cantidad",
        pez: pez.id,
        n: n,
        premio: 40,
        texto: `${quien} ${quien === "The restaurant" ? "needs" : "wants"} ${n} × ${pez.nombre}`
    }, {
        id: "grande",
        cm: cm,
        n: 1,
        premio: cm >= 60 ? 60 : 45,
        texto: `Any fish over ${cm} cm`
    }, {
        id: "raro",
        rareza: 3,
        n: 1,
        premio: 80,
        texto: "A ★★★ fish or rarer"
    } ];
}

export function cuentaPara(e, captura) {
    const p = pezPorId(captura.id);
    if (!p || esBasura(p)) return 0;
    if (e.id === "cantidad") return captura.id === e.pez ? 1 : 0;
    if (e.id === "grande") return captura.cm && captura.cm >= e.cm ? 1 : 0;
    if (e.id === "raro") return p.rareza >= e.rareza ? 1 : 0;
    return 0;
}

export function momentoDelDia(f = new Date) {
    const h = f.getHours();
    return h >= 5 && h < 8 ? "amanecer" : h >= 8 && h < 17 ? "dia" : h >= 17 && h < 19 ? "atardecer" : "noche";
}

export function estacionDe(f = new Date) {
    const m = f.getMonth();
    return m === 11 || m <= 1 ? "invierno" : m <= 4 ? "primavera" : m <= 7 ? "verano" : "otono";
}

export function disponible(p, ctx) {
    if (p.lugar !== ctx.lugar) return false;
    const c = p.cuando;
    if (!c) return true;
    if (c.hora && !c.hora.includes(ctx.momento)) return false;
    if (c.lluvia && !ctx.lluvia) return false;
    if (c.estacion && c.estacion !== ctx.estacion) return false;
    return true;
}

const PISTAS_HORA = {
    amanecer: "at dawn",
    dia: "in the daytime",
    atardecer: "at sunset",
    noche: "at night"
};

export function notaDe(id) {
    return id === "almeja" ? "There's a pearl inside! ♥" : id === "esmeralda" ? "Green as the Andes ♥" : NOTAS_ESPECIALES[id] || ETERNOS[id]?.leyenda || LEYENDA_CELESTIAL[id] || LEYENDA_MITICO[id] || "";
}

export function pistaDe(p) {
    const partes = [ LUGARES_PESCA[p.lugar].nombre ];
    if (p.eterno) partes.push("older than the legends… they say"); else if (p.celestial) partes.push("a rare visitor; returning is rarer…"); else if (p.mitico) partes.push("a rare mythic visitor…");
    const c = p.cuando || {};
    if (c.hora) partes.push(c.hora.map(h => PISTAS_HORA[h]).join(" or "));
    if (c.lluvia) partes.push("when it rains");
    if (c.estacion) partes.push({
        invierno: "in winter",
        primavera: "in spring",
        verano: "in summer",
        otono: "in autumn"
    }[c.estacion]);
    if (p.id === "koi_dorado") partes.push("more at night");
    return partes.join(" · ");
}

export function leerRecordPesca(dif = null) {
    if (!dif) return Math.max(...Object.keys(DIFICULTADES_PESCA).map(d => leerRecordPesca(d)));
    try {
        return Number(localStorage.getItem(CLAVE_RECORD + dif)) || 0;
    } catch (e) {
        return 0;
    }
}

function guardarRecord(dif, n) {
    try {
        localStorage.setItem(CLAVE_RECORD + dif, String(n));
    } catch (e) {}
}

function leer(clave, valido, porDefecto) {
    try {
        const v = localStorage.getItem(clave);
        return valido(v) ? v : porDefecto;
    } catch (e) {
        return porDefecto;
    }
}

export function fishingEvent(date,place,time,rain) {
    const roll=semillaDe("weather-"+date+"-"+place)();
    if(roll>=.30) return "";
    if(time==="noche" && !rain) return roll<.07?"Red moon":"Shooting stars";
    if(time==="amanecer" || rain) return "River mist";
    return "Migration";
}

// One counter per uncollected species, shared across rods and outings.
// Count only actual eligible draws. On a tie the other species stays due.
export const limiteDeEspera = pez => pez.eterno ? 180 : 110;
const margenSalto = pez => pez.mitico ? .42 : .3;
const ritmo = pez => pez.eterno ? .81 : pez.celestial ? .86 : pez.mitico ? .91 : pez.rareza >= 5 ? .72 : .85;
export const ventanaPicada = (pez,dif) => dif.ventana * (pez?.eterno ? 5 : pez?.mitico ? 3 : pez?.rareza >= 5 ? 1.8 : 1);

export function elegirPez(ctx, azar = Math.random) {
    const cana = CANAS[ctx.cana] || CANAS.bambu;
    const especiales = PECES.filter(p => p.celestial && p.lugar === ctx.lugar && disponible(p, ctx));
    const recaptura = p => !!ctx.yaCelestial?.(p.id);
    const cel = especiales.find(p => !p.eterno), eterno = especiales.find(p => p.eterno);
    if ((cel || eterno) && !(ctx.miticoEnPartida ?? ctx.sinMitico)) {
        // Un solo sorteo para los dos: el celestial gana por abajo y el eterno por arriba, sin quitarse probabilidad.
        const r = azar(), suerte = (ctx.lluvia ? 2 : 1) * suerteEspecial(cana);
        const espera = ctx.espera;
        let elegido;
        if (espera) {
            for (const p of especiales) {
                if (recaptura(p)) continue; // garantía solo para descubrir una especie
                espera[p.id] = (espera[p.id] || 0) + 1;
                if (!elegido && espera[p.id] >= limiteDeEspera(p)) elegido = p;
            }
        }
        if (!elegido && cel && r < (cel.prob || PROB_CELESTIAL) * suerte * (recaptura(cel) ? FACTOR_RECAPTURA_CELESTIAL : 1)) elegido = cel;
        if (!elegido && eterno && r >= 1 - PROB_ETERNO * suerte * (cana.suerteEterna ?? 1) * (recaptura(eterno) ? FACTOR_RECAPTURA_ETERNO : 1)) elegido = eterno;
        if (elegido) {
            // Si se escapa antes de descubrirlo, otra oportunidad en hasta diez picadas.
            if (espera && !recaptura(elegido)) espera[elegido.id] = limiteDeEspera(elegido) - 10;
            return elegido;
        }
    }
    if (!ctx.sinMitico && azar() < probMitico(cana)) {
        const ms = PECES.filter(p => p.mitico && !p.celestial && p.lugar === ctx.lugar);
        // Favor species missing from the book.
        const pool=ms.flatMap(p=>Array(ctx.yaEnLibro && !ctx.yaEnLibro(p.id)?8:4).fill(p));
        const m = pool.length ? pool[Math.min(pool.length - 1, Math.floor(azar() * pool.length))] : null;
        if (m) return m;
    }
    const tabla = PECES.filter(p => disponible(p, ctx) && p.peso > 0).map(p => {
        let peso = p.peso;
        if (p.id === "koi_dorado" && ctx.momento === "noche") peso *= 2;
        if (p.rareza === 0) peso *= BASURA_FACTOR;
        if (p.rareza >= 3) peso *= cana.suerte * (ctx.event ? 1.12 : 1);
        if (p.rareza >= 5) peso *= cana.suerte;
        return {
            p: p,
            peso: peso
        };
    });
    let r = azar() * tabla.reduce((s, x) => s + x.peso, 0);
    for (const x of tabla) {
        r -= x.peso;
        if (r < 0) return x.p;
    }
    return tabla.length ? tabla[0].p : PECES[0];
}

export function tamano(p, azar = Math.random) {
    if (!p.cm) return null;
    const [a, b] = p.cm;
    const t = Math.pow(azar(), 1.7);
    return Math.round(a + (b - a) * t);
}

export const ESTILOS_PELEA = {
    tranquilo: "CALM",
    nervioso: "JITTERY",
    tirones: "DASHER",
    pesado: "HEAVY",
    saltarin: "JUMPER",
    salvaje: "WILD"
};

export const estiloPelea = pez => pez.rareza >= 5 ? "salvaje" : pez.estilo;

const limitar = (v, a = .04, b = .96) => Math.max(a, Math.min(b, v));

export function nuevaPelea(pez, azar = Math.random) {
    return {
        t: 0,
        pez: .45 + azar() * .3,
        vel: 0,
        obj: .5,
        prox: .5,
        rapidez: .3,
        red: .3,
        redVel: 0,
        captura: .3,
        ancho: .24,
        dentro: false,
        fase: "calma",
        dist: .7,
        tension: 0,
        mezcla: null,
        mezclaHasta: 0
    };
}

export function pasoPelea(s, dt, recogiendo, pez, {dif: dif = DIFICULTADES_PESCA.normal, cana: cana = CANAS.bambu, cm: cm = null, azar: azar = Math.random} = {}) {
    const grande = pez.cm && cm ? (cm - pez.cm[0]) / Math.max(1, pez.cm[1] - pez.cm[0]) : 0;
    const F = Math.min(1.2, pez.fuerza * (.85 + .3 * grande));
    s.t += dt;
    let est = pez.estilo;
    if (pez.rareza >= 5) {
        if (!s.mezcla || s.t >= s.mezclaHasta) {
            s.mezcla = [ "tirones", "saltarin", "nervioso", "pesado" ][Math.floor(azar() * 4)];
            s.mezclaHasta = s.t + 2 + azar() * 2;
            s.prox = s.t;
        }
        est = s.mezcla;
    }
    s.estilo = est;
    if (s.t >= s.prox) {
        const lento = 1.25 - F * .45;
        if (est === "nervioso") {
            s.obj = limitar(s.pez + (azar() - .5) * .4);
            s.prox = s.t + (.25 + azar() * .3) * lento;
            s.rapidez = .6 + .8 * F;
        } else if (est === "tirones") {
            if (s.arranque) {
                s.arranque = false;
                s.obj = limitar(s.pez + (azar() - .5) * .12);
                s.prox = s.t + (.8 + azar() * .9) * lento;
                s.rapidez = .2;
            } else {
                s.arranque = true;
                s.obj = s.pez < .5 ? limitar(.62 + azar() * .32) : limitar(.06 + azar() * .32);
                s.prox = s.t + .55;
                s.rapidez = 1.1 + 1.1 * F;
            }
        } else if (est === "pesado") {
            s.obj = limitar(.08 + azar() * .42);
            s.prox = s.t + (1.3 + azar() * 1.1) * lento;
            s.rapidez = .18 + .3 * F;
        } else if (est === "saltarin") {
            if (s.arranque) {
                s.arranque = false;
                s.obj = limitar(s.pez + (azar() - .5) * .08);
                s.prox = s.t + (.7 + azar() * .7) * lento;
                s.rapidez = .15;
            } else {
                s.arranque = true;
                const lejos = .22 + azar() * .22 + .1 * F;
                s.obj = limitar(s.pez + (s.pez > .5 ? -lejos : lejos) * (azar() < .25 ? -1 : 1));
                s.prox = s.t + .45;
                s.rapidez = 1 + .8 * F;
                s.salta = s.t;
            }
        } else {
            s.obj = limitar(s.pez + (azar() - .5) * .55);
            s.prox = s.t + (1.1 + azar() * 1.2) * lento;
            s.rapidez = .2 + .35 * F;
        }
    }
    let obj = s.obj;
    if (est === "pesado" && s.dentro) obj = limitar(obj - .15);
    const v = Math.max(-s.rapidez, Math.min(s.rapidez, (obj - s.pez) * 6));
    s.vel += (v - s.vel) * Math.min(1, dt * 9);
    s.pez = limitar(s.pez + s.vel * dt, .02, .98);
    s.fase = Math.abs(s.vel) > .45 ? "tiron" : "calma";
    const ancho = dif.red * (pez.mitico ? 1.10 : 1) * (1 + Math.max(0, cana.linea - 1) * .3);
    const medio = ancho / 2;
    const empuje = 2.7 * cana.carrete;
    s.redVel += (recogiendo ? empuje : -empuje * .95) * dt;
    s.redVel *= 1 - Math.min(.9, dt * 1.4);
    s.red += s.redVel * dt;
    if (s.red < medio) {
        s.red = medio;
        s.redVel = Math.abs(s.redVel) * .2;
    } else if (s.red > 1 - medio) {
        s.red = 1 - medio;
        s.redVel = -Math.abs(s.redVel) * .2;
    }
    s.ancho = ancho;
    s.dentro = Math.abs(s.pez - s.red) <= medio;
    const lento = ritmo(pez);
    if (s.dentro) s.captura += .3 * lento * (1 - .35 * Math.min(1, F)) * dif.recoge * dt; else s.captura -= (pez.mitico ? .82 : 1) * (.13 + .12 * F) * dif.tension * 1.1 * dt;
    s.captura = Math.min(1, s.captura);
    if (pez.mitico) s.captura = Math.max(.03, s.captura);
    s.dist = 1 - s.captura;
    s.tension = s.dentro ? 0 : 1 - s.captura;
    if (s.captura >= 1) return "atrapado";
    if (s.captura <= 0) return "escapo";
    return "sigue";
}

export const MODOS_PELEA = {
    tira: "Tug & jump",
    red: "Net",
    clasica: "Classic"
};

const CLAVE_MODO = "baozi_modo_pesca";

const SALTOS = {
    saltarin: [ 2.2, 3.4 ],
    tirones: [ 4, 6 ],
    nervioso: [ 4.5, 7 ],
    tranquilo: [ 9, 14 ],
    pesado: [ 12, 18 ],
    salvaje: [ 2.5, 4 ]
};

export function nuevaPeleaTira(pez, azar = Math.random) {
    const [a, b] = SALTOS[estiloPelea(pez)] || SALTOS.tranquilo;
    return {
        t: 0,
        dist: 1,
        tension: 0,
        fase: "calma",
        faseHasta: .6,
        salto: null,
        proxSalto: 1.2 + (a + (b - a) * azar()) * .5,
        aviso: null,
        captura: 0
    };
}

export function pasoPeleaTira(s, dt, recogiendo, pez, {dif: dif = DIFICULTADES_PESCA.normal, cana: cana = CANAS.bambu, cm: cm = null, azar: azar = Math.random, saltos: saltos = true} = {}) {
    const grande = pez.cm && cm ? (cm - pez.cm[0]) / Math.max(1, pez.cm[1] - pez.cm[0]) : 0;
    const F = Math.min(1.1, pez.fuerza * (.85 + .3 * grande));
    s.t += dt;
    const est = pez.rareza >= 5 ? [ "tirones", "nervioso", "pesado", "saltarin" ][Math.floor(s.t / 3) % 4] : pez.estilo;
    if (s.salto) {
        if (s.t > s.salto.t0 + s.salto.dur + margenSalto(pez)) {
            s.dist += pez.mitico ? .04 : .09;
            s.salto = null;
            s.aviso = {
                texto: "Missed…",
                t: s.t,
                bien: false
            };
            programarSalto(s, pez, azar);
        }
        if (pez.mitico) s.dist = Math.min(1.15, s.dist);
        s.captura = Math.max(0, Math.min(1, 1 - s.dist));
        if (s.dist >= 1.3) return "escapo";
        return "sigue";
    }
    if (saltos && s.t >= s.proxSalto && s.dist < 1.05) {
        const primero = !s.vistoSalto;
        s.vistoSalto = true;
        s.salto = {
            t0: s.t,
            dur: dif.anillo * (pez.rareza >= 5 ? .85 : 1) * (pez.mitico ? 1.08 : 1) * (primero ? 1.7 : 1),
            lento: primero
        };
        s.fase = "calma";
        s.faseHasta = s.t + 1.2;
        return "sigue";
    }
    if (s.t >= s.faseHasta) {
        if (s.fase === "tiron") {
            s.fase = "calma";
            const base = est === "nervioso" ? .6 : est === "tranquilo" ? 2.2 : est === "pesado" ? 1.6 : 1.2;
            s.faseHasta = s.t + base * (.7 + azar() * .8) * (1.2 - F * .5);
        } else {
            s.fase = "tiron";
            s.desdeTiron = s.t;
            const base = est === "nervioso" ? .35 : est === "pesado" ? 1.1 : est === "tirones" ? .8 : est === "saltarin" ? .6 : .5;
            s.faseHasta = s.t + base * (.7 + azar() * .6) * (.5 + F);
            if (!saltos && est === "saltarin") s.salta = s.t;
        }
    }
    const tiron = s.fase === "tiron";
    const fuerte = pez.rareza >= 5, lento = ritmo(pez);
    if (recogiendo) {
        s.dist -= .32 * cana.carrete * dif.recoge * lento * (tiron ? .2 : 1) * (1 - .3 * F) * dt;
        const aviso = tiron && s.t - s.desdeTiron < (pez.mitico ? .32 : .18);
        s.tension += (tiron ? aviso ? .15 : .85 + 1.3 * F : .16 + .3 * F) * dif.tension * 1.25 / cana.linea * dt;
    } else {
        s.tension -= .95 * dt;
        s.dist += (tiron ? .03 + .07 * F : .015) * (pez.mitico ? .76 : fuerte ? 1.4 : 1.1) * dt;
    }
    s.tension = Math.max(0, s.tension);
    if (pez.mitico) {
        if (s.tension >= .999) {
            s.tension = .999;
            s.dist += .3 * dt;
            if (!s.aviso || s.t - s.aviso.t > 1.6) s.aviso = {
                texto: "It's taking line! · LET GO",
                t: s.t,
                bien: false
            };
        }
        s.dist = Math.min(1.15, s.dist);
    }
    s.captura = Math.max(0, Math.min(1, 1 - s.dist));
    if (s.tension >= 1) return "rompio";
    if (s.dist <= 0) return "atrapado";
    if (s.dist >= 1.3) return "escapo";
    return "sigue";
}

function programarSalto(s, pez, azar = Math.random) {
    const [a, b] = SALTOS[estiloPelea(pez)] || SALTOS.tranquilo;
    s.proxSalto = s.t + a + (b - a) * azar();
}

export function tocarSalto(s, pez) {
    if (!s.salto) return null;
    if (s.t < s.salto.t0 + s.salto.dur * .5) return null;
    const err = Math.abs(s.t - (s.salto.t0 + s.salto.dur));
    let r;
    if (err < .13) {
        s.dist -= .25;
        r = {
            texto: "Perfect! ✦",
            bien: true,
            perfecto: true
        };
    } else if (err < margenSalto(pez)) {
        s.dist -= .13;
        r = {
            texto: "Good!",
            bien: true
        };
    } else {
        s.dist += pez.mitico ? .03 : .06;
        r = {
            texto: s.t < s.salto.t0 + s.salto.dur ? "A bit early…" : "Too late…",
            bien: false
        };
    }
    s.salto = null;
    s.aviso = {
        ...r,
        t: s.t
    };
    s.tension = Math.max(0, s.tension - .2);
    programarSalto(s, pez);
    return r;
}

export function iniciarPesca(contenedor, opts) {
    const {arte: arte, momento: momento = "dia", lluvia: lluvia = false, estacion: estacion = "invierno", cana: idCana = "bambu", sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}, delDia: delDia = null, miticoBloqueado: miticoBloqueado = () => false, alPicarMitico: alPicarMitico = () => {}, yaCelestial: yaCelestial = () => false, yaEnLibro: yaEnLibro = () => true, grandeDe: grandeDe = () => 0} = opts;
    const cana = CANAS[idCana] || CANAS.bambu;
    let dif = leer(CLAVE_DIFICULTAD, v => !!DIFICULTADES_PESCA[v], "normal");
    let D = DIFICULTADES_PESCA[dif];
    let lugar = leer(CLAVE_LUGAR, v => !!LUGARES_PESCA[v], "lago");
    let modo = leer(CLAVE_MODO, v => !!MODOS_PELEA[v], "tira");
    const noche = momento === "noche";
    const textoMomento = {
        amanecer: "Dawn",
        dia: "Day",
        atardecer: "Sunset",
        noche: "Night"
    }[momento] + (lluvia ? " · rain" : "");
    contenedor.innerHTML = `\n    <div class="pantalla-pesca" id="area-pesca">\n      <canvas class="pesca-lienzo" id="pesca-lienzo" width="${MW}" height="${MH}"></canvas>\n      ${HTML_VOLVER}\n      <div class="juego-hud">\n        <span class="juego-chip" id="pesca-puntos">0</span>\n        <span class="juego-chip" id="pesca-cuantos">FISH 0</span>\n        <span class="juego-chip" id="pesca-tiempo">${DURACION_MS / 1e3}</span>\n      </div>\n      <div class="pista-minijuego" id="pesca-pista">Tap to cast</div>\n      <div class="pesca-pelea oculto" id="pesca-pelea" aria-hidden="true">\n        <span class="pp-tag" id="pp-tag">CALM</span><span class="pp-tag pp-catch" id="pp-catch">CATCH</span>\n        <div class="pp-agua"><div class="pp-red" id="pp-red"></div><img class="pp-pez" id="pp-pez" alt="" draggable="false" /></div>\n        <div class="pp-prog"><i id="pp-prog"></i></div>\n      </div>\n      <div class="pesca-tira oculto" id="pesca-tira" aria-hidden="true">\n        <span class="pt-tag" id="pt-tag"></span>\n        <div class="pt-catch"><i id="pt-catch"></i><b id="pt-catch-n">CATCH 0%</b></div>\n        <div class="pt-linea"><span>LINE</span><i id="pt-linea"></i></div>\n        <span class="pt-estado" id="pt-estado"></span>\n      </div>\n      <div class="pesca-cartel oculto" id="pesca-cartel"></div>\n      <div class="pesca-tarjeta oculto" id="pesca-tarjeta"></div>\n      <div class="juego-dificultad pesca-inicio" id="pesca-dificultad">\n        <div class="juego-dificultad-titulo">FISHING</div>\n        <div class="pesca-lugares" role="group" aria-label="Where">\n          ${Object.entries(LUGARES_PESCA).map(([id, l]) => `<button class="chip-elegir ${id === lugar ? "puesto" : ""}" data-lugar-pesca="${id}" aria-pressed="${id === lugar}">${l.nombre}<small>${l.sub}</small></button>`).join("")}\n        </div>\n        <div class="pesca-datos">${textoMomento} · ${cana.nombre}</div>\n        <div class="pesca-dia" id="pesca-dia"></div>\n        <div class="pesca-modos" role="group" aria-label="Fight style"><span>FIGHT</span>${Object.entries(MODOS_PELEA).map(([id, n]) => `<button class="chip-elegir ${id === modo ? "puesto" : ""}" data-modo-pesca="${id}" aria-pressed="${id === modo}">${n}</button>`).join("")}</div>\n        <div class="juego-dificultad-botones">\n          ${Object.entries(DIFICULTADES_PESCA).map(([id, d]) => `<button class="boton ${id === dif ? "" : "boton-fantasma"}" data-dificultad-pesca="${id}">${d.nombre}<small>best ${leerRecordPesca(id)}</small></button>`).join("")}\n        </div>\n      </div>\n    </div>`;
    const $ = id => contenedor.querySelector(`#${id}`);
    const area = $("area-pesca");
    blindarToques(area);
    const lienzo = $("pesca-lienzo");
    const m = lienzo.getContext("2d");
    m.imageSmoothingEnabled = false;
    const fondoDe = () => E.img(fondoPesca(lugar, momento));
    const now=new Date();
    const eventDay=[now.getFullYear(),now.getMonth()+1,now.getDate()].join("-");
    const eventFor={};
    for(const site of ORDEN_LUGARES) eventFor[site]=fishingEvent(eventDay,site,momento,lluvia);
    const ctxPesca = () => ({
        event:eventFor[lugar],
        lugar: lugar,
        momento: momento,
        lluvia: lluvia,
        estacion: estacion,
        cana: idCana,
        sinMitico: !!st.yaMitico || !!miticoBloqueado(lugar),
        miticoEnPartida: !!st.yaMitico,
        espera: opts.espera,
        yaEnLibro,
        yaCelestial: yaCelestial
    });
    const PJ_X = 86;
    const PIE = 124;
    const MANO = [ PJ_X + 12, PIE - 26 ];
    const PUNTA = [ PJ_X + 62, PIE - 66 ];
    const ORILLA = [ 128, 122 ];
    const st = {
        estado: "eligiendo",
        empezo: 0,
        puntos: 0,
        peces: [],
        capturas: [],
        corcho: null,
        t: 0,
        picaEn: 0,
        pez: null,
        cm: null,
        pelea: null,
        recogiendo: false,
        salto: null,
        leyenda: 0,
        gotas: Array.from({
            length: 70
        }, () => ({
            x: Math.random() * MW,
            y: Math.random() * MH,
            v: 140 + Math.random() * 80
        })),
        sombras: [ 0, 1, 2 ].map(i => ({
            x: 170 + i * 60,
            y: 100 + i * 17,
            v: 6 + i * 3,
            dir: i % 2 ? -1 : 1
        })),
        vivo: true,
        forzado: null,
        ultimo: 0
    };
    const pista = t => {
        const p = $("pesca-pista");
        if (p) p.textContent = t;
    };
    const cartel = (t, ms = 1100) => {
        const c = $("pesca-cartel");
        if (!c) return;
        c.textContent = t;
        c.classList.remove("oculto");
        clearTimeout(cartel._t);
        cartel._t = setTimeout(() => c.classList.add("oculto"), ms);
    };
    const pausa = crearPausa(area, {
        activa: () => st.vivo && st.estado !== "eligiendo" && st.estado !== "fin"
    });
    const reloj = () => pausa.ahora();
    const cambiar = (estado, ahora = reloj()) => {
        st.estado = estado;
        st.t = ahora;
    };
    const pintarDia = () => {
        const caja = $("pesca-dia");
        if (!caja || !delDia) return;
        const d = delDia(lugar);
        const pz = pezPorId(d.pez);
        caja.innerHTML = `<div class="pd-carta"><img src="${arte(`pesca/pez_${pz.id}.png`)}" alt="" draggable="false" /><div><b>${eventFor[lugar] ? eventFor[lugar]+" · Rare ↑" : "FISH OF THE DAY"}</b>${pz.nombre}<em>${d.pagado ? "✓ caught today · still ×2 points" : `×2 points · +${PREMIO_PEZ_DEL_DIA} coins`}</em></div></div>\n          <div class="pd-carta pd-tablero"><div><b>DOCK BOARD</b>${d.encargos.map(e => `<span class="${e.hecho ? "hecho" : ""}">${e.hecho ? "✓" : "◦"} ${e.texto}${e.n > 1 && !e.hecho ? ` (${e.prog}/${e.n})` : ""} <em>${e.hecho ? "done" : `+${e.premio}`}</em></span>`).join("")}</div></div>`;
    };
    pintarDia();
    for (const b of contenedor.querySelectorAll("[data-lugar-pesca]")) {
        b.addEventListener("click", e => {
            e.stopPropagation();
            lugar = b.dataset.lugarPesca;
            try {
                localStorage.setItem(CLAVE_LUGAR, lugar);
            } catch (err) {}
            for (const o of contenedor.querySelectorAll("[data-lugar-pesca]")) {
                o.classList.toggle("puesto", o === b);
                o.setAttribute("aria-pressed", String(o === b));
            }
            pintarDia();
            sonar("tocar");
        });
    }
    for (const b of contenedor.querySelectorAll("[data-modo-pesca]")) {
        b.addEventListener("click", e => {
            e.stopPropagation();
            modo = b.dataset.modoPesca;
            try {
                localStorage.setItem(CLAVE_MODO, modo);
            } catch (err) {}
            for (const o of contenedor.querySelectorAll("[data-modo-pesca]")) {
                o.classList.toggle("puesto", o === b);
                o.setAttribute("aria-pressed", String(o === b));
            }
            sonar("tocar");
        });
    }
    for (const b of contenedor.querySelectorAll("[data-dificultad-pesca]")) {
        b.addEventListener("click", e => {
            e.stopPropagation();
            dif = b.dataset.dificultadPesca;
            D = DIFICULTADES_PESCA[dif];
            try {
                localStorage.setItem(CLAVE_DIFICULTAD, dif);
            } catch (err) {}
            $("pesca-dificultad").remove();
            st.dia = delDia ? JSON.parse(JSON.stringify(delDia(lugar))) : null;
            st.empezo = reloj();
            cambiar("listo");
            sonar("tocar");
        });
    }
    const tension = $("pesca-pelea");
    const ppRed = $("pp-red"), ppPez = $("pp-pez"), ppProg = $("pp-prog"), ppCatch = $("pp-catch"), ppTag = $("pp-tag");
    const ptPanel = $("pesca-tira"), ptTag = $("pt-tag"), ptCatch = $("pt-catch"), ptCatchN = $("pt-catch-n"), ptLinea = $("pt-linea"), ptEstado = $("pt-estado");
    function empezarPelea(ahora) {
        st.cm = tamano(st.pez);
        if (modo !== "red") {
            st.pelea = nuevaPeleaTira(st.pez);
            st.pelea.vistoSalto = !!st.yaSalto;
            ptPanel.classList.remove("oculto");
            ptPanel.classList.toggle("mitico", !!st.pez.mitico);
            ptTag.textContent = st.pez.celestial ? st.pez.eterno ? "✺ ??? ETERNAL ✺" : "✧ ??? CELESTIAL ✧" : st.pez.mitico ? "??? MYTHIC" : `??? · ${ESTILOS_PELEA[estiloPelea(st.pez)] || ""}`;
            cambiar("pelea", ahora);
            st.ultimo = ahora;
            pista("");
            vibrar(20);
            sonar("enganche");
            return;
        }
        st.pelea = nuevaPelea(st.pez);
        tension.classList.remove("oculto");
        tension.classList.toggle("mitico", !!st.pez.mitico);
        ppPez.src = arte(`pesca/pez_${st.pez.id}.png`);
        ppTag.textContent = st.pez.celestial ? st.pez.eterno ? "✺ ??? ETERNAL ✺" : "✧ ??? CELESTIAL ✧" : st.pez.mitico ? "??? MYTHIC" : ESTILOS_PELEA[estiloPelea(st.pez)] || "";
        cambiar("pelea", ahora);
        st.ultimo = ahora;
        pista("Hold to push the net → · let go and it slides back · keep the fish inside!");
        vibrar(20);
        sonar("enganche");
    }
    const apretar = () => {
        if (pausa.pausado() || st.revelando) return;
        const ahora = reloj();
        st.recogiendo = true;
        if (st.estado === "listo") {
            const x = 175 + Math.random() * 130;
            const y = 92 + Math.random() * 40;
            st.corcho = {
                x: x,
                y: y
            };
            cambiar("tirando_linea", ahora);
            sonar("tocar");
            pista("Wait for the “!”");
        } else if (st.estado === "esperando") {
            cartel("Too soon! Wait for the “!”");
            st.corcho = null;
            cambiar("listo", ahora);
            pista("Tap to cast");
            sonar("no");
        } else if (st.estado === "pica") {
            empezarPelea(ahora);
        } else if (st.estado === "pelea" && modo === "tira" && st.pelea && st.pelea.salto) {
            const r = tocarSalto(st.pelea, st.pez);
            if (r) {
                sonar(r.perfecto ? "moneda" : r.bien ? "tocar" : "no");
                vibrar(r.bien ? 18 : [ 30, 30, 30 ]);
            }
        }
    };
    const soltar = () => {
        st.recogiendo = false;
    };
    area.addEventListener("pointerdown", e => {
        if (e.target.closest("button")) return;
        e.preventDefault();
        try {
            area.setPointerCapture(e.pointerId);
        } catch (err) {}
        apretar();
    });
    area.addEventListener("pointerup", soltar);
    area.addEventListener("pointercancel", soltar);
    function atrapar(ahora) {
        const pez = st.pez;
        const cm = st.cm;
        const grande = cm && pez.cm && cm >= pez.cm[0] + .8 * (pez.cm[1] - pez.cm[0]);
        const delDiaHoy = !!(st.dia && st.dia.pez === pez.id);
        const puntos = (pez.puntos + (grande && pez.puntos > 0 ? 1 : 0)) * (delDiaHoy ? 2 : 1);
        st.puntos += puntos;
        st.peces.push(pez.id);
        const ordinary=pez.rareza>0&&!pez.mitico;
        const variant=ordinary && Math.random()<.025 ? ["Pearl","Midnight","Calico"][Math.floor(Math.random()*3)] : "";
        const find=ordinary && !variant && Math.random()<.018 ? ["Porcelain shard","Lake letter","Brass compass"][Math.floor(Math.random()*3)] : "";
        st.capturas.push({
            id: pez.id, variant, find,
            large: !!(grande && cm>=50 && cm>grandeDe(pez.id) && !st.capturas.some(c=>c.id===pez.id&&c.cm>=cm)),
            cm: cm
        });
        if (st.dia) {
            const listos = [];
            for (const e of st.dia.encargos) {
                if (e.hecho) continue;
                e.prog += cuentaPara(e, {
                    id: pez.id,
                    cm: cm
                });
                if (e.prog >= e.n) {
                    e.hecho = true;
                    listos.push(e);
                }
            }
            if (listos.length) {
                const avisar = () => {
                    cartel(`✓ ${listos[0].texto} — +${listos[0].premio} coins!`, 2200);
                    sonar("moneda");
                };
                if (pez.mitico) st.trasRevelar = avisar; else setTimeout(avisar, 1300);
            }
        }
        $("pesca-puntos").textContent = st.puntos;
        $("pesca-cuantos").textContent = `FISH ${st.peces.filter(id => !esBasura(pezPorId(id))).length}`;
        tension.classList.add("oculto");
        ptPanel.classList.add("oculto");
        st.salto = pez.mitico ? null : {
            pez: pez,
            t0: ahora,
            desde: posCorcho()
        };
        if (pez.mitico) st.miticos = (st.miticos || 0) + 1;
        st.corcho = null;
        st.pelea = null;
        cambiar("atrapado", ahora);
        tarjeta(pez, cm, grande, puntos, delDiaHoy);
        if (pez.rareza >= 4) st.estallido = {
            t0: ahora,
            r: pez.mitico ? 6 : pez.rareza
        };
        if (pez.mitico) st.miticoT = ahora;
        if (pez.rareza >= 5) {
            st.leyenda = ahora;
            sonar("hallazgo");
            setTimeout(() => sonar("hito"), 450);
            vibrar([ 40, 60, 40, 60, 120 ]);
        } else if (!esBasura(pez)) {
            sonar(pez.rareza >= 3 ? "hallazgo" : "hito");
            vibrar(pez.rareza >= 3 ? [ 20, 40, 20 ] : 25);
        } else sonar("mimo");
        pista("Tap to cast");
    }
    function tarjeta(pez, cm, grande, puntos, delDiaHoy = false) {
        const t = $("pesca-tarjeta");
        if (pez.mitico) {
            revelar(pez, cm);
            return;
        }
        const estrellas = pez.rareza ? "★".repeat(pez.rareza) + "☆".repeat(5 - pez.rareza) : "";
        const nota = pez.id === "botella" ? NOTAS_BOTELLA[Math.floor(Math.random() * NOTAS_BOTELLA.length)] : pez.id === "almeja" ? "There's a pearl inside! ♥" : pez.id === "esmeralda" ? "Green as the Andes ♥" : NOTAS_ESPECIALES[pez.id] || "";
        const i = E.img(`pesca/pez_${pez.id}.png`);
        const hd = PECES_HD.has(pez.id);
        const k = !E.listo(i) ? 3 : hd ? pez.rareza >= 5 ? Math.max(2, Math.min(3, Math.floor(232 / i.naturalWidth))) : Math.max(2, Math.min(3, Math.floor(130 / i.naturalWidth))) : Math.max(2, Math.min(4, Math.floor(84 / i.naturalWidth)));
        const w = E.listo(i) ? i.naturalWidth * k : 66;
        const clase = pez.rareza >= 5 ? "leyenda" : pez.rareza === 4 ? "epico" : pez.rareza === 3 ? "raro" : "";
        const cinta = pez.rareza >= 5 ? "LEGENDARY" : pez.rareza === 4 ? "SUPER RARE" : pez.rareza === 3 ? "RARE" : "";
        const chispas = pez.rareza >= 3 ? Array.from({
            length: pez.rareza >= 5 ? 10 : pez.rareza === 4 ? 6 : 4
        }, (_, j) => `<i class="pesca-chispa" style="--x:${[ 6, 92, 14, 84, 50, 2, 96, 30, 70, 40 ][j]}%;--y:${[ 18, 12, 70, 64, 4, 44, 40, 90, 88, 30 ][j]}%;--d:${j * .27 % 1.3}s"></i>`).join("") : "";
        const special=st.capturas.at(-1);
        const antes = st.capturas.slice(0, -1).filter(c => c.id === pez.id);
        const nuevo = !esBasura(pez) && !yaEnLibro(pez.id) && !antes.length;
        const record = !nuevo && cm && cm > Math.max(grandeDe(pez.id), ...antes.map(c => c.cm || 0));
        const gotas = Array.from({
            length: 8
        }, (_, j) => `<i class="pesca-gota" style="--a:${-160 + j * 20}deg;--d:${j % 3 * .04}s"></i>`).join("");
        t.className = `pesca-tarjeta ${clase} con-salto`;
        t.innerHTML = `${pez.rareza >= 4 ? '<span class="pesca-rayos" aria-hidden="true"></span>' : ""}${chispas}${cinta ? `<span class="pesca-cinta">${cinta}</span>` : ""}${nuevo ? '<span class="pesca-sello nuevo">NEW SPECIES!</span>' : record ? `<span class="pesca-sello record">NEW RECORD · ${cm} cm</span>` : ""}<span class="pesca-salto">${gotas}<img class="${hd ? "hd" : ""}" src="${arte(`pesca/pez_${pez.id}.png`)}" alt="" draggable="false" style="width:${w}px" /></span>\n          <span class="pesca-tarjeta-nombre">${pez.nombre}</span>\n          ${estrellas ? `<span class="pesca-tarjeta-estrellas r${pez.rareza}">${estrellas}</span>` : ""}\n          <span class="pesca-tarjeta-sub">${[ cm ? `${cm} cm` : "", puntos ? `+${puntos}` : "", grande ? "Big one!" : "", delDiaHoy ? "Fish of the day! ×2" : "" ].filter(Boolean).join(" · ")}</span>\n          ${nota ? `<span class="pesca-tarjeta-nota">${nota}</span>` : ""}`;
        if (special?.variant || special?.find) {
            const title=t.querySelector(".pesca-tarjeta-nombre");
            if (special.variant) {
                t.querySelector(".pesca-salto img")?.classList.add(special.variant);
                title.textContent=special.variant+" "+pez.nombre;
            } else title.textContent+=" + "+special.find;
        }
        clearTimeout(tarjeta._t);
        tarjeta._t = setTimeout(() => t.classList.add("oculto"), (pez.rareza >= 5 ? 3400 : pez.rareza === 4 ? 2600 : nota ? 2400 : 1600) + (nuevo || record ? 700 : 0));
        if (nuevo || record) setTimeout(() => sonar("hallazgo"), 350);
    }
    function escapar(ahora, texto) {
        if (st.pez && st.pez.mitico) texto = ETERNOS[st.pez.id]?.escapo || SE_ESCAPO_MITICO[st.pez.id] || texto;
        tension.classList.add("oculto");
        ptPanel.classList.add("oculto");
        st.corcho = null;
        st.pez = null;
        st.pelea = null;
        cambiar("escapo", ahora);
        cartel(texto);
        sonar("no");
        pista("Tap to cast");
    }
    function cinematica(pez) {
        const PROLOGO = [ "bai_suzhen", "hilo_rojo", "mariposas" ].includes(pez.id) ? 5 : 0;
        const tIni = reloj();
        let t0 = tIni + PROLOGO * 1e3;
        st.revelando = {
            t0: tIni
        };
        const serpiente = pez.id === "bai_suzhen", esHilo = pez.id === "hilo_rojo", mariposas = pez.id === "mariposas";
        const kanji = serpiente ? "白蛇" : esHilo ? "红线" : mariposas ? "梁祝" : pez.nombre;
        const src = arte(`pesca/celestial_${pez.id}.png`);
        const div = document.createElement("div");
        div.className = `pesca-cine cine-${pez.id}${PROLOGO ? " en-prologo" : ""}`;
        div.innerHTML = `<div class="cine-camara">\n            <i class="cine-cielo"></i><i class="cine-estrellas"></i>\n            <i class="cine-luna"></i>\n            <i class="cine-aurora"></i><i class="cine-rayos"></i>\n            <i class="cine-niebla n1"></i><i class="cine-niebla n2"></i>\n            <i class="cine-agua"></i>\n            ${esHilo ? "" : `<img class="cine-reflejo" src="${src}" alt="" draggable="false" />`}\n            <canvas class="cine-fx"></canvas>\n            <i class="cine-aura"></i>\n            ${serpiente ? `<div class="cine-pintura" aria-label="${pez.nombre}"><canvas class="cine-lienzo"></canvas>${ORBES_SERPIENTE.map(([x, y, t], i) => `<img class="cine-orbe" src="${arte("pesca/celestial_orbe.png")}" alt="" draggable="false" style="--x:${x}%;--y:${y}%;--t:${t}%;--i:${i}" />`).join("")}</div>` : esHilo ? "" : `<img class="cine-criatura" src="${src}" alt="${pez.nombre}" draggable="false" />`}\n            <i class="cine-choque"></i>\n          </div>\n          <canvas class="cine-particulas"></canvas>${mariposas ? `<canvas class="cine-amantes" aria-label="${pez.nombre}"></canvas>` : ""}\n          <div class="cine-kanji">${kanji}</div>\n          ${esHilo ? `<canvas class="cine-hilo" aria-label="${pez.nombre}"></canvas>` : ""}\n          <i class="cine-vineta"></i><i class="cine-destello"></i>\n          <div class="cine-titulo">\n            <span class="cine-raya"><i></i><small>CELESTIAL CATCH</small><i></i></span>\n            <b>${pez.nombre}</b>\n            <span class="cine-leyenda">${LEYENDA_CELESTIAL[pez.id] || ""}</span>\n            <em>+${pez.monedas} coins · ${pez.recaptura ? "Welcome back" : esHilo ? "Red Thread Charm for your room" : "a souvenir for Our Room"}</em>\n            <small class="cine-toca">tap to continue</small>\n          </div>\n          <i class="cine-franja arriba"></i><i class="cine-franja abajo"></i>\n          ${PROLOGO ? '<canvas class="cine-prologo"></canvas>' : ""}`;
        area.appendChild(div);
        let pintarSerpiente = null;
        if (serpiente) {
            const lz = div.querySelector(".cine-lienzo"), cg = lz.getContext("2d");
            const im1 = new Image, im2 = new Image;
            let base = null, orden = null, salida = null, dist = null, dmax = 1;
            im1.src = arte(`pesca/celestial_${pez.id}_pintura.png`);
            im2.src = arte(`pesca/celestial_${pez.id}_orden.png`);
            const leer = i => {
                const c = document.createElement("canvas");
                c.width = i.naturalWidth;
                c.height = i.naturalHeight;
                const x = c.getContext("2d");
                x.drawImage(i, 0, 0);
                return x.getImageData(0, 0, c.width, c.height);
            };
            let ultimoBrillo = -1;
            pintarSerpiente = e => {
                if (!base) {
                    if (!(im1.complete && im1.naturalWidth && im2.complete && im2.naturalWidth)) return;
                    const w = lz.width = im1.naturalWidth, h = lz.height = im1.naturalHeight;
                    base = leer(im1).data;
                    orden = leer(im2).data;
                    salida = cg.createImageData(w, h);
                    dist = new Float32Array(w * h);
                    const cx = w * .42, cy = h * .4;
                    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) dist[y * w + x] = Math.hypot(x - cx, y - cy);
                    dmax = Math.max(...[ [ 0, 0 ], [ w, 0 ], [ 0, h ], [ w, h ] ].map(([x, y]) => Math.hypot(x - cx, y - cy)));
                }
                const p = Math.max(0, Math.min(1, (e - 2.9) / 1.8));
                const R = p * p * (3 - 2 * p) * (dmax + 60);
                const brillo = e > 5.4 ? (e - 5.4) / 2.8 % 1 * 340 - 40 : -999;
                const clave = p < 1 ? -2 : Math.round(brillo);
                if (clave === ultimoBrillo && p >= 1) return;
                ultimoBrillo = clave;
                const o = salida.data;
                for (let j = 0, i = 0; j < dist.length; j++, i += 4) {
                    const a = base[i + 3];
                    const f = Math.max(0, Math.min(1, (R - dist[j]) / 70));
                    if (!a || !f) {
                        o[i + 3] = 0;
                        continue;
                    }
                    let r = base[i], g = base[i + 1], b = base[i + 2];
                    if (p < 1 && f < 1) {
                        const k = 1 - f;
                        r += (255 - r) * k;
                        g += (232 - g) * k;
                        b += (160 - b) * k;
                    }
                    const v = orden[i];
                    if (v) {
                        const d = Math.abs(v - brillo);
                        if (d < 18) {
                            const k = (1 - d / 18) * .5;
                            r += (255 - r) * k;
                            g += (250 - g) * k;
                            b += (228 - b) * k;
                        }
                    }
                    o[i] = r;
                    o[i + 1] = g;
                    o[i + 2] = b;
                    o[i + 3] = a * f;
                }
                cg.putImageData(salida, 0, 0);
            };
        }
        let pasos = [], vib = [];
        const programar = () => {
            pasos.forEach(clearTimeout);
            vib.forEach(clearTimeout);
            const d = Math.max(0, t0 - reloj());
            pasos = (mariposas ? [ [ 0, "encuentro" ], [ 1500, "encuentro" ], [ 3e3, "descubrimiento" ], [ 5e3, "hito" ], [ 5800, "moneda" ] ] : [ [ 0, "grieta" ], [ 1300, "encuentro" ], [ 2700, "descubrimiento" ], [ 4600, "hito" ], [ 5600, "moneda" ] ]).map(([ms, n]) => setTimeout(() => sonar(n), ms + d));
            if (PROLOGO && d > 0) pasos.push(setTimeout(() => sonar("encuentro"), (pez.id === "bai_suzhen" ? 3e3 : mariposas ? 2100 : 1700) - (PROLOGO * 1e3 - d)));
            vib = [ setTimeout(() => vibrar([ 30, 50, 30, 50, 30 ]), 2700 + d), setTimeout(() => vibrar(220), 4600 + d) ];
        };
        programar();
        const pintarPrologo = !PROLOGO ? null : mariposas ? prologoMariposas(div.querySelector(".cine-prologo"), arte(fondoPesca("matcha", "atardecer"))) : hacerPrologo(div.querySelector(".cine-prologo"), pez, arte);
        const pintarAmantes = mariposas ? escenaMariposas(div.querySelector(".cine-amantes"), arte) : null;
        let enPrologo = !!PROLOGO;
        const acabarPrologo = () => {
            if (!enPrologo) return;
            enPrologo = false;
            div.classList.remove("en-prologo");
            const pc = div.querySelector(".cine-prologo");
            if (pc) pc.remove();
        };
        const cv = div.querySelector(".cine-particulas"), g = cv.getContext("2d");
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const ajustar = () => {
            cv.width = Math.round(cv.clientWidth * dpr);
            cv.height = Math.round(cv.clientHeight * dpr);
        };
        ajustar();
        const W = () => cv.width, H = () => cv.height;
        const cols = serpiente ? [ "#ffd9e6", "#ffb6cf", "#fff6fa", "#f59ab9" ] : mariposas ? [ "#8cd8ff", "#ff9cb8", "#ffe0a0", "#fff6ea" ] : [ "#e8304e", "#ff8aa0", "#ffd27a", "#b8102e" ];
        const luz = serpiente ? "255,236,190" : mariposas ? "255,226,170" : "255,190,200";
        const bichos = Array.from({
            length: 34
        }, () => ({
            x: Math.random(),
            y: .55 + Math.random() * .45,
            v: .02 + Math.random() * .05,
            f: Math.random() * 6.28,
            r: 1 + Math.random() * 2.2
        }));
        const petalos = Array.from({
            length: 90
        }, (_, i) => {
            const a = Math.random() * 6.28, v = .12 + Math.random() * .35;
            return {
                x: .5,
                y: .52,
                vx: Math.cos(a) * v,
                vy: Math.sin(a) * v - .12,
                g: .05 + Math.random() * .05,
                giro: Math.random() * 6.28,
                vg: 2 + Math.random() * 4,
                r: 3 + Math.random() * 4,
                c: cols[i % cols.length],
                vida: 0
            };
        });
        const fx = div.querySelector(".cine-fx"), fg = fx.getContext("2d");
        const rgbT = serpiente ? [ 255, 220, 150 ] : mariposas ? [ 255, 206, 140 ] : [ 255, 150, 165 ];
        const T = (a, k = 1) => `rgba(${rgbT[0]},${rgbT[1]},${rgbT[2]},${a * k})`;
        const gotas = Array.from({
            length: 46
        }, () => {
            const a = Math.random() * Math.PI * 2, v = .35 + Math.random() * .9;
            return {
                vx: Math.cos(a) * v * .55,
                vy: -(.6 + Math.random() * 1.1),
                vz: Math.sin(a) * v * .12,
                r: .8 + Math.random() * 1.8
            };
        });
        const haces = Array.from({
            length: 7
        }, (_, i) => ({
            x: (i - 3) * .035 + (Math.random() - .5) * .02,
            w: .02 + Math.random() * .05,
            f: Math.random() * 6.28,
            v: .8 + Math.random() * 1.6
        }));
        const brillos = Array.from({
            length: 60
        }, () => ({
            x: (Math.random() - .5) * .16,
            y: Math.random(),
            f: Math.random() * 6.28,
            w: 3 + Math.random() * 14
        }));
        function efectos(e) {
            const w = fx.width = Math.round(fx.clientWidth * dpr), h = fx.height = Math.round(fx.clientHeight * dpr);
            const cx = w * .5, ag = h * .68, iy = h * .705;
            fg.clearRect(0, 0, w, h);
            fg.globalCompositeOperation = "lighter";
            const luzAgua = Math.min(1, Math.max(0, (e - .6) / 1.5));
            for (const b of brillos) {
                const y = ag + b.y * (h - ag), k = luzAgua * (.25 + .75 * Math.abs(Math.sin(e * 2.2 + b.f))) * (1 - b.y * .6);
                fg.fillStyle = T(.5, k);
                fg.fillRect(cx + b.x * w * (1 + b.y * 1.5) - b.w * dpr / 2, y, b.w * dpr * (1 + b.y), 1.5 * dpr);
            }
            if (e > .3 && e < 1.32) {
                const k = (e - .3) / 1.02, y = -h * .05 + (iy + h * .05) * k * k;
                const est = fg.createLinearGradient(0, y - h * .22, 0, y);
                est.addColorStop(0, T(0));
                est.addColorStop(1, "rgba(255,255,255,.95)");
                fg.strokeStyle = est;
                fg.lineWidth = 2.2 * dpr;
                fg.beginPath();
                fg.moveTo(cx, Math.max(0, y - h * .22 * k));
                fg.lineTo(cx, y);
                fg.stroke();
                const gr = fg.createRadialGradient(cx, y, 0, cx, y, 26 * dpr);
                gr.addColorStop(0, "rgba(255,255,255,1)");
                gr.addColorStop(.25, T(.8));
                gr.addColorStop(1, T(0));
                fg.fillStyle = gr;
                fg.fillRect(cx - 26 * dpr, y - 26 * dpr, 52 * dpr, 52 * dpr);
                fg.fillStyle = T(.35, k * k);
                fg.beginPath();
                fg.ellipse(cx, iy, 40 * dpr * k, 6 * dpr * k, 0, 0, Math.PI * 2);
                fg.fill();
            }
            if (e >= 1.3) {
                const t = e - 1.3;
                if (t < .6) {
                    const gr = fg.createRadialGradient(cx, iy, 0, cx, iy, 160 * dpr);
                    gr.addColorStop(0, `rgba(255,255,255,${.9 * (1 - t / .6)})`);
                    gr.addColorStop(.3, T(.5, 1 - t / .6));
                    gr.addColorStop(1, T(0));
                    fg.fillStyle = gr;
                    fg.beginPath();
                    fg.ellipse(cx, iy, 160 * dpr, 40 * dpr, 0, 0, Math.PI * 2);
                    fg.fill();
                }
                if (t < .55) {
                    const alto = Math.sin(t / .55 * Math.PI) * h * .11;
                    const gr = fg.createLinearGradient(0, iy - alto, 0, iy);
                    gr.addColorStop(0, "rgba(255,255,255,.9)");
                    gr.addColorStop(1, T(.1));
                    fg.fillStyle = gr;
                    fg.beginPath();
                    fg.ellipse(cx, iy - alto / 2, 3.5 * dpr, alto / 2, 0, 0, Math.PI * 2);
                    fg.fill();
                }
                if (t < 1.3) for (const d of gotas) {
                    const x = cx + d.vx * t * h * .6, y = iy + (d.vy * t + 1.6 * t * t) * h * .3 + d.vz * t * h;
                    if (y > iy + d.vz * t * h + 2) continue;
                    fg.fillStyle = `rgba(255,255,255,${.9 * (1 - t / 1.3)})`;
                    fg.beginPath();
                    fg.arc(x, y, d.r * dpr, 0, Math.PI * 2);
                    fg.fill();
                }
                fg.globalCompositeOperation = "source-over";
                const anillo = (rx, ry, fase, ancho, color) => {
                    fg.lineWidth = ancho;
                    fg.strokeStyle = color;
                    fg.beginPath();
                    for (let j = 0; j <= 64; j++) {
                        const th = j / 64 * Math.PI * 2, m = 1 + .035 * Math.sin(th * 3 + fase) + .02 * Math.sin(th * 7 - fase * 1.7);
                        const x = cx + Math.cos(th) * rx * m, y = iy + Math.sin(th) * ry * m;
                        j ? fg.lineTo(x, y) : fg.moveTo(x, y);
                    }
                    fg.stroke();
                };
                for (let i = 0; i < 5; i++) {
                    const ti = t - i * .42;
                    if (ti <= 0 || ti > 4) continue;
                    const k = 1 - Math.pow(1 - Math.min(1, ti / 4), 2.6);
                    const rx = 10 * dpr + k * w * .5, ry = rx * .12, a = Math.pow(1 - ti / 4, 1.5) * (1 - i * .14);
                    for (let q = 0; q < 3; q++) {
                        const d = q * 5 * dpr * (1 + k);
                        anillo(rx - d, ry - d * .12, e * 1.3 + i + q, Math.max(.8, 1.6 - k) * dpr, `rgba(6,12,24,${.45 * a})`);
                        anillo(rx - d, ry - d * .12 - 1.2 * dpr, e * 1.3 + i + q, Math.max(.7, 1.3 - k) * dpr, i === 0 && q === 0 && ti < .8 ? T(.75, a) : `rgba(214,228,255,${.38 * a * (1 - q * .25)})`);
                    }
                }
                fg.globalCompositeOperation = "lighter";
            }
            if (!esHilo && e > 2.6 && e < 5.4) {
                const sube = Math.min(1, (e - 2.6) / 1.4), baja = e > 4.6 ? 1 - (e - 4.6) / .8 : 1;
                for (const b of haces) {
                    const x = cx + b.x * w, ancho = b.w * w * (.5 + sube), alto = ag * sube * 1.05;
                    const a = (.16 + .1 * Math.sin(e * b.v * 3 + b.f)) * baja;
                    for (let k = 0; k < 10; k++) {
                        const y0 = iy - alto * k / 10, y1 = iy - alto * (k + 1) / 10, an = ancho * (.25 + .75 * (k + .5) / 10);
                        const gr = fg.createLinearGradient(x - an, 0, x + an, 0);
                        const al = a * Math.pow(1 - k / 10, 1.6) * (k === 0 ? 1.6 : 1);
                        gr.addColorStop(0, T(0));
                        gr.addColorStop(.5, k < 2 ? `rgba(255,255,255,${al})` : T(al));
                        gr.addColorStop(1, T(0));
                        fg.fillStyle = gr;
                        fg.fillRect(x - an, y1, an * 2, y0 - y1 + 1);
                    }
                }
                const gr = fg.createRadialGradient(cx, iy, 0, cx, iy, 120 * dpr);
                gr.addColorStop(0, `rgba(255,255,255,${.6 * sube * baja})`);
                gr.addColorStop(1, T(0));
                fg.fillStyle = gr;
                fg.beginPath();
                fg.ellipse(cx, iy, 120 * dpr, 22 * dpr, 0, 0, Math.PI * 2);
                fg.fill();
            }
            fg.globalCompositeOperation = "source-over";
        }
        let pintarHilo = null;
        if (esHilo) {
            const guardian = new Image();
            guardian.alt = pez.nombre;
            guardian.draggable = false;
            guardian.style.cssText = "position:absolute;left:50%;top:6%;height:52%;max-width:76%;object-fit:contain;z-index:4;opacity:0;pointer-events:none;image-rendering:pixelated;filter:drop-shadow(0 0 9px #ef486077)";
            guardian.src = src;
            const hv = div.querySelector(".cine-hilo"), hg = hv.getContext("2d");
            hv.after(guardian);
            const VUELO = [ [ .5, .7 ], [ .5, .56 ], [ .55, .32 ], [ .7, .15 ], [ .9, .16 ], [ 1.08, .38 ], [ .95, .62 ], [ .7, .71 ], [ .4, .65 ], [ .15, .5 ], [ -.08, .3 ], [ .08, .1 ], [ .32, .06 ], [ .52, .14 ], [ .64, .3 ], [ .58, .46 ], [ .44, .42 ], [ .4, .24 ], [ .47, .13 ], [ .5, .22 ], [ .5, .344 ] ];
            const F0 = 2.3, F1 = 3.95, F2 = 4.6;
            let geo = null;
            const construir = (w, h) => {
                const P = [];
                const n = VUELO.length;
                for (let i = 0; i < n - 1; i++) {
                    const p0 = VUELO[Math.max(0, i - 1)], p1 = VUELO[i], p2 = VUELO[i + 1], p3 = VUELO[Math.min(n - 1, i + 2)];
                    for (let k = 0; k < 30; k++) {
                        const t = k / 30, t2 = t * t, t3 = t2 * t;
                        const cr = j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
                        P.push([ cr(0) * w, cr(1) * h ]);
                    }
                }
                const nf = P.length, kk = .44 * h / 29;
                for (let j = 0; j <= 260; j++) {
                    const [x, y] = corazonPunto(j / 260 * Math.PI * 2);
                    P.push([ w * .5 + x * kk, h * .42 + y * kk ]);
                }
                const S = [ 0 ];
                for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
                geo = {
                    w: w,
                    h: h,
                    P: P,
                    S: S,
                    Lf: S[nf - 1],
                    Lh: S[S.length - 1] - S[nf - 1]
                };
            };
            const en = s => {
                const {P: P, S: S} = geo;
                s = Math.max(0, Math.min(S[S.length - 1], s));
                let lo = 0, hi = S.length - 1;
                while (hi - lo > 1) {
                    const m = lo + hi >> 1;
                    S[m] <= s ? lo = m : hi = m;
                }
                const k = (s - S[lo]) / (S[hi] - S[lo] || 1);
                return [ P[lo][0] + (P[hi][0] - P[lo][0]) * k, P[lo][1] + (P[hi][1] - P[lo][1]) * k ];
            };
            const chispas = [];
            const chispa = (x, y, v, n) => {
                for (let i = 0; i < n; i++) {
                    const a = Math.random() * Math.PI * 2, vv = v * (.3 + Math.random());
                    chispas.push({
                        x: x,
                        y: y,
                        vx: Math.cos(a) * vv,
                        vy: Math.sin(a) * vv,
                        t: 0,
                        vida: .5 + Math.random() * .8,
                        oro: Math.random() < .45,
                        r: .6 + Math.random() * 1.4
                    });
                }
            };
            let ultCabeza = null, nudoListo = false;
            const rastro = [ [], [] ];
            const suave = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
            pintarHilo = (e, dt) => {
                const w = Math.round(hv.clientWidth * dpr), h = Math.round(hv.clientHeight * dpr);
                if (hv.width !== w || hv.height !== h) {
                    hv.width = w;
                    hv.height = h;
                }
                if (!geo || geo.w !== w || geo.h !== h) construir(w, h);
                hg.clearRect(0, 0, w, h);
                if (e < F0) return;
                const {Lf: Lf, Lh: Lh} = geo, grosor = 2.3 * dpr, cola = Math.min(.85 * w, 900 * dpr);
                if (e < F2 + .3) {
                    let sH, sT;
                    if (e < F1) {
                        const u = (e - F0) / (F1 - F0);
                        sH = Lf * (u - Math.sin(2 * Math.PI * u) * .08);
                    } else sH = Lf + Lh * (1 - Math.pow(1 - Math.min(1, (e - F1) / (F2 - F1)), 1.3));
                    sT = sH - cola;
                    if (e > F2) sT += (Lf - (Lf + Lh - cola)) * suave((e - F2) / .3);
                    sT = Math.max(0, Math.min(sT, Lf));
                    const paso = 4 * dpr, N = Math.ceil((sH - sT) / paso), pts = [];
                    for (let i = 0; i <= N; i++) {
                        const s = sH - i * paso, d = sH - s, [x, y] = en(s), [x2, y2] = en(s + 2 * dpr);
                        let nx = -(y2 - y), ny = x2 - x;
                        const l = Math.hypot(nx, ny) || 1;
                        const amp = s < Lf ? 7 * dpr * Math.min(1, d / (140 * dpr)) * Math.min(1, (Lf - s) / (60 * dpr)) : 0;
                        const o = Math.sin(d * .03 / dpr - e * 13) * amp;
                        pts.push([ x + nx / l * o, y + ny / l * o, d ]);
                    }
                    for (let i = 0; i < pts.length - 1; i += 10) {
                        const tramo = pts.slice(i, i + 11), d = tramo[0][2], s = sH - d;
                        const a = s >= Lf ? 1 : Math.pow(Math.max(0, 1 - d / Math.max(1, Math.min(cola, sH - sT + 1))), .8);
                        trazoSeda(hg, tramo, grosor * (.55 + .45 * a), a, 1.2);
                    }
                    if (e < F2) {
                        const [x, y] = en(sH);
                        hg.globalCompositeOperation = "lighter";
                        const gr = hg.createRadialGradient(x, y, 0, x, y, 26 * dpr);
                        gr.addColorStop(0, "rgba(255,255,255,1)");
                        gr.addColorStop(.18, "rgba(255,200,205,.9)");
                        gr.addColorStop(.5, "rgba(255,60,90,.35)");
                        gr.addColorStop(1, "rgba(255,40,70,0)");
                        hg.fillStyle = gr;
                        hg.fillRect(x - 26 * dpr, y - 26 * dpr, 52 * dpr, 52 * dpr);
                        const fl = hg.createLinearGradient(x - 70 * dpr, 0, x + 70 * dpr, 0);
                        fl.addColorStop(0, "rgba(255,80,110,0)");
                        fl.addColorStop(.5, "rgba(255,235,235,.8)");
                        fl.addColorStop(1, "rgba(255,80,110,0)");
                        hg.fillStyle = fl;
                        hg.fillRect(x - 70 * dpr, y - .8 * dpr, 140 * dpr, 1.6 * dpr);
                        hg.globalCompositeOperation = "source-over";
                        if (ultCabeza) {
                            const v = Math.hypot(x - ultCabeza[0], y - ultCabeza[1]) / Math.max(dt, .001);
                            chispa(x, y, Math.min(140, v * .08) * dpr, Math.min(6, 1 + v / (500 * dpr)) | 0);
                        }
                        ultCabeza = [ x, y ];
                    }
                }
                // Keep the silk prologue. Leave the original heart on screen if the atlas is unavailable.
                const revelar = guardian.complete && guardian.naturalWidth > 0
                    ? suave(Math.min(1, Math.max(0, (e - 4.98) / .75))) : 0;
                if (e >= F2 && revelar < 1) {
                    if (!nudoListo) {
                        nudoListo = true;
                        const [x, y] = en(Lf + Lh / 2);
                        chispa(x, y, 160 * dpr, 90);
                    }
                    const m = suave(Math.min(1, Math.max(0, (e - F2 - .3) / .75)));
                    const flota = e > 5.4 ? Math.sin((e - 5.4) * 1.6) * 3 * dpr : 0;
                    const cy = h * (.42 + (.29 - .42) * m) + flota, kk = h * (.44 + (.29 - .44) * m) / 29, cx = w * .5;
                    const late = 1 + Math.max(0, Math.sin((e - F2) * 2.4)) * .03 * m;
                    const pts = [];
                    for (let j = 0; j <= 200; j++) {
                        const [x, y] = corazonPunto(j / 200 * Math.PI * 2);
                        pts.push([ cx + x * kk * late, cy + y * kk * late ]);
                    }
                    const tip = [ cx, cy + 17 * kk * late ], r = 4.6 * kk;
                    const almas = e > 5.2 ? [ 0, Math.PI ].map((f, i) => {
                        const a = (e - 5.2) * 1.7 + f, en = Math.min(1, (e - 5.2) / .8);
                        const p = [ cx + Math.cos(a) * 22 * kk, cy + 2 * kk + Math.sin(a) * 6 * kk - Math.cos(a) * 3 * kk ];
                        const cola = rastro[i];
                        cola.push(p);
                        if (cola.length > 26) cola.shift();
                        return {
                            p: p,
                            delante: Math.sin(a) > 0,
                            en: en,
                            c: i ? "255,150,180" : "255,220,150",
                            cola: cola
                        };
                    }) : [];
                    const alma = q => {
                        hg.globalCompositeOperation = "lighter";
                        for (let k = 1; k < q.cola.length; k++) {
                            hg.strokeStyle = `rgba(${q.c},${k / q.cola.length * .5 * q.en})`;
                            hg.lineWidth = k / q.cola.length * 3 * dpr;
                            hg.beginPath();
                            hg.moveTo(q.cola[k - 1][0], q.cola[k - 1][1]);
                            hg.lineTo(q.cola[k][0], q.cola[k][1]);
                            hg.stroke();
                        }
                        const rr = (q.delante ? 16 : 11) * dpr, [x, y] = q.p;
                        const gr = hg.createRadialGradient(x, y, 0, x, y, rr);
                        gr.addColorStop(0, `rgba(255,255,255,${q.en})`);
                        gr.addColorStop(.25, `rgba(${q.c},${.8 * q.en})`);
                        gr.addColorStop(1, `rgba(${q.c},0)`);
                        hg.fillStyle = gr;
                        hg.fillRect(x - rr, y - rr, rr * 2, rr * 2);
                        hg.globalCompositeOperation = "source-over";
                    };
                    almas.filter(q => !q.delante).forEach(alma);
                    const crece = suave(Math.min(1, Math.max(0, (e - 5.05) / .8)));
                    if (crece > 0) for (const sg of [ -1, 1 ]) {
                        const cab = [], x0 = cx + sg * r * .75, y0 = tip[1] + r, dist = w * .5 + 20 * dpr - r;
                        for (let i = 0; i <= 60; i++) {
                            const u = i / 60 * crece;
                            cab.push([ x0 + sg * dist * u, y0 + (h * .3 - y0) * u + Math.sin(Math.PI * u) * h * .07 + Math.sin(u * 9 - e * 2) * 3 * dpr * u ]);
                        }
                        trazoSeda(hg, cab, grosor * .6, .85, .8);
                    }
                    hg.globalCompositeOperation = "lighter";
                    const gr = hg.createRadialGradient(cx, cy, 0, cx, cy, 24 * kk);
                    gr.addColorStop(0, `rgba(255,80,110,${.22 + .08 * Math.sin(e * 2.4)})`);
                    gr.addColorStop(1, "rgba(255,60,90,0)");
                    hg.fillStyle = gr;
                    hg.fillRect(cx - 24 * kk, cy - 24 * kk, 48 * kk, 48 * kk);
                    hg.globalCompositeOperation = "source-over";
                    if (e >= F2 + .3) trazoSeda(hg, pts, grosor * (1.1 - .15 * m), 1, 1.3);
                    if (e > 5.3) {
                        const u = (e - 5.3) * .42 % 1, i0 = Math.floor(u * 200);
                        const tramo = [];
                        for (let i = -14; i <= 14; i++) tramo.push(pts[(i0 + i + 200) % 200]);
                        hg.globalCompositeOperation = "lighter";
                        hg.lineCap = "round";
                        hg.strokeStyle = "rgba(255,225,225,.55)";
                        hg.lineWidth = grosor * 1.2;
                        hg.beginPath();
                        tramo.forEach((p, k) => k ? hg.lineTo(p[0], p[1]) : hg.moveTo(p[0], p[1]));
                        hg.stroke();
                        hg.globalCompositeOperation = "source-over";
                    }
                    const q = Math.min(1, (e - F2 - .12) / .45);
                    if (q > 0) dibujarNudo(hg, tip[0], tip[1], r, e, q < 1 ? 1 + Math.sin(q * Math.PI) * .25 - (1 - q) * .9 : 1);
                    almas.filter(q => q.delante).forEach(alma);
                }
                guardian.style.opacity = String(revelar);
                guardian.style.transform = `translate(-50%, ${(1 - revelar) * 38 + Math.sin(e * 1.55) * 1.4}%)`;
                hv.style.opacity = String(1 - revelar);
                hg.globalCompositeOperation = "lighter";
                for (let i = chispas.length - 1; i >= 0; i--) {
                    const c = chispas[i];
                    c.t += dt;
                    if (c.t > c.vida) {
                        chispas.splice(i, 1);
                        continue;
                    }
                    c.vx *= 1 - dt * 2;
                    c.vy = c.vy * (1 - dt * 2) + 40 * dpr * dt;
                    c.x += c.vx * dt;
                    c.y += c.vy * dt;
                    const a = 1 - c.t / c.vida, rr = c.r * dpr * 3;
                    const gr = hg.createRadialGradient(c.x, c.y, 0, c.x, c.y, rr);
                    gr.addColorStop(0, c.oro ? `rgba(255,230,160,${a})` : `rgba(255,140,160,${a})`);
                    gr.addColorStop(1, "rgba(255,80,100,0)");
                    hg.fillStyle = gr;
                    hg.fillRect(c.x - rr, c.y - rr, rr * 2, rr * 2);
                }
                hg.globalCompositeOperation = "source-over";
            };
        }
        let vivo = true, ult = performance.now();
        const anima = t => {
            if (!vivo) return;
            const dt = Math.min(.05, (t - ult) / 1e3), e = (reloj() - t0) / 1e3;
            ult = t;
            if (enPrologo) {
                if (e < 0) {
                    pintarPrologo(e + PROLOGO, dt);
                    requestAnimationFrame(anima);
                    return;
                }
                acabarPrologo();
            }
            if (pintarAmantes) {
                pintarAmantes(e, matchMedia("(prefers-reduced-motion: reduce)").matches);
                requestAnimationFrame(anima);
                return;
            }
            if (cv.width !== Math.round(cv.clientWidth * dpr)) ajustar();
            g.clearRect(0, 0, W(), H());
            if (e < 6) efectos(e); else if (fx.width) fg.clearRect(0, 0, fx.width, fx.height);
            if (pintarSerpiente && e > 2.8) pintarSerpiente(e);
            if (pintarHilo) pintarHilo(e, dt);
            if (e > 2.7) {
                g.globalCompositeOperation = "lighter";
                for (const q of bichos) {
                    q.y -= q.v * dt;
                    q.f += dt * 3;
                    if (q.y < .1) q.y = 1;
                    const a = Math.min(1, (e - 2.7) / 1.5) * (.45 + .55 * Math.abs(Math.sin(q.f)));
                    const x = (q.x + Math.sin(q.f * .4) * .01) * W(), y = q.y * H(), r = q.r * dpr * 4;
                    const gr = g.createRadialGradient(x, y, 0, x, y, r);
                    gr.addColorStop(0, `rgba(${luz},${a})`);
                    gr.addColorStop(1, `rgba(${luz},0)`);
                    g.fillStyle = gr;
                    g.fillRect(x - r, y - r, r * 2, r * 2);
                }
                g.globalCompositeOperation = "source-over";
            }
            if (e > 4.6) for (const q of petalos) {
                q.vida += dt;
                q.vx *= 1 - dt * .9;
                q.vy = q.vy * (1 - dt * .9) + q.g * dt;
                q.x += (q.vx + Math.sin(q.giro * .7) * .015) * dt;
                q.y += q.vy * dt;
                q.giro += q.vg * dt;
                if (q.y > 1.1) {
                    q.y = -.05;
                    q.x = Math.random();
                    q.vx = 0;
                    q.vy = .04;
                }
                g.save();
                g.translate(q.x * W(), q.y * H());
                g.rotate(q.giro * .5);
                g.scale(Math.cos(q.giro), 1);
                g.globalAlpha = Math.min(1, q.vida * 3) * .95;
                g.fillStyle = q.c;
                g.beginPath();
                g.ellipse(0, 0, q.r * dpr, q.r * dpr * .55, 0, 0, Math.PI * 2);
                g.fill();
                g.restore();
            }
            requestAnimationFrame(anima);
        };
        requestAnimationFrame(anima);
        const cerrar = e => {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            if (enPrologo) {
                t0 = reloj();
                acabarPrologo();
                programar();
                return;
            }
            if (reloj() - t0 < (esHilo ? 5800 : 5200)) return;
            vivo = false;
            pasos.forEach(clearTimeout);
            vib.forEach(clearTimeout);
            div.removeEventListener("pointerdown", cerrar);
            div.classList.add("saliendo");
            setTimeout(() => div.remove(), 700);
            st.empezo += reloj() - tIni;
            st.revelando = null;
            cambiar("listo");
            pista("Tap to cast");
            if (st.trasRevelar) {
                const f = st.trasRevelar;
                st.trasRevelar = null;
                setTimeout(f, 800);
            }
        };
        div.addEventListener("pointerdown", cerrar);
    }
    function eterna(pez) {
        const ini = reloj();
        st.revelando = {
            t0: ini
        };
        cinematicaEterna(area, pez, {
            arte: arte,
            sonar: sonar,
            vibrar: vibrar,
            reloj: reloj,
            alCerrar: () => {
                st.empezo += reloj() - ini;
                st.revelando = null;
                cambiar("listo");
                pista("Tap to cast");
                if (st.trasRevelar) {
                    const f = st.trasRevelar;
                    st.trasRevelar = null;
                    setTimeout(f, 800);
                }
            }
        });
    }
    function revelar(pez, cm) {
        const recaptura = (pez.celestial ? yaCelestial(pez.id) : !!opts.yaEnLibro?.(pez.id)) ||
            st.capturas.slice(0, -1).some(c => c.id === pez.id);
        pez = { ...pez, recaptura, monedas: premioCapturaEspecial(pez, recaptura) };
        if (pez.eterno) return eterna(pez);
        if (pez.celestial) return cinematica(pez);
        const t0 = reloj();
        st.revelando = {
            t0: t0
        };
        const div = document.createElement("div");
        div.className = `pesca-revela pr-${pez.id}`;
        div.innerHTML = `<i class="pr-rayos" aria-hidden="true"></i>\n          <div class="pr-titulo">✦ MYTHIC CATCH ✦</div>\n          <div class="pr-escena">\n            <i class="pr-onda" aria-hidden="true"></i><i class="pr-onda pr-onda2" aria-hidden="true"></i>\n            <img class="pr-criatura" src="${arte(`pesca/mitico_${pez.id}.webp`)}" alt="${pez.nombre}" draggable="false" />\n            ${Array.from({
            length: 10
        }, (_, j) => `<i class="pr-gota" style="--x:${j * 37 % 100}%;--d:${(j * .13).toFixed(2)}s;--h:${40 + j * 23 % 50}px"></i>`).join("")}\n          </div>\n          <div class="pr-pie"><b>${pez.nombre}</b><span>${LEYENDA_MITICO[pez.id] || ""}</span><em>+${pez.monedas} coins${pez.recaptura ? " · Welcome back" : cm ? ` · ${(cm / 100).toFixed(1)} m` : ""}</em><small>tap to continue</small></div>`;
        area.appendChild(div);
        const cerrar = e => {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            if (reloj() - t0 < 1500) return;
            div.removeEventListener("pointerdown", cerrar);
            div.classList.add("saliendo");
            setTimeout(() => div.remove(), 300);
            st.empezo += reloj() - t0;
            st.revelando = null;
            cambiar("listo");
            pista("Tap to cast");
            if (st.trasRevelar) {
                const f = st.trasRevelar;
                st.trasRevelar = null;
                setTimeout(f, 500);
            }
        };
        div.addEventListener("pointerdown", cerrar);
    }
    function posCorcho() {
        if (!st.corcho) return null;
        if (!st.pelea) return {
            ...st.corcho
        };
        const d = Math.max(0, Math.min(1.3, st.pelea.dist));
        return {
            x: ORILLA[0] + (st.corcho.x - ORILLA[0]) * Math.min(1, d) + (d > 1 ? (d - 1) * 40 : 0),
            y: ORILLA[1] + (st.corcho.y - ORILLA[1]) * Math.min(1, d)
        };
    }
    function cara() {
        if (st.estado === "atrapado") return esBasura(st.salto && st.salto.pez) ? "neutral" : "euforico";
        if (st.estado === "escapo") return "triste";
        if (st.estado === "pelea") return st.pelea && st.pelea.fase === "tiron" ? "sorprendido" : "curioso";
        if (st.estado === "pica") return "sorprendido";
        return "feliz";
    }
    function dibujar(ahora) {
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.clearRect(0, 0, MW, MH);
        const f = fondoDe();
        if (E.listo(f)) m.drawImage(f, 0, 0);
        const event=eventFor[lugar];
        if(event){
            m.save();
            const t=ahora/1000;
            if(event==="Red moon"){
                m.fillStyle="rgba(190,50,37,.17)";m.fillRect(0,0,MW,MH);
                m.fillStyle="#ed906a";
                for(let j=-8;j<=8;j++){
                    const r=Math.round(Math.sqrt(72-j*j));
                    m.fillRect(238-r,27+j,2*r,1);
                }
                m.fillStyle="#f5a86888";
                for(let i=0;i<12;i++)m.fillRect(233+Math.round(4*Math.sin(i+t)),68+i*3,10-i/2,1);
            } else if(event==="Shooting stars"){
                const x=(t%5)*70;
                for(let i=0;i<16;i++){
                    m.fillStyle=i<3?"#fff4c8":"#f4c5ad77";
                    m.fillRect(260-Math.round(x)+i,Math.round(6+(x-i)/3),1,1);
                }
            } else for(let i=0;i<14;i++){
                const mist=event==="River mist";
                const x=Math.floor((t*(mist?5:13)+i*73)%(MW+65))-60;
                const y=mist?54+i%5*4:72+i%5*4+Math.round(Math.sin(t*3+i));
                m.fillStyle=mist?"#e9eee938":"#20374788";
                m.fillRect(x,y,mist?60:6,mist?5:2);
                if(!mist)m.fillRect(x-1,y-1,1,4);
            }
            m.restore();
        }
        {
            const tt = ahora / 1e3, HOR = 64;
            if (!st.brillosAgua) st.brillosAgua = Array.from({
                length: 40
            }, () => ({
                x: Math.random() * 360,
                y: HOR + 4 + Math.random() * 92,
                f: Math.random() * 6.28,
                v: 2 + Math.random() * 4,
                w: 2 + Math.floor(Math.random() * 4)
            }));
            for (let i = 0; i < 6; i++) {
                m.fillStyle = `rgba(255,255,255,${(noche ? .025 : .05) + .03 * Math.sin(tt + i)})`;
                m.fillRect(0, Math.round(HOR + 2 + (tt * 6 + i * 16) % 96), MW, 1);
            }
            for (const b of st.brillosAgua) {
                const a = Math.sin(tt * 1.6 + b.f);
                if (a < .2) continue;
                m.fillStyle = noche ? `rgba(190,200,240,${.5 * a})` : `rgba(235,250,255,${.75 * a})`;
                m.fillRect(Math.round((b.x + tt * b.v) % 370 - 5), Math.round(b.y), b.w, 1);
            }
        }
        if (lluvia) {
            m.fillStyle = "rgba(40,50,70,0.22)";
            m.fillRect(0, 0, MW, MH);
        }
        const eterno = st.pez && st.pez.eterno && (st.estado === "pica" || st.estado === "pelea") ? st.pez.id : null;
        if (!eterno) st.eternoT = null;
        if (eterno) {
            if (!st.eternoT) st.eternoT = ahora;
            const c = posCorcho() || { x: 240, y: 110 };
            cieloEterno(m, eterno, {
                t: (ahora - st.eternoT) / 1e3,
                pelea: st.estado === "pelea",
                captura: st.pelea ? st.pelea.captura || 0 : 0,
                x: c.x,
                y: c.y
            });
        } else if (st.pez && st.pez.mitico && (st.estado === "pica" || st.estado === "pelea")) {
            const P = CIELO_MITICO[st.pez.id] || CIELO_MITICO.dragon_jade, HOR = 70, tt = ahora / 1e3;
            if (!st.tormenta) {
                st.tormenta = ahora;
                st.proxRayo = ahora + 450;
                st.gotasM = Array.from({
                    length: 90
                }, () => ({
                    x: Math.random() * (MW + 60),
                    y: Math.random() * MH,
                    v: 140 + Math.random() * 90
                }));
                st.nubesM = Array.from({
                    length: 7
                }, (_, i) => ({
                    x: i * 60 + Math.random() * 30,
                    y: 4 + Math.random() * 26,
                    w: 40 + Math.random() * 40,
                    v: 6 + Math.random() * 8
                }));
                st.estrellasM = Array.from({
                    length: 40
                }, () => ({
                    x: Math.random() * MW,
                    y: Math.random() * (HOR - 8),
                    f: Math.random() * 6.28
                }));
            }
            const k = Math.min(1, (ahora - st.tormenta) / 1400), pelea = st.estado === "pelea";
            const rgb = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
            const cielo = m.createLinearGradient(0, 0, 0, HOR + 6);
            cielo.addColorStop(0, rgb(P.arriba, .86 * k));
            cielo.addColorStop(1, rgb(P.horizonte, .7 * k));
            m.fillStyle = cielo;
            m.fillRect(0, 0, MW, HOR + 6);
            m.fillStyle = rgb(P.agua, .5 * k);
            m.fillRect(0, HOR + 6, MW, MH - HOR - 6);
            if (P.celeste) {
                for (const e of st.estrellasM) {
                    m.fillStyle = `rgba(255,255,255,${k * (.35 + .4 * Math.abs(Math.sin(tt * 2 + e.f)))})`;
                    m.fillRect(Math.round(e.x), Math.round(e.y), 1, 1);
                }
                for (let c = 0; c < 3; c++) {
                    const col = P.aurora[c % P.aurora.length];
                    for (let x = 0; x < MW; x += 2) {
                        const y = 10 + c * 9 + Math.sin(x * .028 + tt * .9 + c * 2) * 7 + Math.sin(x * .07 - tt * 1.3) * 2;
                        const a = k * (.16 + .1 * Math.sin(x * .05 + tt * 2 + c)) * (pelea ? 1.3 : 1);
                        m.fillStyle = rgb(col, a);
                        m.fillRect(x, Math.round(y), 2, 10);
                        m.fillStyle = rgb(col, a * .5);
                        m.fillRect(x, Math.round(y) + 10, 2, 6);
                    }
                }
            } else {
                if (!st.nubesM2 || st.nubesM2.id !== st.pez.id) {
                    st.nubesM2 = {
                        id: st.pez.id,
                        lista: [ [ 120, 30, 6, 4 ], [ 90, 24, 150, 14 ], [ 140, 34, 250, 2 ], [ 70, 20, 330, 18 ], [ 100, 26, 40, 22 ] ].map(([w, h, x, y], i) => ({
                            img: nubeTormenta(w, h, P, i + 1),
                            x: x,
                            y: y,
                            v: i % 2 ? 7 : 4
                        }))
                    };
                }
                const flash = st.rayo && ahora - st.rayo.t0 < 300 ? 1 - (ahora - st.rayo.t0) / 300 : 0;
                for (const n of st.nubesM2.lista) {
                    n.x -= n.v / 60;
                    if (n.x < -n.img.width) n.x = MW + 4;
                    m.globalAlpha = k * .95;
                    m.drawImage(n.img, Math.round(n.x), n.y);
                    if (flash > 0) {
                        m.globalCompositeOperation = "lighter";
                        m.globalAlpha = flash * .45;
                        m.drawImage(n.img, Math.round(n.x), n.y);
                        m.globalCompositeOperation = "source-over";
                    }
                }
                m.globalAlpha = 1;
                for (let c = 1; c < 3; c++) {
                    const yb = 14 + c * 17, an = 9 + c * 3;
                    for (let x = 0; x < MW; x += 3) {
                        const a = k * (.1 + .08 * Math.sin(x * .02 + tt * (.5 + c * .2) + c * 2)) * (1 - c * .15);
                        if (a <= .02) continue;
                        m.fillStyle = rgb(P.acento, a * .55);
                        m.fillRect(x, Math.round(yb + Math.sin(x * .015 - tt * .4 + c) * 4), 3, an);
                    }
                }
                if (!st.motasM) st.motasM = Array.from({
                    length: 26
                }, () => ({
                    x: Math.random() * MW,
                    y: HOR + Math.random() * (MH - HOR),
                    v: 6 + Math.random() * 10,
                    f: Math.random() * 6.28
                }));
                for (const q of st.motasM) {
                    q.y -= q.v / 60;
                    if (q.y < 4) {
                        q.y = HOR + 10 + Math.random() * (MH - HOR - 10);
                        q.x = Math.random() * MW;
                    }
                    const a = k * (.4 + .4 * Math.sin(tt * 3 + q.f));
                    m.fillStyle = rgb(P.acento, a);
                    m.fillRect(Math.round(q.x + Math.sin(tt + q.f) * 3), Math.round(q.y), 1, 1);
                    if (a > .6) {
                        m.fillStyle = rgb(P.acento, (a - .6) * .8);
                        m.fillRect(Math.round(q.x + Math.sin(tt + q.f) * 3) - 1, Math.round(q.y), 3, 1);
                    }
                }
            }
            const late = .5 + .5 * Math.sin(tt * 3);
            m.fillStyle = rgb(P.acento, (.35 + .3 * late) * k);
            m.fillRect(0, HOR + 5, MW, 1);
            m.fillStyle = rgb(P.acento, (.12 + .1 * late) * k);
            m.fillRect(0, HOR + 2, MW, 3);
            m.fillRect(0, HOR + 6, MW, 2);
            m.fillStyle = rgb(P.lluvia, .5 * k);
            const nG = pelea ? st.gotasM.length : st.gotasM.length * .6;
            for (let i = 0; i < nG; i++) {
                const g = st.gotasM[i];
                g.y += g.v / 60;
                g.x -= g.v / 60 * .35;
                if (g.y > MH) {
                    g.y = -6;
                    g.x = Math.random() * (MW + 60);
                }
                m.fillRect(Math.round(g.x), Math.round(g.y), 1, 4);
            }
            if (ahora >= st.proxRayo) {
                st.rayo = {
                    t0: ahora,
                    x: 150 + Math.random() * 190,
                    semilla: Math.random() * 100
                };
                st.proxRayo = ahora + (pelea ? 1300 : 1800) + Math.random() * 2e3;
                sonar("no");
                vibrar([ 30, 40, 60 ]);
            }
            if (st.rayo && ahora - st.rayo.t0 < 300) {
                const f = 1 - (ahora - st.rayo.t0) / 300;
                m.fillStyle = rgb(P.rayo, .32 * f);
                m.fillRect(0, 0, MW, MH);
                m.fillStyle = rgb(P.rayo, f);
                let rx = st.rayo.x;
                for (let ry = 0; ry < HOR; ry += 3) {
                    rx += Math.sin(ry * 1.7 + st.rayo.semilla) * 3;
                    m.fillRect(Math.round(rx), ry, 2, 3);
                    if (ry % 12 === 6) m.fillRect(Math.round(rx) + 2, ry + 2, 3, 1);
                }
                m.fillStyle = rgb(P.rayo, .6 * f);
                m.fillRect(Math.round(rx) - 6, HOR + 6, 14, 1);
            }
        } else if (st.tormenta) st.tormenta = null;
        for (const s of st.sombras) {
            // los demás peces se esconden cuando llega un eterno
            if (eterno) break;
            s.x += s.dir * s.v / 60;
            if (s.x > 350 || s.x < 150) s.dir *= -1;
            siluetaPez(m, s.x, s.y + Math.sin(ahora / 900 + s.v) * 2, s.dir, 10 + s.v * .5, ahora / 1e3 + s.v, noche ? .75 : .85, noche ? "6,10,30" : "16,46,66");
        }
        const respira = Math.floor(ahora / 800) % 2 && st.estado !== "pelea" ? 0 : -1;
        E.mascotaEn(m, {
            cara: cara(),
            x: PJ_X,
            pie: PIE + respira,
            pose: "sentado",
            sombra: false
        });
        const ten = st.pelea ? Math.min(1, st.pelea.tension) : 0;
        const tiembla = st.estado === "pelea" ? Math.sin(ahora / 50) * (st.pelea.fase === "tiron" ? 1.5 : .5) : 0;
        const punta = [ PUNTA[0] - ten * 4, PUNTA[1] + ten * 10 + tiembla ];
        const colCana = {
            bambu: [ "rgb(110,78,52)", "rgb(88,60,40)" ],
            cana_fibra: [ "rgb(226,230,236)", "rgb(60,120,200)" ],
            cana_carbono: [ "rgb(70,70,80)", "rgb(40,40,48)" ],
            cana_oro: [ "rgb(255,220,110)", "rgb(200,140,40)" ],
            cana_jade: [ "rgb(107,190,150)", "rgb(40,108,91)" ],
            cana_eterna: [ "rgb(84,112,208)", "rgb(255,221,116)" ]
        }[idCana] || [ "rgb(110,78,52)", "rgb(88,60,40)" ];
        const medio = [ (MANO[0] + punta[0]) / 2 + ten * 2, (MANO[1] + punta[1]) / 2 + ten * 3 ];
        linea(MANO, medio, colCana[0]);
        linea(medio, punta, colCana[0]);
        linea([ MANO[0] + 1, MANO[1] ], [ medio[0] + 1, medio[1] ], colCana[1]);
        if (idCana === "cana_eterna") for (let i = 0; i < 4; i++) {
            // estrellas que suben por la vara hasta la punta
            const q = (ahora / 1600 + i / 4) % 1, [ a, b, u ] = q < .5 ? [ MANO, medio, q * 2 ] : [ medio, punta, q * 2 - 1 ];
            m.fillStyle = i % 2 ? "rgb(255,246,200)" : "rgb(255,255,255)";
            m.fillRect(Math.round(a[0] + (b[0] - a[0]) * u), Math.round(a[1] + (b[1] - a[1]) * u), 1, 1);
        }
        let c = posCorcho();
        if (st.estado === "tirando_linea") {
            const t = Math.min(1, (ahora - st.t) / 450);
            c = {
                x: punta[0] + (st.corcho.x - punta[0]) * t,
                y: punta[1] + (st.corcho.y - punta[1]) * t - Math.sin(t * Math.PI) * 26
            };
            if (t >= 1) {
                cambiar("esperando", ahora);
                st.picaEn = ahora + 1200 + Math.random() * 3300;
            }
        }
        if (c) {
            let cy = c.y;
            if (st.estado === "esperando") cy += Math.floor(ahora / 500) % 2;
            if (st.estado === "pica") cy += 2;
            if (st.estado === "pelea") cy += 1 + Math.floor(ahora / 90) % 2;
            const tensa = st.estado === "pelea" ? 1 - Math.min(1, ten * 1.5) : 1;
            const pasos = 24;
            for (let i = 0; i <= pasos; i++) {
                const t = i / pasos;
                const x = punta[0] + (c.x - punta[0]) * t;
                const y = punta[1] + (cy - punta[1]) * t + Math.sin(t * Math.PI) * 6 * tensa;
                m.fillStyle = ten > .75 ? "rgba(255,140,120,0.95)" : noche ? "rgba(200,200,230,0.8)" : "rgba(250,250,250,0.9)";
                m.fillRect(Math.round(x), Math.round(y), 1, 1);
            }
            const x = Math.round(c.x);
            const y = Math.round(cy);
            if (st.estado === "pelea") {
                const p = st.pelea;
                const tam = st.pez && st.pez.cm ? Math.min(14, 5 + (st.cm || 20) / 18) : 5;
                const raro = st.pez ? st.pez.rareza : 0;
                const dx = Math.sin(ahora / 160) * 3;
                if (raro >= 4) {
                    const acB = st.pez.mitico ? acentoDe(st.pez.id) : raro >= 5 ? [ 255, 210, 110 ] : [ 150, 220, 255 ];
                    const lat = .5 + .5 * Math.sin(ahora / 260), R = 14 + tam + lat * 3;
                    m.globalCompositeOperation = "lighter";
                    m.save();
                    m.translate(x + dx, y + 4);
                    m.scale(1, .38);
                    const gl = m.createRadialGradient(0, 0, 0, 0, 0, R);
                    gl.addColorStop(0, `rgba(${acB[0]},${acB[1]},${acB[2]},${.42 + .18 * lat})`);
                    gl.addColorStop(.45, `rgba(${acB[0]},${acB[1]},${acB[2]},${.16 + .08 * lat})`);
                    gl.addColorStop(1, `rgba(${acB[0]},${acB[1]},${acB[2]},0)`);
                    m.fillStyle = gl;
                    m.fillRect(-R, -R, R * 2, R * 2);
                    m.restore();
                    for (let i = 0; i < (raro >= 5 ? 6 : 4); i++) {
                        const vida = (ahora / 1400 + i * .29) % 1, a = Math.sin(vida * Math.PI);
                        const px = Math.round(x + dx + Math.sin(i * 2.3 + ahora / 700) * (tam + 6)), py = Math.round(y + 2 - vida * 18);
                        m.fillStyle = `rgba(${acB[0]},${acB[1]},${acB[2]},${.9 * a})`;
                        m.fillRect(px, py, 1, 1);
                        if (a > .6) {
                            m.fillStyle = `rgba(255,255,255,${(a - .6) * 2})`;
                            m.fillRect(px - 2, py, 5, 1);
                            m.fillRect(px, py - 2, 1, 5);
                        }
                    }
                    m.globalCompositeOperation = "source-over";
                }
                {
                    const tir = p.fase === "tiron", va = Math.cos(ahora / 160) > 0 ? 1 : -1, fz = tir ? 1 : .55;
                    const esp = raro >= 5 ? "255,236,170" : raro >= 4 ? "200,236,255" : noche ? "200,210,240" : "240,250,255";
                    for (let k = 1; k < 8; k++) {
                        const al = (.55 - k * .06) * fz;
                        m.fillStyle = `rgba(${esp},${al})`;
                        const ex = Math.round(x + dx - va * k * 2.4), ab = k * (tir ? 1 : .7);
                        m.fillRect(ex, Math.round(y + 3 - ab * .6), 2, 1);
                        m.fillRect(ex, Math.round(y + 4 + ab * .6), 2, 1);
                    }
                    for (let i = 0; i < 2; i++) {
                        const k = (ahora / (tir ? 500 : 900) + i / 2) % 1, r = 3 + k * (tam + 8);
                        m.strokeStyle = `rgba(${esp},${.5 * (1 - k) * fz})`;
                        m.lineWidth = 1;
                        m.beginPath();
                        m.ellipse(x + dx + .5, y + 3.5, r, r * .32, 0, 0, Math.PI * 2);
                        m.stroke();
                    }
                    m.fillStyle = `rgba(${esp},${.7 * fz})`;
                    for (let i = 0; i < (tir ? 6 : 3); i++) m.fillRect(Math.round(x + dx - 4 + (ahora / 50 + i * 41) % 9), y + 2 + i % 2, 1, 1);
                }
                if (p.fase === "tiron") {
                    m.fillStyle = "rgba(240,250,255,0.85)";
                    for (let i = 0; i < 6; i++) m.fillRect(x - 6 + (ahora / 40 + i * 37) % 13, y - 1 - i % 3, 1, 1);
                    m.fillStyle = "rgb(214,70,64)";
                    m.fillRect(x + 6, y - 12, 2, 5);
                    m.fillRect(x + 6, y - 6, 2, 1);
                    m.fillRect(x + 9, y - 12, 2, 5);
                    m.fillRect(x + 9, y - 6, 2, 1);
                }
                if (p.salto) {
                    const k = Math.min(1.15, (p.t - p.salto.t0) / p.salto.dur);
                    const alto = Math.sin(Math.min(1, k) * Math.PI * .5) * 20;
                    const i = st.pez && !st.pez.mitico ? E.img(`pesca/pez_${st.pez.id}.png`) : null;
                    const fx = x, fy = Math.round(y - 6 - alto);
                    let rad = 10;
                    const acS = st.pez && st.pez.mitico ? acentoDe(st.pez.id) : st.pez && st.pez.rareza >= 5 ? [ 255, 214, 110 ] : [ 255, 255, 255 ];
                    for (let j = 0; j < 14; j++) {
                        const a = -Math.PI / 2 + (j / 13 - .5) * 2, vida = (k * 1.3 + j * .07) % 1, v = 10 + j % 4 * 4;
                        m.fillStyle = `rgba(235,248,255,${.85 * (1 - vida)})`;
                        m.fillRect(Math.round(x + Math.cos(a) * v * vida), Math.round(y + 1 + Math.sin(a) * v * vida + 14 * vida * vida), 1 + j % 2, 1);
                    }
                    const grande = eterno && E.img(`pesca/pez_${eterno}.png`);
                    if (grande && E.listo(grande)) {
                        saltoEterno(m, eterno, grande, fx, fy - 18, ahora / 1e3);
                        rad = 24;
                    } else if (i && E.listo(i)) {
                        m.drawImage(i, Math.round(fx - i.naturalWidth / 2), Math.round(fy - i.naturalHeight / 2));
                        rad = Math.max(i.naturalWidth, i.naturalHeight) / 2 + 3;
                    } else {
                        const col = m.createLinearGradient(0, y + 2, 0, fy - 14);
                        col.addColorStop(0, "rgba(235,248,255,0.85)");
                        col.addColorStop(1, "rgba(235,248,255,0)");
                        m.fillStyle = col;
                        m.beginPath();
                        m.moveTo(fx - 7, y + 2);
                        m.quadraticCurveTo(fx - 3, fy, fx, fy - 14);
                        m.quadraticCurveTo(fx + 3, fy, fx + 7, y + 2);
                        m.fill();
                        m.globalCompositeOperation = "lighter";
                        const gl = m.createRadialGradient(fx, fy, 0, fx, fy, 16);
                        gl.addColorStop(0, `rgba(${acS[0]},${acS[1]},${acS[2]},0.55)`);
                        gl.addColorStop(1, `rgba(${acS[0]},${acS[1]},${acS[2]},0)`);
                        m.fillStyle = gl;
                        m.fillRect(fx - 16, fy - 16, 32, 32);
                        m.globalCompositeOperation = "source-over";
                        for (let j = 0; j < 10; j++) {
                            const a = j / 10 * Math.PI * 2 + k * 3;
                            m.fillStyle = "rgba(245,252,255,0.9)";
                            m.fillRect(Math.round(fx + Math.cos(a) * 9), Math.round(fy - 4 + Math.sin(a) * 5), 1, 1);
                        }
                        rad = 17;
                    }
                    const err = Math.abs(p.t - (p.salto.t0 + p.salto.dur)), listo = err < margenSalto(st.pez) && k >= .5;
                    const cR = listo ? [ 150, 255, 160 ] : [ 255, 222, 110 ];
                    m.lineWidth = 3;
                    m.strokeStyle = "rgba(255,255,255,0.14)";
                    m.beginPath();
                    m.arc(fx, fy, rad, 0, Math.PI * 2);
                    m.stroke();
                    m.lineWidth = 1;
                    m.strokeStyle = "rgba(255,255,255,0.7)";
                    m.beginPath();
                    m.arc(fx, fy, rad, 0, Math.PI * 2);
                    m.stroke();
                    const ro = rad + 22 * Math.max(0, 1 - k);
                    m.lineWidth = 4;
                    m.strokeStyle = `rgba(${cR[0]},${cR[1]},${cR[2]},0.25)`;
                    m.beginPath();
                    m.arc(fx, fy, ro, 0, Math.PI * 2);
                    m.stroke();
                    m.lineWidth = 1.5;
                    m.strokeStyle = `rgb(${cR[0]},${cR[1]},${cR[2]})`;
                    m.beginPath();
                    m.arc(fx, fy, ro, 0, Math.PI * 2);
                    m.stroke();
                    m.lineWidth = 1;
                }
                if (p.salta !== undefined && p.t - p.salta < .55 && st.pez && !st.pez.mitico) {
                    const k = (p.t - p.salta) / .55;
                    const i = E.img(`pesca/pez_${st.pez.id}.png`);
                    if (E.listo(i)) m.drawImage(i, Math.round(x - i.naturalWidth / 2), Math.round(y - 4 - Math.sin(Math.PI * k) * 16 - i.naturalHeight / 2));
                }
            }
            const tp = st.estado === "pica" ? (ahora - st.t) / 1e3 : -1, hundido = tp > .25;
            m.fillStyle = "rgb(226,58,58)";
            m.fillRect(x - 1, y - 4 + (hundido ? 3 : 0), 3, hundido ? 2 : 3);
            if (!hundido) {
                m.fillStyle = "rgb(250,250,250)";
                m.fillRect(x - 1, y - 1, 3, 2);
            }
            m.fillStyle = noche ? "rgba(170,180,230,0.7)" : "rgba(210,236,240,0.9)";
            m.fillRect(x - 4, y + 1, 9, 1);
            if (st.estado === "pica") {
                const raro = st.pez ? st.pez.rareza : 0;
                const n = eterno ? 1 : st.pez && st.pez.mitico ? 3 : raro >= 4 ? 2 : 1;
                const ac = st.pez && st.pez.mitico ? acentoDe(st.pez.id) : raro >= 5 ? [ 255, 214, 90 ] : [ 255, 255, 255 ];
                m.lineWidth = 1;
                for (let i = 0; i < 3; i++) {
                    const k = (tp * .9 + i / 3) % 1;
                    m.strokeStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${.7 * (1 - k)})`;
                    m.beginPath();
                    m.ellipse(x + .5, y + 2.5, 3 + k * 20, (3 + k * 20) * .32, 0, 0, Math.PI * 2);
                    m.stroke();
                }
                if (tp < .4) {
                    const f = 1 - tp / .4;
                    m.fillStyle = `rgba(255,255,240,${f})`;
                    m.fillRect(x - 7, y, 15, 1);
                    m.fillRect(x, y - 7, 1, 15);
                    m.fillRect(x - 2, y - 2, 5, 5);
                }
                for (let i = 0; i < 3; i++) {
                    const k = (tp * 1.4 + i / 3) % 1;
                    m.globalAlpha = Math.max(0, k < .2 ? k / .2 : 1 - (k - .2) / .8);
                    for (let q = 0; q < n; q++) {
                        const ex = Math.round(x - 1 + (q - (n - 1) / 2) * 4 + Math.sin(k * 6 + i) * 2), ey = Math.round(y - 8 - k * 16);
                        m.fillStyle = "rgb(36,26,34)";
                        m.fillRect(ex - 1, ey - 1, 4, 10);
                        m.fillStyle = "rgb(255,250,240)";
                        m.fillRect(ex, ey, 2, 5);
                        m.fillRect(ex, ey + 6, 2, 2);
                    }
                    m.globalAlpha = 1;
                }
            }
        }
        if (st.salto) {
            const t = Math.min(1, (ahora - st.salto.t0) / 700);
            const d = st.salto.desde || {
                x: ORILLA[0],
                y: ORILLA[1]
            };
            const x = d.x + (PJ_X + 30 - d.x) * t;
            const y = d.y + (PIE - 60 - d.y) * t - Math.sin(t * Math.PI) * 30;
            const p = E.img(`pesca/pez_${st.salto.pez.id}.png`);
            if (E.listo(p)) {
                m.save();
                m.translate(Math.round(x), Math.round(y));
                m.scale(-1, 1);
                m.drawImage(p, -Math.round(p.naturalWidth / 2), -Math.round(p.naturalHeight / 2));
                m.restore();
            }
            if (ahora - st.salto.t0 > 1300) st.salto = null;
        }
        if (st.estallido && ahora - st.estallido.t0 < 1600) {
            const k = (ahora - st.estallido.t0) / 1600;
            const oro = st.estallido.r >= 5;
            m.save();
            if (oro && k < .12) {
                m.globalAlpha = .7 * (1 - k / .12);
                m.fillStyle = "rgb(255,252,236)";
                m.fillRect(0, 0, MW, MH);
            }
            m.globalAlpha = 1 - k;
            for (let i = 0; i < (oro ? 34 : 18); i++) {
                const a = i * 2.39 + (oro ? 0 : .5);
                const r = 8 + k * (oro ? 130 : 70) * (.6 + i % 4 * .15);
                const px = Math.round(PJ_X + 30 + Math.cos(a) * r);
                const py = Math.round(PIE - 60 + Math.sin(a) * r * .7 + k * k * 30);
                m.fillStyle = oro ? i % 3 ? "rgb(255,214,90)" : "rgb(255,255,240)" : i % 3 ? "rgb(160,220,255)" : "rgb(255,255,255)";
                m.fillRect(px, py, 1, 1);
                if (i % 2 === 0 && k < .7) {
                    m.fillRect(px - 1, py, 3, 1);
                    m.fillRect(px, py - 1, 1, 3);
                }
            }
            m.restore();
        } else if (st.estallido) st.estallido = null;
        if (st.leyenda && ahora - st.leyenda < 3e3) {
            const k = (ahora - st.leyenda) / 3e3;
            m.save();
            m.globalAlpha = (1 - k) * .55;
            m.fillStyle = "rgb(255,226,120)";
            for (let i = 0; i < 12; i++) {
                const a = i / 12 * Math.PI * 2 + ahora / 900;
                m.beginPath();
                m.moveTo(PJ_X + 10, PIE - 50);
                m.lineTo(PJ_X + 10 + Math.cos(a) * 220, PIE - 50 + Math.sin(a) * 220);
                m.lineTo(PJ_X + 10 + Math.cos(a + .12) * 220, PIE - 50 + Math.sin(a + .12) * 220);
                m.fill();
            }
            m.globalAlpha = 1 - k;
            for (let i = 0; i < 26; i++) {
                const a = i * 2.39;
                const r = 20 + k * 90 + i % 5 * 6;
                m.fillStyle = i % 2 ? "rgb(255,250,210)" : "rgb(255,200,80)";
                m.fillRect(Math.round(PJ_X + 10 + Math.cos(a) * r), Math.round(PIE - 50 + Math.sin(a) * r * .6), 2, 2);
            }
            m.restore();
        }
        if (lluvia) {
            m.fillStyle = noche ? "rgba(170,180,220,0.5)" : "rgba(220,230,240,0.6)";
            for (const g of st.gotas) {
                g.y += g.v / 60;
                g.x -= g.v / 400;
                if (g.y > MH) {
                    g.y = -4;
                    g.x = Math.random() * (MW + 20);
                }
                m.fillRect(Math.round(g.x), Math.round(g.y), 1, 3);
            }
        }
        if (eterno) avisoEterno(m, eterno, (ahora - st.eternoT) / 1e3, MW);
    }
    function linea(a, b, color) {
        m.fillStyle = color;
        const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
        for (let i = 0; i <= n; i++) {
            const t = n ? i / n : 0;
            m.fillRect(Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), 1, 1);
        }
    }
    function paso() {
        if (!st.vivo) return;
        if (pausa.pausado()) {
            requestAnimationFrame(paso);
            return;
        }
        const ahora = reloj();
        if (st.revelando) {
            dibujar(ahora);
            requestAnimationFrame(paso);
            return;
        }
        if (st.estado !== "eligiendo" && st.estado !== "fin") {
            const queda = Math.max(0, DURACION_MS - (ahora - st.empezo));
            const prorroga = queda <= 0 && (st.estado === "pelea" || st.estado === "pica" || st.estado === "atrapado" && ahora - st.t < (st.leyenda && ahora - st.leyenda < 3400 ? 3400 : 1700) || st.estado === "escapo" && ahora - st.t < 900);
            const chip = $("pesca-tiempo");
            chip.textContent = Math.ceil(queda / 1e3);
            chip.classList.toggle("prorroga", queda <= 0);
            if (queda <= 0 && !prorroga) {
                terminar();
                return;
            }
            if (prorroga && !st.avisoProrroga && (st.estado === "pelea" || st.estado === "pica")) {
                st.avisoProrroga = true;
                cartel("Time's up! Land this one!", 1600);
                pista(st.estado === "pica" ? "Tap now!" : "Hold to reel in · let go when it pulls!");
            }
            if (st.estado === "esperando" && ahora >= st.picaEn) {
                st.pez = st.forzado ? pezPorId(st.forzado) : elegirPez(ctxPesca());
                st.forzado = null;
                if (st.pez) E.img(`pesca/pez_${st.pez.id}.png`);
                if (st.pez?.mitico && !st.pez.celestial) E.img(`pesca/mitico_${st.pez.id}.webp`);
                if (st.pez && st.pez.mitico) {
                    st.yaMitico = true;
                    alPicarMitico(lugar, st.pez);
                }
                cambiar("pica", ahora);
                if (st.pez && st.pez.eterno) {
                    for (let i = 0; i < CUADROS_ETERNOS[st.pez.id].hojas; i++) E.img(`pesca/epico_${st.pez.id}_${i}.png`);
                    vibrar([ 80, 40, 120, 40, 200 ]);
                    sonar("grieta");
                    setTimeout(() => sonar("descubrimiento"), 260);
                    pista(`${ETERNOS[st.pez.id].aviso} · TAP NOW!`);
                } else vibrar(40);
                sonar("encuentro");
            } else if (st.estado === "pica" && ahora - st.t > ventanaPicada(st.pez, D)) {
                escapar(ahora, "Too slow! It got away…");
            } else if (st.estado === "pelea" && modo !== "red") {
                const dt = Math.min(.05, Math.max(0, (ahora - st.ultimo) / 1e3));
                st.ultimo = ahora;
                const pl = st.pelea;
                const antes = pl.fase, antesSalto = !!pl.salto;
                const r = pasoPeleaTira(pl, dt, st.recogiendo, st.pez, {
                    dif: D,
                    cana: cana,
                    cm: st.cm,
                    saltos: modo === "tira"
                });
                if (pl.fase === "tiron" && antes !== "tiron") {
                    vibrar(25);
                    sonar("tocar");
                }
                if (pl.salto && !antesSalto) {
                    st.yaSalto = true;
                    vibrar([ 15, 20, 15 ]);
                    sonar("encuentro");
                }
                const ten = Math.min(1, pl.tension);
                ptLinea.style.width = `${Math.round(ten * 100)}%`;
                ptLinea.style.background = ten > .75 ? "#e0503c" : ten > .45 ? "#f0c050" : "#7cc870";
                ptPanel.classList.toggle("peligro", ten > .75);
                ptCatch.style.width = `${Math.round(pl.captura * 100)}%`;
                ptCatchN.textContent = `CATCH ${Math.round(pl.captura * 100)}%`;
                const aviso = pl.aviso && pl.t - pl.aviso.t < .9 ? pl.aviso : null;
                const [cl, txt] = aviso ? [ aviso.bien ? "oro" : "rojo", aviso.texto ] : pl.salto ? [ "oro", pl.salto.lento ? "Slow-mo! · TAP when the ring turns green" : "It jumped! · TAP when the ring turns green" ] : pl.fase === "tiron" ? [ "rojo", st.recogiendo ? "It's pulling! · LET GO" : "It's pulling… wait" ] : [ "verde", st.recogiendo ? "Reeling in…" : "It's resting · HOLD to reel in" ];
                if (ptEstado.textContent !== txt) ptEstado.textContent = txt;
                ptEstado.className = `pt-estado ${cl}`;
                if (r === "atrapado") atrapar(ahora); else if (r === "rompio") {
                    vibrar([ 60, 40, 60 ]);
                    escapar(ahora, "Snap! The line broke…");
                } else if (r === "escapo") escapar(ahora, "It swam away…");
            } else if (st.estado === "pelea") {
                const dt = Math.min(.05, Math.max(0, (ahora - st.ultimo) / 1e3));
                st.ultimo = ahora;
                const antes = st.pelea.fase;
                const r = pasoPelea(st.pelea, dt, st.recogiendo, st.pez, {
                    dif: D,
                    cana: cana,
                    cm: st.cm
                });
                if (st.pelea.fase === "tiron" && antes !== "tiron") {
                    vibrar(25);
                    sonar("tocar");
                }
                const pl = st.pelea;
                ppRed.style.left = `${((pl.red - pl.ancho / 2) * 100).toFixed(2)}%`;
                ppRed.style.width = `${(pl.ancho * 100).toFixed(2)}%`;
                ppPez.style.left = `${(pl.pez * 100).toFixed(2)}%`;
                ppPez.classList.toggle("der", pl.vel > .05);
                ppPez.classList.toggle("salta", pl.salta !== undefined && pl.t - pl.salta < .45);
                ppRed.classList.toggle("dentro", pl.dentro);
                ppProg.style.width = `${Math.round(Math.max(0, pl.captura) * 100)}%`;
                ppCatch.textContent = `CATCH ${Math.round(Math.max(0, pl.captura) * 100)}%`;
                tension.classList.toggle("peligro", pl.captura < .2);
                if (r === "atrapado") atrapar(ahora); else if (r === "escapo") {
                    vibrar([ 60, 40, 60 ]);
                    escapar(ahora, "It swam away…");
                }
            } else if (queda > 0 && (st.estado === "atrapado" && ahora - st.t > 1100 || st.estado === "escapo" && ahora - st.t > 700)) {
                cambiar("listo", ahora);
            }
        }
        dibujar(ahora);
        requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
    function terminar() {
        if (st.estado === "fin") return;
        st.vivo = false;
        pausa.destruir();
        cambiar("fin");
        const record = leerRecordPesca(dif);
        const nuevoRecord = st.puntos > record;
        if (nuevoRecord) guardarRecord(dif, st.puntos);
        alTerminar({
            puntos: st.puntos,
            peces: st.peces.slice(),
            capturas: st.capturas.slice(), rain: lluvia, moment: momento,event:eventFor[lugar],
            record: Math.max(record, st.puntos),
            nuevoRecord: nuevoRecord,
            dificultad: dif,
            lugar: lugar
        });
    }
    cablearVolver(contenedor, () => {
        if (st.estado === "fin") return;
        if (st.estado === "eligiendo") alSalir(); else terminar();
    });
    const encuadrar = () => {
        const r = area.getBoundingClientRect();
        const s = Math.max(r.width / MW, r.height / MH);
        lienzo.style.width = `${MW * s}px`;
        lienzo.style.height = `${MH * s}px`;
    };
    encuadrar();
    window.addEventListener("resize", encuadrar);
    return {
        terminar: terminar,
        destruir: () => {
            st.vivo = false;
            pausa.destruir();
            window.removeEventListener("resize", encuadrar);
        },
        _pausado: () => pausa.pausado(),
        _picarYa: id => {
            st.forzado = id;
            st.picaEn = 0;
        },
        _ganarPelea: () => {
            if (st.pelea) {
                st.pelea.captura = 5;
                st.pelea.dist = -1;
                st.pelea.salto = null;
            }
        },
        _estado: () => ({
            revelando: !!st.revelando,
            estado: st.estado,
            puntos: st.puntos,
            peces: st.peces.slice(),
            capturas: st.capturas.slice(), rain: lluvia, moment: momento,event:eventFor[lugar],
            lugar: lugar,
            pelea: st.pelea ? {
                ...st.pelea
            } : null
        })
    };
}