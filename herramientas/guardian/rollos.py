"""Los rollos de los eternos para colgar en Our Room: seda teñida con su paisaje, y el pez moviéndose encima.
Guarda rollo_<id>.png (quieto) y rollo_<id>_anim.png (los cuadros en fila). El pez se esculpe a este tamaño, no se reduce.
Uso: python3 herramientas/guardian/rollos.py [id...]"""
import importlib
import sys
from math import cos, pi, sin
from multiprocessing import Pool
from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2] / "assets/pesca"
W, H = 92, 82
X0, Y0, X1, Y1 = 10, 14, 82, 67          # la pintura
SX0, SY0, SX1, SY1 = 5, 9, 87, 74        # la seda
B = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16
# módulo, lente, cuadros, seda (fondo, dibujo), madera, borla, corrimiento del pez
ROLLOS = {
    "kunpeng": ("kunpeng3", 52, 12, ("1a1c4a", "3a3c86"), ("3a1e14", "6e3c20", "a86834"), ("c03030", "f0705c"), (5, 0), {}),
    "yuma": ("yuma3", 69, 12, ("0c3a30", "1e6450"), ("2c1a10", "5c3820", "946038"), ("d09020", "f8d468"), (0, 2), {}),
    "fuzhu": ("fuzhu3", 66, 24, ("1c4440", "306860"), ("2c1c24", "5c3c34", "94684c"), ("2c8c9c", "a0f0ec"), (0, 2), {"aro": 0, "agua": None}),
    "zhulong": ("candela3", 58, 24, ("3c0c20", "6c1c30"), ("1c1014", "4c2420", "8c4c30"), ("d89020", "fce080"), (0, 0), {}),
    "yinyang": ("dual3", 71, 36, ("181830", "343458"), ("30160e", "642c18", "9c5028"), ("b02838", "ec6468"), (0, 0), {"rayas": False}),
}
c = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


class Hoja:
    def __init__(self):
        self.a = np.zeros((H, W, 4), np.uint8)

    def caja(self, x, y, w, h, col):
        self.a[max(0, y):y + h, max(0, x):x + w] = (*c(col), 255)

    def pinta(self, x, y, col):
        if X0 <= x < X1 and Y0 <= y < Y1:
            self.a[y, x] = (*c(col), 255)

    def bajada(self, cols, f, x0=X0, x1=X1, y1=Y1):
        for y in range(Y0, y1):
            for x in range(x0, x1):
                q = f((x - X0) / (X1 - X0), (y - Y0) / (Y1 - Y0)) * (len(cols) - 1)
                i = min(len(cols) - 1, int(max(0, q) + B[y % 4, x % 4]))
                self.a[y, x] = (*c(cols[i]), 255)


def marco(o, seda, madera, borla, otra=None):
    for x in range(18, 75):                                   # el cordón, del clavo a la vara
        y = round(abs(x - 46) / 28 * 5)
        o.a[y, x] = (*c(borla[0]), 255)
    o.caja(45, 0, 2, 2, "f0c860")
    for y in range(SY0, SY1):
        for x in range(SX0, SX1):
            s = otra if otra and x >= W // 2 else seda
            flor = (x + y) % 6 == 0 and (x - y) % 6 == 0 or (x + y) % 6 == 3 and (x - y) % 6 == 3
            o.a[y, x] = (*c(s[1] if flor else s[0]), 255)
    for y in range(SY0, SY1):
        for x in (SX0, SX1 - 1):
            o.a[y, x] = (*c("0c0a1c"), 255)
    o.caja(X0 - 2, Y0 - 2, X1 - X0 + 4, Y1 - Y0 + 4, "8a5a20")   # hilo de oro
    o.caja(X0 - 2, Y0 - 2, X1 - X0 + 3, Y1 - Y0 + 3, "f0c860")
    o.caja(X0 - 1, Y0 - 1, X1 - X0 + 2, Y1 - Y0 + 2, "0c0a1c")
    for y, g in ((5, 4), (SY1, 5)):
        o.caja(2, y, W - 4, g, madera[0])
        o.caja(2, y + 1, W - 4, g - 2, madera[1])
        o.caja(3, y + 1, W - 6, 1, madera[2])
        for x in (0, W - 4):
            o.caja(x, y, 4, g, "8a5a20")
            o.caja(x, y, 3, g - 1, "f0c860")
            o.caja(x, y, 2, 1, "fff4c0")
    for x in (1, W - 3):                                      # borlas
        o.caja(x, SY1 + 5, 2, 3, borla[0])
        o.a[SY1 + 5, x] = (*c(borla[1]), 255)
    return o


def estrellas(o, n, sem, u, alto):
    r = np.random.default_rng(sem)
    for k in range(n):
        x, y, f = int(r.integers(X0, X1)), int(r.integers(Y0, Y0 + alto)), r.random()
        b = .5 + .5 * sin(2 * pi * (u + f))
        o.pinta(x, y, "ffffff" if b > .6 else "a8b4f0" if b > .25 else "5c60b0")
        if k % 7 == 0 and b > .8:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                o.pinta(x + dx, y + dy, "a8b4f0")


def olas(o, y0, pal, u, paso=10):
    """Escamas de mar, como en las pinturas viejas: arcos encimados que se mecen."""
    for j, y in enumerate(range(y0, Y1 + 6, 4)):
        for k in range(-1, (X1 - X0) // paso + 2):
            cx, cy = X0 + k * paso + (j % 2) * paso / 2 + 1.2 * sin(2 * pi * u + j * 1.3), y + 4
            for yy in range(y - 1, y + 5):
                for xx in range(int(cx) - 6, int(cx) + 7):
                    d = ((xx - cx) ** 2 + ((yy - cy) * 1.25) ** 2) ** .5
                    if d <= paso / 2 + .3:
                        o.pinta(xx, yy, pal[0] if d > paso / 2 - .7 else pal[1] if d > 2.6 and d < 3.6 else pal[2])


def fondo(id, u):
    _, _, _, seda, madera, borla, _, _ = ROLLOS[id]
    o = marco(Hoja(), seda, madera, borla, ("ece0c4", "d0b888") if id == "yinyang" else None)
    if id == "kunpeng":
        o.bajada([ "0c0a2c", "1a1650", "34248a", "6a3cb4", "b060d0", "f0a8e0"], lambda x, y: max(.86 - abs(y - .62 + .42 * x) * 2.2, .18 + .3 * y))
        estrellas(o, 40, 5, u, 42)
        for y in range(-7, 8):
            for x in range(-7, 8):
                if x * x + y * y < 46:
                    o.pinta(20 + x, 24 + y, "fff8dc" if (x + 2) ** 2 + (y + 2) ** 2 < 30 else "f0d890")
        olas(o, 58, ("c8e4fc", "4c7cd0", "1c2c78"), u)
    elif id == "fuzhu":
        # el bosque inundado, con una estación en cada cuarto de la seda
        o.bajada(["5c9cb0", "98c8c0", "dce4bc", "fce0a0"], lambda x, y: y * 1.5)
        for k, (base, col) in enumerate(((50, ("88b8a8", "a8ccb0")), (57, None))):
            for j in range(9 if k == 0 else 7):
                cx = X0 + 4 + j * (8.5 if k == 0 else 11)
                h = (20 if k == 0 else 28) + 5 * sin(j * 2.3 + k)
                est = min(3, int((cx - X0) / (X1 - X0) * 4))
                a, b = col or (("b05c80", "f8b0c4"), ("14503c", "34845c"), ("903828", "dc7438"), ("7c98c4", "f0f8ff"))[est]
                for y in range(int(h)):
                    w = (1 + 4.6 * (y / h) ** .8) * (.7 + .3 * ((y // 2) % 2)) if y < h * .8 else 1
                    for x in range(-int(w), int(w) + 1):
                        o.pinta(int(cx) + x, int(base - h) + y, "4c3434" if y >= h * .8 else b if x < 0 and (y // 2) % 2 == 0 else a)
        olas(o, 58, ("e8fff4", "54b8b4", "1c6c78"), u)
    elif id == "zhulong":
        # de día o de noche, según tenga los ojos
        dia = importlib.import_module("candela3").abiertos(7.8 + u * 6) > .5
        o.bajada(["4c9cd0", "8cccdc", "dcecc8", "ffe0a0"] if dia else ["080a24", "101640", "1c2860", "3c3c7c"], lambda x, y: y * 1.5)
        if not dia:
            estrellas(o, 34, 9, u, 40)
        for x in range(X0, X1):
            a = max(26 * max(0, 1 - (abs(x - 27) / 24) ** .85), 30 * max(0, 1 - (abs(x - 65) / 26) ** .85)) + 3
            for y in range(int(60 - a), Y1):
                o.pinta(x, y, ("fff4d0" if y < 61 - a else "88b8cc") if dia else ("5c68ac" if y < 61 - a else "1c2456"))
        olas(o, 58, ("ffecb0", "4cacb4", "1c6c84") if dia else ("7c88c8", "2c3470", "101640"), u)
    elif id == "yuma":
        o.bajada(["1c6c74", "3c9c8c", "8cc89c", "e0dc9c", "fcd078"], lambda x, y: y * 1.5)
        for y in range(-10, 11):
            for x in range(-10, 11):
                if x * x + y * y < 90:
                    o.pinta(66 + x, 29 + y, "fff4c8" if x * x + y * y < 60 else "fce08c")
        for x in range(X0, X1):
            a = 47 - 9 * abs(sin(x * .085 + .6)) - 3 * abs(sin(x * .23))
            b = 52 - 5 * abs(sin(x * .11 + 2))
            for y in range(int(a), Y1):
                o.pinta(x, y, "3c8478" if y < b else "1e5c54")
        olas(o, 58, ("c4f4e0", "3caca0", "14605c"), u)
    else:
        m = lambda x, y: x < .5 + .13 * sin((y - .5) * 2 * pi)
        for cols, lado in ((["0a0c2c", "1a2060", "3a4aa0", "8090dc"], True), (["f08c50", "f8b868", "fcdc90", "fff4cc"], False)):
            t = Hoja(); t.bajada(cols, lambda x, y: y * .95)
            if lado:
                estrellas(t, 26, 3, u, 50)
            for y in range(Y0, Y1):
                for x in range(X0, X1):
                    if m((x - X0) / (X1 - X0), (y - Y0) / (Y1 - Y0)) == lado:
                        o.a[y, x] = t.a[y, x]
        for k in range(28):                                    # rayos de oro alrededor del disco
            an = k * 2 * pi / 28 + u * 2 * pi / 28 * 4
            for r in range(31, 36 + 3 * (k % 2)):
                x, y = round(46 + cos(an) * r), round(40.5 + sin(an) * r)
                o.pinta(x, y, "f0c860")
    return o.a


def cuadro(a):
    id, i = a
    mod, lente, n, *_, mueve, extra = ROLLOS[id]
    M = importlib.import_module(mod)
    return M.dibujo(**{**M.escena(M.DURA + i * M.CICLO / n), "foco": lente, **extra})


if __name__ == "__main__":
    for id in sys.argv[1:] or ROLLOS:
        mod, lente, n, *_, mueve, extra = ROLLOS[id]
        with Pool() as g:
            ims = g.map(cuadro, [(id, i) for i in range(n)])
        bb = [i.getbbox() for i in ims]
        cx = (min(b[0] for b in bb) + max(b[2] for b in bb)) // 2
        cy = (min(b[1] for b in bb) + max(b[3] for b in bb)) // 2
        tira = Image.new("RGBA", (W * n, H))
        for i, im in enumerate(ims):
            f = Image.fromarray(fondo(id, i / n), "RGBA")
            f.alpha_composite(im.crop((cx - 46 - mueve[0], cy - 41 - mueve[1], cx + 46 - mueve[0], cy + 41 - mueve[1])))
            tira.paste(f, (i * W, 0))
        k = n * 2 // 3 if id == "kunpeng" else 0              # quieto, con las alas abiertas
        tira.crop((k * W, 0, k * W + W, H)).save(RAIZ / f"rollo_{id}.png", optimize=True)
        tira.save(RAIZ / f"rollo_{id}_anim.png", optimize=True)
        print(id, "pez", max(b[2] for b in bb) - min(b[0] for b in bb), max(b[3] for b in bb) - min(b[1] for b in bb), (RAIZ / f"rollo_{id}_anim.png").stat().st_size // 1024, "KB")
