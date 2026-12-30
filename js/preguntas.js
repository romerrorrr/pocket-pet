import { QUIEN_EXTRA, ABIERTAS_EXTRA } from "./preguntasExtra.js";

export const HORA_PREGUNTA = 22;

export const MAX_NOTA = 280;

export const RESPUESTAS_QUIEN = [ {
    id: "yo",
    nombre: "Me"
}, {
    id: "vos",
    nombre: "You"
}, {
    id: "ambos",
    nombre: "Both ♥"
} ];

const QUIEN = [ "Who's more likely to spend 20 minutes choosing what to eat?", "Who's more likely to fall asleep during a movie?", "Who's more likely to cry at a commercial?", "Who's more likely to forget where they put their phone... while holding it?", "Who's more likely to start singing in public?", "Who's more likely to win in a staring contest?", "Who's more likely to eat the last dumpling without asking?", "Who's more likely to get lost even with GPS on?", "Who's more likely to take 100 photos of the same sunset?", "Who's more likely to talk to animals like they understand everything?", "Who's more likely to survive a horror movie?", 'Who\'s more likely to say "five more minutes" and mean an hour?', "Who's more likely to plan a trip down to the minute?", "Who's more likely to show up 15 minutes early just in case?", "Who's more likely to order dessert first?", "Who's more likely to apologize first after an argument?", "Who's more likely to remember a random detail from years ago?", "Who's more likely to cry first at our wedding?", "Who's more likely to beat the other one at a video game?", "Who's more likely to make a playlist for every mood?", "Who's more likely to try the spiciest thing on the menu?", "Who's more likely to fall asleep on the couch and deny it?", "Who's more likely to text \"I'm almost there\" while still at home?", "Who's more likely to keep a plant alive longer?", "Who's more likely to win an argument with pure stubbornness?", "Who's more likely to plan a surprise and ruin it by being too excited?", "Who's more likely to dance in the kitchen for no reason?", "Who's more likely to finish the other one's sentence?", 'Who\'s more likely to say "just five more minutes of sleep" every morning?', "Who's more likely to rewatch the same show for the tenth time?" ];

const ABIERTAS = [ "What's a small thing I do that makes you feel loved?", 'What does "home" mean to you?', "What's a memory of us you think about often?", "What's something you've learned about love since we met?", "What's a fear you don't talk about much?", "What do you think we're really good at, as a team?", "What's something I do that you didn't expect to love?", "What's a moment you felt truly proud of me?", "What's one thing you'd like us to do more of together?", "What's a dream you haven't told me about yet?", "What does a perfect ordinary day with me look like?", "What's something about yourself you've changed since we got together?", "What's a hard moment we got through that made us stronger?", "What makes you feel most understood by me?", "What's a question you wish I'd ask you more often?", "What's something small I could do this week that would mean a lot?", "What's a value we share that matters most to you?", "If you could relive one day of us, which one would it be?", "What's something you're grateful for today, about us?", "What does trust look like to you, in us?", "What's a way I've helped you grow?", "What's something you admire in me that you rarely say out loud?", "What's a tradition (ours or from your family) you want to keep alive?", "What's one thing that's easier now than when we started?", "What's something you hope never changes between us?", "What does feeling safe with someone mean to you?", "What's a compliment you've received that you still remember?", "What's something new you'd like to learn, together or apart?", "What's a moment you felt we were truly a team?", "What's something about getting older together that excites you?", "Which place we've visited together (in the game or in real life) felt the most like us?", "What's a dish from my country you want to try (or try again)?", "What's a dish from your country you wish I understood better?", "If we designed our dream room together, what's the one thing it must have?", "What's a word in my language you secretly like the sound of?", "What's a word in your language I should learn to say properly?", "What's a smell or taste that instantly reminds you of home?", "If we could teleport for one afternoon, where would you pick?", "What's something from your culture you want our life together to keep?", "What's a place neither of us has been that you want to go with me?", "What's the best meal we've shared so far?", "What's a small ritual of ours (coffee, tea, a walk) you'd miss if we stopped?", "What's something about living far from family that's been hard, and how do I help?", "What's a song that reminds you of us?", "What's a place that, if we go back, you want it to be just the two of us?", 'What\'s something about "home" you want to build together, not just find?', "What's a holiday or celebration you want us to always do together?", "What's the most \"us\" thing we've ever done?", "What's something you want to show me from where you grew up?", "What's a future trip you think about when you're bored at work?", "What does our life look like in five years, in your head?", "What's a goal of yours I can help with this year?", "What's something you want us to get better at as a couple?", "What's a skill you want to learn together (cooking, a language, dancing)?", "What's one thing you hope we never stop doing, even when we're old?", "What's a version of \"success\" that's just about us, not work?", "What's something you want our home to feel like, wherever it is?", "What's a milestone (big or small) you're looking forward to?", "What's one thing you want our wedding day to feel like?", "What's one promise you'd want to make to me, out loud, right now?", "If we swapped lives for a day, what would you do first in mine?", "If we had to move to a random city tomorrow, how would you make it feel like home?", "If you could give past-us one piece of advice, what would it be?", "If we had a theme song as a couple, what would it be?", "If we could only eat one meal together for the rest of our lives, what would you pick?", "If we got a pet (a real one), what would it be and what would we name it?", "If you could freeze one day of ours in time, which one?", "If we wrote a book about us, what would the title be?", "If aliens asked you to describe our relationship in one sentence, what would you say?", 'If you had to pick one word for "us," what would it be?' ];

export const PREGUNTAS = [ ...QUIEN.map((texto, i) => ({
    id: `q${i + 1}`,
    tipo: "quien",
    texto: texto
})), ...ABIERTAS.map((texto, i) => ({
    id: `q${i + 31}`,
    tipo: "abierta",
    texto: texto
})), ...QUIEN_EXTRA.map((texto,i)=>({id:`q${i+101}`,tipo:"quien",texto})), ...ABIERTAS_EXTRA.map((texto,i)=>({id:`q${i+176}`,tipo:"abierta",texto})) ];

export const preguntaPorId = id => PREGUNTAS.find(q => q.id === id) || null;

const DIA = /^\d{4}-\d{2}-\d{2}$/;

function mezclar(semilla) {
    let s = semilla >>> 0 || 1;
    const azar = () => {
        s ^= s << 13;
        s >>>= 0;
        s ^= s >>> 17;
        s ^= s << 5;
        s >>>= 0;
        return s / 4294967296;
    };
    const ids = PREGUNTAS.map(q => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(azar() * (i + 1));
        [ids[i], ids[j]] = [ ids[j], ids[i] ];
    }
    if (preguntaPorId(ids[0]).tipo !== "quien") {
        const k = ids.findIndex(id => preguntaPorId(id).tipo === "quien");
        [ids[0], ids[k]] = [ ids[k], ids[0] ];
    }
    return ids;
}

export class PreguntasPareja {
    constructor(semilla = Math.floor(Math.random() * 2 ** 31)) {
        this.semilla = semilla;
        this.ronda = 0;
        this.usadas = [];
        this.porDia = {};
        this.avisada = null;
    }
    static esHora(fecha = new Date) {
        const h = fecha.getHours();
        return h >= HORA_PREGUNTA || h < 4;
    }
    deLaNoche(clave, compartida = null) {
        const ya = this.porDia[clave];
        if (ya && preguntaPorId(ya.id)) return preguntaPorId(ya.id);
        const ultima = this.usadas.at(-1);
        if (this.usadas.length >= PREGUNTAS.length) {
            this.ronda += 1;
            this.usadas = [];
        }
        const orden = mezclar(this.semilla + this.ronda * 7919);
        const id = preguntaPorId(compartida)?.id || orden.find(x => x !== ultima && !this.usadas.includes(x)) || orden.find(x => !this.usadas.includes(x));
        if (!this.usadas.includes(id)) this.usadas.push(id);
        this.porDia[clave] = {
            id: id,
            respuesta: null,
            nota: "",
            t: 0
        };
        return preguntaPorId(id);
    }
    respondida(clave) {
        const r = this.porDia[clave];
        return r && r.t ? {
            ...r,
            pregunta: preguntaPorId(r.id)
        } : null;
    }
    responder(clave, {respuesta: respuesta = null, nota: nota = ""} = {}) {
        const q = this.deLaNoche(clave);
        const r = this.porDia[clave];
        const primera = !r.t;
        r.respuesta = q.tipo === "quien" && RESPUESTAS_QUIEN.some(x => x.id === respuesta) ? respuesta : r.respuesta || null;
        r.nota = String(nota || "").trim().slice(0, MAX_NOTA);
        r.t = Date.now();
        return primera;
    }
    aObjeto() {
        return {
            semilla: this.semilla,
            ronda: this.ronda,
            usadas: [ ...this.usadas ],
            porDia: this.porDia,
            avisada: this.avisada
        };
    }
    static desdeObjeto(d) {
        const p = new PreguntasPareja;
        if (!d || typeof d !== "object") return p;
        if (Number.isInteger(d.semilla)) p.semilla = d.semilla;
        if (Number.isInteger(d.ronda) && d.ronda >= 0) p.ronda = d.ronda;
        p.usadas = [...new Set((Array.isArray(d.usadas) ? d.usadas : []).filter(id => preguntaPorId(id)))];
        for (const [k, v] of Object.entries(d.porDia || {})) {
            if (!DIA.test(k) || !v || !preguntaPorId(v.id)) continue;
            p.porDia[k] = {
                id: v.id,
                respuesta: RESPUESTAS_QUIEN.some(x => x.id === v.respuesta) ? v.respuesta : null,
                nota: typeof v.nota === "string" ? v.nota.slice(0, MAX_NOTA) : "",
                t: Number.isFinite(v.t) ? v.t : 0
            };
        }
        if (typeof d.avisada === "string" && DIA.test(d.avisada)) p.avisada = d.avisada;
        return p;
    }
}
// A shared calendar for newly assigned questions only. Keep its first 365 IDs stable.
export function preguntaCompartida(pair, day) {
    const ids = mezclar(parseInt(pair.slice(0, 7), 16)).filter(id => Number(id.slice(1)) <= 365);
    return ids[Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) % ids.length];
}
