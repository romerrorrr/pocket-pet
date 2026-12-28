import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import * as P from "../js/personaje.js";
import { Tienda, CATALOGO } from "../js/tienda.js";

const ids=["chaleco_bruma","marinero_canela","pasador_trama"];
const prices=[140,150,80];
const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
const seen=new Set();
for(const [i,id] of ids.entries()){
    assert.equal(CATALOGO.filter(c=>c.id===id).length,1);
    const c=CATALOGO.find(c=>c.id===id);
    assert.equal(c.tipo,"accesorio");
    assert.equal(c.precio,prices[i]);
    const zone=P.zonaDe(id);
    assert.equal(zone,id==="pasador_trama"?"cabeza":"cuerpo");
    P.vestir({baozi:{[zone]:id},mantou:{[zone]:id}});
    for(const who of P.IDS) for(const pose of ["parado","sentado","dormido"]){
        const layers=P.capas("ojo_base_energia_alta.png","boca_base_feliz.png",pose,who);
        const items=layers.filter(l=>l.tipo==="accesorio");
        assert.equal(items.length,1);
        const suf=(who==="mantou"?"_mantou":"")+(zone==="cuerpo"&&pose!=="parado"?"_sentado":"");
        assert.equal(items[0].src,"tienda/acc_"+id+suf+".png");
        const file=readFileSync(new URL("../assets/"+items[0].src,import.meta.url));
        assert.equal(file.readUInt32BE(16),96);
        assert.equal(file.readUInt32BE(20),96);
        const hash=createHash("sha256").update(file).digest("hex").slice(0,12);
        assert.ok(sw.includes('"./assets/'+items[0].src+'": "'+hash+'"'));
        seen.add(items[0].src);
    }
}
assert.equal(seen.size,10);
P.vestir({baozi:{cuerpo:ids[0],cabeza:ids[2]},mantou:{cuerpo:ids[1],cabeza:ids[2]}});
for(const who of P.IDS) for(const pose of ["parado","sentado","dormido"]){
    assert.equal(P.capas("ojo_base_energia_alta.png","boca_base_feliz.png",pose,who).filter(l=>l.tipo==="accesorio").length,2);
}
const t=Tienda.desdeObjeto({monedas:1000,compradas:[]});
t.todoDesbloqueado=true;
for(const id of ids) assert.ok(t.disponibles(new Date(2027,0,1).getTime()).some(c=>c.id===id));
console.log("PASS: 10 assets, 18 pose variants, layer combinations, catalog and cache hashes");
