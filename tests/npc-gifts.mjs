import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";
import {AMIGOS, REGALOS, RegistroAmigos, esRegaloTematico} from "../js/amigos.js";
import {Tienda, CATALOGO, porId} from "../js/tienda.js";

const now = new Date(2026,11,29,12).getTime();
const shop = () => new Tienda(now - 40 * 864e5);
const ready = (id,n) => RegistroAmigos.desdeObjeto({misiones:{[id]:{n,estado:"lista"}}});
const old = {misiones:{coleccionista:{n:2,estado:"activa",p:2}},premios:["tienda:bonsai"]};

const store = shop();
store.compradas.add("bonsai");
const first = ready("coleccionista",1);
const ceramic = first.entregar("coleccionista",store,now);
assert.equal(ceramic.clave,"tienda:recuerdo_lina");
assert.equal(ceramic.regalo.nombre,"Lina's porcelain swallows");
assert.ok(!store.disponibles(now).some(x=>x.id===ceramic.regalo.id),"cannot buy an exclusive");
assert.equal(first.regalosPorMision.coleccionista_retrato,ceramic.clave);
assert.equal(first.entregar("coleccionista",store,now),null);
assert.equal(first.regaloPendiente(),null,"new saves do not get the legacy thank-you");
const reconstructed=RegistroAmigos.desdeObjeto(first.aObjeto());
assert.equal(reconstructed.regalosPorMision.coleccionista_retrato,ceramic.clave);

store.compradas.add("kintsugi");
const returning=RegistroAmigos.desdeObjeto(old);
assert.equal(returning.regaloPendiente(),"coleccionista");
assert.equal(returning.premioPendiente("coleccionista"),true);
const replacement=returning.entregar("coleccionista",store,now);
assert.equal(replacement.clave,"tienda:recuerdo_lina");
assert.ok(replacement.reposicion);
assert.deepEqual(returning.misiones.coleccionista,old.misiones.coleccionista);
assert.equal(RegistroAmigos.desdeObjeto(returning.aObjeto()).regaloPendiente(),null);
assert.equal(returning.entregar("coleccionista",store,now),null);
assert.equal(RegistroAmigos.desdeObjeto({misiones:old.misiones}).regaloPendiente(),null,"did not claim original");
const allShop = shop();
allShop.compradas = new Set(CATALOGO.filter(c=>!c.exclusivoNPC).map(c=>c.id));
const fullShelf = RegistroAmigos.desdeObjeto(old);
assert.equal(fullShelf.entregar("coleccionista",allShop,now).clave,"tienda:recuerdo_lina","reward still matters when all shop items are owned");
const collectionComplete = shop();
collectionComplete.compradas = new Set(CATALOGO.map(c=>c.id));
const fallback=ready("coleccionista",1).entregar("coleccionista",collectionComplete,now);
assert.equal(fallback.regalo.n,200);
assert.ok(!fallback.gracias.includes("bonsai"));
const earlier=new Date(2026,11,25,12).getTime();
store.todoDesbloqueado=true;
store.compradas.add("recuerdo_lina");
const olderGift=ready("coleccionista",1).entregar("coleccionista",store,earlier);
assert.equal(olderGift.clave,"monedas:200","already-owned exclusive never gets handed out again, even in debug mode");
for (const [id,expected] of Object.entries({critico:"recuerdo_lin",chef:"recuerdo_sol",fotografo:"recuerdo_ming",comerciante:"recuerdo_mei"})) {
  const t=shop();
  assert.ok(esRegaloTematico(AMIGOS[id].misiones[5]));
  assert.equal(ready(id,5).entregar(id,t,now).regalo.id,expected);
  t.compradas.add(expected);
  assert.notEqual(ready(id,5).entregar(id,t,now).regalo.id,expected);
}
for (const [key, r] of Object.entries(REGALOS)) {
  if(!key.startsWith("tienda:")) continue;
  assert.ok(porId(r.id),key);
  assert.ok(existsSync(new URL("../assets/"+r.arte,import.meta.url)),key);
}
for(const [id, midway] of Object.entries({critico:["recuerdo_lin_taller",3],chef:["recuerdo_sol_taller",2],coleccionista:["recuerdo_lina_taller",4],fotografo:["recuerdo_ming_taller",1],comerciante:["recuerdo_mei_taller",3]})){
    const t=shop(), [expected,n]=midway;
    assert.equal(ready(id,n).entregar(id,t,now).regalo.id,expected);
    assert.ok(!t.disponibles(now).some(c=>c.id===expected));
    for(let j=1;j<6;j++){
        const r=ready(id,j).entregar(id,t,now).regalo;
        assert.ok(r.tipo==="lote" || (r.tipo==="tienda" && porId(r.id).exclusivoNPC),id+" "+j);
        if(r.tipo==="lote"){
            assert.equal(r.items.length,2);
            assert.ok(r.items.every(x=>x.n>=3&&["comida","semilla"].includes(x.tipo)&&x.nombre));
        }
    }
}
const {NPCS}=await import("../js/mundo.js");
const {renderEncuentroRegalo}=await import("../js/render.js");
const screen={};
renderEncuentroRegalo(screen,NPCS.find(n=>n.id==="coleccionista"),replacement.gracias,replacement.clave);
assert.match(screen.innerHTML,/Lina&#39;s porcelain swallows|Lina.s porcelain swallows/);
assert.doesNotMatch(screen.innerHTML,/bonsai/i);
const hat = {clave:"tienda:chef",gracias:"For you!"};
renderEncuentroRegalo(screen,NPCS.find(n=>n.id==="chef"),hat.gracias,hat.clave);
assert.match(screen.innerHTML,/Chef hat/);
assert.match(screen.innerHTML,/see the Closet/);
const bundle=ready('coleccionista',2).entregar('coleccionista',shop(),now);
renderEncuentroRegalo(screen,NPCS.find(n=>n.id==='coleccionista'),bundle.gracias,bundle.clave);
assert.match(screen.innerHTML,/Glazed garden/);
assert.match(screen.innerHTML,/Lotus|lotus/);
const main=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
assert.match(main,/amigos\.entregar\(npc\.id, tienda\)/);
assert.match(main,/darRegaloDeAmigo\(encuentro\.entregado\.regalo\)/);
assert.match(main,/entregado\.gracias, entregado\.clave/);
console.log("PASS: five thematic endings, inventory filtering, launch gates, actual ledger, and Lina once with progress preserved.");
