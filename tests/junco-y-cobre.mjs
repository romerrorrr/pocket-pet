import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import * as Personaje from "../js/personaje.js";
import { anclaDeco, compartenEspacio, CUARTOS_DECO } from "../js/decoEspacios.js";
import { ANIM_SEMANALES, CATALOGO_SEMANAL, TAM_SEMANALES } from "../js/semanal.js";
import { CATALOGO, Tienda } from "../js/tienda.js";
import { disponible, PECES, PECES_HD, pezPorId } from "../js/pesca.js";
import { catalogo as catalogoNuestro } from "../js/nuestroCuarto.js";

const peces = ["pechihacha_junco", "ajedrez_estero", "banjo_cobre"];
const decos = ["botella_canoa", "cesta_juncos", "placa_martin"];
const ropa = { cabeza:"pin_martin", cuello:"binoculares_junco", cuerpo:"chaleco_junco" };
const png = ruta => readFileSync(new URL("../assets/" + ruta,import.meta.url));
const dimensiones = ruta => {
    const im = png(ruta);
    return [im.readUInt32BE(16),im.readUInt32BE(20)];
};

for (const [i,id] of peces.entries()) {
    assert.equal(PECES.filter(p => p.id === id).length,1);
    const pez = pezPorId(id);
    assert.equal(pez.puntos,[3,6,12][i]);
    assert.ok(PECES_HD.has(id));
    for (const momento of ["amanecer","dia","atardecer","noche"]) {
        assert.ok(disponible(pez,{lugar:"rio",momento}));
        assert.ok(!disponible(pez,{lugar:"lago",momento}));
    }
    assert.ok(png("pesca/pez_"+id+".png").length > 50);
}
const ids = [...decos,...Object.values(ropa)];
for (const id of ids) assert.equal(CATALOGO.filter(c => c.id === id).length,1);
const items = ids.map(id => CATALOGO_SEMANAL.find(c => c.id === id));
const total = items.reduce((p,c)=>p+c.precio,0);
assert.equal(total,730);
const tienda = new Tienda();
tienda.monedas = total;
const fecha = new Date(2026,11,28,12).getTime();
for (const c of items) assert.equal(tienda.comprar(c.id,fecha),"ok");
assert.equal(tienda.monedas,0);
assert.equal(tienda.comprar(ids[0],fecha),"ya-lo-tiene");

for (const room of CUARTOS_DECO) for (const id of decos) {
    const original=anclaDeco(id);
    const save=Tienda.desdeObjeto({compradas:[id,original],guardadas:[id],monedas:100});
    save.cuarto = room;
    assert.ok(compartenEspacio(room,id,original));
    assert.deepEqual(save.reemplazaDeco(id,[original,id]),[original]);
    assert.ok(save.alternarDeco(id,[original,id]));
    const restored=Tienda.desdeObjeto(JSON.parse(JSON.stringify(save.aObjeto())));
    assert.ok(restored.estaPuesta(id,room) && !restored.estaPuesta(original,room));
    assert.ok(restored.tiene(id) && restored.tiene(original));
    assert.equal(restored.monedas,100);
}
Personaje.vestir({baozi:ropa,mantou:ropa});
for (const id of Object.values(ropa)) assert.equal(Personaje.zonaDe(id),Object.keys(ropa).find(k=>ropa[k]===id));
for (const quien of ["baozi","mantou"]) for (const pose of ["parado","sentado","dormido"]) {
    const capas = Personaje.capas("ojo_base_energia_alta.png","boca_base_feliz.png",pose,quien);
    const sprites = capas.filter(c=>c.tipo==="accesorio");
    assert.equal(sprites.length,3);
    for (const {src} of sprites) assert.deepEqual(dimensiones(src),[96,96]);
    assert.ok(sprites[0].src.includes(pose === "parado" ? "chaleco_junco" : "_sentado"));
}
const nuestro = catalogoNuestro({decos:items.filter(c=>c.tipo==="decoracion"),peces:peces.map(pezPorId)});
for (const id of [...decos,...peces]) assert.ok(nuestro.some(c=>c.id.endsWith(":"+id)));
assert.equal(nuestro.find(c=>c.id==="d:placa_martin").donde,"pared");
const [w,h] = TAM_SEMANALES.placa_martin;
const anim = ANIM_SEMANALES.placa_martin;
assert.deepEqual(dimensiones("tienda/anim_placa_martin.png"),[(w+2)*anim.n,h+2]);
assert.equal(new Set([0,660,1320,1980].map(anim.cuadro)).size,3);

const sw = readFileSync(new URL("../sw.js",import.meta.url),"utf8");
for (const ruta of [
    ...peces.map(id=>"pesca/pez_"+id+".png"),
    ...items.map(c=>c.arte),
    "tienda/anim_placa_martin.png",
    ...["baozi","mantou"].flatMap(quien=>["parado","sentado"].flatMap(pose =>
        Personaje.capas("ojo_base_energia_alta.png","boca_base_feliz.png",pose,quien)
            .filter(c=>c.tipo==="accesorio").map(c=>c.src)))
]) {
    const hash=createHash("sha256").update(png(ruta)).digest("hex").slice(0,12);
    assert.ok(sw.includes('"./assets/'+ruta+'": "'+hash+'"'),ruta);
    assert.ok(sw.slice(sw.indexOf("const ARTE")).includes('"./assets/'+ruta+'"'),ruta);
}
console.log("PASS · 3 river fish, 6 purchases, 36 room substitutions, 6 character poses, Our Room, animation and offline cache");
