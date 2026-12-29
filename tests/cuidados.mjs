import {readFileSync, existsSync} from "node:fs";
import assert from "node:assert/strict";
import * as R from "../js/render.js";
import * as P from "../js/personaje.js";

const box={};
for (const id of ["baozi","mantou"]) {
    P.elegir(id);
    P.vestir({baozi:{cabeza:"mono"},mantou:{cabeza:"mono"}});
    const path=id==="baozi"?"caras/cuerpo_sentado.png":"mantou/cuerpo_sentado.png";
    R.renderCleanAccion(box);
    assert.ok(box.innerHTML.includes(path));
    assert.doesNotMatch(box.innerHTML,/acc_mono/);
    assert.ok(box.innerHTML.indexOf("tina-fondo")<box.innerHTML.indexOf("pp-primera"));
    assert.ok(box.innerHTML.indexOf("tina-frente")>box.innerHTML.indexOf("pp-segunda"));
    for(const asset of ["tina-fondo","tina-frente","ondas","espuma","enjuague","toalla","destellos"]) {
        assert.ok(box.innerHTML.includes("cuidados/"+asset+".png"));
        assert.ok(existsSync(new URL("../assets/cuidados/"+asset+".png",import.meta.url)));
    }
    R.renderFeedAccion(box,"comida/comida_bao.png");
    assert.match(box.innerHTML,/acc_mono/,"bath does not mutate outfit");
    assert.match(box.innerHTML,/comida\/comida_bao.png/);
    assert.ok(box.innerHTML.includes(path));
    R.renderBeberAccion(box,"comida/bebida_te.png");
    assert.match(box.innerHTML,/acc_mono/);
    assert.match(box.innerHTML,/cuidados\/posavasos.png/);
    assert.match(box.innerHTML,/comida\/bebida_te.png/,"selected drink is preserved");
}
const css=readFileSync(new URL("../css/style.css",import.meta.url),"utf8");
assert.match(css,/prefers-reduced-motion: reduce[\s\S]*pp-cuidado/);
assert.match(css,/pp-limpiar\.pp-cuidado \.pp-segunda[\s\S]{0,150}clip-path: polygon/);
const main=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
assert.match(main,/DURACION_FEEDBACK_ACCION_MS = 2400/);
console.log("PASS: two pets, correct prop layering, outfits and selected item preserved, unchanged action duration");
