"""Actualiza sw.js: hash de cada archivo cambiado, archivos nuevos de assets/ y versión del caché.

Uso: python3 herramientas/cuartos/actualizar_sw.py
Toma como nuevos los archivos de assets/ que git ve sin confirmar o que aún no están en sw.js.
Lo que sale en una fecha futura (js/calendario2027.js) va en ARTE_POR_FECHA: la app abierta
precarga hasta siete días por adelantado, sin descargar el año entero.
"""

import hashlib
import json
import re
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def huella(f):
    return hashlib.sha256((RAIZ / ("index.html" if f == "./" else f)).read_bytes()).hexdigest()[:12]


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
    # No confundir IDs de cuartos (arbol, pintura...) con objetos independientes.
    prefijos = (f"assets/pieza/{id}/", f"assets/encuentro/{id}_",
                f"assets/jardin/balcon_{id}_", f"assets/cuarto2/{id}_")
    exactos = {f"assets/jardin/vidrio_{id}.png", f"assets/tienda/cuarto_{id}.png",
               *(f"assets/cuarto2/{parte}_{id}.png" for parte in ("pared", "piso", "zocalo"))}
    todos = (f.relative_to(RAIZ).as_posix() for f in (RAIZ / "assets").rglob("*.png"))
    return ["./" + f for f in todos if f in exactos or f.startswith(prefijos)]


def precargar_modulos():
    """Anota en index.html todos los módulos: el navegador los pide juntos y no uno detrás de otro."""
    lista = ["main.js", "libroColeccion.js"]
    for f in lista:
        js = (RAIZ / "js" / f).read_text()
        for g in re.findall(r'^(?:import|export|\})[^;"\']*["\']\./(\w+\.js)["\']', js, re.M):
            if g not in lista:
                lista.append(g)
    enlaces = "".join(f'    <link rel="modulepreload" href="js/{f}" />\n' for f in lista)
    html = (RAIZ / "index.html").read_text()
    html = re.sub(r"(<!-- modulos:.*?-->\n).*?( *<!-- fin modulos -->)", lambda m: m[1] + enlaces + m[2], html, flags=re.S)
    (RAIZ / "index.html").write_text(html)


precargar_modulos()
s = (RAIZ / "sw.js").read_text()
hashes = dict(re.findall(r'"(\./[^"]*)": "([0-9a-f]{12})"', s))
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

# Cambios del propio worker o de las fechas también requieren un caché distinto:
# no se debe instalar sobre el caché de la versión que sigue activa.
normalizado = re.sub(r"baozi-[0-9a-f]{10}", "baozi-0000000000", s, count=1)
s = re.sub(r"baozi-[0-9a-f]{10}", "baozi-" + hashlib.sha256(normalizado.encode()).hexdigest()[:10], s, count=1)
(RAIZ / "sw.js").write_text(s)
print(f"sw.js: {cambiados} archivos cambiados, {len(nuevos)} nuevos")
