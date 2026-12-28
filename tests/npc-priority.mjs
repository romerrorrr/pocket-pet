import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NPCS, RegistroNPCs, PROBABILIDAD_ENCUENTRO, COOLDOWN_ENCUENTRO_MINUTOS } from "../js/mundo.js";
import { AMIGOS, RegistroAmigos } from "../js/amigos.js";

const now = 1_800_000_000_000;
const day = 864e5;
const originals = NPCS.filter(n => !n.hefang);
const newer = NPCS.filter(n => n.hefang);
const legacy = {
    vecesEncontrado: { usagi: 10, mimi: 9, ruchong: 8, chagee: 7 },
    ultimoEncuentroMs: now - day,
    amor: "usagi"
};
const progress = {
    misiones: Object.fromEntries(originals.map(n => [
        n.id, { n: AMIGOS[n.id].misiones.length, estado: "ninguna" }
    ]))
};
const friends = RegistroAmigos.desdeObjeto(progress);
const npcs = RegistroNPCs.desdeObjeto(legacy);
assert.equal(npcs.amor, "usagi");
assert.deepEqual(npcs.ultimasVisitas, {});
assert.equal(npcs.inicioHistorialVisitasMs, null);
for (const n of originals) assert.equal(friends.misionesPrincipalesPendientes(n.id), 0);
for (const n of newer) {
    assert.equal(friends.misionesPrincipalesPendientes(n.id), 6);
    assert.ok(npcs.pesoVisita(n.id, friends, now) > npcs.pesoVisita("usagi", friends, now));
}
assert.equal(friends.misionesPrincipalesPendientes("unknown"), 0);

// A replayable favor never counts as a remaining main mission.
friends.misiones.usagi.n += 100;
assert.equal(friends.misionesPrincipalesPendientes("usagi"), 0);
npcs.vecesEncontrado.chef = 1;
npcs.vecesEncontrado.critico = 1;
friends.misiones.chef.n = 4;
assert.ok(npcs.pesoVisita("critico", friends, now) > npcs.pesoVisita("chef", friends, now));
friends.misiones.critico.estado = "activa";
assert.equal(npcs.pesoVisita("critico", friends, now), 1);

// Same known/mission status => same base weight regardless of group.
friends.misiones.usagi.estado = "activa";
assert.equal(npcs.pesoVisita("usagi", friends, now), npcs.pesoVisita("critico", friends, now));
npcs.registrarVisita("usagi", now - 8 * day);
npcs.registrarVisita("critico", now);
assert.ok(npcs.pesoVisita("usagi", friends, now) > npcs.pesoVisita("critico", friends, now));
assert.equal(npcs.pesoVisita("usagi", friends, now), 2.5);

// The usual chance, cooldown, and no-consecutive-repeat policy.
assert.equal(PROBABILIDAD_ENCUENTRO, .35);
assert.equal(COOLDOWN_ENCUENTRO_MINUTOS, 20);
const normal = new RegistroNPCs();
const no = normal.talVezVisitar(now, undefined, friends, () => .35);
assert.equal(no, null);
assert.equal(normal.ultimoVisitante, null);
const first = normal.talVezVisitar(now, 1, friends, () => 0);
assert.ok(first);
assert.equal(normal.ultimasVisitas[first.id], now);
assert.equal(normal.talVezVisitar(now + 19 * 6e4, 1, friends, () => 0), null);
const second = normal.talVezVisitar(now + 20 * 6e4, 1, friends, () => 0);
assert.notEqual(second.id, first.id);
const restored = RegistroNPCs.desdeObjeto(JSON.parse(JSON.stringify(normal.aObjeto())));
assert.deepEqual(restored.aObjeto(), normal.aObjeto());
assert.notEqual(restored.talVezVisitar(now + 40 * 6e4, 1, friends, () => 0).id, second.id);

// A reward also counts as a visit, but must not restart the random cooldown.
const start = normal.aObjeto().ultimoEncuentroMs;
normal.registrarVisita("chef", now + 30 * 6e4);
assert.equal(normal.aObjeto().ultimoEncuentroMs, start);
assert.equal(normal.ultimoVisitante, "chef");
assert.notEqual(normal.talVezVisitar(now + 40 * 6e4, 1, friends, () => .5).id, "chef");

// Invalid optional history does not break imported saves.
const malformed = RegistroNPCs.desdeObjeto({ ...legacy, ultimasVisitas: {
    usagi: -1, mimi: "bad", unknown: now, chef: now
}, ultimoVisitante: "unknown", inicioHistorialVisitasMs: "bad" });
assert.deepEqual(malformed.ultimasVisitas, { chef: now });
assert.equal(malformed.ultimoVisitante, null);
assert.equal(malformed.amor, "usagi");

// Monte Carlo: mature players get mostly undiscovered guests without making old NPCs impossible.
// Start from the same save each time so this measures the first roll, not a made-up gameplay log.
let seed = 1362278;
const rng = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2**32);
const counts = Object.fromEntries(NPCS.map(n => [n.id, 0]));
const mature = RegistroAmigos.desdeObjeto(progress);
for (let i = 0; i < 20000; i++) {
    const r = RegistroNPCs.desdeObjeto(legacy);
    const n = r.talVezVisitar(now, 1, mature, rng);
    counts[n.id]++;
}
const newShare = newer.reduce((s,n) => s + counts[n.id],0) / 20000;
assert.ok(newShare > .85 && newShare < .95, String(newShare));
assert.ok(Object.values(counts).every(n => n > 0));

// Integration: pending gifts remain above random checks, and the live main passes mission state.
const main = readFileSync(new URL("../js/main.js", import.meta.url), "utf8");
const visit = main.slice(main.indexOf("function talVezVisita()"), main.indexOf("let timeoutEspecial"));
assert.ok(visit.indexOf("amigos.regaloPendiente()") < visit.indexOf("npcsReg.talVezVisitar"));
assert.match(visit, /npcsReg\.talVezVisitar\(ahora, undefined, amigos\)/);
assert.match(visit, /proximaConsultaVisitaMs = ahora \+ 5 \* 6e4/);
assert.match(visit, /if \(regalo\) \{\s+npcsReg\.registrarVisita\(npc\.id\);\s+guardarTodo\(\);/);
console.log("PASS: dynamic NPC priorities, legacy migration, repeat protection, gifts, cooldown and 20,000 deterministic draws.");
console.log("Illustrative late-game save: new guests " + (newShare*100).toFixed(1) + "% of eligible random visits.", counts);
