import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {File} from 'node:buffer';
import * as Fechas from '../js/fechas.js';
const source = readFileSync(new URL('../js/main.js',import.meta.url),'utf8');
const wire = source.slice(source.indexOf('        const lista = screenEl.querySelector(".lista-fechas");'),source.indexOf('        $("btn-fechas-cerrar")'));
globalThis.Image = class {};
const node = () => ({children:[],getContext:()=>({clearRect(){},fillRect(){},fillText(){}}),style:{},append(...a){this.children.push(...a)},prepend(x){this.children.unshift(x)},replaceWith(x){this.msg=x}});
const list=node(), shared=[], errors=[], now=new Date();
let saves=0;
const content = '♥ 你好 <b>Hola</b>';
new Function('screenEl','document','window','navigator','Fechas','todasLasFechas','arte','Sonido','File','claveDelDia','guardarTodo','postalesCumple',wire)(
    {querySelector:()=>list},{createElement:node,createTextNode:x=>x},
    {matchMedia:()=>({matches:true}),prompt:()=>content,alert:x=>errors.push(x)},
    {canShare:()=>true,share:async x=>shared.push(x)},Fechas,
    ()=>[{tipo:'cumple',dia:now.getDate(),mes:now.getMonth()+1}],x=>x,{sonar(){}},File,()=>"2027-01-01",()=>++saves>1,[]);
const [gift,actions]=list.children;
gift.children[2].onclick();
assert.equal(gift.children[2].textContent,'Open your gift');
assert.equal(saves,0);
gift.children[2].onclick();
assert.equal(gift.children[2].disabled,false);
gift.children[2].onclick();
assert.equal(gift.children[2].disabled,true);
assert.equal(saves,2);
await actions.children.find(x=>x.textContent==='Send a letter').onclick();
const input=actions.children.at(-1);
input.files=shared[0].files;
await input.onchange();
assert.equal(list.children[0].textContent,content+'\n');
for (const bad of ['bad','x'.repeat(5000)]) {
    input.files=[new File([bad],'note.txt')];
    await input.onchange();
}
assert.equal(errors.length,2);
assert.equal(list.children.length,3);
console.log('PASS: birthday, text-only letter round trip, invalid and oversized files');
const leap = {tipo:"cumple",mes:2,dia:29,anio:2000};
assert.equal(Fechas.cumpleHoy([leap],new Date(2027,1,28)).length,1);
assert.equal(Fechas.cumpleHoy([leap],new Date(2028,1,28)).length,0);
assert.equal(Fechas.cumpleHoy([leap],new Date(2028,1,29)).length,1);
assert.deepEqual(Fechas.postalesValidas(["2027-01-01","2027-01-01",null]),["2027-01-01"]);
