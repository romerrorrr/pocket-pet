import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {NPCS,RegistroNPCs} from '../js/mundo.js';
import {RegistroAmigos,AMIGOS,REGALOS} from '../js/amigos.js';
import {armarDia,retratoPedido,INVITADOS_HEFANG} from '../js/restaurante.js';

const ids=INVITADOS_HEFANG;
assert.equal(NPCS.length,9);
assert.deepEqual(NPCS.filter(n=>n.hefang).map(n=>n.id),ids);
const legacy={vecesEncontrado:{usagi:7,mimi:3,ruchong:2,chagee:1},amor:"usagi",ultimoEncuentroMs:42};
const npcs=RegistroNPCs.desdeObjeto(legacy);
const old={misiones:{usagi:{n:2,estado:'activa',p:1}},premios:['sticker:usagi']};
const amigos=RegistroAmigos.desdeObjeto(old);
assert.equal(npcs.amor,'usagi');
assert.equal(npcs.vecesEncontrado.usagi,7);
assert.deepEqual(amigos.misiones.usagi,old.misiones.usagi);
assert.deepEqual(amigos.stickers(),['usagi']);
const pet={stats:{felicidad:0,vinculo:0},registrarEventoRasgo(){}};
const restaurant={tipo:'restaurante',completo:true,felices:3,platos:[{receta:'bao_cerdo',nota:3},{receta:'jiaozi',nota:2.8}]};
const generic=[
 {tipo:'estado',pasosHoy:4000,racha:4},
 {tipo:'foto',filtro:'color',momento:'atardecer',stickers:ids.map(id=>'npc-'+id)},
 ...[restaurant,{tipo:'diario'},{tipo:'regar'},{tipo:'pesca',peces:Array(8).fill('fish')},{tipo:'comer'},{tipo:'torre',pisos:30},{tipo:'foto',filtro:'color',momento:'noche'},...ids.map(id=>({tipo:'tejo',gano:true,rival:id}))].map(ev=>({tipo:'hacer',ev}))
];
for(const id of ids){
 const n=NPCS.find(x=>x.id===id);
 assert.equal(npcs.vecesEncontrado[id],0);
 assert.equal(amigos.estado(id),'ninguna');
 assert.equal(AMIGOS[id].misiones.length,6);
 for(let k=0;k<5;k++)npcs.procesarEncuentro(pet,n,'saludar',1000+k);
 assert.equal(npcs.relacion(id),'amigo');
 assert.equal(npcs.amor,'usagi');
 assert.equal(amigos.corazones(id,npcs),5);
 for(let i=0;i<6;i++){
   const m=amigos.misionParaOfrecer(id,npcs);
   assert.ok(m,id+' mission '+i);
   assert.ok(REGALOS[m.regalo]?.nombre && REGALOS[m.regalo]?.arte,id+' gift '+m.regalo);
   amigos.aceptar(id);
   // Closing early must not progress any restaurant mission.
   if(m.tipo==='hacer'){
     const before=JSON.stringify(amigos.misiones[id]);
     amigos.evento({tipo:'hacer',ev:{...restaurant,completo:false}});
     assert.equal(JSON.stringify(amigos.misiones[id]),before);
   }
   for(let k=0;k<10&&amigos.estado(id)==='activa';k++)for(const ev of generic)amigos.evento(ev);
   assert.equal(amigos.estado(id),'lista',m.id);
   const premio=amigos.entregar(id);assert.equal(premio.clave,m.regalo);
   assert.equal(amigos.entregar(id),null,'no duplicate reward');
 }
 assert.ok(amigos.stickers().includes(id));
 for(let i=0;i<3;i++){
   const m=amigos.misionParaOfrecer(id,npcs);assert.ok(m.favor);
   amigos.aceptar(id);
   for(let k=0;k<10&&amigos.estado(id)==='activa';k++)for(const ev of generic)amigos.evento(ev);
   assert.equal(amigos.estado(id),'lista',m.id);
   assert.ok(amigos.entregar(id));
 }
 for(const su of ['','_saludo']){
   const src=new URL('../assets/restaurante/cliente_'+id+su+'.png',import.meta.url);
   const dst=new URL('../assets/npcs/npc_'+id+su+'.png',import.meta.url);
   assert.deepEqual(readFileSync(src),readFileSync(dst));
 }
 assert.equal(retratoPedido({id,amigo:false}),'restaurante/retrato_'+id+'.png');
 assert.ok(existsSync(new URL('../assets/'+retratoPedido({id}),import.meta.url)));
}
const saved=RegistroAmigos.desdeObjeto(amigos.aObjeto());assert.deepEqual(saved.aObjeto(),amigos.aObjeto());
assert.equal(RegistroNPCs.desdeObjeto(npcs.aObjeto()).amor,'usagi');
const newSave=RegistroNPCs.desdeObjeto({vecesEncontrado:{critico:6}});
assert.equal(newSave.amor,null);
assert.equal(newSave.relacion('critico'),'amigo');
assert.equal(retratoPedido({id:'usagi',amigo:true}),'npcs/npc_usagi.png');
const pedidos=armarDia(['bao_cerdo'],{amigos:NPCS,fama:5,azar:()=>.99});
assert.ok(pedidos.every(p=>!ids.includes(p.quien.id)),'guests stay special');
const tejo=readFileSync(new URL('../js/tejo.js',import.meta.url),'utf8');
for(const id of ids)assert.match(tejo,new RegExp(id+': *\\{nombre:'));
console.log('PASS: 30 missions, 15 recurring favors, gifts, stickers, migrations, relationship, Tejo and guest identity');
