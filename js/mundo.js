import { LUGARES_PROPIOS } from "./config.js";

export const NPCS = [ {
    id: "usagi",
    nombre: "Usagi",
    linea: "Oh, hi. I was just listening to the leaves. Walk with me a little?",
    lineaReencuentro: "You again! The trees told me you'd come.",
    lineaEnamorado: "You're my favorite person to be quiet with.",
    lineaMejorAmigo: "Best friends sit in silence and it's never awkward. Like us."
}, {
    id: "mimi",
    nombre: "Mimi",
    linea: "Hold still… perfect. I'm collecting Earth photos. You're a good one.",
    lineaReencuentro: "Earthling! The light is great today. Found any good angles?",
    lineaEnamorado: "I've taken a hundred photos of you. Don't tell my planet.",
    lineaMejorAmigo: "On my planet, you'd have a statue. Best Earth friend ever."
}, {
    id: "ruchong",
    nombre: "Ruchong",
    linea: "Oh! Um… hi. I'm painting. Do you like it? It's not finished.",
    lineaReencuentro: "You came back… I saved you a little spot in my painting.",
    lineaEnamorado: "I keep using your colors without noticing.",
    lineaMejorAmigo: "I painted us side by side. Best friends look like that, right?"
}, {
    id: "chagee",
    nombre: "Chagee",
    linea: "Darling! Tea is poured, the stage is set. Sit with me a moment.",
    lineaReencuentro: "My favorite audience returns! Bravo, bravo.",
    lineaEnamorado: "Every show I do, I do for you. Don't let it go to your head.",
    lineaMejorAmigo: "Front row, always reserved for you, darling. That's what best friends get."
}, ...[
    {
        "id": "critico",
        "nombre": "Mr. Lin",
        "hefang": true,
        "color": "#dbe6da",
        "oficio": "Food critic",
        "linea": "Good food begins with care. May I sit here a while?",
        "lineaReencuentro": "I knew I would find a warm welcome here.",
        "lineaMejorAmigo": "The best part of my travels is having a friend to come back to.",
        "lineaEnamorado": "The best part of my travels is having a friend to come back to."
    },
    {
        "id": "chef",
        "nombre": "Chef Sol",
        "hefang": true,
        "color": "#f6dfc8",
        "oficio": "Traveling chef",
        "linea": "Hi! I brought a little flour from my travels. What are we cooking?",
        "lineaReencuentro": "Your kitchen smells just like home.",
        "lineaMejorAmigo": "If I ever open another kitchen, you get the window seat.",
        "lineaEnamorado": "If I ever open another kitchen, you get the window seat."
    },
    {
        "id": "coleccionista",
        "nombre": "Lina",
        "hefang": true,
        "color": "#e5dfd3",
        "oficio": "Collector",
        "linea": "Hello! Every little thing has a story. What is your favorite thing here?",
        "lineaReencuentro": "I spotted a beautiful little vase on my way to see you.",
        "lineaMejorAmigo": "My favorite collection is the memories we make together.",
        "lineaEnamorado": "My favorite collection is the memories we make together."
    },
    {
        "id": "fotografo",
        "nombre": "Ming",
        "hefang": true,
        "color": "#dce7c9",
        "oficio": "Photographer",
        "linea": "Hello! The light by this window is wonderful. Mind if I stay a while?",
        "lineaReencuentro": "I developed some photos yesterday. This little room is my favorite subject.",
        "lineaMejorAmigo": "The photographs are lovely, but the quiet moments with you are better.",
        "lineaEnamorado": "The photographs are lovely, but the quiet moments with you are better."
    },
    {
        "id": "comerciante",
        "nombre": "Auntie Mei",
        "hefang": true,
        "color": "#f2dfc0",
        "oficio": "Traveling merchant",
        "linea": "Aiya! Good to meet you. I have just come from the market.",
        "lineaReencuentro": "I thought of you when I passed the flower stalls.",
        "lineaMejorAmigo": "You are like family now. There is always a little treat in my basket for you.",
        "lineaEnamorado": "You are like family now. There is always a little treat in my basket for you."
    }
] ];

export const VECES_PARA_ENAMORADO = 5;

export const PROBABILIDAD_ENCUENTRO = .35;

export const COOLDOWN_ENCUENTRO_MINUTOS = 20;

export class RegistroNPCs {
    constructor() {
        this.vecesEncontrado = Object.fromEntries(NPCS.map(n => [ n.id, 0 ]));
        this._ultimoEncuentroMs = 0;
        this.ultimasVisitas = {};
        this.ultimoVisitante = null;
        this.inicioHistorialVisitasMs = null;
        this.amor = null;
    }
    registrarVisita(npcId, ahoraMs = Date.now()) {
        if (!NPCS.some(n => n.id === npcId) || !Number.isFinite(ahoraMs) || ahoraMs < 0) return;
        if (this.inicioHistorialVisitasMs === null) this.inicioHistorialVisitasMs = ahoraMs;
        this.ultimasVisitas[npcId] = ahoraMs;
        this.ultimoVisitante = npcId;
    }
    pesoVisita(npcId, amigos, ahoraMs = Date.now()) {
        const pendientes = amigos?.misionesPrincipalesPendientes(npcId) || 0;
        const activa = amigos?.estado(npcId) === "activa";
        // Mismo peso inicial para todos: no importa si son de Hefang o los originales.
        // Durante una misión activa no hace falta repetir la visita para ofrecer otra.
        let peso = 1 + (activa ? 0 : Math.min(12, pendientes) * .25);
        if (!(this.vecesEncontrado[npcId] > 0)) peso += 6;
        // Los amigos olvidados recuperan peso gradualmente, incluso tras acabar sus misiones.
        const ultima = this.ultimasVisitas[npcId] ?? this.inicioHistorialVisitasMs ?? ahoraMs;
        const dias = Math.max(0, (ahoraMs - ultima) / 864e5);
        return peso * (1 + Math.min(1.5, dias * .25));
    }
    talVezVisitar(ahoraMs = null, probabilidad = PROBABILIDAD_ENCUENTRO, amigos = null, azar = Math.random) {
        const ahora = ahoraMs ?? Date.now();
        const minutosDesdeUltimo = (ahora - this._ultimoEncuentroMs) / 6e4;
        if (minutosDesdeUltimo < COOLDOWN_ENCUENTRO_MINUTOS) return null;
        if (azar() >= probabilidad) return null;
        const candidatos = NPCS.filter(n => n.id !== this.ultimoVisitante);
        const pesos = candidatos.map(n => this.pesoVisita(n.id, amigos, ahora));
        let sorteo = azar() * pesos.reduce((s, p) => s + p, 0);
        let elegido = candidatos[candidatos.length - 1];
        for (let i = 0; i < candidatos.length; i++) {
            sorteo -= pesos[i];
            if (sorteo < 0) {
                elegido = candidatos[i];
                break;
            }
        }
        this._ultimoEncuentroMs = ahora;
        this.registrarVisita(elegido.id, ahora);
        return elegido;
    }
    procesarEncuentro(petState, npc, eleccion, ahoraMs = null) {
        if (eleccion !== "saludar") return false;
        this.vecesEncontrado[npc.id] += 1;
        petState.stats.felicidad = Math.min(100, petState.stats.felicidad + 12);
        petState.stats.vinculo = Math.min(100, petState.stats.vinculo + 3);
        petState.registrarEventoRasgo("sociable", 1, ahoraMs);
        if (this.vecesEncontrado[npc.id] !== VECES_PARA_ENAMORADO) return false;
        if (npc.hefang) return "amigo";
        if (!this.amor) {
            this.amor = npc.id;
            return "amor";
        }
        return this.amor === npc.id ? false : "amigo";
    }
    relacion(npcId) {
        if ((this.vecesEncontrado[npcId] || 0) < VECES_PARA_ENAMORADO) return null;
        return this.amor === npcId && !NPCS.find(n => n.id === npcId)?.hefang ? "amor" : "amigo";
    }
    lineaPara(npc) {
        const veces = this.vecesEncontrado[npc.id] ?? 0;
        if (veces >= VECES_PARA_ENAMORADO) return (this.amor === npc.id ? npc.lineaEnamorado : npc.lineaMejorAmigo) || npc.linea;
        if (veces >= 2) return npc.lineaReencuentro || npc.linea;
        return npc.linea;
    }
    aObjeto() {
        return {
            vecesEncontrado: this.vecesEncontrado,
            ultimoEncuentroMs: this._ultimoEncuentroMs,
            ultimasVisitas: { ...this.ultimasVisitas },
            ultimoVisitante: this.ultimoVisitante,
            inicioHistorialVisitasMs: this.inicioHistorialVisitasMs,
            amor: this.amor
        };
    }
    static desdeObjeto(datos) {
        const obj = new RegistroNPCs;
        obj.vecesEncontrado = {
            ...obj.vecesEncontrado,
            ...datos.vecesEncontrado || {}
        };
        obj._ultimoEncuentroMs = datos.ultimoEncuentroMs || 0;
        // Los guardados anteriores no tienen historial individual: se empieza a contar
        // desde la primera visita posterior a la actualización sin inventar fechas.
        for (const n of NPCS) {
            const ms = datos.ultimasVisitas?.[n.id];
            if (Number.isFinite(ms) && ms >= 0) obj.ultimasVisitas[n.id] = ms;
        }
        if (NPCS.some(n => n.id === datos.ultimoVisitante)) obj.ultimoVisitante = datos.ultimoVisitante;
        if (Number.isFinite(datos.inicioHistorialVisitasMs) && datos.inicioHistorialVisitasMs >= 0) {
            obj.inicioHistorialVisitasMs = datos.inicioHistorialVisitasMs;
        }
        const llegaron = NPCS.filter(n => !n.hefang && (obj.vecesEncontrado[n.id] || 0) >= VECES_PARA_ENAMORADO);
        if (datos.amor && llegaron.some(n => n.id === datos.amor)) obj.amor = datos.amor; else if (llegaron.length) {
            obj.amor = llegaron.reduce((a, n) => (obj.vecesEncontrado[n.id] || 0) > (obj.vecesEncontrado[a.id] || 0) ? n : a).id;
        }
        return obj;
    }
}

const LUGARES_BASE = [ {
    id: "westlake",
    nombre: "West Lake",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.2565,
    lon: 120.1444,
    radioMetros: 260,
    efectos: {
        felicidad: 15,
        energia: 10
    },
    sello: "pabellon",
    color: "rgb(70,100,160)",
    frase: "Water everywhere!! Is this the famous lake?",
    dialogo: "The pavilion sits right over the water. You could watch the lake for hours here."
}, {
    id: "longjing",
    nombre: "Longjing Village",
    categoria: "tea",
    rasgo: "gourmet",
    lat: 30.22218,
    lon: 120.09803,
    radioMetros: 260,
    efectos: {
        felicidad: 15,
        hambre: 12
    },
    sello: "hoja",
    color: "rgb(72,128,82)",
    frase: "Sniff sniff… it smells like tea here!",
    dialogo: "Tea fields as far as you can see. The whole village smells like fresh Longjing tea."
}, {
    id: "lingyin",
    nombre: "Lingyin Temple",
    categoria: "temple",
    rasgo: "sociable",
    lat: 30.24278,
    lon: 120.09667,
    radioMetros: 260,
    efectos: {
        felicidad: 15,
        vinculo: 10
    },
    sello: "templo",
    color: "rgb(196,58,66)",
    frase: "Shhh… this place feels very old. And very calm.",
    dialogo: "A huge laughing Buddha carved right into the cliff. Monks still visit the cave."
}, {
    id: "leifeng",
    nombre: "Leifeng Pagoda",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.23389,
    lon: 120.145,
    radioMetros: 260,
    efectos: {
        felicidad: 15,
        energia: 8
    },
    sello: "pagoda",
    color: "rgb(214,120,60)",
    frase: "Look how tall it is! I can see the whole lake from here.",
    dialogo: "The old pagoda on the south shore. At sunset it glows like a lantern."
}, {
    id: "baidi",
    nombre: "Bai Causeway",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.2551,
    lon: 120.1403,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        energia: 6
    },
    sello: "pabellon",
    color: "rgb(96,140,190)",
    frase: "A path right through the water!",
    dialogo: "Willows on one side, lotus on the other. Walk slow here."
}, {
    id: "sudi",
    nombre: "Su Causeway",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.24,
    lon: 120.127,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        energia: 10
    },
    sello: "hoja",
    color: "rgb(110,170,120)",
    frase: "So many bridges… let's count them!",
    dialogo: "Six little bridges and a long line of trees. Spring mornings here are famous."
}, {
    id: "santan",
    nombre: "Three Pools Mirroring the Moon",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.23944,
    lon: 120.13972,
    radioMetros: 260,
    efectos: {
        felicidad: 14,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(120,120,200)",
    frase: "Are those little towers standing in the water?",
    dialogo: "On the Mid-Autumn night they light candles inside the stone towers. Five moons at once."
}, {
    id: "huxinting",
    nombre: "Mid-Lake Pavilion",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.2495,
    lon: 120.143,
    radioMetros: 380,
    efectos: {
        felicidad: 12
    },
    sello: "pabellon",
    color: "rgb(90,120,170)",
    frase: "We're in the middle of the lake!!",
    dialogo: "A tiny island with a tiny pavilion. The whole lake around you."
}, {
    id: "gushan",
    nombre: "Solitary Hill",
    categoria: "museum",
    rasgo: "sociable",
    lat: 30.25306,
    lon: 120.13528,
    radioMetros: 260,
    efectos: {
        felicidad: 12,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(150,110,170)",
    frase: "A little hill with secret gardens!",
    dialogo: "The seal carvers' society lives up here. Stone stamps, old trees, quiet paths."
}, {
    id: "yuefei",
    nombre: "Yue Fei Temple",
    categoria: "temple",
    rasgo: "sociable",
    lat: 30.2586,
    lon: 120.1296,
    radioMetros: 380,
    efectos: {
        felicidad: 10,
        vinculo: 8
    },
    sello: "templo",
    color: "rgb(170,60,60)",
    frase: "Someone very brave is remembered here.",
    dialogo: "A general everyone in China knows. People bow here, very seriously."
}, {
    id: "baochu",
    nombre: "Baochu Pagoda",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.2578,
    lon: 120.1441,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        energia: 8
    },
    sello: "pagoda",
    color: "rgb(200,140,90)",
    frase: "A skinny pagoda on top of the hill!",
    dialogo: "Climb Baoshi Hill for the view. The rocks up here glow red at sunset."
}, {
    id: "jingci",
    nombre: "Jingci Temple",
    categoria: "temple",
    rasgo: "sociable",
    lat: 30.2295,
    lon: 120.149,
    radioMetros: 260,
    efectos: {
        felicidad: 12,
        vinculo: 8
    },
    sello: "templo",
    color: "rgb(200,150,60)",
    frase: "Did you hear that? A big bell!",
    dialogo: "The evening bell of Jingci. You can hear it across the lake."
}, {
    id: "faxi",
    nombre: "Faxi Temple",
    categoria: "temple",
    rasgo: "sociable",
    lat: 30.202,
    lon: 120.085,
    radioMetros: 380,
    efectos: {
        felicidad: 14,
        vinculo: 10
    },
    sello: "templo",
    color: "rgb(210,170,70)",
    frase: "Yellow walls and old trees… so pretty.",
    dialogo: "High in the hills, the temple with the yellow walls. People come to make wishes."
}, {
    id: "meijiawu",
    nombre: "Meijiawu Tea Village",
    categoria: "tea",
    rasgo: "gourmet",
    lat: 30.2103,
    lon: 120.1105,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        hambre: 10
    },
    sello: "hoja",
    color: "rgb(90,150,90)",
    frase: "More tea!! We should try some.",
    dialogo: "A whole village of tea houses in the hills. Order a pot and stay a while."
}, {
    id: "teamuseum",
    nombre: "China National Tea Museum",
    categoria: "tea",
    rasgo: "gourmet",
    lat: 30.2347,
    lon: 120.1156,
    radioMetros: 260,
    efectos: {
        felicidad: 10,
        hambre: 6
    },
    sello: "hoja",
    color: "rgb(100,140,100)",
    frase: "A museum made of tea? I'm in.",
    dialogo: "Tea fields around a museum about tea. You can taste some at the end."
}, {
    id: "jiuxi",
    nombre: "Nine Creeks in Misty Forest",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.206,
    lon: 120.102,
    radioMetros: 380,
    efectos: {
        felicidad: 14,
        energia: 12
    },
    sello: "hoja",
    color: "rgb(80,140,130)",
    frase: "So many little streams! My feet are wet.",
    dialogo: "A path that crosses the creek again and again. Fog in the mornings."
}, {
    id: "hupao",
    nombre: "Tiger Spring",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.2103,
    lon: 120.129,
    radioMetros: 380,
    efectos: {
        felicidad: 10,
        energia: 8
    },
    sello: "estrella",
    color: "rgb(120,150,170)",
    frase: "The water here is supposed to be magic!",
    dialogo: "Legend says two tigers dug this spring. The tea made with it is famous."
}, {
    id: "liuhe",
    nombre: "Six Harmonies Pagoda",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.19825,
    lon: 120.12658,
    radioMetros: 260,
    efectos: {
        felicidad: 14,
        energia: 10
    },
    sello: "pagoda",
    color: "rgb(190,110,70)",
    frase: "Look, a giant river!",
    dialogo: "The big pagoda above the Qiantang River. The tide here is famous."
}, {
    id: "zoo",
    nombre: "Hangzhou Zoo",
    categoria: "nature",
    rasgo: "sociable",
    lat: 30.2137,
    lon: 120.1337,
    radioMetros: 260,
    efectos: {
        felicidad: 16
    },
    sello: "estrella",
    color: "rgb(220,160,80)",
    frase: "ANIMALS!! Can I be friends with them?",
    dialogo: "Pandas, tigers, and a lot of very judgy birds."
}, {
    id: "botanico",
    nombre: "Botanical Garden",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.25524,
    lon: 120.12313,
    radioMetros: 260,
    efectos: {
        felicidad: 12,
        energia: 8
    },
    sello: "hoja",
    color: "rgb(100,160,90)",
    frase: "Every plant in the world is here!",
    dialogo: "Bamboo, plum trees and a big lawn for lying down."
}, {
    id: "huanglong",
    nombre: "Yellow Dragon Cave",
    categoria: "nature",
    rasgo: "sociable",
    lat: 30.2677,
    lon: 120.1359,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(220,180,70)",
    frase: "A dragon?? Where?!",
    dialogo: "A little garden with a dragon fountain. Sometimes there's live music."
}, {
    id: "huagang",
    nombre: "Flower Harbour",
    categoria: "lake",
    rasgo: "sociable",
    lat: 30.2296,
    lon: 120.1264,
    radioMetros: 380,
    efectos: {
        felicidad: 14,
        vinculo: 6
    },
    sello: "corazon",
    color: "rgb(230,130,150)",
    frase: "FISH. So many fish!",
    dialogo: "Viewing fish at Flower Harbour. The koi come right up to you."
}, {
    id: "liulang",
    nombre: "Orioles in the Willows",
    categoria: "lake",
    rasgo: "explorador",
    lat: 30.2334,
    lon: 120.1518,
    radioMetros: 380,
    efectos: {
        felicidad: 12
    },
    sello: "hoja",
    color: "rgb(150,190,110)",
    frase: "Tweet tweet! Listen!",
    dialogo: "Willows on the lakeshore where the birds sing. Good spot for a picnic."
}, {
    id: "hefang",
    nombre: "Hefang Street",
    categoria: "city",
    rasgo: "gourmet",
    lat: 30.2402,
    lon: 120.1656,
    radioMetros: 380,
    efectos: {
        felicidad: 14,
        hambre: 14
    },
    sello: "casa",
    color: "rgb(190,120,80)",
    frase: "SNACKS. Everywhere. Hold my hand.",
    dialogo: "The old street with lanterns, sweets and little shops. Try everything."
}, {
    id: "wushan",
    nombre: "Wushan Square",
    categoria: "city",
    rasgo: "explorador",
    lat: 30.2422,
    lon: 120.1599,
    radioMetros: 380,
    efectos: {
        felicidad: 10,
        energia: 6
    },
    sello: "pagoda",
    color: "rgb(170,110,90)",
    frase: "There's a tower on top of the hill!",
    dialogo: "Climb up to the Town God's Pavilion. The city on one side, the lake on the other."
}, {
    id: "yujie",
    nombre: "Southern Song Imperial Street",
    categoria: "city",
    rasgo: "gourmet",
    lat: 30.2438,
    lon: 120.167,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        hambre: 10
    },
    sello: "casa",
    color: "rgb(160,110,80)",
    frase: "An emperor walked here once!",
    dialogo: "The old imperial road, with water running beside the stones."
}, {
    id: "hubin",
    nombre: "Hubin",
    categoria: "city",
    rasgo: "sociable",
    lat: 30.2503,
    lon: 120.1596,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        vinculo: 6
    },
    sello: "cafe",
    color: "rgb(120,100,160)",
    frase: "Shops and lights and the lake!",
    dialogo: "The lakeside by the city. Fountains at night, cafés all day."
}, {
    id: "wulin",
    nombre: "Wulin Square",
    categoria: "city",
    rasgo: "sociable",
    lat: 30.27333,
    lon: 120.15861,
    radioMetros: 260,
    efectos: {
        felicidad: 10,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(110,110,160)",
    frase: "So many people! Stay close.",
    dialogo: "The busy center of the city. Big stores, big fountain."
}, {
    id: "gongchen",
    nombre: "Gongchen Bridge",
    categoria: "city",
    rasgo: "explorador",
    lat: 30.320472,
    lon: 120.13472,
    radioMetros: 260,
    efectos: {
        felicidad: 12,
        energia: 8
    },
    sello: "pabellon",
    color: "rgb(130,120,100)",
    frase: "An old stone bridge on a looong canal.",
    dialogo: "The Grand Canal goes all the way to Beijing. This bridge has seen boats for 400 years."
}, {
    id: "xixi",
    nombre: "Xixi Wetland",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.27056,
    lon: 120.0625,
    radioMetros: 260,
    efectos: {
        felicidad: 16,
        energia: 10
    },
    sello: "hoja",
    color: "rgb(90,140,110)",
    frase: "Boats and reeds and birds everywhere!",
    dialogo: "Wetlands and little canals. Take a boat, it's quiet out there."
}, {
    id: "teatro",
    nombre: "Hangzhou Grand Theater",
    categoria: "city",
    rasgo: "sociable",
    lat: 30.2443,
    lon: 120.2145,
    radioMetros: 380,
    efectos: {
        felicidad: 12,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(210,190,110)",
    frase: "The giant golden moon building!",
    dialogo: "The sun and moon by the river. At night the whole skyline lights up."
}, {
    id: "museozj",
    nombre: "Zhejiang Provincial Museum",
    categoria: "museum",
    rasgo: "sociable",
    lat: 30.25333,
    lon: 120.13889,
    radioMetros: 260,
    efectos: {
        felicidad: 10,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(140,120,160)",
    frase: "Old old old things. I love it.",
    dialogo: "Jade, pottery and ancient boats at the foot of Solitary Hill."
}, {
    id: "museohz",
    nombre: "Hangzhou Museum",
    categoria: "museum",
    rasgo: "sociable",
    lat: 30.2389,
    lon: 120.1661,
    radioMetros: 260,
    efectos: {
        felicidad: 10,
        vinculo: 6
    },
    sello: "estrella",
    color: "rgb(140,130,110)",
    frase: "Let's learn about Hangzhou!",
    dialogo: "The story of the city, room by room, at the foot of Wu Hill."
}, {
    id: "xianghu",
    nombre: "Xiang Lake",
    categoria: "nature",
    rasgo: "explorador",
    lat: 30.17017,
    lon: 120.23004,
    radioMetros: 380,
    efectos: {
        felicidad: 14,
        energia: 10
    },
    sello: "pabellon",
    color: "rgb(90,130,170)",
    frase: "Another lake! Quieter than the famous one.",
    dialogo: "West Lake's little sister across the river. Fewer people, wide skies."
}, {
    id: "sh_bund",
    nombre: "The Bund",
    categoria: "city",
    rasgo: "explorador",
    lat: 31.23803,
    lon: 121.48614,
    radioMetros: 450,
    efectos: {
        felicidad: 16,
        energia: 8
    },
    sello: "estrella",
    color: "rgb(70,90,150)",
    frase: "Look at all those lights across the river!!",
    dialogo: "Old stone buildings on one side, the future glowing on the other. Best at night, holding hands."
}, {
    id: "sh_jingan",
    nombre: "Jing'an Temple",
    categoria: "temple",
    rasgo: "sociable",
    lat: 31.22349,
    lon: 121.44531,
    radioMetros: 220,
    efectos: {
        felicidad: 15,
        vinculo: 10
    },
    sello: "templo",
    color: "rgb(214,170,60)",
    frase: "A golden temple… in the middle of the skyscrapers?!",
    dialogo: "Golden roofs between the towers. Toss a coin into the bronze pot and make a wish together."
}, {
    id: "sh_yuyuan",
    nombre: "Yu Garden",
    categoria: "city",
    rasgo: "gourmet",
    lat: 31.22917,
    lon: 121.4875,
    radioMetros: 260,
    efectos: {
        felicidad: 15,
        hambre: 12
    },
    sello: "pabellon",
    color: "rgb(160,70,60)",
    frase: "Zigzag bridges! And soup dumplings, I can smell them!",
    dialogo: "An old Ming garden with rockeries and koi. Outside, xiaolongbao for two."
}, {
    id: "sh_perla",
    nombre: "Oriental Pearl Tower",
    categoria: "city",
    rasgo: "explorador",
    lat: 31.24167,
    lon: 121.49472,
    radioMetros: 260,
    efectos: {
        felicidad: 14,
        energia: 10
    },
    sello: "pagoda",
    color: "rgb(200,80,140)",
    frase: "It's a giant pink candy on a stick!",
    dialogo: "The pink pearls of Lujiazui. From up there, the whole city looks like a toy."
}, {
    id: "sh_wukang",
    nombre: "Wukang Road",
    categoria: "city",
    rasgo: "sociable",
    lat: 31.2045,
    lon: 121.4383,
    radioMetros: 320,
    efectos: {
        felicidad: 14,
        vinculo: 8
    },
    sello: "cafe",
    color: "rgb(150,110,80)",
    frase: "Plane trees, old villas and coffee. Let's walk slowly.",
    dialogo: "The old French Concession: the ship-shaped Wukang Mansion, little cafés, yellow leaves in winter."
} ];

export const CATEGORIAS = {
    lake: "Around the lake",
    temple: "Temples",
    tea: "Tea trail",
    nature: "Hills & water",
    city: "City",
    museum: "Museums",
    propio: "Ours"
};

export const SELLOS_PROPIOS = [ "corazon", "cafe", "casa", "estrella" ];

export const MAX_LUGARES_DE_ELLA = 40;

export const LUGARES = [ ...LUGARES_BASE, ...(LUGARES_PROPIOS || []).filter(l => l && l.id && Number.isFinite(l.lat) && Number.isFinite(l.lon)).map(l => ({
    rasgo: "sociable",
    radioMetros: 120,
    efectos: {
        felicidad: 20,
        vinculo: 10
    },
    sello: "corazon",
    categoria: "propio",
    color: "rgb(206,86,128)",
    frase: "Wait… I know this place. It feels special.",
    dialogo: "",
    propio: true,
    ...l
})) ];

export function lugarDeEllaValido(l) {
    if (!l || typeof l !== "object" || typeof l.id !== "string" || !/^propio_[a-z0-9_]+$/.test(l.id)) return null;
    if (!Number.isFinite(l.lat) || !Number.isFinite(l.lon) || Math.abs(l.lat) > 90 || Math.abs(l.lon) > 180) return null;
    const nombre = String(l.nombre || "").trim().slice(0, 28);
    if (!nombre) return null;
    return {
        id: l.id,
        nombre: nombre,
        recuerdo: String(l.recuerdo || "").trim().slice(0, 90),
        sello: SELLOS_PROPIOS.includes(l.sello) ? l.sello : "corazon",
        lat: l.lat,
        lon: l.lon,
        creado: Number.isFinite(l.creado) ? l.creado : 0
    };
}

export function ponerLugaresDeElla(lista) {
    for (let i = LUGARES.length - 1; i >= 0; i--) if (LUGARES[i].deElla) LUGARES.splice(i, 1);
    const ids = new Set(LUGARES.map(l => l.id));
    for (const crudo of Array.isArray(lista) ? lista : []) {
        const l = lugarDeEllaValido(crudo);
        if (!l || ids.has(l.id)) continue;
        ids.add(l.id);
        LUGARES.push({
            rasgo: "sociable",
            radioMetros: 120,
            efectos: {
                felicidad: 20,
                vinculo: 10
            },
            categoria: "propio",
            color: "rgb(206,86,128)",
            frase: "This is our place now. I'll never forget it ♥",
            dialogo: "",
            propio: true,
            deElla: true,
            ...l
        });
    }
}

export const COOLDOWN_OFERTA_MS = 45 * 60 * 1e3;

export function distanciaMetros(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const f1 = lat1 * Math.PI / 180;
    const f2 = lat2 * Math.PI / 180;
    const df = (lat2 - lat1) * Math.PI / 180;
    const dl = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(df / 2) ** 2 + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function fueraDeChina(lat, lon) {
    return lon < 72.004 || lon > 137.8347 || lat < .8293 || lat > 55.8271;
}

function transformarLat(x, y) {
    let r = -100 + 2 * x + 3 * y + .2 * y * y + .1 * x * y + .2 * Math.sqrt(Math.abs(x));
    r += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
    r += (20 * Math.sin(y * Math.PI) + 40 * Math.sin(y / 3 * Math.PI)) * 2 / 3;
    r += (160 * Math.sin(y / 12 * Math.PI) + 320 * Math.sin(y * Math.PI / 30)) * 2 / 3;
    return r;
}

function transformarLon(x, y) {
    let r = 300 + x + 2 * y + .1 * x * x + .1 * x * y + .1 * Math.sqrt(Math.abs(x));
    r += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
    r += (20 * Math.sin(x * Math.PI) + 40 * Math.sin(x / 3 * Math.PI)) * 2 / 3;
    r += (150 * Math.sin(x / 12 * Math.PI) + 300 * Math.sin(x / 30 * Math.PI)) * 2 / 3;
    return r;
}

export function wgsAGcj(lat, lon) {
    if (fueraDeChina(lat, lon)) return [ lat, lon ];
    const a = 6378245;
    const ee = .006693421622965943;
    let dLat = transformarLat(lon - 105, lat - 35);
    let dLon = transformarLon(lon - 105, lat - 35);
    const radLat = lat / 180 * Math.PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = dLat * 180 / (a * (1 - ee) / (magic * sqrtMagic) * Math.PI);
    dLon = dLon * 180 / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    return [ lat + dLat, lon + dLon ];
}

export function distanciaLugar(lat, lon, lugar) {
    const d1 = distanciaMetros(lat, lon, lugar.lat, lugar.lon);
    if (lugar.propio) return d1;
    const [glat, glon] = wgsAGcj(lugar.lat, lugar.lon);
    return Math.min(d1, distanciaMetros(lat, lon, glat, glon));
}

export class RegistroLugares {
    constructor() {
        this.desbloqueados = new Set;
        this.ultimaOfertaMs = {};
        this.fechas = {};
    }
    pendientes() {
        return LUGARES.filter(l => !this.desbloqueados.has(l.id));
    }
    lugarEnRango(lat, lon, ahoraMs = null) {
        const ahora = ahoraMs ?? Date.now();
        let mejor = null;
        let mejorD = Infinity;
        for (const lugar of this.pendientes()) {
            const msDesdeOferta = ahora - (this.ultimaOfertaMs[lugar.id] || 0);
            if (msDesdeOferta < COOLDOWN_OFERTA_MS) continue;
            const d = distanciaLugar(lat, lon, lugar);
            if (d <= lugar.radioMetros && d < mejorD) {
                mejor = lugar;
                mejorD = d;
            }
        }
        return mejor;
    }
    descubrir(petState, idLugar, ahoraMs = null) {
        const lugar = LUGARES.find(l => l.id === idLugar);
        if (!lugar) return null;
        this.desbloqueados.add(lugar.id);
        this.fechas[lugar.id] = ahoraMs ?? Date.now();
        petState.visitarLugar(lugar.rasgo, lugar.efectos, ahoraMs);
        return lugar;
    }
    aObjeto() {
        return {
            desbloqueados: Array.from(this.desbloqueados),
            ultimaOfertaMs: this.ultimaOfertaMs,
            fechas: this.fechas
        };
    }
    static desdeObjeto(datos) {
        const obj = new RegistroLugares;
        obj.desbloqueados = new Set(datos.desbloqueados || []);
        obj.ultimaOfertaMs = datos.ultimaOfertaMs || {};
        obj.fechas = datos.fechas || {};
        return obj;
    }
}

export const CIUDADES = [ {
    id: "hangzhou",
    nombre: "Hangzhou",
    lat: 30.2455,
    lon: 120.1418
}, {
    id: "shanghai",
    nombre: "Shanghai",
    lat: 31.2304,
    lon: 121.4737
} ];

const RADIO_CIUDAD_M = 7e4;

export function ciudadDe(lat, lon) {
    let mejor = null;
    let d0 = Infinity;
    for (const c of CIUDADES) {
        const d = distanciaMetros(c.lat, c.lon, lat, lon);
        if (d < d0) {
            d0 = d;
            mejor = c;
        }
    }
    if (mejor && d0 <= RADIO_CIUDAD_M) return mejor;
    const la = Math.round(lat), lo = Math.round(lon);
    return {
        id: `z${la}_${lo}`.replace(/-/g, "m"),
        nombre: "",
        lat: la,
        lon: lo,
        radio: 15e4,
        lejos: true
    };
}