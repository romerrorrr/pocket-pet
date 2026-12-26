// Every room must bring its own background to each screen that changes with the room.
import { existsSync, readFileSync } from "node:fs";
import { CUARTOS_DECO } from "../js/decoEspacios.js";

const raiz = new URL("../", import.meta.url), leer = f => readFileSync(new URL(f, raiz), "utf8");
const css = leer("css/style.css") + leer("css/fondos.css"), sw = leer("sw.js");
const momentos = [ "amanecer", "dia", "atardecer", "noche" ], faltan = [];

for (const c of CUARTOS_DECO.filter(c => c !== "depto")) {
    const archivos = [
        `pieza/${c}/fondo.png`, `pieza/${c}/heladera_adentro.png`, `jardin/vidrio_${c}.png`, `encuentro/${c}_vidrio.png`, `tienda/cuarto_${c}.png`,
        ...[ "pared", "zocalo", "piso" ].map(p => `cuarto2/${p}_${c}.png`),
        ...momentos.flatMap(m => [ `jardin/balcon_${c}_${m}.png`, `encuentro/${c}_${m}.png` ])
    ];
    for (const a of archivos) {
        if (!existsSync(new URL(`assets/${a}`, raiz))) faltan.push(`${c}: assets/${a}`);
        else if (!sw.includes(`./assets/${a}`)) faltan.push(`${c}: ${a} in sw.js`);
    }
    if (!css.includes(`:root[data-cuarto="${c}"] .con-cuarto::before`)) faltan.push(`${c}: blurred background (.con-cuarto) in css/style.css`);
    if (!css.includes(`html[data-cuarto="${c}"] .pantalla-encuentro { --vista`)) faltan.push(`${c}: visitor window (.pantalla-encuentro) in css/fondos.css`);
}
if (faltan.length) {
    console.error("FAIL: missing room backgrounds\n" + faltan.join("\n"));
    process.exit(1);
}
console.log("PASS: every room has its own background on each screen");
