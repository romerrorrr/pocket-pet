"""Hornea la secuencia de un eterno: hornear.py <modulo> <id>. Guarda cada cuadro recortado en hojas y anota su sitio
en js/cuadrosEternos.js. El módulo da escena(segundo), dibujo(**p), DURA (segundos de la secuencia) y CICLO (vuelo que se repite)."""
import importlib
import json
import re
import sys
from multiprocessing import Pool
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
FPS = 12
LADO = 2048


def cuadro(a):
    mod, s, det = a
    M = importlib.import_module(mod)
    im = M.dibujo(**M.escena(s, det=det))
    c = im.getbbox() or (0, 0, 1, 1)
    return im.crop(c), c, im.size


def hornear(mod, id, det=1.0, salida=RAIZ):
    M = importlib.import_module(mod)
    n, m = round(M.DURA * FPS), round(M.CICLO * FPS)
    with Pool() as g:
        r = g.map(cuadro, [(mod, i / FPS, det) for i in range(n + m)], chunksize=1)
    # estantes: de más alto a más bajo, para desperdiciar poco
    hojas, sitio = [[0, 0, 0]], {}
    for i in sorted(range(len(r)), key=lambda i: -r[i][0].height):
        w, h = r[i][0].size
        for k, e in enumerate(hojas):
            if e[0] + w <= LADO and e[1] + max(h, e[2]) <= LADO:
                break
            if e[1] + e[2] + h <= LADO:
                e[0], e[1], e[2] = 0, e[1] + e[2], 0
                break
        else:
            hojas.append([0, 0, 0]); k, e = len(hojas) - 1, hojas[-1]
        sitio[i] = (k, e[0], e[1], w, h, *r[i][1][:2])
        e[0] += w; e[2] = max(e[2], h)
    ims = [Image.new("RGBA", (LADO, e[1] + e[2])) for e in hojas]
    for i, (k, x, y, *_) in sitio.items():
        ims[k].paste(r[i][0], (x, y))
    for v in (salida / "assets/pesca").glob(f"epico_{id}_*.png"):
        v.unlink()
    for k, im in enumerate(ims):
        q = im.quantize(255, method=Image.Quantize.FASTOCTREE, dither=0)
        q.save(salida / f"assets/pesca/epico_{id}_{k}.png", optimize=True)
        print(id, k, im.size, (salida / f"assets/pesca/epico_{id}_{k}.png").stat().st_size // 1024, "KB")
    f = salida / "js/cuadrosEternos.js"
    d = json.loads(re.search(r"= (\{.*\});", f.read_text(), re.S).group(1)) if f.exists() else {}
    d[id] = dict(fps=FPS, salto=n, ciclo=m, w=r[0][2][0], h=r[0][2][1], hojas=len(ims), r=[sitio[i] for i in range(n + m)])
    f.write_text("// Lo escribe herramientas/guardian/hornear.py: [hoja, x, y, ancho, alto, corrimiento x, corrimiento y] de cada cuadro.\nexport const CUADROS_ETERNOS = " + json.dumps(d, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    hornear(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.0)
