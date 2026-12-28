"""Las 12 decoraciones de Zhuhai, Shanghái, Chengdu y Harbin. Se suman a las de decoraciones_china.py.

Uso: python3 herramientas/arte/decoraciones_ciudades.py [id ...]
"""

import math
import sys

import decoraciones_china  # registra las anteriores primero
from decoraciones_2027 import guardar
from decoraciones_china import JADE, PORCELANA, ROJIZA
from formas import Lienzo, elipse, letras, tubo
from mueble import *
from mueble import D, cuadro, deco
from pez import mezcla
from ropa import AZUL, CREMA, MADERA, ORO, PAJA, ROJO, ROSA, VERDE, forma, r

VIEJOS = set(D)
NEGRO = r("0c0a14 201c2c 3c3848 5c586c 8c88a0")
BAMBU = r("6c4c14 a07c28 ccac48 e8d078 fcf0b0")
HIELO = r("6ca4d0 98ccec c8ecfc f0ffff ffffff")
ROCA = r("4c4c5c 74747c a09c9c c8c4b8 e8e4d4")


# ------------------------------------------------------------------ Zhuhai


@deco("estatua_perla", "izquierda", 30, 50)
def _(l, k):
    """La doncella pescadora levanta su perla sobre las rocas."""
    S = r("8c8478 b4ac9c d4ccb8 ece4d0 fcf8e8")
    PELO = r("6c6458 8c8478 a89c88")
    for x, y, a, b in ((7, 45, 7, 5), (23, 45, 6, 5), (15, 43, 10, 6)):
        elipse(l, x, y, a, b, ROCA, borde=False)
    l.rect(1, 47, 28, 3, "3c8ca8")
    for x in range(1, 29, 5):
        l.rect(x, 47, 3, 1, "e4fcfc")
    tubo(l, [(18, 15, 2.4), (21, 21, 2.2), (21, 28, 1.2)], PELO, borde=False)
    vasija(l, 15, [(22, 3), (25, 4), (28, 3), (33, 5), (39, 7), (42, 5)], S, lambda u, v, x, y: S[1] if y > 29 and (x + y // 3) % 5 == 0 else ROCA[1] if y == 28 else None)
    for s in (-1, 1):
        tubo(l, [(15 + s * 4, 24, 1.6), (15 + s * 7, 18, 1.4), (15 + s * 5, 11, 1.3), (15 + s * 2, 8, 1.2)], S, borde=False)
    l.disco(15, 16, 4.4, PELO[1])
    l.rect(12, 15, 6, 6, S[3])
    l.rect(13, 21, 4, 1, S[2])
    l.rect(12, 14, 6, 1, PELO[2])
    l.rect(17, 15, 1, 5, S[2])
    l.rect(13, 17, 1, 2, "5c5448")
    l.rect(16, 17, 1, 2, "5c5448")
    l.rect(14, 20, 2, 1, "c08c7c")
    elipse(l, 15, 5, 4.6, 4.6, r("b498bc f0dcf0 fff4fc ffffff"), borde=False)
    l.rect(13, 3, 2, 1, "ffffff")


@deco("concha_lampara", "derecha", 36, 34, 2)
def _(l, k):
    """Una almeja gigante; la perla se prende y se apaga despacio."""
    C = r("b86c84 e89cac fcc4c8 ffe4e0 fff8f4")
    for y in range(1, 22):
        for x in range(1, 35):
            u, v = (x - 17.5) / 17, (21 - y) / 20
            a = math.atan2(v, u)
            q = 1 - 0.07 * abs(math.sin(a * 5.5))
            if math.hypot(u, v) < q:
                t = abs(math.sin(a * 5.5))
                l.punto(x, y, C[4] if t < 0.35 else C[3] if t < 0.7 else C[2] if math.hypot(u, v) < 0.86 else C[1])
    if k:
        for y in range(6, 24):
            for x in range(6, 30):
                if math.hypot(x - 17.5, y - 17) < 10 and (x + y) % 2:
                    l.punto(x, y, "fffbe0")
    vasija(l, 17, [(22, 17), (25, 16), (29, 11), (31, 7)], C, lambda u, v, x, y: C[1] if (x + y // 4) % 6 == 0 else C[4] if y == 22 else None)
    elipse(l, 17.5, 18, 5.6, 5.6, r("e8c878 fce8a8 fffbe0 ffffff") if k else r("b498bc e8d4ec fff4fc ffffff"), borde=False)
    l.rect(15, 15, 2, 2, "ffffff")
    l.rect(6, 31, 23, 3, PAJA[2])
    l.rect(6, 31, 23, 1, PAJA[4])


@deco("cesta_playa", "frente", 38, 20)
def _(l, k):
    """Bolso de playa con la toalla enrollada, y las sandalias al lado."""
    M = r("245468 3c7c90 64a8b4 a4d4d4 e0f4ec")
    l.linea([(6, 9), (8, 2), (13, 0), (18, 2), (20, 9)], MADERA[1], 1)
    l.rect(4, 4, 8, 6, "f8f4e4")  # toalla
    for x in (5, 8, 11):
        l.rect(x, 4, 1, 6, M[2])
    elipse(l, 18, 8, 3.6, 4, M)  # termo
    l.rect(16, 3, 5, 2, "f8f4e4")
    for j in range(11):
        a = 2 + j // 5
        l.rect(a, 9 + j, 24 - a * 2 + 1, 1, PAJA[2])
        for x in range(a, 25 - a):
            if (x // 2 + j // 2) % 2:
                l.punto(x, 9 + j, PAJA[3])
        l.punto(a, 9 + j, PAJA[4])
        l.rect(24 - a - 1, 9 + j, 2, 1, PAJA[1])
    l.rect(1, 9, 25, 2, PAJA[1])
    l.rect(1, 9, 25, 1, PAJA[4])
    l.rect(3, 13, 21, 3, M[1])
    l.rect(3, 13, 21, 1, M[3])
    for x, y in ((25, 14), (30, 17)):  # sandalias
        l.rect(x, y, 8, 3, "f8d8a0")
        l.rect(x, y + 2, 8, 1, "c08850")
        l.rect(x + 4, y - 1, 2, 2, "e87858")
        l.rect(x + 3, y, 1, 1, "e87858")


# ------------------------------------------------------------------ Shanghái


@deco("torre_oriental", "derecha", 28, 42, 3)
def _(l, k):
    """La torre de las perlas: sus luces suben por turnos."""
    M = r("6c1c4c a83c74 dc6494 f8a0bc ffdce4")
    l.rect(13, 0, 2, 8, "c4d0e8")
    l.rect(12, 8, 4, 30, "a8b8dc")
    l.rect(12, 8, 1, 30, "e4ecfc")
    for s in (-1, 1):
        l.linea([(14 + s * 2, 26), (14 + s * 9, 39)], "8c9cc8", 2)
    for i, (y, a) in enumerate(((9, 3), (16, 5), (29, 7.4))):
        on = i == 2 - k
        elipse(l, 14, y, a, a, M, borde=False, dibujo=lambda u, v, t, on=on: ("fff4a8" if on else "f8c07c") if abs(v - 0.05) < 0.13 and int(u * 7 + 20) % 2 else None)
    for y in (21, 23):
        l.rect(11, y, 6, 1, ("fff4a8" if k == 1 else M[2]))
    vasija(l, 14, [(38, 10), (39, 11), (41, 12)], NEGRO, lambda u, v, x, y: ORO[3] if y == 39 else None)


@deco("vaporera", "mesa", 25, 22, 3)
def _(l, k):
    B = BAMBU
    for y in (12, 17):
        l.rect(1, y, 23, 5, B[2])
        l.rect(1, y, 23, 1, B[4])
        l.rect(1, y + 4, 23, 1, B[0])
        for x in range(4, 24, 4):
            l.rect(x, y + 1, 1, 3, B[1])
        l.rect(20, y + 1, 4, 3, B[1])
        l.rect(1, y + 1, 3, 3, B[3])
    # dos xiaolongbao con sus pliegues y su nudito; atrás asoma otro
    F = ("....bb....", "...baab...", "..bacaab..", ".baacacab.", "baacaacaab", "bacaaaacab", "baaaaaaaab", "bbbbbbbbbb")
    letras(l, 7, 4, F, {"a": "f0e0c8", "b": "a8845c", "c": "d0b48c"})
    for x in (2, 13):
        letras(l, x, 5, F, {"a": "fffaf0", "b": "b8946c", "c": "dcc4a0"})
    l.rect(2, 12, 21, 1, B[4])
    sin_contorno(l, lambda l: [vapor(l, x, 4, k + i * 2, "fff8ec", 4) for i, x in enumerate((6, 18))])


@deco("microfono_jazz", "izquierda", 24, 50)
def _(l, k):
    elipse(l, 12, 46, 9.6, 3.4, NEGRO, borde=False)
    l.rect(11, 20, 2, 26, METAL[2])
    l.rect(11, 20, 1, 26, METAL[4])
    l.rect(10, 33, 4, 3, ORO[3])
    l.rect(10, 35, 4, 1, ORO[1])
    vasija(l, 12, [(1, 4), (3, 7), (14, 7), (17, 6), (19, 3)], METAL, lambda u, v, x, y: METAL[0] if (x % 3 == 0 and 3 < y < 16 and y not in (8, 9, 10)) else ORO[3] if y in (8, 10) else ORO[1] if y == 9 else None)
    # un pañuelo rojo de seda atado al pie
    forma(l, [(10, 22), (15, 22), (21, 34), (17, 36), (15, 31), (13, 38), (8, 37)], r("5c1420 98202c d03838 ec6050 ffa088"), lambda u, v, x, y, k: "ffd860" if (x + 1) % 4 == 0 and y % 4 == 0 else None)
    l.rect(9, 21, 6, 3, ROJO[3])
    l.rect(9, 23, 6, 1, ROJO[1])


# ------------------------------------------------------------------ Chengdu


@deco("panda_bambu", "rincon", 36, 28, 4)
def _(l, k):
    """Un panda sentado que mastica su bambú."""
    B, N = r("a8a8b8 d4d4dc f4f4f4 ffffff ffffff"), NEGRO
    m = (0, 1, 0, 1)[k]
    for x in (28, 32):
        l.rect(x, 1, 2, 25, VERDE[2])
        l.rect(x, 1, 1, 25, VERDE[4])
        for y in (6, 13, 20):
            l.rect(x, y, 2, 1, VERDE[0])
    for x, y, a in ((28, 5, 150), (33, 3, 40), (28, 12, 200), (33, 11, -20)):
        hoja(l, x, y, a, 6, 3)
    elipse(l, 14, 19, 10, 8.4, B, borde=False)
    for s in (-1, 1):
        elipse(l, 14 + s * 7, 24, 4, 3.4, N, borde=False)
        l.rect(14 + s * 7 - 1, 24, 2, 2, "8c7c88")
        elipse(l, 14 + s * 7.4, 2.8, 3, 2.8, N, borde=False)
    elipse(l, 14, 9, 9, 7.6, B, borde=False, suave=0.1)
    for s in (-1, 1):
        elipse(l, 14 + s * 4, 9, 2.4, 2.4, N[:3] + N[1:2], borde=False)
        l.rect(14 + s * 4 - (s < 0), 8, 1, 2, "ffffff")
    l.rect(13, 11, 2, 1, "201c2c")
    l.rect(12, 13 + m, 4, 1, "5c4c5c")
    l.punto(8, 12, "f8b4b8")
    l.punto(19, 12, "f8b4b8")
    tubo(l, [(5, 16, 2.6), (8, 19, 2.4), (13, 17, 2.2)], N, borde=False)
    tubo(l, [(23, 16, 2.6), (21, 20, 2.4), (17, 18, 2)], N, borde=False)
    l.linea([(12, 14 + m), (20, 21)], VERDE[2], 2)
    l.linea([(12, 13 + m), (20, 20)], VERDE[4])
    hoja(l, 20, 21, -30, 5, 2.6)


@deco("gaiwan", "repisa", 22, 17, 3)
def _(l, k):
    f = lambda u, v, x, y: "3c64ac" if (x + y * 2) % 7 == 0 and v > 0.2 else None
    l.rect(9, 0, 3, 2, PORCELANA[3])
    vasija(l, 10, [(2, 4), (3, 6), (5, 7)], PORCELANA, lambda u, v, x, y: "3c64ac" if y == 5 or (y == 3 and x % 3 == 0) else None)
    vasija(l, 10, [(6, 7), (8, 7), (11, 5), (13, 3)], PORCELANA, f)
    vasija(l, 10, [(14, 9), (15, 8), (16, 4)], PORCELANA, lambda u, v, x, y: "3c64ac" if y == 14 else None)
    l.rect(18, 9, 3, 1, "8c6c2c")
    sin_contorno(l, lambda l: vapor(l, 18, 6, k, "fff8ec", 5))


@deco("silla_bambu", "derecha", 30, 42)
def _(l, k):
    B = BAMBU
    for x in (3, 24):
        l.rect(x, 2, 3, 39, B[2])
        l.rect(x, 2, 1, 39, B[4])
        l.rect(x + 2, 2, 1, 39, B[0])
        for y in (9, 18, 30, 37):
            l.rect(x, y, 3, 1, B[0])
    for y in (2, 17):
        l.rect(4, y, 22, 3, B[3])
        l.rect(4, y, 22, 1, B[4])
        l.rect(4, y + 2, 22, 1, B[1])
    for x in range(7, 24, 3):
        l.rect(x, 5, 2, 12, B[2])
        l.rect(x, 5, 1, 12, B[3])
    l.rect(1, 24, 28, 4, B[2])
    l.rect(1, 24, 28, 1, B[4])
    for x in range(2, 28, 2):
        l.rect(x, 25, 1, 2, B[1])
    l.rect(1, 27, 28, 1, B[0])
    l.rect(4, 34, 22, 2, B[2])
    l.rect(4, 35, 22, 1, B[0])
    # cojín rojo con flor
    l.rect(6, 20, 18, 5, ROJO[2])
    l.rect(7, 19, 16, 1, ROJO[3])
    l.rect(6, 24, 18, 1, ROJO[1])
    for x in (10, 15, 20):
        flor(l, x, 22, ROSA, rad=1)


# ------------------------------------------------------------------ Harbin


@deco("farol_hielo", "derecha", 30, 42, 4)
def _(l, k):
    """Una torre de hielo que cambia de color."""
    C = (("ff8cc4", "ffc8e4"), ("8ca8ff", "ccdcff"), ("7ce0c4", "ccfff0"), ("ffc46c", "ffecb8"))
    def bloque(x, y, w, h, q):
        a, b = C[(q + k) % 4]
        l.rect(x, y, w, h, "d8f4ff")
        for j in range(y + 1, y + h, 4):
            for i in range(x + 1 + (j // 4 % 2) * 2, x + w - 1, 5):
                l.rect(i, j, min(4, x + w - 1 - i), 3, a if (i + j) % 2 else b)
        l.rect(x, y, 1, h, "ffffff")
        l.rect(x + w - 1, y, 1, h, "8cc0e4")
    bloque(3, 27, 24, 12, 0)
    bloque(7, 15, 16, 12, 1)
    bloque(11, 7, 8, 8, 2)
    for j in range(7):
        l.rect(15 - j // 2 - 1, j, 1 + (j // 2) * 2 + 1, 1, "f4ffff" if j % 2 else "b8e4fc")
    for x, y, w in ((2, 26, 26), (6, 14, 18), (10, 6, 10)):
        l.rect(x, y, w, 1, "ffffff")
        for i in range(x, x + w, 3):
            l.rect(i, y + 1, 1, 1 + i % 2, "f4ffff")
    l.rect(12, 32, 6, 7, "4c74b4")
    l.rect(13, 31, 4, 1, "4c74b4")
    l.rect(13, 33, 4, 6, "fff0b0")
    l.rect(0, 39, 30, 3, "f4faff")
    l.rect(0, 41, 30, 1, "b8d0e8")


@deco("palo_tanghulu", "izquierda", 34, 50)
def _(l, k):
    P = PAJA
    l.rect(15, 28, 3, 19, MADERA[2])
    l.rect(15, 28, 1, 19, MADERA[4])
    vasija(l, 16, [(45, 8), (47, 9), (49, 9)], MADERA)
    vasija(l, 16, [(8, 5), (11, 7), (25, 7), (29, 5)], P, lambda u, v, x, y: P[1] if (x * 2 + y) % 5 == 0 else ROJO[2] if y in (12, 25) else None)
    R = r("8c1420 c42830 ec4c48 fc9080 ffd4c8")
    for i, (x, y, dx, dy) in enumerate(((9, 13, -5, -7), (14, 11, -2, -8), (20, 11, 2, -8), (24, 13, 5, -7), (9, 21, -6, -4), (24, 21, 6, -4), (10, 28, -6, 1), (23, 28, 6, 1))):
        l.linea([(x, y), (x + dx, y + dy)], "e4c890")
        for j in range(4):
            a, b = x + dx * (0.15 + j * 0.28), y + dy * (0.15 + j * 0.28)
            c = R if i != 1 and i != 4 else r("4c7c24 78a83c a8d060 d0ec94 f4ffd0") if i == 1 else r("a85c14 e08c24 fcb84c ffdc8c fff4c8")
            elipse(l, a, b, 1.9, 1.9, c[1:], borde=False)
            l.punto(int(a) - 1, int(b) - 1, "ffffff")


@deco("pinguino_mochila", "repisa", 20, 18, 4)
def _(l, k):
    """Un pingüino que sale a pasear con su mochila; se balancea."""
    d = (0, 1, 0, -1)[k]
    N = NEGRO
    elipse(l, 9.5, 11, 5.6, 6, N, borde=False)
    elipse(l, 9 + d * 0.5, 5, 4.6, 4.4, N, borde=False)
    elipse(l, 8.5, 12, 3.6, 4.6, r("c8ccd8 f0f4f8 ffffff"), borde=False)
    l.rect(6 + d, 4, 3, 3, "ffffff")
    l.rect(10 + d, 4, 2, 3, "ffffff")
    l.rect(7 + d, 5, 1, 1, "201c2c")
    l.rect(10 + d, 5, 1, 1, "201c2c")
    l.rect(8 + d, 7, 3, 1, NARANJA[3])
    l.punto(5 + d, 7, "f8b4b8")
    l.rect(14, 8, 5, 7, ROJO[2])
    l.rect(14, 8, 5, 1, ROJO[4])
    l.rect(15, 11, 3, 3, ORO[3])
    l.linea([(12, 8), (13, 13)], ROJO[1])
    l.rect(3 - (d < 0), 9, 2, 5, N[2])
    l.rect(5, 16, 4, 1, NARANJA[2])
    l.rect(10, 16, 4, 1, NARANJA[2])
    l.rect(2, 17, 16, 1, "e4f0fc")


if __name__ == "__main__":
    nuevas = [i for i in D if i not in VIEJOS]
    for id in sys.argv[1:] or nuevas:
        guardar(id)
    print(len(nuevas), "decoraciones")
