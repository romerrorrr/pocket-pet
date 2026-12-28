"""Los 12 peces de Zhuhai, Shanghái, Chengdu y Harbin. Se suman a los de peces_china.py.

Uso: python3 herramientas/arte/peces_ciudades.py [id ...]
"""

import math
import sys

import peces_china  # registra los anteriores primero
from formas import Lienzo, elipse, tubo
from pez import X, aleta, mezcla, pez, recortar
from peces_2027 import P, nuevo, r
from ropa import forma

VIEJOS = set(P)
en = peces_china.en


# ---------------------------------------------------------------- Zhuhai
@nuevo("doncella_perla")
def _():
    def perla(l, F):
        x, y = F.px(0.3), F.top(0.3) - 6
        tubo(l, [(F.px(0.42), F.top(0.42) + 2, 1.6), (F.px(0.4), y + 5, 1.3), (x + 2, y + 3, 1.2)], r("4c8c9c 8cc8cc c8ecec"))
        elipse(l, x, y, 4.6, 4.6, r("a88cb4 e8d4ec fff4fc ffffff"))
        l.punto(int(x) - 2, int(y) - 2, "ffffff")

    def red(t, v, x, y):
        if t > 0.24 and ((x + int(y)) % 8 == 0 or (x - int(y) + 80) % 8 == 0):
            return "e4fcf8"

    def velo(l, F):
        for s in (-1, 1):
            tubo(l, [(F.px(0.6), F.cy + s * 4, 1.4), (F.px(0.95), F.cy + s * F.H * 0.9, 1.8), (F.px(1.3), F.cy + s * F.H * 0.65, 1.4), (F.px(1.55), F.cy + s * F.H, 0.8)], r("c87c9c f8b8cc ffe4ec"), borde=False)
    return pez(50, 17, "torpedo", r("2f7c8c 54a8b0 90d4d0 d4f4ec ffffff"), r("d8809c f8b4c4 ffe4e8"), ("velo", 0.42, 1.9), (0.5, 0.8, 0.5, "hilo"), (0.56, 0.84, 0.4, "velo"), 0.4, 0.17, red, ojo="fff0a8", orla=("ffffff", 0.84), detras=velo, delante=perla, brillos="fff4fc")


@nuevo("pez_puente")
def _():
    def cables(l, F):
        # Dos torres blancas con sus cables, como el puente del mar
        for t in (0.34, 0.66):
            x, b = int(F.px(t)), int(F.top(t)) + 2
            a = b - 13
            for k in range(1, 5):
                for s in (-1, 1):
                    l.linea([(x, a + k), (x + s * k * 2 + s, b)], "a8c4d4")
            l.rect(x - 1, a, 3, b - a, "f4f8fc")
            l.rect(x + 1, a, 1, b - a, "9cb0c4")

    def carril(t, v, x, y):
        if t > 0.22 and 0.4 < v < 0.56:
            return "ffe48c" if 0.44 < v < 0.52 and x % 5 < 3 else "5c6c80"
        if t > 0.22 and 0.56 <= v < 0.64:
            return "f4f8fc"
    return pez(56, 15, "torpedo", r("3c84a8 64acc4 9cd4dc d8f0f0 ffffff"), r("2c6c90 5ca4bc a4d8dc"), ("horquilla", 0.24, 1.3), None, (0.66, 0.82, 0.3), 0.24, 0.15, carril, detras=cables)


@nuevo("ostra_globo")
def _():
    # Una ostra abierta con ajo dorado y cebollín: la concha es la cola y el lomo
    C = r("4c4858 74708c a4a0b4 ccc8d4 f0ecf4")
    l = Lienzo(60, 48)
    elipse(l, 28, 25, 19, 14, C, dibujo=lambda u, v, t: C[1] if abs(math.sin(math.hypot(u + 0.7, v) * 9)) < 0.3 else None)
    aleta(l, [(44, 22), (55, 13), (53, 24), (56, 35), (44, 28)], (44, 25), r("4c4858 8c88a0 ccc8d4"), 7)
    elipse(l, 25, 24, 14, 9.4, r("a89cb0 ece4ec fcf8f8 ffffff"))
    elipse(l, 24, 25, 11, 6.4, r("a87c4c e4c08c f8e0b4 fff4d8"), borde=False)
    for x, y in ((22, 21), (27, 22), (31, 24), (25, 25), (29, 27), (20, 28)):
        l.rect(x, y, 2, 2, "e8a83c")
        l.punto(x, y, "ffd880")
    for x, y in ((24, 23), (30, 21), (33, 26), (26, 28)):
        l.rect(x, y, 2, 1, "5cb04c")
    elipse(l, 36, 20, 2.6, 2.6, r("b498bc f4e4f8 ffffff"))
    l.rect(15, 21, 4, 4, "ffffff")
    l.rect(15, 22, 3, 3, "1b1322")
    l.punto(15, 22, "ffffff")
    l.linea([(12, 27), (15, 28)], "8c5c3c")
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Shanghái
@nuevo("torre_perla")
def _():
    M = r("5c1c44 a83868 e0608c fca0b8 ffd8e0")
    l = Lienzo(88, 44)
    aleta(l, [(62, 18), (76, 8), (74, 21), (77, 35), (62, 24)], (62, 21), r("3c4c7c 6c84b8 b0c8ec"), 8, ("ffd860", 0.84))
    for s in (-1, 1):
        aleta(l, [(26, 21 + s * 8), (34, 21 + s * 17), (42, 21 + s * 13), (40, 21 + s * 4)], (30, 21), r("3c4c7c 6c84b8 b0c8ec"), 7, ("ffd860", 0.84))
        l.linea([(24, 21 + s * 5), (62, 21 + s * 2)], "8c9cc0", 2)
    l.rect(20, 20, 46, 3, "c4d0e8")
    l.rect(20, 22, 46, 1, "8c9cc0")
    for x, k in ((18, 10.5), (46, 7.4), (62, 3.6)):
        elipse(l, x, 21, k, k, M, dibujo=lambda u, v, t: "ffe89c" if abs(v - 0.05) < 0.1 and int(u * 9 + 20) % 2 else None)
    for x in (32, 36):
        elipse(l, x, 21, 2, 2, M, borde=False)
    l.linea([(66, 21), (74, 21)], "c4d0e8")
    l.rect(12, 16, 4, 4, "ffffff")
    l.rect(12, 17, 3, 3, "1b1322")
    l.punto(12, 17, "ffffff")
    l.linea([(9, 25), (12, 26)], "5c1c44")
    l.contorno(X)
    return recortar(l)


@nuevo("trompeta_jazz")
def _():
    # El cuerpo es una trompeta: los pistones van en el lomo y la campana es la cola
    O = r("6c4010 b8801c e8b434 fcdc70 fff8c8")
    N = r("241c30 4c4058 847490")
    l = Lienzo(96, 44)
    aleta(l, [(24, 26), (34, 26), (40, 37), (29, 34)], (28, 26), r("6c1c2c b83448 f08c84"), 6)
    aleta(l, [(50, 26), (60, 25), (64, 35), (55, 33)], (54, 26), r("6c1c2c b83448 f08c84"), 6)
    tubo(l, [(36, 28, 2), (48, 33, 2), (62, 28, 2)], O)
    forma(l, [(64, 19), (72, 16), (79, 8), (83, 8), (83, 35), (79, 35), (72, 27), (64, 24)], O)
    elipse(l, 82, 21.5, 3.4, 13, r("6c4010 98641c c88c28 e8b434"), dibujo=lambda u, v, t: O[0] if math.hypot(u, v) < 0.62 else None)
    tubo(l, [(14, 21, 5), (24, 21.5, 6), (36, 21.5, 5), (54, 21.5, 4), (68, 21.5, 3.6)], O, lambda u, v, s, t: O[4] if -0.62 < v < -0.36 and int(s) % 9 < 6 else None)
    for x in (34, 41, 48):
        l.rect(x, 11, 4, 9, O[2])
        l.rect(x, 11, 1, 9, O[4])
        l.rect(x + 3, 11, 1, 9, O[1])
        l.rect(x - 1, 8, 6, 2, N[2])
        l.rect(x + 1, 9, 2, 3, N[1])
    l.rect(11, 17, 4, 5, "ffffff")
    l.rect(11, 18, 3, 4, "1b1322")
    l.punto(11, 18, "ffffff")
    l.linea([(9, 24), (13, 25)], O[0])
    for x, y in ((6, 8), (18, 4)):  # notas que se escapan
        l.rect(x, y, 1, 6, N[0])
        l.rect(x - 2, y + 5, 3, 2, N[0])
        l.rect(x + 1, y, 2, 2, N[0])
    l.contorno(X)
    return recortar(l)


@nuevo("xiaolongbao")
def _():
    M = r("a8845c dcc4a0 f4e8d4 fffaf0 ffffff")
    l = Lienzo(56, 50)
    aleta(l, [(40, 28), (50, 20), (48, 29), (51, 39), (40, 33)], (40, 30), r("a86c2c e4b45c ffe8a8"), 6)

    def pliegues(u, v, t):
        # los pliegues salen del nudo y bajan por los lados
        a = math.atan2(v + 1.1, u)
        if v < 0.25 and abs(math.sin(a * 7)) < 0.26:
            return M[1]
    elipse(l, 26, 29, 17, 13, M, dibujo=pliegues)
    forma(l, [(20, 18), (23, 12), (26, 10), (29, 12), (32, 18)], M)
    elipse(l, 26, 11, 3, 2.4, M)
    l.linea([(23, 16), (21, 19)], M[1])
    l.linea([(29, 16), (31, 19)], M[1])
    for x, y in ((17, 9), (35, 8)):
        l.linea([(x, y), (x + 1, y - 2), (x, y - 4)], "e8f4f8")
    aleta(l, [(27, 31), (34, 29), (35, 36), (29, 35)], (27, 32), r("a86c2c e4b45c ffe8a8"), 4)
    l.rect(14, 26, 4, 5, "ffffff")
    l.rect(14, 27, 3, 4, "1b1322")
    l.punto(14, 27, "ffffff")
    l.rect(15, 33, 3, 2, "f8b4a4")
    l.linea([(10, 33), (13, 34)], "8c5c3c")
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Chengdu
@nuevo("pez_panda")
def _():
    N = r("0c0a14 24202c 403c4c 646074")

    def orejas(l, F):
        for t in (0.1, 0.3):
            elipse(l, F.px(t), F.top(t) - 1.5, 4, 4, N)

    def cara_(t, v, x, y):
        if math.hypot((t - 0.15) * 1.7, (v - 0.44) * 0.8) < 0.14:
            return "24202c"
        if 0.33 < t < 0.56 or t > 0.93:
            return "24202c" if v > 0.16 else "403c4c"

    def bambu(l, F):
        x, y = F.px(0), F.cy + 5
        l.linea([(x - 6, y + 3), (x + 5, y - 1)], "3c7c3c", 2)
        l.linea([(x - 6, y + 2), (x + 5, y - 2)], "84c45c")
        for a in ((-9, -2), (-10, 3), (-7, 6)):
            l.linea([(x - 5, y + 2), (x + a[0], y + a[1])], "5ca448", 2)
    return pez(44, 26, "redondo", r("d0ccd8 f0f0f4 ffffff ffffff"), r("0c0a14 2c2838 585468"), ("redonda", 0.2, 0.5), (0.38, 0.66, 0.16, "baja"), (0.62, 0.8, 0.16), 0.16, 0.18, cara_, detras=orejas, delante=bambu, ojo="ffffff", brillos="b8e89c")


@nuevo("cambia_caras")
def _():
    C = (("d83040", "ffd860", "fff4e4"), ("2464b0", "8cd8f0", "fff4e4"), ("f0b42c", "c83038", "241c2c"))

    def mascara(t, v, x, y):
        if t < 0.3:
            c = C[0]
            if v < 0.2 or t < 0.05:
                return c[1]
            if 0.3 < v < 0.56 and 0.06 < t < 0.24:
                return c[2]
            return "241c2c" if abs(v - 0.62 - t * 0.4) < 0.04 else c[0]
        c = C[1] if t < 0.62 else C[2]
        u = (t - 0.3) % 0.32
        if u < 0.02:
            return "ffe48c"
        d = math.hypot((u - 0.16) * 2.6, v - 0.5)
        if d < 0.13:
            return "ffffff"
        if d < 0.26:
            return c[1]
        if abs(v - 0.5 - math.sin(u * 22) * 0.28) < 0.05:
            return c[2]
        return c[0]
    return pez(48, 23, "disco", r("a81c30 d83040 f06058 fca08c"), r("1c1c34 3c3c64 7c7cac"), ("abanico", 0.34, 1.4), (0.24, 0.78, 0.4, "vela"), (0.56, 0.84, 0.26, "larga"), 0.24, 0.16, mascara, ojo="fff4a8", orla=("ffd860", 0.82), raya_cola=11)


@nuevo("mapo")
def _():
    l = Lienzo(52, 40)
    aleta(l, [(32, 18), (42, 12), (41, 20), (43, 29), (32, 24)], (32, 21), r("8c2014 d8482c f8906c"), 6)
    aleta(l, [(16, 10), (20, 4), (27, 6), (27, 11)], (21, 11), r("8c2014 d8482c f8906c"), 6)
    T = r("d8c49c f4e8cc fffaec ffffff")
    for y in range(10, 31):
        for x in range(10, 33):
            e = (x in (10, 32)) + (y in (10, 30))
            if e < 2:
                l.punto(x, y, T[3] if y < 14 else T[2] if x < 26 and y < 26 else T[1])
    for x in range(10, 33):  # salsa que cae
        h = (6, 9, 5, 4, 8, 12, 7, 4)[x // 3 % 8]
        if 10 < x < 32:
            l.rect(x, 10, 1, h - 2, "d83c20" if x % 4 else "f06838")
            l.punto(x, 8 + h, "a82818")
    for x, y in ((14, 11), (21, 12), (28, 11), (25, 13)):
        l.rect(x, y, 2, 1, "6cb44c")
    for x, y in ((18, 12), (24, 11), (29, 13)):
        l.punto(x, y, "5c1c14")
    l.rect(13, 18, 4, 4, "ffffff")
    l.rect(13, 19, 3, 3, "1b1322")
    l.punto(13, 19, "ffffff")
    l.linea([(11, 26), (14, 27)], "8c6c4c")
    aleta(l, [(22, 23), (28, 21), (29, 27), (24, 27)], (22, 24), r("8c2014 d8482c f8906c"), 4)
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- Harbin
@nuevo("pez_hielo_luz")
def _():
    def bloques(t, v, x, y):
        # Ladrillos de hielo con luces de colores adentro
        f = int(y + 40) // 4
        q = x + (f % 2) * 3
        if t > 0.24:
            if q % 7 == 0 or int(y + 40) % 4 == 0:
                return "f4ffff"
            c = ("ff8cc4", "8cc8ff", "a8f0d0", "ffe08c", "c4a4ff")[(q // 7 + f * 2) % 5]
            return mezcla(c, "ffffff", 0.25 if v < 0.4 else 0)

    def torres(l, F):
        for t, h in ((0.36, 7), (0.5, 12), (0.64, 8)):
            x, b = int(F.px(t)), int(F.top(t)) + 2
            l.rect(x - 2, b - h, 5, h, "b4e0f8")
            l.rect(x - 2, b - h, 1, h, "ffffff")
            l.rect(x, b - h + 3, 1, 3, "ffe08c")
            for j in range(4):
                l.rect(x - j // 2 - (j > 2), b - h - 4 + j, 1 + (j // 2 + (j > 2)) * 2, 1, "ff9ccc" if t == 0.5 else "9cb8ff")
    return pez(56, 21, "carpa", r("6ca4d0 98ccec c8ecfc f0ffff ffffff"), r("5c94c8 98d0f0 e4fcff"), ("doble", 0.3, 1.1), None, (0.62, 0.84, 0.28), 0.28, 0.18, bloques, ojo="ffe48c", orla=("ffffff", 0.82), detras=torres, brillos="e4fcff")


@nuevo("tanghulu")
def _():
    l = Lienzo(84, 34)
    aleta(l, [(62, 15), (74, 8), (72, 17), (75, 27), (62, 19)], (62, 17), r("a86c1c e8b03c ffe48c"), 7)
    l.rect(6, 16, 60, 2, "e4c890")
    l.rect(6, 17, 60, 1, "a8804c")
    R = r("6c0c18 b01c28 e03c3c fc7c6c ffc4b4")
    for i, x in enumerate((17, 28, 39, 50, 60)):
        k = (8, 7.4, 7, 6.4, 5.4)[i]
        aleta(l, [(x - 3, 17 - k), (x, 11 - k), (x + 5, 13 - k), (x + 4, 18 - k)], (x, 17), r("a86c1c e8b03c ffe48c"), 4) if i in (1, 2, 3) else None
        elipse(l, x, 17, k, k, R, dibujo=lambda u, v, t: "ffe8c0" if (int(u * 7 + 20) * 3 + int(v * 7 + 20) * 5) % 13 == 0 else None)
        l.linea([(x - k * 0.5, 17 - k * 0.55), (x - k * 0.1, 17 - k * 0.75)], "ffffff")
    l.rect(11, 14, 4, 4, "ffffff")
    l.rect(11, 15, 3, 3, "1b1322")
    l.punto(11, 15, "ffffff")
    l.contorno(X)
    return recortar(l)


@nuevo("salchicha")
def _():
    R = r("5c1414 98281c c4442c e87850 fcb490")
    l = Lienzo(76, 32)
    aleta(l, [(54, 15), (66, 7), (64, 16), (67, 25), (54, 18)], (54, 16), r("a8804c e0bc80 fff0c8"), 6)
    aleta(l, [(24, 11), (28, 4), (38, 6), (39, 11)], (31, 12), r("a8804c e0bc80 fff0c8"), 6)
    tubo(l, [(11, 17, 5), (22, 18.4, 6.2), (34, 18, 6.2), (46, 16.4, 5.2), (54, 16, 2)], R, lambda u, v, s, t: R[4] if int(s) % 9 == 3 and -0.5 < v < 0.3 else "f8d8b0" if (int(s) * 3 + int(v * 6 + 9) * 5) % 17 == 0 else None)
    l.rect(53, 14, 2, 5, "f4e4c0")
    l.linea([(54, 13), (57, 10)], "f4e4c0")
    aleta(l, [(24, 20), (31, 21), (30, 27), (25, 25)], (25, 20), r("a8804c e0bc80 fff0c8"), 4)
    l.rect(11, 13, 4, 4, "ffffff")
    l.rect(11, 14, 3, 3, "1b1322")
    l.punto(11, 14, "ffffff")
    l.linea([(8, 19), (11, 20)], "5c1414")
    l.contorno(X)
    return recortar(l)


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in P if i not in VIEJOS]:
        P[id]().guardar(f"pesca/pez_{id}.png")
    print(len(P) - len(VIEJOS), "peces")
