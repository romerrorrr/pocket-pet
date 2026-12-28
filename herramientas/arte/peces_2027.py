"""Los 102 peces de los lunes de 2027. Uso: python3 herramientas/arte/peces_2027.py [id ...]"""

import math
import sys

from formas import Lienzo, elipse, tubo
from pez import (
    X, ajolote, aleta, barras, cabeza, camaron, caracol, delfin, destellos, junta, linea, manchas, mezcla, motas, pez,
    rana, raya, recortar, ruido, tortuga,
)


def r(s):
    return tuple(s.split())


def flor5(l, x, y, c, centro="ffe07a", s=None):
    x, y = int(x), int(y)
    for a, b in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        l.punto(x + a, y + b, c)
    if s:
        for a, b in ((-1, 1), (1, 1)):
            l.punto(x + a, y + b, s)
    l.punto(x, y, centro)


def sobre_cuerpo(f):
    """Llama f(l, F) y conserva solo lo que cae dentro del cuerpo."""
    def g(l, F):
        antes = l.img.copy()
        f(l, F)
        p = antes.load()
        for y in range(l.h):
            for x in range(l.w):
                if not p[x, y][3]:
                    l.p[x, y] = (0, 0, 0, 0)
    return g


BLANCO = r("c2c4d8 dfe0ea f2f2f6 ffffff")
P = {}


def nuevo(id):
    def f(fn):
        P[id] = fn
        return fn
    return f


# ---------------------------------------------------------------- 1. Panadería de barrio
@nuevo("croissant")
def _():
    def capas(t, v, x, y):
        q = (t * 6.2 + abs(v - 0.5) * 0.9) % 1
        if q < 0.16:
            return "8a4a1e"
        if q < 0.34 and v < 0.6:
            return "ffdf9a"
    return pez(40, 17, "huso", r("f4bf68 e8a248 d5862f b7672a"), r("a85a24 d5862f f0b55c"), ("luna", 0.2, 0.95), (0.3, 0.72, 0.2, "baja"), (0.6, 0.8, 0.16), 0.14, 0.13, capas, eje=0.22)


@nuevo("espiga")
def _():
    def grano(t, v, x, y):
        if t > 0.22:
            k = (x + (2 if v > 0.5 else 0)) % 4
            if abs(v - 0.5) < 0.07:
                return "b98a3e"
            return ("fbe6a0", "e9c566", "d2a548", "b98a3e")[int(k)]
    return pez(34, 9, "torpedo", r("e9c566 dcb552 c79a40"), r("b98a3e d9b355 f6dc8c"), ("horquilla", 0.24, 1.2), (0.42, 0.62, 0.36, "punta"), (0.66, 0.8, 0.25), 0.2, 0.14, grano, ojo="fff2c4")


@nuevo("pan_miel")
def _():
    def costra(t, v, x, y):
        if t > 0.24 and v < 0.62:
            if abs((t * 4.4 - v * 1.1) % 1 - 0.5) > 0.38:
                return "fff0c8"
        if 0.24 < t < 0.8 and v < 0.12 + 0.1 * math.sin(x * 0.9):
            return "f7a928"
    return pez(29, 22, "globo", r("d98a3c cf7a30 c98a4a e9c488 f6e0b4"), r("b3622a dc9444 f7c67c"), ("redonda", 0.22, 0.5), (0.6, 0.84, 0.22, "baja"), (0.62, 0.82, 0.18), 0, 0.17, costra)


# ---------------------------------------------------------------- 2. Día de nieve
@nuevo("escarcha")
def _():
    def copos(l, F):
        for t, v in ((0.4, 0.34), (0.6, 0.56), (0.76, 0.36)):
            x, y = int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)
            for a, b in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (2, 2), (-2, -2), (2, -2), (-2, 2), (2, 0), (-2, 0)):
                l.punto(x + a, y + b, "ffffff")
    return pez(42, 21, "carpa", r("4f8fc8 6fb2de 9ad4ee c8eef8 eefcff"), r("5c9ed2 9ad8f0 e4faff"), ("velo", 0.42, 1.6), (0.26, 0.74, 0.5, "cresta"), (0.58, 0.82, 0.36, "hilo"), 0.36, 0.2, orla=("ffffff", 0.82), delante=sobre_cuerpo(copos), brillos="c8f4ff")


@nuevo("nevadito")
def _():
    return pez(27, 9, "huso", r("a8b8d4 e6ecf6 ffffff ffffff"), r("b4c2dc dde6f4 ffffff"), ("horquilla", 0.26, 1.1), (0.4, 0.62, 0.34, "punta"), (0.6, 0.78, 0.24), 0.2, 0.14, motas("9cc8ec", 5), ojo="ffd86a")


@nuevo("carambano")
def _():
    return pez(46, 9, "aguja", r("7cb8dc a8dcf0 d8f6fc ffffff"), r("6aa8d4 a4dcf2 e8fbff"), ("espada", 0.16, 1.5), (0.68, 0.86, 0.4, "triangulo"), (0.7, 0.88, 0.4), 0.16, 0.1, linea("ffffff", 0.3, 0.46, 0.2), ojo="f4fbff", branquia=False)


# ---------------------------------------------------------------- 3. Visita del ovni
@nuevo("platillo")
def _():
    l = Lienzo(74, 58)
    x, y = 35, 32
    for s, c in ((-1, "7ef0a8"), (1, "7ef0a8")):
        l.linea([(x + s * 5, 13), (x + s * 9, 6)], "8a6ab8", 1)
        l.disco(x + s * 9, 5, 1.6, c)
    aleta(l, [(x + 22, y - 1), (x + 34, y - 10), (x + 36, y - 1), (x + 31, y + 2), (x + 35, y + 10), (x + 22, y + 4)], (x + 20, y + 1), r("7a4fb0 a878dc d8b0f8"), 8, ("ffb8ec", 0.8))
    elipse(l, x, y - 7, 13, 13, r("3f8f78 74d8a4 9cf0b8 c8ffd4 f0fff0"))
    for a, g in ((-6, 0), (4, 0)):
        elipse(l, x + a, y - 9, 3.6, 4.6, r("1b1322 1b1322 2a2038 3a2e50"), borde=False)
        l.rect(x + a - 2, y - 12, 2, 2, "ffffff")
    l.linea([(x - 3, y - 3), (x - 1, y - 2), (x + 1, y - 3)], "2f7a64")
    elipse(l, x, y + 3, 26, 7.5, r("5a4a8c 8474b8 aca0dc d4ccf4 f6f2ff"))
    elipse(l, x, y + 1, 18, 2.6, r("5a4a8c 6a5a9c 7a6aac 8474b8"), borde=False)
    for i, a in enumerate((-20, -12, -4, 4, 12, 20)):
        l.rect(x + a - 1, y + 5 - abs(a) // 9, 3, 2, ("ffe066", "ff8ccc", "7ef0a8")[i % 3])
    for a in (-9, 7):
        aleta(l, [(x + a, y + 9), (x + a + 4, y + 9), (x + a + 5, y + 15), (x + a + 1, y + 14)], (x + a, y + 9), r("7a4fb0 a878dc d8b0f8"))
    l.contorno(X)
    destellos(l, "9cf0b8")
    return recortar(l)


@nuevo("rana_marciana")
def _():
    def antenas(l, x, y):
        for a, d in ((-9, -4), (1, 5)):
            l.linea([(x + a, y - 11), (x + a + d, y - 18)], "4aa06a")
            l.disco(x + a + d, y - 19, 1.5, "ff8ccc")
    return rana(38, r("3f8f5c 58c47c 84e89c b4ffb8 e4ffd8"), r("f8ffd0 d8f0a0"), lambda a, b, t: "b48af0" if math.hypot(a - 0.42, b + 0.35) < 0.15 or math.hypot(a - 0.7, b + 0.05) < 0.13 or math.hypot(a - 0.1, b + 0.62) < 0.13 else None, antenas)


@nuevo("tres_ojos")
def _():
    def ojos(l, F):
        for t, v in ((0.23, 0.14), (0.3, 0.44)):
            x, y = int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)
            l.rect(x - 1, y - 1, 3, 3, "f4ffd0")
            l.punto(x, y, "120c18")
        x, y = int(F.px(0.16)), int(F.top(0.16))
        l.linea([(x, y), (x - 2, y - 5)], "7a4fb0")
        l.rect(x - 3, y - 7, 2, 2, "ffe066")
    return pez(30, 13, "huso", r("8a5cc8 ac7ee4 c8a4f4 e4d0ff"), r("3f9f7a 6adca0 b0ffc8"), ("abanico", 0.4, 1.7), (0.42, 0.7, 0.45, "vela"), (0.6, 0.78, 0.25), 0.2, 0.17, motas("7ef0a8", 5, 0.36), ojo="f4ffd0", delante=ojos)


# ---------------------------------------------------------------- 4. Carnaval de Barranquilla
@nuevo("garabato")
def _():
    f = junta(barras("e8c030", (0.36, 0.52, 0.68, 0.84), 0.045), barras("2f8a4a", (0.44, 0.6, 0.76, 0.92), 0.03), cabeza("fff4e8", 0.22, 1, "e8d4cc"))
    def cara(l, F):
        x, y = int(F.px(0.2)), int(F.cy + 3)
        l.rect(x, y, 2, 2, "f0687a")
    return pez(38, 20, "carpa", r("b82830 d83a38 e85448 c83034"), r("a87a14 e8b82a ffe27a"), ("abanico", 0.36, 1.4), (0.28, 0.74, 0.42, "cresta"), (0.6, 0.8, 0.3), 0.28, 0.18, f, orla=("2f8a4a", 0.8), delante=cara)


@nuevo("tamborcito")
def _():
    def parche(t, v, x, y):
        if v < 0.2 and t > 0.2:
            return "fff0d0" if v < 0.13 else "d8c094"
        if 0.24 < t < 0.92:
            q = abs(((t * 5) % 1) * 2 - 1)
            if abs(q - (v - 0.24) / 0.6) < 0.13:
                return "fff0d0"
            if v > 0.84:
                return "f0c040"
    return pez(29, 19, "globo", r("c8413a d8503c c03a34 98282c"), r("1f5a8c 3a8ac4 84c8ec"), ("redonda", 0.3, 0.9), (0.5, 0.78, 0.26, "baja"), (0.6, 0.78, 0.22), 0.2, 0.18, parche)


@nuevo("torito")
def _():
    def cuernos(l, F):
        x, y = F.px(0.2), F.top(0.2)
        for d in (0, 7):
            tubo(l, [(x + d, y + 1, 2), (x + d - 1, y - 4, 1.6), (x + d - 4, y - 8, 0.8)], r("8a7a5c d8c89c f4e8c4 fffbe8"), borde=False)
    def flores(l, F):
        for t, v, c in ((0.44, 0.3, "f05a7a"), (0.62, 0.55, "f0c040"), (0.78, 0.36, "58c4e0"), (0.42, 0.7, "78d060")):
            flor5(l, F.px(t), F.top(t) + (F.bot(t) - F.top(t)) * v, c, "ffffff")
    f = junta(cabeza("fff4e0", 0.13, 1, "e4cfb0"), linea("f0c040", 0.86, 1, 0.24))
    g = sobre_cuerpo(flores)
    return pez(44, 24, "jorobado", r("241c34 3a2c50 4a3a64 3a2c50"), r("a83028 e0503c ffa060"), ("velo", 0.34, 1.4), (0.38, 0.8, 0.34, "cresta"), (0.6, 0.82, 0.3), 0.3, 0.2, f, orla=("f0c040", 0.76), detras=cuernos, delante=g, brillos="ffd860")


# ---------------------------------------------------------------- 5. Año Nuevo chino
@nuevo("koi_fortuna")
def _():
    f = manchas((7, 8.5, 0.52, r("b01c24 d8302c f05a40")), (31, 5, 0.7, r("c8901c f0c040 ffe88a")))
    def moneda(l, F):
        x, y = int(F.px(0.5)), int(F.cy)
        l.disco(x, y, 3.6, "c8901c")
        l.disco(x, y, 2.7, "ffdc5a")
        l.rect(x - 1, y - 1, 2, 2, "a83028")
        l.punto(x - 1, y - 2, "fff4b0")
    return pez(50, 21, "carpa", r("e8d8c8 fff4e4 fffaf2 fff0dc"), r("c8901c f0c040 ffeea0"), ("velo", 0.44, 1.9), (0.26, 0.72, 0.5, "vela"), (0.58, 0.8, 0.42, "hilo"), 0.42, 0.24, f, 0.12, bigotes=2, orla=("d8302c", 0.8), delante=sobre_cuerpo(moneda), brillos="ffe27a")


@nuevo("koi_durazno")
def _():
    f = manchas((12, 8, 0.56, r("e0708c f493a8 ffbccc")))
    return pez(36, 14, "huso", r("f0d8dc fff2f0 fffafa ffe8ea"), r("e08ca4 f8b8c8 ffe4ea"), ("horquilla", 0.3, 1.3), (0.3, 0.62, 0.34, "alta"), (0.62, 0.8, 0.24), 0.24, 0.17, f, bigotes=2)


@nuevo("cabrita_nube")
def _():
    def lana(t, v, x, y):
        if t > 0.3:
            q = ruido(x, y, 5, 2.6)
            return "ffffff" if q > 0.52 else "e8e2f0" if q > 0.34 else "c8bedc"
    def cuerno(l, F):
        x, y = F.px(0.2), F.top(0.2)
        tubo(l, [(x + 1, y + 2, 2), (x + 3, y - 4, 1.8), (x + 8, y - 4, 1.4), (x + 8, y, 0.8)], r("9a6a28 d8a040 f4cc70 ffe8a0"), borde=False)
    return pez(36, 23, "globo", r("f4dcc4 fbe8d4 f4dcc4 e0bca0"), r("c8413a f0705c ffb494"), ("suave", 0.26, 0.8), (0.46, 0.8, 0.2, "cresta"), (0.6, 0.8, 0.18), 0.18, 0.17, lana, detras=cuerno)


# ---------------------------------------------------------------- 6. Correo y cartas de amor
@nuevo("sobre")
def _():
    def f(t, v, x, y):
        if t < 0.14:
            return
        q = abs(t - 0.57) / 0.43
        if abs((1 - q) * 0.6 - v + 0.02) < 0.07:
            return "b8a07c"
        if v < 0.06 or v > 0.92:
            return ("d84a4a", "fffaf0", "4a7ac0", "fffaf0")[int(x // 2) % 4]
    def sello(l, F):
        x, y = int(F.px(0.57)), int(F.cy + 2)
        l.disco(x, y, 2.6, "c02c3c")
        l.punto(x - 1, y - 1, "f48a8c")
    return pez(31, 18, "torpedo", r("fff6e0 fdf0d4 f2e0bc e0c89c"), r("3f6aa8 6a9ad8 b0d0f4"), ("horquilla", 0.28, 1), (0.4, 0.7, 0.2, "baja"), (0.6, 0.8, 0.18), 0.16, 0.15, f, delante=sello)


@nuevo("estampilla")
def _():
    def f(t, v, x, y):
        if 0.34 < t < 0.86:
            if 0.18 < v < 0.8:
                return "f6b04a" if v < 0.42 else "f8dc8c" if v < 0.5 else "3f9a9c" if t < 0.6 - (v - 0.5) * 0.3 or v > 0.66 else "2c7480"
    return pez(26, 14, "disco", r("f6f0e0 fffaf0 f0e4cc"), r("b85a4c e0806c ffc0a8"), ("suave", 0.26, 0.9), (0.32, 0.78, 0.22, "baja"), (0.4, 0.78, 0.2), 0, 0.15, f, branquia=False)


@nuevo("koi_carta")
def _():
    def corazones(l, F):
        for t, v, c in ((0.36, 0.36, "e0405c"), (0.56, 0.6, "f07a90"), (0.7, 0.3, "e0405c"), (0.86, 0.5, "f07a90")):
            x, y = int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)
            for j, q in enumerate((".#.#.", "#####", ".###.", "..#..")):
                for i, ch in enumerate(q):
                    if ch == "#":
                        l.punto(x - 2 + i, y - 2 + j, c if (i, j) != (1, 0) else "ffd0d8")
    return pez(46, 20, "carpa", r("f0ccc8 ffeae4 fff8f2 fff0ea"), r("d8607c f49ab0 ffdce4"), ("velo", 0.42, 1.8), (0.28, 0.72, 0.46, "alta"), (0.58, 0.8, 0.36, "hilo"), 0.36, 0.22, None, 0.1, bigotes=2, orla=("ffffff", 0.84), delante=sobre_cuerpo(corazones), brillos="ffb0c4")


# ---------------------------------------------------------------- 7. Faroles de papel
@nuevo("betta_farol")
def _():
    def costillas(t, v, x, y):
        if t > 0.26:
            if x % 5 == 0:
                return "a81c24"
            if abs(v - 0.5) < 0.2:
                return "ffd45c" if abs(v - 0.5) < 0.1 else "ff9a3c"
    def borla(l, F):
        x, y = int(F.px(0.6)), int(F.bot(0.6)) + 1
        l.rect(x - 2, y, 5, 2, "ffd45c")
        for i in (-1, 1):
            l.linea([(x + i, y + 2), (x + i * 2, y + 9)], "ffb02c")
    return pez(38, 19, "redondo", r("c82830 e8402c ff6a34 e8402c b81c28"), r("c8281e ff7a2c ffd45c"), ("luna", 0.72, 2.2), (0.3, 0.92, 0.7, "vela"), (0.42, 0.94, 0.6, "velo"), 0.3, 0.2, costillas, orla=("fff0a0", 0.84), delante=borla, brillos="ffe27a")


@nuevo("farol_conejo")
def _():
    def orejas(l, F):
        x, y = F.px(0.3), F.top(0.3)
        for d, k in ((0, -2), (6, 4)):
            tubo(l, [(x + d, y + 2, 2.4), (x + d + k, y - 5, 2.8), (x + d + k * 1.6, y - 12, 1.6)], r("d8a89c fff0e4 fffaf2 ffffff"), lambda u, v, s, t: "ff9ca8" if abs(v) < 0.4 and u > 0.2 else None)
    def costillas(t, v, x, y):
        if t > 0.24 and x % 6 == 0:
            return "f0b890"
        if t > 0.3 and abs(v - 0.55) < 0.22 and t < 0.75:
            return "ffe08c"
    return pez(32, 21, "globo", r("fff0e4 fffaf2 fff4d8 ffe8c4 f4cca4"), r("d8402c f4785c ffc0a0"), ("redonda", 0.2, 0.55), None, (0.6, 0.8, 0.18), 0.18, 0.17, costillas, ojo="e0405c", detras=orejas)


@nuevo("acertijo")
def _():
    def f(t, v, x, y):
        if 0.5 < t < 0.8 and 0.14 < v < 0.86:
            return "d83a34" if int(x) % 5 != 2 or int(y) % 2 else "ffe08c"
    return pez(30, 11, "torpedo", r("d8b878 f0dca4 fff2cc f4e0b0"), r("a83028 e0584a ffa890"), ("horquilla", 0.26, 1.2), (0.36, 0.6, 0.32, "alta"), (0.62, 0.8, 0.24), 0.22, 0.15, f)


# ---------------------------------------------------------------- 8. Tienda de discos
@nuevo("vinilo")
def _():
    def surcos(a, b):
        d = math.hypot(a, b)
        if d < 0.12:
            return "fff4d8"
        if d < 0.4:
            return "f06a3c" if d < 0.32 else "ffb45c"
        th = math.atan2(b, a)
        if 0.46 < d < 0.92 and (abs(th + 2.2) < 0.22 or abs(th - 0.94) < 0.22):
            return "7a7898"
        return "2a2638" if int(d * 17) % 2 else "3c3850"
    return raya(48, r("16121f 262234 34304a 464260 5c587c"), surcos, "3c3850", "ffb45c")


@nuevo("casete")
def _():
    def f(t, v, x, y):
        if 0.2 < t < 0.94:
            if 0.1 < v < 0.72 and t < 0.9:
                if v < 0.26:
                    return "f06a5c" if v < 0.2 else "f8c050"
                for c in (0.38, 0.72):
                    d = math.hypot((t - c) * 34, (v - 0.48) * 19)
                    if d < 2.8:
                        return "2a2638" if d > 1.2 else "ffffff"
                if 0.44 < t < 0.66 and 0.4 < v < 0.58:
                    return "5a4634"
                return "fff4dc"
            if v > 0.82 and 0.34 < t < 0.76:
                return "8ad0d0"
    return pez(34, 19, "torpedo", r("58b8b8 48a4a8 3c8c94 2c6c78"), r("2c6c78 58b8b8 a8ecdc"), ("suave", 0.24, 0.8), (0.4, 0.7, 0.16, "baja"), (0.5, 0.8, 0.16), 0.14, 0.13, f, branquia=False)


@nuevo("corchea")
def _():
    def nota(l, F):
        x, y = int(F.px(0.36)), int(F.top(0.36))
        l.rect(x, y - 8, 1, 9, "2a2638")
        l.rect(x + 1, y - 8, 3, 2, "2a2638")
        l.punto(x + 4, y - 6, "2a2638")
    return pez(26, 11, "huso", r("2a2638 3f3a58 54507a 6c68a0"), r("d8902c ffc05c ffe8a4"), ("horquilla", 0.3, 1.2), None, (0.6, 0.8, 0.3), 0.24, 0.17, linea("ffc05c", 0.42, 0.56, 0.26), detras=nota)


# ---------------------------------------------------------------- 9. Invernadero
@nuevo("helecho")
def _():
    def fronda(t, v, x, y):
        if t > 0.24:
            if abs(v - 0.48) < 0.06:
                return "e4f4a0"
            if int(x + abs(y) * 0.8) % 4 == 0:
                return "2c6a3c"
    return pez(38, 13, "huso", r("3f8a48 56a854 78c464 a4dc80"), r("2c6a3c 58a854 a8e07c"), ("lira", 0.34, 1.6), (0.26, 0.86, 0.5, "cresta"), (0.5, 0.86, 0.4, "larga"), 0.26, 0.17, fronda, orla=("c8f08c", 0.84))


@nuevo("monstera")
def _():
    def f(t, v, x, y):
        a, b = t - 0.2, v - 0.5
        if abs(b) < 0.04 and t > 0.2:
            return "b8e890"
        q = (t * 4.6 - abs(b) * 1.8) % 1
        if t > 0.32 and q < 0.14 and abs(b) > 0.08:
            return "8cd078"
        if t > 0.36 and 0.42 < q < 0.72 and 0.26 < abs(b) < 0.38:
            return "1c4a34"
    return pez(32, 31, "disco", r("4a9c58 3f8c50 347a48 2c6a40"), r("245a38 3f8c50 78c070"), ("abanico", 0.28, 0.62), (0.36, 0.86, 0.5, "hilo"), (0.36, 0.86, 0.5, "hilo"), 0.2, 0.17, f, orla=("b8e890", 0.86))


@nuevo("cactus_globo")
def _():
    def costillas(t, v, x, y):
        if t > 0.2:
            if x % 6 == 0:
                return "2f7a54"
            if x % 6 == 3 and int(y) % 3 == 0:
                return "fff8d8"
    def flor(l, F):
        x, y = int(F.px(0.42)), int(F.top(0.42))
        for a, b, c in ((-3, -1, "e85a8c"), (-2, -3, "ff8cb0"), (0, -4, "ffb4cc"), (2, -3, "ff8cb0"), (3, -1, "e85a8c")):
            l.rect(x + a, y + b, 2, 3, c)
        l.rect(x, y - 2, 2, 2, "ffe07a")
    return pez(28, 23, "globo", r("58b070 6cc47c 88d890 b0e8a8"), r("2f7a54 58b070 a8e8a0"), ("redonda", 0.2, 0.45), None, (0.6, 0.8, 0.16), 0, 0.17, costillas, delante=flor)


# ---------------------------------------------------------------- 10. Cerezos en flor
@nuevo("ranchu_sakura")
def _():
    def flores(l, F):
        for t, v in ((0.4, 0.28), (0.58, 0.55), (0.74, 0.32), (0.42, 0.76)):
            flor5(l, F.px(t), F.top(t) + (F.bot(t) - F.top(t)) * v, "f07a9c", "fff0a0", "d85a80")
        for t in (0.06, 0.12, 0.18, 0.24, 0.3):
            l.disco(F.px(t), F.top(t) + 2, 2.3, "f8a4b8")
            l.punto(F.px(t) - 1, F.top(t) + 1, "ffdce4")
        l.rect(int(F.px(0.14)), int(F.cy) - 2, 2, 2, "120c18")
        l.punto(F.px(0.14), int(F.cy) - 2, "ffffff")
    return pez(38, 27, "redondo", r("fbd4dc ffeaee fff8f8 ffeef0 f4c8d0"), r("e88ca8 fbbccc ffe8ee"), ("abanico", 0.4, 1.15), None, (0.66, 0.86, 0.26), 0.26, 0.19, None, 0.08, orla=("ffffff", 0.84), delante=sobre_cuerpo(flores), brillos="ffc4d4")


@nuevo("petalo")
def _():
    return pez(22, 9, "huso", r("f08cac f8b0c4 ffd4de ffeef2"), r("e8789c fbb4c8 ffe0e8"), ("lira", 0.34, 1.2), (0.5, 0.7, 0.36, "punta"), (0.56, 0.8, 0.3), 0.18, 0.18, linea("ffffff", 0.3, 0.45, 0.28))


@nuevo("dango")
def _():
    l = Lienzo(54, 28)
    l.linea([(4, 14), (48, 14)], "c89454", 2)
    l.linea([(4, 14), (48, 14)], "e8bc7c")
    for x, R in ((37, r("5c8a48 88b864 a8d480 cceca8")), (26, r("c8b8a8 f0e8dc fffaf4 ffffff")), (15, r("d0688c f090ac ffb4c8 ffd8e2"))):
        elipse(l, x, 14, 7, 7, R)
    aleta(l, [(42, 13), (50, 6), (51, 13), (49, 15), (51, 22), (42, 16)], (41, 14), r("5c8a48 88b864 cceca8"))
    aleta(l, [(22, 8), (27, 3), (31, 5), (31, 8)], (26, 9), r("d0688c f090ac ffb4c8"))
    aleta(l, [(17, 17), (24, 18), (22, 22), (18, 20)], (17, 17), r("d0688c f090ac ffd8e2"))
    l.rect(11, 12, 2, 2, "120c18")
    l.punto(11, 12, "ffffff")
    l.rect(12, 16, 2, 1, "e0507c")
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- 11. Día de lluvia
@nuevo("charquito")
def _():
    def ondas(t, v, x, y):
        d = math.hypot((t - 0.55) * 26, (v - 0.5) * 11)
        if t > 0.24 and int(d) in (3, 7):
            return "e4f8ff"
    return pez(27, 11, "huso", r("4a7ca8 6ca4cc 94c8e4 c4e8f4"), r("3f6c98 78b0d8 c8ecfc"), ("suave", 0.28, 1.1), (0.36, 0.66, 0.34, "alta"), (0.6, 0.8, 0.26), 0.22, 0.16, ondas)


@nuevo("rana_impermeable")
def _():
    V = r("3f7a44 5ca454 7cc468 a4dc84 d0f0a8")
    def cara(l, x, y):
        elipse(l, x - 6, y - 1, 9.5, 7, V)
        for a in (-9, 1):
            elipse(l, x + a, y - 8, 3.4, 3.4, V, borde=False)
            l.rect(int(x + a) - 1, int(y - 9), 2, 2, "120c18")
            l.punto(x + a - 1, y - 9, "ffffff")
        for i in range(8):
            l.punto(x - 12 + i, y + 1 + (1 if 1 < i < 6 else 0), V[0])
        l.rect(int(x - 13), int(y + 3), 2, 1, "f48c8c")
        for k in (4, 9):
            l.rect(int(x + 5), int(y + k), 2, 2, "8a5410")
        l.linea([(x + 4, y - 7), (x + 4, y + 12)], "b87814")
    return rana(38, r("b87814 e8a820 ffcc40 ffe070 fff0a8"), r("ffcc40 e8a820"), None, cara)


@nuevo("tras_la_lluvia")
def _():
    A = ("f05a5a", "f89a48", "ffdc5c", "78d078", "58b4f0", "9c7ce8")
    def f(t, v, x, y):
        if t > 0.22:
            q = (v - 0.08 + math.sin(t * 3) * 0.05) / 0.78
            if 0 <= q < 1:
                return A[int(q * 6)]
    return pez(42, 21, "jorobado", r("8fb4d4 b4d4ec d8ecf8 f0faff"), r("78a4d4 b4d8f4 ecfaff"), ("horquilla", 0.3, 1.2), (0.36, 0.84, 0.36, "vela"), (0.46, 0.86, 0.32, "larga"), 0.26, 0.18, f, orla=("ffffff", 0.82), brillos="fff0a0")


# ---------------------------------------------------------------- 12. Estudio de pintura
@nuevo("betta_acuarela")
def _():
    A = [r("4a78d0 78a8f0 b4d4ff"), r("b04ac0 d880e0 f4c0f4"), r("e8508c ff8cb0 ffc8d8"), r("f09a3c ffc870 ffe8b4")]
    def agua(d, a, x, y):
        q = ruido(x, y, 9, 9) * 0.55 + d * 0.62
        k = min(3, int(q * 3.6))
        return A[k][2 if ruido(x, y, 3, 3) > 0.62 else 1 if int(a * 9) % 2 else 0]
    return pez(36, 15, "torpedo", r("3458b0 4a78d0 6c9ce8 a4c8f8"), r("4a78d0 78a8f0 b4d4ff"), ("luna", 0.86, 2.9), (0.26, 0.94, 1.1, "vela"), (0.36, 0.96, 1.0, "velo"), 0.6, 0.2, manchas((4, 5, 0.6, r("b04ac0 d880e0 f4c0f4"))), marca_aleta=agua, brillos="ffc8f0")


@nuevo("paleta")
def _():
    C = ((0.44, 0.2, "e84a4a"), (0.64, 0.18, "f8b83c"), (0.8, 0.36, "f8ec70"), (0.78, 0.64, "58b868"), (0.58, 0.8, "4a88d8"), (0.38, 0.76, "9c5cc8"))
    def f(t, v, x, y):
        for a, b, c in C:
            d = math.hypot((t - a) * 32, (v - b) * 25)
            if d < 2.7:
                return "ffffff" if d < 1 and x % 2 else c
        if math.hypot((t - 0.56) * 32, (v - 0.5) * 25) < 2.4:
            return "6a4024"
    return pez(32, 25, "disco", r("e8b878 e0a864 d09450 b87c3c"), r("8a5428 c08444 ecc080"), ("suave", 0.24, 0.6), (0.34, 0.86, 0.2, "baja"), (0.36, 0.86, 0.18), 0, 0.12, f, branquia=False)


@nuevo("crayon")
def _():
    def f(t, v, x, y):
        if t < 0.2:
            return "2f9a78" if v > 0.6 else "58c89c"
        if 0.3 < t < 0.38 or 0.84 < t < 0.92:
            return "1c4a48"
        if 0.46 < t < 0.76 and abs(v - 0.5) < 0.16:
            return "1c4a48" if int(x) % 4 != 3 else None
    return pez(33, 9, "torpedo", r("78e0b4 58c89c 3cac84 2f9a78"), r("247a60 48b890 a0f0cc"), ("suave", 0.2, 1.1), (0.46, 0.7, 0.3, "baja"), (0.56, 0.76, 0.26), 0.18, 0.12, f, branquia=False)


# ---------------------------------------------------------------- 13. Cosecha de té Longjing
@nuevo("carpa_jade")
def _():
    f = junta(manchas((21, 6, 0.58, r("3f8464 5cac84 8cd4a8"))), linea("e0c468", 0.44, 0.52, 0.28))
    return pez(42, 17, "carpa", r("6aa884 90c8a4 b8e4c4 e0f8e0"), r("4a8c6c 88c8a0 d0f4d8"), ("horquilla", 0.28, 1.2), (0.28, 0.7, 0.36, "alta"), (0.62, 0.8, 0.26), 0.26, 0.17, f, 0.25, bigotes=2, orla=("e0c468", 0.86))


@nuevo("tetera")
def _():
    def asa(l, F):
        x, y = F.px(0.5), F.top(0.5)
        for a, b in zip([(-7, 2), (-7, -6), (0, -10), (7, -6)], [(-7, -6), (0, -10), (7, -6), (7, 2)]):
            l.linea([(x + a[0], y + a[1]), (x + b[0], y + b[1])], "8a5a28", 2)
    def tapa(l, F):
        x, y = int(F.px(0.5)), int(F.top(0.5))
        l.rect(x - 6, y - 1, 12, 2, "6a3424")
        l.rect(x - 6, y - 1, 11, 1, "dc9470")
        elipse(l, x, y - 3, 2.6, 2.2, r("6a3424 98503a b86848 dc9470"), borde=False)
    def f(t, v, x, y):
        if 0.4 < t < 0.76 and 0.34 < v < 0.68:
            a, b = int(x) % 6, int(y + 40) % 5
            return "a8d884" if (a, b) in ((2, 1), (3, 1), (1, 2), (2, 2), (3, 2), (1, 3), (2, 3)) else None
    l = pez(32, 21, "globo", r("c87c58 b86848 a45a40 884632"), r("6a3424 a45a40 dc9470"), ("doble", 0.34, 0.9), None, (0.6, 0.8, 0.14), 0.14, 0, f, detras=asa, delante=tapa)
    return l


@nuevo("rocio")
def _():
    return pez(21, 8, "huso", r("6ca868 94cc84 c4e8b0 f0fce0"), r("5c9858 a0d490 e4f8cc"), ("horquilla", 0.28, 1.2), (0.46, 0.68, 0.36, "punta"), (0.58, 0.8, 0.28), 0.2, 0.16, motas("ffffff", 4, 0.26, 0.2, 0.8, 2, "6cc4d8"))


# ---------------------------------------------------------------- 14. Picnic
@nuevo("sandia_pez")
def _():
    def f(t, v, x, y):
        if v > 0.86:
            return "2f7a44" if int(x) % 4 else "78c468"
        if v > 0.76:
            return "e8f8d0"
        if t > 0.26 and v < 0.66 and (int(x) + int(y) * 2) % 7 == 0 and int(y) % 3 == 0:
            return "2a1a24"
    return pez(32, 20, "redondo", r("f06a6c f05a60 e84c58 e84c58 d83c4c"), r("2f7a44 58ac5c a8e08c"), ("abanico", 0.28, 0.9), (0.34, 0.76, 0.26, "alta"), (0.62, 0.82, 0.18), 0.18, 0.15, f)


@nuevo("mantel")
def _():
    def f(t, v, x, y):
        if t > 0.24:
            a, b = int(x) // 3 % 2, int(y + 60) // 3 % 2
            return "d83a44" if a and b else "f4989c" if a or b else "fffaf4"
    return pez(31, 28, "disco", r("fffaf4 fff0ea f8dcd8"), r("b82c38 e05a60 ffb8b8"), ("suave", 0.24, 0.55), (0.3, 0.88, 0.22, "baja"), (0.36, 0.88, 0.2, "larga"), 0.16, 0.14, f, orla=("fffaf4", 0.88))


@nuevo("limonada")
def _():
    def f(t, v, x, y):
        d = math.hypot((t - 0.55) * 25, (v - 0.5) * 12)
        a = math.atan2((v - 0.5) * 12, (t - 0.55) * 25)
        if d < 4.4:
            return "fffce0" if d > 3.5 or d < 0.8 or int(a * 1.27 * 2 + 20) % 2 == 0 else "ffe45c"
    return pez(25, 13, "redondo", r("f0c830 f8dc4c fcec88 fff8c0"), r("88b83c b8dc60 e8f8a4"), ("horquilla", 0.28, 1), (0.4, 0.66, 0.28, "alta"), (0.6, 0.8, 0.22), 0.18, 0.16, f)


# ---------------------------------------------------------------- 15. Patio en Barichara
@nuevo("adobe")
def _():
    def f(t, v, x, y):
        fila = int(y + 40) // 4
        if t > 0.26 and (int(y + 40) % 4 == 0 or (int(x) + fila % 2 * 4) % 8 == 0):
            return "8a4a2c"
    return pez(34, 14, "chupador", r("c87848 d88c58 e4a470 f0c494"), r("8a4a2c c07044 eca878"), ("suave", 0.28, 1), (0.34, 0.62, 0.5, "alta"), (0.68, 0.8, 0.2), 0.26, 0.24, f, bigotes=2)


@nuevo("teja")
def _():
    def f(t, v, x, y):
        if t > 0.24:
            fila = int(y + 40) // 4
            q = (int(x) + fila % 2 * 3) % 6
            k = int(y + 40) % 4
            if k == 3 and 1 <= q <= 4 or k == 2 and q in (0, 5):
                return "7a2c1c"
            if k == 0 and q in (2, 3):
                return "f0946c"
    return pez(36, 18, "carpa", r("d0603c c85434 b84830 a03c28"), r("7a2c1c b84c30 e88460"), ("abanico", 0.28, 1.1), (0.3, 0.74, 0.3, "baja"), (0.62, 0.8, 0.22), 0.22, 0.16, f)


@nuevo("culona")
def _():
    def patas(l, F):
        for t, d in ((0.3, -4), (0.38, 1), (0.46, 5)):
            x, y = int(F.px(t)), int(F.bot(t))
            l.linea([(x, y - 2), (x + d, y + 3), (x + d - 2, y + 7)], "5a2418")
        x, y = int(F.px(0.08)), int(F.top(0.08))
        l.linea([(x, y), (x - 2, y - 6), (x - 7, y - 7)], "5a2418")
        l.linea([(x + 3, y), (x + 2, y - 7), (x - 2, y - 10)], "5a2418")
        aleta(l, [(F.px(0.34), F.top(0.34) + 2), (F.px(0.5), F.top(0.3) - 9), (F.px(0.86), F.top(0.4) - 6), (F.px(0.6), F.top(0.5) + 2)], (F.px(0.36), F.cy), r("c8a878 ecd4a4 fff4d8"), 9)
    l = pez(38, 19, "globo", r("c05c38 a84830 8c3828 702c20"), r("7a3420 b05c38 e4a070"), ("suave", 0.2, 0.6), None, None, 0, 0, lambda t, v, x, y: "5a2418" if 0.27 < t < 0.33 else "e08858" if v < 0.24 and 0.44 < t < 0.68 else "5a2418" if t > 0.36 and int(x) % 7 == 0 else None, detras=patas, branquia=False)
    return l


# ---------------------------------------------------------------- 16. Abejas y miel
@nuevo("gurami_miel")
def _():
    return pez(30, 16, "disco", r("e8962c f4ac3c fcc45c ffe098"), r("c87418 f4a83c ffdc84"), ("suave", 0.26, 0.9), (0.4, 0.9, 0.34, "hilo"), (0.34, 0.92, 0.32, "larga"), 0, 0.15, junta(cabeza("8a4a24", 0.2, 1, "6a3418"), linea("fff0b4", 0.2, 0.28, 0.4, 0.8)), orla=("fff0b4", 0.86), ojo="fff0b4")


@nuevo("abejorro")
def _():
    def alas(l, F):
        for d in (0, 7):
            aleta(l, [(F.px(0.4) + d, F.top(0.4) + 2), (F.px(0.36) + d, F.top(0.4) - 6), (F.px(0.5) + d, F.top(0.4) - 11), (F.px(0.62) + d, F.top(0.4) - 6), (F.px(0.56) + d, F.top(0.5) + 2)], (F.px(0.44) + d, F.cy), r("a8d0e8 d4ecf8 ffffff"), 8)
    return pez(31, 19, "globo", r("f8b830 fcc848 ffdc70 fff0b0"), r("3a2c34 5a4448 8c7468"), ("suave", 0.22, 0.6), None, (0.62, 0.8, 0.18), 0.16, 0.15, barras("2a1c28", (0.36, 0.56, 0.76), 0.07, "3f2c38"), detras=alas)


@nuevo("abeja_reina")
def _():
    def panal(t, v, x, y):
        if t > 0.22:
            fila = int(y + 60) // 4
            q = (int(x) + fila % 2 * 3) % 6
            k = int(y + 60) % 4
            if k == 0 and 1 <= q <= 4 or q == 0:
                return "b86c14"
            if ruido(x // 6, fila, 2, 1.3) > 0.62:
                return "fff0a8"
    def corona(l, F):
        x, y = int(F.px(0.2)), int(F.top(0.2))
        for i, h in enumerate((3, 2, 5, 2, 3)):
            l.rect(x - 4 + i * 2, y - h, 2, h + 1, "f8d040" if i % 2 == 0 else "d8a020")
        l.rect(x - 4, y, 10, 2, "d8a020")
        l.rect(x, y, 2, 1, "e8507c")
    return pez(36, 31, "disco", r("fcc848 f8b830 f0a428 d88a1c"), r("8a4a14 d8902c ffd070"), ("abanico", 0.32, 0.8), (0.32, 0.9, 0.3, "vela"), (0.36, 0.9, 0.28, "larga"), 0.22, 0.17, panal, orla=("fff0a8", 0.84), delante=corona, brillos="ffe88c")


# ---------------------------------------------------------------- 17. Canal de Wuzhen
@nuevo("koi_tinta")
def _():
    T = r("1c2434 34425a 5c6c88")
    f = manchas((17, 9, 0.5, r("8894a8 a8b4c4 c8d0dc")), (17, 9, 0.6, T))
    def sello(l, F):
        x, y = int(F.px(0.74)), int(F.top(0.74) + 3)
        l.rect(x, y, 4, 4, "c8302c")
        l.punto(x + 1, y + 1, "ffd8d0")
        l.punto(x + 2, y + 2, "ffd8d0")
    def pincel(d, a, x, y):
        return "34425a" if d > 0.6 + 0.3 * ruido(x, y, 8, 3) else "8894a8" if int(a * 12) % 3 == 0 else None
    return pez(48, 19, "carpa", r("d0d4dc eceef0 fafaf8 f0f0ee"), r("a8b4c4 d4dae2 f4f6f8"), ("velo", 0.46, 2), (0.28, 0.72, 0.52, "vela"), (0.58, 0.8, 0.44, "hilo"), 0.44, 0.24, f, bigotes=2, marca_aleta=pincel, delante=sobre_cuerpo(sello), brillos="c8d4e4")


@nuevo("seda")
def _():
    def f(t, v, x, y):
        if t > 0.12:
            if abs(v - 0.5 - 0.22 * math.sin(x * 0.5)) < 0.12:
                return "ffe4c0"
            if v > 0.8:
                return "e8b858"
    l = Lienzo(74, 34)
    pts = [(12, 17, 4.2), (24, 11, 4.6), (36, 18, 4.4), (48, 23, 3.6), (58, 16, 2.4), (66, 13, 1.2)]
    tubo(l, [(x, y - 3, q) for x, y, q in pts[:-1]], r("d8688c f0a0b4 ffc8d4 ffe4ea"), borde=False)
    tubo(l, pts, r("a83c64 d05c84 e880a0 f8acc0"), lambda u, v, s, t: "ffe8c8" if abs(v - 0.45 * math.sin(s * 0.55)) < 0.2 and u > 0.12 else "e8b858" if v > 0.62 else None)
    aleta(l, [(62, 14), (71, 6), (71, 13), (69, 16), (71, 22), (62, 16)], (61, 15), r("d05c84 f0a0b4 ffe4ea"))
    aleta(l, [(17, 18), (25, 19), (22, 24)], (17, 18), r("d8688c f0a0b4 ffe4ea"))
    l.rect(11, 15, 3, 3, "ffe4a0")
    l.rect(12, 16, 1, 1, "120c18")
    l.contorno(X)
    return recortar(l)


@nuevo("gobio_canal")
def _():
    return pez(29, 9, "bagre", r("5c6c78 788c98 a0b0b4 d0d8d4"), r("54646c 8ca0a8 c8d4d4"), ("horquilla", 0.24, 1.2), (0.34, 0.54, 0.44, "alta"), (0.64, 0.78, 0.26), 0.22, 0.17, barras("46545e", (0.34, 0.5, 0.66, 0.82), 0.035), bigotes=2)


# ---------------------------------------------------------------- 18. Huerta
@nuevo("rabano")
def _():
    def hojas(l, F):
        x, y = F.px(0.98), F.cy
        for a, b, L in ((13, -8, 1), (15, 0, 1), (12, 8, 1)):
            tubo(l, [(x - 2, y, 1), (x + a * 0.6, y + b * 0.7, 3), (x + a, y + b, 1.4)], r("2f7a3c 4c9c4c 78c464 a8e084"))
    return pez(26, 18, "redondo", r("e0406c e84c78 f06c90 fbd4dc ffffff"), r("a82850 e0587c ffb0c0"), ("punta", 0.12, 0.2), (0.4, 0.66, 0.2, "alta"), (0.6, 0.8, 0.18), 0.16, 0.17, None, detras=hojas)


@nuevo("zanahoria")
def _():
    def hojas(l, F):
        x, y = F.px(0.98), F.cy
        for a, b in ((10, -9), (15, -3), (15, 4), (10, 9)):
            tubo(l, [(x - 2, y, 1), (x + a * 0.55, y + b * 0.6, 2.2), (x + a, y + b, 1)], r("2f7a3c 4c9c4c 78c464 a8e084"))
    return pez(36, 12, "torpedo", r("f8a048 f48c30 e87a24 cc6018"), r("b85414 f08c34 ffc07c"), ("punta", 0.08, 0.3), (0.36, 0.6, 0.34, "alta"), (0.6, 0.78, 0.26), 0.22, 0.14, lambda t, v, x, y: "c05c18" if t > 0.26 and int(x) % 6 == 0 and (v < 0.3 or v > 0.75) else None, detras=hojas)


@nuevo("berenjena")
def _():
    def caliz(l, F):
        x = F.px(0.9)
        for a, b in ((-6, -5), (-7, 0), (-6, 5)):
            tubo(l, [(x + 3, F.cy, 2), (x + a, F.cy + b, 1)], r("2f6a34 4c9448 74b85c 9cd87c"), borde=False)
        l.linea([(x + 2, F.cy), (x + 7, F.cy - 5)], "4c9448", 2)
    return pez(35, 21, "globo", r("7c4aa8 643890 502c78 3c2060"), r("3c2060 7c4aa8 b888dc"), ("abanico", 0.26, 0.7), (0.4, 0.66, 0.24, "baja"), (0.6, 0.8, 0.2), 0.18, 0.17, linea("c8a4ec", 0.14, 0.26, 0.34, 0.66), delante=caliz)


# ---------------------------------------------------------------- 19. Relojería antigua
@nuevo("engranaje")
def _():
    def f(t, v, x, y):
        for a, b, q in ((0.44, 0.5, 5.4), (0.72, 0.48, 3.6)):
            dx, dy = (t - a) * 42, (v - b) * 21
            d = math.hypot(dx, dy)
            th = math.atan2(dy, dx)
            if d < 1.3:
                return "3a2a24"
            if d < q - 1.4:
                return "ffe49c" if d > q - 2.6 else "d8a040"
            if d < q and int(th * 8 / math.pi + 32) % 2:
                return "ffe49c"
        if t > 0.24 and (v < 0.09 or v > 0.9):
            return "8a5a28" if int(x) % 4 else "ffe49c"
    def llave(l, F):
        x, y = int(F.px(0.52)), int(F.top(0.52))
        l.rect(x, y - 5, 2, 5, "8a5a28")
        for s in (-3, 3):
            l.disco(x + 0.5 + s, y - 7, 2.3, "e8b450")
            l.punto(x + 0.5 + s, y - 7, "5a3a20")
    return pez(42, 21, "huso", r("a87844 94683c 805834 6a462c"), r("7a5024 c08c3c f4cc70"), ("abanico", 0.3, 1.1), (0.62, 0.84, 0.26, "baja"), (0.62, 0.82, 0.24), 0.24, 0.16, f, ojo="8cf0e0", orla=("ffe49c", 0.86), delante=llave, brillos="ffe49c")


@nuevo("reloj_bolsillo")
def _():
    def f(t, v, x, y):
        dx, dy = (t - 0.56) * 32, (v - 0.5) * 27
        d = math.hypot(dx, dy)
        if d < 9.4:
            if d > 8.4:
                return "8a5a28"
            if (abs(dx) < 0.8 and -6.5 < dy < 0.5) or (abs(dy - dx * 0.5) < 0.7 and 0 < dx < 5):
                return "2a2030"
            th = (math.atan2(dy, dx) * 6 / math.pi + 12) % 1
            if d > 6.6 and (th < 0.16 or th > 0.84):
                return "8a5a28"
            return "fffaf0"
    return pez(32, 27, "disco", r("f4cc70 e8b450 d09838 b07c28"), r("8a5a28 d09838 ffe49c"), ("suave", 0.26, 0.6), (0.4, 0.8, 0.18, "baja"), (0.4, 0.8, 0.16), 0, 0.12, f, branquia=False)


@nuevo("cuerdita")
def _():
    def llave(l, F):
        x, y = int(F.px(0.5)), int(F.top(0.5))
        l.rect(x, y - 4, 1, 4, "7a7c8c")
        l.rect(x - 2, y - 7, 5, 3, "c8ccd8")
        l.punto(x, y - 6, "5a5c6c")
    return pez(27, 10, "huso", r("5c90a8 80b4c4 a8d4dc d8f0f0"), r("c8483c f07c60 ffbc9c"), ("horquilla", 0.26, 1.1), None, (0.6, 0.78, 0.26), 0.22, 0.16, lambda t, v, x, y: "46748c" if t > 0.28 and int(x) % 6 == 0 else None, delante=llave)


# ---------------------------------------------------------------- 20. Selva del Amazonas
@nuevo("delfin_rosado")
def _():
    return delfin(56, r("a84c6c d8809c f0a4b8 fcc4d0 ffe4ea"), ("ffe4e4", "f8ccd0"), "ffc4d8")


@nuevo("jaguar")
def _():
    def f(t, v, x, y):
        if t > 0.2 and v < 0.76:
            fila = int(y + 40) // 5
            a, b = (int(x) + fila % 2 * 3) % 7, int(y + 40) % 5
            if (a, b) in ((0, 1), (0, 2), (1, 0), (2, 0), (3, 1), (3, 2), (2, 3)):
                return "3a2018"
            if (a, b) in ((1, 1), (2, 1), (1, 2), (2, 2)):
                return "c87c28"
    return pez(50, 17, "bagre", r("e0982c f0b040 f8c860 ffe8b4 fffaec"), r("8a5418 d8942c ffd078"), ("horquilla", 0.24, 1.3), (0.3, 0.44, 0.52, "alta"), (0.66, 0.8, 0.3), 0.28, 0.18, f, bigotes=4, ojo="b8e070")


@nuevo("rana_dardo")
def _():
    return rana(30, r("1c3a8c 2c5cc8 4484f0 7cb4ff c0e0ff"), r("2c5cc8 1c3a8c"), lambda a, b, t: "14182c" if ruido(a * 10 + 20, b * 8 + 20, 4, 2.6) > 0.56 else None)


# ---------------------------------------------------------------- 21. Casa del árbol
@nuevo("bellota")
def _():
    def f(t, v, x, y):
        if t > 0.66:
            return "6a4424" if (int(x) + int(y)) % 3 == 0 else "8a5c30" if v < 0.6 else "5a3820"
        if v < 0.3 and t > 0.26:
            return "f4c884"
    return pez(27, 15, "redondo", r("d89850 cc8840 b87430 9c5c24"), r("4c7a34 78a84c b0d878"), ("suave", 0.28, 0.9), (0.36, 0.6, 0.24, "alta"), (0.5, 0.66, 0.2), 0.18, 0.17, f)


@nuevo("buho")
def _():
    def f(t, v, x, y):
        if t > 0.42 and int(y) % 3 == 0 and int(x + (int(y) // 3 % 2) * 2) % 4 < 2:
            return "f0dcb4"
    def ojos(l, F):
        x, y = F.px(0.24), F.cy - 3
        for d in (-4, 5):
            l.disco(x + d, y, 4.2, "fff0c8")
            l.disco(x + d, y, 3, "f4b030")
            l.disco(x + d, y, 1.6, "120c18")
            l.punto(x + d - 1, y - 1, "ffffff")
        l.rect(int(x), int(y + 3), 2, 3, "e08830")
    def orejas(l, F):
        for t, d in ((0.12, -3), (0.44, 2)):
            x, y = F.px(t), F.top(t)
            aleta(l, [(x - 3, y + 4), (x + d, y - 6), (x + 5, y + 3)], (x, y + 3), r("5a3c28 7c5838 a07848"))
    return pez(33, 23, "globo", r("a07848 8c6840 7c5838 68482c"), r("5a3c28 8c6840 c8a070"), ("abanico", 0.26, 0.7), None, (0.6, 0.8, 0.18), 0.16, 0.24, f, detras=orejas, delante=ojos, branquia=False)


@nuevo("ajolote_musgo")
def _():
    l = ajolote(50, r("4c7848 78a868 a0cc84 c4e8a4 e8fcd0"), r("8a3c5c d0648c f494b4 ffc8d8"))
    for x, y in ((25, 13), (32, 15), (37, 18), (28, 18)):
        if l.hay(x, y):
            flor5(l, x, y, "ffffff", "ffd85c")
    m = Lienzo(l.w + 8, l.h + 8)
    m.pegar(l, 4, 4)
    destellos(m, "d8f8a0")
    return recortar(m)


# ---------------------------------------------------------------- 22. Botes de dragón
@nuevo("carpa_dragon")
def _():
    def cuernos(l, F):
        x, y = F.px(0.16), F.top(0.16)
        for d in (0, 6):
            tubo(l, [(x + d, y + 2, 1.5), (x + d + 3, y - 5, 1.3), (x + d + 8, y - 8, 0.8)], r("b8801c e8b83c ffe08c fff4c0"), borde=False)
            l.linea([(x + d + 3, y - 5), (x + d + 1, y - 9)], "e8b83c")
        for a, b in ((8, 1), (11, 5), (12, 9)):
            aleta(l, [(x + a - 4, y + b), (x + a + 6, y + b - 4), (x + a + 2, y + b + 4)], (x + a - 4, y + b), r("c8302c f0603c ffb05c"))
    def f(t, v, x, y):
        if t > 0.28 and v < 0.74:
            fila = int(y + 40) // 3
            q = (int(x) + fila % 2 * 2) % 4
            k = int(y + 40) % 3
            if k == 2 and q in (1, 2) or k == 1 and q in (0, 3):
                return "1c6a60"
            if k == 0 and q in (1, 2):
                return "8cf0c8"
        if t > 0.2 and v >= 0.74 and int(x) % 4 == 0:
            return "d8a838"
    return pez(54, 20, "torpedo", r("2c8c7c 3cac94 58c8a8 f4dc88 fff0b8"), r("b8281e f0582c ffb050"), ("velo", 0.4, 1.9), (0.24, 0.9, 0.44, "cresta"), (0.58, 0.84, 0.36, "hilo"), 0.36, 0.22, f, bigotes=2, orla=("ffe08c", 0.84), delante=cuernos, brillos="ffe08c")


@nuevo("junco")
def _():
    return pez(33, 7, "aguja", r("5c8c4c 84b464 b4d88c e4f4c0"), r("6a5a2c a89048 dcc880"), ("horquilla", 0.2, 1.5), (0.62, 0.8, 0.5, "triangulo"), (0.66, 0.84, 0.4), 0.24, 0.1, barras("4c7a3c", (0.36, 0.52, 0.68, 0.84), 0.025), branquia=False)


@nuevo("cinco_hilos")
def _():
    A = ("d83a3c", "f4c43c", "f8f8f0", "3f8c58", "2f5ca8")
    def f(t, v, x, y):
        if t > 0.24:
            return A[int((x + y * 0.8 + 50) // 2) % 5]
    return pez(34, 12, "huso", r("e4dcd0 fffaf0 f4ece0"), r("b82c30 e85c50 ffb098"), ("lira", 0.36, 1.5), (0.36, 0.66, 0.3, "alta"), (0.62, 0.8, 0.24), 0.2, 0.15, f)


# ---------------------------------------------------------------- 23. Botica de hierbas
@nuevo("ginseng")
def _():
    l = Lienzo(64, 38)
    R = r("9a6c3c d0a068 e8c48c f8e0b4 fff4d8")
    for p in ([(44, 18, 2.4), (52, 11, 1.4), (59, 10, 0.7)], [(44, 20, 2.6), (53, 21, 1.5), (61, 25, 0.7)], [(38, 23, 1.8), (43, 29, 1.2), (48, 32, 0.6)], [(26, 23, 1.6), (29, 29, 1), (27, 33, 0.6)]):
        tubo(l, p, R, borde=False)
    tubo(l, [(12, 19, 5), (22, 18, 7), (34, 19, 5.6), (46, 19, 3)], R, lambda u, v, s, t: "c09058" if int(s) % 6 == 0 and u > 0.24 else None)
    for a, b in ((-5, -7), (0, -9), (6, -6)):
        tubo(l, [(20, 12, 1), (20 + a * 0.6, 12 + b * 0.6, 2.2), (20 + a, 12 + b, 0.8)], r("2f6a34 4c9448 78c060 a8e08c"), borde=False)
    l.rect(19, 9, 2, 2, "e03c3c")
    l.rect(23, 7, 2, 2, "e03c3c")
    l.rect(11, 17, 2, 2, "120c18")
    l.punto(11, 17, "ffffff")
    l.rect(8, 21, 3, 1, "9a6c3c")
    l.contorno(X)
    return recortar(l)


@nuevo("goji")
def _():
    return pez(24, 9, "huso", r("c8302c e84838 f87450 ffa87c"), r("3f7a3c 6cb054 b0e084"), ("horquilla", 0.3, 1.2), (0.42, 0.64, 0.38, "alta"), (0.58, 0.8, 0.28), 0.22, 0.17, linea("ffd0b0", 0.24, 0.36, 0.3, 0.8))


@nuevo("crisantemo")
def _():
    def f(t, v, x, y):
        if t > 0.26:
            fila = int(y + 40) // 3
            q = (int(x) + fila % 2 * 2) % 4
            if int(y + 40) % 3 == 2 and q in (0, 1):
                return "e0981c"
    return pez(31, 21, "redondo", r("f8c83c fcd85c ffe88c fff8d0"), r("d88c1c fcc848 fff0a0"), ("abanico", 0.46, 1.4), (0.3, 0.74, 0.46, "cresta"), (0.62, 0.84, 0.28), 0.26, 0.18, f, orla=("fffae0", 0.8))


# ---------------------------------------------------------------- 24. Heladería
@nuevo("paleta_fresa")
def _():
    def palo(l, F):
        x, y = int(F.px(0.98)), int(F.cy)
        l.rect(x - 2, y - 2, 12, 4, "c89454")
        l.rect(x - 2, y - 2, 12, 2, "ecc48c")
        aleta(l, [(x + 5, y - 2), (x + 13, y - 8), (x + 12, y), (x + 13, y + 8), (x + 5, y + 2)], (x + 4, y), r("d8587c f88ca8 ffc8d4"))
    def f(t, v, x, y):
        if t > 0.62 + 0.05 * math.sin(y * 1.2):
            return "fff0d8" if v < 0.7 else "e8d0b0"
        if t > 0.28 and (abs(v - 0.34) < 0.06 or abs(v - 0.68) < 0.06):
            return "d8587c"
    return pez(31, 16, "torpedo", r("ffa8bc f88ca8 f07c9c e0648c"), r("d8587c f88ca8 ffc8d4"), ("punta", 0.06, 0.2), (0.4, 0.66, 0.24, "alta"), (0.5, 0.7, 0.2), 0.16, 0.14, f, detras=palo)


@nuevo("napolitano")
def _():
    A = (("8a5438", "6c3c28"), ("fff4d8", "e8d4ac"), ("f8a0b4", "e07c98"))
    def f(t, v, x, y):
        if t > 0.24:
            return A[min(2, int((t - 0.24) / 0.255))][1 if v > 0.72 else 0]
    return pez(28, 14, "redondo", r("a46c4c 8a5438 6c3c28"), r("d89c5c f0c484 ffe8bc"), ("abanico", 0.28, 1), (0.36, 0.68, 0.26, "alta"), (0.6, 0.8, 0.22), 0.2, 0.16, f)


@nuevo("copa_cereza")
def _():
    def crema(l, F):
        x, y = F.px(0.46), F.top(0.46)
        for a, b, q in ((-8, 2, 4), (0, 1, 5), (8, 2, 4), (-4, -3, 4), (4, -3, 4), (0, -7, 3)):
            elipse(l, x + a, y + b, q, q * 0.85, r("d8c4d0 f4e8ec fffaf8 ffffff"), borde=False)
        for a, b, c in ((-6, 0, "58c4e0"), (3, -4, "f8b83c"), (7, 1, "8cd870"), (-2, 1, "f07c9c")):
            l.rect(int(x + a), int(y + b), 2, 1, c)
        elipse(l, x, y - 11, 3.2, 3, r("8c1c30 d0304c f05c6c ffb0b4"))
        l.linea([(x, y - 14), (x + 4, y - 19)], "5c8a3c")
    def f(t, v, x, y):
        if t > 0.24 and v < 0.34 + 0.12 * math.sin(x * 0.8):
            return "6c3c28" if v > 0.24 else "8a5438"
    return pez(36, 23, "globo", r("ffd4e0 ffc0d0 f8a8bc e88ca4"), r("58b8b0 8ce0d0 d0fcf0"), ("abanico", 0.3, 0.9), None, (0.6, 0.82, 0.22), 0.2, 0.19, f, orla=("ffffff", 0.84), delante=crema, brillos="ffd4e4")


# ---------------------------------------------------------------- 25. Cine al aire libre
@nuevo("palomita")
def _():
    l = Lienzo(40, 34)
    aleta(l, [(26, 16), (34, 9), (35, 16), (33, 18), (35, 24), (26, 19)], (25, 17), r("c8302c f0604c ffa890"))
    for x, y, q in ((13, 13, 6), (21, 10, 6), (24, 18, 6), (15, 21, 6.4), (19, 16, 7)):
        elipse(l, x, y, q, q * 0.92, r("d8a848 fbe8b0 fff6d8 ffffff"))
    for x, y in ((18, 13), (24, 14), (17, 20)):
        l.rect(x, y, 2, 2, "f0b840")
    aleta(l, [(17, 24), (23, 24), (24, 29), (19, 28)], (18, 24), r("c8302c f0604c ffa890"))
    l.rect(10, 15, 2, 2, "120c18")
    l.punto(10, 15, "ffffff")
    l.rect(9, 19, 3, 1, "d8a848")
    l.contorno(X)
    return recortar(l)


@nuevo("tres_d")
def _():
    base = lambda: pez(38, 19, "carpa", r("8c8ca4 b4b4c8 dcdce8 ffffff"), r("74748c b0b0c8 e8e8f4"), ("horquilla", 0.28, 1.1), (0.3, 0.7, 0.36, "alta"), (0.62, 0.8, 0.26), 0.24, 0.16, barras("8c8ca4", (0.42, 0.58, 0.74), 0.03))
    b = base()
    l = Lienzo(b.w + 6, b.h)
    for d, c in ((0, "f04c5c"), (6, "3cc8e8")):
        for y in range(b.h):
            for x in range(b.w):
                if b.hay(x, y):
                    l.punto(x + d, y, c)
    l.pegar(b, 3, 0)
    y = b.h // 2 - 4
    l.rect(4, y, 15, 6, "fffaf0")
    l.rect(5, y + 1, 6, 4, "f04c5c")
    l.rect(12, y + 1, 6, 4, "3cc8e8")
    l.punto(6, y + 1, "ffc0c0")
    l.punto(13, y + 1, "d0f8ff")
    l.rect(4, y + 6, 15, 1, X)
    l.rect(4, y - 1, 15, 1, X)
    return l


@nuevo("celuloide")
def _():
    l = Lienzo(84, 42)
    E = ("f8b45c", "78c4e0", "f08ca4", "a8d878", "c8a4f0")
    def f(u, v, s, t):
        if abs(v) > 0.62:
            return "f4f0e0" if int(s) % 4 < 2 else "241c2c"
        k = int(s) % 9
        return "241c2c" if k < 1 else mezcla(E[int(s) // 9 % 5], "ffffff", 0.35) if v < -0.1 else E[int(s) // 9 % 5]
    tubo(l, [(14, 22, 6.4), (28, 13, 6.6), (42, 22, 6.4), (56, 29, 5.6), (68, 20, 4), (76, 14, 2.4)], r("14101c 241c2c 342a3c 443850"), f)
    elipse(l, 12, 22, 8, 7.4, r("14101c 342a3c 4c4058 6c5c78"))
    aleta(l, [(70, 18), (80, 5), (80, 13), (78, 17), (82, 24), (73, 18)], (70, 18), r("b83c34 e87850 ffc87c"))
    aleta(l, [(18, 27), (26, 30), (22, 36), (17, 32)], (18, 27), r("b83c34 e87850 ffc87c"))
    l.disco(9, 20, 2.4, "ffe08c")
    l.rect(8, 20, 2, 2, "120c18")
    l.punto(8, 19, "ffffff")
    l.contorno(X)
    destellos(l, "ffe08c")
    return recortar(l)


# ---------------------------------------------------------------- 26. Lotos de verano
@nuevo("koi_loto")
def _():
    def loto(l, F):
        x, y = int(F.px(0.56)), int(F.cy + 1)
        for a, b, w, h, c in ((-7, 0, 5, 3, "e0608c"), (3, 0, 5, 3, "e0608c"), (-5, -3, 4, 5, "f48cac"), (2, -3, 4, 5, "f48cac"), (-2, -5, 4, 7, "ffc4d4")):
            l.rect(x + a, y + b, w, h, c)
        l.rect(x - 1, y - 1, 2, 2, "ffe07a")
        l.rect(x - 8, y + 3, 16, 2, "58a468")
    def petalos(d, a, x, y):
        return "ffffff" if d > 0.9 else "f07ca0" if d > 0.7 else None
    return pez(50, 21, "carpa", r("f4d4dc ffeef0 fffafa f8f8ec e0f0d0"), r("6ab884 b8e4b4 ffd8e2"), ("velo", 0.5, 2.1), (0.26, 0.74, 0.56, "cresta"), (0.58, 0.82, 0.46, "hilo"), 0.44, 0.25, None, 0.1, bigotes=2, marca_aleta=petalos, delante=sobre_cuerpo(loto), brillos="ffc4d8")


@nuevo("rana_loto")
def _():
    def hoja(l, x, y):
        elipse(l, x - 4, y - 14, 15, 5, r("2c6a44 4c9c5c 6cbc70 98dc8c"), dibujo=lambda a, b, t: "a8e898" if abs(a * 0.4 - b) < 0.12 or abs(a * 0.4 + b) < 0.12 else None)
        elipse(l, x + 6, y - 18, 3, 3, r("c04878 f07ca0 ffb4c8 ffe0e8"))
    return rana(31, r("3c7c3c 5ca44c 84c468 b0e08c d8f8b4"), r("fcf8d0 dce4a4"), None, hoja)


@nuevo("libelula")
def _():
    def alas(l, F):
        for a, b in ((-4, -9), (4, -10)):
            aleta(l, [(F.px(0.36), F.top(0.36) + 2), (F.px(0.36) + a - 1, F.top(0.36) + b), (F.px(0.36) + a + 4, F.top(0.36) + b + 1), (F.px(0.44), F.top(0.4) + 2)], (F.px(0.38), F.cy), r("88c8e0 c8ecf8 ffffff"), 6)
    return pez(33, 7, "torpedo", r("2c8c9c 48b4bc 78d8d0 b4f4e4"), r("2c7c8c 6cc8cc c8f8f0"), ("punta", 0.14, 0.9), None, None, 0, 0, barras("1c6474", (0.4, 0.54, 0.68, 0.82), 0.025), detras=alas, ojo="ff8c5c", tam_ojo=2, branquia=False)


# ---------------------------------------------------------------- 27. Playa del Tayrona
@nuevo("angel_reina")
def _():
    def f(t, v, x, y):
        if t < 0.2:
            return "f8c83c" if v > 0.5 else "3c7cd8"
        if (int(x) + int(y + 60)) % 4 == 0 and int(y) % 2 == 0:
            return "f8dc50"
        if math.hypot((t - 0.3) * 34, (v - 0.12) * 30) < 2.6:
            return "14204c"
    return pez(36, 31, "disco", r("2c6cc8 2c88d0 38a8c8 58c4b4 8cdc98"), r("d89818 f8c83c fff08c"), ("suave", 0.24, 0.62), (0.34, 0.94, 0.52, "hilo"), (0.38, 0.94, 0.5, "hilo"), 0.24, 0.19, f, orla=("3cb8f0", 0.82), brillos="fff08c")


@nuevo("tortuga_carey")
def _():
    return tortuga(44, r("5a3018 8c5428 c88438 e8ac50 f8d484"), r("4c6c50 7c9c74 a8c494 d4e4b8"), "ffe8a4")


@nuevo("caracol_rosa")
def _():
    l = Lienzo(52, 42)
    R = r("b0605c e89080 f8b49c ffd4b8 fff0dc")
    tubo(l, [(5, 27, 2.6), (12, 32, 3), (26, 34, 3), (40, 34, 1.4)], r("8c6c5c d0b098 e8ccb0 fce8d0"))
    for x, y, a in ((20, 9, -3), (28, 7, 0), (36, 11, 3)):
        tubo(l, [(x, y + 6, 3), (x + a, y - 3, 0.9)], R)
    tubo(l, [(20, 20, 10.4), (32, 19, 7.6), (41, 17, 4), (47, 14, 1.4)], R, lambda u, v, s, t: "d87c70" if int(s) in (9, 10, 17, 23) else None)
    elipse(l, 17, 24, 8, 6.4, r("b84868 f08ca0 ffa8b8 ffc4cc"), giro=-20)
    elipse(l, 16, 25, 5, 3.4, r("a03458 b84868 c85c78"), giro=-20, borde=False)
    for x in (4, 8):
        l.linea([(x + 1, 25), (x - 1, 19)], "d0b098")
        l.rect(x - 2, 17, 2, 2, "120c18")
        l.punto(x - 2, 17, "ffffff")
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- 28. Frutas del trópico
@nuevo("guanabana")
def _():
    def puas(l, F):
        for t in (0.26, 0.38, 0.5, 0.62, 0.74):
            for y, s in ((F.top(t), -1), (F.bot(t), 1)):
                l.rect(int(F.px(t)), int(y) + (s if s > 0 else -2), 2, 2, "3c7c44")
    def f(t, v, x, y):
        if t > 0.24:
            fila = int(y + 40) // 4
            q = (int(x) + fila % 2 * 3) % 6
            if q == 2 and int(y + 40) % 4 in (1, 2):
                return "2c6438" if int(y + 40) % 4 == 2 else "a8dc88"
    return pez(31, 21, "globo", r("78b85c 64a854 50944c 3c7c44"), r("2c6438 58a050 a0d880"), ("suave", 0.24, 0.6), (0.6, 0.8, 0.16, "baja"), (0.62, 0.8, 0.16), 0, 0.16, f, detras=puas)


@nuevo("carambola")
def _():
    def f(t, v, x, y):
        if t > 0.22:
            if abs(v - 0.3) < 0.05 or abs(v - 0.7) < 0.05:
                return "b89c1c"
            if abs(v - 0.16) < 0.05 or abs(v - 0.46) < 0.07:
                return "fffab4"
    return pez(29, 14, "huso", r("f0d43c f4dc50 e8cc38 d0b428"), r("7c9c2c b0cc4c e4f08c"), ("doble", 0.3, 1.2), (0.3, 0.76, 0.3, "triangulo"), (0.5, 0.8, 0.28), 0.2, 0.15, f)


@nuevo("uchuva")
def _():
    def capacho(l, F):
        x, y = F.px(0.36), F.cy
        for b in (-13, -5, 5, 13):
            aleta(l, [(x + 14, y), (x - 2, y + b * 0.75), (x + 6, y + b), (x + 20, y + b * 0.5), (x + 24, y)], (x + 22, y), r("a87c48 d8b078 f4dcac"), 9)
    return pez(30, 19, "globo", r("ffc048 f8a42c ec9020 d07818"), r("a87c48 d8b078 f4dcac"), ("suave", 0.26, 0.8), None, None, 0, 0.16, linea("ffe8a4", 0.16, 0.3, 0.3, 0.56), detras=capacho, orla=("fff4d4", 0.9))


# ---------------------------------------------------------------- 29. Cabina submarina
@nuevo("linterna")
def _():
    def luz(l, F):
        x, y = F.px(0.24), F.top(0.24)
        l.linea([(x, y + 1), (x - 3, y - 8), (x - 11, y - 10)], "3c5c8c", 1)
        l.disco(x - 13, y - 8, 3.4, "3cd8c8")
        l.disco(x - 13, y - 8, 2.2, "a8fff0")
        l.punto(x - 13, y - 9, "ffffff")
    def boca(l, F):
        x, y = F.px(0), F.cy + 3
        for i in range(13):
            yy = int(y + 3.4 * math.sin(i / 12 * math.pi))
            l.rect(int(x + i + 1), int(y) - 1, 1, yy - int(y) + 3, "14102c")
            if i % 3 == 1:
                l.rect(int(x + i + 1), int(y) - 1, 1, 2, "ffffff")
                l.rect(int(x + i + 2), yy + 1, 1, 1, "ffffff")
    return pez(44, 30, "globo", r("4c5ca8 40509c 344084 28306c 1c2454"), r("2c7c9c 48b8c4 98f0e4"), ("abanico", 0.28, 0.8), (0.46, 0.86, 0.3, "cresta"), (0.6, 0.84, 0.22), 0.16, 0.2, motas("58e0d0", 7, 0.34, 0.1, 0.8, 3), ojo="a8fff0", orla=("a8fff0", 0.84), detras=luz, delante=boca, brillos="8cf8e8", branquia=False)


@nuevo("submarino")
def _():
    def torre(l, F):
        x, y = int(F.px(0.5)), int(F.top(0.5))
        l.rect(x - 5, y - 5, 10, 7, "e8a424")
        l.rect(x - 5, y - 5, 10, 2, "ffd860")
        l.rect(x + 1, y - 11, 2, 6, "c88414")
        l.rect(x - 3, y - 12, 6, 2, "ffd860")
        l.punto(x - 3, y - 12, "8ce8f8")
    def f(t, v, x, y):
        for c in (0.42, 0.62, 0.82):
            d = math.hypot((t - c) * 38, (v - 0.46) * 18)
            if d < 3.2:
                return "a86c10" if d > 2.2 else "ffffff" if d < 1 and int(x) % 2 else "78d8f0"
        if v > 0.8 and int(x) % 5 == 0:
            return "8a5410"
    return pez(38, 18, "torpedo", r("ffd860 f8bc34 e8a424 c88414"), r("b83c34 e8604c ffa88c"), ("doble", 0.22, 1), None, (0.6, 0.78, 0.2), 0.16, 0.13, f, delante=torre)


@nuevo("escotilla")
def _():
    def f(t, v, x, y):
        d = math.hypot((t - 0.58) * 28, (v - 0.5) * 21)
        if d < 7.4:
            if d > 5.6:
                a = math.atan2((v - 0.5) * 21, (t - 0.58) * 28)
                return "fff0b8" if (a * 4 / math.pi + 8) % 1 < 0.24 else "c88c34"
            return "e8fcff" if -4 < (t - 0.58) * 28 + (v - 0.5) * 21 < -2 else "58b8d8" if v < 0.55 else "3c94bc"
    return pez(28, 21, "disco", r("6c8c9c 587888 446474 345060"), r("2c5468 5c94a8 b0dce4"), ("suave", 0.28, 0.8), (0.36, 0.8, 0.24, "alta"), (0.5, 0.8, 0.2), 0.16, 0, f, branquia=False)


# ---------------------------------------------------------------- 30. Feria de las Flores
@nuevo("disco_girasol")
def _():
    def f(t, v, x, y):
        dx, dy = (t - 0.56) * 36, (v - 0.5) * 31
        d, a = math.hypot(dx, dy), math.atan2(dy, dx)
        if d < 5.6:
            return "5a3018" if (int(x) + int(y)) % 2 else "8a5028"
        largo = 9.5 + 4 * abs(math.cos(a * 6))
        if d < largo:
            return "e8941c" if d < 7 or abs(math.cos(a * 6)) < 0.24 else "ffd040" if d < 11 else "ffe880"
    return pez(36, 31, "disco", r("58a058 4c944c 408444 34703c"), r("e08c18 fcc038 fff094"), ("abanico", 0.28, 0.7), (0.26, 0.94, 0.34, "cresta"), (0.34, 0.94, 0.3, "larga"), 0.18, 0.16, f, orla=("fff4b0", 0.86), brillos="ffe88c")


@nuevo("clavel")
def _():
    def borde(d, a, x, y):
        return "ffe4ec" if d > 0.86 and int(a * 16) % 2 else None
    return pez(30, 15, "huso", r("d83c64 e85c7c f484a0 ffb8c8"), r("c02c54 f0708c ffb0c0"), ("abanico", 0.44, 1.6), (0.3, 0.78, 0.44, "cresta"), (0.56, 0.84, 0.34), 0.28, 0.18, manchas((6, 4, 0.62, r("c02c54 d83c64 f484a0"))), marca_aleta=borde)


@nuevo("hortensia")
def _():
    def petalos(d, a, x, y):
        return ("7c8cec", "a8b4fc", "c8a0f0", "e4d4ff")[int(ruido(x, y, 2, 2.2) * 3.99)]
    return pez(25, 9, "huso", r("6c7cb4 98a8d8 c8d4f0 f0f4ff"), r("7c8cec a8b4fc e4d4ff"), ("abanico", 0.5, 2), (0.44, 0.7, 0.5, "alta"), (0.6, 0.8, 0.3), 0.2, 0.17, marca_aleta=petalos)


# ---------------------------------------------------------------- 31. Qixi
@nuevo("koi_amantes")
def _():
    def uno(L, R, A, f):
        return pez(L, 13, "huso", R, A, ("velo", 0.4, 1.8), (0.3, 0.68, 0.44, "alta"), (0.6, 0.8, 0.36), 0.3, 0.2, f, bigotes=2, orla=("ffffff", 0.86))
    a = uno(36, r("fbdce4 fff4f4 ffffff ffecf0"), r("e87c9c fcb4c8 ffe8ee"), manchas((8, 7, 0.54, r("e05c84 f484a0 ffb4c4"))))
    b = uno(36, r("28386c 3c5090 5c74b4 a0b4e0"), r("4c64a8 8ca4dc d4e4ff"), motas("fff0b0", 6))
    l = Lienzo(a.w + 18, a.h + b.h)
    l.pegar(b, 14, 4)
    l.pegar(a, 2, b.h - 5)
    x, y = 8, 9
    for j, q in enumerate((".#.#.", "#####", ".###.", "..#..")):
        for i, ch in enumerate(q):
            if ch == "#":
                l.punto(x - 4 + i, y - 4 + j, "f0507c" if (i, j) != (1, 0) else "ffc0d0")
    destellos(l, "fff0b0", 4)
    return recortar(l)


@nuevo("koi_urraca")
def _():
    N = r("1c2438 2c3850 3c5c84")
    f = junta(manchas((26, 9, 0.5, N)), cabeza("1c2438", 0.26, 0.7))
    def alas(d, a, x, y):
        return "3c78c0" if d > 0.55 and int(a * 10) % 2 else "ffffff" if d > 0.86 else None
    return pez(42, 17, "carpa", r("d8dce8 f8f8fc ffffff f0f0f8"), r("1c2438 2c3c5c 4c5c84"), ("espada", 0.4, 1.4), (0.3, 0.72, 0.4, "alta"), (0.6, 0.8, 0.3), 0.3, 0.24, f, bigotes=2, marca_aleta=alas)


@nuevo("hilo_estrella")
def _():
    return pez(24, 7, "torpedo", r("343c78 4c5ca4 7c90d0 c0d0f4"), r("5c6cb4 98a8e4 e0ecff"), ("horquilla", 0.3, 1.5), (0.5, 0.68, 0.44, "punta"), (0.6, 0.8, 0.34), 0.2, 0.15, junta(linea("fff0b0", 0.4, 0.58, 0.28), motas("ffffff", 5, 0.3, 0, 0.35)))


# ---------------------------------------------------------------- 32. Casa del faro
@nuevo("brujula")
def _():
    def f(t, v, x, y):
        dx, dy = (t - 0.56) * 34, (v - 0.5) * 29
        d = math.hypot(dx, dy)
        if d < 10.4:
            if d > 9:
                return "2c4860"
            m, n = abs(dx), abs(dy)
            if m * 3.4 + n < 8.2:
                return "d83c3c" if dy < 0 else "3c5c84"
            if n * 3.4 + m < 6.4:
                return "c89c4c"
            return "fff8e4"
    return pez(34, 29, "disco", r("e8bc5c d8a448 c08c38 a0742c"), r("2c4860 5484a4 a8d0e4"), ("suave", 0.24, 0.6), (0.36, 0.84, 0.24, "alta"), (0.4, 0.84, 0.2), 0, 0.12, f, branquia=False)


@nuevo("franjas_faro")
def _():
    return pez(38, 10, "cinta", r("f0e8e4 ffffff fffaf4 e8dcd8"), r("2c4870 5c84b4 b0d0ec"), ("redonda", 0.2, 1.2), (0.46, 0.66, 0.36, "alta"), (0.66, 0.8, 0.28), 0.22, 0.13, barras("d83c3c", (0.3, 0.5, 0.7, 0.9), 0.05, "b02c34"), bigotes=2)


@nuevo("gaviota")
def _():
    l = Lienzo(84, 64)
    y = 32
    tubo(l, [(44, y, 2.4), (56, y + 2, 1.6), (68, y - 2, 1.2), (79, y + 1, 0.8)], r("5c6c84 a8b8cc c8d4e4 e4ecf4"), borde=False)
    def ala(d, a, x, yy):
        lejos = abs(yy - y)
        if lejos > 18:
            return "ffffff" if (x + yy) % 7 == 0 and lejos > 21 else "2c3444"
        if x > 40 + (18 - lejos) * 0.16 and lejos > 5:
            return "f4f8fc"
        return "8ca0bc" if lejos > 11 and (x + lejos) % 5 == 0 else "b4c4d8"
    for s in (-1, 1):
        aleta(l, [(18, y), (26, y + s * 11), (37, y + s * 25), (47, y + s * 27), (43, y + s * 17), (47, y + s * 8), (48, y)], (20, y), r("8ca0bc b4c4d8 d4e0ec"), dibujo=ala)
    elipse(l, 29, y, 19, 7.5, r("a8b8cc d8e4f0 f0f6fc ffffff ffffff"), borde=False)
    aleta(l, [(3, y), (11, y - 3), (12, y + 3)], (12, y), r("c87c1c f8b83c ffd86c"))
    l.punto(5, y, "d83c3c")
    for s in (-5, 4):
        l.rect(16, y + s, 2, 2, "120c18")
        l.punto(16, y + s, "ffffff")
    l.contorno(X)
    destellos(l, "d8ecff")
    return recortar(l)


# ---------------------------------------------------------------- 33. Camping bajo las estrellas
@nuevo("fogata")
def _():
    F1 = ("8c1c2c", "d83c24", "f8782c", "ffb83c", "fff08c")
    def fuego(d, a, x, y):
        q = d + (ruido(x, y, 6, 3) - 0.5) * 0.45
        return F1[4 - max(0, min(4, int(q * 5)))]
    def leno(t, v, x, y):
        if t > 0.22 and (int(y) % 4 == 0 and ruido(x, y, 3, 3) > 0.4):
            return "4c2c20"
        if t > 0.3 and ruido(x, y, 12, 3) > 0.72:
            return "ff9c3c"
    return pez(36, 15, "torpedo", r("8c5c3c 744830 603828 4c2c20"), r("d83c24 f8782c ffd05c"), ("luna", 0.6, 2.4), (0.28, 0.94, 1, "cresta"), (0.4, 0.94, 0.6, "velo"), 0.36, 0.2, leno, marca_aleta=fuego, ojo="fff08c", brillos="ffc860")


@nuevo("malvavisco")
def _():
    def f(t, v, x, y):
        if t > 0.24 and v < 0.26 + 0.1 * math.sin(x * 0.7):
            return "c88444" if v < 0.14 else "e8b478"
    return pez(27, 17, "globo", r("fffaf4 fff4ec fce8e4 ecd0d0"), r("f0a4b8 fcc8d4 ffe8ee"), ("redonda", 0.22, 0.6), (0.56, 0.78, 0.2, "baja"), (0.6, 0.8, 0.18), 0.14, 0.16, f)


@nuevo("cielo_nocturno")
def _():
    return pez(42, 14, "bagre", r("1c2450 2c3870 44509c 6c7cc0"), r("28305c 4c5ca4 98a8e4"), ("horquilla", 0.26, 1.2), (0.3, 0.46, 0.54, "alta"), (0.64, 0.8, 0.3), 0.26, 0.18, junta(motas("ffffff", 7, 0.24, 0, 0.8, 3), motas("ffe08c", 9, 0.3, 0.1, 0.9, 5)), bigotes=4, ojo="ffe08c")


# ---------------------------------------------------------------- 34. Taller de costura
@nuevo("retazo")
def _():
    T = (("e0687c", "ffd0d4"), ("4c84b4", "c0e0f4"), ("f0bc4c", "fff0c0"), ("5ca47c", "d0f0d4"), ("9c70b8", "e8d0f4"))
    def f(t, v, x, y):
        if t < 0.22:
            return
        a, b = int(x) // 7, int(y + 42) // 7
        i, j = int(x) % 7, int(y + 42) % 7
        c = T[(a * 2 + b * 3) % 5]
        if i == 0 or j == 0:
            return "fffaf0" if (i + j) % 3 else "6a4c5c"
        k = (a + b) % 3
        return c[1] if (k == 0 and (i, j) in ((2, 2), (5, 2), (3, 5), (5, 5))) or (k == 1 and i % 3 == 0) else c[0]
    return pez(40, 22, "carpa", r("ecd4b4 f8e8cc fff4e0"), r("b84c64 e88090 ffc8cc"), ("abanico", 0.3, 1.1), (0.3, 0.72, 0.3, "alta"), (0.62, 0.8, 0.24), 0.22, 0.17, f, orla=("fffaf0", 0.86))


@nuevo("boton")
def _():
    def f(t, v, x, y):
        dx, dy = (t - 0.56) * 24, (v - 0.5) * 19
        d = math.hypot(dx, dy)
        if 6 < d < 7:
            return "2c8c94"
        if 1 < abs(dx) < 3.4 and 1 < abs(dy) < 3.4:
            return "1c4c5c"
    return pez(24, 19, "disco", r("8ce0dc 68ccc8 4cb4b4 3c9ca0"), r("d8607c f898a8 ffd4d8"), ("suave", 0.28, 0.8), (0.4, 0.8, 0.22, "baja"), (0.44, 0.8, 0.2), 0, 0, f, branquia=False)


@nuevo("cinta_metrica")
def _():
    l = Lienzo(76, 34)
    def f(u, v, s, t):
        if u > 0.1:
            k = int(s) % 8
            if k == 0 and v < 0.35 or k == 4 and v < -0.2 or k == 2 and v < -0.5 or k == 6 and v < -0.5:
                return "2a1c28"
            if v > 0.55:
                return "d83c44"
    tubo(l, [(12, 20, 5), (24, 12, 5), (36, 18, 5), (48, 24, 4.4), (60, 17, 3.4), (68, 13, 2)], r("a87c18 f0c43c fcd85c ffec94"), f)
    aleta(l, [(65, 14), (73, 6), (73, 13), (72, 16), (74, 22), (65, 15)], (64, 14), r("a82c38 d83c44 ff8c84"))
    aleta(l, [(16, 23), (24, 24), (21, 29)], (16, 23), r("a82c38 d83c44 ff8c84"))
    l.rect(10, 17, 3, 3, "ffffff")
    l.rect(11, 18, 1, 1, "120c18")
    l.contorno(X)
    return recortar(l)


if __name__ == "__main__":
    for id in sys.argv[1:] or P:
        P[id]().guardar(f"pesca/pez_{id}.png")
    print(len(P), "peces")
