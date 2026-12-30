"""Los 12 accesorios de la huerta de calabazas, Halloween, el bosque de setas y el café de gatos.

Uso: python3 herramientas/arte/accesorios_otono.py [id ...]
"""

import math
import sys

import accesorios_ciudades  # registra los anteriores primero
from accesorios_2027 import A, cabeza, cara, cuello, cuerpo, dibujar
from formas import elipse, tubo
from pez import _poli
from ropa import (
    CREMA, MADERA, ORO, ROJO, ROSA, VERDE, ala, bufanda, con_borde, copa, cordel, curva_cuello, florecita, forma, hojita, moño, pinta,
    prenda, r,
)

VIEJOS = set(A)
CALABAZA = r("7c3010 c85c18 ec8428 fcac48 ffd488")
OTOÑO = (r("6c1c14 b83c24 e06838 f8a070"), r("7c4c0c d09020 f4bc3c ffe48c"), r("7c3010 d06820 f09038 fcc070"), r("3c4c1c 748434 a8b850 d8e08c"))
MORADO = r("1c1030 34205c 543888 7c58b8 b494e0")


# ---------------------------------------------------------------- Huerta de calabazas
@cabeza("gorro_calabaza")
def _(l, x, y, q):
    for a, k in ((-11, 8), (12, 8), (-6, 9), (7, 9), (0.5, 8)):
        elipse(l, x + a, y - 7, k, 9.6, CALABAZA)
    tubo(l, [(x - 15, y, 1.8), (x + 0.5, y + 1, 2.2), (x + 16, y, 1.8)], CALABAZA)
    tubo(l, [(x + 0.5, y - 16, 2.6), (x + 1, y - 18, 1.9)], r("28482c 4c7c3c 6c9c4c a4c86c"))
    hojita(l, x + 2, y - 15, 10, 10, 5)
    tubo(l, [(x - 1, y - 15, 1), (x - 6, y - 17, 1), (x - 9, y - 14, 0.9)], VERDE[:4], borde=False)


@cuerpo("sueter_hojas")
def _():
    H = ((-5, 7, 0), (4, 8, 1), (-1, 13, 2), (11, 12, 0), (-11, 13, 1), (6, 15, 3), (-6, 18, 3), (12, 19, 2), (1, 20, 0))

    def f(p):
        if p.dy < 3:
            return "8c4c28" if p.x % 2 else "a8643c"
        if p.puno or p.ruedo:
            return "8c4c28" if p.x % 2 else "a8643c"
        for a, b, i in H:
            u, v = p.dx - a, p.dy - b
            # hoja de arce chiquita: cinco puntas y su tallo
            if -2 <= v <= 1 and -2 <= u <= 2 and ("..#..", "#.#.#", "#####", ".###.")[v + 2][u + 2] == "#":
                return OTOÑO[i][2]
            if (u, v) in ((0, 2), (0, 3)):
                return OTOÑO[i][1]
    prenda("sueter_hojas", "sueter", r("94784c e4ccA0 f8e8c8 fff8e4".lower()), f)


@cuello("guirnalda_hojas")
def _(l, x, q):
    cordel(l, x, "6c4428", 10, 43.5, 6)
    for i, (a, b) in enumerate(curva_cuello(x, 7, 10.5, 44, 6)):
        R = OTOÑO[i % 3]
        g = 90 + (a - x) * -3
        for d in (-52, 52, 0):
            hojita(l, a, b, g + d, 6 if d else 8, 3.4, R)
    elipse(l, x + 0.5, 50, 2.6, 2.4, CALABAZA)
    l.rect(x, 47, 1, 2, "4c7c3c")


# ---------------------------------------------------------------- Halloween
@cabeza("sombrero_bruja")
def _(l, x, y, q):
    forma(l, [(x - 12, y - 1), (x - 8, y - 11), (x - 3, y - 17), (x + 5, y - 19), (x + 13, y - 16), (x + 17, y - 11), (x + 12, y - 12), (x + 9, y - 11), (x + 11, y - 6), (x + 13, y - 1)], MORADO)
    ala(l, x, y, 24, 4.6, MORADO)
    tubo(l, [(x - 11, y - 4, 1.8), (x + 0.5, y - 2.6, 2.1), (x + 12, y - 4, 1.8)], r("7c3010 d06820 f09038 fcc070"))
    l.rect(x - 2, y - 6, 6, 6, "ffd860")
    l.rect(x, y - 4, 2, 2, "543888")
    for a, b in ((-4, -10), (3, -14), (6, -8)):
        l.punto(x + a, y + b, "ffe48c")
    elipse(l, x + 17, y - 10, 2, 2, ORO)


@cuerpo("capa_vampiro")
def _():
    def f(p):
        if p.dy < 5:
            return "b81c34" if p.dy > 1 else "f05860"
        if abs(p.dx) < 4 and p.dy < 18:
            # chaleco y pechera que asoman
            if abs(p.dx) < 2:
                return "ffffff" if p.dy % 4 else "c8c8dc"
            return "d02c40"
        if p.ruedo:
            return "b81c34"
    def broche(l, cx, q, pose):
        moño(l, cx, 48, 6, 3, ROJO)
        elipse(l, cx + 0.5, 48, 1.8, 1.8, ORO)
    prenda("capa_vampiro", "capa_estrellas", r("100c1c 241c38 342850 4c3c70"), f, broche)


@cara("gafas_murcielago")
def _(l, a, b, q):
    """Gafas redondas con un ala de murciélago a cada lado; el vidrio deja ver los ojos."""
    M = r("241640 5c3890 8c5ccc b48cf0")
    for s, (x, y) in ((-1, a), (1, b)):
        d = lambda n: x + 0.5 + s * n
        P = [(d(4), y - 4), (d(8), y - 10), (d(11), y - 7), (d(16), y - 8), (d(14), y - 3), (d(15), y + 2), (d(11), y), (d(8), y + 4), (d(4), y + 2)]
        forma(l, P, M)
        l.linea([(d(5), y - 3), (d(9), y - 7)], M[3])
        l.linea([(d(5), y - 2), (d(13), y - 5)], M[1])
        for v in range(-8, 9):
            for u in range(-8, 9):
                k = math.hypot(u - 0.0, v)
                if k < 4.6:
                    l.punto(x + u, y + v, (0, 0, 0, 0))
                elif k < 6.9:
                    l.punto(x + u, y + v, M[0] if k < 5.3 or k > 6.2 else "fc9c38")
        for e in (-3, 3):  # orejitas
            l.rect(x + e, y - 8, 1, 2, M[2])
    l.rect(a[0] + 6, a[1] - 1, b[0] - a[0] - 12, 2, M[0])
    l.rect(a[0] + 6, a[1] - 1, b[0] - a[0] - 12, 1, "fc9c38")


# ---------------------------------------------------------------- Bosque de setas
@cabeza("gorro_seta")
def _(l, x, y, q):
    R = r("7c1420 c42c30 e84c40 fc8468 ffc4a8")
    forma(l, [(x - 22, y), (x - 20, y - 8), (x - 12, y - 16), (x, y - 19), (x + 13, y - 16), (x + 21, y - 8), (x + 23, y)], R)
    tubo(l, [(x - 20, y, 1.9), (x + 0.5, y + 2, 2.6), (x + 21, y, 1.9)], r("a88c6c e4d0ac fcf0d8 ffffff"), lambda u, v, s, t: "d8bc94" if int(s) % 4 == 0 else None)
    for a, b, k in ((-13, -6, 2.8), (-4, -13, 3), (7, -11, 3.4), (15, -5, 2.4), (1, -5, 2), (-7, -4, 1.4)):
        elipse(l, x + a, y + b, k, k * 0.85, r("e0c4b8 fff4ec ffffff"), borde=False)


@cuerpo("vestido_setas")
def _():
    S = ((-4, 11), (4, 14), (-3, 18), (11, 18), (-11, 18))

    def f(p):
        if p.dy < 3:
            return "fff4e0" if p.x % 2 else "e0c8a0"
        if p.puno:
            return "fff4e0"
        if p.ruedo:
            return "fff4e0" if p.x % 3 else "d8bc94"
        if p.dy in (7, 8) and not p.manga:
            return "8c5c34" if p.dy == 8 else "b8844c"
        if not p.manga:
            for i, (a, b) in enumerate(S):
                u, v = p.dx - a, p.dy - b
                if v == 0 and abs(u) < 2 or v in (1, 2) and abs(u) < 3:
                    return "ffffff" if (u, v) in ((0, 0), (-2, 1), (1, 1), (0, 2)) else "e84c40"
                if v in (3, 4) and u in (0, -1):
                    return "fff0d0"
            if (p.dx * 3 + p.dy * 5) % 23 == 0:
                return "a8d078"
    prenda("vestido_setas", "opera", r("284828 4c7844 689858 8cb870"), f)


@cuello("bufanda_helecho")
def _(l, x, q):
    V = r("1c4430 2f7046 54a060 84c878 c0eca0")

    def hojas(u, v, a, b, t):
        # nervio claro y hojitas a los dos lados, solo en la punta que cae
        if b and abs(u - 0.5) < 0.12:
            return V[4]
        if b and (b + int(abs(u - 0.5) * 6)) % 3 == 0:
            return V[1]
    bufanda(l, x, V, hojas, flecos="c0eca0")
    tubo(l, [(x - 4, 50, 1.7), (x - 8, 54, 1.6), (x - 6, 58, 1.4), (x - 3, 56, 1.2)], (V[0], V[3], V[4]))


# ---------------------------------------------------------------- Café de gatos
@cabeza("diadema_gato")
def _(l, x, y, q):
    N = r("5c2c14 c46c28 f09840 fcbc70 ffe0ac")
    tubo(l, [(x - 18, y + 4, 1.4), (x - 14, y - 6, 1.6), (x + 0.5, y - 12, 1.8), (x + 15, y - 6, 1.6), (x + 19, y + 4, 1.4)], r("5c3444 9c5c74 d890a8"))
    for s in (-1, 1):
        c = x + 0.5 + s * 12
        forma(l, [(c - 7, y - 4 - (s < 0) * 0), (c + s * 4, y - 20), (c + 7, y - 4)] if s > 0 else [(c - 7, y - 4), (c - 4, y - 20), (c + 7, y - 4)], N)
        forma(l, [(c - 3, y - 5), (c + s * 3, y - 14), (c + 4, y - 5)], r("d87c94 f8a8b8 ffc8d0 ffdce0"))
    moño(l, x + 8, y - 9, 6, 3, ROSA)


@cuerpo("sueter_huellas")
def _():
    H = ((-6, 9), (5, 8), (0, 16), (-12, 15), (11, 15), (-6, 21), (7, 22))

    def f(p):
        if p.dy < 3 or p.puno or p.ruedo:
            return "fff0dc" if p.x % 2 else "e4c8a8"
        for a, b in H:
            u, v = p.dx - a, p.dy - b
            if (u, v) in ((-1, 0), (0, 0), (1, 0), (-1, 1), (0, 1), (1, 1), (-2, -1), (2, -1), (-1, -2), (1, -2)):
                return "fff0dc" if v < 1 or u else "f8a8b8"
    prenda("sueter_huellas", "sueter", r("5c3424 9c6448 b87c5c d4a07c"), f)


@cuello("collar_espina")
def _(l, x, q):
    cordel(l, x, "2c6484", 9, 43.5, 6)
    cordel(l, x, "6cc0d8", 9, 42.5, 6)
    B = r("7c8498 dce4ec ffffff ffffff")
    y = 53

    def espina(m):
        m.rect(x - 6, y, 14, 2, "f4f8fc")
        for a, h in ((-2, 3), (1, 3), (4, 2)):
            m.rect(x + a, y - h, 1, h * 2 + 2, "f4f8fc")
        forma(m, [(x - 11, y + 1), (x - 8, y - 3), (x - 4, y - 3), (x - 3, y + 1), (x - 4, y + 5), (x - 8, y + 5)], B)
        m.rect(x - 8, y - 1, 2, 2, "2c3448")
        forma(m, [(x + 6, y + 1), (x + 11, y - 4), (x + 10, y + 1), (x + 11, y + 6)], B)
    con_borde(l, espina, "2c4c6c")


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in A if i not in VIEJOS]:
        dibujar(id)
    print(len(A) - len(VIEJOS), "accesorios")
