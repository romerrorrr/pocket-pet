"""Actualiza sw.js: hash de cada archivo cambiado, archivos nuevos de assets/ y versión del caché.

Uso: python3 herramientas/cuartos/actualizar_sw.py
Toma como nuevos los archivos de assets/ que git ve sin confirmar o que aún no están en sw.js.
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
nuevos = sorted({"./" + f for f in sin_confirmar + en_la_rama} - set(hashes))
if nuevos:
    fin = s.index("\n};", s.index("const HASHES"))
    s = s[:fin].rstrip().rstrip(",") + "".join(f',\n    "{f}": "{huella(f)}"' for f in nuevos) + s[fin:]
    musica = s.index("\nconst MUSICA_OPCIONAL")
    s = s[:musica].rstrip() + "\nARTE.push(..." + json.dumps(nuevos) + ");\n" + s[musica:]

tabla = s[s.index("const HASHES") : s.index("\n};")]
s = re.sub(r"baozi-[0-9a-f]{10}", "baozi-" + hashlib.sha256(tabla.encode()).hexdigest()[:10], s, count=1)
(RAIZ / "sw.js").write_text(s)
print(f"sw.js: {cambiados} archivos cambiados, {len(nuevos)} nuevos")
