"""Actualiza sw.js: hash de cada archivo cambiado, archivos nuevos de assets/ y versión del caché.

Uso: python3 herramientas/cuartos/actualizar_sw.py
Toma como nuevos los archivos de assets/ que git ve sin confirmar o que aún no están en sw.js.
Lo que sale en una fecha futura (js/calendario2027.js) va en ARTE_POR_FECHA: el celular lo descarga cuando llega su
semana y no todo de una vez.
"""

import hashlib
import json
import re
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def huella(f):
    return hashlib.sha256((RAIZ / f).read_bytes()).hexdigest()[:12]


def git(*args):
    return subprocess.check_output(["git", "-C", str(RAIZ), *args], text=True).splitlines()


def fechas():
    """Archivo -> fecha de salida, según js/calendario2027.js."""
    js = (RAIZ / "js/calendario2027.js").read_text()
    salida = {}
    for id, tipo, fecha in re.findall(r'\{"id": "(\w+)", "tipo": "(\w+)".*?"fecha": "([\d-]+)"', js):
        carpeta = {"accesorio": f"tienda/acc_{id}", "decoracion": f"tienda/deco_{id}"}.get(tipo)
        if carpeta:
            finales = ("", "_mantou", "_sentado", "_mantou_sentado") if tipo == "accesorio" else ("",)
            for f in finales:
                salida[f"./assets/{carpeta}{f}.png"] = fecha
            salida[f"./assets/tienda/anim_{id}.png"] = fecha
        else:
            salida |= {f: fecha for f in _del_cuarto(id)}
    for id, fecha in re.findall(r'\{"id": "(\w+)", "nombre": .*?"lugar": .*?"fecha": "([\d-]+)"', js):
        salida[f"./assets/pesca/pez_{id}.png"] = fecha
    return salida


def _del_cuarto(id):
    """Todos los archivos de un cuarto: su carpeta y los que llevan su nombre."""
    todos = (f.relative_to(RAIZ).as_posix() for f in (RAIZ / "assets").rglob("*.png"))
    return ["./" + f for f in todos if f"/{id}/" in f or re.search(rf"(^|[/_]){id}([_.]|$)", f.rsplit("/", 1)[1]) and not re.match(r"(acc|deco|anim|pez)_", f.rsplit("/", 1)[1])]


s = (RAIZ / "sw.js").read_text()
hashes = dict(re.findall(r'"(\./[^"]+)": "([0-9a-f]{12})"', s))
cambiados = 0
for f, viejo in hashes.items():
    nuevo = huella(f)
    if nuevo != viejo:
        s = s.replace(f'"{f}": "{viejo}"', f'"{f}": "{nuevo}"')
        cambiados += 1

sin_confirmar = git("ls-files", "-o", "--exclude-standard", "assets")
en_la_rama = git("diff", "--name-only", "--diff-filter=A", "origin/main", "--", "assets")
con_fecha = fechas()
nuevos = sorted({"./" + f for f in sin_confirmar + en_la_rama} - set(hashes))
if nuevos:
    fin = s.index("\n};", s.index("const HASHES"))
    s = s[:fin].rstrip().rstrip(",") + "".join(f',\n    "{f}": "{huella(f)}"' for f in nuevos) + s[fin:]
ya = [f for f in nuevos if f not in con_fecha]
if ya:
    musica = s.index("\nconst MUSICA_OPCIONAL")
    s = s[:musica].rstrip() + "\nARTE.push(..." + json.dumps(ya) + ");\n" + s[musica:]
por_fecha = {}
for f in sorted(f for f in {*hashes, *nuevos} if f in con_fecha):
    por_fecha.setdefault(con_fecha[f], []).append(f)
lista = ",\n".join(f'    "{d}": {json.dumps(por_fecha[d])}' for d in sorted(por_fecha))
s = re.sub(r"const ARTE_POR_FECHA = \{.*?\n\};", lambda m: "const ARTE_POR_FECHA = {\n" + lista + "\n};", s, count=1, flags=re.S)

tabla = s[s.index("const HASHES") : s.index("\n};")]
s = re.sub(r"baozi-[0-9a-f]{10}", "baozi-" + hashlib.sha256(tabla.encode()).hexdigest()[:10], s, count=1)
(RAIZ / "sw.js").write_text(s)
print(f"sw.js: {cambiados} archivos cambiados, {len(nuevos)} nuevos")
