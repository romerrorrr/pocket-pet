// Ninguna decoración puesta se encima con otra, y todas las del catálogo ya se midieron.
import assert from "node:assert/strict";
import { Tienda, CATALOGO } from "../js/tienda.js";
import { MEDIDAS } from "../js/choquesDeco.js";
import { CUARTOS_DECO, compartenEspacio, ponerRecuerdos, sinChoques } from "../js/decoEspacios.js";

const decos = CATALOGO.filter(c => c.tipo === "decoracion").map(c => c.id);
for (const id of decos) assert.ok(MEDIDAS.includes(id), `${id}: falta node herramientas/cuartos/choques.cjs --escribir`);

for (const hay of [ false, true ]) {
    ponerRecuerdos(hay);
    for (const cuarto of CUARTOS_DECO) {
        const quedan = sinChoques(cuarto, decos);
        assert.ok(quedan.length >= 8, `${cuarto}: solo caben ${quedan.length}`);
        for (const a of quedan) for (const b of quedan) assert.ok(!compartenEspacio(cuarto, a, b), `${cuarto}: ${a} y ${b}`);
    }
}
// Con la repisa de recuerdos, las dos puntas de la repisa son un solo sitio.
assert.ok(compartenEspacio("te", "gaiwan", "terrario"));
ponerRecuerdos(false);
assert.ok(!compartenEspacio("te", "gaiwan", "terrario"));
// Dos que estaban puestas a la vez: queda la más nueva, la otra se guarda y sigue siendo tuya.
const t = Tienda.desdeObjeto({ compradas: [ "saco", "estufa", "gaiwan" ], monedas: 5 });
assert.deepEqual(t.decosVisibles(t.decoraciones()), [ "estufa", "gaiwan" ]);
assert.ok(!t.estaPuesta("saco") && t.tiene("saco"));
t.alternarDeco("saco");
assert.deepEqual(t.decosVisibles(t.decoraciones()), [ "saco", "gaiwan" ]);
console.log(`PASS: ${decos.length} decoraciones sin encimarse en ${CUARTOS_DECO.length} cuartos`);
