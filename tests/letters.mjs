import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {File} from 'node:buffer';
import * as Fechas from '../js/fechas.js';
const source = readFileSync(new URL('../js/main.js',import.meta.url),'utf8');
const wire = source.slice(source.indexOf('        const lista = screenEl.querySelector(".lista-fechas");'),source.indexOf('        $("btn-fechas-cerrar")'));
const node = () => ({children:[],style:{},append(...a){this.children.push(...a)},prepend(x){this.children.unshift(x)},replaceWith(x){this.msg=x}});
const list=node(), shared=[], errors=[], now=new Date();
const content = '♥ 你好 <b>Hola</b>';
new Function('screenEl','document','window','navigator','Fechas','todasLasFechas','arte','Sonido','File','pedirNota','informar',wire)(
    {querySelector:()=>list},{createElement:node,createTextNode:x=>x},
    {matchMedia:()=>({matches:true})},
    {canShare:()=>true,share:async x=>shared.push(x)},Fechas,
    ()=>[{tipo:'cumple',dia:now.getDate(),mes:now.getMonth()+1}],x=>x,{sonar(){}},File,async()=>content,x=>errors.push(x));
const [gift,actions]=list.children;
gift.children[1].onclick();
assert.match(gift.children[0].src,/abierto/);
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
