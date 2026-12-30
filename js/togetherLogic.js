// Everything the Together pages work out from the shared mail. No DOM here, so the tests can run it.

// The same stride as in Our months.
const kmDePasos = pasos => Math.max(0, pasos) * .72 / 1e3;
export const WEEK = 7 * 864e5;
const isDay = d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
const text = (t, n) => typeof t === "string" ? t.slice(0, n) : "";
export const whole = (v, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= 0 ? Math.min(v, max) : 0;

// ---------------------------------------------------------------- red envelopes and presents
export const DESIGNS = [["fu", "Good fortune"], ["koi", "Two koi"], ["peony", "Peonies"], ["cafe", "Coffee hills"]];
export const LUCKY = [[52, "I love you"], [88, "Good luck"], [99, "Forever"], [188, "Lucky road"], [520, "I love you, louder"]];
export const MAX_COINS = 5200;
export const WRAPS = [["rose", "Rose & gold"], ["sky", "Clouds"], ["leaf", "Coffee leaves"], ["night", "Starry night"]];
export const pick = (list, id) => list.some(x => x[0] === id) ? id : list[0][0];
// What the page needs to know about a post that is worth coins.
export function worth(x, link, now = Date.now()) {
    const { data: d, id, mine } = x, back = link.book["b" + id], got = link.book["r" + id];
    const from = Math.max(whole(d.at), whole(x.opens));
    const opened = mine ? link.opened(id) || back?.coins === 0 : !!got;
    const returned = mine ? !opened && !!back : !got && now >= from + WEEK;
    return { opened, returned, days: Math.max(0, Math.ceil((from + WEEK - now) / 864e5)) };
}

// ---------------------------------------------------------------- wishlist and jar
export function wants(rows, mine) {
    const last = new Map();
    for (const x of rows) if (x.data.type === "want" && x.mine === mine && typeof x.data.id === "string") last.set(x.data.id, x.data.on === true);
    return [...last].filter(x => x[1]).map(x => x[0]).reverse();
}
export function wishes(rows) {
    const done = new Map();
    for (const x of rows) if (x.data.type === "wishdone" && !done.has(x.data.ref)) done.set(x.data.ref, x.data.day);
    return rows.filter(x => x.data.type === "wish" && text(x.data.text, 200))
        .map(x => ({ id: x.id, mine: x.mine, text: text(x.data.text, 200), day: x.data.day, done: done.get(x.id) || null }));
}

// ---------------------------------------------------------------- little drawings
export const DW = 32, DH = 24;
const T = [..."0123456789abcdefghijklmnopqrstuv"];
export const PAPER = "fff6e2";
export const PALETTES = [
    ["Baozi", ["1c1824", "3f4fa8", "7f9be8", "c6d8f8", "fff6e2", "f8b8c0", "e0445a", "8c2440", "f4c85c", "e88840", "6ea86c", "2f6a58"]],
    ["West Lake", ["23364a", "2f6f8c", "68b0c8", "c4e4e4", "fff6e2", "f4c8d8", "e07ca0", "9c3f68", "9ccc84", "548c58", "c89c64", "6c4a38"]],
    ["Cartagena", ["33223a", "1f6fb0", "48b8c0", "fff6e2", "ffd45c", "f49a3c", "e8604c", "b83058", "f49cac", "8cc068", "3a8060", "8c5a3c"]],
    ["Night walk", ["100e24", "2a2858", "54509c", "9080cc", "d8c4f0", "fff6e2", "ffe08c", "f8a85c", "e85c68", "a83068", "3c8890", "78c8b0"]],
    ["Coffee", ["2c1a18", "5c3428", "8c5638", "c08c58", "e4c090", "fff6e2", "f0d8c8", "e09c8c", "b85048", "7c8c50", "b4bc74", "4c5c40"]]
];
export const blank = () => ({ c: [PAPER], p: "0".repeat(DW * DH) });
// A drawing is only colours and one letter per pixel: nothing else can come out of it.
export function drawing(d) {
    if (!d || !Array.isArray(d.c) || !d.c.length || d.c.length > 32 || typeof d.p !== "string" || d.p.length !== DW * DH) return null;
    if (!d.c.every(c => typeof c === "string" && /^[0-9a-f]{6}$/.test(c))) return null;
    if (![...d.p].every(k => T.indexOf(k) >= 0 && T.indexOf(k) < d.c.length)) return null;
    return { c: d.c.slice(), p: d.p };
}
export function pack(pixels) {
    const c = [...new Set(pixels)];
    return { c, p: pixels.map(k => T[c.indexOf(k)]).join("") };
}
export const unpack = d => [...d.p].map(k => d.c[T.indexOf(k)]);
export function paint(ctx, d, x = 0, y = 0, k = 1) {
    [...d.p].forEach((q, i) => {
        ctx.fillStyle = "#" + d.c[T.indexOf(q)];
        ctx.fillRect(x + i % DW * k, y + Math.floor(i / DW) * k, k, k);
    });
}
export function fill(pixels, i, color) {
    const old = pixels[i], out = pixels.slice(), todo = [i];
    if (old === color) return out;
    while (todo.length) {
        const j = todo.pop();
        if (out[j] !== old) continue;
        out[j] = color;
        const x = j % DW;
        if (x) todo.push(j - 1);
        if (x < DW - 1) todo.push(j + 1);
        if (j >= DW) todo.push(j - DW);
        if (j < DW * (DH - 1)) todo.push(j + DW);
    }
    return out;
}

// ---------------------------------------------------------------- open when…
export const WHEN = [
    ["miss", "you miss me", "Open it any time you need to."],
    ["hard", "you had a hard day", "For the end of a day like that."],
    ["sleep", "you can’t sleep", "It opens from 10 pm to 5 am."],
    ["rain", "it’s raining", "It opens when it rains where you are."],
    ["smile", "you need to smile", "Open it any time you need to."],
    ["proud", "you did something great", "Celebrate first. Then open it."],
    ["date", "it’s a special day", "It stays locked until that date."]
];
export const canOpen = (when, { hour, rain }) => when === "sleep" ? hour >= 22 || hour < 5 : when === "rain" ? !!rain : true;

// ---------------------------------------------------------------- our tree
export const TREE = [0, 1, 3, 7, 14, 30, 60];
export function tree(rows, day) {
    const days = new Map();
    for (const { mine, data: d } of rows) if (d.type === "water") days.set(d.day, (days.get(d.day) || 0) | (mine ? 1 : 2));
    const both = [...days.values()].filter(v => v === 3).length, today = days.get(day) || 0;
    let stage = 0;
    while (stage < TREE.length - 1 && both >= TREE[stage + 1]) stage++;
    return { both, stage, next: TREE[stage + 1] ?? null, me: !!(today & 1), you: !!(today & 2) };
}

// ---------------------------------------------------------------- our trip
// Real coordinates. The kilometres are straight lines between cities; planes are free.
export const TRIP = [
    ["hangzhou", "Hangzhou", 30.25, 120.16, "cn"], ["wuzhen", "Wuzhen", 30.75, 120.49, "cn"], ["suzhou", "Suzhou", 31.30, 120.62, "cn"],
    ["shanghai", "Shanghai", 31.23, 121.47, "cn"], ["cartagena", "Cartagena", 10.42, -75.55, "co"], ["santamarta", "Santa Marta", 11.24, -74.20, "co"],
    ["medellin", "Medellín", 6.25, -75.57, "co"], ["guatape", "Guatapé", 6.23, -75.16, "co"], ["salento", "Salento", 4.64, -75.57, "co"],
    ["bogota", "Bogotá", 4.71, -74.07, "co"], ["villadeleyva", "Villa de Leyva", 5.63, -73.52, "co"], ["guangzhou", "Guangzhou", 23.13, 113.26, "cn"],
    ["guilin", "Guilin", 25.27, 110.29, "cn"], ["chengdu", "Chengdu", 30.57, 104.07, "cn"], ["xian", "Xi’an", 34.34, 108.94, "cn"], ["beijing", "Beijing", 39.90, 116.41, "cn"]
].map(([id, name, lat, lon, land]) => ({ id, name, lat, lon, land }));
export function kmBetween(a, b) {
    const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
}
export const LEGS = TRIP.map((to, i) => !i ? 0 : TRIP[i - 1].land !== to.land ? 0 : Math.round(kmBetween(TRIP[i - 1], to)));
export function trip(steps) {
    const total = kmDePasos(steps);
    let left = total, at = 0;
    while (at < TRIP.length - 1 && left >= LEGS[at + 1]) left -= LEGS[++at];
    const next = TRIP[at + 1] || null;
    return { km: total, at, next, leg: next ? LEGS[at + 1] : 0, done: next ? left : 0, left: next ? Math.max(0, LEGS[at + 1] - left) : 0 };
}

// ---------------------------------------------------------------- two skies
export function clock(d, now = new Date()) {
    if (!d?.tz || typeof d.tz !== "string") return null;
    try {
        const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: d.tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short", day: "numeric", month: "short" })
            .formatToParts(now).map(p => [p.type, p.value]));
        const hour = Number(parts.hour);
        return { hour, time: parts.hour + ":" + parts.minute, date: `${parts.weekday} ${parts.day} ${parts.month}`, asleep: hour >= 23 || hour < 7,
            sky: hour >= 5 && hour < 8 ? "amanecer" : hour >= 8 && hour < 17 ? "dia" : hour >= 17 && hour < 19 ? "atardecer" : "noche" };
    } catch { return null }
}

// ---------------------------------------------------------------- our month
export function monthTogether(rows, month) {
    const mine = rows.filter(x => isDay(x.data.day) && x.data.day.startsWith(month)), of = t => mine.filter(x => x.data.type === t);
    if (!mine.some(x => !["steps", "look", "records", "round", "clock", "opened"].includes(x.data.type))) return null;
    const notes = mine.filter(x => ["letter", "message", "capsule"].includes(x.data.type) && !x.mine && text(x.data.text, 160).trim());
    const days = new Map();
    for (const x of of("water")) days.set(x.data.day, (days.get(x.data.day) || 0) | (x.mine ? 1 : 2));
    const last = [...of("drawing")].reverse().map(x => ({ mine: x.mine, d: drawing(x.data) })).filter(x => x.d);
    const letters = mine.filter(x => ["letter", "message", "capsule", "openwhen"].includes(x.data.type));
    return {
        hearts: [true, false].map(m => of("heart").filter(x => x.mine === m).length),
        letters: letters.length, envelopes: of("envelope").length, presents: of("present").length + of("gift").length,
        visits: of("visit").length, answers: of("answer").length, photos: of("photo").length,
        watered: [...days.values()].filter(v => v === 3).length,
        wishes: of("wishdone").length, drawings: last.slice(0, 2), drawn: last.length,
        note: notes.length ? text([...notes].sort((a, b) => b.data.text.length - a.data.text.length)[0].data.text.trim(), 160) : ""
    };
}
