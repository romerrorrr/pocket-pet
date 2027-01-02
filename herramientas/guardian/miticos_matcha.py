"""Los tres míticos y el celestial de Matcha Lake, a 96x96, dibujados pixel a pixel con las formas de herramientas/arte.

Uso: python3 herramientas/guardian/miticos_matcha.py [id ...]
Guarda pez_<id>.png y la secuencia: mitico_<id>.webp, o celestial_<id>.png para los amantes mariposa.
"""
import math
import sys
from math import cos, pi, sin
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(RAIZ / "herramientas/arte")]
from formas import Lienzo, curva, elipse, tubo  # noqa: E402
from peces_2027 import flor5, r  # noqa: E402
from peces_matcha import cipres  # noqa: E402
from peces_otono import hoja  # noqa: E402
from ropa import forma  # noqa: E402

K = "0f1124"
JADE = r("10303c 1c6a5c 34a47c 74dca0 c4fccc f8fff0")
ORO = r("5c2c1c b4642c f0ac44 ffe488 fffce0")
VERDE = r("143c2c 2c6c34 5ca43c a4dc5c e4fca0")
ROJO = r("541028 a81c3c e8444c ff9078")


def brillo(l, x, y, c="ffe890", k=2):
    for i in range(-k, k + 1):
        l.punto(x + i, y, c)
        l.punto(x, y + i, c)
    l.punto(x, y, "ffffff")


def ramita(l, pts, hojas, R=VERDE):
    l.linea(pts, "5c3424", 2)
    for x, y, g, L in hojas:
        hoja(l, x, y, g, L, 4, R)


# ------------------------------------------------------------------ El Conejo de Jade
def conejo(t):
    l = Lienzo(96, 96)
    golpe = round(3 * max(0, sin(2 * t)) ** 0.6)          # sube la mano del mortero; dos golpes por vuelta
    v = round(1.4 * sin(t))
    for k, c in ((33, "b87c34"), (32, "f0bc5c"), (30, "ffdc84"), (26, "ffecb0")):
        l.disco(54, 36, k, c)
    for x, y, k in ((70, 24, 5), (76, 38, 3), (62, 14, 3), (38, 18, 4), (72, 50, 4)):
        l.disco(x, y, k, "ffe094")
        l.disco(x - 1, y - 1, max(1, k - 2), "ffe8a4")
    # los cipreses del lago, recortados contra la luna
    for x, h in ((29, 20), (36, 27), (71, 22), (78, 29), (84, 19)):
        cipres(l, x, 66, h, r("1c4c44 2c6c54 3c8c60"))
    # la cinta celeste que lo rodea
    tubo(l, [(66, 54, 2), (82, 52 + v, 3), (91, 38 + v, 3), (86, 22 - v, 2.6), (92, 10 + v, 0.8)], ROJO, suave=0)
    B = r("1c3448 7c98a8 b8d4cc e8f4e0 fffff4")
    S = r("1c3448 64849c 9cbcc0 d0e8dc f8fff0")
    elipse(l, 79, 71, 8, 7.4, B, suave=0)
    # oreja de atrás
    tubo(l, [(43, 27, 3.4), (41, 15, 4.6), (45, 5 + v, 3.4), (50, 1 + v, 0.8)], S, suave=0)
    tubo(l, [(58, 48, 10), (62, 60, 13), (64, 70, 15)], B, suave=0)
    elipse(l, 64, 71, 16, 14, B, suave=0)
    for a in range(-60, 110, 8):                           # el muslo, apenas marcado
        g = math.radians(a + 180)
        l.punto(62 + cos(g) * 11, 72 + sin(g) * 10, S[1])
    # brazo de atrás
    tubo(l, [(47, 53, 4.6), (33, 56, 4), (20, 48 - golpe, 3.4)], S, suave=0)
    # la mano del mortero
    tubo(l, [(16, 33 - golpe, 3.6), (16, 40 - golpe, 2.4), (16, 62 - golpe, 2.4), (16, 68 - golpe, 4)], JADE, suave=0)
    for y in (36, 63):
        l.rect(13, y - golpe, 7, 2, "ffe488")
        l.rect(13, y + 1 - golpe, 7, 1, "b4642c")
    # el mortero, lleno de matcha
    elipse(l, 17, 69, 15, 4.4, r("143c2c 5ca43c 84c844 bcec6c"), suave=0)
    l.rect(14, 65 - golpe, 5, 3, "74dca0")
    forma(l, [(1, 69), (9, 73), (17, 74), (26, 73), (33, 69), (31, 80), (26, 89), (9, 89), (4, 80)], r("10303c 2c6a64 4c9c84 94d4b0 d4fcd8"))
    l.linea([(3, 75), (17, 79), (31, 75)], "b4642c", 2)
    l.linea([(3, 74), (17, 78), (31, 74)], "ffe488")
    for x in (10, 17, 24):
        flor5(l, x, 83, "c4fccc", "ffe488")
    l.rect(8, 88, 19, 3, "1c6a5c")
    l.rect(8, 88, 19, 1, "74dca0")
    # patas
    tubo(l, [(70, 83, 5), (58, 85, 4.6), (48, 85, 4)], B, suave=0)
    for x in (47, 50):
        l.rect(x, 86, 1, 3, S[1])
    # cabeza
    elipse(l, 41, 36, 14, 12, B, suave=0)
    elipse(l, 31, 40, 7.4, 6, r("1c3448 b8d4cc f4fcec fffff8"), borde=False, suave=0)
    tubo(l, [(48, 28, 3.6), (56, 17, 5.4), (68, 11 - v, 4.4), (76, 15 - v, 1)], B, lambda u, w, s, q: ("f48c94" if u < 0.55 else "ffb8b0") if -0.5 < w < 0.34 and 0.2 < u < 0.86 else None, suave=0)
    tubo(l, [(51, 26, 4.4), (55, 21, 4.8)], ORO, suave=0, recta=True)
    # cara
    forma(l, [(33, 35), (36, 30), (41, 30), (43, 34), (39, 38), (35, 38)], [K, "8c1834", "dc3448", "ff7064"])
    l.rect(37, 31, 3, 6, K)
    l.rect(36, 31, 2, 2, "ffffff")
    l.linea([(32, 31), (35, 28), (41, 28), (45, 32)], K)
    l.punto(46, 31, K)
    l.rect(23, 38, 3, 2, "f0606c")
    l.linea([(25, 41), (28, 43), (32, 42)], "64849c")
    for y, d in ((40, -1), (42, 1)):
        l.linea([(30, y), (18, y + d * 2)], "fffff4")
    l.rect(39, 41, 4, 2, "ffb8b0")
    for a, b, c in ((36, 24, "e8444c"), (35, 25, "e8444c"), (37, 25, "e8444c"), (36, 26, "ffe488")):
        l.punto(a, b, c)
    # collar con su piedra
    tubo(l, [(42, 48, 2), (50, 50, 2.2), (58, 43, 2)], ORO, suave=0)
    l.disco(47, 53, 4, K)
    l.disco(47, 53, 3, "34a47c")
    l.disco(46, 52, 1, "f8fff0")
    # brazo de adelante
    tubo(l, [(54, 57, 6), (42, 62, 5), (29, 59, 4.4), (18, 54 - golpe, 4)], B, suave=0)
    tubo(l, [(34, 61, 4.7), (37, 61.5, 4.9)], ORO, suave=0, recta=True)
    # cinta de adelante
    tubo(l, [(58, 60, 1.6), (70, 64, 2.6), (84, 60 - v, 2.8), (92, 66 - v, 2), (94, 76 - v, 0.8)], ROJO, suave=0)
    # el polvo de matcha sube dando vueltas
    for i in range(22):
        u = (i / 22 + t / (2 * pi)) % 1
        x, y = 16 + sin(u * 11 + 1) * (5 + 8 * u), 64 - u * 60
        c = ("bcec6c", "84c844", "e4fca0")[i % 3]
        if u < 0.9:
            l.rect(int(x), int(y), 2 if u < 0.5 else 1, 2 if u < 0.5 else 1, c)
    for i, (x, y) in enumerate(((8, 24), (90, 60), (14, 52), (84, 4), (6, 8))):
        if sin(t + i * 2) > -0.2:
            brillo(l, x, y)
    return l


# ------------------------------------------------------------------ La tejedora de seda
def tejedora(t):
    l = Lienzo(96, 96)
    v, w = 2 * sin(t), 2 * cos(t)
    SEDA = r("7c2c5c d4688c f8a8b8 ffdce0 fffaf4")
    PIEL = r("5c2c3c c87c74 f0b49c ffdcc4 fff4e4")
    PELO = r("0c0c24 1c1c44 2c3468 4c5c9c 8ca4dc")
    AGUA = r("0c2c48 1c5c7c 34949c 6cd4bc c4fce0")

    def tela(u, q, s, k):
        if abs(q) > 0.66:
            return "f0ac44"
        if int(s) % 13 == 4 and abs(q) < 0.5:
            return "b43c68"
        if int(s) % 13 in (3, 5) and abs(q) < 0.24:
            return "f0ac44"
    # la seda que teje: nace en sus manos y le da la vuelta
    tubo(l, [(20, 47, 1.6), (9, 38 + v, 3.6), (8, 22 + w, 4.6), (22, 9 + v, 5), (42, 5, 5), (64, 7 + w, 5.4), (80, 18 - v, 5.4), (84, 34 - w, 5), (77, 46, 4.4), (84, 58 + v, 4), (93, 62 + v, 1)], SEDA, tela, suave=0)
    # la cola
    def escamas(u, q, s, k):
        a, b = (s + int((q + 1) * 3) % 2 * 2.5) % 5, (q + 1) * 3 % 1
        if u < 0.05:
            return "ffe488"
        if q < -0.66:
            return "c4fce0" if int(s) % 4 else "6cd4bc"
        if a < 1:
            return "1c7c8c"
        if a > 3.8 and 0.3 < b < 0.8:
            return "ffb0c0" if int(s / 5) % 3 == 0 else "c4fce0"
    for g, L in ((150, 20), (172, 22), (196, 22), (220, 19)):
        a = math.radians(g + 5 * sin(t))
        x, y = 20 + cos(a) * L, 78 + sin(a) * L * 0.9
        tubo(l, [(24, 79, 2), ((24 + x) / 2, (79 + y) / 2 - 2, 4), (x, y, 0.8)], r("0c2c48 1c7c8c 54c4b8 a8f4d4 fffaf4"), lambda u, q, s, k: "ffb0c0" if u > 0.78 else None, suave=0)
    for g, L in ((40, 15), (62, 14)):
        a = math.radians(g + 4 * cos(t))
        tubo(l, [(66, 66, 2), (66 + cos(a) * L * 0.6, 66 + sin(a) * L * 0.5, 3.4), (66 + cos(a) * L * 1.2, 66 + sin(a) * L, 0.7)], r("0c2c48 54c4b8 a8f4d4 ffb0c0"), suave=0)
    tubo(l, [(48, 52, 7), (57, 60, 9.4), (62, 72, 9), (52, 83, 7.4), (36, 84, 5), (22, 78, 2.6)], AGUA, escamas, suave=0)
    # pelo por detrás
    tubo(l, [(46, 18, 9), (56, 28, 8), (59, 42, 6), (67, 52 + v, 4), (64, 63 + v, 1)], PELO, lambda u, q, s, k: "4c5c9c" if abs(q - 0.3) < 0.1 else None, suave=0)
    # brazo de atrás
    tubo(l, [(49, 39, 3.2), (39, 46, 2.8), (29, 40 + w * 0.5, 2.4)], PIEL, suave=0)
    # torso y blusa
    tubo(l, [(45, 31, 3), (46, 40, 6.4), (48, 50, 5.6), (50, 55, 7)], PIEL, suave=0)
    BLUSA = r("7c2c5c c4487c f08ca4 fcc4cc fff0ec")
    tubo(l, [(46, 39, 6.6), (47, 46, 6.6), (49, 55, 7)], BLUSA, suave=0)
    l.linea([(41, 36), (46, 42), (50, 51)], "ffe488", 2)
    l.linea([(51, 35), (47, 41)], "fffaf4", 2)
    tubo(l, [(42, 54, 2), (49, 56, 2.4), (56, 53, 2)], ORO, suave=0)
    l.disco(49, 57, 2.4, K)
    l.disco(49, 57, 1.6, "6cd4bc")
    # cabeza en tres cuartos
    elipse(l, 40, 23, 9.6, 10.4, PIEL, suave=0)
    l.rect(33, 23, 4, 2, K)
    l.rect(32, 22, 5, 1, K)
    l.punto(34, 24, "34949c")
    l.rect(41, 23, 4, 2, K)
    l.rect(41, 22, 5, 1, K)
    l.punto(43, 24, "34949c")
    l.linea([(33, 19), (36, 18)], "2c1c34")
    l.linea([(41, 18), (45, 19)], "2c1c34")
    l.punto(37, 27, "c87c74")
    l.rect(36, 30, 3, 1, "c82c4c")
    l.punto(37, 31, "e86c74")
    l.rect(32, 27, 3, 1, "ffa49c")
    l.rect(43, 27, 3, 1, "ffa49c")
    l.punto(38, 16, "e8444c")
    l.punto(38, 17, "ffe488")
    # flequillo, moño y horquillas
    forma(l, [(29, 23), (30, 13), (38, 9), (48, 10), (53, 18), (53, 30), (49, 34), (48, 22), (44, 15), (38, 14), (33, 17)], PELO)
    elipse(l, 47, 8, 7, 5.6, PELO, suave=0)
    elipse(l, 38, 8, 4.4, 4, PELO, suave=0)
    l.linea([(32, 5), (55, 13)], "f0ac44")
    l.linea([(32, 4), (55, 12)], "ffe488")
    for x, y in ((42, 11), (46, 12), (50, 15)):
        l.disco(x, y, 1, "fffaf4")
    flor5(l, 53, 10, "ff9cac", "ffe488")
    for d in (0, 4):
        l.linea([(56 + d / 2, 13), (57 + d / 2, 18 + d + round(sin(t + d)))], "ffe488")
        l.disco(57 + d / 2, 19 + d + round(sin(t + d)), 1, "ff9cac")
    # aleta en la oreja
    for g, L in ((-30, 8), (0, 9), (28, 8)):
        a = math.radians(g)
        tubo(l, [(49, 24, 1.4), (49 + cos(a) * L, 24 + sin(a) * L, 0.8)], r("0c2c48 54c4b8 c4fce0"), borde=False, suave=0, recta=True)
    # brazo de adelante con la lanzadera
    tubo(l, [(42, 39, 3.6), (36, 50, 3.2), (26, 50 - w * 0.5, 2.8), (21, 47 - w * 0.5, 2.4)], PIEL, suave=0)
    tubo(l, [(32, 50.5, 3.4), (34, 50.5, 3.5)], ORO, suave=0, recta=True)
    tubo(l, [(13, 50 - w * 0.5, 0.8), (20, 46 - w * 0.5, 2), (28, 42 - w * 0.5, 0.8)], ORO, suave=0, recta=True)
    for i, y in enumerate((42, 45, 48)):
        l.linea([(20, y), (29, 39 + i + w * 0.5)], ("fffaf4", "ffdce0", "f8a8b8")[i])
    # cada lágrima es una perla
    for i in range(4):
        u = (i / 4 + t / (2 * pi)) % 1
        x, y = 31 - 5 * u + i % 2, 27 + 44 * u * u + 6 * u
        if u > 0.06:
            l.disco(x, y, 1.6, "5c7ca4")
            l.disco(x, y, 1.1, "fff8f0")
            l.punto(x - 1, y - 1, "ffffff")
    for i, (x, y) in enumerate(((88, 82), (6, 62), (72, 34), (94, 8), (74, 90))):
        if sin(t + i * 1.9) > -0.1:
            brillo(l, x, y, "ffd0dc" if i % 2 else "a8f4d4")
    return l


# ------------------------------------------------------------------ Bixi, el que carga la piedra
def bixi(t):
    l = Lienzo(96, 96)
    v, late = round(1.2 * sin(t)), 0.5 + 0.5 * sin(t)
    P = r("14202c 3c5c58 6c9078 a4c494 dcecb8")
    PIEDRA = r("1c2434 4c5c6c 7c8c90 acbcb4 dce8d4")
    C = r("14202c 2c4c3c 4c7c44 84b454 c4e47c")
    # cola
    tubo(l, [(74, 74, 6), (84, 76, 4.4), (91, 69 + v, 3), (92, 60 + v, 0.8)], P, suave=0)
    for x, y, g in ((84, 72, -60), (90, 67 + v, -40), (92, 61 + v, -100)):
        hoja(l, x, y, g, 8, 4, r("14443c 2c8c74 74dca0"))
    # patas de atrás
    for x in (36, 70):
        tubo(l, [(x + 4, 76, 6), (x + 7, 86, 5)], r("14202c 2c4844 4c6c60 7c9c80"), suave=0)
    # la lápida, con su corona de dragones
    for y in range(9, 62):
        for x in range(39, 70):
            esq = y < 20 and (x - 54) ** 2 / 240 + (y - 20) ** 2 / 130 > 1
            if esq:
                continue
            c = PIEDRA[3] if x < 43 else PIEDRA[1] if x > 65 else PIEDRA[2]
            l.punto(x, y, c)
    l.rect(39, 24, 31, 1, PIEDRA[1])
    l.rect(39, 25, 31, 1, PIEDRA[4])
    for s in (-1, 1):
        tubo(l, [(54 + s * 2, 20, 1.6), (54 + s * 10, 20, 2), (54 + s * 11, 13, 2), (54 + s * 4, 12, 1.8), (54 + s * 3, 16, 1.2)], r("1c2434 5c7470 94b4a0 dce8d4"), suave=0)
    l.disco(54, 11, 2.6, "b4642c")
    l.disco(54, 11, 1.8, "ffe488")
    l.punto(53, 10, "ffffff")
    for y in range(27, 60):
        for x in range(44, 64):
            l.punto(x, y, "34444c" if x == 44 or y == 27 else "44585c")
    # letras talladas: se encienden de una en una
    LETRAS = (("01110", "00100", "11111", "00100", "01010"), ("11111", "10101", "11111", "00100", "11111"), ("00100", "11111", "10101", "01110", "10001"), ("10101", "11111", "00100", "11111", "01010"), ("01010", "11111", "01010", "11111", "00100"), ("11111", "00100", "01110", "10101", "00100"))
    for i, L in enumerate(LETRAS):
        x, y = (56, 47)[i // 3], 30 + i % 3 * 9
        k = max(0, cos(t - i * 2 * pi / 6)) ** 2
        c = "f8ffd8" if k > 0.7 else "c4f47c" if k > 0.3 else "74b464" if k > 0.05 else "5c8c6c"
        for j, fila in enumerate(L):
            for n, q in enumerate(fila):
                if q == "1":
                    l.punto(x + n, y + j, c)
        if k > 0.7:
            brillo(l, x + 6, y - 1, "e4fca0", 1)
    # una grieta y musgo en los hombros de la piedra
    l.linea([(69, 30), (65, 35), (67, 40)], "1c2434")
    for x, y in ((40, 19), (43, 15), (39, 23), (46, 12), (66, 16), (68, 20), (63, 12)):
        l.disco(x, y, 2, "4c7c44")
        l.rect(x - 1, y - 2, 2, 1, "a4dc5c")
    # el caparazón
    def placas(a, b, k):
        if b > 0.5:
            return "a47c44" if int(a * 9 + 20) % 2 else "dcb468"
        u = a * 3.1 + 10
        q = abs(u % 1 - 0.5) * 2
        z = abs((b * 2.1 + 10 + int(u) % 2 * 0.5) % 1 - 0.5) * 2
        if max(q, z) > 0.84:
            return "14302c"
        if max(q, z) < 0.3:
            return "c4e47c"
    elipse(l, 55, 69, 28, 16, C, dibujo=placas, suave=0)
    l.linea([(29, 76), (42, 81), (56, 82), (70, 81), (82, 75)], "ffe488")
    l.linea([(29, 77), (42, 82), (56, 83), (70, 82), (82, 76)], "b4642c")
    # raíces de ciprés que abrazan la piedra
    M = r("2c1820 6c3c2c a4643c d89c60")
    tubo(l, [(70, 53, 2.2), (69, 60, 2.6), (74, 66, 2.2), (79, 72, 1)], M, suave=0)
    tubo(l, [(39, 50, 1.6), (40, 58, 2.6), (34, 64, 2), (32, 71, 1)], M, suave=0)
    tubo(l, [(40, 57, 1.6), (50, 60, 2), (62, 58, 2), (70, 60, 1.4)], M, suave=0)
    l.rect(76, 47, 3, 12, "6c3c2c")
    l.rect(76, 47, 1, 12, "d89c60")
    cipres(l, 78, 53, 23, r("1c5c44 2c8454 84cc6c"))
    l.rect(33, 52, 2, 8, "6c3c2c")
    cipres(l, 33, 57, 17, r("14443c 2c8454 84cc6c"))
    # patas de adelante con garras
    for x, R in ((28, P), (64, P)):
        tubo(l, [(x + 6, 76, 7), (x + 2, 86, 6)], R, lambda u, q, s, k: "3c5c58" if int(s) % 4 == 0 and abs(q) < 0.7 else None, suave=0)
        for d in (-4, 0, 4):
            l.rect(x + 1 + d, 90, 3, 3, K)
            l.rect(x + 1 + d, 90, 2, 2, "fff4cc")
    # cuello y cabeza de dragón
    tubo(l, [(36, 70, 8), (25, 66 + v, 8), (20, 55 + v, 7)], P, lambda u, q, s, k: "dcecb8" if q > 0.5 and int(s) % 4 else "3c5c58" if int(s) % 4 == 0 and abs(q) < 0.5 else None, suave=0)
    for i, (x, y) in enumerate(((33, 59), (28, 52 + v), (27, 44 + v))):
        hoja(l, x, y + 3, -50 + i * 10, 11, 5, r("14443c 2c8c74 74dca0"))
    y = v
    for dx, R in ((4, r("5c2c1c 944c2c c88444")), (0, ORO)):
        tubo(l, [(20 + dx, 40 + y, 1.8), (24 + dx, 32 + y, 1.8), (32 + dx, 27 + y, 0.8)], R, suave=0)
        tubo(l, [(24 + dx, 33 + y, 1.4), (23 + dx, 27 + y, 0.7)], R, suave=0)
    elipse(l, 18, 46 + y, 10.4, 8.4, P, suave=0)
    tubo(l, [(16, 48 + y, 6.4), (7, 49 + y, 5), (4, 48 + y, 4)], P, suave=0)
    l.linea([(2, 51 + y), (9, 53 + y), (18, 52 + y)], K)
    for x in (4, 8, 12):
        l.rect(x, 52 + y, 2, 2, "fff4cc")
    tubo(l, [(6, 56 + y, 2), (16, 55 + y, 2.4)], P, suave=0)
    l.rect(3, 45 + y, 2, 2, K)
    forma(l, [(13, 44 + y), (17, 40 + y), (22, 42 + y), (20, 46 + y), (15, 47 + y)], [K, "b4642c", "ffdc5c", "fffce0"])
    l.rect(17, 41 + y, 2, 5, K)
    l.linea([(11, 42 + y), (16, 38 + y), (23, 40 + y)], K, 2)
    l.linea([(12, 41 + y), (16, 37 + y), (22, 39 + y)], "a4c494")
    # bigotes y barba
    tubo(l, [(4, 47 + y, 1), (1, 56, 1), (5, 64, 0.8), (2, 72, 0.5)], ORO[1:], borde=False, suave=0)
    for x, L in ((8, 9), (12, 12), (16, 10)):
        tubo(l, [(x, 58 + y, 1.8), (x - 1, 58 + y + L * 0.6, 1.6), (x + 2 * sin(t + x), 58 + y + L, 0.6)], r("14443c 2c8c74 74dca0 dcfce0"), suave=0)
    # luz que sube de la piedra
    for i in range(9):
        u = (i / 9 + t / (2 * pi)) % 1
        x, yy = 42 + (i * 37) % 28, 30 - u * 28
        if u < 0.85 and yy < 24:
            l.punto(x, yy, "e4fca0")
    for i, (x, yy) in enumerate(((90, 30), (88, 90), (14, 22), (92, 46), (30, 8))):
        if sin(t + i * 1.7) > 0:
            brillo(l, x, yy, "c4f47c")
    return l


# ------------------------------------------------------------------ Los amantes mariposa
def ala(l, base, pts, f, k=1.0, lado=1):
    """Un ala: pts es su borde alrededor de la base. f(q, a, x, y) da el color; q va de la base (0) al borde (1).

    k la cierra hacia el cuerpo, como al batirla, y lado = -1 la voltea."""
    b = [(x * k, y) for x, y in curva([*pts, pts[0]], 10)[:, :2]] if pts else []
    n = len(b)
    xs, ys = [p[0] for p in b], [p[1] for p in b]
    for y in range(int(min(ys)) - 1, int(max(ys)) + 2):
        for x in range(int(min(xs)) - 1, int(max(xs)) + 2):
            px, py, dentro, lejos = x + 0.5, y + 0.5, False, 1e9
            d = math.hypot(px, py) or 1
            ux, uy = px / d, py / d
            for i in range(n):
                (ax, ay), (cx, cy) = b[i], b[(i + 1) % n]
                if (ay > py) != (cy > py) and px < (cx - ax) * (py - ay) / (cy - ay) + ax:
                    dentro = not dentro
                # distancia al borde en esta dirección
                ex, ey = cx - ax, cy - ay
                det = ux * -ey + uy * ex
                if abs(det) > 1e-9:
                    s = (ax * -ey + ay * ex) / det
                    w = (ux * ay - uy * ax) / det
                    if s >= d - 0.5 and 0 <= w <= 1:
                        lejos = min(lejos, s)
            if dentro:
                c = f(min(1, d / lejos), math.degrees(math.atan2(py, px / max(k, 0.2))), x, y)
                if c:
                    l.punto(base[0] + (x if lado > 0 else -x - 1), base[1] + y, c)


ARRIBA = [(0, 0), (1, -12), (7, -25), (18, -35), (30, -38), (38, -34), (40, -25), (36, -15), (27, -6), (14, 1)]
ABAJO = [(0, 0), (12, 0), (25, 0), (33, 6), (35, 15), (30, 23), (23, 27), (21, 36), (17, 42), (14, 40), (15, 31), (10, 24), (4, 13)]


def mariposas(t):
    l = Lienzo(96, 96)
    v = round(1.6 * sin(t))

    def pinta(R, lunar, arriba):
        """R: del filo oscuro al centro claro (6). lunar: colores de los ojos del ala."""
        def f(q, a, x, y):
            if q > 0.95:
                return K
            vena = (a + 400) % (15 if arriba else 19)
            if q > 0.8:
                if 0.85 < q < 0.91 and 3.5 < vena < (11 if arriba else 14):
                    return lunar[0]
                return R[0]
            if vena < 1.9 and q > 0.2:
                return R[1]
            if q > 0.7:
                return R[2]
            z = q + (0.04 if (x + y) % 2 else 0)
            return R[3] if z > 0.5 else R[4] if z > 0.28 else R[5]
        return f
    NOCHE = r("14143c 2c3c84 2c64b4 3c9cd4 7cdcec e0fff8")
    ROSA = r("541c44 a82c5c e85c74 fc9488 ffc89c fff4cc")
    bate = [0.8 + 0.2 * cos(2 * t + d) for d in (0, 0.5)]
    for lado, x, R, L, k in ((-1, 40, NOCHE, ("bcf4ff", "ffe488", "e8444c"), bate[0]), (1, 56, ROSA, ("ffe8a8", "fffce0", "7c3cb4"), bate[1])):
        y = 49 + v * lado
        ala(l, (x, y + 4), ABAJO, pinta(R, L, False), k, lado)
        ala(l, (x, y), ARRIBA, pinta(R, L, True), k, lado)
        # el ojo de cada ala
        for ox, oy, z in ((27, -25, 4.4), (25, 15, 3.4)):
            px, py = x + lado * ox * k, y + oy
            l.disco(px, py, z, R[0])
            l.disco(px, py, z - 1, L[1])
            l.disco(px, py, z - 2.2, L[2])
            l.punto(px - 1, py - 1, "ffffff")
        # manchas de oro entre las venas
        for g, q in ((-118, 19), (-100, 24), (-74, 23)):
            a = math.radians(g)
            px, py = x + lado * (-cos(a) * 0 + abs(cos(a)) * q * k + 4), y + sin(a) * q + 2
            l.rect(px, py, 2, 2, "ffe488")
    # cuerpos que se inclinan uno hacia el otro
    for lado, x, R in ((-1, 40, r("14143c 2c3c84 4c84cc a4e4f4 f4ffff")), (1, 56, r("541c44 a82c5c f07c7c ffcca4 fffcec"))):
        y = 49 + v * lado
        tubo(l, [(x - lado * 4, y - 9, 2.6), (x - lado * 1, y - 2, 4), (x + lado * 2, y + 8, 3.2), (x + lado * 3, y + 20, 2.4), (x + lado * 1, y + 27, 0.8)], R, lambda u, q, s, n: "ffe488" if u > 0.36 and int(s) % 5 == 0 else None, suave=0)
        hx, hy = x - lado * 4, y - 13
        elipse(l, hx, hy, 4.4, 4.2, R, suave=0)
        l.rect(hx - lado * 2 - 1, hy - 1, 2, 3, K)
        l.punto(hx - lado * 2 - (1 if lado > 0 else 0), hy - 1, "ffffff")
        # las antenas dibujan un corazón entre los dos
        p = [(hx, hy - 4), (hx + lado * 3, hy - 13), (hx + lado * 1, hy - 19 - v * lado * 0.3), (hx - lado * 3.4, hy - 19 - v * lado * 0.3), (48 + lado * 0.8, 24)]
        for a, b in curva(p, 16)[:, :2]:
            l.rect(a, b, 2, 2, K)
        for a, b in curva(p, 16)[:, :2]:
            l.punto(a, b, "ffe488")
    brillo(l, 48, 24, "ffb0b8", 2 if sin(2 * t) > 0 else 1)
    # pétalos y polvo de luz que dejan al volar
    for i in range(12):
        u = (i / 12 + t / (2 * pi)) % 1
        x, y = 48 + 15 * sin(i * 2.4 + u * 5) * (0.3 + u), 62 + 32 * u
        c = ("ffb0b8", "bcf4ff", "ffe488")[i % 3]
        if u < 0.92:
            l.rect(int(x), int(y), 2 if i % 2 else 1, 1, c)
    for i, (x, y) in enumerate(((4, 46), (92, 50), (48, 6), (12, 90), (84, 90))):
        if sin(t + i * 2.1) > -0.1:
            brillo(l, x, y)
    return l


FIGURAS = {"conejo_luna": (conejo, 110), "tejedora": (tejedora, 110), "bixi": (bixi, 120), "mariposas": (mariposas, 90)}

if __name__ == "__main__":
    for id in sys.argv[1:] or FIGURAS:
        f, ms = FIGURAS[id]
        ims = [f(i * 2 * pi / 24).img for i in range(24)]
        d = RAIZ / "assets/pesca"
        ims[0].save(d / f"pez_{id}.png", optimize=True)
        if id == "mariposas":
            ims[0].save(d / f"celestial_{id}.png", save_all=True, append_images=ims[1:], duration=ms, loop=0, disposal=0, blend=0)
        else:
            ims[0].save(d / f"mitico_{id}.webp", save_all=True, append_images=ims[1:], duration=ms, loop=0, lossless=True, method=4)
        print(id, ims[0].size)
