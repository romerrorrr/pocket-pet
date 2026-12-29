import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Tienda,porId} from '../js/tienda.js';
import {PECES} from '../js/pesca.js';
import {medidasDeco} from '../js/pieza.js';
import {catalogo} from '../js/nuestroCuarto.js';
import {CUARTOS_DECO} from '../js/decoEspacios.js';
const id='nudo_destino';
const pez=PECES.find(p=>p.id==='hilo_rojo');
assert.ok(pez.celestial && pez.mitico && pez.lugar==='rio');
assert.equal(pez.prob,1/560);
assert.equal(pez.monedas,2500);
assert.deepEqual(pez.cuando.hora,['atardecer','noche']);
const t=Tienda.desdeObjeto({monedas:710,compradas:['furin']});
t.recuerdoDelHilo({bai_suzhen:1});
assert.ok(!t.tiene(id));
assert.equal(t.comprar(id),'no-esta');
t.recuerdoDelHilo({hilo_rojo:1});
assert.ok(t.tiene(id));
for(const cuarto of CUARTOS_DECO){
 const m=medidasDeco(id,cuarto);
 assert.equal(m.cuadros,32);
 assert.deepEqual(m.lugar,medidasDeco('furin',cuarto).lugar);
 assert.ok(!t.estaPuesta(id,cuarto));
 assert.deepEqual(t.reemplazaDeco(id,t.decoraciones(),cuarto),['furin']);
}
t.alternarDeco(id);
const otra=Tienda.desdeObjeto(JSON.parse(JSON.stringify(t.aObjeto())));
otra.recuerdoDelHilo({hilo_rojo:1});
assert.ok(otra.estaPuesta(id)&&!otra.estaPuesta('furin'));
assert.equal(otra.monedas,710);
assert.deepEqual(otra.decoraciones().filter(x=>x===id),[id]);
const lista=catalogo({peces:[pez],decos:[porId(id)]});
assert.equal(lista.find(x=>x.id==='p:hilo_rojo').src,'pesca/rollo_hilo_rojo.png');
const charm=lista.find(x=>x.id==='d:'+id);
assert.equal(charm.donde,'techo');
assert.equal(new Set(Array.from({length:32},(_,i)=>charm.anim.cuadro(135*i))).size,32);
const sw=readFileSync('sw.js','utf8');
for(const f of ['pesca/rollo_hilo_rojo','pesca/pez_hilo_rojo','pesca/celestial_hilo_rojo','tienda/deco_nudo_destino','tienda/anim_nudo_destino']){
 const path='assets/'+f+'.png',data=readFileSync(path);
 assert.ok(sw.includes('"./'+path+'": "'+createHash('sha256').update(data).digest('hex').slice(0,12)+'"'));
 if(f.includes('celestial'))assert.equal(data.readUInt32BE(data.indexOf('acTL')+4),40);
}
console.log('PASS Guardian, legacy inventory, animation, '+CUARTOS_DECO.length+' rooms, Our Room and offline assets');
