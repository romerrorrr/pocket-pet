import * as E from "./fiesta_escena.js";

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
        sub: "Hangzhou"
    },
    rio: {
        nombre: "Río Magdalena",
        sub: "Colombia"
    }
};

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
    }
};

export const ORDEN_CANAS = [ "bambu", "cana_fibra", "cana_carbono", "cana_oro" ];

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
    monedas: 1e3,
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
    monedas: 1e3,
    cm: null,
    fuerza: 1.1,
    estilo: "pesado"
} ];

export const PECES_HD = new Set([ "el_dorado", "koi_dragon", "koi_jade", "esturion", "pirarucu", "koi_dorado", "luna", "salamandra", "sabalo", "arawana", "raya", "babilla", "medusa", "esmeralda", "pulsera", "tunjo", "tortuga", "charapa", "botella", "almeja", "moneda", "bagre_rayado", "yanzhi", "jiayu", "koi_mariposa", "patalo", "tucunare", "cangrejo_azul", "cangrejo", "gancho", "canjo", "dormilon", "pez_hielo", "huagu", "gan", "caracol", "rana_arroz", "lata_te", "remo", "picuda", "vizcaina", "barbudo", "liso", "agujeta", "pacora", "iguana", "sardinata", "tinto", "guacharaca" ]);

export const PROB_MITICO = 1 / 1e3;

const BASURA_FACTOR = .75;

export const probMitico = (cana = CANAS.bambu) => PROB_MITICO * (1 + Math.max(0, cana.suerte - 1) * .5);

export const esMitico = p => !!(p && p.mitico);

const LEYENDA_MITICO = {
    dragon_jade: "It came back for the pearl of West Lake…",
    mohan: "The old man of the river let you see him…"
};

const SE_ESCAPO_MITICO = {
    dragon_jade: "Was that… a dragon?!",
    mohan: "Was that… the Mohán?!"
};

export const pezPorId = id => PECES.find(p => p.id === id) || null;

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

export function pistaDe(p) {
    const partes = [ LUGARES_PESCA[p.lugar].nombre ];
    if (p.mitico) partes.push("1 in 1000 bites… they say");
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

export function elegirPez(ctx, azar = Math.random) {
    const cana = CANAS[ctx.cana] || CANAS.bambu;
    if (azar() < probMitico(cana)) {
        const m = PECES.find(p => p.mitico && p.lugar === ctx.lugar);
        if (m) return m;
    }
    const tabla = PECES.filter(p => disponible(p, ctx) && p.peso > 0).map(p => {
        let peso = p.peso;
        if (p.id === "koi_dorado" && ctx.momento === "noche") peso *= 2;
        if (p.rareza === 0) peso *= BASURA_FACTOR;
        if (p.rareza >= 3) peso *= cana.suerte;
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
    const ancho = dif.red * (1 + Math.max(0, cana.linea - 1) * .3);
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
    if (s.dentro) s.captura += .3 * (1 - .35 * Math.min(1, F)) * dif.recoge * dt; else s.captura -= (.13 + .12 * F) * dif.tension * dt;
    s.captura = Math.min(1, s.captura);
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
        if (s.t > s.salto.t0 + s.salto.dur + .3) {
            s.dist += .09;
            s.salto = null;
            s.aviso = {
                texto: "Missed…",
                t: s.t,
                bien: false
            };
            programarSalto(s, pez, azar);
        }
        s.captura = Math.max(0, Math.min(1, 1 - s.dist));
        if (s.dist >= 1.3) return "escapo";
        return "sigue";
    }
    if (saltos && s.t >= s.proxSalto && s.dist < 1.05) {
        const primero = !s.vistoSalto;
        s.vistoSalto = true;
        s.salto = {
            t0: s.t,
            dur: dif.anillo * (pez.rareza >= 5 ? .85 : 1) * (pez.mitico ? .9 : 1) * (primero ? 1.7 : 1),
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
    if (recogiendo) {
        s.dist -= .32 * cana.carrete * dif.recoge * (tiron ? .2 : 1) * (1 - .3 * F) * dt;
        const aviso = tiron && s.t - s.desdeTiron < .18;
        s.tension += (tiron ? aviso ? .1 : .7 + 1.2 * F : .05 + .2 * F) * dif.tension / cana.linea * dt;
    } else {
        s.tension -= 1.1 * dt;
        s.dist += (tiron ? .03 + .07 * F : .015) * dt;
    }
    s.tension = Math.max(0, s.tension);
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
    } else if (err < .3) {
        s.dist -= .13;
        r = {
            texto: "Good!",
            bien: true
        };
    } else {
        s.dist += .06;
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
    const {arte: arte, momento: momento = "dia", lluvia: lluvia = false, estacion: estacion = "invierno", cana: idCana = "bambu", sonar: sonar = () => {}, vibrar: vibrar = () => {}, alTerminar: alTerminar = () => {}, alSalir: alSalir = () => {}, delDia: delDia = null} = opts;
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
    const fondoDe = () => E.img(`pesca/fondo_${lugar === "rio" ? "rio_" : ""}${noche ? "noche" : "dia"}.png`);
    for (const p of PECES) E.img(`pesca/pez_${p.id}.png`);
    for (const p of PECES) if (p.mitico) E.img(`pesca/mitico_${p.id}.webp`);
    const ctxPesca = () => ({
        lugar: lugar,
        momento: momento,
        lluvia: lluvia,
        estacion: estacion,
        cana: idCana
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
        $("pesca-pista").textContent = t;
    };
    const cartel = (t, ms = 1100) => {
        const c = $("pesca-cartel");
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
        caja.innerHTML = `<div class="pd-carta"><img src="${arte(`pesca/pez_${pz.id}.png`)}" alt="" draggable="false" /><div><b>FISH OF THE DAY</b>${pz.nombre}<em>${d.pagado ? "✓ caught today · still ×2 points" : `×2 points · +${PREMIO_PEZ_DEL_DIA} coins`}</em></div></div>\n          <div class="pd-carta pd-tablero"><div><b>DOCK BOARD</b>${d.encargos.map(e => `<span class="${e.hecho ? "hecho" : ""}">${e.hecho ? "✓" : "◦"} ${e.texto}${e.n > 1 && !e.hecho ? ` (${e.prog}/${e.n})` : ""} <em>${e.hecho ? "done" : `+${e.premio}`}</em></span>`).join("")}</div></div>`;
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
            ptTag.textContent = st.pez.mitico ? "??? MYTHIC" : `??? · ${ESTILOS_PELEA[estiloPelea(st.pez)] || ""}`;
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
        ppTag.textContent = st.pez.mitico ? "??? MYTHIC" : ESTILOS_PELEA[estiloPelea(st.pez)] || "";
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
        st.capturas.push({
            id: pez.id,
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
        const k = !E.listo(i) ? 3 : hd ? pez.rareza >= 5 ? 3 : Math.max(2, Math.min(3, Math.floor(130 / i.naturalWidth))) : Math.max(2, Math.min(4, Math.floor(84 / i.naturalWidth)));
        const w = E.listo(i) ? i.naturalWidth * k : 66;
        const clase = pez.rareza >= 5 ? "leyenda" : pez.rareza === 4 ? "epico" : pez.rareza === 3 ? "raro" : "";
        const cinta = pez.rareza >= 5 ? "LEGENDARY" : pez.rareza === 4 ? "SUPER RARE" : pez.rareza === 3 ? "RARE" : "";
        const chispas = pez.rareza >= 3 ? Array.from({
            length: pez.rareza >= 5 ? 10 : pez.rareza === 4 ? 6 : 4
        }, (_, j) => `<i class="pesca-chispa" style="--x:${[ 6, 92, 14, 84, 50, 2, 96, 30, 70, 40 ][j]}%;--y:${[ 18, 12, 70, 64, 4, 44, 40, 90, 88, 30 ][j]}%;--d:${j * .27 % 1.3}s"></i>`).join("") : "";
        t.className = `pesca-tarjeta ${clase}`;
        t.innerHTML = `${pez.rareza >= 4 ? '<span class="pesca-rayos" aria-hidden="true"></span>' : ""}${chispas}${cinta ? `<span class="pesca-cinta">${cinta}</span>` : ""}<img class="${hd ? "hd" : ""}" src="${arte(`pesca/pez_${pez.id}.png`)}" alt="" draggable="false" style="width:${w}px" />\n          <span class="pesca-tarjeta-nombre">${pez.nombre}</span>\n          ${estrellas ? `<span class="pesca-tarjeta-estrellas r${pez.rareza}">${estrellas}</span>` : ""}\n          <span class="pesca-tarjeta-sub">${[ cm ? `${cm} cm` : "", puntos ? `+${puntos}` : "", grande ? "Big one!" : "", delDiaHoy ? "Fish of the day! ×2" : "" ].filter(Boolean).join(" · ")}</span>\n          ${nota ? `<span class="pesca-tarjeta-nota">${nota}</span>` : ""}`;
        clearTimeout(tarjeta._t);
        tarjeta._t = setTimeout(() => t.classList.add("oculto"), pez.rareza >= 5 ? 3400 : pez.rareza === 4 ? 2600 : nota ? 2400 : 1600);
    }
    function escapar(ahora, texto) {
        if (st.pez && st.pez.mitico) texto = SE_ESCAPO_MITICO[st.pez.id] || texto;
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
    function revelar(pez, cm) {
        const t0 = reloj();
        st.revelando = {
            t0: t0
        };
        const div = document.createElement("div");
        div.className = `pesca-revela pr-${pez.id}`;
        div.innerHTML = `<i class="pr-rayos" aria-hidden="true"></i>\n          <div class="pr-titulo">✦ MYTHIC CATCH ✦</div>\n          <div class="pr-escena">\n            <i class="pr-onda" aria-hidden="true"></i><i class="pr-onda pr-onda2" aria-hidden="true"></i>\n            <img class="pr-criatura" src="${arte(`pesca/mitico_${pez.id}.webp`)}" alt="${pez.nombre}" draggable="false" />\n            ${Array.from({
            length: 10
        }, (_, j) => `<i class="pr-gota" style="--x:${j * 37 % 100}%;--d:${(j * .13).toFixed(2)}s;--h:${40 + j * 23 % 50}px"></i>`).join("")}\n          </div>\n          <div class="pr-pie"><b>${pez.nombre}</b><span>${LEYENDA_MITICO[pez.id] || ""}</span><em>+${pez.monedas} coins${cm ? ` · ${(cm / 100).toFixed(1)} m` : ""}</em><small>tap to continue</small></div>`;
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
        if (momento === "amanecer" || momento === "atardecer") {
            m.fillStyle = momento === "amanecer" ? "rgba(255,170,170,0.16)" : "rgba(255,140,60,0.2)";
            m.fillRect(0, 0, MW, MH);
        }
        if (lluvia) {
            m.fillStyle = "rgba(40,50,70,0.22)";
            m.fillRect(0, 0, MW, MH);
        }
        if (st.pez && st.pez.mitico && (st.estado === "pica" || st.estado === "pelea")) {
            if (!st.tormenta) {
                st.tormenta = ahora;
                st.proxRayo = ahora + 300;
            }
            const k = Math.min(1, (ahora - st.tormenta) / 900);
            m.fillStyle = `rgba(16,20,40,${.45 * k})`;
            m.fillRect(0, 0, MW, MH);
            if (ahora >= st.proxRayo) {
                st.rayo = {
                    t0: ahora,
                    x: 160 + Math.random() * 180,
                    semilla: Math.random() * 100
                };
                st.proxRayo = ahora + 1600 + Math.random() * 2200;
                sonar("no");
                vibrar([ 30, 40, 60 ]);
            }
            if (st.rayo && ahora - st.rayo.t0 < 260) {
                const f = 1 - (ahora - st.rayo.t0) / 260;
                m.fillStyle = `rgba(230,240,255,${.35 * f})`;
                m.fillRect(0, 0, MW, MH);
                m.fillStyle = `rgba(250,252,255,${f})`;
                let rx = st.rayo.x;
                for (let ry = 0; ry < 70; ry += 3) {
                    rx += Math.sin(ry * 1.7 + st.rayo.semilla) * 3;
                    m.fillRect(Math.round(rx), ry, 2, 3);
                }
            }
        } else if (st.tormenta) st.tormenta = null;
        m.fillStyle = noche ? "rgba(10,14,40,0.55)" : "rgba(40,84,112,0.6)";
        for (const s of st.sombras) {
            s.x += s.dir * s.v / 60;
            if (s.x > 350 || s.x < 150) s.dir *= -1;
            const x = Math.round(s.x);
            const y = Math.round(s.y + Math.sin(ahora / 900 + s.v) * 2);
            m.fillRect(x - 5, y - 1, 11, 3);
            m.fillRect(x - 4, y - 2, 9, 5);
            m.fillRect(s.dir > 0 ? x - 8 : x + 6, y - 1, 3, 3);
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
            cana_oro: [ "rgb(255,220,110)", "rgb(200,140,40)" ]
        }[idCana] || [ "rgb(110,78,52)", "rgb(88,60,40)" ];
        const medio = [ (MANO[0] + punta[0]) / 2 + ten * 2, (MANO[1] + punta[1]) / 2 + ten * 3 ];
        linea(MANO, medio, colCana[0]);
        linea(medio, punta, colCana[0]);
        linea([ MANO[0] + 1, MANO[1] ], [ medio[0] + 1, medio[1] ], colCana[1]);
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
                    const oro = raro >= 5;
                    const lat = .5 + .5 * Math.sin(ahora / 180);
                    m.fillStyle = oro ? `rgba(255,214,90,${.25 + .25 * lat})` : `rgba(150,220,255,${.2 + .2 * lat})`;
                    m.fillRect(Math.round(x - tam - 4 + dx), y + 1, Math.round(tam * 2 + 8), 7);
                    m.fillRect(Math.round(x - tam - 1 + dx), y, Math.round(tam * 2 + 2), 9);
                    for (let i = 0; i < (oro ? 7 : 4); i++) {
                        const vida = (ahora / 900 + i * .37) % 1;
                        const px = x + dx + Math.sin(i * 2.1 + ahora / 400) * (tam + 3);
                        const py = y + 4 - vida * 22;
                        m.fillStyle = oro ? i % 2 ? "rgb(255,250,210)" : "rgb(255,206,80)" : i % 2 ? "rgb(240,250,255)" : "rgb(160,220,255)";
                        m.fillRect(Math.round(px), Math.round(py), 1, 1);
                        if (vida < .5) {
                            m.fillRect(Math.round(px) - 1, Math.round(py), 3, 1);
                            m.fillRect(Math.round(px), Math.round(py) - 1, 1, 3);
                        }
                    }
                }
                m.fillStyle = raro >= 5 ? "rgba(120,80,10,0.6)" : noche ? "rgba(6,10,30,0.6)" : "rgba(30,60,80,0.55)";
                m.fillRect(Math.round(x - tam + dx), y + 3, Math.round(tam * 2), 3);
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
                    if (i && E.listo(i)) {
                        m.drawImage(i, Math.round(fx - i.naturalWidth / 2), Math.round(fy - i.naturalHeight / 2));
                        rad = Math.max(i.naturalWidth, i.naturalHeight) / 2 + 3;
                    } else {
                        m.fillStyle = "rgba(10,20,16,0.85)";
                        m.beginPath();
                        m.ellipse(fx, fy, 16, 7, 0, 0, Math.PI * 2);
                        m.fill();
                        rad = 19;
                    }
                    for (let j = 0; j < 6; j++) {
                        m.fillStyle = "rgba(230,246,255,0.9)";
                        m.fillRect(Math.round(x - 12 + j * 5), Math.round(y + 1 - j % 2 * 2 - alto * .15), 2, 2);
                    }
                    m.lineWidth = 1;
                    m.strokeStyle = "rgba(40,24,28,0.9)";
                    m.beginPath();
                    m.arc(fx, fy, rad, 0, Math.PI * 2);
                    m.stroke();
                    m.strokeStyle = "rgba(255,240,170,0.9)";
                    m.beginPath();
                    m.arc(fx, fy, rad + .8, 0, Math.PI * 2);
                    m.stroke();
                    const ro = rad + 22 * Math.max(0, 1 - k);
                    m.lineWidth = 2;
                    const err = Math.abs(p.t - (p.salto.t0 + p.salto.dur));
                    m.strokeStyle = err < .3 && k >= .5 ? "rgb(140,255,150)" : "rgb(255,220,90)";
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
            m.fillStyle = "rgb(226,58,58)";
            m.fillRect(x - 1, y - 4, 3, 3);
            m.fillStyle = "rgb(250,250,250)";
            m.fillRect(x - 1, y - 1, 3, 2);
            m.fillStyle = noche ? "rgba(170,180,230,0.7)" : "rgba(210,236,240,0.9)";
            const onda = st.estado === "pica" ? 3 + Math.floor(ahora / 120) % 3 : 3;
            m.fillRect(x - onda - 1, y + 1, onda * 2 + 3, 1);
            if (st.estado === "pica") {
                const raro = st.pez ? st.pez.rareza : 0;
                const triple = !!(st.pez && st.pez.mitico);
                const doble = raro >= 4;
                const bx = x - (triple ? 10 : doble ? 7 : 4);
                const by = y - 17 + Math.floor(ahora / 150) % 2;
                if (raro >= 5) {
                    const k = ahora % 600 / 600;
                    m.fillStyle = `rgba(255,214,90,${.8 * (1 - k)})`;
                    const r = Math.round(4 + k * 14);
                    m.fillRect(x - r, y + 1, r * 2 + 1, 1);
                    m.fillRect(x - r + 3, y + 3, r * 2 - 5, 1);
                }
                m.fillStyle = "rgb(24,22,30)";
                m.fillRect(bx - 1, by - 1, triple ? 22 : doble ? 16 : 10, 11);
                m.fillStyle = triple ? "rgb(150,236,190)" : raro >= 5 ? "rgb(255,222,110)" : doble ? "rgb(214,236,255)" : "rgb(252,248,238)";
                m.fillRect(bx, by, triple ? 20 : doble ? 14 : 8, 9);
                m.fillStyle = triple ? "rgb(20,70,50)" : raro >= 5 ? "rgb(170,60,20)" : "rgb(214,70,64)";
                for (const ox of triple ? [ 4, 9, 14 ] : doble ? [ 4, 8 ] : [ 3 ]) {
                    m.fillRect(bx + ox, by + 1, 2, 5);
                    m.fillRect(bx + ox, by + 7, 2, 1);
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
                cambiar("pica", ahora);
                vibrar(40);
                sonar("encuentro");
            } else if (st.estado === "pica" && ahora - st.t > D.ventana) {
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
            capturas: st.capturas.slice(),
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
            capturas: st.capturas.slice(),
            lugar: lugar,
            pelea: st.pelea ? {
                ...st.pelea
            } : null
        })
    };
}