"""Los míticos de Matcha Lake, a 96x96, dibujados pixel a pixel con las formas de herramientas/arte.

Uso: python3 herramientas/guardian/miticos_matcha.py [id ...]
Guarda pez_<id>.png y la secuencia: mitico_<id>.webp.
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


FIGURAS = {"conejo_luna": (conejo, 110), "bixi": (bixi, 120)}

if __name__ == "__main__":
    for id in sys.argv[1:] or FIGURAS:
        f, ms = FIGURAS[id]
        ims = [f(i * 2 * pi / 24).img for i in range(24)]
        d = RAIZ / "assets/pesca"
        ims[0].save(d / f"pez_{id}.png", optimize=True)
        ims[0].save(d / f"mitico_{id}.webp", save_all=True, append_images=ims[1:], duration=ms, loop=0, lossless=True, method=4)
        print(id, ims[0].size)
