import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,existsSync} from "node:fs";
import {dirname,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const deleted=[], handlers={};
const scope="https://example.test/pocket-pet/";
const ctx={self:{location:{origin:"https://example.test"},registration:{scope},clients:{claim:async()=>{}},addEventListener:(name,fn)=>handlers[name]=fn},caches:{keys:async()=>["unrelated","baozi-before","another-app"],delete:async k=>deleted.push(k)}, URL, Map, Promise};
vm.createContext(ctx);
vm.runInContext(readFileSync(resolve(root,"sw.js"),"utf8")+"\nthis.check = {HASHES,SHELL,VERSION};",ctx);
const {HASHES,SHELL,VERSION}=ctx.check;
assert.match(VERSION,/^baozi-[a-f0-9]{10}$/);
const normalizado=readFileSync(resolve(root,"sw.js"),"utf8").replace(/baozi-[a-f0-9]{10}/,"baozi-0000000000");
assert.equal(VERSION,"baozi-"+createHash("sha256").update(normalizado).digest("hex").slice(0,10));
for(const entry of SHELL){
    if(!/^\.\/.*\.(js|css|html|webmanifest)$/.test(entry)&&entry!=="./")continue;
    const path=resolve(root,entry===" ./".trim()?"index.html":entry);
    assert.ok(existsSync(path),entry);
    const hash=createHash("sha256").update(readFileSync(path)).digest("hex").slice(0,12);
    assert.equal(HASHES[entry],hash,entry);
}
for(const entry of ["./js/exportarFotos.js","./js/zipFotos.js"])assert.ok(SHELL.includes(entry));
let activation;
handlers.activate({waitUntil:p=>activation=p});
await activation;
// La activación no espera el borrado; el borrado llega después y respeta una versión en camino.
assert.deepEqual(deleted,[]);
const limpiar=async()=>{let t;handlers.message({data:{tipo:"limpiar_viejos"},waitUntil:p=>t=p});await t;};
for(const etapa of ["installing","waiting"]){
    ctx.self.registration[etapa]={};
    await limpiar();
    assert.deepEqual(deleted,[],etapa);
    ctx.self.registration[etapa]=null;
}
await limpiar();
assert.deepEqual(deleted,["baozi-before"]);
let responded=false;
handlers.fetch({request:{method:"GET",url:"https://example.test/unrelated/app.js",destination:"script"},respondWith:()=>{responded=true;}});
assert.equal(responded,false);
console.log("PASS: cached shell hashes, module completeness, activation isolation and same-origin scope");

// Un módulo que falte aquí deja la app sin abrir cuando no hay internet.
{
    const { readFileSync } = await import("node:fs");
    const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8"), shell = sw.slice(sw.indexOf("const SHELL"), sw.indexOf("]", sw.indexOf("const SHELL")));
    const usados = new Set([ "main.js" ]);
    for (const f of usados) for (const [ , g ] of readFileSync(new URL(`../js/${f}`, import.meta.url), "utf8").matchAll(/["']\.\/([\w]+\.js)["']/g)) usados.add(g);
    const faltan = [ ...usados ].filter(f => !(shell.includes(`"./js/${f}"`) && sw.includes(`"./js/${f}": "`)));
    if (usados.size < 50) throw new Error("No se leyeron los módulos");
    const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
    const sinPrecarga = [ ...usados ].filter(f => !html.includes(`rel="modulepreload" href="js/${f}"`));
    if (sinPrecarga.length) throw new Error(`Corre actualizar_sw.py; faltan en index.html: ${sinPrecarga.join(", ")}`);
    if (faltan.length) throw new Error(`Faltan en sw.js: ${faltan.join(", ")}`);
}
