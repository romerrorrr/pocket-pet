import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as P from '../js/personaje.js';
import {PECES,PECES_HD} from '../js/pesca.js';
import {CATALOGO,Tienda} from '../js/tienda.js';
import {ANIM_SEMANALES,DECOS_SEMANALES} from '../js/semanal.js';
import {CUARTOS_DECO,compartenEspacio,sustituirEnPrevia} from '../js/decoEspacios.js';
import {renderTienda} from '../js/render.js';
const ids=['chaqueta_retazos','cuello_bordado','cofia_costura','maquina_costura','cesta_lana','manta_retazos'];
const fishes=['rasbora_arlequin','arcoiris_hilo','pleco_cebra'];
const outfit={cuerpo:ids[0],cuello:ids[1],cabeza:ids[2]};
P.vestir({baozi:outfit,mantou:outfit});
function dims(path){const b=readFileSync(path);return [b.readUInt32BE(16),b.readUInt32BE(20)]}
for(const q of P.IDS)for(const pose of ['parado','sentado','dormido']){
    const layers=P.capas('ojo_base_energia_alta.png','boca_base_feliz.png',pose,q);
    const clothes=layers.filter(l=>l.tipo==='accesorio');
    assert.equal(clothes.length,3);
    for(const layer of clothes)assert.deepEqual(dims('assets/'+layer.src),[96,96]);
}
const sw=readFileSync('sw.js','utf8');
const hash=f=>createHash('sha256').update(readFileSync(f)).digest('hex').slice(0,12);
for(const id of ids){
    const c=CATALOGO.filter(c=>c.id===id);assert.equal(c.length,1);
    assert.ok(c[0].precio>=90&&c[0].precio<=180);
    const p='assets/'+c[0].arte;assert.ok(sw.includes('"./'+p+'": "'+hash(p)+'"'));
}
for(const id of fishes){const a=PECES.filter(p=>p.id===id);assert.equal(a.length,1);assert.ok(PECES_HD.has(id));assert.ok(existsSync('assets/pesca/pez_'+id+'.png'));}
for(const id of ids.slice(3)){const a=ANIM_SEMANALES[id],p=dims('assets/tienda/deco_'+id+'.png');assert.deepEqual(dims('assets/tienda/anim_'+id+'.png'),[p[0]*a.n,p[1]]);assert.ok(DECOS_SEMANALES[id]);for(let t=0;t<24000;t+=71)assert.ok(a.cuadro(t)>=0&&a.cuadro(t)<a.n);}
for(const room of CUARTOS_DECO){
    for(const [a,b] of [['maquina_costura','carrito_flores'],['cesta_lana','estufa'],['manta_retazos','flores_secas'],['manta_retazos','grullas']]){
        assert.ok(compartenEspacio(room,a,b));assert.deepEqual(sustituirEnPrevia(room,[b],a,true),[a]);
    }
    assert.equal(compartenEspacio(room,'cesta_lana','kintsugi'),room!=='ceramica');
    assert.equal(compartenEspacio(room,'maquina_costura','tanuki'),room!=='ceramica');
}
const t=new Tienda(); t.todoDesbloqueado=true;
const container={innerHTML:''};
for(const cat of ['casa','ropa','nuevo']){
    renderTienda(container,t,{cat,subCasa:'comprar',ahora:new Date(2026,11,28,12).getTime()});
    assert.ok(container.innerHTML.length>0); if(cat==='casa')for(const id of ids.slice(3))assert.ok(container.innerHTML.includes(id)); if(cat==='ropa')for(const id of ids.slice(0,3))assert.ok(container.innerHTML.includes(id));
}
console.log('PASS: 9 catalog entries, 6 character/pose compositions, 3 animations, 12-room replacement rules and shop HTML');
