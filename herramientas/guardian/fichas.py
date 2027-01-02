"""Las fichas de los eternos para el libro, desde los mismos modelos en 3D: celestial_<id>.png (animada, la página) y pez_<id>.png
(la casilla y el rollo de Our Room). No son el grande reducido: se esculpen otra vez con la cámara más lejos.
Uso: python3 herramientas/guardian/fichas.py [id...]"""
import importlib
import sys
from multiprocessing import Pool
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parents[2] / "assets/pesca"
# módulo, lente de la página, cuadros, lente de la casilla, segundo de la casilla
FICHAS = {
    "kunpeng": ("kunpeng3", 136, 12, 88, 0.0, {}),
    "yuma": ("yuma3", 200, 12, 92, 0.6, {}),
    "fuzhu": ("fuzhu3", 262, 24, 128, 0.0, {"aro": 0, "agua": None}),
    "zhulong": ("candela3", 176, 24, 100, 0.0, {}),
    "mariposas": ("mariposas3", 236, 24, 104, 0.5, {"polvo": 0}),
    "yinyang": ("dual3", 228, 24, 104, 0.9, {"rayas": False}),
}


def cuadro(a):
    mod, s, k = a
    M = importlib.import_module(mod)
    return M.dibujo(**{**M.escena(s), **k})


def caja(ims):
    b = [i.getbbox() for i in ims]
    return min(x[0] for x in b), min(x[1] for x in b), max(x[2] for x in b), max(x[3] for x in b)


if __name__ == "__main__":
    for id in sys.argv[1:] or FICHAS:
        mod, lente, n, chica, s, extra = FICHAS[id]
        M = importlib.import_module(mod)
        with Pool() as g:
            ims = g.map(cuadro, [(mod, M.DURA + i * M.CICLO / n, dict(foco=lente, **({"agua": None} if id == "fuzhu" else {}))) for i in range(n)])
        c = caja(ims)
        ims = [i.crop(c) for i in ims]
        ims[0].save(RAIZ / f"celestial_{id}.png", save_all=True, append_images=ims[1:], duration=round(M.CICLO * 1000 / n), loop=0, disposal=0, blend=0)
        ch = cuadro((mod, M.DURA + s, dict(foco=chica, **extra)))
        ch = ch.crop(ch.getbbox())
        ch.save(RAIZ / f"pez_{id}.png", optimize=True)
        print(id, ims[0].size, (RAIZ / f"celestial_{id}.png").stat().st_size // 1024, "KB", ch.size)
