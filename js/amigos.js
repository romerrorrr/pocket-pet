import { LUGARES, NPCS, distanciaLugar } from "./mundo.js";

import { CATALOGO } from "./tienda.js";

import { zonaDe, ZONAS, IDS } from "./personaje.js";

export const MAX_CORAZONES = 5;

let accesoriosExtra = () => [];

export function registrarAccesoriosExtra(fn) {
    accesoriosExtra = typeof fn === "function" ? fn : () => [];
}

export const REGALOS = {
    "sticker:usagi": {
        tipo: "sticker",
        npc: "usagi",
        nombre: "Usagi sticker",
        arte: "npcs/npc_usagi.png"
    },
    "sticker:mimi": {
        tipo: "sticker",
        npc: "mimi",
        nombre: "Mimi sticker",
        arte: "npcs/npc_mimi.png"
    },
    "sticker:ruchong": {
        tipo: "sticker",
        npc: "ruchong",
        nombre: "Ruchong sticker",
        arte: "npcs/npc_ruchong.png"
    },
    "sticker:chagee": {
        tipo: "sticker",
        npc: "chagee",
        nombre: "Chagee sticker",
        arte: "npcs/npc_chagee.png"
    },
    "acc:orejas": {
        tipo: "accesorio",
        id: "orejas",
        nombre: "Bunny ears",
        arte: "amigos/acc_orejas.png"
    },
    "acc:antenas": {
        tipo: "accesorio",
        id: "antenas",
        nombre: "Antennae",
        arte: "amigos/acc_antenas.png"
    },
    "acc:boina": {
        tipo: "accesorio",
        id: "boina",
        nombre: "Painter's beret",
        arte: "amigos/acc_boina.png"
    },
    "acc:corona": {
        tipo: "accesorio",
        id: "corona",
        nombre: "Opera crown",
        arte: "amigos/acc_corona.png"
    },
    "acc:conejito": {
        tipo: "accesorio",
        id: "conejito",
        nombre: "Bunny onesie",
        arte: "tienda/acc_conejito.png"
    },
    "acc:astronauta": {
        tipo: "accesorio",
        id: "astronauta",
        nombre: "Space suit",
        arte: "tienda/acc_astronauta.png"
    },
    "acc:pintor": {
        tipo: "accesorio",
        id: "pintor",
        nombre: "Painter's smock",
        arte: "tienda/acc_pintor.png"
    },
    "acc:opera": {
        tipo: "accesorio",
        id: "opera",
        nombre: "Opera robe",
        arte: "tienda/acc_opera.png"
    },
    "deco:maceta": {
        tipo: "decoracion",
        id: "maceta",
        nombre: "Carrot pot",
        arte: "amigos/deco_maceta.png"
    },
    "deco:ovni": {
        tipo: "decoracion",
        id: "ovni",
        nombre: "UFO lamp",
        arte: "amigos/deco_ovni.png"
    },
    "deco:cuadro": {
        tipo: "decoracion",
        id: "cuadro",
        nombre: "Ruchong's painting",
        arte: "amigos/deco_cuadro_baozi.png"
    },
    "deco:te": {
        tipo: "decoracion",
        id: "te",
        nombre: "Tea set",
        arte: "amigos/deco_te.png"
    }
};

export const AMIGOS = {
    usagi: {
        linea: "Oh, hi. I was just listening to the leaves. Walk with me a little?",
        lineaReencuentro: "You again! The trees told me you'd come.",
        lineaEnamorado: "You're my favorite person to be quiet with.",
        lineaMejorAmigo: "Best friends sit in silence and it's never awkward. Like us.",
        secretos: [ {
            corazones: 2,
            lugar: "jiuxi",
            texto: "Psst… past the tea hills there's a forest where nine creeks sing. It's on your map now."
        }, {
            corazones: 4,
            lugar: "huanglong",
            texto: "Want a secret? Yellow Dragon Cave. There's music, and a dragon that spits water. I put it on your map."
        } ],
        misiones: [ {
            id: "usagi_pasos",
            tipo: "pasos",
            meta: 3e3,
            resumen: "Walk 3,000 steps in one day",
            pide: "Let's walk together today. 3,000 steps? Tell Baozi tonight how many you did!",
            gracias: "3,000 steps! My paws are tired. Here, a sticker of me.",
            regalo: "sticker:usagi"
        }, {
            id: "usagi_jiuxi",
            tipo: "lugar",
            lugar: "jiuxi",
            resumen: "Visit Nine Creeks in Misty Forest",
            pide: "Take me to Nine Creeks? I heard the water sings.",
            gracias: "The creeks really sang. These are for you… bunny ears!",
            regalo: "acc:orejas"
        }, {
            id: "usagi_amanecer",
            tipo: "foto",
            categoria: "lake",
            momento: "amanecer",
            resumen: "A photo at the lake at sunrise (6–9 am)",
            pide: "Could you take a photo of the lake at sunrise? I always sleep through it.",
            gracias: "The lake at sunrise… so pink. I grew this carrot for your room.",
            regalo: "deco:maceta"
        } ]
    },
    mimi: {
        linea: "Hold still… perfect. I'm collecting Earth photos. You're a good one.",
        lineaReencuentro: "Earthling! The light is great today. Found any good angles?",
        lineaEnamorado: "I've taken a hundred photos of you. Don't tell my planet.",
        lineaMejorAmigo: "On my planet, you'd have a statue. Best Earth friend ever.",
        secretos: [ {
            corazones: 2,
            lugar: "baochu",
            texto: "Secret coordinates: Baochu Pagoda, up on the hill. Best sunset on this planet. It's on your map."
        }, {
            corazones: 4,
            lugar: "gongchen",
            texto: "Gongchen Bridge at night. The canal looks like outer space. Added it to your map."
        } ],
        misiones: [ {
            id: "mimi_lago",
            tipo: "coleccion",
            categoria: "lake",
            meta: 5,
            resumen: "Stamp 5 places around the lake",
            pide: "My album needs the lake. Can you stamp 5 places around West Lake?",
            gracias: "5 lake places! My album is glowing. Take this sticker of me.",
            regalo: "sticker:mimi"
        }, {
            id: "mimi_color",
            tipo: "foto",
            filtro: "color",
            sticker: "npc-mimi",
            resumen: "A COLOR photo with Mimi's sticker",
            pide: "Take a COLOR photo with me in it! Use my sticker.",
            gracias: "I'm famous now! Here, antennae. Now we can call my planet.",
            regalo: "acc:antenas"
        }, {
            id: "mimi_baochu",
            tipo: "foto",
            lugar: "baochu",
            momento: "atardecer",
            resumen: "A photo at Baochu Pagoda at sunset (6–9 pm)",
            pide: "Baochu Pagoda at sunset. That's the shot.",
            gracias: "The perfect shot. This UFO lamp is for your room. It's from home.",
            regalo: "deco:ovni"
        } ]
    },
    ruchong: {
        linea: "Oh! Um… hi. I'm painting. Do you like it? It's not finished.",
        lineaReencuentro: "You came back… I saved you a little spot in my painting.",
        lineaEnamorado: "I keep using your colors without noticing.",
        lineaMejorAmigo: "I painted us side by side. Best friends look like that, right?",
        secretos: [ {
            corazones: 2,
            lugar: "faxi",
            texto: "There's a temple with yellow walls… Faxi Temple. I paint it when I'm sad. It's on your map."
        }, {
            corazones: 4,
            lugar: "xixi",
            texto: "Xixi Wetland. The water there is every green I know. I put it on your map."
        } ],
        misiones: [ {
            id: "ruchong_diario",
            tipo: "diario",
            meta: 3,
            resumen: "Write in the diary 3 days in a row",
            pide: "Could you write in your diary 3 days in a row? Words are like paint.",
            gracias: "Three pages! You're an artist too. Um, here… a sticker of me.",
            regalo: "sticker:ruchong"
        }, {
            id: "ruchong_faxi",
            tipo: "foto",
            lugar: "faxi",
            filtro: "sepia",
            resumen: "A SEPIA photo at Faxi Temple",
            pide: "A SEPIA photo at Faxi Temple? For my painting…",
            gracias: "It's perfect for my painting. This beret is for you. Artists wear them.",
            regalo: "acc:boina"
        }, {
            id: "ruchong_xixi",
            tipo: "lugar",
            lugar: "xixi",
            resumen: "Visit Xixi Wetland",
            pide: "Visit Xixi with me? I want to see all the greens.",
            gracias: "I finished it. It's Baozi! Hang it in your room?",
            regalo: "deco:cuadro"
        } ]
    },
    chagee: {
        linea: "Darling! Tea is poured, the stage is set. Sit with me a moment.",
        lineaReencuentro: "My favorite audience returns! Bravo, bravo.",
        lineaEnamorado: "Every show I do, I do for you. Don't let it go to your head.",
        lineaMejorAmigo: "Front row, always reserved for you, darling. That's what best friends get.",
        secretos: [ {
            corazones: 2,
            lugar: "meijiawu",
            texto: "A secret, darling: Meijiawu Tea Village. The best tea hides in the hills. It's on your map."
        }, {
            corazones: 4,
            lugar: "teatro",
            texto: "The Grand Theater. When the lights go down… magic. It's on your map now."
        } ],
        misiones: [ {
            id: "chagee_te",
            tipo: "comer",
            item: "te",
            resumen: "Give Baozi a milk tea",
            pide: "Share a milk tea with Baozi. Everyone deserves a treat.",
            gracias: "Sweet, sweet milk tea. Take my sticker, darling.",
            regalo: "sticker:chagee"
        }, {
            id: "chagee_juego",
            tipo: "juego",
            meta: 30,
            resumen: "Score 30 in Snack Rain",
            pide: "Score 30 in Snack Rain. Give me some drama!",
            gracias: "What a performance! Wear this crown, you've earned it.",
            regalo: "acc:corona"
        }, {
            id: "chagee_meijiawu",
            tipo: "lugar",
            lugar: "meijiawu",
            resumen: "Visit Meijiawu Tea Village",
            pide: "Meet me at Meijiawu. Tea is on me.",
            gracias: "The finest tea, for the finest friend. A tea set for your table.",
            regalo: "deco:te"
        } ]
    }
};

const hora = ev => typeof ev.hora === "number" ? ev.hora : (new Date).getHours();

const suma = (cond, n = () => 1) => (ev, p) => cond(ev) ? p + n(ev) : p;

const MAS_MISIONES = {
    usagi: [ {
        id: "usagi_regar",
        tipo: "hacer",
        meta: 3,
        cumple: suma(ev => ev.tipo === "regar"),
        resumen: "Water the balcony plants 3 times",
        pide: "Your plants told me they're thirsty. Could you water them 3 times? They grow better with company.",
        gracias: "They're humming now. I brought you a little something to plant.",
        regalo: "semilla:semilla_loto:2"
    }, {
        id: "usagi_tejo",
        tipo: "hacer",
        cumple: ev => ev.tipo === "tejo" && ev.gano && ev.rival === "usagi",
        resumen: "Beat Usagi at Tejo",
        pide: "Baozi says you're good at tejo. Play me? I'll try my best. I might fall asleep between throws.",
        gracias: "You won! The explosions woke me up. It was worth it.",
        regalo: "monedas:80"
    }, {
        id: "usagi_faroles",
        tipo: "hacer",
        cumple: ev => ev.tipo === "faroles" && (ev.faroles || 0) >= 60,
        resumen: "60 lanterns in the sky, in one game",
        pide: "One more dream… 60 lanterns going up over the lake, all at once. Can you do it?",
        gracias: "So quiet, and so bright. I made this for you. Now we match.",
        regalo: "acc:conejito"
    } ],
    mimi: [ {
        id: "mimi_peces",
        tipo: "hacer",
        meta: 12,
        cumple: suma(ev => ev.tipo === "pesca", ev => (ev.peces || []).length),
        resumen: "Catch 12 fish",
        pide: "Research request: 12 Earth fish. For science. I will not eat them. Probably.",
        gracias: "Data received! Fish are just wet birds. Take this for your trouble.",
        regalo: "monedas:80"
    }, {
        id: "mimi_torre",
        tipo: "hacer",
        cumple: ev => ev.tipo === "torre" && (ev.pisos || 0) >= 28,
        resumen: "Stack steamers up to the clouds (28 floors)",
        pide: "Can you build a steamer tower up to the clouds? 28 floors. I'll wave from my ship.",
        gracias: "I saw it from orbit! My captain asked what a bao is.",
        regalo: "comida:energia:3"
    }, {
        id: "mimi_nocturna",
        tipo: "hacer",
        meta: 3,
        cumple: suma(ev => ev.tipo === "foto" && (ev.hora >= 20 || ev.hora < 4)),
        resumen: "3 photos at night (after 8 pm)",
        pide: "My planet has no night. Take 3 night photos for me? I want to show them the dark.",
        gracias: "They cried. All eleven of their eyes. This suit is yours: welcome to the crew!",
        regalo: "acc:astronauta"
    } ],
    ruchong: [ {
        id: "ruchong_bar",
        tipo: "hacer",
        meta: 3,
        cumple: suma(ev => ev.tipo === "bar" && ev.nuevo),
        resumen: "Learn 3 cocktails at the bar",
        pide: "Um… cocktails have such pretty colors. Could you learn 3 new ones? I'd like to paint them.",
        gracias: "I painted all three. The pink one took me two days. Here, for you.",
        regalo: "monedas:80"
    }, {
        id: "ruchong_paginas",
        tipo: "hacer",
        meta: 5,
        cumple: suma(ev => ev.tipo === "diario"),
        resumen: "Write 5 diary pages",
        pide: "I like your diary. It's like a painting made of days. 5 more pages?",
        gracias: "I read them all… is that okay? They were beautiful.",
        regalo: "comida:osmanto:3"
    }, {
        id: "ruchong_pedidos",
        tipo: "hacer",
        cumple: ev => ev.tipo === "juego" && (ev.pedidos || 0) >= 4,
        resumen: "Fill 4 orders in one Snack Rain",
        pide: "I want to paint a street full of happy customers. Can you fill 4 orders in one Snack Rain?",
        gracias: "It's my best painting. I got a little messy… I made you a smock like mine.",
        regalo: "acc:pintor"
    } ],
    chagee: [ {
        id: "chagee_vestuario",
        tipo: "hacer",
        cumple: ev => ev.tipo === "estado" && (ev.ropa || []).length >= 3,
        resumen: "Dress up with 3 things at once",
        pide: "Darling, that look is… simple. Wear three things at once. Make an entrance!",
        gracias: "NOW we have a leading role. Buy yourself something with sparkle.",
        regalo: "monedas:80"
    }, {
        id: "chagee_rana",
        tipo: "hacer",
        meta: 3,
        cumple: suma(ev => ev.tipo === "rana", ev => ev.ranas || 0),
        resumen: "3 discs in the frog's mouth",
        pide: "A golden frog with her mouth open, waiting for applause. I understand her. Feed her 3 times.",
        gracias: "Magnificent. She sends her regards. And cakes.",
        regalo: "comida:luna:3"
    }, {
        id: "chagee_coctel",
        tipo: "hacer",
        meta: 2,
        cumple: suma(ev => ev.tipo === "bar" && !ev.nuevo && (ev.estrellas || 0) >= 3),
        resumen: "2 perfect reviews at the Cocktail Bar",
        pide: "After the show, a perfect drink. From memory, no peeking. Twice, darling: I bring a friend.",
        gracias: "To us! This robe has seen a hundred stages. Tonight it's yours.",
        regalo: "acc:opera"
    } ]
};

const FAVORES = {
    usagi: [ [ "regar", "Water the plants 2 times", 2, suma(ev => ev.tipo === "regar"), "The clover looks thirsty again…" ], [ "faroles", "A line of 40 lanterns", 0, ev => ev.tipo === "faroles" && (ev.faroles || 0) >= 40, "Could we see the lanterns again?" ], [ "mimo", "Pet Baozi 5 times", 5, suma(ev => ev.tipo === "mimo"), "Baozi told me he'd like more pets today." ] ],
    mimi: [ [ "foto", "Take 2 photos", 2, suma(ev => ev.tipo === "foto"), "My album has two empty spaces!" ], [ "peces", "Catch 6 fish", 6, suma(ev => ev.tipo === "pesca", ev => (ev.peces || []).length), "Fish update required!" ], [ "torre", "A tower 18 floors tall", 0, ev => ev.tipo === "torre" && (ev.pisos || 0) >= 18, "I bet you can't reach my antenna." ] ],
    ruchong: [ [ "diario", "Write 2 diary pages", 2, suma(ev => ev.tipo === "diario"), "Um… is there a new page?" ], [ "bar", "Finish 2 lessons at the bar", 2, suma(ev => ev.tipo === "bar"), "I need a new color. Maybe a cocktail?" ], [ "comer", "Feed Baozi 4 times", 4, suma(ev => ev.tipo === "comer"), "Baozi's tummy made a sound. I drew it." ] ],
    chagee: [ [ "tejo", "Win a game of Tejo", 0, ev => ev.tipo === "tejo" && ev.gano, "Bring me a victory, darling." ], [ "rana", "Score 200 in Rana", 0, ev => ev.tipo === "rana" && (ev.puntos || 0) >= 200, "Give me some drama!" ], [ "radio", "Put on some music", 0, ev => ev.tipo === "radio", "This room is too quiet for a star." ] ]
};

const PREMIOS_FAVOR = [ "monedas:40", "comida:longjing:2", "monedas:40", "comida:bunuelos:2" ];

function favorDe(npcId, n) {
    const l = FAVORES[npcId], [id, resumen, meta, cumple, pide] = l[n % l.length];
    return {
        id: `${npcId}_favor_${id}`,
        tipo: "hacer",
        favor: true,
        ...meta ? {
            meta: meta
        } : {},
        cumple: cumple,
        resumen: resumen,
        pide: pide,
        gracias: "Thank you! Here, a little something for you.",
        regalo: PREMIOS_FAVOR[n % PREMIOS_FAVOR.length]
    };
}

const CHARLA = {
    usagi: [ "I found a four-leaf clover today. I left it there. It looked happy.", "Did you sleep well? I slept twelve hours. It was great.", "The wind is coming from the lake today. Can you smell it?", "I counted the steps to your window. 214. Hops, actually.", "Some days I just sit and watch the clouds. Today is one of those days.", "Baozi looks soft today. Softer than usual." ],
    mimi: [ "Earth fact #48: you sleep every night. Fascinating.", "I photographed a pigeon today. It photographed me back. I think.", "The light at this hour is perfect for portraits. Smile!", "My ship's battery is at 3%. I'm not worried. Mostly.", "Why are Earth snacks so good? We only have powder.", "I added your window to my map of favorite places." ],
    ruchong: [ "I tried painting the lake today. It came out… blue. Very blue.", "Um… I like your room. It has nice colors.", "I'm almost out of red paint. I used it all on sunsets.", "Sometimes I paint the same tree ten times. It's different every time.", "Is it okay if I stay a little? It's quiet here.", "I drew Baozi in my sketchbook. Don't tell him." ],
    chagee: [ "Darling, have you had tea today? Life is too short for no tea.", "I rehearsed for three hours. My voice is velvet.", "Every room is a stage if you walk in like you mean it.", "The milk tea at the corner is acceptable. Barely.", "A little applause never hurt anybody. Go on, clap for yourself.", "I wore my good robe today. Just because." ]
};

const RECUERDA = {
    usagi: [ "No rush… but I'm still dreaming about it: {m}.", "Whenever you're ready: {m}. I'll wait. I'm good at waiting.", "Psst. {m}. Only if you feel like it." ],
    mimi: [ "Mission log: {m}. Status: pending!", "Don't forget, Earthling: {m}.", "My camera is ready for it: {m}." ],
    ruchong: [ "Um… sorry to ask again… {m}?", "I still think about it… {m}. Only if it's okay.", "I left a space in my painting for it: {m}." ],
    chagee: [ "Darling, the show must go on: {m}!", "The audience is waiting, darling: {m}.", "Don't keep a diva waiting: {m}." ]
};


// Hefang friends are visitors at home as well as special guests at the shop.
// Every story is playable anywhere: no new GPS-only or hidden-map requirements.
const hacer = (id, resumen, pide, gracias, regalo, cumple, meta) => ({
    id, tipo: "hacer", resumen, pide, gracias, regalo, cumple, ...(meta ? {meta} : {})
});
const turno = ev => ev.tipo === "restaurante" && ev.completo;
const buenos = ev => turno(ev) ? ev.felices || 0 : 0;
const perfectos = ev => turno(ev) ? (ev.platos || []).filter(p => p.nota >= 2.7).length : 0;
const foto = ev => ev.tipo === "foto";
const diario = ev => ev.tipo === "diario";
const regar = ev => ev.tipo === "regar";
const pesca = ev => ev.tipo === "pesca";
const contarPeces = suma(pesca, ev => (ev.peces || []).length);
const comida = ev => ev.tipo === "comer";
const contarTurnos = suma(turno);
const MISIONES_HEFANG = {
    critico: [
        hacer("critico_servicio","Finish a restaurant shift","Good cooking begins with showing up. Finish one whole shift, at your own pace.","A complete service. Well done! Keep this little portrait.", "sticker:critico", turno),
        hacer("critico_paginas","Write 2 diary pages","I keep notes so I remember a good day. Write two pages of your own.","The quiet details matter most.", "monedas:80", suma(diario), 2),
        hacer("critico_clientes","Make 6 customers happy","A shop is as good as its happy customers. Give six of them a lovely meal.","Six smiling faces! That is a review worth keeping.", "comida:longjing:3", (ev,p) => p+buenos(ev), 6),
        {id:"critico_pasos",tipo:"pasos",meta:3000,resumen:"Walk 3,000 steps in a day",pide:"My best ideas come when I walk. A little 3,000-step outing?",gracias:"Fresh air puts everything in perspective. Take my bow tie!",regalo:"tienda:corbatin"},
        hacer("critico_variedad","Serve 2 different great dishes in one shift","Show me two dishes rated at least 2.7 in the same service. No rush.","Such attention to detail. I am impressed.", "monedas:120", ev => turno(ev) && new Set((ev.platos||[]).filter(p=>p.nota>=2.7).map(p=>p.receta)).size>=2),
        hacer("critico_cierre","Finish 3 restaurant shifts","Consistency matters more than a single review. Three more shifts!","I am proud to be your friend, not just your critic.", "comida:osmanto:3", contarTurnos, 3)
    ],
    chef: [
        hacer("chef_clientes","Make 2 customers happy in one shift","The best recipe is a happy guest. Can you make two people smile in one service?","Two happy guests! Here is my sticker.", "sticker:chef", ev => buenos(ev)>=2),
        hacer("chef_pesca","Catch 6 fish","Let's visit the lake! Bring six fish stories back to the kitchen.","The lake always has something to teach us.", "comida:arepa:3", contarPeces, 6),
        hacer("chef_perfectos","Serve 3 great dishes (2.7 or higher)","Three carefully cooked plates, whenever you have time.","You have earned a chef's hat!", "tienda:chef", (ev,p)=>p+perfectos(ev), 3),
        hacer("chef_plantas","Water your plants 4 times","A little garden makes the best kitchen. Water your plants four times.","Look at them grow! These seeds are for your balcony.", "semilla:semilla_osmanto:2", suma(regar), 4),
        hacer("chef_torre","Stack 18 steamers","A tall stack of steamers makes me smile. Can you reach eighteen floors?","I can almost smell the bao from here.", "monedas:100", ev=>ev.tipo==="torre"&&(ev.pisos||0)>=18),
        hacer("chef_turnos","Finish 3 restaurant shifts","Three more cozy shifts. There is always something new to learn.","Your kitchen feels like home. Here is a little Colombian treat.", "comida:bunuelos:3", contarTurnos, 3)
    ],
    coleccionista: [
        hacer("coleccionista_fotos","Take 3 photos","Keep three little moments. Ordinary things become precious with time.","Three memories for your album! Add my sticker too.", "sticker:coleccionista", suma(foto), 3),
        {id:"coleccionista_retrato",tipo:"foto",sticker:"npc-coleccionista",resumen:"Take a photo with Lina's sticker",pide:"Could I have a place in your album? Use my sticker on a photo.",gracias:"A memory of us! I found a little bonsai for your room.",regalo:"tienda:bonsai"},
        hacer("coleccionista_plantas","Water the plants 3 times","I collect little pots, but the plants need care. Water yours three times.","They look very happy.", "semilla:semilla_loto:2", suma(regar), 3),
        hacer("coleccionista_diario","Write 3 diary pages","Objects tell stories. So do diary pages. Write three more?","A collection of days, just as lovely as porcelain.", "monedas:80", suma(diario), 3),
        hacer("coleccionista_pesca","Catch 8 fish","I wonder which colors live under the lake. Catch eight fish.","I love the variety. Take a little flower for your home.", "tienda:orquidea", contarPeces, 8),
        hacer("coleccionista_tejo","Beat Lina at Tejo","I have a collection of tejo discs, but not many wins. Play with me?","What a match! Let us keep this memory too.", "monedas:120", ev=>ev.tipo==="tejo"&&ev.gano&&ev.rival==="coleccionista")
    ],
    fotografo: [
        hacer("fotografo_fotos","Take 2 photos","Find two moments worth keeping. They need not be perfect.","Beautiful! Put me in your next photograph if you like.", "sticker:fotografo", suma(foto), 2),
        {id:"fotografo_retrato",tipo:"foto",filtro:"color",sticker:"npc-fotografo",resumen:"A COLOR photo with Ming's sticker",pide:"Let's take a COLOR photo together! Use my sticker.",gracias:"That one belongs in a little album.",regalo:"monedas:80"},
        {id:"fotografo_atardecer",tipo:"foto",momento:"atardecer",resumen:"Take a photo at sunset (anywhere)",pide:"Catch the warm light at sunset, wherever you happen to be.",gracias:"Golden light! Here is a little keepsake for you.",regalo:"comida:osmanto:3"},
        hacer("fotografo_noche","Take 3 night photos","Night has a beautiful quiet color. Take three photos when it is dark.","Like a little film. I love the mood.", "tienda:luces", suma(ev=>foto(ev)&&ev.momento==="noche"), 3),
        hacer("fotografo_diario","Write 3 diary pages","Pictures hold a moment; words hold the feeling. Write three pages.","You captured the feeling perfectly.", "monedas:100", suma(diario), 3),
        hacer("fotografo_turnos","Finish 2 restaurant shifts","I like photographing the everyday rhythm of the shop. Finish two shifts.","The warmest little shop in my album.", "comida:longjing:3", contarTurnos, 2)
    ],
    comerciante: [
        {id:"comerciante_pasos",tipo:"pasos",meta:2500,resumen:"Walk 2,500 steps in a day",pide:"Walk a little, like I do at the market. 2,500 steps, anywhere!",gracias:"A good little outing. Here, a sticker to remember me.",regalo:"sticker:comerciante"},
        hacer("comerciante_plantas","Water your plants 3 times","The flower market is full of thirsty plants. Care for yours three times.","I saved these coffee seeds for you.", "semilla:semilla_cafe:2", suma(regar), 3),
        hacer("comerciante_comer","Feed Baozi or Mantou 4 times","A full belly makes a happy home. Give your little friends four treats.","Lovely. Here are some treats from my basket.", "comida:bunuelos:3", suma(comida), 4),
        hacer("comerciante_pesca","Catch 6 fish","I always stop at the lake between market trips. Catch six fish for your book.","A nice catch! Take this little coffee sack for home.", "tienda:saco", contarPeces, 6),
        hacer("comerciante_turnos","Finish 2 restaurant shifts","A small business needs patience. Finish two shifts at your shop.","You are doing beautifully. A little extra for the till.", "monedas:100", contarTurnos, 2),
        hacer("comerciante_tejo","Beat Auntie Mei at Tejo","Aiya! I learned tejo in Colombia. Want to challenge me?","You win! Next time I will bring snacks.", "comida:arepa:3", ev=>ev.tipo==="tejo"&&ev.gano&&ev.rival==="comerciante")
    ]
};
// The big milestones feel like gifts the visitor picked, not generic loot.
const REGALOS_HEFANG = {
    critico_pasos: ["recuerdo_lin_taller"], critico_cierre: ["recuerdo_lin"],
    chef_perfectos: ["recuerdo_sol_taller"], chef_turnos: ["recuerdo_sol"],
    coleccionista_retrato: ["recuerdo_lina"], coleccionista_pesca: ["recuerdo_lina_taller"],
    fotografo_retrato: ["recuerdo_ming_taller"], fotografo_turnos: ["recuerdo_ming"],
    comerciante_pesca: ["recuerdo_mei_taller"], comerciante_tejo: ["recuerdo_mei"]
};
// Useful supplies between keepsakes. Main missions no longer give small
// standalone payouts or a cheap shop item the player has probably seen.
const LOTES_HEFANG = {
    critico_paginas: ["Tea break", "comida:longjing:5", "comida:osmanto:3"],
    critico_clientes: ["Tasting tray", "comida:bunuelos:4", "comida:longjing:4"],
    critico_variedad: ["After-service tray", "comida:arepa:4", "comida:osmanto:4"],
    chef_pesca: ["Lake picnic", "comida:arepa:5", "comida:longjing:4"],
    chef_plantas: ["Kitchen garden", "semilla:semilla_osmanto:5", "semilla:semilla_cafe:3"],
    chef_torre: ["Steamer snacks", "comida:bunuelos:5", "comida:osmanto:4"],
    coleccionista_plantas: ["Glazed garden", "semilla:semilla_loto:5", "semilla:semilla_orquidea:3"],
    coleccionista_diario: ["Collector’s tea", "comida:longjing:5", "comida:bunuelos:4"],
    coleccionista_tejo: ["Tejo picnic", "comida:arepa:5", "comida:bunuelos:5"],
    fotografo_atardecer: ["Golden-hour tea", "comida:osmanto:5", "comida:longjing:4"],
    fotografo_noche: ["Late-night picnic", "comida:arepa:4", "comida:osmanto:5"],
    fotografo_diario: ["Darkroom snacks", "comida:bunuelos:5", "comida:longjing:4"],
    comerciante_plantas: ["Market seed basket", "semilla:semilla_cafe:5", "semilla:semilla_loto:3"],
    comerciante_comer: ["Street-food basket", "comida:bunuelos:5", "comida:arepa:4"],
    comerciante_turnos: ["Market sampler", "comida:arepa:5", "comida:longjing:4"]
};
const GRACIAS_HEFANG = {
    critico: "A little something for someone who notices the details.",
    chef: "This reminded me of the way you make a kitchen feel like home.",
    coleccionista: "I saved this for you. The little things are what make a collection yours.",
    fotografo: "Keep this for the next time the light is just right.",
    comerciante: "I spotted this at the market and thought of you."
};
export const esRegaloTematico = mision => Object.hasOwn(REGALOS_HEFANG, mision.id) || Object.hasOwn(LOTES_HEFANG, mision.id);
const RECUERDO_LINA = "coleccionista_retrato";
const REPOSICION_LINA = "recuerdo_lina_reclamado";
const PREMIO_COMPLETO = "monedas:200";

const FAVORES_HEFANG = {
    critico:[["turno","Finish a restaurant shift",0,turno,"Another cozy service?"],["diario","Write 2 diary pages",2,suma(diario),"Keep a note of the good days."],["plato","Serve a great dish",0,ev=>perfectos(ev)>0,"Make something you are proud of."]],
    chef:[["turno","Finish a restaurant shift",0,turno,"Back to the kitchen?"],["peces","Catch 4 fish",4,contarPeces,"A little trip to the lake?"],["regar","Water the plants twice",2,suma(regar),"The garden misses you."]],
    coleccionista:[["foto","Take 2 photos",2,suma(foto),"Two more little memories?"],["regar","Water the plants twice",2,suma(regar),"The little pots look thirsty."],["diario","Write 2 diary pages",2,suma(diario),"Keep two more stories."]],
    fotografo:[["foto","Take 2 photos",2,suma(foto),"I have room for two more prints."],["noche","Take a night photo",0,ev=>foto(ev)&&ev.momento==="noche","The evening light is beautiful."],["diario","Write 2 diary pages",2,suma(diario),"Remember how those pictures felt."]],
    comerciante:[["comer","Feed a pet 3 times",3,suma(comida),"A little food for our friends."],["regar","Water the plants twice",2,suma(regar),"Look after your flowers."],["turno","Finish a restaurant shift",0,turno,"Another trip to the shop?"]]
};
const CHARLA_HEFANG = {
    critico:["The best meals are the ones shared with someone.","I left my notebook at home today. No reviews, just tea.","There is a little beauty in every ordinary day."],
    chef:["I learned a new trick for folding dumplings today.","Today I made soup for a neighbor.","I think your kitchen has the nicest atmosphere."],
    coleccionista:["I found a tiny ceramic bird at the market.","A chipped cup can still hold good memories.","I love the little things you have put in your room."],
    fotografo:["The window changes color every hour. I could watch it all day.","I took a photo of a puddle. It looked like a different world.","Sometimes the best picture is the one you keep in your head."],
    comerciante:["The flower stalls were lovely this morning.","I brought an extra bun, just in case someone visits.","The best thing I bring home from my travels is a good story."]
};
for (const n of NPCS.filter(n=>n.hefang)) {
    const id=n.id;
    REGALOS["sticker:"+id]={tipo:"sticker",npc:id,nombre:n.nombre+" sticker",arte:"npcs/npc_"+id+".png"};
    AMIGOS[id]={linea:n.linea,lineaReencuentro:n.lineaReencuentro,lineaEnamorado:n.lineaMejorAmigo,lineaMejorAmigo:n.lineaMejorAmigo,secretos:[],misiones:MISIONES_HEFANG[id]};
    FAVORES[id]=FAVORES_HEFANG[id];
    CHARLA[id]=CHARLA_HEFANG[id];
    RECUERDA[id]=["Whenever you have a little time: {m}.","No hurry. I am looking forward to this: {m}."];
}

for (const id of Object.keys(AMIGOS)) {
    AMIGOS[id].misiones.push(...MAS_MISIONES[id] || []);
    AMIGOS[id].charla = CHARLA[id];
    AMIGOS[id].recuerda = RECUERDA[id];
}

for (const k of [ ...Object.values(AMIGOS).flatMap(a => a.misiones.map(m => m.regalo)), ...PREMIOS_FAVOR, ...Object.values(LOTES_HEFANG).flatMap(lote => lote.slice(1)), "monedas:150", ...Object.values(REGALOS_HEFANG).flat().map(id => "tienda:" + id), PREMIO_COMPLETO ]) {
    if (REGALOS[k]) continue;
    const [tipo, id, n] = k.split(":");
    if (tipo === "monedas") REGALOS[k] = {
        tipo: "monedas",
        n: Number(id),
        nombre: `${id} coins`,
        arte: "tienda/moneda.png"
    }; else {
        const c = CATALOGO.find(x => x.id === id) || {};
        REGALOS[k] = {
            tipo: tipo,
            id: id,
            n: Number(n) || 1,
            planta: c.planta,
            nombre: n ? `${n} × ${c.nombre}` : c.nombre,
            arte: c.arte
        };
    }
}

for (const [id, [nombre, ...partes]] of Object.entries(LOTES_HEFANG)) {
    const items = partes.map(clave => REGALOS[clave]);
    REGALOS["lote:" + id] = {
        tipo: "lote", nombre, items, arte: items[0].arte,
        detalle: items.map(i => i.nombre).join(" + ")
    };
}
const misionesConRegistro = new Set(Object.values(AMIGOS).flatMap(a => a.misiones.map(m => m.id)));

export const LUGARES_SECRETOS = new Set(Object.values(AMIGOS).flatMap(a => a.secretos.map(s => s.lugar)));

const lugarPorId = id => LUGARES.find(l => l.id === id);

export function lugarCercano(lat, lon) {
    let mejor = null;
    let mejorD = Infinity;
    for (const l of LUGARES) {
        const d = distanciaLugar(lat, lon, l);
        if (d <= l.radioMetros && d < mejorD) {
            mejor = l;
            mejorD = d;
        }
    }
    return mejor;
}

function misionCumplida(m, ev) {
    switch (m.tipo) {
      case "pasos":
        return ev.tipo === "estado" && (ev.pasosHoy || 0) >= m.meta;

      case "coleccion":
        return ev.tipo === "estado" && [ ...ev.sellados || [] ].filter(id => (lugarPorId(id) || {}).categoria === m.categoria).length >= m.meta;

      case "diario":
        return ev.tipo === "estado" && (ev.racha || 0) >= m.meta;

      case "lugar":
        if (ev.tipo === "sello") return ev.lugar === m.lugar;
        if (ev.tipo === "posicion") {
            const l = lugarPorId(m.lugar);
            return !!l && distanciaLugar(ev.lat, ev.lon, l) <= l.radioMetros;
        }
        return false;

      case "foto":
        {
            if (ev.tipo !== "foto") return false;
            if (m.filtro && ev.filtro !== m.filtro) return false;
            if (m.sticker && !(ev.stickers || []).includes(m.sticker)) return false;
            if (m.momento && ev.momento !== m.momento) return false;
            const l = ev.lugar ? lugarPorId(ev.lugar) : null;
            if (m.lugar && (!l || l.id !== m.lugar)) return false;
            if (m.categoria && (!l || l.categoria !== m.categoria)) return false;
            return true;
        }

      case "comer":
        return ev.tipo === "comer" && ev.item === m.item;

      case "juego":
        return ev.tipo === "juego" && (ev.puntos || 0) >= m.meta;

      case "hacer":
        return ev.tipo === "hacer" && !m.meta && m.cumple(ev.ev || {}, 0) === true;

      default:
        return false;
    }
}

export class RegistroAmigos {
    constructor() {
        this.misiones = Object.fromEntries(NPCS.map(n => [ n.id, {
            n: 0,
            estado: "ninguna"
        } ]));
        this.revelados = new Set;
        this.premios = new Set;
        this.recuerdoLinaReclamado = false;
        this.regalosPorMision = Object.create(null);
        this.ropa = {
            baozi: {},
            mantou: {}
        };
        this.looks = [ null, null, null ];
        this.tejo = {};
        this.ultimaLinea = {};
    }
    corazones(npcId, npcsReg) {
        const veces = npcsReg && npcsReg.vecesEncontrado[npcId] || 0;
        return Math.min(MAX_CORAZONES, veces + (this.misiones[npcId] ? this.misiones[npcId].n : 0));
    }
    misionActual(npcId) {
        const a = AMIGOS[npcId];
        const m = this.misiones[npcId];
        if (!a || !m) return null;
        return m.n >= a.misiones.length ? favorDe(npcId, m.n - a.misiones.length) : a.misiones[m.n];
    }
    estado(npcId) {
        return this.misiones[npcId] ? this.misiones[npcId].estado : "ninguna";
    }
    // Solo la cadena principal cuenta; los favores repetibles no son pendientes infinitos.
    misionesPrincipalesPendientes(npcId) {
        const total = AMIGOS[npcId]?.misiones.length || 0;
        return Math.max(0, total - (this.misiones[npcId]?.n || 0));
    }
    secretoNuevo(npcId, npcsReg) {
        const a = AMIGOS[npcId];
        if (!a) return null;
        const c = this.corazones(npcId, npcsReg);
        return a.secretos.find(s => c >= s.corazones && !this.revelados.has(s.lugar)) || null;
    }
    revelar(lugarId) {
        this.revelados.add(lugarId);
    }
    lugarVisible(lugarId, sellados) {
        return !LUGARES_SECRETOS.has(lugarId) || this.revelados.has(lugarId) || sellados && sellados.has(lugarId);
    }
    misionParaOfrecer(npcId, npcsReg) {
        const m = this.misionActual(npcId);
        if (!m || this.estado(npcId) !== "ninguna") return null;
        if (this.corazones(npcId, npcsReg) < Math.min(MAX_CORAZONES, this.misiones[npcId].n + 1)) return null;
        const secreto = m.lugar && LUGARES_SECRETOS.has(m.lugar) && !this.revelados.has(m.lugar);
        return secreto ? null : m;
    }
    aceptar(npcId) {
        if (this.misionActual(npcId) && this.estado(npcId) === "ninguna") this.misiones[npcId] = {
            n: this.misiones[npcId].n,
            estado: "activa",
            p: 0
        };
    }
    evento(ev) {
        const listos = [];
        for (const npcId of Object.keys(this.misiones)) {
            if (this.estado(npcId) !== "activa") continue;
            const m = this.misionActual(npcId);
            if (m && m.tipo === "hacer" && m.meta && ev.tipo === "hacer") {
                const r = m.cumple(ev.ev || {}, this.misiones[npcId].p || 0);
                if (typeof r === "number") this.misiones[npcId].p = Math.min(m.meta, r);
                if (r === true || typeof r === "number" && r >= m.meta) {
                    this.misiones[npcId].estado = "lista";
                    listos.push(npcId);
                }
                continue;
            }
            if (m && misionCumplida(m, ev)) {
                this.misiones[npcId].estado = "lista";
                listos.push(npcId);
            }
        }
        return listos;
    }
    puedeReponerRecuerdo(npcId) {
        // Legacy saves did not distinguish a bonsai from the coins given for a
        // duplicate, so grant this thank-you once to anyone who claimed it.
        return npcId === "coleccionista" && !this.recuerdoLinaReclamado &&
            this.misiones.coleccionista.n >= 2 && this.premios.has("tienda:bonsai");
    }
    premioPendiente(npcId) {
        return this.estado(npcId) === "lista" || this.puedeReponerRecuerdo(npcId);
    }
    regaloPendiente() {
        return Object.keys(this.misiones).find(id => this.estado(id) === "lista") ||
            (this.puedeReponerRecuerdo("coleccionista") ? "coleccionista" : null);
    }
    claveRegalo(mision, tienda, ahora) {
        if (!tienda) return mision.regalo;
        if (Object.hasOwn(LOTES_HEFANG, mision.id)) return "lote:" + mision.id;
        const opciones = REGALOS_HEFANG[mision.id];
        if (opciones) {
            const disponibles = new Map(tienda.disponibles(ahora).map(c => [c.id, c]));
            const id = opciones.find(id => {
                const c = disponibles.get(id) || CATALOGO.find(c => c.id === id && c.exclusivoNPC);
                return c && tienda.llegada(c, ahora) <= ahora &&
                    !tienda.tiene(id) && !this.premios.has("tienda:" + id);
            });
            return id ? "tienda:" + id : PREMIO_COMPLETO;
        }
        if (mision.regalo.startsWith("tienda:") && tienda.tiene(REGALOS[mision.regalo]?.id)) return "monedas:150";
        return mision.regalo;
    }
    entregar(npcId, tienda, ahora = Date.now()) {
        const completa = this.estado(npcId) === "lista";
        const reposicion = !completa && !!tienda && this.puedeReponerRecuerdo(npcId);
        if (!completa && !reposicion) return null;
        const mision = reposicion ? {id: RECUERDO_LINA, regalo: PREMIO_COMPLETO} : this.misionActual(npcId);
        const clave = this.claveRegalo(mision, tienda, ahora);
        const regalo = REGALOS[clave];
        if (reposicion) this.recuerdoLinaReclamado = true;
        else {
            this.misiones[npcId] = { n: this.misiones[npcId].n + 1, estado: "ninguna" };
            if (!mision.favor) this.regalosPorMision[mision.id] = clave;
        }
        this.premios.add(clave);
        const gracias = reposicion
            ? "I kept our photo in my album. I brought you another little thank-you."
            : REGALOS_HEFANG[mision.id]
            ? (regalo.tipo === "monedas" ? "You already have my favorite finds. Here is something for your next treasure." : GRACIAS_HEFANG[npcId])
            : regalo.tipo === "lote" ? "I brought you a little bundle to enjoy."
            : clave !== mision.regalo ? "You already have that gift! Here are some coins instead." : mision.gracias;
        return { mision, regalo, clave, gracias, reposicion };
    }
    delTipo(tipo) {
        return [ ...this.premios ].map(k => REGALOS[k]).filter(r => r && r.tipo === tipo);
    }
    accesorios() {
        return this.delTipo("accesorio").map(r => r.id);
    }
    decoraciones() {
        return this.delTipo("decoracion").map(r => r.id);
    }
    stickers() {
        return this.delTipo("sticker").map(r => r.npc);
    }
    tieneRopa(id) {
        return this.accesorios().includes(id) || accesoriosExtra().includes(id);
    }
    lleva(id, quien) {
        return this.ropa[quien][zonaDe(id)] === id;
    }
    puestos(quien) {
        return ZONAS.map(([z]) => this.ropa[quien][z]).filter(Boolean);
    }
    poner(id, quien) {
        if (!this.ropa[quien] || !this.tieneRopa(id)) return false;
        this.ropa[quien][zonaDe(id)] = id;
        return true;
    }
    quitar(id, quien) {
        if (this.lleva(id, quien)) delete this.ropa[quien][zonaDe(id)];
    }
    desvestir(quien) {
        this.ropa[quien] = {};
    }
    guardarLook(i, quien) {
        this.looks[i] = {
            ...this.ropa[quien]
        };
    }
    usarLook(i, quien) {
        const l = this.looks[i];
        if (!l) return false;
        this.ropa[quien] = this.limpiar(l);
        return true;
    }
    limpiar(r) {
        const o = {};
        for (const [z] of ZONAS) if (r && typeof r[z] === "string" && zonaDe(r[z]) === z && this.tieneRopa(r[z])) o[z] = r[z];
        return o;
    }
    anotarTejo(npcId, gano) {
        const t = this.tejo[npcId] || (this.tejo[npcId] = [ 0, 0 ]);
        t[gano ? 0 : 1] += 1;
    }
    rivalDeTejo(conocidos = []) {
        const espera = Object.keys(this.misiones).find(id => this.estado(id) === "activa" && (this.misionActual(id) || {}).id === `${id}_tejo`);
        if (espera) return espera;
        return conocidos.length ? conocidos[Math.floor(Math.random() * conocidos.length)] : null;
    }
    sinRepetir(npcId, opciones) {
        const ok = opciones.filter(Boolean);
        const libres = ok.filter(x => x !== this.ultimaLinea[npcId]);
        const elegida = (libres.length ? libres : ok)[Math.floor(Math.random() * (libres.length || ok.length))] || "";
        this.ultimaLinea[npcId] = elegida;
        return elegida;
    }
    lineaPara(npcId, npcsReg, progreso = "") {
        const a = AMIGOS[npcId];
        if (!a) return "";
        if (this.estado(npcId) === "activa") {
            const m = this.misionActual(npcId);
            const plantilla = this.sinRepetir(npcId, a.recuerda || [ "Remember? {m}. I believe in you!" ]);
            const i = plantilla.indexOf("{m}");
            const inicio = i <= 0 || /[.!?]\s*$/.test(plantilla.slice(0, i));
            const texto = inicio ? m.resumen : m.resumen.charAt(0).toLowerCase() + m.resumen.slice(1);
            return plantilla.replace("{m}", texto) + (progreso ? ` (${progreso})` : "");
        }
        const veces = npcsReg && npcsReg.vecesEncontrado[npcId] || 0;
        const especial = veces >= MAX_CORAZONES ? npcsReg && npcsReg.amor && npcsReg.amor !== npcId ? a.lineaMejorAmigo : a.lineaEnamorado : veces >= 2 ? a.lineaReencuentro : a.linea;
        if (veces < 2 || !a.charla) return especial;
        return this.sinRepetir(npcId, [ especial, ...a.charla ]);
    }
    progresoTexto(npcId, ctx = {}) {
        const m = this.misionActual(npcId);
        return progresoDe(m, {
            ...ctx,
            p: this.misiones[npcId] ? this.misiones[npcId].p || 0 : 0
        });
    }
    aObjeto() {
        return {
            misiones: this.misiones,
            revelados: [ ...this.revelados ],
            premios: [ ...this.premios ],
            [REPOSICION_LINA]: this.recuerdoLinaReclamado,
            regalosPorMision: { ...this.regalosPorMision },
            puesto: this.puestos("baozi")[0] || null,
            ropa: {
                baozi: {
                    ...this.ropa.baozi
                },
                mantou: {
                    ...this.ropa.mantou
                }
            },
            tejo: JSON.parse(JSON.stringify(this.tejo)),
            looks: this.looks.map(l => l ? {
                ...l
            } : null)
        };
    }
    static desdeObjeto(datos) {
        const r = new RegistroAmigos;
        if (!datos || typeof datos !== "object") return r;
        for (const id of Object.keys(r.misiones)) {
            const m = datos.misiones && datos.misiones[id];
            if (m && Number.isInteger(m.n) && [ "ninguna", "activa", "lista" ].includes(m.estado)) r.misiones[id] = {
                n: Math.max(0, Math.min(9999, m.n)),
                estado: m.estado,
                ...Number.isFinite(m.p) && m.p > 0 ? {
                    p: m.p
                } : {}
            };
        }
        r.revelados = new Set((datos.revelados || []).filter(id => LUGARES_SECRETOS.has(id)));
        r.premios = new Set((datos.premios || []).filter(k => REGALOS[k]));
        r.recuerdoLinaReclamado = datos[REPOSICION_LINA] === true;
        for (const [id, clave] of Object.entries(datos.regalosPorMision || {})) {
            if (misionesConRegistro.has(id) && typeof clave === "string" && Object.hasOwn(REGALOS, clave)) r.regalosPorMision[id] = clave;
        }
        if (datos.ropa && typeof datos.ropa === "object") for (const q of IDS) r.ropa[q] = r.limpiar(datos.ropa[q]); else if (typeof datos.puesto === "string" && r.tieneRopa(datos.puesto)) for (const q of IDS) r.poner(datos.puesto, q);
        for (const [q, t] of Object.entries(datos.tejo || {})) if (AMIGOS[q] && Array.isArray(t)) r.tejo[q] = [ Math.max(0, Number(t[0]) || 0), Math.max(0, Number(t[1]) || 0) ];
        if (Array.isArray(datos.looks)) r.looks = [ 0, 1, 2 ].map(i => datos.looks[i] ? r.limpiar(datos.looks[i]) : null);
        return r;
    }
}

export function progresoDe(m, ctx) {
    if (!m) return "";
    if (m.tipo === "pasos") return `${Math.min(m.meta, ctx.pasosHoy || 0).toLocaleString("en-US")} / ${m.meta.toLocaleString("en-US")} steps today`;
    if (m.tipo === "coleccion") {
        const n = [ ...ctx.sellados || [] ].filter(id => (lugarPorId(id) || {}).categoria === m.categoria).length;
        return `${Math.min(n, m.meta)} / ${m.meta}`;
    }
    if (m.tipo === "diario") return `${Math.min(ctx.racha || 0, m.meta)} / ${m.meta} days`;
    if (m.tipo === "juego") return `best ${ctx.record || 0}`;
    if (m.tipo === "hacer" && m.meta) return `${Math.min(m.meta, ctx.p || 0)} / ${m.meta}`;
    return "";
}