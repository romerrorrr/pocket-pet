import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash, webcrypto} from "node:crypto";
import vm from "node:vm";

const scope = "https://example.test/pocket-pet/";
const handlers = {}, storage = new Map(), fetched = [], borrados = [];
let ahora = new Date("2026-12-28T00:00:00").getTime();
let fallo = null, incorrecto = null, offline = false;
const fecha = f => new Date(f + "T00:00:00").getTime();
class Reloj extends Date { constructor(...args) { super(...(args.length ? args : [ahora])); } static now() { return ahora; } }
const canon = pedido => new URL(typeof pedido === "string" ? pedido : pedido.url, scope).href;
const caches = {
    keys: async () => [...storage.keys()],
    delete: async n => {borrados.push(n); return storage.delete(n);},
    open: async n => {
        if (!storage.has(n)) storage.set(n, new Map());
        const m = storage.get(n);
        return {
            match: async p => m.get(canon(p))?.clone(),
            put: async (p, r) => {m.set(canon(p), r.clone());},
            keys: async () => [...m.keys()].map(url => ({url}))
        };
    }
};
const ctx = {
    self:{location:{origin:"https://example.test"},registration:{scope},clients:{matchAll:async()=>[]},skipWaiting:async()=>{},addEventListener:(n,h)=>handlers[n]=h},
    caches, Date:Reloj, URL, Map, Set, Promise, Response, crypto:webcrypto, Uint8Array,
    setTimeout: f => f(),
    Request: class { constructor(u) {this.url = canon(u);} },
    fetch: async p => {
        const url = new URL(p.url), ruta = "./" + url.pathname.slice(new URL(scope).pathname.length);
        fetched.push(ruta);
        if (offline) throw new Error("offline");
        if (ruta === fallo) return new Response("unavailable", {status:503});
        const cuerpo = ruta === incorrecto ? "other version" : ruta;
        return new Response(cuerpo, {headers:{"Content-Type":"image/png"}});
    }
};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../sw.js", import.meta.url),"utf8")+"\nthis.prueba={HASHES,ARTE,SHELL,ARTE_POR_FECHA,ARTE_FECHADO,MUSICA_OPCIONAL,VERSION,fechasDeArte};",ctx);
const {HASHES,ARTE,SHELL,ARTE_POR_FECHA,ARTE_FECHADO,MUSICA_OPCIONAL,VERSION,fechasDeArte}=ctx.prueba;

// The production manifest must not classify permanent items as future content.
assert.ok(!ARTE.some(p=>ARTE_FECHADO.has(p)));
const todos = Object.values(ARTE_POR_FECHA).flat();
assert.equal(new Set(todos).size,todos.length);
for (const u of todos) assert.match(HASHES[u],/^[a-f0-9]{12}$/);
assert.deepEqual(Array.from(fechasDeArte(ahora,0)),["2026-12-28"]);
assert.deepEqual(Array.from(fechasDeArte(ahora,7)),["2026-12-28","2027-01-04"]);

// Small synthetic manifest; exercise the real install/message/fetch handlers.
for (const k of Object.keys(HASHES)) delete HASHES[k];
for (const k of Object.keys(ARTE_POR_FECHA)) delete ARTE_POR_FECHA[k];
SHELL.splice(0); ARTE.splice(0); MUSICA_OPCIONAL.splice(0); ARTE_FECHADO.clear();
const shell="./index.html", fijo="./assets/old.png", hoy="./assets/today.png",
    proximo="./assets/next.png", despues="./assets/later.png", lejos="./assets/far.png", corrupto="./assets/corrupt.png", previo="./assets/previously-downloaded.png";
SHELL.push(shell); ARTE.push(fijo);
Object.assign(ARTE_POR_FECHA, {"2026-12-28":[hoy], "2027-01-04":[proximo], "2027-01-18":[despues], "2027-04-12":[lejos,corrupto,previo]});
for (const u of Object.values(ARTE_POR_FECHA).flat()) ARTE_FECHADO.add(u);
for (const u of [shell,fijo,hoy,proximo,despues,lejos,corrupto,previo]) HASHES[u]=createHash("sha256").update(u).digest("hex").slice(0,12);
const anterior = await caches.open("baozi-previous");
await anterior.put("./__hashes__.json",new Response(JSON.stringify(HASHES)));
await anterior.put(fijo,new Response(fijo));
await anterior.put(previo,new Response(previo));

const evento = name => {
    let promesa; handlers[name]({data:{tipo:"precargar_fechas"},waitUntil:p=>{promesa=p;}});
    assert.ok(promesa); return promesa;
};
await evento("install");
const cache = await caches.open(VERSION);
assert.ok(await cache.match(shell) && await cache.match(hoy) && await cache.match(fijo));
assert.ok(await cache.match(previo), "already downloaded future art survives update without network");
assert.ok(!await cache.match(proximo) && !await cache.match(lejos));
assert.ok(!fetched.includes(fijo) && !fetched.includes(previo));
assert.equal(borrados.length,0);

await Promise.all([evento("message"),evento("message")]);
assert.ok(await cache.match(proximo));
assert.equal(fetched.filter(x=>x===proximo).length,1);
const n = fetched.length;
await evento("message");
assert.equal(fetched.length,n);
ahora = fecha("2027-01-11");
fallo = despues;
await evento("message");
assert.ok(!await cache.match(despues));
assert.ok(await cache.match(shell) && await cache.match(proximo));
assert.equal(borrados.length,0);
fallo = null;
await evento("message");
assert.ok(await cache.match(despues));
assert.ok(!await cache.match(lejos));
const pedir = async u => {
    let promesa;
    handlers.fetch({request:{method:"GET",url:canon(u),destination:"image"},respondWith:p=>{promesa=p;}});
    assert.ok(promesa); return promesa;
};
incorrecto = corrupto;
assert.equal((await pedir(corrupto)).type,"error");
assert.ok(!await cache.match(corrupto));
incorrecto = null;
assert.equal(await (await pedir(lejos)).text(),lejos);
offline = true;
assert.equal(await (await pedir(despues)).text(),despues);
assert.equal(await (await pedir(lejos)).text(),lejos);
assert.equal((await pedir(corrupto)).type,"error");
assert.ok(!await cache.match(corrupto));
console.log("PASS: seven-day prefetch, no future network during install, cached old assets, concurrent calls, no redownload, failure/retry, integrity, offline");
