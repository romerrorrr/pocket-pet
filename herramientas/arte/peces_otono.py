"""Los 12 peces de la huerta de calabazas, Halloween, el bosque de setas y el café de gatos (semanas 49 a 52).

Uso: python3 herramientas/arte/peces_otono.py [id ...]
"""

import math
import sys

import peces_ciudades  # registra los anteriores primero
from formas import Lienzo, elipse, tubo
from pez import X, aleta, manchas, pez, raya, recortar
from peces_2027 import P, nuevo, r
from ropa import forma

VIEJOS = set(P)


def ojo(l, x, y, h=4):
    l.rect(x, y, 4, h, "ffffff")
    l.rect(x, y + 1, 3, h - 1, "1b1322")
    l.punto(x, y + 1, "ffffff")


# ---------------------------------------------------------------- Huerta de calabazas
@nuevo("calabaza")
def _():
    N = r("7c3010 c85c18 ec8428 fcac48 ffd488")
    V = r("28482c 4c7c3c 84b454")
    l = Lienzo(66, 52)
    aleta(l, [(44, 28), (56, 18), (54, 29), (57, 41), (44, 33)], (44, 30), V, 7)

    def gajos(u, v, t):
        # los gajos se juntan arriba y abajo, como en una calabaza de verdad
        k = u / max(0.2, math.sqrt(max(0.02, 1 - v * v)))
        if any(abs(k - g) < 0.055 for g in (-0.62, -0.2, 0.26, 0.68)):
            return N[1]
    elipse(l, 28, 30, 19, 14.5, N, dibujo=gajos)
    tubo(l, [(28, 17, 3), (29, 12, 2.2), (33, 9, 1.9)], r("28482c 4c7c3c 6c9c4c a4c86c"))
    aleta(l, [(31, 15), (37, 10), (45, 12), (43, 18), (36, 19)], (31, 16), V, 6)
    tubo(l, [(24, 15, 0.8), (19, 12, 0.8), (17, 8, 0.8), (20, 6, 0.7)], V, borde=False)
    aleta(l, [(30, 33), (38, 31), (38, 38), (32, 38)], (30, 34), V, 4)
    ojo(l, 14, 25, 5)
    l.rect(16, 33, 3, 2, "f86c5c")
    l.linea([(10, 34), (13, 35)], N[0])
    l.contorno(X)
    return recortar(l)


@nuevo("mazorca")
def _():
    M = r("a86c14 d89c20 f4c43c fce07c fff4bc")
    V = r("34582c 5c8c3c 98c45c")
    l = Lienzo(76, 40)
    aleta(l, [(50, 20), (68, 8), (62, 19), (69, 33), (50, 24)], (49, 21), V, 8)

    def granos(u, v, s, t):
        # hileras de granos, corridas como en la mazorca
        f = int((v + 1) * 4.5)
        q = (int(s) + f % 2 * 2) % 4
        if u < 0.16:
            return None
        return M[1] if q == 0 else M[4] if q == 1 and v > -0.2 else None
    tubo(l, [(9, 20, 4), (18, 20, 8), (32, 20, 9), (46, 20, 8), (54, 20, 4)], M, granos)
    aleta(l, [(38, 12), (47, 7), (61, 14), (57, 20), (46, 17)], (59, 18), V, 6)
    aleta(l, [(36, 28), (46, 34), (61, 27), (57, 20), (45, 23)], (59, 22), V, 6)
    ojo(l, 11, 15, 5)
    l.linea([(7, 23), (10, 24)], M[0])
    l.contorno(X)
    return recortar(l)


@nuevo("tarta_raya")
def _():
    def reja(a, b):
        d = math.hypot(a, b)
        if d > 0.84:
            return "b87434" if int(math.atan2(b, a) * 7) % 2 else "f0bc78"
        if a < -0.3 and abs(b) < 0.55:
            return None
        u, v = (a + b) * 3.6, (a - b) * 3.6
        if abs(u % 1 - 0.5) < 0.17 or abs(v % 1 - 0.5) < 0.17:
            return "fcd898" if b < 0.2 else "e8b06c"
        return "d86420" if b < 0.25 else "b84c18"
    return raya(38, r("7c4420 b87434 dca05c f0bc78 fce0b0"), reja, cola="b87434")


# ---------------------------------------------------------------- Halloween
@nuevo("fantasmita")
def _():
    B = r("7c84b4 bcc4e4 dce4f8 f4f8ff ffffff")
    l = Lienzo(74, 46)
    # una sábana que nada: la cola se deshace en tres puntas
    forma(l, [(10, 24), (12, 15), (19, 9), (28, 8), (38, 11), (47, 16), (56, 14), (66, 7), (62, 17), (69, 20), (61, 25), (66, 35), (54, 31), (46, 33), (41, 38), (36, 33), (30, 38), (25, 33), (18, 36), (12, 31)], B)
    for x, h in ((36, 25), (47, 21)):
        l.linea([(x, h), (x + 4, h - 5)], B[1])
    for x in (17, 27):
        l.rect(x, 18, 4, 6, "2c2848")
        l.rect(x, 19, 1, 2, "ffffff")
    elipse(l, 23.5, 28, 2.4, 2.8, r("2c2848 5c3c64 5c3c64"), borde=False)
    for x in (14, 31):
        l.rect(x, 26, 3, 1, "f8a8c8")
    tubo(l, [(33, 27, 1.8), (38, 25, 1.6), (41, 21, 1.2)], B)
    l.contorno(X)
    for x, y in ((6, 10), (50, 5), (56, 40)):
        l.estrella(x, y, "b4a4f0", "ffffff")
    return recortar(l)


@nuevo("pez_murcielago")
def _():
    M = r("241834 3c2858 5c4080 8460ac b490d4")

    def alas(l, F):
        for s, k in ((1, 1), (0, 0.8)):
            x, y = F.px(0.52) - (1 - s) * 7, F.top(0.5) + 4
            # dedos largos y el borde festoneado de un ala de murciélago
            aleta(l, [(x - 2, y), (x + 3, y - 11 * k), (x + 11, y - 18 * k), (x + 18, y - 16 * k), (x + 28, y - 13 * k), (x + 23, y - 9 * k), (x + 25, y - 3 * k), (x + 17, y - 5 * k), (x + 14, y + 2)], (x, y), (M[0], M[2] if s else M[1], M[3] if s else M[2]), 5, (M[1], 0.93))

    def orejas(l, F):
        for t in (0.13, 0.28):
            x, y = F.px(t), F.top(t) + 2
            forma(l, [(x - 3, y), (x - 1, y - 8), (x + 4, y + 1)], M)
            l.rect(int(x) - 1, int(y) - 3, 1, 3, "f09cb8")

    def boca(l, F):
        l.rect(int(F.px(0.06)), int(F.cy) + 5, 1, 2, "ffffff")
        l.rect(int(F.px(0.13)), int(F.cy) + 5, 1, 2, "ffffff")

    def todo(l, F):
        alas(l, F)
        orejas(l, F)
    return pez(38, 21, "redondo", r("3c2858 5c4080 7c58a4 a888c8 d0b8e4"), r("241834 5c4080 8460ac"), ("horquilla", 0.3, 1.1), None, (0.6, 0.82, 0.2), 0.16, 0.12, None, ojo="fcd040", detras=todo, delante=boca)


@nuevo("caramelo")
def _():
    l = Lienzo(66, 36)
    R = r("a82c50 e45c84 fc9cb4 ffd0dc")
    for s in (-1, 1):
        aleta(l, [(33 + s * 11, 18), (33 + s * 25, 7), (33 + s * 21, 13), (33 + s * 26, 18), (33 + s * 21, 23), (33 + s * 25, 29)] if s > 0 else [(23, 16), (14, 12), (12, 18), (14, 24), (23, 20)], (33 + s * 11, 18), R[:3], 6)

    def giro(u, v, t):
        a = math.atan2(v, u) + math.hypot(u, v) * 2.2
        return ("fff8f0", "f06c34", "fff8f0", "f8b838")[int((a + 9) / (math.pi / 3.5)) % 4]
    elipse(l, 32, 18, 13, 11, r("8c3018 f06c34 f8b838 fff0c0"), dibujo=giro)
    ojo(l, 23, 13)
    l.linea([(21, 21), (24, 23), (26, 22)], "7c2c2c")
    l.linea([(29, 10), (33, 9)], "ffffff")
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Bosque de setas
@nuevo("amanita")
def _():
    R = r("7c1420 c42c30 e84c40 fc8468 ffc4a8")
    C = r("a87c54 dcbc90 f4e4c8 fffaf0 ffffff")
    l = Lienzo(66, 54)
    aleta(l, [(42, 32), (54, 22), (52, 33), (55, 44), (42, 36)], (42, 34), C[:3], 6)
    elipse(l, 28, 34, 17, 11, C)
    aleta(l, [(28, 36), (36, 35), (36, 42), (30, 41)], (28, 37), C[:3], 4)
    forma(l, [(6, 28), (8, 18), (16, 9), (28, 5), (40, 9), (48, 18), (50, 28), (28, 26)], R)
    tubo(l, [(8, 28, 1.7), (28, 25, 2), (48, 28, 1.7)], r("a88c6c e4d0ac fcf0d8 ffffff"))
    for x, y, k in ((18, 14, 2.6), (30, 11, 3.2), (40, 17, 2.8), (25, 20, 1.8), (12, 21, 1.7), (34, 20, 1.4)):
        elipse(l, x, y, k, k * 0.85, r("e0d0c8 fff8f0 ffffff"), borde=False)
    ojo(l, 15, 31, 5)
    l.rect(19, 38, 3, 2, "f8a090")
    l.linea([(12, 38), (15, 39)], "8c5c3c")
    l.contorno(X)
    return recortar(l)


@nuevo("medusa_seta")
def _():
    C = r("1c5474 2c8ca4 54c4c8 94f0dc e4fff4")
    l = Lienzo(56, 62)
    for i, (x, h, d) in enumerate(((17, 48, -3), (23, 55, 2), (29, 51, -2), (35, 56, 3), (41, 47, 3))):
        tubo(l, [(x, 25, 1.4), (x + d, 33, 1.3), (x - d, 41, 1.1), (x + d, h, 0.8)], (C[0], C[2 + i % 2], C[4]), borde=False)
    forma(l, [(8, 25), (10, 16), (17, 9), (28, 6), (39, 9), (46, 16), (48, 25), (42, 28), (28, 29), (14, 28)], C)
    tubo(l, [(10, 26, 1.8), (28, 29, 2), (46, 26, 1.8)], r("2c8ca4 94f0dc e4fff4"), borde=False)
    for x, y, k in ((18, 15, 2.2), (29, 11, 2.6), (39, 16, 2.1), (24, 21, 1.3), (34, 21, 1.4)):
        elipse(l, x, y, k, k * 0.8, r("94f0dc e4fff4 ffffff"), borde=False)
    for x in (21, 32):
        l.rect(x, 24, 2, 3, "143c54")
        l.punto(x, 24, "ffffff")
    l.linea([(26, 27), (28, 27)], "143c54")
    l.contorno(X)
    for x, y in ((6, 8), (50, 9), (8, 42), (50, 38)):
        l.estrella(x, y, "7cecd4", "ffffff")
    return recortar(l)


@nuevo("erizo")
def _():
    E = r("3c2418 6c4428 98683c c49c68 ecd0a0")
    l = Lienzo(66, 44)
    aleta(l, [(46, 24), (57, 17), (55, 25), (58, 34), (46, 28)], (46, 26), r("8c5c34 c89864 f0d0a0"), 6)
    # púas en abanico, por capas
    for k, n, c in ((17, 19, E[0]), (14.5, 17, E[2]), (11.5, 14, E[1])):
        for i in range(n):
            a = math.radians(-172 + i * (196 / (n - 1)))
            x, y = 32 + math.cos(a) * 9, 25 + math.sin(a) * 6
            l.linea([(x, y), (32 + math.cos(a) * k, 25 + math.sin(a) * k * 0.92)], c, 2)
            if k != 17:
                l.punto(32 + math.cos(a) * k, 25 + math.sin(a) * k * 0.92, E[4])
    elipse(l, 32, 25, 12, 9, E[:4], borde=False, dibujo=lambda u, v, t: E[3] if (int(u * 12 + 20) + int(v * 9 + 20) * 2) % 5 == 0 else None)
    forma(l, [(6, 26), (13, 20), (21, 18), (26, 22), (29, 32), (22, 35), (12, 31)], r("8c5c34 d8ac78 f0d0a0 fce8c8"))
    elipse(l, 25, 18, 3, 3, r("6c4428 d8a084 f0c4a8"))
    elipse(l, 7, 26, 2, 2, r("1b1322 3c2c34 6c5c64"), borde=False)
    elipse(l, 28, 33, 11, 3, r("d8ac78 f0d0a0 fce8c8"), borde=False)
    l.rect(14, 23, 3, 3, "1b1322")
    l.punto(14, 23, "ffffff")
    l.rect(17, 28, 3, 1, "f49c94")
    aleta(l, [(28, 32), (36, 32), (35, 38), (30, 37)], (28, 32), r("8c5c34 c89864 f0d0a0"), 4)
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Café de gatos
@nuevo("pez_calico")
def _():
    def orejas(l, F):
        for t, c in ((0.1, "f09840"), (0.27, "4c3c44")):
            x, y = F.px(t), F.top(t) + 2
            forma(l, [(x - 4, y + 1), (x - 1, y - 9), (x + 5, y)], (X, c, c, c))
            l.rect(int(x) - 1, int(y) - 4, 2, 4, "f8b0bc")

    def bigotes(l, F):
        l.rect(int(F.px(0.0)), int(F.cy), 2, 2, "f0849c")
    m = manchas((4, 7, 0.55, r("d87c28 f09840 fcbc70")), (9, 7, 0.66, r("2c2028 4c3c44 6c5864")))
    return pez(48, 24, "redondo", r("ffffff fcf8f4 f4ece8 dcd0d4"), r("b8a8b0 ece4e4 ffffff"), ("espada", 0.34, 1.2), (0.42, 0.74, 0.18, "baja"), (0.62, 0.82, 0.16), 0.18, 0.15, lambda t, v, x, y: m(t, v, x, y) if t > 0.2 else ("f09840" if v < 0.3 and t < 0.16 else None), ojo="8cd070", detras=orejas, delante=bigotes, brillos="ffd8e4", tam_ojo=3)


@nuevo("ovillo")
def _():
    A = r("7c2c5c c0548c e87cac fcacc8 ffdce8")
    l = Lienzo(66, 44)
    # la hebra suelta hace de cola
    tubo(l, [(38, 28, 1.4), (47, 33, 1.4), (53, 26, 1.4), (47, 20, 1.4), (54, 13, 1.4), (60, 17, 1.2)], (A[0], A[2], A[3]))

    def hebras(u, v, t):
        if u + v * 0.4 < -0.18:
            q = (u * 0.35 + v) * 5.4
        elif v < 0.1:
            q = (u - v * 0.7) * 5.4
        else:
            q = (u + v * 1.2) * 5.4
        q = q % 1
        return A[1] if q < 0.24 else A[4] if 0.5 < q < 0.7 and v < 0.3 else None
    elipse(l, 26, 23, 15, 14, A, dibujo=hebras)
    l.linea([(30, 5), (22, 15)], "e4c890", 2)
    l.linea([(38, 7), (28, 14)], "c89c5c", 2)
    for x, y in ((30, 4), (39, 6)):
        elipse(l, x, y, 2, 2, r("a86c2c e8b45c ffe4a0"))
    ojo(l, 15, 19, 5)
    l.rect(17, 27, 3, 2, "f0547c")
    l.linea([(12, 28), (15, 29)], A[0])
    aleta(l, [(26, 26), (34, 24), (35, 31), (28, 31)], (26, 27), (A[0], A[2], A[4]), 4)
    l.contorno(X)
    return recortar(l)


@nuevo("galleta_pez")
def _():
    G = r("8c5424 c8843c e4ac60 f8d08c ffe8b8")
    l = Lienzo(58, 34)
    P = [(6, 17), (12, 9), (22, 6), (32, 9), (39, 15), (50, 7), (49, 17), (50, 27), (39, 19), (32, 25), (22, 28), (12, 25)]
    forma(l, P, G)
    for x, y in ((25, 12), (31, 15), (25, 19), (31, 20), (20, 23), (45, 13), (45, 21), (37, 16)):
        l.rect(x, y, 2, 1, G[1])
        l.rect(x, y + 1, 2, 1, G[4])
    for i in range(3):  # escamas marcadas con el molde
        l.linea([(20 + i * 5, 12), (22 + i * 5, 17), (20 + i * 5, 22)], G[1])
    ojo(l, 12, 13)
    l.linea([(9, 20), (12, 21)], G[0])
    l.rect(14, 19, 3, 1, "f09878")
    l.contorno(X)
    return recortar(l)


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in P if i not in VIEJOS]:
        P[id]().guardar(f"pesca/pez_{id}.png")
    print(len(P) - len(VIEJOS), "peces")
