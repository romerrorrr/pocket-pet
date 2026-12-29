import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PECES} from '../js/pesca.js';
import {catalogo} from '../js/nuestroCuarto.js';
const pez=PECES.find(p=>p.id==='hilo_rojo');
assert.ok(pez.celestial && pez.mitico && pez.lugar==='rio');
assert.equal(pez.prob,1/560);
assert.equal(pez.monedas,2500);
assert.deepEqual(pez.cuando.hora,['atardecer','noche']);
const lista=catalogo({peces:[pez],decos:[]});
assert.equal(lista.find(x=>x.id==='p:hilo_rojo').src,'pesca/rollo_hilo_rojo.png');
const sw=readFileSync('sw.js','utf8');
for(const f of ['pesca/rollo_hilo_rojo','pesca/pez_hilo_rojo','pesca/celestial_hilo_rojo']){
 const path='assets/'+f+'.png',data=readFileSync(path);
 assert.ok(sw.includes('"./'+path+'": "'+createHash('sha256').update(data).digest('hex').slice(0,12)+'"'));
 if(f.includes('celestial'))assert.equal(data.readUInt32BE(data.indexOf('acTL')+4),40);
}
console.log('PASS Guardian, animated catch, original Our Room scroll and offline assets');
