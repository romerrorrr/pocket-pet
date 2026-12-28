"""Las 30 decoraciones de la tanda china (semanas 35 a 44). Se suman a las de decoraciones_2027.py.

Uso: python3 herramientas/arte/decoraciones_china.py [id ...]
"""

import math
import sys

import decoraciones_2027  # registra las anteriores primero
from formas import Lienzo, elipse, letras, tubo
from mueble import *
from mueble import D, cuadro, deco
from pez import mezcla
from ropa import AZUL, CREMA, MADERA, ORO, PAJA, ROJO, ROSA, VERDE, forma, r

VIEJOS = set(D)
ROJIZA = r("3c1814 64281c 8c4028 b45c38 d88858")  # palo de rosa
JADE = r("1c5c4c 38846c 64b094 9cd8bc d8f8e4")
NOCHE = r("1c1838 2c2858 443c80 6c64ac a49cd4")
PORCELANA = r("8c9cb8 c4d0e0 e8eef4 ffffff ffffff")
TERRACOTA = r("5c3424 885038 ac7050 cc9470 e8bc98")
PEONIA = r("7c1c4c b83c70 e8709c fca8c0 ffe0e8")


def panza(l, x, y, w, R, borlas="d83c38"):
    """Borla colgante."""
    l.rect(x, y, 1, 2, ORO[2])
    l.rect(x - 1, y + 2, 3, 1, ORO[3])
    l.rect(x - 1, y + 3, 3, w, borlas)
    l.rect(x + 1, y + 3, 1, w, mezcla(borlas, "1c0c14", 0.35))


def peonia(l, x, y, g, R=PEONIA, centro="ffe07c"):
    """Peonía de capas: pétalos anchos por fuera y apretados por dentro."""
    for i in range(7):
        a = i * math.tau / 7 + 0.3
        elipse(l, x + math.cos(a) * g * 0.55, y + math.sin(a) * g * 0.5, g * 0.55, g * 0.5, R, suave=0.15)
    elipse(l, x, y, g * 0.6, g * 0.52, (R[1], R[2], R[3], R[4]), suave=0.15)
    l.rect(round(x) - 1, round(y), 2, 1, centro)
    l.punto(round(x), round(y) - 1, centro)


# ------------------------------------------------------------------ 35. Taller de qipao


@deco("maniqui_qipao", "izquierda", 28, 50)
def _(l, k):
    M = ROJIZA
    l.rect(13, 38, 2, 9, M[2])
    l.rect(13, 38, 1, 9, M[3])
    l.linea([(14, 45), (7, 49)], M[1], 2)
    l.linea([(14, 45), (21, 49)], M[2], 2)
    l.rect(13, 45, 2, 4, M[1])
    elipse(l, 14, 3, 2.4, 2.6, M, borde=False)

    def seda(u, v, x, y):
        if x == 14 and y > 33:
            return ROJO[0]
        a, b = (x + (y // 7 % 2) * 4) % 8, y % 7
        if (a, b) in ((3, 3), (2, 4), (4, 4), (3, 5)):
            return PEONIA[3]
        if (a, b) == (3, 4):
            return ORO[3]
        if (a, b) in ((5, 5), (1, 3)):
            return JADE[3]

    vasija(l, 14, [(5, 3), (7, 3), (9, 8), (13, 8), (19, 6), (22, 6), (28, 9), (35, 9), (43, 7)], ROJO, seda)
    for s in (-1, 1):
        elipse(l, 14 + s * 8, 11, 2.8, 3, ROJO, borde=False)
        l.rect(14 + s * 8 - 2, 13, 5, 1, ORO[3])
    l.rect(11, 5, 7, 1, ORO[3])
    l.rect(11, 7, 7, 1, ORO[2])
    for a, b in ((14, 8), (16, 10), (18, 11), (20, 13)):
        l.punto(a, b, ORO[3])
        l.punto(a + 1, b, ORO[4])
    l.rect(7, 43, 15, 1, ORO[3])
    l.linea([(19, 36), (19, 43)], ROJO[1])


@deco("rollos_seda", "rincon", 40, 26)
def _(l, k):
    T = (ROJO, JADE, r("7c5c2c b88c3c e4bc58 f8dc90 fff4cc"), r("2c4478 4468a8 7098d0 a8c4ec dcecfc"), PEONIA, LILA)
    for i, (x, y) in enumerate(((1, 17), (14, 17), (27, 17), (7, 9), (20, 9), (13, 1))):
        R = T[i]
        l.rect(x, y, 12, 8, R[2])
        l.rect(x, y, 12, 1, R[4])
        l.rect(x, y + 1, 12, 1, R[3])
        l.rect(x, y + 6, 12, 2, R[1])
        for a in range(5 + i % 2, 12, 4):
            l.punto(x + a, y + 3, R[4])
            l.punto(x + a - 1, y + 4, R[4])
            l.punto(x + a + 1, y + 4, R[4])
        elipse(l, x + 2, y + 4, 2.4, 4, (R[0], R[1], R[3], R[4]))
        l.rect(x + 1, y + 3, 2, 2, MADERA[1])
        l.rect(x + 11, y, 1, 8, R[1])


@deco("abanico_pie", "repisa", 23, 18)
def _(l, k):
    cx, cy = 11, 15
    for y in range(0, 16):
        for x in range(0, 23):
            dx, dy = x - cx, y - cy
            d, a = math.hypot(dx, dy), math.atan2(-dy, dx)
            if 0.22 < a < 2.92 and d < 14.4:
                q = int(a * 9)
                if d > 13.4:
                    c = ORO[3]
                elif d < 6:
                    c = ROJIZA[3] if q % 2 else ROJIZA[1]
                else:
                    c = "fff8ec" if q % 2 else "f0dcd0"
                l.punto(x, y, c)
    l.linea([(4, 10), (7, 6), (12, 4), (16, 5)], MADERA[1])
    for x, y in ((6, 7), (10, 4), (15, 5), (12, 6)):
        flor(l, x, y, PEONIA, rad=1)
    l.punto(18, 7, JADE[2])
    l.punto(8, 7, JADE[2])
    caja(l, 5, 15, 13, 3, ROJIZA)
    l.rect(10, 14, 3, 1, ORO[3])


# ------------------------------------------------------------------ 36. Jardines de Suzhou


@deco("roca_taihu", "derecha", 32, 42)
def _(l, k):
    P = r("4c5460 747c84 a0a8a8 ccd0c8 f0f0e4")
    for pts in ([(14, 34, 7), (12, 26, 7), (17, 18, 8), (14, 10, 7), (18, 4, 3.4)], [(19, 32, 6), (24, 24, 4.4), (22, 16, 5), (26, 9, 3.4)], [(9, 30, 5), (6, 21, 3.6), (9, 13, 3.6)]):
        tubo(l, pts, P, lambda u, v, s, t: P[1] if int(s * 1.3 + v * 3) % 9 == 0 else None, borde=False, suave=0.6)
    for x, y, a, b in ((12, 25, 2.6, 3.4), (19, 18, 2.2, 2.8), (13, 12, 2, 2.4), (20, 28, 1.7, 2)):
        elipse(l, x, y, a + 0.9, b + 0.9, (P[1], P[1], P[1]), borde=False)
        elipse(l, x, y, a, b, ("3c4450", "3c4450", "3c4450"), borde=False)
    for x, y in ((7, 32), (10, 34), (23, 33), (25, 30), (4, 34)):
        elipse(l, x, y, 2.6, 1.6, VERDE, borde=False)
    vasija(l, 16, [(35, 15), (36, 15), (39, 13)], r("2c4c70 3c6c98 5c94c0 94c0e0 d0e8f8"), lambda u, v, x, y: "ffffff" if y == 37 and x % 4 < 2 else None)
    l.rect(4, 40, 4, 2, ROJIZA[2])
    l.rect(24, 40, 4, 2, ROJIZA[1])


@deco("lampara_celosia", "mesa", 18, 22, 2)
def _(l, k):
    W = ROJIZA
    l.rect(2, 3, 14, 15, "fff0b8" if k else "ffe8a0")
    for y in range(4, 17):
        for x in range(3, 15):
            if math.hypot(x - 8.5, y - 10) < 4:
                l.punto(x, y, "fffbe4")
    for x in (2, 15):
        l.rect(x, 3, 1, 15, W[2])
    l.linea([(8, 4), (3, 10), (8, 16)], W[2])
    l.linea([(9, 4), (14, 10), (9, 16)], W[1])
    l.rect(8, 3, 2, 3, W[2])
    l.rect(8, 15, 2, 3, W[2])
    l.rect(3, 10, 3, 1, W[2])
    l.rect(12, 10, 3, 1, W[2])
    for x, y in ((3, 4), (13, 4), (3, 15), (13, 15)):
        l.rect(x, y, 2, 1, W[2])
    l.rect(0, 2, 18, 2, W[2])
    l.rect(0, 2, 18, 1, W[4])
    l.rect(3, 0, 12, 2, W[2])
    l.rect(3, 0, 12, 1, W[3])
    l.rect(1, 18, 16, 2, W[2])
    l.rect(1, 18, 16, 1, W[3])
    l.rect(2, 20, 3, 2, W[1])
    l.rect(13, 20, 3, 2, W[1])


@deco("bordado_gato", "izquierda", 34, 46)
def _(l, k):
    """Bordado de doble cara de Suzhou: un gatito en su bastidor giratorio."""
    M = ROJIZA
    elipse(l, 17, 17, 16.5, 16.5, M, borde=False)
    elipse(l, 17, 17, 13.6, 13.6, r("dcccb0 f0e4cc f8f0dc fffaf0"), borde=False)
    for x, y in ((5, 12), (8, 8), (28, 9), (26, 6), (29, 14)):
        flor(l, x, y, PEONIA, rad=1)
    l.linea([(4, 15), (7, 9), (12, 6)], JADE[2])
    l.linea([(30, 17), (28, 10), (23, 6)], JADE[2])
    G = r("8c4c20 cc7c34 f0a454 fccc8c fff0d0")
    elipse(l, 17, 25, 7.6, 5.6, G, borde=False)
    tubo(l, [(23, 27, 1.8), (27, 24, 1.8), (26, 19, 1.4)], G, borde=False)
    for s in (-1, 1):
        for j in range(5):
            l.rect(17 + s * 4 - (j + 1) // 2 + (0 if s > 0 else -1), 8 + j, 1 + j // 1, 1, G[2])
        l.punto(17 + s * 5 - (s < 0), 11, "f8a0a8")
    elipse(l, 17, 16, 7.4, 6, G, borde=False, suave=0.1)
    for x in (13, 19):
        l.rect(x, 14, 3, 3, "58a868")
        l.rect(x + 1, 14, 1, 3, "18241c")
        l.punto(x, 14, "e8ffd8")
    l.rect(16, 18, 2, 1, "e87078")
    l.punto(15, 19, G[0])
    l.punto(18, 19, G[0])
    for x in (14, 17, 20):
        l.rect(x, 10, 1, 3, G[1])
    l.rect(12, 23, 1, 4, G[1])
    l.rect(22, 23, 1, 4, G[1])
    elipse(l, 17, 27, 4, 3.4, r("e8d4b0 fff4e0 ffffff"), borde=False)
    l.rect(16, 33, 3, 7, M[2])
    l.rect(16, 33, 1, 7, M[3])
    l.rect(14, 35, 7, 1, M[3])
    caja(l, 6, 40, 23, 4, M)
    l.rect(4, 44, 27, 2, M[1])
    l.rect(4, 44, 27, 1, M[3])


# ------------------------------------------------------------------ 37. Medio Otoño


@deco("caja_mooncakes", "mesa", 25, 19)
def _(l, k):
    # La tapa apoyada atrás, con la luna y el conejo
    caja(l, 3, 0, 19, 11, ROJO)
    l.rect(4, 1, 17, 9, NOCHE[2])
    l.rect(4, 1, 17, 1, ORO[2])
    l.rect(4, 9, 17, 1, ORO[2])
    l.disco(12, 5, 3.4, "ffe89c")
    letras(l, 10, 3, ("w.w..", "www..", ".wwww", ".www."), {"w": "ffffff"})
    for x, y in ((6, 3), (18, 4), (7, 7), (17, 7)):
        l.punto(x, y, "fff0b8")
    caja(l, 0, 12, 25, 7, ROJO)
    l.rect(0, 14, 25, 1, ORO[2])
    l.rect(1, 11, 23, 3, "7c1c20")
    P = r("8c4c18 bc7828 e0a444 f4c874 fce8ac")
    for x in (2, 8, 14, 20 - 1):
        vasija(l, x + 2, [(9, 2), (12, 2)], P)
        l.rect(x, 8, 5, 2, P[3])
        l.rect(x + 1, 8, 3, 1, P[4])
        l.punto(x + 2, 9, P[1])
    letras(l, 10, 15, ("..o..", ".ooo.", "..o.."), {"o": ORO[3]})


@deco("conejo_mortero", "repisa", 23, 18, 4)
def _(l, k):
    """El conejo de la luna muele su medicina: sube y baja el mazo."""
    dy = (0, -1, -2, -1)[k]
    B = r("a8b0c8 d4dcec f4f8ff ffffff ffffff")
    elipse(l, 7, 13, 5, 4.6, B, borde=False)
    for x in (4, 7):
        l.rect(x, 0, 2, 6, B[2])
        l.rect(x + (x > 5), 1, 1, 4, "f8b0c0")
    elipse(l, 7, 7.5, 4.4, 3.8, B, borde=False)
    l.rect(8, 6, 1, 2, "d83c58")
    l.punto(10, 8, "f08ca0")
    l.punto(7, 9, "f8c0cc")
    l.rect(3, 12, 8, 1, ROJO[2])
    l.punto(9, 13, ORO[3])
    l.punto(1, 15, B[1])
    l.rect(4, 17, 6, 1, B[1])
    l.rect(15, 1 + dy + 2, 3, 3, MADERA[3])
    l.rect(16, 4 + dy, 1, 7, MADERA[2])
    l.linea([(10, 11), (15, 8 + dy)], B[1], 2)
    vasija(l, 16, [(10, 5), (12, 5), (15, 3), (16, 3), (17, 5)], JADE, lambda u, v, x, y: JADE[4] if y == 10 else None)


@deco("lampara_luna", "derecha", 32, 42, 2)
def _(l, k):
    M = ROJIZA
    L = r("e0a848 f0c868 fce098 fff0c0 fffbe4") if k else r("d89c40 ecc05c fcdc8c ffecb4 fff8dc")
    elipse(l, 16, 15, 14.6, 14.6, L, borde=False, suave=0.2)
    for x, y, a, b in ((10, 11, 3.4, 2.4), (20, 8, 2.4, 1.8), (22, 18, 3, 3), (12, 21, 2, 1.4), (16, 14, 1.4, 1.4)):
        elipse(l, x, y, a, b, (L[0], L[0], L[1]), borde=False)
    # ramita de osmanto delante
    l.linea([(1, 33), (6, 27), (14, 24), (20, 24)], MADERA[1])
    for x, y, a in ((5, 28, 130), (10, 25, 60), (15, 24, 130), (18, 24, 20), (8, 27, 250)):
        hoja(l, x, y, a, 6, 3, VERDE)
    for x, y in ((7, 25), (12, 26), (16, 26), (12, 23), (4, 31)):
        flor(l, x, y, NARANJA, "fff0a0", 1)
    vasija(l, 16, [(29, 8), (31, 9), (33, 5), (37, 4), (39, 9), (41, 11)], M, lambda u, v, x, y: ORO[2] if y in (31, 39) else None)


# ------------------------------------------------------------------ 38. Xi'an


@deco("guerrero_terracota", "izquierda", 28, 50)
def _(l, k):
    T = TERRACOTA
    for x in (8, 15):
        l.rect(x, 38, 6, 8, T[2])
        l.rect(x, 38, 1, 8, T[3])
        l.rect(x + 5, 38, 1, 8, T[1])
        l.rect(x - 1, 45, 7, 2, T[1])
    vasija(l, 14, [(30, 9), (38, 10)], T, lambda u, v, x, y: T[1] if x % 4 == 0 else None)

    def malla(u, v, x, y):
        a, b = x % 4, y % 4
        if y > 17:
            return T[0] if b == 0 or a == 0 else (T[4] if (a, b) == (2, 1) else None)

    vasija(l, 14, [(15, 6), (17, 9), (24, 8), (32, 9)], T, malla)
    for s in (-1, 1):
        tubo(l, [(14 + s * 8, 19, 3.4), (14 + s * 10, 25, 3), (14 + s * 7, 31, 2.4)], T, lambda u, v, d, t: T[0] if int(d) % 4 == 0 and u < 0.7 else None, borde=False)
        l.rect(14 + s * 7 - 1, 31, 3, 2, T[4])
    l.rect(9, 14, 10, 3, ROJO[1])
    l.rect(9, 14, 10, 1, ROJO[3])
    elipse(l, 14, 9.5, 5.4, 5.6, T, borde=False, suave=0.1)
    l.rect(8, 4, 12, 3, T[0])
    elipse(l, 17, 2.6, 3.2, 2.8, ("4c2c20", "4c2c20", "6c4430", "8c5c40"), borde=False)
    l.rect(8, 6, 1, 6, T[0])
    l.rect(19, 6, 1, 6, T[0])
    for x in (11, 16):
        l.rect(x, 8, 2, 1, T[0])
        l.rect(x, 9, 2, 2, "ffffff")
        l.punto(x + (x < 14), 9, "2c1814")
        l.punto(x + (x < 14), 10, "2c1814")
    l.rect(11, 12, 6, 1, T[0])
    l.rect(13, 13, 2, 1, T[1])
    l.punto(10, 11, "e09080")
    l.punto(17, 11, "e09080")
    caja(l, 3, 47, 22, 3, PIEDRA)


@deco("pagoda_ganso", "derecha", 28, 42)
def _(l, k):
    B = r("6c4c34 98744c c09c6c dcc094 f4e4c0")
    y, w = 38, 11
    for i in range(6):
        h = 6 if i < 4 else 5
        y -= h
        l.rect(14 - w, y, w * 2, h, B[2])
        l.rect(14 - w, y, w // 2, h, B[3])
        l.rect(14 + w - 2, y, 2, h, B[1])
        for x in range(14 - w + 2, 14 + w - 1, 4):
            l.rect(x, y + 1, 1, h - 1, B[1])
        l.rect(13, y + 2, 3, h - 2, "4c3020")
        l.rect(13, y + 2, 3, 1, "ffdc80")
        l.rect(14 - w - 1, y - 1, w * 2 + 2, 1, B[4])
        l.rect(14 - w - 1, y, w * 2 + 2, 1, B[1])
        y -= 0
        w -= 1.5 if i % 2 else 1
        w = int(w) if i % 2 else w
        w = int(w)
    for j in range(3):
        l.rect(14 - 5 + j * 2, y - 1 - j, 11 - j * 4, 1, B[2 + (j == 0)])
    l.rect(14, 0, 1, y - 3, ORO[2])
    l.rect(13, 1, 3, 1, ORO[3])
    caja(l, 1, 38, 26, 4, PIEDRA)
    l.rect(11, 38, 7, 1, PIEDRA[4])
    l.rect(10, 40, 9, 1, PIEDRA[4])
    for x in (3, 24):
        elipse(l, x, 36, 2.6, 2.6, VERDE, borde=False)


@deco("biangbiang_mian", "mesa", 25, 22, 3)
def _(l, k):
    vasija(l, 12, [(12, 11), (14, 11), (19, 6), (20, 5), (21, 6)], PORCELANA, lambda u, v, x, y: "3c64ac" if y in (14, 20) or (y == 16 and x % 4 < 2) else None)
    elipse(l, 12, 11.5, 11, 3.4, r("9c2418 c83c20 e8602c f48840"), borde=False)
    F = r("c08c44 ecc880 fce8b4 fffae0")
    for p in ([(3, 12, 1.4), (8, 9, 2), (13, 11, 1.7), (17, 9, 1.4)], [(6, 13, 1.4), (11, 12, 1.9), (16, 13, 1.6), (20, 11, 1.2)], [(9, 10, 1.4), (13, 7, 1.7), (17, 9, 1.4)]):
        tubo(l, p, F, borde=False)
    for x, y in ((6, 10), (10, 13), (14, 9), (18, 12), (11, 8)):
        l.rect(x, y, 2, 1, "5cac48")
    for x, y in ((8, 12), (13, 12), (16, 10)):
        l.rect(x, y, 2, 1, ROJO[2])
    l.linea([(14, 9), (24, 3)], ROJIZA[3])
    l.linea([(16, 10), (24, 5)], ROJIZA[2])
    sin_contorno(l, lambda l: [vapor(l, x, y, k + i * 2, "fff8ec", 5) for i, (x, y) in enumerate(((5, 7), (11, 5)))])


# ------------------------------------------------------------------ 39. Una noche en Chang'an


@deco("caballo_sancai", "rincon", 36, 28)
def _(l, k):
    A = r("7c4410 b8701c e49c30 f8c460 ffe8ac")
    G = r("1c5434 2f7c4c 54a868 90d090 d0f4c0")
    C = r("a88c5c d8c494 f4e8c4 fff8e4 ffffff")
    for i, x in enumerate((8, 13, 21, 26)):
        tubo(l, [(x, 16, 2.2), (x + (i % 2) - 0.4, 20, 1.6), (x, 24, 1.4)], C if i % 3 else A, borde=False)
        l.rect(x - 1, 24, 3, 1, A[0])

    def chorreo(a, b, t):
        q = int((a + 1) * 6)
        return A[1 + min(3, t)] if b < -0.15 + (q * 7 % 5) * 0.16 else None

    elipse(l, 17.5, 14, 11.4, 5.4, C, borde=False, dibujo=chorreo)
    tubo(l, [(9, 13, 4), (7, 8, 3.2), (7, 4, 2.6)], A, borde=False)
    tubo(l, [(8, 4, 2.8), (3, 7, 1.8)], A, borde=False)
    l.rect(7, 0, 2, 2, A[2])
    l.rect(5, 4, 1, 2, "2c1814")
    l.punto(2, 7, A[0])
    l.linea([(4, 5), (6, 9)], ROJO[2])
    for y in range(1, 13):
        l.rect(9 + y // 5, y, 2, 1, C[3] if y % 3 else C[1])
    tubo(l, [(28, 12, 1.8), (32, 13, 1.8), (32, 19, 1.4), (31, 22, 0.8)], C, borde=False)
    vasija(l, 17, [(8, 4), (9, 5), (16, 6)], G, lambda u, v, x, y: A[3] if (y == 15 and x % 2) or (x + y * 2) % 7 == 0 else None)
    l.rect(13, 7, 9, 2, C[3])
    l.rect(13, 7, 2, 3, A[2])
    l.rect(20, 6, 2, 3, A[2])
    for x in (7, 11, 24):
        l.rect(x, 13, 2, 2, G[2])
        l.punto(x, 15, ORO[3])
    caja(l, 3, 25, 29, 3, G)


@deco("pipa_laud", "izquierda", 28, 50)
def _(l, k):
    M = r("4c2414 7c4020 b06c34 d89c58 f4cc90")
    # el soporte
    l.linea([(10, 36), (4, 48)], ROJIZA[1], 2)
    l.linea([(18, 36), (24, 48)], ROJIZA[1], 2)
    l.rect(4, 45, 21, 2, ROJIZA[2])
    l.rect(4, 45, 21, 1, ROJIZA[3])

    def tapa(u, v, x, y):
        if y in (38, 39) and 9 <= x <= 19:
            return ROJIZA[0]
        if 0.02 < u < 0.98 and x in (12, 14, 16) and y < 38:
            return "fff4d0"
        if y in (22, 25, 28, 31):
            return PAJA[4]

    vasija(l, 14, [(12, 3), (18, 4), (26, 8), (33, 11), (39, 11), (43, 8), (45, 5)], M, tapa)
    l.rect(12, 6, 5, 9, ROJIZA[2])
    for y in (7, 9, 11, 13):
        l.rect(12, y, 5, 1, PAJA[3])
    for s in (-1, 1):
        for y in (4, 7):
            l.rect(14 + (3 if s > 0 else -5), y, 3, 1, ROJIZA[3])
            l.punto(14 + (5 if s > 0 else -5), y, ORO[3])
    tubo(l, [(14.5, 7, 2.4), (14, 3, 2.4), (17, 2, 1.8)], ROJIZA, borde=False)
    l.punto(14, 2, ORO[4])
    peonia(l, 7.5, 36, 2.6)
    l.linea([(18, 5), (21, 8), (21, 12)], ROJO[2])
    panza(l, 21, 12, 5, ROJO)


@deco("farol_palacio", "colgante", 16, 46, 4)
def _(l, k):
    """Farol hexagonal de palacio; las borlas se mecen."""
    d = (0, 1, 0, -1)[k]
    W = ROJIZA
    l.rect(7, 0, 2, 5, ORO[2])
    l.rect(5, 5, 6, 2, W[2])
    l.rect(1, 7, 14, 2, W[2])
    l.rect(1, 7, 14, 1, W[4])
    for x in (0, 15):
        l.rect(x, 6, 1, 2, ORO[3])
    l.rect(1, 9, 14, 18, "fff0c0")
    l.rect(1, 9, 3, 18, "f4d088")
    l.rect(12, 9, 3, 18, "f4d088")
    for y in range(12, 24):
        for x in range(4, 12):
            if math.hypot(x - 7.5, (y - 18) * 0.7) < 3.6:
                l.punto(x, y, "fffbe4")
    l.linea([(5, 22), (7, 18), (10, 15)], MADERA[1])
    for x, y in ((6, 19), (9, 15), (9, 19)):
        flor(l, x, y, ROJO, rad=1)
    for x in (1, 4, 11, 14):
        l.rect(x, 9, 1, 18, W[2])
    for y in (11, 24):
        l.rect(1, y, 14, 1, W[2])
    l.rect(1, 27, 14, 2, W[2])
    l.rect(1, 27, 14, 1, W[4])
    l.rect(5, 29, 6, 1, W[1])
    for x, L in ((1, 5), (14, 5), (7, 9)):
        dd = d if L > 5 else 0
        l.rect(x, 29, 1, 3, ORO[2])
        l.rect(x - (L > 5), 32, 1 + 2 * (L > 5), 1, ORO[3])
        for j in range(L):
            l.rect(x - (L > 5) + (dd if j > 3 else 0), 33 + j, 1 + 2 * (L > 5), 1, ROJO[2 if j % 3 else 3])


# ------------------------------------------------------------------ 40. Peonías de Luoyang


@deco("peonia_maceta", "derecha", 36, 42)
def _(l, k):
    for a, b in (((18, 30), (9, 13)), ((18, 30), (26, 11)), ((18, 30), (18, 21))):
        l.linea([a, b], VERDE[1], 2)
    for x, y, a in ((17, 27, 170), (19, 27, 10), (15, 23, 205), (22, 23, -25), (13, 18, 160), (24, 17, 30), (18, 26, 215), (19, 26, -40), (17, 14, 95)):
        hoja(l, x, y, a, 10, 5, VERDE)
    peonia(l, 9, 10, 8)
    peonia(l, 26, 9, 8, r("8c3c5c c87090 f0a4bc fcd0dc fff4f4"))
    peonia(l, 18, 20, 7, r("8c1c38 c03050 e45c78 f898a8 ffd8dc"))
    elipse(l, 33, 21, 2.4, 2.8, PEONIA, borde=False)
    vasija(l, 18, [(29, 11), (31, 12), (32, 10), (36, 10), (39, 7), (41, 8)], r("2c4478 3c64a4 6c94cc a8c8ec e8f4ff"), lambda u, v, x, y: "ffffff" if y in (31, 40) or (y in (34, 36) and x % 5 == 1) or (y == 35 and x % 5 in (0, 1, 2)) else None)


@deco("biombo_peonia", "izquierda", 42, 46)
def _(l, k):
    M = ROJIZA
    for i in range(3):
        x, y = i * 14, (i % 2) * 2
        l.rect(x, y, 14, 44 - y, M[2])
        l.rect(x, y, 14, 1, M[4])
        l.rect(x, y, 1, 44 - y, M[3])
        l.rect(x + 13, y, 1, 44 - y, M[0])
        l.rect(x + 2, y + 2, 10, 30, "f8e8c4" if i % 2 == 0 else "ecd8ac")
        for yy in range(y + 3, y + 31, 3):
            l.punto(x + 3 + yy % 7, yy, "e4cc98")
        l.rect(x + 2, 34, 10, 7, M[1])
        letras(l, x + 3, 35, ("o..oo..o", ".oo..oo.", ".oo..oo.", "o..oo..o"), {"o": ORO[2]})
        l.rect(x + 1, 44, 3, 2, M[1])
        l.rect(x + 10, 44, 3, 2, M[0])
    tr = Lienzo(42, 46)
    tr.linea([(4, 31), (9, 24), (12, 14)], MADERA[1])
    tr.linea([(9, 24), (20, 18), (24, 10)], MADERA[1])
    tr.linea([(20, 18), (30, 22), (37, 14)], MADERA[1])
    for x, y, a in ((9, 24, 160), (12, 21, 20), (17, 20, 250), (24, 19, -40), (22, 14, 150), (31, 21, -60), (35, 17, 30), (6, 28, 0)):
        hoja(tr, x, y, a, 6, 3.4, VERDE)
    peonia(tr, 8, 12, 5)
    peonia(tr, 21, 26, 4.6, ROJO)
    peonia(tr, 22, 9, 4, r("8c3c5c c87090 f0a4bc fcd0dc fff4f4"))
    peonia(tr, 35, 12, 5)
    for x, y in ((36, 28), (34, 26)):
        tr.rect(x, y, 2, 2, "f0a430")
    # El dibujo va solo sobre el papel, sin tapar los marcos
    for y in range(46):
        for x in range(42):
            y0 = (x // 14 % 2) * 2 + 2
            if tr.hay(x, y) and 2 <= x % 14 <= 11 and y0 <= y < y0 + 30:
                l.p[x, y] = tr.p[x, y]


@deco("pasteles_peonia", "mesa", 25, 19)
def _(l, k):
    for i, (x, y, R) in enumerate(((6, 7, PEONIA), (18, 7, r("a87830 dca848 f8d078 ffe8ac fff8e0")), (12, 4, r("8c3c5c c87090 f0a4bc fcd0dc fff4f4")))):
        for j in range(6):
            a = j * math.tau / 6 + 0.5
            elipse(l, x + math.cos(a) * 3.4, y + math.sin(a) * 2, 2.4, 1.9, R, suave=0.1)
        elipse(l, x, y, 2.2, 1.5, (R[2], R[3], R[4]), borde=False)
        l.punto(x, y, ORO[3])
        l.punto(x - 1, y, "e8602c")
    vasija(l, 12, [(10, 12), (11, 12), (13, 7), (15, 3), (17, 5), (18, 7)], JADE, lambda u, v, x, y: JADE[4] if y == 10 else None)


# ------------------------------------------------------------------ 41. Fuegos de Liuyang


@deco("fuente_fuegos", "derecha", 34, 42, 4)
def _(l, k):
    C = ("ffd860", "ff7c9c", "7ce8f8", "ffffff", "ffb040", "c49cff")

    def chispas(l):
        for i in range(15):
            a = -math.pi / 2 + (i - 7) * 0.13
            for j in range(9):
                t = (j + (k + i) % 4 / 4) / 9
                x = 17 + math.cos(a) * t * 26
                y = 29 + math.sin(a) * t * 34 + t * t * 9
                if (j + i + k) % 2 == 0 and 0 <= x < 34 and 0 <= y < 29:
                    l.punto(int(x), int(y), C[(i + j // 3) % 6] if t > 0.3 else "fff4c0")
        for i, (x, y) in enumerate(((8, 6), (17, 3), (26, 6), (4, 14), (30, 14))):
            if (i + k) % 2:
                l.estrella(x, y, C[i], "ffffff")
        l.rect(15, 25, 5, 4, "ffe07c")
        l.rect(16, 23, 3, 6, "ffffff")

    vasija(l, 17, [(29, 5), (30, 5), (38, 9), (39, 9)], ROJO, lambda u, v, x, y: ORO[2] if (x + y) % 6 == 0 else ORO[3] if y in (30, 38) else None)
    letras(l, 14, 32, ("..#..", "#.#.#", "#####", ".#.#.", "#...#"), ORO[4])
    l.rect(6, 40, 23, 2, ORO[2])
    l.rect(6, 40, 23, 1, ORO[4])
    sin_contorno(l, chispas)


@deco("sarta_petardos", "colgante", 16, 50)
def _(l, k):
    l.rect(7, 0, 2, 40, ORO[1])
    letras(l, 3, 2, ("..oo.oo..", ".o..o..o.", ".o.ooo.o.", "..ooooo..", ".o.ooo.o.", ".o..o..o.", "..oo.oo.."), {"o": ROJO[2]})
    l.rect(7, 4, 2, 2, ORO[3])
    for i in range(8):
        y = 10 + i * 4
        for s in (0, 1):
            x = 1 if s == 0 else 9
            for j in range(6):
                yy = y + (j // 2 if s == 0 else -0 + (5 - j) // 2) - 1
                yy = y + ((5 - j) // 2 if s == 0 else j // 2)
                l.rect(x + j, yy, 1, 3, ROJO[2])
                l.punto(x + j, yy, ROJO[4] if j in (1, 2) else ROJO[3])
                l.punto(x + j, yy + 2, ROJO[1])
            e = 0 if s == 0 else 5
            yy = y + 2
            l.rect(x + e, yy, 1, 3, ORO[3])
            l.punto(x + (5 if s == 0 else 0), y + 1, ORO[2])
    vasija(l, 7.5, [(43, 3), (44, 4), (49, 2)], ROJO, lambda u, v, x, y: ORO[3] if y in (43, 45) else None)


@deco("caja_fuegos", "frente", 38, 20)
def _(l, k):
    H = (ROJO, r("1c4c8c 2c74bc 58a8e4 9cd4f8 e0f8ff"), r("7c4c08 bc7c10 f0b02c fcd868 fff4b8"), r("5c2c84 8450b0 b080dc d8b4f4 f4e4ff"), JADE)
    for i, x in enumerate((4, 11, 18, 25, 31)):
        R = H[i]
        y = (6, 3, 5, 2, 6)[i]
        l.rect(x + 1, y, 4, 14, R[2])
        l.rect(x + 1, y, 1, 14, R[3])
        l.rect(x + 4, y, 1, 14, R[1])
        for yy in range(y + 2, 14, 3):
            l.rect(x + 1, yy, 4, 1, R[4])
        for j in range(3):
            l.rect(x + 1 + j // 2 + (j == 2) * 0, y - 1 - j, 4 - j, 1, R[3] if j < 2 else R[4])
    caja(l, 1, 10, 36, 10, NOCHE)
    for x, y, c in ((7, 14, "ffd860"), (30, 14, "ff7c9c")):
        for a, b in ((0, -2), (0, 2), (-3, 0), (3, 0), (-2, -1), (2, 1), (2, -1), (-2, 1)):
            l.punto(x + a, y + b, c)
        l.punto(x, y, "ffffff")
    l.rect(13, 12, 12, 6, "fff0d0")
    l.rect(13, 12, 12, 1, ORO[2])
    l.rect(13, 17, 12, 1, ORO[2])
    letras(l, 15, 13, ("#..#..#", ".#.#.#.", "..###..", ".#.#.#."), ROJO[2])


# ------------------------------------------------------------------ 42. Bazar de Urumqi


@deco("torre_nan", "mesa", 25, 20)
def _(l, k):
    P = r("8c4c18 bc7c30 e0a854 f4cc84 fce8b8")
    for i, (x, y) in enumerate(((12, 15), (13, 12), (11, 9))):
        elipse(l, x, y, 10.4 - i * 0.6, 3.4, P, borde=False)
        l.rect(int(x - 8), y + 2, 17, 1, P[1])
    elipse(l, 12, 6, 9.6, 5, P, borde=False)
    elipse(l, 12, 6, 6.6, 3.2, (P[1], P[2], P[3]), borde=True)
    for x, y in ((9, 5), (12, 4), (15, 5), (10, 7), (13, 7), (12, 6), (16, 7), (8, 6)):
        l.punto(x, y, "fff8e0" if x % 2 else P[1])
    for x in range(1, 24):
        l.rect(x, 18, 1, 2, ("d83c58", "f0b43c", "2c9c94")[(x // 2) % 3])


@deco("puesto_frutos", "izquierda", 42, 48)
def _(l, k):
    M = r("4c2c14 7c4c20 b07c38 d8a860 f4d498")
    for x in (1, 38):
        l.rect(x, 6, 3, 42, M[2])
        l.rect(x, 6, 1, 42, M[3])
    l.rect(4, 13, 34, 13, "5c3820")
    # ristras colgadas
    for i, x in enumerate((8, 14, 20, 26, 32)):
        c = ("d83828", "f0b850", "7c3c70", "f0b850", "d83828")[i]
        for j in range(4):
            l.rect(x + j % 2, 13 + j * 2, 2, 2, c)
            l.punto(x + j % 2, 13 + j * 2, mezcla(c, "ffffff", 0.45))
    for f in range(2):
        y = 27 + f * 10
        l.rect(1, y + 4, 40, 6 if f else 6, M[2])
        l.rect(1, y + 4, 40, 1, M[4])
        l.rect(1, y + 9, 40, 1, M[1])
        for i in range(4):
            c = (("6c3c28", "e88c30", "f4dca8", "8cac3c"), ("c83440", "f8c848", "a86838", "7c4488"))[f][i]
            x = 2 + i * 10
            for a in range(8):
                h = (1, 3, 4, 5, 5, 4, 3, 1)[a]
                for b in range(h):
                    q = (a * 3 + b * 5) % 4
                    l.punto(x + a, y + 4 - b, mezcla(c, "ffffff", 0.4) if q == 0 else mezcla(c, "1c0c10", 0.3) if q == 2 else c)
            l.rect(x + 9, y + 2, 1, 7, M[1])
            l.rect(x + 2, y + 6, 4, 2, "fff4dc")
    # toldo de rayas con flecos
    T = ("d83c58", "fff0d8", "2c9c94", "fff0d8")
    for x in range(42):
        c = T[(x // 4) % 4]
        l.rect(x, 1, 1, 9 + (1 if x % 4 in (1, 2) else 0), c)
        l.rect(x, 1, 1, 1, mezcla(c, "ffffff", 0.4))
        l.rect(x, 8, 1, 1, mezcla(c, "3c1420", 0.3))


@deco("dutar", "derecha", 24, 42)
def _(l, k):
    M = r("4c2010 80401c b87030 e0a458 f8d498")
    vasija(l, 11, [(24, 2), (28, 5), (33, 9), (37, 9), (40, 6), (41, 4)], M, lambda u, v, x, y: M[1] if x in (5, 17) and y > 28 else M[0] if y == 37 and 8 <= x <= 14 else None)
    l.rect(10, 2, 3, 25, r("3c1c14 5c3020 8c5030")[1])
    l.rect(10, 2, 1, 25, "8c5030")
    for y in range(6, 26, 3):
        l.rect(10, y, 3, 1, "fff0cc")
    for y in range(4, 37):
        l.punto(11, y, "fff8e0")
    for x, y in ((8, 3), (13, 3)):
        l.rect(x, y, 2, 1, "fff0cc")
    for x in (8, 11, 14):
        l.punto(x, 32, "2c9c94")
        l.punto(x, 34, "d83c58")
    # tela atlas en el mástil
    for j in range(9):
        c = ("e03c68", "f0b41c", "2c9c94", "fff4dc")[(j // 2) % 4]
        l.rect(13 + j // 2, 5 + j, 3, 2, c)
        l.rect(14 + (j // 3), 12 + j, 3, 1, ("2c9c94", "f0b41c", "e03c68")[(j // 2) % 3])


# ------------------------------------------------------------------ 43. Nieve en el Tianshan


@deco("camellito", "rincon", 38, 28, 4)
def _(l, k):
    """Un camellito de dos jorobas echado; mastica despacio y mueve la oreja."""
    A = r("7c4c24 a87038 d09c5c e8c08c fce4bc")
    m = (0, 0, 1, 1)[k]
    for x, y, a in ((17, 9, 4.8), (27, 9, 4.8)):
        elipse(l, x, y, a, 6.4, A, borde=False)
        elipse(l, x, y - 5, 3, 1.8, (A[0], A[1], A[1]), borde=False)
    elipse(l, 22, 18, 13.4, 7, A, borde=False)
    tubo(l, [(11, 19, 4), (7, 16, 3), (8, 9, 2.6)], A, lambda u, v, d, t: A[1] if v > 0.4 and int(d) % 2 else None, borde=False)
    tubo(l, [(9, 7, 3), (3, 8 + m * 0.4, 2.4)], A, borde=False)
    l.rect(8, 3, 3, 2, A[1])
    l.rect(11, 3 + (k == 1), 2, 2, A[2])
    l.rect(5, 5, 2, 2, "2c1814")
    l.punto(5, 5, "ffffff")
    l.punto(1, 7, A[0])
    l.rect(1, 9 + m, 3, 1, A[0])
    l.punto(6, 9, "f0a088")
    for x in (10, 25):
        tubo(l, [(x + 8, 24, 2.2), (x, 25, 2)], A, borde=False)
    l.linea([(34, 16), (36, 21)], A[1])
    for y in range(9, 21):
        for x in range(20, 25):
            l.punto(x, y, ("d83c48", "f0b43c", "2c7c94", "fff0d8", "d83c48")[(y - 9 + abs(x - 22)) // 3 % 5])
    for x in (20, 22, 24):
        l.rect(x, 21, 1, 2, ORO[3])
    l.linea([(6, 13), (9, 14)], ROJO[2], 2)
    l.rect(7, 15, 2, 2, ORO[3])


@deco("melones_hami", "frente", 38, 20)
def _(l, k):
    P = r("5c6c20 88942c b8b844 d8d064 ece488")

    def red(a, b, t):
        # Las grietas claras de la cáscara: gajos a lo largo y cortes a lo ancho
        q = b / max(0.25, math.sqrt(max(0.0, 1 - a * a)))
        if abs(((q + 1) * 2.5) % 1 - 0.5) < 0.17 or (int(a * 10 + 20) + int((q + 1) * 2.5 + 0.5) * 2) % 5 == 0:
            return "fcf4c8" if t > 1 else "e0d490"

    elipse(l, 10, 11, 9.6, 7.4, P, giro=-12, dibujo=red)
    elipse(l, 26, 8, 8.4, 6.8, P, giro=14, dibujo=red)
    l.linea([(18, 7), (20, 4)], VERDE[1])
    N = r("a84c14 e07c2c f8a44c fcc47c ffe4b4")
    for x, y in ((21, 17), (32, 17)):
        for j in range(7):
            w = (6, 6, 5, 5, 4, 2, 0)[j]
            c = VERDE[2] if j < 0 else N[2] if j else N[3]
            l.rect(x - w, y - 5 + j, w * 2, 1, c)
        for j in range(5):
            w = (6, 6, 5, 4, 3)[j]
            l.punto(x - w - 1, y - 4 + j, P[2])
            l.punto(x + w, y - 4 + j, P[1])
        l.rect(x - 4, y + 1, 8, 1, P[2])
        l.rect(x - 3, y - 5, 6, 1, "fce0a0")
        for a in (-2, 0, 2):
            l.punto(x + a, y - 4, "fff4d0")


@deco("te_leche", "repisa", 23, 18, 3)
def _(l, k):
    C = r("7c3c18 b46428 dc8c40 f4b870 ffe4b8")  # cobre
    vasija(l, 7, [(6, 3), (8, 5), (12, 6), (15, 5), (17, 4)], C, lambda u, v, x, y: ORO[4] if y == 10 and x % 2 else C[1] if y in (9, 11) else None)
    l.rect(5, 4, 5, 2, C[2])
    l.rect(5, 4, 5, 1, C[4])
    l.rect(7, 2, 1, 2, ORO[3])
    tubo(l, [(12, 13, 1.4), (14, 9, 1.1), (15, 7, 0.9)], C, borde=False)
    l.linea([(2, 8), (0, 10), (0, 13), (2, 14)], C[1])
    vasija(l, 18, [(11, 4), (12, 4), (16, 2), (17, 2)], PORCELANA, lambda u, v, x, y: "2c7cb4" if y == 13 else None)
    l.rect(15, 11, 7, 1, "e4bc94")
    sin_contorno(l, lambda l: vapor(l, 18, 9, k, "fff8ec", 5))


# ------------------------------------------------------------------ 44. Té de Chaoshan


@deco("te_gongfu", "mesa", 25, 20, 3)
def _(l, k):
    B = r("4c1c14 7c3020 ac5034 d07c54 f0b088")
    vasija(l, 9, [(5, 3), (7, 5), (10, 5), (12, 4)], B, lambda u, v, x, y: B[1] if y == 7 else None)
    l.rect(7, 4, 5, 1, B[3])
    l.rect(9, 2, 1, 2, B[2])
    tubo(l, [(13, 10, 1.4), (15, 8, 1), (16, 6, 0.9)], B, borde=False)
    l.linea([(4, 6), (2, 7), (2, 9), (4, 11)], B[2])
    T = r("4c5c2c 6c7c3c 98a854 c4cc80 ecf0b8")
    caja(l, 0, 14, 25, 5, ROJIZA)
    l.rect(0, 13, 25, 2, ROJIZA[3])
    l.rect(0, 13, 25, 1, ROJIZA[4])
    for x in range(2, 24, 3):
        l.rect(x, 14, 2, 1, ROJIZA[0])
    l.rect(2, 19, 3, 1, ROJIZA[1])
    l.rect(20, 19, 3, 1, ROJIZA[1])
    # las tres tacitas de la mesa de Chaoshan
    for x in (13, 17, 21):
        l.rect(x, 10, 4, 1, "c87c2c")
        l.rect(x, 11, 4, 1, "ffffff")
        l.rect(x + 1, 12, 2, 1, "c4d0e0")
        l.punto(x, 10, "ffffff")
        l.punto(x + 3, 10, "e8eef4")
    sin_contorno(l, lambda l: [vapor(l, 18, 8, k, "fff8ec", 5), vapor(l, 22, 8, k + 2, "fff8ec", 4)])


@deco("gallo_mosaico", "repisa", 21, 18)
def _(l, k):
    C = ("e84c4c", "f4b83c", "2c9c8c", "3c74c4", "f090a8", "6cbc5c")
    for i, p in enumerate(([(13, 10, 1.6), (17, 5, 1.8), (19, 9, 1)], [(13, 11, 1.6), (16, 3, 1.8), (13, 1, 1)], [(14, 12, 1.6), (18, 11, 1.4), (19, 14, 0.8)])):
        c = C[(2, 3, 5)[i]]
        tubo(l, p, (mezcla(c, "1c0c14", 0.35), c, mezcla(c, "ffffff", 0.35)), borde=False)
    R = r("a84c14 e08028 f8b04c fcd488 fff0c8")

    def trozo(a, b, t):
        x, y = int((a + 1) * 6), int((b + 1) * 4)
        if (x + y) % 2 == 0:
            return C[(x * 2 + y * 3) % 6]

    elipse(l, 9.5, 11, 5.6, 4, R, borde=False, dibujo=trozo)
    tubo(l, [(6, 9, 2.4), (5, 5, 2.1)], R, borde=False)
    l.rect(3, 1, 1, 2, ROJO[2])
    l.rect(5, 0, 1, 3, ROJO[3])
    l.rect(7, 1, 1, 2, ROJO[2])
    l.rect(3, 2, 5, 1, ROJO[2])
    l.punto(4, 4, "2c1814")
    l.rect(1, 5, 2, 1, ORO[3])
    l.rect(3, 7, 1, 2, ROJO[2])
    l.rect(8, 14, 1, 2, ORO[2])
    l.rect(11, 14, 1, 2, ORO[2])
    for x in range(1, 20):
        l.rect(x, 16, 1, 2, JADE[3] if x % 3 else JADE[1])


@deco("hotpot_res", "frente", 40, 20, 3)
def _(l, k):
    vasija(l, 19, [(8, 14), (10, 14), (14, 12), (15, 10)], METAL)
    l.rect(3, 8, 3, 2, METAL[1])
    l.rect(33, 8, 3, 2, METAL[1])
    elipse(l, 19.5, 8, 13.4, 3.4, r("a86c2c d4a04c ecc47c fce4ac"), borde=False)
    B = r("7c4434 a86850 c88c70 e4b8a0")
    for i, (x, y) in enumerate(((12, 8), (18, 7), (24, 9), (28, 7), (15, 10))):
        elipse(l, x, y + ((i + k) % 3 == 0) * -1, 2.6, 2.2, B, borde=False)
    for x, y in ((9, 7), (21, 10), (15, 6), (25, 6), (30, 9)):
        l.rect(x, y, 2, 1, "5cac48")
    vasija(l, 19, [(16, 7), (19, 9)], HIERRO)
    for x in (15, 18, 21):
        l.rect(x, 16, 2, 2, "ffb040" if (x + k) % 2 else "ff7c3c")
    # platitos: carne en láminas y salsa shacha
    vasija(l, 5, [(16, 5), (17, 5), (19, 3)], PORCELANA)
    for x in (2, 5, 8):
        l.rect(x - 1, 14, 3, 2, "d85860" if x != 5 else "e87c80")
        l.punto(x, 14, "ffd8d0")
    vasija(l, 34, [(16, 4), (17, 4), (19, 2)], PORCELANA)
    l.rect(31, 16, 7, 1, "8c4c20")
    sin_contorno(l, lambda l: [vapor(l, x, y, k + i * 2, "fff8ec", 5) for i, (x, y) in enumerate(((13, 4), (20, 4), (27, 4)))])


if __name__ == "__main__":
    nuevas = [i for i in D if i not in VIEJOS]
    for id in sys.argv[1:] or nuevas:
        decoraciones_2027.guardar(id)
    print(len(nuevas), "decoraciones")
