import assert from "node:assert/strict";
import { Tienda, CATALOGO } from "../js/tienda.js";
import { CUARTOS_DECO, paresDeco, sustituirEnPrevia } from "../js/decoEspacios.js";
let n = 0;
for (const room of CUARTOS_DECO) {
    for (const pair of paresDeco(room)) for (const [a,b] of [pair, [...pair].reverse()]) {
        const t = Tienda.desdeObjeto({compradas:[a,b], guardadas:[b], monedas:900});
        t.cuarto = room;
        assert.deepEqual(t.reemplazaDeco(b,[a,b]), [a]);
        assert.deepEqual(sustituirEnPrevia(room,[a],b,true), [b]);
        t.alternarDeco(b,[a,b]);
        const saved = Tienda.desdeObjeto(JSON.parse(JSON.stringify(t.aObjeto())));
        assert.ok(saved.estaPuesta(b,room) && !saved.estaPuesta(a,room));
        assert.equal(saved.monedas,900);
        for (const id of pair) if (CATALOGO.some(c=>c.id===id)) assert.ok(saved.tiene(id));
        n++;
    }
}
const t = new Tienda();
t.todoDesbloqueado = true;
for (let day=0; day<365; day++) {
    const now = new Date(2027,0,1+day).getTime();
    const available = t.disponibles(now);
    const excluded = [...t.ofertas(now), ...t.deEstaSemana(now)];
    const before = available.map(c=>t.precioDe(c,now));
    const picks = t.recomendados(now);
    assert.ok(picks.length <= 3);
    assert.deepEqual(picks,t.recomendados(now));
    for (const item of picks) assert.ok(available.includes(item) && !excluded.includes(item) && !t.tiene(item.id));
    assert.deepEqual(before, t.disponibles(now).map(c=>t.precioDe(c,now)));
}
console.log("PASS",n,"room replacements and 365 days of recommendations");
