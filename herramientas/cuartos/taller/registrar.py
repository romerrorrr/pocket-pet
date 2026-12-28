"""Registra en la app los cuartos del taller: js/cuartos2027.js y su parte de css/fondos.css.

Uso: python3 herramientas/cuartos/taller/registrar.py      (después de motor.py)
Toma los nombres de herramientas/arte/calendario_2027.py y las cajas de registro.json.
"""

import importlib
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
sys.path[:0] = [str(AQUI), str(AQUI.parent), str(RAIZ / "herramientas/arte")]

from calendario_2027 import CUARTOS  # noqa: E402

MARCA = "/* --- cuartos del taller (registrar.py) --- */"


def rgb(c):
    return [int(c[i : i + 2], 16) for i in (0, 2, 4)]


def main():
    registro = json.loads((AQUI / "registro.json").read_text())
    datos, css = {}, [MARCA]
    for id, nombre, _ in CUARTOS.values():
        if id not in registro:
            continue
        r, c = registro[id], importlib.import_module(id).CUARTO()
        x0, y0, _, _ = r["ventana"]
        sombra, base, brillo = c.porche()["jardinera"][:3]
        datos[id] = dict(
            nombre=nombre,
            foco=c.foco,
            jardineraColor=[rgb(brillo), rgb(base), rgb(sombra)],
            lampara=[78 - x0, 66 - y0, 94 - x0, 76 - y0],
            muebles=[["ventana", c.ventana_nombre, "Furniture", "piso"], list(c.muro_id), list(c.esquina_id)],
        )
        css.append(f':root[data-cuarto="{id}"] .con-cuarto::before {{ background-image: url("../assets/pieza/{id}/fondo.png"); }}')
        q = f'html[data-cuarto="{id}"]'
        css.append(f'{q} .pantalla-encuentro {{ --vista: url("../assets/encuentro/{id}_dia.png"); --alf: 76; }}')
        for m in ("amanecer", "atardecer", "noche"):
            css.append(f'{q}[data-momento="{m}"] .pantalla-encuentro {{ --vista: url("../assets/encuentro/{id}_{m}.png"); }}')
    filas = ",\n".join(f'    "{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in datos.items())
    (RAIZ / "js/cuartos2027.js").write_text(
        "// Generado por herramientas/cuartos/taller/registrar.py. No lo edites a mano.\n"
        "// foco: dónde empieza la ventana dentro del paisaje de 260. lampara: su caja dentro del mueble de la ventana.\n"
        f"export const CUARTOS_2027 = {{\n{filas}\n}};\n"
    )
    f = RAIZ / "css/fondos.css"
    f.write_text(f.read_text().split(MARCA)[0].rstrip() + "\n\n" + "\n".join(css) + "\n")
    print(f"{len(datos)} cuartos registrados")


if __name__ == "__main__":
    main()
