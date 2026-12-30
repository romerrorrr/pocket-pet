// El aviso de girar tapa toda la app en vertical, también lo que cuelga de <body> o abre un diálogo modal.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const leer = f => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const css = leer("css/girar.css"), html = leer("index.html"), sw = leer("sw.js"), main = leer("js/main.js");

const vertical = css.slice(css.indexOf("@media (orientation: portrait)"));
const regla = vertical.match(/body:not\(\.permite-vertical\) > :not\(#aviso-rotar\) \{([^}]*)\}/);
assert.ok(regla, "todo hijo de <body> se esconde en vertical");
for (const p of [ "opacity: 0", "visibility: hidden", "pointer-events: none" ]) assert.ok(regla[1].includes(`${p} !important`), p);
assert.match(vertical, /dialog::backdrop \{ opacity: 0 !important; \}/);

// El aviso cuelga directo de <body> y dice algo aunque el JavaScript no haya cargado.
assert.match(html, /<body>\s*<div id="aviso-rotar">/);
assert.match(html, /<p class="texto-rotar">Baozi lives in landscape<\/p>/);
assert.match(html, /href="css\/girar\.css"/);

// Nadie más decide cuándo se ve.
for (const f of readdirSync(new URL("../css/", import.meta.url))) if (f !== "girar.css") assert.doesNotMatch(leer(`css/${f}`), /#aviso-rotar/, f);

// La propuesta es la única pantalla hecha también para vertical.
assert.match(main, /VISTAS_EN_VERTICAL = new Set\(\[ "final" \]\)/);

for (const f of [ "./js/girar.js", "./css/girar.css", "./assets/ui/girar_telefono.png" ]) {
    assert.ok(existsSync(new URL(`../${f}`, import.meta.url)), f);
    assert.ok(sw.includes(`"${f}": "`), `${f} en sw.js`);
}
// Cada cuarto tiene lo que el aviso dibuja detrás.
for (const id of readdirSync(new URL("../assets/cuarto2/", import.meta.url)).map(f => f.match(/^(?!nc_)(\w+)_ventana\.png$/)?.[1]).filter(Boolean)) {
    for (const p of [ "pared", "zocalo", "piso" ]) assert.ok(existsSync(new URL(`../assets/cuarto2/${p}_${id}.png`, import.meta.url)), `${p}_${id}`);
    for (const m of [ "atardecer", "noche" ]) assert.ok(existsSync(new URL(`../assets/cuarto2/${id}_ventana_${m}.png`, import.meta.url)), `${id} ${m}`);
}
console.log("PASS: aviso de girar en toda la app");
