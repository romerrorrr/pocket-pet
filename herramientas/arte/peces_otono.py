"""Los 12 peces de la huerta de calabazas, Halloween, el bosque de setas y el café de gatos (semanas 49 a 52).

Uso: python3 herramientas/arte/peces_otono.py [id ...]
"""

import math
import sys

import peces_ciudades  # registra los anteriores primero
from formas import Lienzo, elipse, tubo
from pez import X, aleta, destellos, junta, manchas, mezcla, pez, raya, recortar, ruido
from peces_2027 import P, nuevo, r
from ropa import forma

VIEJOS = set(P)


def ojo(l, x, y, h=4):
    l.rect(x, y, 4, h, "ffffff")
    l.rect(x, y + 1, 3, h - 1, "1b1322")
    l.punto(x, y + 1, "ffffff")


def hoja(l, x, y, ang, L, w, R):
    """Hoja con borde y nervio."""
    a = math.radians(ang)
    dx, dy = math.cos(a), math.sin(a)
    tubo(l, [(x, y, 0.8), (x + dx * L * 0.45, y + dy * L * 0.45, w / 2), (x + dx * L, y + dy * L, 0.5)], R, lambda u, v, s, t: R[-1] if abs(v) < 0.24 and u < 0.85 else None)


# ---------------------------------------------------------------- Huerta de calabazas
@nuevo("calabaza")
def _():
    N = r("7c3010 c85c18 ec8428 fcac48 ffd488")
    V = r("1f4a30 2f7046 5c9c4c a4c86c")

    def gajos(t, v, x, y):
        # los gajos bajan del tallo y se juntan arriba y abajo
        k = (t - 0.44) / max(0.2, math.sqrt(max(0.03, 1 - (v * 2 - 1) ** 2)))
        for g in (-0.27, -0.06, 0.16, 0.36):
            if abs(k - g) < 0.022:
                return N[1] if v < 0.8 else N[0]
            if 0 < k - g - 0.02 < 0.05 and v < 0.5:
                return N[4] if v < 0.3 else N[3]

    def encima(l, F):
        x, y = F.px(0.36), F.top(0.36)
        tubo(l, [(x, y + 2, 2.6), (x + 1, y - 3, 2), (x + 5, y - 6, 1.7)], V)
        hoja(l, x + 2, y - 1, -18, 14, 8, r("1f4a30 3c7c40 6cac50 a8d470"))
        tubo(l, [(x - 2, y - 1, 0.8), (x - 7, y - 4, 0.8), (x - 8, y - 9, 0.8), (x - 4, y - 9, 0.7), (x - 5, y - 6, 0.6)], V[1:], borde=False)
        l.rect(int(F.px(0.2)), int(F.cy) + 4, 3, 2, "f86c5c")
    return pez(38, 30, "redondo", r("fcb858 fca840 f09030 e07820 c86018"), r("2f7046 6cac50 a8d470"), ("velo", 0.62, 1.2), None, (0.56, 0.84, 0.3, "velo"), 0.26, 0.26, gajos, ojo="fff0c0", delante=encima, tam_ojo=3, branquia=False, orla=("d8f09c", 0.9))


@nuevo("mazorca")
def _():
    M = r("b87818 e0a424 f4c43c fce07c fff4bc")
    V = r("2c5c34 5c9440 a4cc64")

    def granos(t, v, x, y):
        # hileras de granos redondos, corridas como en la mazorca
        if t < 0.2:
            return M[3] if v < 0.5 else M[2]
        f, q = int(y + 40) // 3, int(y + 40) % 3
        c = (int(x) + f % 2 * 2) % 4
        if c == 3 or q == 2:
            return M[1] if v < 0.75 else M[0]
        return M[4] if c == 0 and q == 0 and v < 0.7 else M[3] if v < 0.45 else M[2]

    def chala(l, F):
        # las hojas de la mazorca se abren atrás, y las barbas quedan flotando
        x, y = F.px(0.98), F.cy
        for k, d in enumerate((-9, -4, 1, 6, 10)):
            tubo(l, [(x + 8, y + d * 0.3, 0.8), (x + 18, y + d * 0.8, 0.8), (x + 20 + k % 2 * 3, y + d * 1.1, 0.7)], r("8c4c2c d08c50 f0bc80"), borde=False)

    def hojas(l, F):
        x, y = F.px(0.72), F.cy
        for s in (-1, 1):
            aleta(l, [(x - 4, y + s * 6), (x + 6, y + s * 13), (x + 17, y + s * 14), (x + 26, y + s * 11), (x + 19, y + s * 6), (x + 14, y + s * 2), (x + 4, y + s * 3)], (x - 6, y + s * 5), V, 8, ("d0e890", 0.93))
        aleta(l, [(x + 4, y - 4), (x + 20, y - 4), (x + 27, y), (x + 20, y + 4), (x + 4, y + 4)], (x - 2, y), V, 9)
    return pez(50, 18, "torpedo", M[::-1], V, ("punta", 0.2, 0.8), None, (0.3, 0.42, 0.22), 0.0, 0.17, granos, ojo="fff8d8", detras=chala, delante=hojas, tam_ojo=3, branquia=True)


@nuevo("tarta_raya")
def _():
    M = r("7c4420 b87434 dca05c f4c884 fff0c4")

    def reja(a, b):
        d, th = math.hypot(a, b), math.atan2(b, a)
        if d > 0.72:
            # borde de masa pellizcado
            q = (th * 3.6) % 1
            return M[4] if q < 0.35 and b < 0.4 else M[1] if q > 0.78 else M[3] if d < 0.9 else M[2]
        if d > 0.66:
            return "a03c14"
        if a < -0.24 and abs(b) < 0.42:
            return M[4] if b < -0.2 else M[3]
        u, v = (a + b) * 1.75 + 5, (a - b) * 1.75 + 5
        p, q = u % 1, v % 1
        sobre = (int(u) + int(v)) % 2
        for w, otra in ((p, q), (q, p)) if sobre else ((q, p), (p, q)):
            if w < 0.44:
                return M[1] if w > 0.36 else M[4] if w < 0.1 else M[3]
        return "f08030" if p + q < 1.35 else "d05c1c"
    l = raya(46, M, reja, cola="b87434")
    m = l
    # copete de crema y una hojita de masa
    C = r("b89c84 f0e0cc fff8ec ffffff")
    for x, y, a, b in ((29, 15.5, 7, 4.4), (29, 12, 5, 3.4), (29.5, 8.6, 2.8, 2.4)):
        elipse(m, x, y, a, b, C, borde=False)
    m.linea([(24, 16), (28, 17), (33, 15)], C[1])
    m.linea([(26, 12), (29, 13), (32, 11)], C[1])
    m.punto(29, 6, "ffffff")
    for x, y in ((26, 14), (31, 12), (28, 9)):
        m.rect(x, y, 2, 1, "b8602c")
    return m


# ---------------------------------------------------------------- Halloween
@nuevo("fantasmita")
def _():
    B = r("7c84b4 b8c0e4 dce4f8 f4f8ff ffffff")
    l = Lienzo(92, 60)
    # la sábana flota: aletas y cola largas, deshechas en puntas
    for pts, b in (
        ([(48, 24), (58, 12), (72, 5), (68, 14), (80, 13), (74, 21), (84, 26), (74, 30), (80, 40), (68, 37), (66, 47), (56, 38), (48, 34)], (44, 28)),
        ([(26, 14), (34, 5), (44, 3), (42, 9), (50, 8), (47, 14), (52, 17), (46, 22)], (34, 20)),
    ):
        aleta(l, pts, b, (B[1], B[2], B[3]), 9, ("a4acdc", 0.88))
    P = [(8, 28), (10, 19), (17, 12), (27, 10), (38, 13), (48, 20), (54, 27), (50, 35), (46, 41), (42, 36), (37, 45), (32, 38), (26, 46), (22, 38), (16, 42), (13, 36)]
    forma(l, P, B)
    for pts in ([(41, 20), (45, 27), (44, 34)], [(34, 26), (37, 33), (36, 39)], [(26, 32), (26, 40)]):
        l.linea(pts, B[1])
    for x in (15, 25):
        elipse(l, x + 2, 23, 2.6, 3.8, r("2c2848 2c2848 3c3864"), borde=False)
        l.rect(x + 1, 20, 1, 2, "ffffff")
    elipse(l, 22, 31, 2, 2.6, r("2c2848 5c3c64 7c4c78"), borde=False)
    for x in (12, 28):
        l.rect(x, 28, 4, 2, "fcb4d0")
    aleta(l, [(32, 28), (40, 25), (45, 28), (41, 30), (43, 33), (35, 33)], (32, 30), (B[0], B[2], B[4]), 5)
    l.contorno(X)
    for x, y in ((5, 9), (60, 4), (86, 38), (20, 53)):
        l.estrella(x, y, "b4a4f0", "ffffff")
    return recortar(l)


@nuevo("pez_murcielago")
def _():
    M = r("241834 3c2858 5c4080 8460ac b490d4")
    A = r("241834 5c4080 7c58a4")

    def ala(l, x, y, s, k, R):
        """Un ala abierta: tres dedos y la membrana festoneada entre ellos."""
        D = [(4, -19), (17, -20), (28, -13), (30, -3)]
        P = [(x - 3, y)]
        for i, (a, b) in enumerate(D):
            P.append((x + a * k, y + b * k * s))
            if i < len(D) - 1:
                c, d = D[i + 1]
                P.append((x + (a + c) * 0.42 * k, y + (b + d) * 0.4 * k * s))
        aleta(l, P + [(x + 16 * k, y - 2 * s), (x + 9, y + 2 * s)], (x, y), R, 4, None)
        for a, b in D:
            l.linea([(x, y), (x + a * k, y + b * k * s)], M[4] if s > 0 else M[3])
            l.punto(x + a * k, y + b * k * s, "e4ccff")

    def detras(l, F):
        ala(l, F.px(0.46), F.top(0.46) + 4, 1, 0.86, A)
        for t in (0.1, 0.27):
            x, y = F.px(t), F.top(t) + 2
            forma(l, [(x - 4, y + 1), (x - 2, y - 10), (x + 5, y + 1)], M)
            l.rect(int(x) - 1, int(y) - 4, 2, 4, "f09cb8")

    def cara(l, F):
        ala(l, F.px(0.42), F.cy + 4, -1, 0.72, r("3c2858 7c58a4 a47ccc"))
        x, y = int(F.px(0.03)), int(F.cy) + 4
        l.rect(x + 1, y, 5, 1, M[0])
        for a in (1, 4):
            l.rect(x + a, y + 1, 1, 2, "ffffff")
        l.rect(int(F.px(0.24)), int(F.cy) + 1, 3, 2, "e484b8")

    def panza(t, v, x, y):
        if v > 0.52 and 0.1 < t < 0.62:
            return ("d0b8e4", "e4d4f4")[int(x + y) % 3 == 0]
    return pez(42, 25, "redondo", r("3c2858 4c3470 5c4080 7c58a4 a888c8"), A, ("doble", 0.5, 1.2), None, None, 0.0, 0.0, panza, 0.22, "fcd040", orla_cola=("d0a8f0", 0.88), detras=detras, delante=cara, tam_ojo=3)


@nuevo("caramelo")
def _():
    l = Lienzo(84, 52)
    R = r("a82c50 f07898 fcb4c8")
    W = r("e45c84 ffd8e4 ffffff")
    # papel de celofán: torcido en la punta y abierto en abanico
    for s, x, k in ((1, 45, 1), (-1, 21, 0.62)):
        P = [(x, 24), (x + s * 7 * k, 19), (x + s * 24 * k, 6), (x + s * 22 * k, 13), (x + s * 28 * k, 15), (x + s * 24 * k, 21), (x + s * 29 * k, 26), (x + s * 24 * k, 31), (x + s * 28 * k, 37), (x + s * 21 * k, 38), (x + s * 23 * k, 45), (x + s * 7 * k, 32), (x, 28)]
        aleta(l, P, (x - s * 3, 26), R, 9, ("ffffff", 0.93), lambda d, a, X_, Y: W[1] if int(d * 9) % 3 == 1 else None)
        l.rect(x + (s * 3 if s > 0 else -5), 22, 3, 8, R[0])
        l.rect(x + (s * 3 if s > 0 else -5), 23, 1, 6, R[2])

    def giro(u, v, t):
        a = math.atan2(v, u) / (2 * math.pi) + math.hypot(u, v) * 0.42
        k = (a * 6) % 2
        c = 0 if k < 1 else 1
        f = k % 1
        if math.hypot(u, v) < 0.14:
            return "fff8f0"
        return (("ffffff", "fff0e4", "f4d8c8"), ("fc9448", "f06c34", "c84820"))[c][0 if f < 0.22 else 2 if v > 0.55 or f > 0.86 else 1]
    aleta(l, [(28, 14), (32, 5), (42, 6), (43, 15)], (35, 18), R, 6, ("ffffff", 0.88))
    aleta(l, [(30, 38), (35, 46), (43, 43), (40, 35)], (35, 34), R, 6, ("ffffff", 0.88))
    elipse(l, 33, 26, 14.6, 13.6, r("8c3018 f06c34 f8b838 fff0c0"), dibujo=giro)
    elipse(l, 26.5, 23.5, 4, 4.4, r("fff4e8 fff4e8 ffffff"), borde=False)
    ojo(l, 24, 21, 5)
    l.linea([(21, 31), (24, 33), (27, 32)], "7c2c2c")
    l.rect(27, 28, 3, 2, "fc8c9c")
    l.linea([(30, 15), (35, 14)], "ffffff", 2)
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Bosque de setas
@nuevo("amanita")
def _():
    R = r("7c1420 c42c30 e84c40 fc8468 ffc4a8")
    C = r("a87c54 dcbc90 f4e4c8 fffaf0 ffffff")
    puntos = lambda d, a, x, y: "fff4ec" if (int(x) // 2 * 2 + int(y) // 2 * 5) % 14 in (0,) and d > 0.35 else None

    def sombrero(l, F):
        x, y = F.px(0.3), F.top(0.3) + 5
        # láminas por debajo y el sombrero encima, ladeado
        elipse(l, x, y, 17, 4.2, r("a88c6c e4d0ac fcf0d8 ffffff"), dibujo=lambda u, v, t: "c8a880" if int(math.atan2(v + 0.9, u) * 13) % 2 else None)
        forma(l, [(x - 18, y - 1), (x - 16, y - 8), (x - 9, y - 14), (x + 1, y - 17), (x + 11, y - 13), (x + 17, y - 6), (x + 18, y), (x + 8, y - 2), (x - 2, y - 3), (x - 11, y - 2)], R)
        for a, b, k in ((-10, -7, 2.3), (-1, -12, 2.8), (8, -8, 2.6), (0, -6, 1.6), (13, -3, 1.6), (-15, -3, 1.2)):
            elipse(l, x + a, y + b, k, k * 0.85, r("e0c4b8 fff4ec ffffff"), borde=False)
        l.rect(int(F.px(0.2)), int(F.cy) + 6, 3, 2, "f8a090")
    return pez(38, 25, "redondo", r("fffaf0 fffaf0 f8ecd4 ecd8b4 dcbc90"), (R[1], R[2], R[3]), ("velo", 0.6, 1.3), None, (0.55, 0.86, 0.36, "velo"), 0.3, 0.22, None, 0.12, "a8d078", orla=("fff4ec", 0.9), marca_aleta=puntos, delante=sombrero, tam_ojo=3)


@nuevo("medusa_seta")
def _():
    C = r("1c5474 2c8ca4 54c4c8 94f0dc e4fff4")
    l = Lienzo(66, 78)
    for i, (x, h, d) in enumerate(((14, 50, -2), (21, 62, 2), (45, 60, -2), (52, 48, 2))):
        tubo(l, [(x, 28, 1.2), (x + d, 38, 1.1), (x - d, 48, 1), (x + d, h, 0.8)], (C[0], C[2], C[4]), borde=False)
    # brazos de encaje, como la falda de un hongo velado
    for x, h, d in ((28, 72, -3), (39, 70, 4), (33, 62, 1)):
        tubo(l, [(x, 28, 4), (x + d, 40, 3.6), (x - d, 52, 2.8), (x + d, h, 1)], r("2c8ca4 7cdcd4 b4f8e4 f0fffa"), lambda u, v, s, t: "2c8ca4" if abs(v) > 0.72 and int(s) % 4 < 2 else "54c4c8" if int(s * 0.7 + v * 2) % 5 == 0 else None, borde=False)

    def laminas(u, v, t):
        return C[1] if int((u + 1) * 15) % 2 else C[2]
    elipse(l, 33, 27, 21, 5.4, C, dibujo=laminas)
    forma(l, [(7, 27), (9, 17), (16, 9), (25, 5), (33, 4), (42, 5), (50, 9), (57, 17), (59, 27), (52, 25), (46, 28), (40, 25), (33, 28), (26, 25), (20, 28), (14, 25)], C)
    for x, y, k in ((19, 15, 2.6), (31, 9, 3), (45, 12, 2.6), (17, 21, 1.4), (33, 14, 1.2), (52, 20, 1.5), (13, 21, 1.3)):
        elipse(l, x, y, k, k * 0.8, r("94f0dc e4fff4 ffffff"), borde=False)
    for x in (25, 38):
        l.rect(x, 16, 3, 5, "143c54")
        l.punto(x, 16, "ffffff")
    l.linea([(31, 20), (32, 21), (34, 21), (35, 20)], "143c54")
    for x in (21, 42):
        l.rect(x, 21, 3, 2, "f8b4d4")
    l.contorno("1c3c5c")
    for x, y in ((5, 8), (60, 9), (6, 42), (60, 40), (12, 62), (54, 64)):
        l.estrella(x, y, "7cecd4", "ffffff")
    return recortar(l)


@nuevo("erizo")
def _():
    E = r("3c2418 6c4428 98683c c49c68 ecd0a0")
    C = r("8c5c34 d8ac78 f0d0a0 fce8c8")

    def puas(l, F):
        # púas sueltas, peinadas hacia atrás
        for i in range(9):
            t = 0.2 + i * 0.09
            x, y = F.px(t), F.top(min(0.98, t))
            k = 8 - abs(t - 0.5) * 5
            for d in range(4):
                l.linea([(x + d, y + 4), (x + 5, y - k)], E[2] if d < 2 else E[1])
            l.rect(int(x + 5), int(y - k), 1, 3, E[4])

    def lomo(t, v, x, y):
        borde = 0.6 + 0.1 * math.sin(x * 1.1)
        if t > 0.26 - v * 0.05 and v < borde:
            q = (int(x) + int(y + 40) * 2) % 6
            f = int(y + 40) // 3 % 2
            return E[4] if q == f * 3 and int(y + 40) % 3 == 0 else E[3] if q in (1 + f * 3,) else E[1] if q in (2, 5) else E[2] if v < 0.4 else E[1]
        return C[3] if v < 0.75 else C[2]

    def cara(l, F):
        x = F.px(0.24)
        elipse(l, x + 1, F.top(0.24) + 6, 3.4, 3.4, r("6c4428 d8a084 f0c4a8 f8d8c0"))
        elipse(l, F.px(0) - 0.5, F.cy + 1, 2.4, 2.2, r("1b1322 3c2c34 6c5c64"), borde=False)
        l.punto(F.px(0) - 1, F.cy, "b4a4b0")
        l.rect(int(F.px(0.2)), int(F.cy) + 5, 3, 2, "f49c94")
    return pez(44, 23, "huso", C[::-1], r("b87c48 e4b47c fce0b4"), ("abanico", 0.32, 0.95), None, (0.62, 0.84, 0.26), 0.26, 0.18, lomo, ojo="4c3020", detras=puas, delante=cara, tam_ojo=3, branquia=False, orla=("fff0d0", 0.88))


# ---------------------------------------------------------------- Café de gatos
@nuevo("pez_calico")
def _():
    N, G = r("d87c28 f09840 fcbc70"), r("2c2028 4c3c44 6c5864")

    def orejas(l, F):
        for t, c in ((0.08, N[1]), (0.25, G[1])):
            x, y = F.px(t), F.top(t) + 2
            forma(l, [(x - 5, y + 2), (x - 2, y - 10), (x + 6, y)], (X, c, c, c))
            l.rect(int(x) - 2, int(y) - 5, 2, 5, "f8b0bc")

    def cara(l, F):
        x, y = int(F.px(0)), int(F.cy)
        l.rect(x, y, 2, 2, "f0849c")
        l.rect(int(F.px(0.2)), y + 4, 3, 2, "fcc0cc")
        # cascabel en el cuello
        for j in range(int(F.top(0.27)) + 2, int(F.bot(0.27))):
            k = (j - F.cy) / (F.H / 2)
            l.rect(int(F.px(0.28) - k * k * 2), j, 2, 1, "d03850" if j % 3 else "f06878")
        elipse(l, F.px(0.27), F.bot(0.27) + 1, 3, 3, r("7a4a14 e8b030 ffd860 fff4b0"))
        l.rect(int(F.px(0.27)) - 1, int(F.bot(0.27)) + 1, 3, 1, "7a4a14")
    m = manchas((4, 8, 0.52, N), (9, 8, 0.6, G))

    def piel(t, v, x, y):
        if t < 0.2:
            return N[1] if v < 0.36 and t < 0.12 else G[1] if v < 0.36 and t > 0.14 else None
        return m(t, v, x, y) if v < 0.8 else None

    def colas(d, a, x, y):
        q = ruido(x, y, 11, 9)
        return N[1] if q > 0.68 else G[1] if q < 0.26 else None
    return pez(52, 25, "carpa", r("ffffff fcf8f4 f8f0ec ece0e0 dcd0d4"), r("c8b8c0 f0e8ea ffffff"), ("velo", 0.52, 1.5), (0.3, 0.72, 0.42, "vela"), (0.56, 0.84, 0.4, "velo"), 0.32, 0.2, piel, 0.1, "8cd070", detras=orejas, delante=cara, brillos="ffd8e4", tam_ojo=3, bigotes=4, branquia=False, marca_aleta=colas)


@nuevo("ovillo")
def _():
    A = r("7c2c5c c0548c e87cac fcacc8 ffe0ec")
    l = Lienzo(84, 54)
    # la hebra suelta se enrosca y hace de cola
    tubo(l, [(42, 34, 1.5), (52, 39, 1.5), (60, 33, 1.5), (56, 24, 1.5), (62, 14, 1.5), (71, 14, 1.5), (74, 22, 1.5), (68, 25, 1.5), (65, 20, 1.2)], (A[0], A[2], A[3]))
    aleta(l, [(41, 26), (50, 14), (58, 12), (52, 24), (60, 36), (50, 37), (42, 33)], (40, 29), (A[1], A[3], A[4]), 9, ("ffffff", 0.92))
    # agujas de tejer cruzadas, con su pepa
    for x0, y0, x1, y1, c in ((40, 4, 24, 26, ("a87038", "f0c890")), (18, 3, 34, 24, ("7c5028", "d09c5c"))):
        l.linea([(x0, y0), (x1, y1)], c[0], 3)
        l.linea([(x0, y0), (x1, y1)], c[1], 1)
    for x, y in ((41, 5), (18, 4)):
        elipse(l, x, y, 3, 3, r("28646c 4ca4a4 8cdcd0 d4fff4"))

    def hebras(u, v, t):
        # tres vueltas de lana, cada una en su dirección
        if (u + 0.15) ** 2 + (v - 0.62) ** 2 < 0.36:
            q = (u * 0.95 + v * 0.25) * 4.2
        elif u - v * 0.5 > 0.18:
            q = (u * 0.35 + v) * 4.2
        else:
            q = (u * 0.8 - v * 0.75) * 4.2
        q = (q + 9) % 1
        luz = u + v < 0.35
        return A[1] if q < 0.22 else (A[4] if luz else A[3]) if 0.42 < q < 0.68 else A[3] if luz else A[2]
    elipse(l, 29, 30, 17, 16, A, dibujo=hebras)
    elipse(l, 18.5, 26.5, 4, 4.4, r("ffe0ec ffe0ec fff4f8"), borde=False)
    ojo(l, 16, 24, 5)
    l.rect(18, 33, 4, 2, "f0547c")
    l.linea([(13, 33), (16, 35)], A[0])
    aleta(l, [(29, 34), (38, 31), (41, 37), (36, 41), (30, 39)], (28, 36), (A[0], A[3], A[4]), 5)
    l.contorno(X)
    return recortar(l)


@nuevo("galleta_pez")
def _():
    G = r("8c5424 c8843c e4ac60 f8d08c ffe8b8")
    I = r("d86c94 fca4c0 ffd0dc fff0f4")
    l = Lienzo(72, 46)
    P = [(6, 24), (12, 14), (22, 9), (28, 4), (36, 6), (39, 11), (48, 18), (62, 7), (65, 12), (60, 23), (66, 34), (62, 39), (48, 29), (39, 35), (34, 41), (26, 38), (20, 36), (11, 32)]
    forma(l, P, G)
    # glaseado rosa con el borde ondulado, escamas y confites
    G_ = [(23, 15), (28, 9), (33, 11), (37, 10), (39, 15), (45, 18), (46, 23), (45, 28), (39, 31), (36, 35), (31, 34), (27, 36), (23, 31), (25, 27), (22, 23), (25, 19)]
    forma(l, G_, (I[0], I[1], I[1], I[1]))
    l.linea([(26, 14), (29, 11)], "ffffff")
    l.linea([(38, 14), (42, 18)], I[3])
    for x, y in ((28, 16), (28, 26), (34, 21), (39, 18), (39, 26)):
        l.linea([(x, y - 2), (x + 2, y), (x + 2, y + 1), (x, y + 3)], "ffffff")
    for x, y, c in ((33, 14, "fcd048"), (25, 21, "3ca49c"), (34, 29, "3ca49c"), (29, 32, "fcd048"), (43, 23, "fcd048")):
        l.rect(x, y, 2, 1, c)
    for y0, y1, x1 in ((21, 13, 60), (24, 24, 58), (27, 33, 61)):
        l.linea([(52, y0), (x1, y1)], G[4] if y0 < 25 else G[3])
    ojo(l, 13, 19)
    l.linea([(10, 28), (13, 29)], G[0])
    l.rect(15, 26, 3, 2, "f09878")
    for x, y in ((18, 13), (17, 32), (43, 15), (42, 32)):
        l.punto(x, y, G[4])
    l.contorno(X)
    return recortar(l)


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in P if i not in VIEJOS]:
        P[id]().guardar(f"pesca/pez_{id}.png")
    print(len(P) - len(VIEJOS), "peces")
