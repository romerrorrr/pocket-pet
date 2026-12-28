"""Los 12 accesorios de Zhuhai, Shanghái, Chengdu y Harbin. Se suman a los de accesorios_china.py.

Uso: python3 herramientas/arte/accesorios_ciudades.py [id ...]
"""

import math
import sys

import accesorios_china  # registra los anteriores primero
from accesorios_2027 import A, cabeza, cara, cuello, cuerpo, dibujar
from accesorios_china import NEGRO, broche
from formas import elipse, tubo
from pez import _poli
from ropa import (
    CREMA, MADERA, ORO, ROJO, ROSA, VERDE, ala, con_borde, copa, corona, curva_cuello, florecita, forma, hojita, moño,
    pinta, prenda, r,
)

VIEJOS = set(A)
NACAR = r("a08cb0 dcccec f8f0fc ffffff ffffff")


# ---------------------------------------------------------------- Zhuhai
@cabeza("corona_perla")
def _(l, x, y, q):
    C = (r("8c4460 e08ca4 f8b8c4 ffe0dc fff8f0"), r("2c6c7c 5cacb4 94d8d4 d0f4ec ffffff"))
    for a, b, g, k, i in ((-12, -3, -118, 10, 1), (13, -3, -62, 10, 1), (-7, -4, -105, 13, 0), (8, -4, -75, 13, 0), (0, -4, -90, 16, 1)):
        # abanico de concha: gajos que salen de un punto
        t = math.radians(g)
        P = [(x + 0.5 + a - math.sin(t) * 2, y + b + math.cos(t) * 2)]
        for j in range(9):
            s = t + (j - 4) * 0.17
            P.append((x + 0.5 + a + math.cos(s) * k, max(2, y + b + math.sin(s) * k)))
        P.append((x + 0.5 + a + math.sin(t) * 2, y + b - math.cos(t) * 2))
        R = C[i]
        ox, oy = x + 0.5 + a, y + b
        forma(l, P, R, lambda u, v, c, d, n, R=R, ox=ox, oy=oy: R[1] if abs(math.sin(math.atan2(d - oy, c - ox + 0.01) * 9)) < 0.3 else None)
    tubo(l, [(x - 16, y - 4, 1.4), (x - 8, y - 1, 1.8), (x + 0.5, y, 2), (x + 9, y - 1, 1.8), (x + 17, y - 4, 1.4)], ORO)
    for a, b in ((-12, -3), (-7, -1), (8, -1), (13, -3)):
        elipse(l, x + a + 0.5, y + b, 1.9, 1.9, NACAR)
    elipse(l, x + 0.5, y - 2, 4, 4, NACAR)
    l.rect(x - 2, y - 4, 2, 1, "ffffff")


@cuerpo("vestido_olas")
def _():
    T = ("ecfcf8", "9ce0dc", "5cb8c8", "3c8cb0", "2c6494")

    def f(p):
        if p.dy < 3:
            return "fff4fc" if p.x % 2 else "dcc4ec"
        if p.puno:
            return "ffffff"
        if p.manga:
            return ("4c9cb0", "a8e4e0", "c8f4ec", "ecfcf8")[p.k]
        # olas en capas, cada una más honda y con su espuma
        c = p.dy + (1.6 * math.sin((p.x + p.dy // 6 * 3) * 0.9))
        n = int(c // 6)
        if c % 6 < 1.1 and n > 0:
            return "ffffff"
        return T[min(4, n)]

    def perlas(l, cx, q, pose):
        for a, b in ((-2, 48), (0, 49), (2, 48)):
            l.punto(cx + a, b, "fff4fc")
    prenda("vestido_olas", "opera", r("1c4c74 5cb8c8 9ce0dc ecfcf8"), f, perlas)


@cuello("cuello_marinero")
def _(l, x, q):
    M = r("142c54 24508c 3470b4 64a0dc")
    for s in (-1, 1):
        forma(l, [(x + 0.5, 47), (x + 0.5 + s * 4, 43), (x + 0.5 + s * 12, 43), (x + 0.5 + s * 15, 51), (x + 0.5 + s * 11, 55), (x + 0.5 + s * 3, 51)], M)
        d = lambda n: x + s * n + (s > 0)
        l.linea([(d(5), 50), (d(10), 53), (d(13), 50), (d(11), 44)], "ffffff")
    moño(l, x, 50, 8, 4, r("7c2448 e4688c f8a0b4 ffd4dc"))
    elipse(l, x + 0.5, 50, 2.9, 2.9, NACAR)
    for s in (-1, 1):
        tubo(l, [(x + 0.5 + s, 53, 1.2), (x + 0.5 + s * 3, 58, 1.5)], r("7c2448 e4688c f8a0b4 ffd4dc"))


# ---------------------------------------------------------------- Shanghái
@cabeza("sombrero_fedora")
def _(l, x, y, q):
    F = r("2c2430 5c4c58 847080 ac98a0 d4c4c4")
    ala(l, x, y - 1, 24, 5, F)
    forma(l, [(x - 14, y - 2), (x - 12, y - 14), (x - 8, y - 17), (x - 3, y - 16), (x + 1, y - 14), (x + 5, y - 16), (x + 9, y - 17), (x + 13, y - 14), (x + 15, y - 2)], F, lambda u, v, a, b, k: F[1] if abs(a - x) < 2 and v < 0.4 else None)
    tubo(l, [(x - 13, y - 4, 1.9), (x + 0.5, y - 3, 2.1), (x + 14, y - 4, 1.9)], r("4c0c1c 98203c c83c54 f07c84"))
    for g, c in ((-112, r("0c5c50 2c9c84 74d4b4 c8f8e0")), (-88, r("7a4a14 e8b030 ffd860 fff4b0"))):
        a = math.radians(g + 20)
        tubo(l, [(x + 10, y - 4, 0.8), (x + 10 + math.cos(a) * 7, y - 4 + math.sin(a) * 7, 1.8), (x + 11 + math.cos(a) * 14, max(2, y - 4 + math.sin(a) * 14), 0.7)], c)
    elipse(l, x + 10, y - 4, 2.2, 2.2, ORO)


@cuello("boa_plumas")
def _(l, x, q):
    B = r("5c1040 b03078 e05ca0 f898c4 ffd8ec")
    P = [(x + 11, 46), (x + 12, 50), (x + 11, 54), (x + 9, 58)] + [(x - 10, 47), (x - 11, 51), (x - 10, 55)]
    P += curva_cuello(x, 9, 11, 43, 4)
    m = []
    for i, (a, b) in enumerate(P):
        k = 3.6 if i % 2 else 4
        elipse(l, a, b, k, k - 0.6, B)
    for i, (a, b) in enumerate(P):  # barbas de pluma en el borde y adentro
        for j in range(4):
            t = i * 1.3 + j * 1.6
            u, v = a + math.cos(t) * 2, b + math.sin(t) * 1.6
            l.punto(int(u), int(v), B[4] if j < 2 else B[1])


@cuerpo("vestido_deco")
def _():
    def f(p):
        if p.dy < 3:
            return "ffe08c"
        if p.manga:
            return ("0c3c3c", "1c6c64", "2c8c7c", "5cb8a0")[p.k] if not p.puno else "ffe08c"
        if p.dy > 19 or p.ruedo:  # flecos
            return "ffe08c" if p.x % 2 else "b8882c"
        if p.dy in (18, 19):
            return "fff4cc" if p.x % 3 else "e8b030"
        # escamas en abanico, con filo dorado
        f = p.dy // 5
        a, b = (p.dx + 40 + (f % 2) * 4) % 8 - 4, p.dy % 5
        d = math.hypot(a, 5 - b)
        if 3.6 < d < 4.6:
            return "f0c860"
        if d < 1.6:
            return "ffe8a4"
    prenda("vestido_deco", "opera", r("08302c 14584c 1c7464 3ca08c"), f, lambda l, cx, q, pose: [l.punto(cx + a, 46 + b, "fff8e8") for a, b in ((-4, 0), (-3, 1), (-1, 2), (1, 2), (3, 1), (4, 0))])


# ---------------------------------------------------------------- Chengdu
@cabeza("gorro_panda")
def _(l, x, y, q):
    B = r("9c98a8 d8d8e0 f4f4f8 ffffff ffffff")
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 13, y - 13, 5, 4.6, NEGRO)
        elipse(l, x + 0.5 + s * 13, y - 12.5, 2.4, 2.2, r("3c3848 6c6478 8c8498"), borde=False)
        tubo(l, [(x + 0.5 + s * 16, y - 1, 3), (x + 0.5 + s * 18, y + 7, 3), (x + 0.5 + s * 17, y + 12, 2.4)], NEGRO)
        elipse(l, x + 0.5 + s * 17, y + 15, 3.2, 3.2, B)
    copa(l, x, y + 1, 17, 17, B, 0.66, None, 6)
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 6, y - 7, 3.4, 3.4, NEGRO[1:4], borde=False)
        l.rect(int(x + s * 6), y - 9, 2, 2, "ffffff")
    l.rect(x - 1, y - 5, 3, 2, "241c30")
    l.punto(x, y - 3, "5c5468")
    for s in (-1, 1):
        l.rect(x + s * 10 - (s > 0), y - 5, 2, 1, "f8b4bc")
    hojita(l, x + 1, y - 14, -60, 8, 4)
    hojita(l, x + 1, y - 14, -130, 7, 3.6)


@cara("mascara_sichuan")
def _(l, a, b, q):
    """Media máscara de cambia-caras: deja libres los ojos y la boca."""
    x, y = (a[0] + b[0]) // 2, a[1]
    izq = [(0, -13), (-5, -14), (-11, -11), (-15, -6), (-15, 1), (-12, 5), (-6, 5), (-3, 3), (0, 5)]
    P = _poli([(x + u, y + v) for u, v in izq] + [(x + 1 - u, y + v) for u, v in izq[::-1]])
    P = {(u, v) for u, v in P if not any(((u - ex) / 5) ** 2 + ((v - ey - 0.5) / 4.4) ** 2 < 1 for ex, ey in (a, b))}

    def f(u, v, o):
        d, e = abs(u - x - 0.5), v - y
        if o:
            return "5c1018" if (u, v) not in P or e < 5 else "5c1018"
        if d < 2 and e > -9:
            return "fff4e4" if e > -2 else "ffd860"
        if d < 3 and e <= -9:
            return "ffd860"
        # cejas de llama y remolinos
        if abs(e + 6 + (d - 3) * 0.45) < 1.1 and d < 13:
            return "241c2c"
        if abs(e + 8.4 + (d - 3) * 0.4) < 0.8 and d < 12:
            return "ffd860"
        if d > 11 and e > -1:
            return "fff4e4" if (int(d) + e) % 3 == 0 else "2c84c0"
        return "f06058" if u < x and e < -3 else "d83040"
    pinta(l, P, f)


@cuerpo("chaqueta_bambu")
def _():
    def f(p):
        if p.dy < 3:
            return "1c4430" if p.dy < 2 else "e8d078"
        if p.puno or p.ruedo:
            return "1c4430" if not p.orilla else "143424"
        if p.dx in (0, 1) and not p.manga:
            return "1c4430" if p.dx else "e8d078"
        # cañas con sus nudos y hojitas
        a, b = (p.dx + 61) % 7, (p.dy + (p.dx + 61) // 7 * 3) % 7
        if a == 2:
            return "c8ec88" if b else "1c4c34"
        if (a, b) in ((3, 2), (4, 3), (5, 4), (4, 2), (1, 5), (0, 6), (1, 4)):
            return "94d070"
    def nudos(l, cx, q, pose):
        for y in (48, 53):
            broche(l, cx, y, "e8d078", 2)
    prenda("chaqueta_bambu", "tangzhuang", r("123c2c 2c7450 3c8c60 5cac78"), f, nudos)


# ---------------------------------------------------------------- Harbin
@cabeza("orejeras_tanghulu")
def _(l, x, y, q):
    R = r("6c0c18 b81c28 e83c3c fc7c6c ffd0c0")
    tubo(l, [(x - 18, y + 6, 1.5), (x - 15, y - 7, 1.6), (x - 7, y - 14, 1.7), (x + 0.5, y - 16, 1.7), (x + 8, y - 14, 1.7), (x + 16, y - 7, 1.6), (x + 19, y + 6, 1.5)], r("a87c4c e4c890 fff0c8"))
    for i, (a, b) in enumerate(((-15, -6), (16, -6), (-9, -12), (10, -12), (0.5, -14))):
        elipse(l, x + a, y + b, 5, 4.8, R)
        l.rect(int(x + a) - 3, int(y + b) - 2, 2, 1, "ffffff")
        l.punto(int(x + a) + 1, int(y + b) + 2, "ffe8c0")
        l.punto(int(x + a) + 2, int(y + b) - 1, "ffe8c0")
        l.punto(int(x + a) - 1, int(y + b) + 1, "ffe8c0")
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 19, y + 9, 5.4, 6, r("a89cac e4dce4 fcf8fc ffffff"), dibujo=lambda u, v, t: "d8ccd8" if (int(u * 6 + 9) * 3 + int(v * 6 + 9) * 5) % 11 == 0 else None)


@cuerpo("abrigo_dongbei")
def _():
    # El abrigo acolchado rojo de flores grandes del noreste
    F = ((-7, 9, 0), (1, 7, 1), (8, 10, 0), (-2, 14, 0), (-9, 16, 1), (6, 16, 1), (14, 15, 0), (-15, 13, 0), (-13, 20, 0), (1, 20, 0), (12, 21, 1))

    def f(p):
        if p.dy < 2:
            return "f8f4f8" if p.x % 3 else "d4ccd8"
        if p.puno or p.ruedo:
            return "f8f4f8" if (p.x + p.y) % 3 else "d4ccd8"
        for a, b, i in F:
            u, v = p.dx - a, p.dy - b
            if (u, v) in ((0, 0), (1, 0)):
                return "ffd860"
            if abs(u - 0.5) + abs(v) < 3.2 and abs(v) < 3 and abs(u - 0.5) < 2.6:
                return (("f04c90", "fcb0d0"), ("f4c0d8", "ffffff"))[i][u + v < 1]
            if (u, v) in ((3, 2), (4, 2), (3, 3), (-2, -3), (-3, -2), (-3, -3)):
                return "68c464" if v < 3 else "2f8450"

    prenda("abrigo_dongbei", "sueter", r("5c0c18 c42434 dc3840 f46058"), f)


@cuello("cuello_pompones")
def _(l, x, q):
    B = r("9c94ac d8d0e0 f4f0f8 ffffff ffffff")
    tubo(l, [(x - 11, 43, 3.4), (x - 5, 46, 4), (x + 0.5, 47, 4.2), (x + 6, 46, 4), (x + 12, 43, 3.4)], B, lambda u, v, s, t: "d8d0e0" if (int(s) * 5 + int(v * 6 + 9) * 3) % 11 == 0 else None)
    for s, h in ((-1, 57), (1, 59)):
        l.linea([(x + s, 50), (x + s * 4, h - 3)], "a81c2c", 2)
        elipse(l, x + 0.5 + s * 4.5, h, 3.6, 3.4, r("5c1420 b8283c e85058 fca090"), dibujo=lambda u, v, t: "fcc0b0" if (int(u * 5 + 9) + int(v * 5 + 9) * 2) % 7 == 0 else None)
    moño(l, x, 49, 5, 3, ROJO)


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in A if i not in VIEJOS]:
        dibujar(id)
    print(len(A) - len(VIEJOS), "accesorios")
