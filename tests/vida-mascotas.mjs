import assert from "node:assert/strict";
import {MASCOTAS, COSITAS} from "../js/mascotas.js";
import {avanzar, vidaInicial, perfiles, sitios} from "../js/vidaMascotas.js";

const objetos = ["mesita","balde","radio","tele","heladera","farol"].map((id,i)=>({
    id,l:50+i*40,r:70+i*40,y:130,deco:i===5,fijo:i!==5,suelo:i===5
}));
const amigo={x:196,dir:1};
const mesa=[82,112,140,134];
assert.deepEqual(Object.keys(perfiles).sort(),Object.keys(MASCOTAS).sort());
assert.equal(new Set(Object.values(perfiles).map(a=>a[0])).size,10);
const azar=Math.random;
let seed=41;
Math.random=()=> (seed=seed*16807%2147483647)/2147483647;
try {
    for(const [id,[rasgo,articulo]] of Object.entries(perfiles)){
        const w=MASCOTAS[id].w;
        assert.ok(COSITAS.includes(articulo));
        assert.ok(COSITAS.includes(MASCOTAS[id].comidas[0]));
        const libres=sitios(w,objetos,[255,152]);
        assert.ok(libres.every(x=>x<=250-w/2-2 || x>=270+w/2+2));
        const mundo=()=>({libres,objetos,amigo,mesa});
        const p=vidaInicial(id,152);
        const vistos=new Set();
        for(let i=0;i<1800;i++){
            const x=p.x;
            avanzar(p,100,mundo,false,false,false);
            assert.ok(p.x>=47 && p.x<=313 && Math.abs(p.x-x)<12,id);
            if(p.accion) vistos.add(p.accion.tipo);
            if(p.fondo===1) vistos.add("oculta");
            if(p.brillo) vistos.add(p.accion.objeto.id);
            if(p.juguete) vistos.add(p.juguete.id);
        }
        for(const k of [rasgo,articulo,"oculta","farol","jugar","mirar"])
            assert.ok(vistos.has(k),id+" "+k);
        for(const flags of [[false,false,true],[false,true,false],[true,false,false]]){
            p.accion=null;p.ronda=["esconder"];p.espera=0;
            avanzar(p,100,mundo,false,false,false);
            assert.ok(p.accion);
            avanzar(p,100,mundo,...flags);
            assert.equal(p.accion,null);
            assert.equal(p.fondo,0);
            assert.equal(p.pose,flags[1]?"dormida":"quieta");
        }
        const lleno=sitios(w,[{l:30,r:330,suelo:true}],[]);
        assert.equal(lleno.length,1);
        for(let i=0;i<600;i++) avanzar(p,150,()=>({...mundo(),libres:lleno}),false,false,false);
        assert.ok(Number.isFinite(p.x));
    }
    const dog=vidaInicial("perro",120);
    amigo.paso={tipo:"caminar"};
    avanzar(dog,100,()=>({amigo}),false,false,false);
    assert.ok(dog.x>120);
} finally {Math.random=azar}
console.log("10 mascotas: rutinas, juguetes, escondite, decoraciones, pausas y espacio reducido OK");
