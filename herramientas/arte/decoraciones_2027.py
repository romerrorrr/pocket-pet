"""Dibuja las 102 decoraciones de 2027, tres por semana y en orden de salida.

Uso: python3 herramientas/arte/decoraciones_2027.py [id ...]
"""

import math
import sys

from formas import Lienzo, elipse, letras, tubo
from mueble import *
from mueble import D, cuadro, deco
from pez import mezcla
from ropa import AZUL, CREMA, MADERA, ORO, PAJA, ROJO, ROSA, VERDE, forma, r

# ------------------------------------------------------------------ 1. Panadería de barrio


def trenzado(R):
    return lambda u, v, x, y: R[1] if (y % 3 == 2) else R[3] if (x + (y // 3) * 2) % 4 < 2 else R[2]


@deco("canasta_panes", "frente", 38, 20)
def _(l, k):
    P = r("8c4c1c b86c28 dc9c48 f4c478 fff0c0")
    for x, a in ((6, -62), (13, -80), (24, -98), (31, -115)):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        tubo(l, [(x, 14, 2.6), (x + c * 5, 14 + s * 5, 2.8), (x + c * 10, 14 + s * 10, 1.6)], P, lambda u, v, d, t: P[1] if int(d) % 4 == 3 and v > -0.4 else None)
    elipse(l, 18.5, 8, 7, 6, P)
    for i in (15, 18, 21):
        l.linea([(i, 4), (i + 2, 7)], P[4])
        l.linea([(i, 5), (i + 2, 8)], P[1])
    vasija(l, 18.5, [(10, 17), (17, 14), (18, 14)], PAJA, trenzado(PAJA))
    l.rect(1, 10, 36, 2, PAJA[3])
    for x in range(2, 37, 3):
        l.punto(x, 11, PAJA[1])
    letras(l, 25, 11, ("aaaaaaa", ".aabaa.", "..aaa..", "...a..."), {"a": "f4f0e4", "b": "d84848"})


@deco("estante_panes", "izquierda", 38, 48)
def _(l, k):
    M = r("5c3418 8c5428 b87c40 d8a464 f0cc94")
    for x in (2, 33):
        caja(l, x, 3, 3, 44, M)
    for y in (13, 25, 37, 44):
        l.rect(2, y, 34, 2, M[3])
        l.rect(2, y + 2, 34, 1, M[1])
    for y in (4, 16, 28, 40):
        l.rect(5, y, 28, 9 if y < 40 else 4, "543020")
    P = r("8c4c1c b86c28 dc9c48 f4c478 fff0c0")
    for x in (8, 17, 26):
        elipse(l, x + 1.5, 10, 4, 3.4, P, borde=False)
        l.rect(x, 8, 1, 3, P[4])
        l.rect(x + 2, 8, 1, 3, P[4])
    for x in (6, 13, 20, 27):
        tubo(l, [(x, 24, 1.4), (x + 2, 21, 1.9), (x + 4, 24, 1.4)], P, lambda u, v, d, t: P[1] if int(d) % 3 == 2 else None, borde=False)
    for i, x in enumerate(range(6, 32, 5)):
        tubo(l, [(x, 36, 1.4), (x + 2, 29, 1.4)], P, lambda u, v, d, t: P[4] if int(d) % 3 == 1 else None, borde=False)
    for x in (7, 16, 25):
        l.rect(x, 41, 7, 3, P[3])
        l.rect(x, 43, 7, 1, P[1])
        l.rect(x + 1, 40, 5, 1, ("f48ca4", "7c4428", "fff4dc")[x // 9])
    for i in range(34):
        l.rect(2 + i, 1, 1, 5 if (i // 4) % 2 else 6, "f4f0e4" if (i // 4) % 2 else "d85848")
        l.punto(2 + i, 5, "c8bca8" if (i // 4) % 2 else "a83838")


@deco("pastel_fresas", "mesa", 22, 20)
def _(l, k):
    vasija(l, 10.5, [(16, 9), (17, 9)], BLANCO)
    l.rect(8, 18, 6, 1, BLANCO[1])
    vasija(l, 10.5, [(8, 7), (15, 7)], r("a86c4c dca878 f4d0a0 fce8c4 fff8e4"), lambda u, v, x, y: "e4607c" if y in (11, 12) else None)
    vasija(l, 10.5, [(6, 7), (8, 7)], CREMA)
    for x in range(4, 19, 3):
        l.rect(x, 9, 2, 1, CREMA[3])
        l.punto(x, 10, CREMA[2])
    for x, y in ((5, 5), (15, 5), (10, 3)):
        letras(l, x - 1, y - 2, (".g.", "rRr", "rrd", ".d."), {"g": VERDE[3], "r": ROJO[2], "R": ROJO[4], "d": ROJO[1]})


# ------------------------------------------------------------------ 2. Día de nieve


@deco("muneco_nieve", "izquierda", 34, 46)
def _(l, k):
    N = r("7c94bc a8c4e0 d0e4f4 ecf6fc ffffff")
    for s in (-1, 1):
        l.linea([(16 + s * 9, 27), (16 + s * 14, 21)], MADERA[1])
        l.linea([(16 + s * 13, 22), (16 + s * 15, 23)], MADERA[1])
        l.linea([(16 + s * 13, 22), (16 + s * 12, 18)], MADERA[1])
    elipse(l, 16.5, 34, 13, 11, N)
    elipse(l, 16.5, 17, 9, 8.5, N)
    l.rect(9, 7, 16, 2, HIERRO[2])
    l.rect(11, 1, 12, 6, HIERRO[2])
    l.rect(11, 1, 3, 6, HIERRO[3])
    l.rect(20, 1, 3, 6, HIERRO[1])
    l.rect(11, 5, 12, 2, ROJO[2])
    for x in (13, 19):
        l.rect(x, 14, 2, 3, HIERRO[0])
        l.punto(x, 14, "ffffff")
    letras(l, 16, 17, ("aab....", "aaaab..", "bb....."), {"a": NARANJA[2], "b": NARANJA[1]})
    for x, y in ((12, 21), (14, 22), (16, 22), (18, 22), (20, 21)):
        l.punto(x, y, HIERRO[1])
    l.rect(8, 24, 18, 3, ROJO[2])
    l.rect(8, 24, 18, 1, ROJO[3])
    l.rect(20, 26, 4, 8, ROJO[2])
    l.rect(20, 29, 4, 1, CREMA[3])
    l.rect(23, 26, 1, 8, ROJO[1])
    for y in (31, 36, 40):
        l.rect(15, y, 2, 2, HIERRO[1])


@deco("trineo", "rincon", 40, 24)
def _(l, k):
    for y, c in ((18, METAL),):
        l.linea([(3, y + 3), (33, y + 3), (37, y - 1), (37, y - 5), (34, y - 7)], c[2], 2)
    for x in (8, 18, 28):
        l.rect(x, 12, 2, 9, MADERA[1])
        l.punto(x, 12, MADERA[3])
    for j, c in enumerate((ROJO[3], ROJO[2], ROJO[2])):
        l.rect(3, 9 + j, 33, 1, c)
    l.rect(3, 12, 33, 1, ROJO[1])
    M = r("2c5c4c 3c7c64 5ca484 88ccac c4f0dc")
    caja(l, 6, 2, 13, 7, M)
    for x in (9, 13, 17):
        l.rect(x, 2, 1, 7, CREMA[3])
    l.rect(6, 5, 13, 1, CREMA[3])
    caja(l, 21, 4, 9, 5, r("7c4a20 a86c34 cc9450 e8b878 fce0ac"), 0)
    l.rect(25, 4, 1, 5, ROJO[2])
    l.linea([(35, 10), (38, 14)], PAJA[2])


@deco("copos_papel", "techo", 19, 38, 4)
def _(l, k):
    dx = (0, 1, 0, -1)[k]
    l.borde = "7098c4"
    hilos = []
    for x, y, g in ((5, 10, 4), (13, 21, 5), (5, 32, 4)):
        a = x + (0 if y == 10 else dx if y == 21 else -dx)
        hilos.append((x, a, y - g))
        for i in range(-g, g + 1):
            l.punto(a + i, y, "ffffff")
            l.punto(a, y + i, "ffffff")
        for i in range(1, g - 1):
            for s, t in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
                l.punto(a + s * i, y + t * i, "ffffff" if i < 3 else "d0e4f8")
        for s in (-1, 1):
            for t in (-1, 1):
                l.punto(a + s * (g - 1), y + t, "d0e4f8")
                l.punto(a + t, y + s * (g - 1), "d0e4f8")
        l.punto(a, y, "a8c8ec")
    sin_contorno(l, lambda l: [l.linea([(x, 0), (a, y - 1)], "e8f0f8") for x, a, y in hilos])


# ------------------------------------------------------------------ 3. Visita del ovni


@deco("lampara_ovni", "izquierda", 38, 48, 4)
def _(l, k):
    """La nave se lleva una vaquita con su rayo."""
    dy = (0, -1, -2, -1)[k]
    for y in range(17, 43):
        w = 4 + (y - 17) * 0.44
        for x in range(round(18.5 - w), round(18.5 + w) + 1):
            l.punto(x, y, ("d8ffb8" if (x + y + k) % 4 == 0 else "b0f090") if (x + y) % 2 == 0 else "94e080")
    vasija(l, 18.5, [(43, 16), (46, 16)], LILA)
    for i, x in enumerate(range(5, 35, 5)):
        l.rect(x, 44, 2, 1, ("ff8cc8", "ffe870", "8cf0dc")[(i + k) % 3])
    y = 31 + dy
    B, N, S = "ffffff", "3c3040", "f8a8bc"
    l.rect(13, y, 10, 5, B)
    l.rect(15, y, 3, 3, N)
    l.rect(20, y + 2, 3, 3, N)
    l.rect(9, y - 3, 5, 5, B)
    l.rect(9, y - 3, 2, 2, N)
    l.rect(8, y, 3, 2, S)
    l.punto(12, y - 2, N)
    l.punto(9, y - 4, PAJA[3])
    l.punto(13, y - 4, PAJA[3])
    for x in (13, 16, 19, 22):
        l.rect(x, y + 5, 1, 2, N if x % 2 else B)
    l.linea([(23, y), (25, y - 3)], B)
    l.punto(25, y - 4, N)
    elipse(l, 18.5, 7, 7, 6.5, MENTA)
    G = VERDE
    elipse(l, 18.5, 9, 4, 3.8, r("2c7040 5cb050 84d868 b0f088 e0ffc0"))
    for s in (-1, 1):
        l.rect(18 + s * 3, 4, 2, 2, "f8fff0")
        l.punto(18 + s * 3 + (k in (1, 2)), 5, HIERRO[0])
    l.rect(17, 9, 4, 1, "2c7040")
    elipse(l, 18.5, 14, 17.5, 4, LILA)
    l.rect(6, 12, 24, 1, LILA[4])
    for i, x in enumerate(range(5, 34, 5)):
        l.rect(x, 15, 2, 1, ("ffe870", "ff8cc8", "8cf0dc")[(i - k) % 3])


@deco("rana_frasco", "repisa", 19, 18, 3)
def _(l, k):
    """Una ranita marciana en su frasco con burbujas."""
    vasija(l, 9, [(4, 6), (6, 8), (14, 8), (16, 7)], r("3c2c6c 584498 7460b8 8c7cd0 b4a8ec"))
    l.rect(4, 1, 11, 3, "b088e8")
    l.rect(4, 3, 11, 1, "7c58b4")
    G = r("2c7040 4ca850 78d468 a8f088 dcffc0")
    dy = (0, -1, 0)[k]
    elipse(l, 9.5, 12 + dy, 5.4, 3.6, G, borde=False)
    for x in (6, 9, 12):
        l.rect(x - 1, 6 + dy + (x == 9) * -1, 3, 3, "ffffff")
        l.punto(x, 7 + dy + (x == 9) * -1, "2c1c3c")
    l.rect(7, 13 + dy, 5, 1, "2c7040")
    l.punto(5, 12 + dy, "f89cb8")
    l.punto(13, 12 + dy, "f89cb8")
    for i, (x, y) in enumerate(((3, 13), (15, 11), (14, 6), (4, 7))):
        l.punto(x, y - (k + i) % 3, "ffffff")
    l.rect(3, 6, 1, 5, "ffffff")


@deco("planta_ojos", "derecha", 32, 40, 4)
def _(l, k):
    """Una planta que mira: tres ojos que parpadean por turnos."""
    vasija(l, 15.5, [(28, 9), (30, 9), (31, 8), (38, 6)], r("8c2c6c c04894 f078bc fcaad8 ffdcf0"), lambda u, v, x, y: "ffe870" if (x + y * 2) % 7 == 0 and y > 31 else None)
    V = r("1c5c4c 2c8c64 48bc7c 80e4a0 c4ffd0")
    ojos = ((15, 8, 6), (6, 16, 4.4), (25, 17, 4.6))
    for (x, y, d) in ojos:
        tubo(l, [(15.5, 29, 1.4), ((15 + x) / 2 + (x - 15) * 0.3, 24, 1.3), (x, y + d - 1, 1.2)], V, borde=False)
    for a, L in ((160, 11), (20, 11), (125, 8), (55, 8)):
        hoja(l, 15.5, 28, a, L, 4.4, V)
    for i, (x, y, d) in enumerate(ojos):
        elipse(l, x + 0.5, y, d, d, r("8878b0 c4b8e0 ece8f8 ffffff ffffff"))
        if k == i + 1:
            elipse(l, x + 0.5, y, d, d, V)
            l.linea([(x - d + 2, y + 1), (x, y + 2), (x + d - 1, y + 1)], V[0])
        else:
            c = (("5c38a8", "a078f0"), ("d85890", "ffa0c8"), ("1c8c8c", "70e0d0"))[i]
            m = 0 if k == 0 else (1 if ojos[k - 1][0] > x else -1)
            l.disco(x + m, y, d * 0.55, c[1])
            l.disco(x + m, y, d * 0.55 - 1, c[0])
            l.rect(x + m, y, 1, 2, "180c28")
            l.punto(x + m - 1, y - 1, "ffffff")


# ------------------------------------------------------------------ 4. Carnaval de Barranquilla


@deco("tambor_alegre", "derecha", 26, 38)
def _(l, k):
    M = r("5c2c14 8c4a20 b87434 dc9c54 f8c888")
    vasija(l, 12.5, [(6, 11), (14, 10), (36, 6)], M, lambda u, v, x, y: ("e84848", "ffd040", "38a058")[(y - 20) // 2] if 20 <= y < 26 else M[1] if (x * 3 + y // 5) % 7 == 0 else None)
    vasija(l, 12.5, [(2, 11), (5, 11)], CREMA)
    l.rect(3, 1, 20, 1, CREMA[4])
    l.rect(1, 6, 24, 2, PAJA[2])
    for i in range(7):
        a = 3 + i * 3
        l.linea([(a, 8), (a + (12 - a) // 6, 17)], CREMA[3])
    l.rect(3, 17, 20, 1, PAJA[2])
    for x in (4, 10, 16, 21):
        l.rect(x, 8, 2, 4, MADERA[1])


@deco("marimonda", "estante", 17, 18, 2)
def _(l, k):
    """La marimonda: nariz larga, orejas grandes y chaleco de colores."""
    for s in (-1, 1):
        elipse(l, 8.5 + s * 5.4, 5, 2.6, 3, r("8c2050 c83c78 f068a0 fca0c4 ffd8e8"), borde=False)
    elipse(l, 8.5, 6, 4.6, 5, r("8c6410 c89818 f0c430 fce070 fff4b8"), borde=False)
    for x in (6, 10):
        l.disco(x, 4, 1.2, "ffffff")
        l.punto(x + (k and 1), 4, "201828")
    d = 1 if k else 0
    l.rect(8, 5, 2, 5, "e44040")
    l.rect(8 + d, 9, 2, 3, "c42c34")
    l.rect(6, 10, 1, 1, "c42c34")
    l.rect(11, 10, 1, 1, "c42c34")
    for i, x in enumerate(range(4, 14)):
        l.rect(x, 12, 1, 4, ("2c8cd8", "f05090", "38b060")[(i // 2) % 3])
    l.rect(8 + d, 11, 2, 2, "c42c34")
    l.rect(3 - k, 12 - k, 1, 3, "f0c430")
    l.rect(14 + k, 12 - k, 1, 3, "f0c430")
    l.rect(5, 16, 3, 1, "38302c")
    l.rect(10, 16, 3, 1, "38302c")


@deco("confeti", "frente", 36, 20, 3)
def _(l, k):
    C = ("f05068", "ffc83c", "3cb878", "3c94e0", "b46ce0", "ff8c3c")
    forma(l, [(1, 18), (8, 6), (16, 14)], AZUL, lambda u, v, x, y, t: ORO[3] if (x + y) % 5 == 0 else None)
    elipse(l, 12.5, 10, 6, 3, ("8c1c3c", "5c1428", "8c1c3c", "c83058", "e8507c"), giro=44)

    def papelitos(l):
        for i in range(24):
            a = -1.15 + (i * 11 % 24) * 0.052
            d = 6 + (i * 5 + k * 2) % 20
            x, y = int(12 + math.cos(a) * d * 1.15), int(11 + math.sin(a) * d * 0.8)
            if x < 35 and 0 <= y < 18:
                l.rect(x, y, 1 + (i + k) % 2, 1 + i % 2, C[i % 6])
        for i in range(10):
            l.rect(15 + i * 2, 18 + i % 2, 2, 1, C[(i * 5 + 1) % 6])

    sin_contorno(l, papelitos)


# ------------------------------------------------------------------ 5. Año Nuevo chino


@deco("ramas_durazno", "izquierda", 36, 49)
def _(l, k):
    R = r("7c2c44 c8486c f07c9c fcb0c4 ffe0e8")
    for p in ([(17, 33), (14, 24), (6, 16), (4, 8)], [(18, 33), (19, 20), (16, 10), (18, 3)], [(18, 33), (24, 25), (30, 17), (31, 9)], [(15, 26), (10, 25), (5, 25)], [(20, 20), (25, 12), (25, 7)]):
        tubo(l, [(x, y, 1.3 - i * 0.25) for i, (x, y) in enumerate(p)], r("4a2a20 6c4030 8c5c44 a87858 c09878"), borde=False)
    for i, (x, y) in enumerate(((4, 7), (7, 14), (5, 25), (11, 20), (18, 4), (16, 11), (20, 17), (31, 9), (29, 17), (25, 6), (25, 13), (24, 24), (12, 27), (31, 22))):
        flor(l, x, y, R, rad=3 if i % 3 == 0 else 2)
    for x, y in ((9, 10), (21, 9), (15, 17), (28, 12), (20, 26), (8, 21)):
        l.rect(x, y, 2, 2, R[2])
        l.punto(x, y, R[3])
    vasija(l, 17.5, [(30, 5), (32, 4), (36, 9), (41, 10), (46, 6), (47, 7)], r("6c1018 a81c24 d83434 f06450 ffa88c"), lambda u, v, x, y: ORO[2] if y in (31, 45) else None)
    letras(l, 14, 36, ("...#...", ".#####.", "..#.#..", ".#####.", "...#...", ".#####.", ".#...#.", ".#####."), ORO[3])


@deco("sobres_rojos", "mesa", 23, 18)
def _(l, k):
    for x, y, g in ((1, 6, 0), (12, 5, 1), (6, 2, 2)):
        m = Lienzo(23, 18)
        m.rect(x, y, 9, 12, ROJO[2])
        m.rect(x, y, 9, 1, ROJO[3])
        m.rect(x, y, 1, 12, ROJO[3])
        m.rect(x + 8, y, 1, 12, ROJO[1])
        m.linea([(x, y + 1), (x + 4, y + 4), (x + 8, y + 1)], ORO[2])
        letras(m, x + 2, y + 6, ("..#..", "#.#.#", "#####", "..#..") if g else (".###.", ".#.#.", ".###."), ORO[3])
        m.contorno("5c1018")
        l.pegar(m, 0, 0)


@deco("leon_bailarin", "rincon", 40, 27, 3)
def _(l, k):
    """Un leoncito de juguete que abre la boca."""
    R = r("6c1018 b0202c e04838 f88058 ffc0a0")
    vasija(l, 25, [(8, 9), (13, 12), (19, 12)], R, lambda u, v, x, y: ORO[3] if (x + y) % 6 == 0 else "3ca070" if (x - y) % 9 == 0 else None)
    for i in range(12, 39, 2):
        l.rect(i, 18, 2, 3 - i // 2 % 2, CREMA[4 - i // 2 % 2])
    for x in (16, 32):
        l.rect(x, 21, 4, 4, ORO[2])
        l.rect(x, 21, 1, 4, ORO[3])
        l.rect(x - 1, 24, 6, 2, R[1])
    tubo(l, [(36, 12, 1.6), (38, 7, 1.6), (36, 3, 1.4)], ORO, borde=False)
    elipse(l, 11, 10, 9.6, 8, R)
    d = (0, 1, 2)[k]
    l.rect(4, 14, 13, 3 + d, "3c0c14")
    l.rect(6, 15, 8, 1 + d, "f8788c")
    l.rect(4, 14, 13, 1, CREMA[4])
    for i in range(3, 19, 2):
        l.rect(i, 17 + d, 2, 3 - i // 2 % 2, CREMA[4 - i // 2 % 2])
    for x in (5, 13):
        l.rect(x - 1, 6, 5, 5, CREMA[4])
        l.rect(x, 7, 3, 3, "28182c")
        l.punto(x, 7, "ffffff")
        l.rect(x - 1, 4, 5, 2, "3ca070")
    l.rect(9, 10, 4, 3, ORO[3])
    l.rect(9, 12, 4, 1, ORO[2])
    elipse(l, 11, 3, 2.4, 2, ("a8601c", "3ca070", "68c890", "a0e8b8", "dcffe4"), borde=False)
    for x in (2, 19):
        elipse(l, x, 5, 2.4, 2.6, ORO, borde=False)


# ------------------------------------------------------------------ 6. Correo y cartas de amor


@deco("buzon_rojo", "izquierda", 28, 48)
def _(l, k):
    vasija(l, 13.5, [(43, 12), (46, 12)], HIERRO)
    vasija(l, 13.5, [(11, 10), (42, 10)], ROJO)
    vasija(l, 13.5, [(2, 5), (4, 9), (6, 12), (10, 12)], ROJO)
    l.rect(2, 9, 24, 1, ROJO[1])
    l.rect(6, 14, 15, 4, "3c0c14")
    l.rect(5, 13, 17, 1, ROJO[4])
    l.rect(9, 15, 8, 4, CREMA[3])
    l.linea([(9, 15), (12, 17), (16, 15)], CREMA[0])
    l.rect(6, 21, 15, 14, CREMA[3])
    l.rect(6, 21, 15, 1, CREMA[4])
    letras(l, 8, 23, (".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."), ROJO[2])
    l.rect(8, 31, 11, 1, CREMA[1])
    l.rect(8, 33, 7, 1, CREMA[1])
    l.rect(4, 38, 20, 1, ROJO[1])
    l.rect(4, 39, 20, 1, ROJO[3])


@deco("maquina_escribir", "mesa", 25, 21)
def _(l, k):
    A = r("1c4c50 2c7074 48a09c 80ccc0 c4f0e4")
    l.rect(6, 1, 13, 8, CREMA[4])
    l.rect(6, 1, 1, 8, CREMA[2])
    for y, w in ((3, 8), (5, 6)):
        l.rect(8, y, w, 1, CREMA[0])
    l.rect(8, 7, 2, 1, ROJO[3])
    l.rect(2, 8, 21, 3, HIERRO[1])
    l.rect(2, 8, 21, 1, HIERRO[3])
    l.rect(1, 8, 2, 3, METAL[2])
    l.rect(22, 8, 2, 3, METAL[1])
    forma(l, [(4, 11), (21, 11), (24, 19), (1, 19)], A)
    for j, y in enumerate((13, 15, 17)):
        for x in range(5 - j, 20 + j, 3):
            l.rect(x, y, 2, 1, CREMA[4])
    l.rect(1, 19, 23, 1, A[0])


@deco("paloma_mensajera", "repisa", 23, 18, 2)
def _(l, k):
    G = r("5c6480 8890b0 b4bcd4 dce0f0 ffffff")
    tubo(l, [(6, 13, 1.5), (3, 15, 1.4), (1, 16, 0.8)], G, borde=False)
    elipse(l, 10, 11, 6.4, 4.8, G, giro=-14, borde=False)
    dy = k
    elipse(l, 14.5, 6 + dy, 3.6, 3.5, G, borde=False)
    l.rect(13, 9, 4, 2, "78b8a8")
    l.rect(13, 9, 4, 1, "b088c8")
    l.rect(15, 5 + dy, 1, 2, "281c30")
    l.rect(18, 6 + dy, 2, 1, NARANJA[2])
    for j in range(4):
        l.linea([(5 + j, 9 + j), (10, 9 + j)], G[1] if j % 2 else G[2])
    for x in (9, 12):
        l.rect(x, 15, 1, 2, NARANJA[2])
    l.rect(16, 7 + dy, 6, 5, CREMA[4])
    l.linea([(16, 7 + dy), (18, 9 + dy), (21, 7 + dy)], CREMA[0])
    l.rect(18, 9 + dy, 2, 2, ROJO[2])


# ------------------------------------------------------------------ 7. Faroles de papel


@deco("farol_conejo", "derecha", 34, 40, 3)
def _(l, k):
    P = (r("b86c50 e8a878 fcd4a0 fff0c8 fffce8"), r("c07858 f0b480 ffdca8 fff4d0 ffffff"), r("a86048 dc9c70 f8c894 ffe8bc fffae0"))[k]
    N = r("7c2c34 b84c50 e87c78 fcb0a4 ffdcd0")
    for x, g in ((9, -10), (16, 8)):
        elipse(l, x, 9, 2.8, 8, P, giro=g)
        l.linea([(x - (g < 0), 5), (x + (g > 0), 12)], N[3])
    elipse(l, 20, 27, 11.4, 8.6, P)
    elipse(l, 12.5, 20, 8, 7, P)
    for x in (13, 19, 25):
        l.linea([(x + 2, 20), (x + 4, 27), (x + 2, 34)], P[1])
    for x in (8, 14):
        l.rect(x, 18, 2, 3, ROJO[2])
        l.punto(x, 18, "ffffff")
    l.rect(11, 22, 2, 1, ROJO[3])
    for x in (5, 17):
        l.rect(x, 22, 2, 1, N[3])
    elipse(l, 31, 23, 2.4, 2.4, P)
    l.rect(6, 34, 26, 2, ROJO[2])
    l.rect(6, 34, 26, 1, ROJO[3])
    for x in (9, 27):
        elipse(l, x + 0.5, 37, 2.6, 2.4, ORO)
        l.punto(x, 37, ROJO[2])


@deco("faroles_colgantes", "techo", 19, 39, 3)
def _(l, k):
    s = (0, 1, 0)[k]
    C = (r("7c1c28 b83038 e85c4c fc9870 ffdca0"), r("8c5410 c88420 f8b840 ffdc78 fff8c8"), r("6c3464 a05c98 d090c4 f0bce0 ffe8f8"))
    H = []
    for i, (x, y, w, h) in enumerate(((5, 8, 4.4, 5), (13, 17, 5, 6), (6, 28, 4.6, 5))[::-1]):
        a = x + (s if i % 2 else 0)
        H.append((x, a, y - h))
        elipse(l, a, y, w, h, C[i], dibujo=lambda u, v, t: C[i][1 + max(0, t - 1)] if abs(abs(u) - 0.45) < 0.12 else None, borde=False)
        l.rect(a - 2, int(y - h), 4, 1, ORO[2])
        l.rect(a - 2, int(y + h) - 1, 4, 1, ORO[2])
        l.rect(a - 1, int(y + h), 1, 3, ORO[3])
        l.rect(a, int(y + h), 1, 2, ORO[1])
    sin_contorno(l, lambda l: [l.linea([(x, 0), (a - 1, y - 1)], "7a4a28") for x, a, y in H[1:]])
    l.rect(4, 14, 1, 9, "7a4a28")


@deco("farol_loto", "frente", 32, 19, 3)
def _(l, k):
    P = r("9c3464 d85c8c f890b4 ffc0d4 ffeaf0")
    V = VERDE
    elipse(l, 15.5, 15, 15, 3, V)
    for a, L in ((172, 14), (8, 14), (150, 14), (30, 14)):
        hoja(l, 15.5, 15, a, L, 6, P, False)
    for a, L in ((122, 12), (58, 12)):
        hoja(l, 15.5, 15, a, L, 7, P, False)
    f = (("fff4b8", "ffc83c", "ff8c3c"), ("ffffe0", "ffdc60", "ffa040"), ("ffe8a0", "ffb830", "f07c30"))[k]
    l.rect(14, 10, 4, 5, CREMA[3])
    elipse(l, 16, 7, 2.4, 3.8, (f[2], f[2], f[1], f[0], f[0]))
    for a in (105, 75):
        hoja(l, 15.5 + (a < 90) * 3 - 1.5, 16, a + (a - 90) * 1.4, 9, 6.4, P, False)
    l.rect(12, 14, 8, 2, P[3])


# ------------------------------------------------------------------ 8. Tienda de discos


@deco("gramofono", "derecha", 34, 41, 4)
def _(l, k):
    """La bocina dorada y el disco que gira."""
    caja(l, 5, 30, 24, 9, MADERA, 0)
    l.rect(4, 38, 26, 2, MADERA[1])
    l.rect(8, 33, 18, 3, MADERA[1])
    l.rect(8, 33, 18, 1, MADERA[4])
    elipse(l, 17, 28, 11, 2.8, HIERRO)
    a = k * math.pi / 2
    l.punto(17 + math.cos(a) * 7, 28 + math.sin(a) * 1.4, HIERRO[4])
    l.punto(17 - math.cos(a) * 7, 28 - math.sin(a) * 1.4, HIERRO[4])
    l.rect(15, 27, 4, 2, ROJO[3])
    tubo(l, [(24, 28, 1.6), (29, 24, 1.8), (27, 19, 2.2), (20, 17, 3)], ORO, borde=False)
    forma(l, [(1, 3), (8, 1), (22, 12), (24, 18), (19, 21), (6, 20), (1, 16)], ORO, lambda u, v, x, y, t: ORO[1] if abs((x - 24) * 0.75 - (y - 18)) < 0.8 or abs((x - 24) * 0.25 - (y - 18)) < 0.6 else None)
    elipse(l, 7, 10.5, 6.4, 9.6, ORO, giro=-14)
    elipse(l, 7.5, 11, 4.4, 7.4, r("5c3410 5c3410 7a4a14 8c5818 a86c1c"), giro=-14)
    elipse(l, 9, 12, 2.2, 3.6, r("3c200c 3c200c 4c2c10 5c3410 6c4014"), giro=-14, borde=False)


@deco("caja_discos", "rincon", 38, 26)
def _(l, k):
    C = ("e85858", "48a0c8", "f0b840", "68b878", "b070c8", "f08c58", "3c4c78", "f4e8cc")
    for i in range(11):
        x = 4 + i * 2.6
        c = C[i * 3 % 8]
        l.rect(int(x), 3 + i * 5 % 4, 8, 14, c)
        l.rect(int(x), 3 + i * 5 % 4, 1, 14, mezcla(c, "281828", 0.4))
        l.rect(int(x), 3 + i * 5 % 4, 8, 1, mezcla(c, "ffffff", 0.4))
    x = 27
    l.disco(x + 3, 9, 7, HIERRO[1])
    l.disco(x + 3, 9, 5, HIERRO[0])
    l.disco(x + 3, 9, 2.4, ORO[3])
    l.punto(x + 3, 9, HIERRO[0])
    l.rect(x - 1, 5, 1, 2, HIERRO[3])
    caja(l, 1, 14, 36, 11, MADERA, 4)
    l.rect(3, 15, 2, 9, MADERA[1])
    l.rect(33, 15, 2, 9, MADERA[1])
    l.rect(12, 17, 14, 5, CREMA[3])
    letras(l, 15, 18, ("..###...", "..#.#...", ".##.##..") , HIERRO[1])


@deco("guitarra", "izquierda", 24, 49)
def _(l, k):
    M = r("6c3410 a4581c d88834 f4b460 ffe0a4")
    elipse(l, 11.5, 28, 7, 6, M)
    elipse(l, 11.5, 38, 10.4, 8.6, M)
    elipse(l, 11.5, 33, 5.4, 6, M[1:] + M[-1:], borde=False)
    l.disco(11, 32, 3, "3c1c0c")
    l.rect(10, 6, 4, 26, MADERA[0])
    l.rect(10, 6, 1, 26, MADERA[1])
    for y in range(9, 30, 4):
        l.rect(10, y, 4, 1, METAL[2])
    l.rect(9, 1, 6, 6, MADERA[1])
    for y in (2, 5):
        l.rect(8, y, 1, 1, CREMA[3])
        l.rect(15, y, 1, 1, CREMA[3])
    for x in (11, 12):
        l.rect(x, 7, 1, 33, CREMA[3] if x == 11 else METAL[3])
    l.rect(7, 40, 10, 2, MADERA[0])
    l.linea([(4, 46), (1, 48)], HIERRO[1], 2)
    l.linea([(19, 46), (22, 48)], HIERRO[1], 2)
    l.rect(2, 46, 20, 1, HIERRO[2])


# ------------------------------------------------------------------ 9. Invernadero


@deco("terrario", "estante", 19, 18, 2)
def _(l, k):
    vasija(l, 9, [(3, 3), (5, 6), (9, 8), (14, 8), (16, 6)], r("4c8c94 88c4c4 b4e4e0 d8f8f0 ffffff"))
    l.rect(6, 1, 7, 2, MADERA[3])
    l.rect(6, 2, 7, 1, MADERA[1])
    vasija(l, 9, [(13, 7), (14, 7), (15, 6)], MADERA)
    l.rect(3, 12, 13, 1, CREMA[2])
    elipse(l, 6, 11, 2.6, 2, VERDE, borde=False)
    hoja(l, 11, 13, 100, 8, 3, VERDE)
    hoja(l, 11, 13, 55, 6, 3, VERDE)
    hoja(l, 10, 13, 140, 6, 3, VERDE)
    l.rect(13, 10, 2, 1, ROJO[3])
    l.rect(13, 11, 1, 1, CREMA[4])
    l.punto((5, 6)[k], (8, 7)[k], ORO[3])
    l.rect(3, 7, 1, 4, "ffffff")


@deco("carretilla_flores", "izquierda", 42, 36, 2)
def _(l, k):
    V = r("1c5c60 2c8484 4cb0a4 8cd8c8 d0f8ec")
    l.linea([(30, 22), (40, 18)], MADERA[2], 2)
    l.linea([(27, 25), (32, 33)], METAL[1], 2)
    for x, y, a in ((9, 14, 120), (14, 12, 100), (20, 12, 80), (26, 14, 60), (6, 16, 160), (31, 17, 20), (17, 13, 140), (23, 13, 40)):
        hoja(l, x, y + 2, a, 8, 3.6, VERDE)
    F = (r("8c1c50 c83c78 f070a0 ffa8c4 ffe0ec"), r("8c5410 d08c1c fcc840 ffe488 fffcd0"), r("44307c 6c54b4 9c84e0 c8b4f8 ece4ff"), r("8c2c18 c8482c f07c48 ffac78 ffdcc0"))
    for i, (x, y) in enumerate(((6, 9), (12, 5), (19, 8), (25, 4), (31, 10), (15, 12), (26, 12), (9, 14), (21, 14))):
        flor(l, x, y + (1 if k and i % 2 else 0), F[i % 4], "ffe070" if i % 4 != 1 else "a8601c", 3)
    forma(l, [(3, 16), (35, 16), (30, 27), (9, 27)], V)
    l.rect(3, 16, 33, 2, V[3])
    elipse(l, 9, 29, 5.6, 5.6, HIERRO)
    l.disco(8, 28, 2.6, METAL[3])
    l.punto(8, 28, HIERRO[1])
    l.rect(9, 27, 14, 1, V[0])


@deco("helecho_colgante", "colgante", 16, 44, 4)
def _(l, k):
    s = (0, 1, 0, -1)[k]
    l.borde = "1c3c2c"
    for i, (x, L) in enumerate(((2, 9), (13, 8), (5, 15), (10, 17), (7, 11))):
        R = VERDE if i % 2 else r("1c4430 2c6c44 48985c 74c070 b4e494")
        y0 = 22 if i < 4 else 24
        tubo(l, [(7.5, 16, 1), (x + 0.5, 16, 1.4), (x + 0.5, y0, 1.8), (x + 0.5 + s, y0 + L, 0.9)], R, lambda u, v, d, t: R[1] if int(d) % 3 == 0 and abs(v) > 0.4 else R[4] if abs(v) < 0.3 and int(d) % 3 else None, borde=False)
    vasija(l, 7.5, [(16, 6), (17, 5), (23, 3)], BARRO, lambda u, v, x, y: CREMA[3] if y == 19 else None)
    for x, a in ((3, 150), (7, 90), (12, 30)):
        hoja(l, x, 16, a, 5, 3)

    def hilo(l):
        for x in (3, 12):
            l.linea([(7, 0), (x, 13)], CREMA[2])

    sin_contorno(l, hilo)


# ------------------------------------------------------------------ 10. Cerezos en flor


@deco("bonsai_cerezo", "repisa", 23, 18, 3)
def _(l, k):
    l.rect(5, 14, 13, 3, AZUL[2])
    l.rect(4, 14, 15, 1, AZUL[3])
    l.rect(6, 17, 2, 1, AZUL[1])
    l.rect(15, 17, 2, 1, AZUL[1])
    tubo(l, [(11, 14, 1.8), (9, 11, 1.5), (13, 8, 1.2), (11, 5, 1)], MADERA, borde=False)
    R = r("a03c68 d8688c f898b4 ffc4d4 fff0f4")
    for x, y, a, b in ((5, 7, 4.4, 2.8), (17, 7, 4.8, 3), (11, 4, 5.6, 3.2)):
        elipse(l, x + 0.5, y, a, b, R, borde=False, suave=0.9)
    for i, (x, y) in enumerate(((3, 11), (19, 12), (14, 11))):
        l.punto(x + (k + i) % 2, y + (k + i) % 3 - 1, R[3])


@deco("sombrilla_papel", "derecha", 34, 38)
def _(l, k):
    R = r("8c1c3c c43c5c ec7088 ffa8b4 ffdce0")
    l.linea([(16, 16), (24, 36)], MADERA[1], 2)
    l.linea([(23, 33), (24, 36)], MADERA[3], 2)
    for x in range(1, 33):
        pass
    P = elipse(l, 16, 15, 15.4, 13.6, R, giro=-22)
    for (x, y), (a, b) in P.items():
        d, g = math.hypot(a, b), math.degrees(math.atan2(b, a)) % 30
        if 0.62 < d < 0.72:
            l.punto(x, y, CREMA[4])
        elif 0.93 < d or (g < 2.6 / max(d, 0.15) and d < 0.94):
            l.punto(x, y, R[1])
    for x, y in ((8, 10), (20, 8), (24, 17), (10, 20)):
        flor(l, x, y, r("c43c5c f898ac ffc8d0 ffe8ec ffffff"), "f0a840", 2)
    l.disco(15, 14, 1.6, ORO[2])
    l.punto(15, 14, ORO[4])


@deco("plato_dango", "mesa", 24, 17)
def _(l, k):
    vasija(l, 11.5, [(12, 10), (14, 9), (15, 6)], r("4c5c84 7c94b8 b0c4dc d8e4f0 ffffff"))
    for y0 in (7, 1):
        m = Lienzo(24, 17)
        m.rect(1, y0 + 2, 21, 1, PAJA[2])
        for i, c in enumerate((r("b04870 e07898 fca4bc ffc8d8 ffeef4"), r("b0a088 d8ccb4 f4ecdc fffaf0 ffffff"), r("4c7c30 78a84c a8d070 ccec9c ecffd0"))):
            letras(m, 4 + i * 5, y0, (".33.", "3432", "3222", "2221", ".11."), {str(j): c[j] for j in range(5)})
        m.contorno("5c3428")
        l.pegar(m, 0, 0)


# ------------------------------------------------------------------ 11. Día de lluvia


@deco("paraguero", "izquierda", 30, 48)
def _(l, k):
    for x, a, R in ((9, -3, AZUL), (20, 4, r("8c5410 c88420 f4b83c ffdc78 fff8c8")), (14, 0, ROJO)):
        tubo(l, [(x + a, 14, 2), (x + a * 0.6, 20, 3.4), (x, 34, 2.6)], R, lambda u, v, s, t: R[1] if abs(v - 0.35) < 0.18 else None)
        l.linea([(x + a, 13), (x + a, 6)], MADERA[2], 2)
        for i, j in ((0, 5), (1, 4), (2, 4), (3, 5), (4, 6), (4, 7)):
            l.rect(x + a + (i if a >= 0 else -i), j, 2, 1, MADERA[3 if i < 3 else 1])
    vasija(l, 14.5, [(25, 11), (26, 11), (46, 9)], METAL, lambda u, v, x, y: AZUL[2] if y in (29, 30, 43) else None)
    for x, y in ((8, 35), (15, 33), (20, 38), (12, 39)):
        letras(l, x, y, (".#.", "###", "###", ".#."), AZUL[3])
        l.punto(x, y + 1, "ffffff")


@deco("botas_lluvia", "frente", 30, 20, 2)
def _(l, k):
    A = r("8c5c08 c89014 f8c82c ffe470 fffac0")
    for x in (2, 15):
        l.rect(x, 2, 8, 12, A[2])
        l.rect(x, 2, 2, 12, A[3])
        l.rect(x + 7, 2, 1, 12, A[1])
        l.rect(x, 2, 8, 2, A[4])
        l.rect(x, 4, 8, 1, A[1])
        elipse(l, x + 7, 14, 5.6, 3.4, A, borde=False)
        l.rect(x, 12, 8, 4, A[2])
        l.rect(x, 12, 2, 4, A[3])
        l.rect(x, 16, 12, 2, A[0])
        l.rect(x + 7, 12, 2, 1, "ffffff")
    letras(l, 4, 7, ("#.#", "###", ".#."), ROJO[2])

    def charco(l):
        for x, w, y in ((1, 9, 19), (13, 14, 19)):
            l.rect(x + k, y, w, 1, "94c8e4")
        l.rect(27, 17 - k * 2, 1, 2, "78b4dc")

    sin_contorno(l, charco)


@deco("nube_lluvia", "techo", 19, 36, 4)
def _(l, k):
    """Una nube de fieltro con gotitas que caen de sus hilos."""
    N = r("6c7ca4 a4b4d0 ccd8e8 ecf2fa ffffff")
    elipse(l, 5, 13, 4.4, 4, N, borde=False)
    elipse(l, 14, 13, 4.4, 4, N, borde=False)
    elipse(l, 9.5, 10, 5.6, 5.4, N, borde=False)
    l.rect(4, 14, 12, 3, N[2])
    l.rect(4, 16, 12, 1, N[1])
    for x in (6, 12):
        l.rect(x, 12, 1, 2, "3c3454")
    l.rect(8, 14, 3, 1, "3c3454")
    l.rect(4, 14, 2, 1, "f8a8b8")
    l.rect(13, 14, 2, 1, "f8a8b8")
    G = []
    for i, x in enumerate((4, 9, 14)):
        y = (23, 29, 25)[i] + (0, 1, 2, 1)[(k + i) % 4]
        G.append((x, y))
        letras(l, x - 1, y, (".#.", "###", "###", ".#."), AZUL[3])
        l.punto(x - 1, y + 1, "ffffff")
        l.punto(x + 1, y + 2, AZUL[2])

    def hilo(l):
        l.rect(9, 0, 1, 4, "a4b4d0")
        for x, y in G:
            l.rect(x, 18, 1, y - 19, "a4b4d0")

    sin_contorno(l, hilo)


# ------------------------------------------------------------------ 12. Estudio de pintura


@deco("caballete", "izquierda", 36, 50)
def _(l, k):
    for a, b in (((17, 1), (17, 47)), ((14, 4), (4, 48)), ((21, 4), (31, 48))):
        l.linea([a, b], MADERA[3], 2)
        l.linea([(a[0] + 1, a[1]), (b[0] + 1, b[1])], MADERA[1])
    l.rect(2, 7, 32, 26, CREMA[2])
    l.rect(2, 7, 32, 1, CREMA[4])
    l.rect(33, 7, 1, 26, CREMA[0])
    # Un paisaje del lago con la pagoda, a medio pintar.
    for y in range(9, 32):
        for x in range(4, 32):
            c = "f8c49c" if y < 13 else "fcdcb4" if y < 18 else "88c0cc" if y < 27 else "68a8bc"
            if y >= 18 and (x * 2 + y * 5) % 11 == 0:
                c = "c4e4e4"
            if x > 24 and y > 22 + (x * 7 % 3):
                c = CREMA[4]
            l.punto(x, y, c)
    for x in range(4, 32):
        h = int(3 * math.sin(x / 4.5) + 2 * math.sin(x / 2.3))
        l.rect(x, 16 - max(0, h), 1, 2 + max(0, h), "7c94a8")
    l.disco(25, 12, 2, "f07850")
    letras(l, 9, 9, ("..#..", ".###.", "..#..", ".###.", "..#..", "#####", ".###.", ".###."), "5c4458")
    for x, y in ((6, 25), (10, 28), (17, 24)):
        l.rect(x, y, 4, 1, "4c9c74")
        l.punto(x + 1, y - 1, "f088a8")
    l.rect(1, 33, 34, 3, MADERA[3])
    l.rect(1, 35, 34, 1, MADERA[1])
    for i, c in enumerate(("e84c4c", "f8c03c", "4c9cd8")):
        l.rect(6 + i * 4, 32, 3, 1, c)


@deco("frasco_pinceles", "mesa", 17, 22)
def _(l, k):
    for x, y, a, c in ((5, 3, -2, "e85858"), (8, 1, 0, "48a0d8"), (11, 4, 2, "f8c03c"), (13, 6, 2, "58b068")):
        l.linea([(8 + (x - 8) // 2, 12), (x, y + 4)], MADERA[3])
        l.rect(x, y + 3, 1, 2, METAL[3])
        l.rect(x, y, 1, 3, c)
        l.punto(x, y, mezcla(c, "ffffff", 0.4))
        l.rect(x + 1, y + 1, 1, 3, mezcla(c, "281828", 0.3))
    vasija(l, 8, [(11, 5), (12, 6), (20, 6)], VIDRIO, lambda u, v, x, y: ("a8c8f0", "f0a8c4", "c8b0f0")[(x + y) // 4 % 3] if y > 14 else None)
    l.rect(3, 13, 1, 6, "ffffff")


@deco("paleta_pinturas", "frente", 34, 18)
def _(l, k):
    P = elipse(l, 14, 9.5, 13.2, 7.6, MADERA)
    l.disco(20, 11, 1.6, MADERA[0])
    for i, (x, y) in enumerate(((6, 9), (8, 5), (13, 4), (18, 4), (8, 13), (13, 14))):
        c = ("e84c4c", "f89038", "f8d040", "58b868", "4898e0", "a868d0")[i]
        elipse(l, x + 0.5, y + 0.5, 2.6, 1.8, (mezcla(c, "281828", 0.35), c, c, mezcla(c, "ffffff", 0.3), mezcla(c, "ffffff", 0.6)))
    for y, c in ((12, "48a0d8"), (15, "f0608c")):
        l.rect(22, y, 8, 3, METAL[3])
        l.rect(24, y, 4, 3, c)
        l.rect(22, y, 8, 1, "ffffff")
        l.rect(30, y + 1, 2, 1, HIERRO[2])
    l.linea([(18, 15), (29, 3)], MADERA[4])
    l.rect(29, 1, 2, 2, "4898e0")


# ------------------------------------------------------------------ 13. Cosecha de té Longjing


@deco("canasta_te", "frente", 32, 20)
def _(l, k):
    vasija(l, 15.5, [(8, 13), (10, 14), (17, 11), (18, 11)], PAJA, trenzado(PAJA))
    T = r("2c5c2c 4c8c3c 7cb850 a8dc74 dcf8ac")
    for i in range(16):
        x = 4 + i * 23 // 15
        hoja(l, x, 9, (70, 110, 40, 140, 90)[i % 5], 5 + i % 3, 2.8, T)
    l.rect(2, 9, 28, 1, PAJA[4])
    l.rect(2, 10, 28, 1, PAJA[2])
    l.rect(4, 13, 24, 1, "4c8c6c")


@deco("tetera_barro", "estante", 22, 17, 4)
def _(l, k):
    Z = r("4c2018 78382c a05440 c4785c e4a888")
    tubo(l, [(15, 13, 1), (20, 11, 1.2), (19, 7, 1.1), (15, 8, 1)], Z, borde=False)
    tubo(l, [(6, 13, 1.8), (3, 10, 1.2), (1, 7, 1)], Z, borde=False)
    elipse(l, 10.5, 11.5, 6.4, 4.8, Z, borde=False)
    l.rect(6, 7, 9, 1, Z[3])
    l.rect(7, 6, 7, 1, Z[2])
    l.rect(9, 4, 3, 2, Z[3])
    letras(l, 8, 10, ("#.#.#", ".###.", "..#.."), ORO[3])
    l.rect(6, 16, 9, 1, Z[1])
    sin_contorno(l, lambda l: vapor(l, 1, 5, k, "f4f0ec", 5))


@deco("bandejas_te", "rincon", 42, 26)
def _(l, k):
    T = r("2c5c2c 4c8c3c 7cb850 a8dc74 dcf8ac")
    for x in (4, 35):
        l.rect(x, 3, 2, 21, MADERA[3])
        l.rect(x + 1, 3, 1, 21, MADERA[1])
    for j, y in enumerate((5, 12, 19)):
        elipse(l, 20.5, y + 1, 19.4, 3.4, PAJA)
        P = elipse(l, 20.5, y, 17, 2.4, (PAJA[1],) + T[1:], suave=0.9)
        for i, (a, b) in enumerate(sorted(P)):
            if (a * 5 + b * 3) % 11 == j:
                l.punto(a, b, T[4])
            elif (a * 3 + b * 7) % 13 == j:
                l.punto(a, b, T[0])


# ------------------------------------------------------------------ 14. Picnic


@deco("canasta_picnic", "derecha", 34, 32)
def _(l, k):
    tubo(l, [(5, 16, 1.4), (7, 5, 1.4), (17, 1.8, 1.4), (27, 5, 1.4), (29, 16, 1.4)], PAJA, lambda u, v, s, t: PAJA[1] if int(s) % 4 == 0 else None, borde=False)
    l.rect(20, 7, 4, 9, r("1c4c2c 2c7048 4c9c64")[1])
    l.rect(21, 4, 2, 3, "2c7048")
    l.rect(20, 10, 4, 3, CREMA[3])
    tubo(l, [(10, 15, 2.2), (8, 7, 2)], r("8c4c1c b86c28 dc9c48 f4c478 fff0c0"), lambda u, v, s, t: "fff0c0" if int(s) % 3 == 1 else None, borde=False)
    vasija(l, 16.5, [(15, 15), (17, 15), (30, 12)], PAJA, trenzado(PAJA))
    for x in range(4, 30):
        h = 7 + (3 if 8 < x < 25 else 0) + (x % 4 == 0)
        for y in range(14, 14 + h):
            a, b = (x // 3) % 2, (y // 3) % 2
            l.punto(x, y, "e04848" if a and b else "f8a0a0" if a or b else "fffaf4")
    l.rect(4, 14, 26, 1, "ffffff")


@deco("sandia_tajadas", "rincon", 36, 21)
def _(l, k):
    vasija(l, 17.5, [(16, 17), (17, 16), (19, 10)], r("6c84ac 94b4d4 c4dcec e8f4fc ffffff"))
    S = r("8c1c2c c83040 f05858 ff8c80 ffc0b0")

    def tajada(x, y, w):
        m = Lienzo(36, 21)
        for j in range(w):
            a = w - j
            m.rect(x - a // 1 + 0, y + j, 1, 1, S[2]) if False else None
        for j in range(w + 1):
            m.rect(x - j * 3 // 4, y + j, j * 3 // 2 + 1, 1, S[3] if j < 3 else S[2])
        for j, c in ((1, "f4ffd8"), (2, "78c060"), (3, "2c7c3c")):
            m.rect(x - (w + 0) * 3 // 4, y + w + j - 1, w * 3 // 2 + 1, 1, c)
        for a, b in ((0, 4), (-2, 7), (2, 7), (0, 9), (-4, 10), (4, 10)):
            if b < w:
                m.rect(x + a, y + b, 1, 2, "2c1420")
        m.contorno("5c1420")
        l.pegar(m, 0, 0)

    tajada(26, 3, 10)
    tajada(10, 4, 10)
    tajada(18, 1, 12)


@deco("cometa", "techo", 19, 40, 4)
def _(l, k):
    C = ("f05858", "f8c040", "48a8d8", "58b870")
    for y in range(3, 25):
        w = (y - 3) * 8 / 8 if y < 11 else (24 - y) * 8 / 13
        for x in range(round(9 - w), round(9 + w) + 1):
            c = C[(0 if x < 9 else 1) if y < 11 else (3 if x < 9 else 2)]
            l.punto(x, y, mezcla(c, "ffffff", 0.35) if x == round(9 - w) else c)
    l.rect(9, 3, 1, 22, CREMA[4])
    l.rect(1, 11, 17, 1, CREMA[4])
    for x in (6, 12):
        l.rect(x, 13, 1, 2, "3c2438")
    l.rect(8, 16, 3, 1, "3c2438")
    s = [(9 + round(2.4 * math.sin(t / 3 + k * math.pi / 2)), 25 + t) for t in range(14)]
    for t in (3, 7, 11):
        x, y = s[t]
        c = C[t % 4]
        letras(l, x - 2, y - 1, ("#...#", "##.##", "#...#"), c)

    def cola(l):
        for x, y in s:
            l.punto(x, y, "8c5c44")
        l.rect(9, 0, 1, 3, "e8dcc8")

    sin_contorno(l, cola)


# ------------------------------------------------------------------ 15. Patio en Barichara


@deco("fuente_piedra", "izquierda", 40, 44, 4)
def _(l, k):
    P = r("7c5c44 a88460 ccaa7c e8cc9c fce8c4")
    vasija(l, 19.5, [(30, 18), (32, 18), (40, 15), (42, 16)], P, lambda u, v, x, y: P[1] if (y == 36 or (x + (y > 36) * 4) % 8 == 0) and 33 < y < 41 else None)
    vasija(l, 19.5, [(16, 3), (24, 3), (28, 5)], P)
    vasija(l, 19.5, [(12, 11), (14, 10), (17, 4)], P)
    vasija(l, 19.5, [(5, 2), (8, 2), (11, 3)], P)
    elipse(l, 20, 5, 2.6, 2.4, P)
    A = ("5ca8c8", "94d4e4", "e0f8ff")
    l.rect(4, 29, 32, 2, A[1])
    l.rect(10, 11, 20, 1, A[1])
    for s in (-1, 1):
        for i in range(17):
            y = 12 + i
            x = 20 + s * (10 + (1 if i > 1 else 0) + (i > 8)) - (s > 0)
            l.rect(x, y, 2, 1, A[(i + k) % 3])
        for i in range(6):
            l.punto(20 + s * (2 + i // 2) - (s > 0), 6 + i, A[(i + k) % 3])
    for i in range(6):
        l.rect(5 + (i * 6 + k * 2) % 28, 29 + i % 2, 3, 1, A[2])
    for x in (4, 34):
        l.rect(x, 41, 3, 2, VERDE[2])
        l.punto(x + 1, 40, VERDE[3])


@deco("maceta_geranios", "derecha", 32, 36)
def _(l, k):
    vasija(l, 15.5, [(20, 11), (23, 11), (24, 9), (34, 7)], BARRO, lambda u, v, x, y: CREMA[3] if y in (27, 31) or (28 <= y <= 30 and (x + y) % 4 == 0) else None)
    for i, (x, y) in enumerate(((8, 17), (15, 18), (23, 17), (4, 14), (27, 14), (11, 13), (20, 13), (15, 11), (7, 10), (24, 9))):
        elipse(l, x + 0.5, y, 3.6, 3, VERDE, borde=False)
    for x, y, c in ((8, 6, ROJO), (17, 4, ROSA), (25, 6, ROJO), (4, 11, ROSA), (13, 11, ROJO), (28, 12, ROSA), (21, 12, ROJO)):
        l.rect(x, y + 2, 1, 4, VERDE[1])
        for a, b in ((-2, 0), (1, 0), (0, -2), (0, 1), (-1, -1)):
            l.rect(x + a, y + b, 2, 2, c[3] if b < 0 else c[2])
        l.punto(x, y, c[4])
        l.punto(x + 2, y + 1, c[1])


@deco("casita_barro", "repisa", 21, 18)
def _(l, k):
    T = r("7c3418 b05428 d87c40 f0a468 ffd0a0")
    l.rect(3, 8, 15, 9, CREMA[3])
    l.rect(3, 8, 1, 9, CREMA[4])
    l.rect(17, 8, 1, 9, CREMA[1])
    forma(l, [(1, 9), (4, 2), (17, 2), (20, 9)], T, lambda u, v, x, y, t: T[1] if x % 3 == 0 else None)
    l.rect(3, 15, 15, 2, T[1])
    l.rect(8, 10, 5, 7, VERDE[1])
    l.rect(10, 10, 1, 7, VERDE[0])
    for x in (4, 14):
        l.rect(x, 10, 3, 3, VERDE[2])
        l.rect(x, 13, 3, 1, ROJO[3])
        l.punto(x + 1, 11, "fce890")


# ------------------------------------------------------------------ 16. Abejas y miel


def abejita(l, x, y, k=0):
    x, y = int(x), int(y)
    l.rect(x, y, 3, 2, MIEL[3])
    l.rect(x + 1, y, 1, 2, "3c2414")
    l.punto(x + 3, y, "3c2414")
    l.rect(x + k, y - 1, 2 - k, 1, "ffffff")


@deco("colmena", "derecha", 34, 40, 4)
def _(l, k):
    for y, w in ((3, 5), (8, 9), (14, 12), (20, 13), (26, 12)):
        elipse(l, 16.5, y + 4, w, 4.4, MIEL)
    l.disco(16, 25, 3, "3c1c08")
    l.rect(4, 32, 26, 3, MADERA[3])
    l.rect(4, 34, 26, 1, MADERA[1])
    for x in (6, 25):
        l.rect(x, 35, 3, 4, MADERA[1])

    def abejas(l):
        for i in range(4):
            a = i * 1.6 + k * math.pi / 2 * (1 if i % 2 else -1) * 0.4
            abejita(l, 15 + math.cos(a) * (12 + i % 2 * 2), 16 + math.sin(a) * 12, k % 2)

    sin_contorno(l, abejas)


@deco("tarro_miel", "mesa", 20, 21)
def _(l, k):
    l.linea([(12, 7), (17, 1)], MADERA[2], 2)
    vasija(l, 8, [(7, 5), (8, 7), (17, 7), (19, 6)], MIEL)
    vasija(l, 8, [(5, 6), (6, 6)], MADERA)
    l.rect(4, 11, 9, 6, CREMA[4])
    letras(l, 6, 12, (".#.#.", "#####", ".###.", "..#.."), MIEL[1])
    l.rect(2, 9, 1, 7, "ffffff")
    for x, h in ((3, 3), (12, 5), (13, 3)):
        l.rect(x, 7, 1, h, MIEL[4])


@deco("cajon_lavanda", "rincon", 40, 27, 2)
def _(l, k):
    L = r("4c3480 7454b0 a07cdc c8a8f8 e8d8ff")
    for i in range(12):
        x = 4 + i * 3
        y = 3 + (i * 5) % 6
        l.rect(x, y + 6, 1, 12, VERDE[1 + i % 2])
        for j in range(7):
            l.rect(x - (j % 2) - (j > 4) * 0, y + j, 2 + (j % 2), 1, L[1 + (i + j) % 3] if j else L[4])
    caja(l, 2, 17, 36, 9, r("7c6c5c a89880 d0c0a0 ece0c4 fffaec"), 4)
    l.rect(15, 19, 10, 5, CREMA[4])
    letras(l, 17, 19, ("..#..#", ".#.##.", "##..#.", ".#...."), L[1])
    sin_contorno(l, lambda l: abejita(l, (8, 24)[k], (3, 2)[k], k))


# ------------------------------------------------------------------ 17. Casa junto al canal en Wuzhen


@deco("barquita_madera", "frente", 40, 20, 2)
def _(l, k):
    forma(l, [(1, 9), (6, 12), (32, 12), (38, 8), (33, 17), (7, 17)], r("2c2020 4c3428 74503c a0785c c8a484"))
    l.linea([(2, 9), (6, 12), (32, 12), (37, 9)], MADERA[4])
    P = elipse(l, 19, 11, 10.5, 8.4, r("1c2424 34403c 50605c 74887c a0b49c"), dibujo=lambda a, b, t: "2c3834" if int((a + 2) * 8) % 2 == 0 else None)
    for x, y in P:
        if y > 17:
            l.p[x, y] = (0, 0, 0, 0)
    l.rect(8, 13, 23, 4, "74503c")
    l.rect(8, 17, 24, 1, "4c3428")
    l.rect(8, 12, 23, 1, MADERA[4])
    l.rect(15, 7, 8, 5, "1c1c20")
    l.rect(18, 7, 3, 3, ROJO[3])
    l.rect(19, 8, 1, 1, ORO[4])

    def agua(l):
        for i in range(6):
            l.rect((1 + i * 7 + k * 3) % 36, 18 + i % 2, 4, 1, "8cc4d8" if i % 2 else "c4e8f0")

    sin_contorno(l, agua)


@deco("tela_anil", "colgante", 16, 50, 3)
def _(l, k):
    A = r("1c2850 2c4078 3c5c9c 5c84c0 a0c0e4")
    l.rect(1, 3, 14, 2, MADERA[3])
    l.rect(1, 4, 14, 1, MADERA[1])
    for y in range(5, 47):
        d = round(math.sin(y / 9 + k * 2) * 0.9) if y > 16 else 0
        for x in range(2, 14):
            l.punto(x + d, y, A[3] if x == 2 else A[1] if x in (7, 13) else A[2])
        if y in (7, 44):
            l.rect(2 + d, y, 12, 1, "f4f8fc")
    for i, y in enumerate((14, 25, 36)):
        d = round(math.sin(y / 9 + k * 2) * 0.9) if y > 16 else 0
        for a in range(5):
            t = -math.pi / 2 + a * 2 * math.pi / 5
            l.rect(round(7 + d + math.cos(t) * 2.6), round(y + math.sin(t) * 2.6), 2, 2, "f4f8fc")
        l.rect(7 + d, y, 2, 2, A[2])
    for y in (19, 20, 30, 31):
        d = round(math.sin(y / 9 + k * 2) * 0.9)
        l.punto(4 + (y % 2) + d, y, "f4f8fc")
        l.punto(11 - (y % 2) + d, y, "f4f8fc")
    sin_contorno(l, lambda l: [l.linea([(7, 0), (3, 2)], CREMA[1]), l.linea([(8, 0), (12, 2)], CREMA[1])])


@deco("tinajas_huangjiu", "rincon", 42, 27)
def _(l, k):
    T = r("3c2418 6c4428 9c6c40 c89860 ecc890")

    def tinaja(x, y, s):
        m = Lienzo(42, 27)
        vasija(m, x, [(y + 4, s * 0.55), (y + 6, s), (y + 6 + int(s), s), (y + 8 + int(s * 1.5), s * 0.6)], T)
        vasija(m, x, [(y, s * 0.5), (y + 3, s * 0.75), (y + 4, s * 0.4)], ROJO)
        m.rect(int(x - s * 0.5), y + 3, int(s) + 1, 1, ORO[3])
        h = Lienzo(9, 9)
        for i in range(9):
            for j in range(9):
                if abs(i - 4) + abs(j - 4) <= 4:
                    h.punto(i, j, ROJO[2])
        letras(h, 2, 2, ("..#..", "#####", "..#..", ".#.#.", "#...#"), "2c1410")
        m.pegar(h, int(x) - 4, y + 5 + int(s * 0.7) - 2)
        m.contorno(X)
        l.pegar(m, 0, 0)

    tinaja(21, 1, 8)
    tinaja(10, 6, 8)
    tinaja(32, 6, 8)


# ------------------------------------------------------------------ 18. Huerta


@deco("espantapajaros", "izquierda", 42, 50)
def _(l, k):
    l.rect(20, 14, 2, 35, MADERA[1])
    l.rect(20, 14, 1, 35, MADERA[3])
    l.rect(3, 20, 36, 2, MADERA[2])
    for s in (-1, 1):
        for j in range(5):
            l.linea([(20.5 + s * 16, 21), (20.5 + s * (17 + j % 3), 17 + j * 2)], PAJA[2 + j % 3])
    C = r("5c1c28 98303c c8484c ec7868 ffb098")
    forma(l, [(6, 18), (15, 17), (26, 17), (35, 18), (35, 24), (28, 25), (28, 36), (13, 36), (13, 25), (6, 24)], C, lambda u, v, x, y, t: C[1] if x % 5 == 0 or y % 5 == 0 else None)
    for x in range(13, 29, 2):
        l.linea([(x, 36), (x - 1, 39 + x % 3)], PAJA[3])
    l.rect(16, 28, 5, 5, AZUL[3])
    l.rect(16, 28, 5, 1, CREMA[3])
    elipse(l, 20.5, 11.5, 6.6, 6, r("a87c40 d0a868 ecd098 fae8c0 fffaec"))
    for x in (17, 22):
        letras(l, x, 9, ("#.#", ".#.", "#.#"), "4c3428")
    for x in range(17, 25):
        l.punto(x, 14 + (18 <= x <= 23), "4c3428")
    l.rect(16, 13, 2, 1, "f0a088")
    l.rect(24, 13, 2, 1, "f0a088")
    l.rect(10, 6, 22, 2, PAJA[3])
    l.rect(10, 7, 22, 1, PAJA[1])
    forma(l, [(14, 6), (17, 1), (24, 1), (27, 6)], PAJA)
    l.rect(14, 5, 14, 1, VERDE[2])
    l.rect(24, 3, 3, 2, ROJO[3])
    # Un pajarito que no le tiene miedo.
    elipse(l, 34, 15, 3, 2.6, AZUL, borde=False)
    l.punto(35, 14, "1c1430")
    l.rect(37, 15, 1, 1, NARANJA[3])
    elipse(l, 20.5, 48, 9, 2.4, VERDE)


@deco("caja_verduras", "rincon", 40, 26)
def _(l, k):
    for x in (6, 11):
        tubo(l, [(x, 14, 2.6), (x - 1, 7, 2)], NARANJA, lambda u, v, s, t: NARANJA[1] if int(s) % 4 == 3 and v > 0 else None)
        for a in (70, 100, 130):
            hoja(l, x - 1, 7, a, 6, 2.6)
    elipse(l, 20, 10, 6.6, 6.4, VERDE, suave=1)
    l.linea([(20, 5), (20, 14)], VERDE[4])
    l.linea([(16, 8), (20, 12), (24, 8)], VERDE[4])
    elipse(l, 29, 11, 4.4, 4.2, ROJO)
    letras(l, 27, 6, ("#.#.#", ".###."), VERDE[2])
    tubo(l, [(36, 14, 2.6), (35, 5, 2)], r("2c1840 4c2c6c 7448a0 a478d0 d8b8f4"))
    l.rect(33, 2, 4, 2, VERDE[2])
    caja(l, 1, 14, 38, 11, MADERA, 5)
    for x in (4, 34):
        l.rect(x, 15, 2, 9, MADERA[1])
        l.punto(x, 16, METAL[3])
        l.punto(x, 21, METAL[3])


@deco("calabaza", "frente", 28, 20)
def _(l, k):
    for x, w in ((5, 4), (22, 4), (9, 5), (18, 5), (13.5, 5)):
        elipse(l, x + 0.5, 12, w, 6.6, NARANJA, borde=x in (5, 22))
    for x in (9, 18):
        l.linea([(x, 7), (x + (1 if x < 13 else -1), 17)], NARANJA[1])
    l.rect(13, 2, 3, 5, VERDE[1])
    l.rect(13, 2, 1, 5, VERDE[3])
    l.rect(15, 2, 2, 1, VERDE[2])
    hoja(l, 16, 6, 15, 9, 5)
    tallo(l, [(13, 5), (8, 3), (6, 5), (8, 6)], VERDE[2])


# ------------------------------------------------------------------ 19. Relojería antigua


@deco("reloj_cucu", "colgante", 16, 50, 4)
def _(l, k):
    M = r("3c1c10 6c3820 9c5c34 c88c54 ecc08c")
    forma(l, [(0, 14), (7, 5), (8, 5), (15, 14), (13, 15), (2, 15)], M)
    caja(l, 2, 13, 12, 14, M)
    l.rect(5, 9, 6, 5, "241410")
    if k == 2:
        elipse(l, 8, 11, 2.4, 2, AZUL, borde=False)
        l.rect(4, 11, 2, 1, NARANJA[2])
        l.punto(7, 10, "ffffff")
    else:
        l.rect(5, 9, 6, 5, M[3])
        l.rect(8, 9, 1, 5, M[1])
    l.disco(8, 20, 4.4, CREMA[4])
    l.linea([(8, 20), (8, 17)], HIERRO[0])
    l.linea([(8, 20), (10, 21)], HIERRO[0])
    for x, y in ((8, 16), (12, 20), (8, 24), (4, 20)):
        l.punto(x, y, ROJO[2])
    hoja(l, 3, 27, 200, 4, 3)
    hoja(l, 12, 27, -20, 4, 3)
    d = (-2, 0, 2, 0)[k]
    a, b = 26 - 0, 44
    elipse(l, 8 + d, 35, 2.6, 2.6, ORO)
    for x, y in ((3, 40), (12, 44)):
        elipse(l, x + 0.5, y, 1.8, 4, r("3c2418 6c4428 9c6c40 c89860 ecc890"), borde=False)

    def cadenas(l):
        for y in range(28, 37):
            l.punto(3, y, ORO[2 + y % 2])
        for y in range(28, 41):
            l.punto(12, y, ORO[2 + y % 2])
        l.linea([(7, 28), (7 + d, 32)], ORO[3])
        l.rect(7, 0, 2, 5, "c8b088")

    sin_contorno(l, cadenas)


@deco("reloj_arena", "estante", 15, 18, 4)
def _(l, k):
    for y in (1, 15):
        l.rect(1, y, 13, 2, ORO[3])
        l.rect(1, y + 1, 13, 1, ORO[1])
    for x in (2, 12):
        l.rect(x, 3, 1, 12, ORO[2])
    for y in range(3, 15):
        w = abs(y - 8.5) * 0.7 + 0.4
        for x in range(round(7 - w), round(7 + w) + 1):
            l.punto(x, y, "d8f0f4")
    A = r("a8602c d89048 f4c074")
    for y in range(5 + k // 2, 9):
        w = (8.5 - y) * 0.6
        l.rect(round(7 - w), y, round(2 * w) + 1, 1, A[2])
    l.rect(7, 8, 1, 6, A[1])
    for y in range(12 - k // 2, 15):
        w = (y - 11 + k // 2) * 1.2
        l.rect(round(7 - min(w, 4)), y, round(2 * min(w, 4)) + 1, 1, A[2] if y < 14 else A[1])
    l.punto(5, 4, "ffffff")


@deco("pajaro_cuerda", "repisa", 23, 17, 4)
def _(l, k):
    T = r("1c4c54 2c7c84 4cb0ac 8ce0cc d4fff0")
    dy = (0, 0, 1, 0)[k]
    forma(l, [(1, 5), (6, 8), (6, 11), (1, 10)], T)
    elipse(l, 10.5, 9.5, 6.4, 4.4, T, borde=False)
    elipse(l, 16, 6 + dy, 3.6, 3.4, T, borde=False)
    elipse(l, 12, 11, 4, 2.4, r("a8481c d86c2c f89c4c ffc880 ffe8c0"), borde=False)
    l.rect(17, 5 + dy, 1, 2, "ffffff")
    l.punto(17, 6 + dy, "14202c")
    l.rect(19, 6 + dy, 3, 1, ORO[3])
    l.rect(19, 7 + dy, 2, 1, ORO[2])
    for x, y in ((7, 8), (10, 7), (13, 8)):
        l.rect(x, y, 1, 1, ORO[4])
    l.rect(9, 13, 1, 3, ORO[2])
    l.rect(13, 13, 1, 3, ORO[2])
    l.rect(8, 15, 3, 1, ORO[3])
    l.rect(12, 15, 3, 1, ORO[3])
    l.rect(8, 3, 1, 3, ORO[2])
    if k % 2:
        l.rect(7, 1, 3, 2, ORO[3])
    else:
        l.rect(6, 1, 5, 2, ORO[3])
        l.punto(8, 1, ORO[1])


# ------------------------------------------------------------------ 20. Selva del Amazonas


@deco("tucan_percha", "izquierda", 40, 49, 3)
def _(l, k):
    """Un tucán en su percha. De vez en cuando mira y cierra el ojo."""
    N = r("0c0c18 1c1c30 303048 50506c 8080a0")
    vasija(l, 19.5, [(43, 12), (47, 13)], BARRO)
    l.rect(18, 26, 4, 18, MADERA[2])
    l.rect(18, 26, 1, 18, MADERA[4])
    l.rect(21, 26, 1, 18, MADERA[1])
    tubo(l, [(5, 28, 1.6), (18, 27, 2), (34, 28, 1.6)], MADERA, borde=False)
    for x, a in ((12, 140), (27, 40), (15, 120), (24, 60)):
        hoja(l, x, 44, a, 9, 4.4)
    tubo(l, [(24, 24, 3), (29, 33, 2.6), (32, 40, 1.8)], N, borde=False)
    elipse(l, 21, 18, 7.4, 9, N, giro=-24)
    elipse(l, 17, 13, 4.6, 5.4, r("c89c48 e8c468 fce08c fff4c0 ffffff"), borde=False)
    elipse(l, 18, 7.5, 6, 5.4, N)
    l.rect(15, 9, 5, 2, "fce08c")
    tubo(l, [(14, 8, 3.4), (7, 8, 3.2), (2, 12, 1.4)], NARANJA, lambda u, v, s, t: "281420" if u > 0.86 else ROJO[2] if v < -0.55 else None)
    l.disco(18, 6, 1.8, "58c4e8")
    if k == 1:
        l.rect(17, 6, 3, 1, N[0])
    else:
        l.rect(18 - (k == 2), 6, 1, 1, N[0])
    l.rect(24, 23, 3, 2, ROJO[2])
    for x in (18, 22):
        l.rect(x, 26, 2, 2, "58a0c8")


@deco("tronco_orquideas", "derecha", 34, 38)
def _(l, k):
    M = r("2c2018 50382c 785844 a48064 ccac8c")
    vasija(l, 16.5, [(17, 9), (20, 9), (33, 10), (36, 14)], M, lambda u, v, x, y: M[1] if (x * 3 + y // 4) % 6 == 0 else None)
    elipse(l, 17, 17, 9.6, 3, r("50382c a48064 ccac8c e8d0b0 fff0d8"))
    elipse(l, 17, 17, 5, 1.4, r("a48064 a48064 ccac8c e8d0b0 e8d0b0"), borde=True)
    for x, y in ((8, 26), (11, 32), (23, 30), (26, 35), (6, 35)):
        elipse(l, x, y, 3, 1.8, r("2c5c34 4c8c48 7cbc58 acdc78 dcf8ac"), borde=False)
    O = r("6c2880 a048b4 d47ce0 f0b0f8 ffe4ff")
    for a, L in ((150, 11), (165, 9), (30, 11), (15, 9)):
        hoja(l, 17, 18, a, L, 4)
    for p in ([(15, 17), (12, 9), (5, 5)], [(19, 17), (22, 8), (29, 7)]):
        tallo(l, p, VERDE[2])
    for x, y in ((5, 5), (10, 7), (12, 12), (29, 7), (24, 7), (21, 12)):
        flor(l, x, y, O, "fff0a0", 3)
        l.punto(x, y + 1, "d83068")


@deco("jaguar_peluche", "rincon", 42, 27, 3)
def _(l, k):
    J = r("8c4c14 c87c24 f0ac44 fccc78 fff0c0")
    tubo(l, [(33, 20, 2.2), (39, 18, 2), (39, 10, 1.8), (36, 8 + (k == 2), 1.6)], J, lambda u, v, s, t: "4c2c1c" if int(s) % 5 > 2 else None, borde=False)
    elipse(l, 24, 18, 13, 7, J)
    for x, y in ((20, 14), (26, 13), (31, 15), (23, 19), (29, 20), (34, 19), (18, 19)):
        letras(l, x, y, (".##.", "#..#", ".#.."), "5c3018")
    for x in (3, 16):
        elipse(l, x + 1.5, 5, 3, 3, J)
        l.rect(x + 1, 4, 2, 2, "5c3018")
    elipse(l, 11, 11, 9.4, 8, J)
    elipse(l, 11, 14.5, 5, 3.4, CREMA, borde=False)
    l.rect(10, 12, 3, 2, "8c3c3c")
    l.rect(11, 14, 1, 2, "5c3018")
    l.rect(8, 16, 3, 1, "5c3018")
    l.rect(12, 16, 3, 1, "5c3018")
    for x in (6, 15):
        if k == 1:
            l.rect(x - 1, 10, 3, 1, "2c1410")
        else:
            l.rect(x, 9, 2, 3, "2c1410")
            l.punto(x, 9, "ffffff")
    for x in (8, 11, 14):
        l.rect(x, 4 + x % 2, 1, 2, "5c3018")
    for x in (7, 17):
        elipse(l, x, 23, 4.4, 2.6, J)
        l.rect(x - 1, 23, 1, 2, "8c4c14")


# ------------------------------------------------------------------ 21. Casa del árbol


@deco("columpio", "derecha", 34, 41, 4)
def _(l, k):
    M = r("4c2c18 7c5030 ac7848 d4a470 f0cc9c")
    for x, y in (((3, 40), (9, 4)), ((15, 40), (9, 4)), ((18, 40), (24, 4)), ((30, 40), (24, 4))):
        l.linea([x, y], M[2], 2)
    l.rect(3, 3, 28, 3, M[3])
    l.rect(3, 5, 28, 1, M[1])
    d = (-1, 0, 1, 0)[k]
    l.rect(9 + d, 30, 16, 3, ROJO[2])
    l.rect(9 + d, 30, 16, 1, ROJO[4])
    for x, y, a in ((4, 3, 120), (8, 3, 70), (28, 3, 60), (24, 3, 110), (30, 5, -40)):
        hoja(l, x, y, a, 5, 3)
    flor(l, 6, 4, ROSA, rad=2)
    flor(l, 27, 4, r("8c5410 d08c1c fcc840 ffe488 fffcd0"), "a8601c", 2)

    def sogas(l):
        for x in (11, 22):
            l.linea([(x, 6), (x + d, 29)], PAJA[4])
            l.linea([(x + 1, 6), (x + 1 + d, 29)], PAJA[1])

    sin_contorno(l, sogas)


@deco("ardilla", "estante", 20, 18, 3)
def _(l, k):
    A = r("6c2c14 a04c20 d07838 f0a468 ffd4a4")
    tubo(l, [(14, 15, 2), (18, 11, 2.8), (15, 4, 3), (12, 3, 1.8)], A, borde=False)
    elipse(l, 9.5, 12, 4.4, 4.4, A, borde=False)
    elipse(l, 7.5, 13, 2.2, 3, CREMA, borde=False)
    elipse(l, 7, 6.5, 4, 3.6, A, borde=False)
    l.rect(4, 1, 2, 3, A[2])
    l.rect(8, 1, 2, 3, A[2])
    l.rect(5, 6 if k != 1 else 7, 1, 2 if k != 1 else 1, "241410")
    l.punto(3, 7, "241410")
    d = 1 if k == 2 else 0
    l.rect(3, 10 - d, 4, 2, MADERA[1])
    l.rect(3, 12 - d, 4, 2, MADERA[3])
    l.rect(6, 11 - d, 2, 1, A[1])
    l.rect(6, 16, 6, 1, A[1])


@deco("casita_pajaros", "izquierda", 32, 50, 3)
def _(l, k):
    l.rect(14, 26, 3, 22, MADERA[2])
    l.rect(14, 26, 1, 22, MADERA[4])
    for x, a in ((10, 110), (13, 80), (18, 100), (21, 70), (7, 130), (24, 50)):
        hoja(l, x, 48, a, 7, 2.6)
    C = r("1c5870 2c84a0 50b4c8 8cdce4 d4f8f8")
    forma(l, [(5, 12), (25, 12), (24, 27), (6, 27)], C, lambda u, v, x, y, t: C[1] if x % 5 == 0 else None)
    forma(l, [(1, 13), (15, 1), (16, 1), (30, 13), (28, 15), (3, 15)], ROJO, lambda u, v, x, y, t: ROJO[1] if y % 3 == 0 else None)
    l.disco(15, 19, 4, "1c1420")
    if k:
        elipse(l, 15.5, 19.5, 3, 2.8, r("a06c10 d89c1c fccc3c ffe878 fffcc8"), borde=False)
        l.rect(14, 18, 1, 1 if k == 1 else 2, "1c1420")
        l.rect(17, 18, 1, 1 if k == 1 else 2, "1c1420")
        l.rect(15, 20, 2, 1, NARANJA[2])
    l.rect(12, 25, 7, 1, MADERA[4])
    l.rect(4, 27, 23, 2, MADERA[3])
    flor(l, 25, 26, ROSA, rad=2)
    flor(l, 6, 25, r("8c88a0 c0c0d4 f0f4fa ffffff ffffff"), rad=2)


# ------------------------------------------------------------------ 22. Botes de dragón


@deco("bote_dragon", "rincon", 44, 28, 2)
def _(l, k):
    T = r("0c4c44 1c7c68 38b08c 78dcb0 c8ffdc")
    tubo(l, [(36, 18, 2.2), (41, 13, 1.8), (39, 7, 1.4), (42, 4, 0.9)], T, borde=False)
    forma(l, [(7, 16), (38, 16), (35, 24), (12, 24)], T, lambda u, v, x, y, t: T[1] if (x // 2 + y) % 3 == 0 else None)
    l.rect(8, 16, 30, 2, ORO[3])
    l.rect(12, 23, 23, 1, ROJO[2])
    tubo(l, [(12, 19, 3), (8, 13, 3), (9, 8, 3)], T, borde=False)
    elipse(l, 7, 8, 5.4, 4, T)
    l.rect(1, 9, 6, 2, T[3])
    l.rect(2, 11, 6, 1, ROJO[3])
    l.rect(6, 6, 2, 2, "ffffff")
    l.punto(6, 7, "141c1c")
    for a, b in (((8, 4), (12, 1)), ((10, 5), (14, 3))):
        l.linea([a, b], ORO[3])
    l.linea([(2, 12), (1, 15)], ORO[3])
    for x in range(11, 15):
        l.rect(x, 9 + (x - 11) * 2, 2, 2, ROJO[3])
    for i, x in enumerate((17, 23, 29)):
        l.rect(x, 10, 3, 3, r("c89060 f0c090")[1])
        l.rect(x, 9, 3, 1, ROJO[2])
        l.rect(x, 13, 3, 3, (ROJO[3], ORO[3], AZUL[3])[i])

    def remos(l):
        d = 2 if k else 0
        for x in (17, 23, 29):
            l.linea([(x + 1, 14), (x - 3 + d, 25)], MADERA[4])
            l.rect(x - 4 + d, 24, 2, 3, MADERA[3])
        for i in range(7):
            l.rect((3 + i * 6 + k * 3) % 40, 26 + i % 2, 4, 1, "8cc4d8")

    sin_contorno(l, remos)


@deco("plato_zongzi", "mesa", 25, 20, 3)
def _(l, k):
    Z = r("1c4c2c 2c7040 4c9c50 84c46c c4ec9c")
    vasija(l, 12, [(15, 11), (17, 10), (18, 6)], r("4c5c84 7c94b8 b0c4dc d8e4f0 ffffff"))
    for x, y in ((12, 3), (6, 7), (18, 7)):
        m = Lienzo(25, 20)
        forma(m, [(x - 5, y + 8), (x, y), (x + 5, y + 8)], Z)
        m.linea([(x, y + 1), (x - 2, y + 7)], Z[4])
        for i in range(-3, 4):
            m.punto(x + i, y + 5 + (i + 3) // 3, ROJO[3])
        m.contorno("143020")
        l.pegar(m, 0, 0)
    sin_contorno(l, lambda l: vapor(l, 12, 3, k, "ffffff", 3))


@deco("remos_cruzados", "izquierda", 32, 48)
def _(l, k):
    for s, R in ((1, ROJO), (-1, r("0c4c44 1c7c68 38b08c 78dcb0 c8ffdc"))):
        c = 15.5
        l.linea([(c - s * 9, 47), (c + s * 6, 17)], MADERA[3], 2)
        l.linea([(c - s * 9 + 1, 47), (c + s * 6 + 1, 17)], MADERA[1])
        P = [(c + s * 4, 18), (c + s * 8, 19), (c + s * 13, 5), (c + s * 10, 1), (c + s * 7, 3)]
        forma(l, P, R)
        l.linea([(c + s * 7, 16), (c + s * 10, 5)], ORO[3])
    elipse(l, 16, 29, 5, 4.6, ROJO)
    letras(l, 13, 27, ("..#..", "#####", ".###.", "#.#.#"), ORO[3])
    for x in (13, 15, 17, 19):
        l.rect(x, 33, 1, 7 - abs(16 - x), ROJO[3 if x % 4 == 1 else 2])


# ------------------------------------------------------------------ 23. Botica de hierbas


@deco("frascos_hierbas", "repisa", 23, 18)
def _(l, k):
    for i, (x, w, h, c) in enumerate(((4, 3, 11, r("4c7c34 7cac4c b0d878")), (18, 3, 10, r("a87420 dca840 fcd880")), (11, 3, 15, r("a83c4c d8687c f8a8b0")))):
        m, y = Lienzo(23, 18), 17 - h
        m.rect(x - 2, y, 5, 2, MADERA[3])
        m.rect(x - 2, y + 1, 5, 1, MADERA[1])
        m.rect(x - w, y + 2, 2 * w + 1, h - 2, "cce8e8")
        for b in range(y + 4 + i % 2, 17):
            for a in range(x - w + 1, x + w + 1):
                m.punto(a, b, c[(a + b * 2) % 3 if (a * b) % 2 else 1])
        m.rect(x - w, y + 2, 1, h - 2, "ffffff")
        m.rect(x - 2, y + 6, 5, 3, CREMA[4])
        m.rect(x - 1, y + 7, 3, 1, c[0])
        m.contorno(X)
        l.pegar(m, 0, 0)


@deco("mortero", "mesa", 22, 21)
def _(l, k):
    tubo(l, [(11, 12, 1.6), (15, 5, 1.6), (17, 2, 2)], MADERA)
    for x, a in ((6, 110), (8, 90), (12, 70), (5, 140)):
        hoja(l, x, 10, a, 6, 2.8)
    vasija(l, 10.5, [(9, 9), (10, 9), (16, 6), (17, 4), (19, 6)], PIEDRA)
    l.rect(2, 9, 18, 1, PIEDRA[4])
    l.rect(4, 12, 14, 1, PIEDRA[1])


@deco("cajonera_botica", "izquierda", 42, 48)
def _(l, k):
    M = r("4c1c10 7c3820 ac5c34 d48c54 f4c48c")
    caja(l, 2, 6, 38, 38, M)
    l.rect(1, 4, 40, 3, M[3])
    l.rect(1, 6, 40, 1, M[1])
    for j in range(5):
        for i in range(4):
            x, y = 4 + i * 9, 9 + j * 7
            l.rect(x, y, 7, 5, M[3])
            l.rect(x, y, 7, 1, M[4])
            l.rect(x, y + 4, 7, 1, M[1])
            l.rect(x + 1, y + 1, 3, 2, CREMA[4])
            l.rect(x + 1, y + 1 + (i + j) % 2, 2, 1, "6c4c3c")
            l.rect(x + 5, y + 2, 1, 1, ORO[4])
            l.rect(x + 5, y + 3, 1, 1, ORO[1])
    for x in (3, 36):
        l.rect(x, 44, 3, 3, M[1])
    vasija(l, 9, [(1, 2), (3, 3)], AZUL)
    l.rect(30, 1, 6, 3, r("2c7048 4c9c64")[1])
    l.rect(30, 1, 6, 1, VERDE[3])
    l.rect(17, 2, 8, 2, CREMA[3])
    l.rect(17, 2, 8, 1, ROJO[3])


# ------------------------------------------------------------------ 24. Heladería


@deco("carrito_helados", "izquierda", 42, 50)
def _(l, k):
    A = r("a83c64 e07898 fcaac0 ffd0dc fff0f4")
    for x in (6, 34):
        l.rect(x, 12, 1, 16, METAL[3])
        l.rect(x + 1, 12, 1, 16, METAL[1])
    for i in range(38):
        y = 9 - int(6 * math.sin(math.pi * (i + 0.5) / 38) ** 0.6)
        c = (MENTA[3], "ffffff")[(i // 5) % 2]
        l.rect(2 + i, y, 1, 13 - y - (i % 5 in (0, 4)), c)
        l.rect(2 + i, 11, 1, 1, (MENTA[2], "dcd4e4")[(i // 5) % 2])
    for x, c in ((11, "fca4bc"), (17, "fff0c4"), (23, "a0e4c4"), (29, "a86c50")):
        elipse(l, x + 0.5, 24, 3.4, 3.2, (mezcla(c, "281828", 0.3), mezcla(c, "281828", 0.15), c, mezcla(c, "ffffff", 0.4), mezcla(c, "ffffff", 0.7)), borde=False)
    l.rect(4, 26, 34, 2, METAL[3])
    l.rect(4, 26, 34, 1, METAL[4])
    caja(l, 4, 28, 34, 14, A)
    l.rect(4, 38, 34, 2, MENTA[3])
    forma(l, [(17, 34), (25, 34), (21, 41)], PAJA)
    elipse(l, 21.5, 32, 4.4, 3.4, r("8c5444 a86c50 c88c6c e4b090 ffd8bc"))
    l.punto(21, 28, ROJO[2])
    for x in (10, 32):
        elipse(l, x + 0.5, 43.5, 5, 5, HIERRO)
        l.disco(x, 43, 2.6, "ffffff")
        l.punto(x, 43, ROJO[2])


@deco("copa_helado", "mesa", 18, 22)
def _(l, k):
    vasija(l, 8.5, [(11, 7), (15, 3), (17, 1), (18, 1), (20, 5)], VIDRIO, lambda u, v, x, y: "f8a8c4" if 12 < y < 15 and 0.15 < u < 0.8 else None)
    for x, y, c in ((5, 9, r("a84c6c e07898 fcaac0 ffd0dc fff0f4")), (12, 9, r("5c3424 80503c a47458 c89c80 ecc8b0")), (8.5, 6, CREMA)):
        elipse(l, x, y, 4, 3.6, c, borde=False)
    l.linea([(12, 6), (15, 1)], PAJA[2], 2)
    l.rect(8, 1, 2, 2, ROJO[2])
    l.punto(8, 1, ROJO[4])
    for x, y, c in ((4, 8, "58b0e0"), (9, 5, "f05068"), (6, 5, "58b868"), (12, 8, "f8c840")):
        l.punto(x, y, c)


@deco("cono_gigante", "derecha", 28, 42)
def _(l, k):
    P = r("8c5420 c08038 e8b060 fcd48c fff0c4")
    forma(l, [(5, 19), (22, 19), (14, 38), (13, 38)], P, lambda u, v, x, y, t: P[1] if (x + y) % 5 == 0 or (x - y) % 5 == 0 else None)
    vasija(l, 13.5, [(37, 7), (39, 9), (40, 9)], METAL)
    for x, y, a, c in ((13.5, 17, 11, r("3c8c70 68c4a0 a0e8c8 ccfae4 f4fffa")), (13.5, 8.5, 8.4, r("a83c64 e07898 fcaac0 ffd0dc fff0f4"))):
        elipse(l, x, y, a, a * 0.66, c)
        for i in range(4):
            l.rect(int(x - a * 0.7 + i * a * 0.42), int(y + a * 0.5), 3, 2 + i % 2, c[2])
    for i, (x, y) in enumerate(((6, 14), (18, 13), (11, 18), (21, 18), (9, 6), (17, 7), (13, 10))):
        l.rect(x, y, 2, 1, ("f05068", "58b0e0", "f8c840")[i % 3])
    l.rect(13, 1, 3, 3, ROJO[2])
    l.punto(13, 1, ROJO[4])


# ------------------------------------------------------------------ 25. Cine al aire libre


@deco("proyector", "derecha", 34, 41, 4)
def _(l, k):
    H = r("20242c 3c4654 5c6c80 8ca0b4 c4d4e0")
    for a, b in (((15, 25), (6, 40)), ((17, 25), (17, 40)), ((19, 25), (28, 40))):
        l.linea([a, b], MADERA[2], 2)
    l.rect(11, 23, 13, 3, HIERRO[2])
    for cx, cy, d in ((9, 7, 5.6), (22, 6, 5)):
        l.disco(cx, cy, d, H[1])
        l.disco(cx, cy, d - 1, H[3])
        for i in range(3):
            a = i * 2 * math.pi / 3 + k * math.pi / 6
            l.disco(cx + math.cos(a) * d * 0.5, cy + math.sin(a) * d * 0.5, 1, H[0])
        l.punto(cx, cy, H[0])
    caja(l, 8, 12, 18, 11, H)
    l.rect(8, 12, 18, 2, H[3])
    l.rect(19, 16, 4, 4, ROJO[2])
    l.rect(19, 16, 4, 1, ROJO[3])
    for y in (17, 19):
        l.rect(21, y, 0, 1, H[0])
        l.rect(11, y, 5, 1, H[0])
    l.rect(3, 14, 5, 6, H[2])
    l.rect(3, 14, 5, 1, H[4])
    l.rect(1, 13, 3, 8, H[3])
    l.rect(1, 14, 1, 6, ("fff8c0", "ffe880", "fff8c0", "ffffff")[k])


@deco("silla_director", "izquierda", 34, 44)
def _(l, k):
    T = r("4c1420 88202c c03440 e86460 ffa494")
    l.linea([(6, 24), (27, 43)], MADERA[2], 2)
    l.linea([(27, 24), (6, 43)], MADERA[3], 2)
    for x in (4, 28):
        l.rect(x, 4, 2, 21, MADERA[3])
        l.rect(x + 1, 4, 1, 21, MADERA[1])
    l.rect(4, 6, 26, 9, T[2])
    l.rect(4, 6, 26, 1, T[4])
    l.rect(4, 14, 26, 1, T[1])
    letras(l, 14, 8, ("..#..", "#####", ".###.", ".#.#."), ORO[4])
    l.rect(2, 17, 6, 2, MADERA[4])
    l.rect(26, 17, 6, 2, MADERA[4])
    forma(l, [(4, 24), (29, 24), (28, 28), (5, 28)], T)
    l.rect(4, 42, 26, 2, MADERA[1])


@deco("palomitas", "frente", 24, 20)
def _(l, k):
    M = r("a87c2c dcb458 fce498 fff8d0 ffffff")
    for i, (x, y) in enumerate(((5, 7), (18, 7), (9, 5), (14, 5), (11, 3), (7, 4), (16, 4), (12, 7))):
        elipse(l, x + 0.5, y, 3, 2.6, (M[1],) + M[2:] + M[-1:], borde=True)
        l.punto(x + 1, y + 1, M[1])
    vasija(l, 11.5, [(8, 9), (18, 6)], CREMA, lambda u, v, x, y: (ROJO[3] if u < 0.3 else ROJO[2] if u < 0.75 else ROJO[1]) if int(u * 7) % 2 == 0 else None)
    for x, y in ((1, 17), (21, 18)):
        l.rect(x, y, 2, 2, M[3])
        l.punto(x + 1, y + 1, M[1])


# ------------------------------------------------------------------ 26. Lotos de verano


@deco("estanque_lotos", "rincon", 44, 24, 4)
def _(l, k):
    P = r("4c4c5c 787c8c a4a8b4 ccd0d4 f0f4f4")
    elipse(l, 21.5, 15, 20.8, 7.6, P)
    A = r("1c5c6c 2c7c8c 48a0ac 80c8cc c4ecec")
    elipse(l, 21.5, 14.5, 17, 5.4, A, suave=0.1, dibujo=lambda a, b, t: A[2])
    for i in range(7):
        l.rect(8 + (i * 9 + k * 2) % 26, 11 + i % 4 * 2, 3, 1, A[3])
    # Un pececito da vueltas.
    a = k * math.pi / 2 + 0.4
    x, y = 21 + math.cos(a) * 8, 15 + math.sin(a) * 2.4
    s = 1 if math.sin(a) < 0 else -1
    l.rect(int(x), int(y), 3, 1, NARANJA[3])
    l.punto(x + (3 if s > 0 else -1), y, "ffffff")
    for x, y, w in ((12, 12, 4.6), (30, 17, 5), (31, 11, 3.6)):
        elipse(l, x, y, w, 1.8, VERDE, borde=False)
        l.linea([(x, y), (x + w - 1, y)], VERDE[1])
    for x, y in ((14, 9), (31, 14)):
        for a, L in ((170, 5), (10, 5), (130, 6), (50, 6), (90, 6)):
            hoja(l, x, y + 2, a, L, 3.2, r("a83c68 d86890 f8a0b8 ffc8d4 fff0f4"), False)
        l.punto(x, y + 1, ORO[3])
    for x in range(3, 41, 6):
        l.rect(x, 19 - (abs(x - 21) > 12), 1, 2, P[1])


@deco("jarron_loto", "estante", 21, 18)
def _(l, k):
    C = r("3c7478 6ca4a4 a0d0c8 ccece0 f4fff8")
    l.linea([(10, 9), (13, 4)], VERDE[2])
    l.linea([(9, 9), (5, 6)], VERDE[2])
    vasija(l, 9.5, [(9, 2), (10, 2), (13, 4), (15, 4), (16, 3)], C)
    for a, L in ((160, 6), (20, 6), (125, 6), (55, 6), (90, 6)):
        hoja(l, 13, 7, a, L, 3.4, r("a83c68 d86890 f8a0b8 ffc8d4 fff0f4"), False)
    elipse(l, 4, 6, 3, 2, VERDE, borde=False)
    l.rect(3, 5, 1, 1, VERDE[4])


@deco("movil_libelulas", "techo", 19, 40, 4)
def _(l, k):
    H = []
    l.borde = "4c5c84"
    l.rect(2, 6, 15, 1, MADERA[3])
    for i, (x, y, R) in enumerate(((4, 17, r("1c5c8c 3c98c8 78ccec")), (14, 25, r("8c2c5c d05c90 f8a0c0")), (5, 34, r("2c6c3c 58a858 a0dc80")))):
        d = 1 if (k + i) % 2 else 0
        H.append((x, y - 5))
        l.rect(x, y - 3, 1, 8, R[1])
        l.rect(x, y - 4, 1, 2, R[2])
        l.punto(x - 1, y - 4, "ffffff")
        l.punto(x + 1, y - 4, "ffffff")
        for s in (-1, 1):
            l.linea([(x + s, y - 2), (x + s * 4, y - 3 + d)], "d8f4fc")
            l.linea([(x + s, y), (x + s * 3, y + 1 - d)], "a8dcec")

    def hilos(l):
        l.linea([(9, 0), (3, 5)], CREMA[2])
        l.linea([(9, 0), (15, 5)], CREMA[2])
        for x, y in H:
            l.rect(x if x != 5 else 9, 7, 1, y - 7 if x != 5 else 18, CREMA[2])
        l.linea([(9, 25), (5, 29)], CREMA[2])

    sin_contorno(l, hilos)


# ------------------------------------------------------------------ 27. Cabaña de playa en el Tayrona


@deco("hamaca", "rincon", 44, 28, 3)
def _(l, k):
    for x0, x1 in ((2, 6), (41, 37)):
        l.linea([(x0, 27), (x1, 4)], MADERA[3], 2)
    l.rect(1, 26, 42, 2, MADERA[1])
    d = (0, 1, 0)[k]
    C = ("f05858", "fcc040", "48b0b8", "fff0d0", "f08c48")
    for x in range(8, 36):
        t = (x - 21.5) / 14
        y = 20 + d - t * t * 12
        h = 4 + 2 * (1 - t * t)
        for j in range(int(h)):
            c = C[(x // 3) % 5]
            l.punto(x, y - j, mezcla(c, "281428", 0.25) if j == 0 else mezcla(c, "ffffff", 0.3) if j >= int(h) - 1 else c)
        if x % 2 and abs(t) < 0.85:
            l.rect(x, int(y) + 1, 1, 2, "fff0d0")
    elipse(l, 12, 11 + d, 3.6, 2.6, r("1c5c70 2c8ca0 5cbccc a0e4ec dcfcff"), borde=False)

    def sogas(l):
        for x, a in ((7, 8), (36, 35)):
            l.linea([(x, 5), (a, 8 + d)], CREMA[3])
            l.linea([(x, 5), (a, 10 + d)], CREMA[2])

    sin_contorno(l, sogas)


@deco("cocos", "frente", 32, 20)
def _(l, k):
    N = r("3c2014 6c4028 98643c c08c5c e4bc90")
    elipse(l, 22, 13, 7.6, 6.4, N, suave=0.8)
    for x, y in ((20, 11), (24, 11), (22, 14)):
        l.rect(x, y, 2, 2, N[0])
    elipse(l, 9, 12, 7.6, 7, r("2c5c1c 4c8c30 80b84c b4dc78 e4fcb4"))
    elipse(l, 9, 7, 5.4, 2.4, r("6c8c3c fff8e8 ffffff ffffff ffffff"))
    l.linea([(10, 7), (14, 1)], ROJO[3])
    l.linea([(11, 7), (15, 1)], CREMA[4])
    flor(l, 4, 7, r("a83c68 e85c8c fc9cb8 ffd0dc ffffff"), rad=3)


@deco("tabla_surf", "izquierda", 24, 50)
def _(l, k):
    T = r("1c6c7c 34a0ac 6cd0cc a8ecdc e4fff4")
    elipse(l, 11.5, 24.5, 9.4, 23.4, T, suave=0.15, dibujo=lambda a, b, t: CREMA[4] if abs(a) < 0.1 else None)
    for y0, c in ((28, "ff8c60"), (31, "ffc85c"), (34, "f8f0dc")):
        for x in range(2, 21):
            y = y0 + round(1.4 * math.sin(x / 2.4))
            if l.hay(x, y) and l.hay(x - 1, y) and l.hay(x + 1, y):
                l.rect(x, y, 1, 2, c)
    flor(l, 8, 14, r("a83c68 e85c8c fc9cb8 ffd0dc ffffff"), rad=3)
    flor(l, 14, 20, r("a83c68 e85c8c fc9cb8 ffd0dc ffffff"), rad=3)
    elipse(l, 11.5, 47.5, 11, 1.8, PAJA, borde=False)


# ------------------------------------------------------------------ 28. Frutas del trópico


@deco("puesto_frutas", "izquierda", 42, 50)
def _(l, k):
    for x in (3, 37):
        l.rect(x, 10, 2, 38, MADERA[3])
        l.rect(x + 1, 10, 1, 38, MADERA[1])
    for i in range(42):
        c = ("48a868", "fff4dc", "fca840")[(i // 4) % 3]
        l.rect(i, 2 if 3 < i < 38 else 4, 1, 10 - (i % 4 in (0, 3)), c)
        l.rect(i, 9, 1, 1, mezcla(c, "281828", 0.25))
    for x, a in ((9, 100), (14, 90), (19, 80)):
        tubo(l, [(x, 13, 1), (x + 1, 17, 1.6), (x, 21, 1)], MIEL, borde=False)
    l.rect(8, 11, 13, 1, MADERA[1])
    for i in range(4):
        elipse(l, 27 + i % 2 * 5, 15 + i // 2 * 5, 2.6, 2.4, r("2c5c1c 4c8c30 80b84c b4dc78 e4fcb4"), borde=False)
    caja(l, 2, 26, 38, 21, MADERA, 5)
    for j, (y, F) in enumerate(((27, ((ROJO, 3), (NARANJA, 3), (r("3c1c54 64348c 9458c0 c08ce4 e8ccff"), 3))), (37, ((r("8c7c10 c0b020 e8dc48 fcf490 ffffd0"), 3), (VERDE, 3), (r("a83c68 d86890 f8a0b8 ffc8d4 fff0f4"), 3))))):
        for i, (R, n) in enumerate(F):
            x = 4 + i * 12
            l.rect(x, y, 10, 8, "3c2014")
            for a in range(6):
                elipse(l, x + 2 + a % 3 * 3, y + 5 - a // 3 * 3, 2, 2, R, borde=False)
            l.rect(x, y + 6, 10, 2, MADERA[4])
    l.rect(4, 47, 3, 1, MADERA[1])
    l.rect(35, 47, 3, 1, MADERA[1])


@deco("pina_dorada", "repisa", 15, 18)
def _(l, k):
    for a, L in ((90, 7), (60, 7), (120, 7), (30, 6), (150, 6)):
        hoja(l, 7, 8, a, L, 2.8)
    elipse(l, 7.5, 12, 4.6, 5.2, MIEL, dibujo=lambda a, b, t: MIEL[1] if int((a + b) * 5 + 20) % 3 == 0 or int((a - b) * 5 + 20) % 3 == 0 else None)
    l.rect(4, 16, 7, 1, MIEL[0])


@deco("racimo_bananos", "colgante", 16, 45)
def _(l, k):
    l.rect(7, 6, 2, 28, VERDE[2])
    M = ("8c5410", "d89818", "f4c030", "fce068", "fff4a8")
    # Dos manos de bananos: los de los lados se curvan hacia afuera y hacia arriba.
    for y in (23, 11):
        for d in (-1, 1, 0):
            pts = [(7.5 + d, y, 1.6), (7.5 + d * 4.6, y + 4, 2.3), (7.5 + d * 5, y + 10, 1.5)] if d else [(7.5, y + 1, 1.6), (7.5, y + 6, 2.3), (7.5, y + 11, 1.4)]
            tubo(l, pts, M)
            x, z, _ = pts[-1]
            l.rect(int(x), int(z), 1, 1, "4c2c10")
        l.rect(6, y - 1, 4, 2, VERDE[3])
    tubo(l, [(8, 35, 1.6), (8, 38, 3), (8, 42, 1.2)], r("3c1434 742c5c a84c80 d47ca4 f8b8d0"), borde=False)
    sin_contorno(l, lambda l: l.rect(7, 0, 1, 6, "c8a878"))


# ------------------------------------------------------------------ 29. Cabina submarina


@deco("periscopio", "izquierda", 32, 50, 3)
def _(l, k):
    B = r("4c2c10 885420 c08438 e8b868 fff0b8")
    vasija(l, 14.5, [(44, 11), (48, 12)], B)
    vasija(l, 14.5, [(12, 3), (44, 3)], B)
    for y in (20, 36):
        vasija(l, 14.5, [(y, 5), (y + 2, 5)], B)
    forma(l, [(11, 2), (18, 2), (18, 12), (11, 12)], B)
    tubo(l, [(15, 6, 4.4), (24, 6, 4.4)], B, recta=True)
    elipse(l, 25.5, 6, 3, 4.8, B)
    c = ("70d0e8", "a8ecf8", "70d0e8")[k]
    elipse(l, 26, 6, 2, 3.4, ("2c6c8c", "4ca0c0", c, "c8f4fc", "ffffff"))
    l.rect(4, 26, 21, 3, HIERRO[2])
    l.rect(4, 26, 21, 1, HIERRO[4])
    for x in (3, 23):
        l.rect(x, 25, 4, 5, ROJO[2])
        l.rect(x, 25, 4, 1, ROJO[3])
    l.disco(14, 27, 3, B[3])
    l.disco(14, 27, 1.6, ("e84c4c", "e84c4c", "58d878")[k])


@deco("ancla_vieja", "derecha", 34, 42)
def _(l, k):
    A = r("243848 3c5c74 5c88a4 90b8cc cce8f0")
    l.disco(16, 5, 4, A[2])
    l.disco(16, 5, 2, "000000")
    for y in range(3, 8):
        for x in range(13, 20):
            if l.p[x, y][:3] == (0, 0, 0):
                l.p[x, y] = (0, 0, 0, 0)
    l.rect(15, 9, 4, 28, A[2])
    l.rect(15, 9, 1, 28, A[4])
    l.rect(18, 9, 1, 28, A[1])
    l.rect(8, 12, 18, 3, A[2])
    l.rect(8, 12, 18, 1, A[4])
    tubo(l, [(3, 27, 1.8), (6, 35, 2.4), (16.5, 38, 2.8), (27, 35, 2.4), (30, 27, 1.8)], A, borde=False)
    for x, s in ((3, 1), (30, -1)):
        forma(l, [(x - 3 * 1, 30), (x + 0.5, 21), (x + 4, 30)], A)
    tubo(l, [(18, 5, 1), (24, 9, 1), (22, 18, 1), (13, 22, 1), (12, 29, 1), (20, 33, 1)], PAJA, lambda u, v, s, t: PAJA[1] if int(s) % 3 == 0 else None, borde=False)
    l.rect(24, 36, 2, 2, r("a84c6c f088a0")[1])
    l.rect(6, 33, 2, 1, VERDE[3])


@deco("pecera_medusa", "estante", 18, 18, 4)
def _(l, k):
    A = r("14305c 1c4c84 2c6ca4 4c94c4 8cc8e4")
    l.rect(2, 3, 14, 12, A[2])
    l.rect(2, 10, 14, 5, A[1])
    l.rect(2, 3, 1, 12, A[4])
    l.rect(1, 1, 16, 2, ORO[2])
    l.rect(1, 1, 16, 1, ORO[4])
    l.rect(1, 15, 16, 2, ORO[2])
    l.rect(1, 16, 16, 1, ORO[1])
    d = (0, -1, -1, 0)[k]
    M = r("c86cb0 e89cd0 fcc8e8 ffe8f8 ffffff")
    elipse(l, 9, 7 + d, 3.6, 2.8, M, borde=False)
    l.rect(6, 8 + d, 7, 1, M[0])
    for i, x in enumerate((6, 8, 10, 12)):
        for j in range(4 - i % 2):
            l.punto(x + ((j + k + i) // 2) % 2, 9 + d + j, M[2])
    l.punto(4, 12 - k, "ffffff")
    l.punto(14, 9 - k, "ffffff")


# ------------------------------------------------------------------ 30. Feria de las Flores


@deco("silleta_florida", "izquierda", 40, 50)
def _(l, k):
    """La silleta de los silleteros: un abanico de flores sobre su armazón de madera."""
    for x in (10, 28):
        l.rect(x, 32, 2, 17, MADERA[3])
        l.rect(x + 1, 32, 1, 17, MADERA[1])
    for y in (38, 45):
        l.rect(10, y, 20, 2, MADERA[2])
    elipse(l, 20, 20, 18.6, 18, VERDE)
    F = (ROJO, MIEL, ROSA, r("8c88a0 c8c8dc f0f4fa ffffff ffffff"), LILA, NARANJA)
    n = 0
    for d, m, c in ((15.4, 18, 0), (10.8, 13, 1), (6.4, 8, 2)):
        for i in range(m):
            a = i * 2 * math.pi / m
            flor(l, 20 + math.cos(a) * d, 20 + math.sin(a) * d * 0.97, F[(c * 2 + i % 2) % 6], "ffe070" if c != 1 else "8c4c14", 3 if c else 3)
    elipse(l, 20.5, 20.5, 4.4, 4.4, MIEL)
    l.disco(20, 20, 2.2, "7c4414")
    l.punto(19, 19, "b87030")


@deco("balde_girasoles", "derecha", 34, 41, 2)
def _(l, k):
    for x, y, a in ((10, 26, 150), (24, 26, 30), (13, 24, 120), (21, 24, 60)):
        hoja(l, x, y, a, 9, 4.4)
    for x, y, d in ((9, 11, 0), (24, 9, 1), (16, 16, 0)):
        y += d if k else 0
        tallo(l, [(x, y), ((x + 16) / 2, 22), (16, 28)], VERDE[1])
        for i in range(12):
            a = i * math.pi / 6
            hoja(l, x + 0.5 + math.cos(a) * 3, y + 0.5 + math.sin(a) * 3, -math.degrees(a), 5, 3, MIEL, False)
        elipse(l, x + 0.5, y + 0.5, 4, 4, r("3c1c0c 5c3014 7c481c 9c6428 b88038"), suave=1)
    vasija(l, 16, [(24, 10), (26, 10), (39, 7)], METAL, lambda u, v, x, y: METAL[1] if y in (28, 36) else None)
    l.rect(12, 30, 9, 5, CREMA[4])
    letras(l, 14, 31, ("##.##", "#####", ".###."), ROJO[3])


@deco("mariposas_papel", "techo", 19, 40, 2)
def _(l, k):
    H = ((4, 8, r("8c3c10 f08c30 ffc470")), (13, 15, r("20386c 5c8cdc a8ccfc")), (5, 24, r("6c1c50 d85ca4 fcacd4")), (13, 33, r("6c5408 e8c428 fff090")))
    abierta = ("11...11", "221.122", "2221222", ".22.22.", ".11.11.", ".1...1.")
    cerrada = (".1...1.", ".21.12.", ".22122.", ".22.22.", "..1.1..", "..1.1..")
    for i, (x, y, R) in enumerate(H):
        m = Lienzo(19, 40)
        letras(m, x - 3, y - 3, cerrada if (k + i) % 2 else abierta, {"1": R[1], "2": R[2]})
        m.rect(x, y - 2, 1, 5, "3c2028")
        m.contorno(R[0])
        l.pegar(m, 0, 0)
    l.borde = (0, 0, 0, 0)

    def hilos(l):
        for x, y, _ in H:
            y0 = 0 if y < 20 else y - 12
            l.rect(x, y0, 1, y - 4 - y0, CREMA[3])

    sin_contorno(l, hilos)


# ------------------------------------------------------------------ 31. Qixi


@deco("puente_urracas", "rincon", 44, 28, 3)
def _(l, k):
    """El puente de urracas donde se encuentran los dos enamorados una vez al año."""
    C = {"n": "20284c", "a": "4c68b4", "A": "88a8e4", "w": "ffffff", "o": ORO[3], "x": "ffffff"}
    quieta = (".nn......", "onxn.....", ".nnaan...", "..wwaann.", "...ww..nn")
    vuela = (".nn.A....", "onxnaA...", ".nnaaa...", "..wwnnnn.", "...ww..nn")

    def urraca(x, y, s, arriba):
        m = Lienzo(44, 28)
        f = vuela if arriba else quieta
        letras(m, x, y, [r[:: -1] if s < 0 else r for r in f], C)
        m.contorno("0c1024")
        l.pegar(m, 0, 0)

    for i, (x, y, s) in enumerate(((1, 21, 1), (34, 21, -1), (6, 16, 1), (29, 16, -1), (12, 13, 1), (23, 13, -1), (17, 12, 1))):
        urraca(x, y, -s, (i + k) % 3 == 0)
    for x, R, s in ((15, AZUL, 1), (24, ROSA, -1)):
        m = Lienzo(44, 28)
        m.rect(x, 1, 5, 4, "33202c")
        m.rect(x + (1 if s > 0 else 0), 3, 4, 3, "ffe0c8")
        m.punto(x + (3 if s > 0 else 1), 4, "33202c")
        forma(m, [(x + 1, 6), (x + 3, 6), (x + 5, 12), (x - 1, 12)], R)
        m.rect(x + (4 if s > 0 else -1), 7, 2, 1, R[3])
        m.contorno(X)
        l.pegar(m, 0, 0)
    sin_contorno(l, lambda l: letras(l, 20, 1, ("#.#", "###", ".#."), ("f05878", "ff90a8", "f05878")[k]))


@deco("telar", "derecha", 34, 41, 2)
def _(l, k):
    for x in (3, 28):
        l.rect(x, 3, 3, 37, MADERA[2])
        l.rect(x, 3, 1, 37, MADERA[4])
        l.rect(x + 2, 3, 1, 37, MADERA[1])
    for y in (4, 33):
        l.rect(2, y, 30, 3, MADERA[3])
        l.rect(2, y + 2, 30, 1, MADERA[1])
    for x in range(7, 28):
        l.rect(x, 7, 1, 26, CREMA[4] if x % 2 else "b8a4b8")
    C = ("e87898", "fcd060", "7cc4d8", "b494e0", "f8f0f8")
    for y in range(18, 33):
        for x in range(7, 28):
            c = C[(y // 3) % 5]
            if (y % 6 == 1 and x % 4 == 1) or (y % 6 == 4 and x % 4 == 3):
                c = "fffcf0"
            l.punto(x, y, c)
    y = 14 + k
    l.rect(5, y, 25, 2, MADERA[3])
    l.rect(10 + k * 8, 16, 7, 2, ORO[2])
    l.rect(12 + k * 8, 16, 3, 1, C[0])


@deco("frasco_estrellas", "estante", 16, 18, 3)
def _(l, k):
    vasija(l, 7.5, [(4, 5), (6, 6), (14, 6), (16, 5)], r("1c2c5c 24386c 344c88 4c68a8 7c98d0"))
    l.rect(3, 1, 10, 3, MADERA[3])
    l.rect(3, 3, 10, 1, MADERA[1])
    C = ("fff0a0", "ffc8e0", "b8e8ff", "ffffff")
    for i, (x, y) in enumerate(((5, 14), (9, 13), (11, 15), (7, 11), (4, 10), (11, 10), (8, 7), (5, 7))):
        c = C[(i + k) % 4]
        if (i + k) % 3:
            l.estrella(x, y, mezcla(c, "344c88", 0.45), c)
        else:
            l.punto(x, y, c)
    l.rect(2, 6, 1, 7, "c4d8f8")


# ------------------------------------------------------------------ 32. Casa del faro


@deco("farito", "derecha", 30, 42, 4)
def _(l, k):
    vasija(l, 14.5, [(36, 12), (40, 13)], PIEDRA)
    vasija(l, 14.5, [(14, 6), (36, 9)], CREMA, lambda u, v, x, y: (ROJO[3] if u < 0.45 else ROJO[2] if u < 0.75 else ROJO[1]) if (y - 14) // 5 % 2 == 0 else None)
    l.rect(7, 12, 16, 2, HIERRO[2])
    l.rect(7, 12, 16, 1, HIERRO[4])
    c = ("fff4a8", "ffe060", "ffc840", "ffe060")[k]
    l.rect(11, 6, 8, 6, c)
    l.rect(11, 6, 1, 6, HIERRO[1])
    l.rect(18, 6, 1, 6, HIERRO[1])
    l.rect(14, 7, 2, 4, "ffffff")
    forma(l, [(9, 6), (14, 1), (15, 1), (20, 6)], ROJO)
    l.rect(13, 30, 4, 6, MADERA[1])
    l.rect(13, 30, 1, 6, MADERA[3])
    l.rect(14, 21, 2, 3, HIERRO[1])
    l.rect(4, 38, 3, 1, VERDE[3])

    def rayo(l):
        for s in ((-1,), (-1, 1), (1,), (-1, 1))[k]:
            for i in range(2, 9):
                for j in range(-(i // 3), i // 3 + 1):
                    if (i + j) % 2 == 0:
                        l.punto(14.5 + s * (3 + i) + (s > 0) * 0.5, 9 + j, "fff0a0")

    sin_contorno(l, rayo)


@deco("barco_botella", "repisa", 23, 16)
def _(l, k):
    elipse(l, 9, 7.5, 8.6, 6, r("5c9cac a0d4d8 c8ecec e8fcf8 ffffff"))
    l.rect(17, 5, 3, 5, "c8ecec")
    l.rect(17, 5, 3, 1, "ffffff")
    l.rect(20, 5, 2, 5, r("7c4a28 c89058")[1])
    for x in range(3, 16):
        l.rect(x, 11, 1, 2 if 4 < x < 14 else 1, "4898c0" if x % 3 else "a8dcec")
    l.rect(5, 9, 9, 2, ROJO[2])
    l.rect(6, 11, 7, 1, ROJO[1])
    l.rect(9, 3, 1, 6, MADERA[1])
    forma(l, [(6, 8), (9, 3), (9, 8)], CREMA[1:] + CREMA[-1:])
    forma(l, [(10, 3), (13, 8), (10, 8)], CREMA[1:] + CREMA[-1:])
    l.rect(4, 14, 3, 1, MADERA[2])
    l.rect(13, 14, 3, 1, MADERA[2])


@deco("salvavidas", "rincon", 34, 28)
def _(l, k):
    for y in range(28):
        for x in range(34):
            d = math.hypot(x - 13, y - 14)
            if 6 <= d <= 12.4:
                a = math.degrees(math.atan2(y - 14, x - 13)) % 90
                R = ROJO if 28 < a < 62 else r("9c98ac d0d0dc f4f4f8 ffffff ffffff")
                l.punto(x, y, R[3] if d > 10.6 and x + y < 27 else R[1] if d > 10.8 or d < 7.2 and x + y < 27 else R[2])
    tubo(l, [(24, 25, 1), (30, 24, 1), (32, 20, 1), (28, 18, 1), (25, 21, 1), (29, 26, 1)], PAJA, lambda u, v, s, t: PAJA[1] if int(s) % 3 == 0 else None, borde=False)
    for a in (0, 90, 180, 270):
        t = math.radians(a)
        l.rect(int(13 + math.cos(t) * 11.4), int(14 + math.sin(t) * 11.4), 2, 2, PAJA[3])


# ------------------------------------------------------------------ 33. Camping bajo las estrellas


@deco("carpa", "izquierda", 42, 38)
def _(l, k):
    T = r("7c4410 bc7420 eca038 fcc868 fff0b4")
    forma(l, [(1, 36), (18, 4), (22, 4), (41, 36)], T, lambda u, v, x, y, t: T[1] if x > 21 and abs((x - 21) - (y - 4) * 0.32) < 0.6 else None, luz=0.2)
    forma(l, [(9, 36), (19, 12), (20, 12), (30, 36)], r("2c1c1c 3c2824 4c342c 4c342c 5c4038"))
    forma(l, [(9, 36), (19, 12), (15, 28), (13, 36)], T)
    forma(l, [(30, 36), (20, 12), (25, 28), (27, 36)], (T[0], T[1], T[1], T[2], T[2]))
    l.rect(15, 32, 11, 4, r("1c4c60 3c8ca0")[1])
    l.rect(15, 32, 11, 1, "8cd0dc")
    l.linea([(18, 4), (16, 1)], MADERA[3])
    l.linea([(22, 4), (24, 1)], MADERA[3])
    for x, a in ((3, 100), (6, 70), (37, 110), (39, 80)):
        hoja(l, x, 37, a, 5, 2.4)


@deco("fogata", "frente", 34, 20, 4)
def _(l, k):
    for x in range(2, 32, 5):
        elipse(l, x + 1, 17, 3, 2.2, PIEDRA)
    tubo(l, [(7, 16, 1.8), (26, 12, 1.8)], MADERA, borde=False)
    tubo(l, [(26, 16, 1.8), (7, 12, 1.8)], MADERA, borde=False)
    H = ((11, 7, 9), (12, 6, 8), (10, 8, 10), (12, 7, 9))[k]
    for x, h, w in ((12, H[1] + 2, 3), (21, H[2], 3), (16.5, H[0] + 4, 4.4)):
        for j in range(int(h)):
            t = j / h
            a = w * (1 - t) ** 0.7 * (1 if t > 0.15 else 0.8)
            o = math.sin(j * 0.9 + k * 1.6) * t * 1.6
            for i in range(round(x + o - a), round(x + o + a) + 1):
                d = abs(i - x - o) / max(a, 0.5) + t * 0.5
                l.punto(i, 15 - j, "fff8c0" if d < 0.4 else "ffd048" if d < 0.75 else "f88c28" if d < 1.05 else "e04c28")
    sin_contorno(l, lambda l: [l.punto(11 + (i * 7 + k * 3) % 13, (4 + i * 3 - k * 2) % 8, "ffc050") for i in range(3)])


@deco("linterna_camping", "estante", 14, 18, 3)
def _(l, k):
    G = r("1c4c3c 2c7058 48a07c 80ccA4 c8f4dc".lower())
    tubo(l, [(3, 5, 0.8), (6.5, 1.4, 0.8), (10, 5, 0.8)], METAL, borde=False)
    vasija(l, 6.5, [(3, 2), (5, 4)], G)
    l.rect(3, 6, 8, 7, ("ffe070", "fff0a8", "ffd050")[k])
    l.rect(6, 7, 2, 5, "ffffff")
    for x in (3, 10):
        l.rect(x, 6, 1, 7, METAL[1])
    vasija(l, 6.5, [(13, 5), (16, 5)], G)


# ------------------------------------------------------------------ 34. Taller de costura


@deco("maquina_coser", "izquierda", 42, 48, 4)
def _(l, k):
    N = r("0c0c14 24243c 3c3c5c 6c6c94 b0b0d0")
    # Mesa con pedal de hierro.
    for x in (6, 33):
        l.rect(x, 27, 2, 18, HIERRO[1])
        l.linea([(x + 1, 30), (20, 42)], HIERRO[2])
    l.rect(4, 45, 7, 2, HIERRO[1])
    l.rect(30, 45, 7, 2, HIERRO[1])
    l.rect(13, 42, 15, 2, HIERRO[2])
    for y in range(28, 40):
        for x in range(24, 36):
            d = math.hypot(x - 29.5, y - 33.5)
            if 4 <= d <= 5.4:
                l.punto(x, y, HIERRO[3])
    a = k * math.pi / 4
    for s in (-1, 1):
        l.linea([(29, 33), (29.5 + s * math.cos(a) * 4, 33.5 + s * math.sin(a) * 4)], HIERRO[3])
        l.linea([(29, 33), (29.5 - s * math.sin(a) * 4, 33.5 + s * math.cos(a) * 4)], HIERRO[3])
    l.rect(1, 23, 40, 4, MADERA[3])
    l.rect(1, 23, 40, 1, MADERA[4])
    l.rect(1, 26, 40, 1, MADERA[1])
    # La máquina.
    l.rect(8, 20, 26, 3, N[1])
    l.rect(8, 20, 26, 1, ORO[2])
    forma(l, [(9, 7), (30, 6), (33, 9), (33, 20), (26, 20), (26, 13), (15, 12), (15, 15), (9, 15)], N, lambda u, v, x, y, t: ORO[3] if y == 10 and 12 < x < 28 and x % 4 else None)
    l.rect(11, 15, 1, 5 - k % 2, METAL[3])
    l.rect(10, 18, 4, 1, METAL[4])
    vasija(l, 36, [(8, 1), (9, 3), (13, 3), (14, 1)], METAL)
    l.rect(22, 2, 4, 4, ROSA[2])
    l.rect(22, 2, 4, 1, PAJA[3])
    l.linea([(22, 3), (11, 7)], ROSA[3])
    forma(l, [(2, 19), (14, 19), (13, 22), (8, 25), (2, 30)], ROSA, lambda u, v, x, y, t: "ffffff" if (x + y) % 4 == 0 and x % 2 else None)


@deco("maniqui", "derecha", 28, 42)
def _(l, k):
    T = r("7c5c4c b0907c dcc0a8 f4e0c8 fffaf0")
    l.rect(13, 30, 2, 9, MADERA[2])
    for a, b in (((13, 37), (5, 41)), ((14, 37), (23, 41))):
        l.linea([a, b], MADERA[3], 2)
    vasija(l, 13.5, [(2, 2), (5, 2), (7, 7), (10, 9), (14, 8), (18, 5), (20, 5), (26, 9), (29, 9)], T)
    l.rect(12, 1, 4, 1, MADERA[3])
    l.rect(13, 6, 1, 23, T[1])
    # Una falda a medio coser.
    vasija(l, 13.5, [(19, 5), (21, 6), (34, 11)], ROSA, lambda u, v, x, y: ROSA[1] if (x + y // 4) % 5 == 0 and y > 21 else "ffffff" if y == 33 and x % 2 else None)
    l.rect(8, 19, 12, 2, ROSA[1])
    for i in range(16):
        x = 7 + i if i < 13 else 19
        y = 8 + int(3 * math.sin(i / 12 * math.pi)) if i < 13 else 8 + i - 12
        l.rect(x, y, 1, 2, MIEL[3] if i % 3 else "5c3414")
    l.rect(19, 9, 1, 8, MIEL[3])
    for y in range(10, 17, 2):
        l.punto(19, y, "5c3414")


@deco("hilos_colores", "mesa", 24, 20)
def _(l, k):
    for x, y, R in ((8, 2, ROSA), (16, 2, MIEL), (4, 10, AZUL), (12, 10, VERDE), (20, 10, LILA)):
        m = Lienzo(24, 20)
        m.rect(x - 3, y, 7, 2, MADERA[3])
        m.rect(x - 3, y + 7, 7, 2, MADERA[2])
        for j in range(2, 7):
            for i in range(-2, 3):
                m.punto(x + i, y + j, R[4] if i == -1 and j % 2 else R[1] if j % 2 == 0 and i > -1 else R[3] if i < 1 else R[2])
        m.contorno(X)
        l.pegar(m, 0, 0)


def guardar(id):
    n = D[id][3]
    marcos = [cuadro(id, k) for k in range(n)]
    marcos[0].guardar(f"tienda/deco_{id}.png")
    if n > 1:
        # La tira lleva 1 px de margen alrededor de cada cuadro, como las demás de la app.
        w, h = marcos[0].w + 2, marcos[0].h + 2
        t = Lienzo(w * n, h)
        for k, m in enumerate(marcos):
            t.pegar(m, k * w + 1, 1)
        t.guardar(f"tienda/anim_{id}.png")


if __name__ == "__main__":
    for id in sys.argv[1:] or D:
        guardar(id)
    print(len(D), "decoraciones")
