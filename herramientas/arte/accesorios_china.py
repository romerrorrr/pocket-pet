"""Los 30 accesorios de la tanda china (semanas 35 a 44). Se suman a los de accesorios_2027.py.

Uso: python3 herramientas/arte/accesorios_china.py [id ...]
"""

import math
import sys

from accesorios_2027 import A, cabeza, cara, cuello, cuerpo, dibujar
from formas import Lienzo, elipse, letras, tubo
from pez import mezcla
from ropa import (
    CREMA, MADERA, ORO, ROJO, ROSA, VERDE, ala, bufanda, con_borde, copa, cordel, corona, curva_cuello, florecita, forma,
    hojita, moño, prenda, r,
)

VIEJOS = set(A)
JADE = r("1c5c4c 389478 6cc4a0 a8e8c8 e0fff0")
NEGRO = r("0c0a14 241c30 3c3048 5c4c6c 8c7c9c")


def recta(x, y, cx, quien, pose):
    """Corte de qipao: manga corta y falda recta, pegada al cuerpo."""
    d = abs(x - cx - 0.5)
    if pose:
        return y < 52 or d < 9 or quien == "mantou"
    return y <= 50 or d < 8.4


def broche(l, x, y, c, k=1):
    """Botón de nudo: dos lazos y la bolita en el centro."""
    l.rect(x - 1 - k, y, 1 + k, 1, c)
    l.rect(x + 1, y, 1 + k, 1, c)
    l.punto(x, y, "fff4c0")


def cruzado(l, cx, c, y=45, borlas=False):
    """El cierre en diagonal del qipao, del cuello a la derecha."""
    for i in range(7):
        l.punto(cx + i, y + round(i * i * 0.1), c)
    broche(l, cx + 1, y, c)
    broche(l, cx + 6, y + 3, c)


# ---------------------------------------------------------------- 35. Taller de qipao
@cuerpo("qipao_rojo")
def _():
    def f(p):
        if p.dy < 3:
            return "ffd860" if p.dy == 2 else "b82434"
        if p.ruedo or p.puno or (p.manga and p.y == 50):
            return "ffd860"
        a, b = (p.x + (p.y // 7 % 2) * 4) % 8, p.y % 7
        if (a, b) in ((3, 3), (2, 4), (4, 4), (3, 5)):
            return "ffc850" if (a, b) == (3, 4) else "f89a48"
        if (a, b) == (3, 4):
            return "fff0b0"
    prenda("qipao_rojo", "opera", r("540c1c a81c30 d02c40 ec5058"), f, lambda l, cx, q, pose: cruzado(l, cx, "ffd860"), recta)


@cabeza("diadema_perlas")
def _(l, x, y, q):
    tubo(l, [(x - 16, y - 5, 1.6), (x - 8, y - 2, 1.9), (x + 0.5, y - 1, 2), (x + 9, y - 2, 1.9), (x + 17, y - 5, 1.6)], NEGRO)
    for a, b in ((-14, -5), (-10, -3), (-6, -2), (-2, -1), (3, -1), (7, -2)):
        elipse(l, x + a + 0.5, y + b, 1.7, 1.7, r("8c7c94 e4d8e8 fff8f8 ffffff"))
    for g, L, c in ((-105, 17, ROSA), (-75, 19, r("7c2448 f090b0 ffc4d4 fff0f4")), (-45, 15, ROSA)):
        a = math.radians(g)
        tubo(l, [(x + 12, y - 4, 1), (x + 12 + math.cos(a) * L * 0.6, y - 4 + math.sin(a) * L * 0.6, 2.8), (x + 12 + math.cos(a) * L, max(2, y - 4 + math.sin(a) * L), 1)], c)
    elipse(l, x + 12, y - 4, 3.4, 3.4, ORO)
    elipse(l, x + 12, y - 4, 1.7, 1.7, r("5c1420 d03038 f86858"), borde=False)


@cuello("cuello_pankou")
def _(l, x, q):
    tubo(l, [(x - 8, 43, 2), (x - 4, 45, 2.5), (x + 0.5, 45.6, 2.6), (x + 5, 45, 2.5), (x + 9, 43, 2)], JADE, lambda u, v, s, t: "ffe08c" if abs(v) > 0.62 else None)
    con_borde(l, lambda m: letras(m, x - 5, 46, ("aa.....aa", "a.aa.aa.a", ".a..b..a.", "a.aa.aa.a", "aa.....aa"), {"a": "ffd860", "b": "fff8d8"}), "7a4a14")
    for i in (-1, 0, 1):
        l.linea([(x + i, 52), (x + i, 58)], ("389478", "a8e8c8", "1c5c4c")[i + 1])
    l.rect(x - 1, 51, 3, 2, "ffd860")


# ---------------------------------------------------------------- 36. Jardines de Suzhou
@cabeza("horquilla_glicinia")
def _(l, x, y, q):
    tubo(l, [(x - 3, y - 11, 1.2), (x + 8, y - 7, 1.3), (x + 20, y - 4, 1.1)], ORO)
    U = ("8c64c0", "a47cd4", "ccb0f0", "f0e4ff")
    for a, n in ((7, 4), (13, 6), (19, 4)):  # racimos en punta, sin rejilla
        def racimo(m, a=a, n=n):
            for j in range(n):
                w = max(0, 2 - j // 2)
                for i in range(-w, w + 1):
                    u, v = x + a + i, y - 4 + j * 2 + (i % 2)
                    m.rect(u, v, 1, 2, U[(i + j * 2 + 5) % 4])
        con_borde(l, racimo, "4c2c7c")
    for g in (170, 215, 260, 310):
        hojita(l, x + 4, y - 8, g, 8, 3.6)
    florecita(l, x + 3, y - 8, r("4c2c7c a47cd4 ccb0f0 f0e4ff"), "ffe48c")


@cuerpo("qipao_glicinia")
def _():
    def f(p):
        if p.dy < 3:
            return "7c5cb0" if p.dy == 2 else "f4ecff"
        if p.ruedo or p.puno or (p.manga and p.y == 50):
            return "7c5cb0"
        # ramitos: tres flores lilas y una hoja
        a, b = (p.x + (p.y // 9 % 2) * 5) % 10, p.y % 9
        if (a, b) in ((3, 2), (2, 3), (4, 3), (3, 4), (6, 5), (5, 6), (7, 6), (6, 7)):
            return "8c54c0"
        if (a, b) in ((3, 3), (6, 6)):
            return "ffe48c"
        if (a, b) in ((4, 5), (3, 6), (5, 4)):
            return "4c9c64"
    prenda("qipao_glicinia", "opera", r("4c3c74 b8a8dc d8ccf0 f0e8ff"), f, lambda l, cx, q, pose: cruzado(l, cx, "7c5cb0"), recta)


@cuello("cuello_nube")
def _(l, x, q):
    # Tres nubes ruyi con ribete crema, como los cuellos bordados de Suzhou
    F = ("..aaaaa..", ".abbbbba.", "abbcccbba", "abbcdcbba", ".abbcbba.", "..abbba..", "...aba...", "....a....")
    for s, c in ((-1, ("1c4c6c", "74bcd4", "fff4dc", "3c88b0")), (1, ("1c4c6c", "74bcd4", "fff4dc", "3c88b0")), (0, ("7c2448", "f8a8c0", "fff4dc", "dc6c94"))):
        letras(l, x - 4 + s * 8, 44 if s else 46, F, dict(zip("abcd", c)))
    tubo(l, [(x - 9, 43, 1.7), (x + 0.5, 45.6, 2.1), (x + 10, 43, 1.7)], ORO)


# ---------------------------------------------------------------- 37. Medio Otoño
@cabeza("orejas_conejo")
def _(l, x, y, q):
    B = r("8c94b0 d4dcec f4f8ff ffffff")
    for s, d in ((-1, 5), (1, 9)):
        tubo(l, [(x + 0.5 + s * 7, y - 2, 2.6), (x + 0.5 + s * 9, y - 11, 3.6), (x + 0.5 + s * d, 3 if s < 0 else 4, 1.8)], B, lambda u, v, a, t: "fcb8c8" if abs(v) < 0.36 and 0.15 < u < 0.85 else None)
    tubo(l, [(x - 15, y - 3, 1.2), (x + 0.5, y, 1.4), (x + 16, y - 3, 1.2)], JADE)
    elipse(l, x + 0.5, y - 1, 3.6, 3.6, r("a87c1c f4d468 fff0a8 fffce0"))


@cabeza("tiara_luna")
def _(l, x, y, q):
    for a, b in ((-10, -7), (12, -8)):
        for i in (-3, 0, 3):
            elipse(l, x + a + i, y + b + abs(i) * 0.4 + 2, 3, 2.4, r("6c84b0 b8cce8 e4f0fc ffffff"))
    elipse(l, x + 0.5, y - 10, 8.6, 8.6, r("a87c1c f0cc60 ffe898 fff8d0"), dibujo=lambda u, v, t: "e8b84c" if min(math.hypot(u + 0.3, v - 0.2), math.hypot(u - 0.35, v + 0.3) * 1.3) < 0.2 else None)
    tubo(l, [(x - 16, y - 4, 1.2), (x - 8, y - 1, 1.5), (x + 0.5, y, 1.7), (x + 9, y - 1, 1.5), (x + 17, y - 4, 1.2)], ORO)
    for a in (-10, 11):
        l.linea([(x + a, y), (x + a, y + 5)], "ffe08c")
        l.rect(x + a - 1, y + 5, 3, 3, "a8e8c8")


@cuerpo("traje_change")
def _():
    def f(p):
        if p.dy < 13 and not p.manga and abs(abs(p.dx) - (9 - p.dy) * 0.6) < 1.1:
            return "ffd860"
        if p.dy in (12, 13) and not p.manga:
            return "f0a8c0" if p.dy == 12 else "d87c9c"
        if p.puno or p.ruedo:
            return "ffe08c"
        if p.dy > 13 and not p.manga:
            if p.dy > 19 and (p.x * 5 + p.y * 3) % 17 == 0:
                return "fff4c0"
            return ("8ca0d4", "a8bce8", "c8d8f8", "e4f0ff")[(p.x + 1) % 4 if p.x % 4 < 3 else 1]
    prenda("traje_change", "hanfu", r("5c6ca0 c4d0ec e8f0fc ffffff"), f)


# ---------------------------------------------------------------- 38. Xi'an y los guerreros de terracota
@cabeza("mono_guerrero")
def _(l, x, y, q):
    T = r("2c1c1c 5c4038 846054 ac8874 d4b49c")
    C = r("4c1c18 b0342c e0584c fc9080")
    # mechones peinados hacia arriba, con la punta doblada a un lado
    tubo(l, [(x, y - 4, 5.6), (x, y - 9, 4.4), (x + 1, y - 14, 5.6), (x + 5, y - 17, 4.6), (x + 9, y - 15, 2.8)], T,
         lambda u, v, d, t: T[1] if min(abs(v + 0.42), abs(v), abs(v - 0.42)) < 0.09 else None, suave=0.1)
    tubo(l, [(x - 4, y - 9, 1.4), (x, y - 8, 1.6), (x + 5, y - 9, 1.4)], C)
    for a, b in ((12, -11), (11, -5)):
        tubo(l, [(x + 5, y - 9, 1), (x + a, y + b, 1.6)], C)
    tubo(l, [(x - 16, y - 5, 1.8), (x - 8, y - 2, 2.2), (x + 0.5, y - 1, 2.4), (x + 9, y - 2, 2.2), (x + 17, y - 5, 1.8)], C)


@cuerpo("armadura_qin")
def _():
    def f(p):
        if p.dy < 3:
            return "d8a878" if p.dy == 2 else "a83c34"
        if p.manga:
            return ("4c6c64", "6c948c", "88b0a4", "a8ccbc")[p.k] if not p.puno else "a83c34"
        a, b = (p.dx + 30) % 5, p.dy % 5
        if b == 0 or a == 0:
            return "5c4438"
        if (a, b) in ((2, 2), (3, 2)):
            return "e84c3c"
        return ("9c7860", "b89478", "d0ac8c")[min(2, p.k - 1)] if b < 4 else "8c6850"
    prenda("armadura_qin", "sueter", r("3c2820 9c7860 b89478 d0ac8c"), f)


@cabeza("clip_granada")
def _(l, x, y, q):
    for g in (150, 200, 330):
        hojita(l, x + 8, y - 8, g, 9, 3.8)
    G = r("5c1018 b82834 e04848 fc8068 ffb098")
    elipse(l, x + 13, y - 6, 6.4, 6.4, G)
    forma(l, [(x + 11, y - 11), (x + 10, y - 16), (x + 13, y - 14), (x + 16, y - 16), (x + 15, y - 11)], G)
    elipse(l, x + 3, y - 7, 5.6, 5.4, G, dibujo=lambda u, v, t: ("fff0e0" if math.hypot(u, v) > 0.62 else ("f0506c", "ffa0ac", "c82c50")[(int(u * 5 + 9) + int(v * 5 + 9) * 2) % 3]) if u > -0.55 and math.hypot(u - 0.1, v) < 0.8 else None)


# ---------------------------------------------------------------- 39. Una noche en Chang'an
@cuerpo("vestido_tang")
def _():
    def f(p):
        if p.dy < 4 and not p.manga:
            return "ffd860" if p.dy == 3 else "fff0dc" if abs(p.dx) < 5 else "e87840"
        if p.dy in (4, 5) and not p.manga:
            return "2c7c74" if p.dy == 4 else "fff0c0"
        if p.puno or p.ruedo:
            return "ffd860"
        if p.manga:
            return ("8c4c14", "f0b85c", "fcd484", "ffecb8")[p.k]
        if p.x % 5 == 0:
            return "c84030"
        if (p.x % 5, p.y % 6) in ((2, 2), (3, 2), (2, 3)):
            return "ffd860"
    prenda("vestido_tang", "hanfu", r("6c1818 d04838 ec6c4c fc9870"), f)


@cabeza("peinado_tang")
def _(l, x, y, q):
    N = r("0c0a14 2c2438 483c58 6c5c80 a090b4")
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 11, y - 5, 7, 5.4, N)
    elipse(l, x + 0.5, y - 12, 9.4, 8, N, dibujo=lambda u, v, t: N[3] if abs(math.sin((u * 2 + v) * 4)) < 0.16 else None)
    tubo(l, [(x - 14, y - 1, 1.1), (x + 0.5, y + 1, 1.4), (x + 15, y - 1, 1.1)], ORO)
    florecita(l, x, y - 9, r("7c1c30 d84058 f87c88 ffc4c8"), "ffd85c")
    for s in (-1, 1):
        tubo(l, [(x + 0.5 + s * 7, y - 12, 1), (x + 0.5 + s * 17, y - 15, 1.1)], ORO)
        for i in (0, 2):
            l.linea([(x + s * (15 + i), y - 13), (x + s * (15 + i), y - 7 - i)], "ffd860")
            l.punto(x + s * (15 + i), y - 6 - i, "f86858")


@cara("flor_frente")
def _(l, a, b, q):
    x, y = (a[0] + b[0]) // 2, a[1] - 9
    for u, v, c in ((0, -2, 2), (-2, 0, 2), (2, 0, 1), (0, 2, 1), (-1, -1, 3), (1, -1, 2), (-1, 1, 2), (1, 1, 1), (0, -3, 3), (0, 3, 1)):
        l.punto(x + u, y + v, ROJO[c])
    l.punto(x, y, "ffd860")
    for (u, v), s in ((a, -1), (b, 1)):
        l.disco(u + s * 2, v + 6, 1.6, "f88c9c" if q == "mantou" else "d8405c")
        for i in range(3):
            l.punto(u + s * (4 + i), v - 4 + i, "e84048")


# ---------------------------------------------------------------- 40. Peonías de Luoyang
PEO = (r("6c1438 c03468 ec6c98 fcacc4 ffe4ec"), r("7c2448 e07ca0 f8b0c8 ffdce8 ffffff"), r("8c5c7c e4c0d8 f8e4f0 ffffff ffffff"), r("4c0c24 98204c cc3c6c f07c9c ffc0d0"))


def peonia(l, x, y, k, R):
    """Una peonía llena: una rueda de pétalos afuera, otra adentro y el centro dorado."""
    for i in range(6):
        a = i * math.pi / 3 - 0.5
        elipse(l, x + math.cos(a) * k * 0.55, y + math.sin(a) * k * 0.5, k * 0.5, k * 0.46, R)
    elipse(l, x, y + 0.5, k * 0.56, k * 0.5, R[1:], dibujo=lambda u, v, t: R[1] if abs(math.sin(math.atan2(v, u) * 2.5)) < 0.22 and math.hypot(u, v) > 0.45 else None)
    if k > 4:
        l.rect(int(x) - 1, int(y), 3, 2, "ffd85c")
    l.punto(int(x), int(y), "e8a030")


@cabeza("corona_peonias")
def _(l, x, y, q):
    for g, a in ((170, -13), (200, -9), (10, 14), (-20, 10), (100, 5), (75, -4)):
        hojita(l, x + a, y - 5, g, 9, 4)
    for a, b, k, i in ((-13, -5, 6, 2), (14, -5, 6, 2), (-6, -8, 7, 3), (8, -8, 7, 3), (0.5, -7, 8, 1)):
        peonia(l, x + a, y + b, k, PEO[i])


@cuerpo("bata_peonia")
def _():
    def f(p):
        if p.dy < 13 and not p.manga and abs(abs(p.dx) - (9 - p.dy) * 0.6) < 1.1:
            return "fff0f4"
        if p.dy in (12, 13) and not p.manga:
            return "4c8c64" if p.dy == 12 else "2f6c4c"
        if p.puno or p.ruedo:
            return "ffd860"
        for a, b in ((-5, 18), (4, 21), (-9, 8), (9, 8), (-10, 22), (10, 24)):
            d = math.hypot(p.dx - a, p.dy - b)
            if d < 1:
                return "ffd85c"
            if d < 3.3:
                return "e04c80" if d > 2.2 or (p.x + p.y) % 3 == 0 else "f890b0"
            if d < 4.2 and p.dx - a > 1:
                return "6ca474"
    prenda("bata_peonia", "kimono_sakura", r("8c4c6c e8b8cc fcdce8 fff4f8"), f)


@cuello("collar_peonias")
def _(l, x, q):
    p = curva_cuello(x, 5, 10, 45, 5)
    for a, b in curva_cuello(x, 6, 10, 46, 5):
        hojita(l, a, b, 90 - (a - x) * 5, 6, 3.6)
    for i, k in ((0, 3.6), (4, 3.6), (1, 4.4), (3, 4.4), (2, 5.6)):
        peonia(l, *p[i], k, PEO[(2, 0, 1, 3, 2)[i]])


# ---------------------------------------------------------------- 41. Fuegos artificiales de Liuyang
@cabeza("diadema_fuegos")
def _(l, x, y, q):
    N = "141440"
    for a, b, k, c in ((-11, -11, 6, ("f0406c", "ffa8bc")), (12, -12, 6, ("30b0dc", "a8f0ff")), (0, -15, 7, ("f8b428", "fff0a0"))):
        l.linea([(x + a * 0.8, y - 2), (x + a, y + b)], "8c90dc")
        def flor(m, a=a, b=b, k=k, c=c):
            for i in range(8):
                t = i * math.pi / 4
                d = k if i % 2 == 0 else k * 0.95
                m.linea([(x + a, y + b), (x + a + math.cos(t) * (d - 2), y + b + math.sin(t) * (d - 2))], c[0])
                m.punto(x + a + round(math.cos(t) * d), max(1, y + b + round(math.sin(t) * d)), c[1])
            m.rect(x + a - 1, y + b - 1, 3, 3, c[1])
            m.punto(x + a, y + b, "ffffff")
        con_borde(l, flor, N)
    tubo(l, [(x - 16, y - 4, 1.2), (x - 8, y - 1, 1.5), (x + 0.5, y, 1.6), (x + 9, y - 1, 1.5), (x + 17, y - 4, 1.2)], r("141440 2c2c74 5054a8 8c90dc"), lambda u, v, s, t: "ffd860" if int(s) % 6 == 0 else None)


@cara("gafas_chispas")
def _(l, a, b, q):
    l.rect(a[0] + 5, a[1] - 2, b[0] - a[0] - 9, 2, "c8881c")
    for x, y in (a, b):
        P = set()
        for v in range(y - 8, y + 9):
            for u in range(x - 9, x + 10):
                d, t = math.hypot(u - x, v - y), math.atan2(v - y, u - x)
                if d < 5.4 + 2.2 * abs(math.cos(t * 4)) ** 2:
                    P.add((u, v))
        for u, v in P:
            o = any((u + i, v + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            d = math.hypot(u - x, v - y)
            l.punto(u, v, "7a4a14" if o else ("2c2c6c" if u + v > x + y - 1 else "4c4c9c") if d < 4 else "fff0a8" if v < y else "f0b430")
        l.rect(x - 2, y - 2, 1, 1, "ffffff")
        l.punto(x + 1, y + 1, "ff7c9c")
        l.punto(x + 1, y - 2, "7ce8f8")


@cuello("collar_petardos")
def _(l, x, q):
    cordel(l, x, "ffd860", 9.5, 43.5, 4)
    for i, (a, b) in enumerate(curva_cuello(x, 7, 10, 47, 4)):
        s = (i - 3) * 0.7
        tubo(l, [(a, b - 2, 1.5), (a + s * 0.3, b + 4, 1.5)], ROJO, lambda u, v, d, t: "ffd860" if u < 0.2 or u > 0.84 else None)
    for a, b in ((-1, 59), (2, 60), (0, 57)):
        l.punto(x + a, b, "fff0a0")


# ---------------------------------------------------------------- 42. El bazar de Urumqi
@cabeza("doppa")
def _(l, x, y, q):
    R = r("14342c 1f5c48 2f7c5c 5ca480 a0d8b0")

    def f(u, v, a, b, k):
        d, e = (a - x + 40) % 9, b - (y - 7)
        if b > y - 4:
            return "fff4dc" if (a + b) % 4 == 0 else "d8405c" if b == y - 2 else None
        if abs(d - 4) + abs(e) < 2:
            return "ffd860"
        if abs(d - 4) + abs(e) in (3,) or (abs(d - 4), e) in ((0, -5), (1, -5), (0, 4)):
            return "fff4dc"
        if d == 8:
            return "d8405c"
    copa(l, x, y + 1, 15, 15, R, 0.84, f, 3)
    con_borde(l, lambda m: [m.rect(x - 1, y - 17, 3, 2, "ffd860"), m.linea([(x + 2, y - 16), (x + 8, y - 14)], "e84c60"), m.rect(x + 7, y - 14, 3, 5, "e84c60")], "5c1420")


@cuerpo("vestido_atlas")
def _():
    # Seda atlas: rayas con las puntas corridas, como tinta que se corre en el hilo
    C = ("f0b41c", "e03c68", "2c9c94", "fff0d0", "6c3ca0")

    def f(p):
        if p.dy < 3:
            return "ffd860"
        if p.puno or p.ruedo:
            return "e03c68"
        q = (p.dx + 60) % 10
        s = abs(q - 5) * 2 + (p.x * 7 % 3)
        t = (p.dy + s + (p.dx + 60) // 10 * 5) % 15
        return C[int(t // 3)]
    prenda("vestido_atlas", "opera", r("5c2430 f0b41c f0c850 ffe08c"), f)


@cabeza("clip_uvas")
def _(l, x, y, q):
    U = (r("3c1c5c 6c3c9c a070cc d8b0f4"), r("4c1c54 844090 b874b8 e8b8e4"))
    tubo(l, [(x + 2, y - 14, 1), (x + 9, y - 13, 1.2), (x + 14, y - 15, 1)], MADERA)
    for g in (190, 230):
        hojita(l, x + 7, y - 12, g, 10, 6)
    for j, n in enumerate((4, 3, 3, 2, 1)):
        for i in range(n):
            elipse(l, x + 10.5 + (i - (n - 1) / 2) * 3.8, y - 9 + j * 3, 2.3, 2.3, U[(i + j) % 2])


# ---------------------------------------------------------------- 43. Nieve en el Tianshan
@cabeza("loto_nieve")
def _(l, x, y, q):
    a, b = x + 10, y - 6
    for g in range(0, 360, 45):
        hojita(l, a, b, g + 20, 11, 4.6, r("3c6c64 6ca494 a0ccb4 d0ece0"))
    for R, k, n, d in ((r("7c94ac c4dce8 ecf8fc ffffff"), 7, 8, 0), (r("8c9c8c dce8d0 f8fce8 ffffff"), 4.6, 6, 0.4)):
        for i in range(n):
            t = i * 2 * math.pi / n + d
            tubo(l, [(a, b, 1.4), (a + math.cos(t) * k * 0.6, b + math.sin(t) * k * 0.6, 1.9), (a + math.cos(t) * k, b + math.sin(t) * k, 0.8)], R)
    elipse(l, a, b, 2.6, 2.6, r("5c2c5c 94508c c884b4 f0c0dc"))


@cabeza("gorro_piel")
def _(l, x, y, q):
    P = r("5c3820 94643c c49464 e8c498 fff0d4")
    for s in (-1, 1):
        tubo(l, [(x + 0.5 + s * 16, y - 3, 4), (x + 0.5 + s * 19, y + 6, 4.4), (x + 0.5 + s * 18, y + 14, 3)], P)
    copa(l, x, y - 3, 14, 14, r("4c1420 98283c c44450 e87870"), 0.7, lambda u, v, a, b, k: "ffd860" if (abs(a - x) + abs(b - y + 9)) == 4 or (a, b) == (x, y - 9) else None, 5)
    tubo(l, [(x - 16, y - 4, 4), (x - 8, y - 2, 4.6), (x + 0.5, y - 1, 4.8), (x + 9, y - 2, 4.6), (x + 17, y - 4, 4)], P, lambda u, v, s, t: P[4] if (int(s) * 5 + int(v * 6)) % 7 == 0 else P[1] if (int(s) * 3 + int(v * 5)) % 11 == 0 else None)


@cuello("bufanda_ruta")
def _(l, x, q):
    C = ("c8402c", "f0b43c", "2c7c84", "fff0d0")
    bufanda(l, x, r("5c2414 b8542c e08848 f8bc78 ffe4b4"), lambda u, v, a, b, k: C[(a if b == 0 else b) // 2 % 4] if (a if b == 0 else b) % 8 < 6 else None, flecos="ffd860")


# ---------------------------------------------------------------- 44. Té de Chaoshan
@cabeza("sombrero_yingge")
def _(l, x, y, q):
    # Tocado de héroe de la danza Yingge: banda con pompones y flor al frente
    R = r("5c1018 b02030 dc3c40 f8705c")
    copa(l, x, y - 2, 14, 10, r("0c1830 1c3c6c 2f64a4 5c98d0"), 0.72, lambda u, v, a, b, k: "ffd860" if (a - x + b) % 6 == 0 and v < 0.7 else None, 4)
    tubo(l, [(x - 16, y - 4, 2), (x - 8, y - 1, 2.6), (x + 0.5, y, 2.8), (x + 9, y - 1, 2.6), (x + 17, y - 4, 2)], R, lambda u, v, s, t: "ffd860" if abs(v) > 0.66 else None)
    for i, (a, b) in enumerate(corona(x, y - 13, 7, 13, -7)):
        elipse(l, a, b, 3, 3, (r("a87c1c f4c840 ffe88c fffce0"), r("7c2448 e4749c f8a8c0 ffdce4"), r("8c94b0 e4ecf4 ffffff ffffff"))[i % 3])
    elipse(l, x + 0.5, y - 5, 4.6, 4.6, R, dibujo=lambda u, v, t: "ffb0a0" if abs(math.sin(math.atan2(v, u) * 4)) < 0.25 else None)
    l.rect(x, y - 6, 2, 2, "ffd860")


@cuerpo("traje_yingge")
def _():
    def f(p):
        if p.dy < 3:
            return "ffd860"
        if p.manga:
            return ("8c1c28", "d03440", "ec5450", "fc8870")[p.k] if not p.puno else "ffd860"
        if p.dy in (13, 14, 15):
            return "d03440" if p.dy != 14 else "ff9c80"
        if p.ruedo:
            return "ffd860"
        if abs(p.dx) == 4 and p.dy < 13:
            return "ffd860"
        if (abs(p.dx) + p.dy) % 6 == 0:
            return "8cd8e8"
    prenda("traje_yingge", "tangzhuang", r("0c1838 1c4478 2c64a4 5894cc"), f)


@cara("pintura_yingge")
def _(l, a, b, q):
    # Cejas de llama, nariz blanca y mejillas rojas; los ojos quedan libres
    x = (a[0] + b[0]) // 2
    for (u, v), s in ((a, -1), (b, 1)):
        for i, (d, e) in enumerate(((-4, -6), (-2, -7), (0, -8), (2, -9), (4, -11), (6, -13))):
            l.rect(u + s * d - (s < 0), v + e, 2, 3 if i < 4 else 2, "e83c40")
            l.rect(u + s * d - (s < 0), v + e, 2, 1, "ffb040")
        for j in range(3):
            l.rect(u + s * 2 - (2 if s < 0 else 0), v + 4 + j, 3, 1, "e83c40" if j % 2 == 0 else "ffb040")
    for j in range(8):
        l.rect(x - (1 if j < 5 else 2), a[1] - 11 + j, 3 if j < 5 else 5, 1, ("fff4e4" if q == "baozi" else "4c9cd0") if j % 3 else "f0b040")
    l.punto(x, a[1] - 12, "ffd860")


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in A if i not in VIEJOS]:
        dibujar(id)
    print(len(A) - len(VIEJOS), "accesorios")
