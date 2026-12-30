"""Las 12 decoraciones de la huerta de calabazas, Halloween, el bosque de setas y el café de gatos.

Uso: python3 herramientas/arte/decoraciones_otono.py [id ...]
"""

import math
import sys

import decoraciones_ciudades  # registra las anteriores primero
from decoraciones_2027 import guardar
from decoraciones_ciudades import NEGRO, PORCELANA
from formas import Lienzo, elipse, letras, tubo
from mueble import *
from mueble import D, deco
from ropa import MADERA, ORO, PAJA, ROJO, ROSA, VERDE, forma, r

VIEJOS = set(D)
CALABAZA = r("7c3010 c05418 e87c28 fcaa50 ffd898")
BLANCA = r("8c8468 c8bc98 ece4c8 fcf8e8 ffffff")
SETA = r("7c1420 b8282c e04840 fc8468 ffc4a8")
PIE = r("a88c6c d8c09c f0e4c8 fffaec ffffff")


def calabaza(l, x, y, a, b, R=CALABAZA, tallo=True):
    def gajos(u, v, t):
        k = u / max(0.25, math.sqrt(max(0.03, 1 - v * v)))
        if any(abs(k - g) < 0.09 for g in (-0.55, 0.05, 0.6)):
            return R[1]
    elipse(l, x, y, a, b, R, borde=False, dibujo=gajos)
    if tallo:
        l.rect(round(x), round(y - b) - 2, 2, 3, "4c7c3c")
        l.punto(round(x) + 2, round(y - b) - 2, "84b454")


# ------------------------------------------------------------------ Huerta de calabazas


@deco("escalera_cosecha", "izquierda", 40, 50)
def _(l, k):
    """Una escalerita de madera con calabazas, girasoles y manzanas en cada peldaño."""
    M = MADERA
    for x, d in ((5, -1), (33, 1)):
        l.linea([(x, 3), (x + d * 3, 48)], M[2], 3)
        l.linea([(x - 1, 3), (x - 1 + d * 3, 48)], M[4])
    for y, x, w in ((16, 3, 34), (32, 2, 36), (46, 1, 38)):
        l.rect(x, y, w, 3, M[3])
        l.rect(x, y, w, 1, M[4])
        l.rect(x, y + 2, w, 1, M[1])
    # arriba, girasoles en un balde
    vasija(l, 13, [(8, 4), (15, 3)], METAL)
    for x, y in ((9, 5), (17, 5), (13, 2)):
        for i in range(8):
            a = i * math.pi / 4
            l.disco(x + math.cos(a) * 2, y + math.sin(a) * 2, 0.6, ORO[3] if i % 2 else ORO[2])
        l.rect(x - 1, y - 1, 2, 2, "6c3c1c")
    calabaza(l, 26, 12, 5, 3.8, BLANCA)
    calabaza(l, 11, 26.5, 6.6, 5.4)
    for x, y in ((21, 29), (26, 29), (31, 29), (23, 26), (28, 26)):
        elipse(l, x + 0.5, y, 2.4, 2.4, ROJO, borde=False)
        l.punto(x, y - 1, "ffd4c8")
        l.punto(x + 1, y - 3, "4c7c3c")
    calabaza(l, 26, 40, 8.6, 6)
    calabaza(l, 9, 42, 4.6, 3.8, r("4c5c24 748434 a0ac4c ccd47c f0f0b0"))


@deco("cajon_calabazas", "frente", 40, 20)
def _(l, k):
    for x, y, a, b, R in ((8, 6, 6, 5, CALABAZA), (20, 5, 6, 4.6, BLANCA), (31, 6, 6, 5, CALABAZA), (14, 9, 5.6, 4.6, r("7c4c0c c08820 ecb83c fcdc78 fff4b8")), (26, 9, 5.6, 4.6, r("4c5c24 748434 a0ac4c ccd47c f0f0b0"))):
        calabaza(l, x, y, a, b, R)
    caja(l, 1, 11, 38, 9, MADERA, 4)
    for x in (3, 35):
        l.rect(x, 11, 2, 9, MADERA[1])
        l.punto(x, 13, MADERA[4])
        l.punto(x, 17, MADERA[4])
    # letrero con una calabaza pintada
    l.rect(15, 12, 10, 7, "fcf0d8")
    l.rect(15, 18, 10, 1, "d8bc94")
    elipse(l, 20, 15.6, 2.8, 2, CALABAZA, borde=False)
    l.punto(20, 13, "4c7c3c")


@deco("pastel_calabaza", "mesa", 25, 20, 3)
def _(l, k):
    vasija(l, 12, [(13, 11), (15, 11), (17, 7), (19, 6)], PORCELANA)
    elipse(l, 12, 10, 11, 4.6, r("8c5020 b87434 dca05c f0bc78 fce0b0"), borde=False, dibujo=lambda u, v, t: "b87434" if math.hypot(u, v) > 0.8 and int(math.atan2(v, u) * 7 + 30) % 2 else None)
    l.rect(1, 10, 22, 3, "c88444")
    for x in range(1, 23, 3):
        l.rect(x, 10, 1, 3, "f0bc78")
    elipse(l, 12, 9.4, 8.6, 3, r("a84818 d06420 e88434 f8a858"), borde=False)
    elipse(l, 12, 8, 3, 2, r("d8ccc0 fff8ec ffffff"), borde=False)
    l.punto(12, 5, "ffffff")
    for x, y in ((6, 9), (17, 10), (15, 8)):
        l.rect(x, y, 2, 1, "8c4c1c")
    sin_contorno(l, lambda l: [vapor(l, x, 4, k + i * 2, "fff8ec", 4) for i, x in enumerate((6, 18))])


# ------------------------------------------------------------------ Halloween


@deco("caldero", "derecha", 34, 38, 4)
def _(l, k):
    """Burbujea de verde sobre un fueguito."""
    F = r("e85020 fc9434 ffd860 fff8c0")
    for i, x in enumerate((9, 14, 19, 24)):
        h = 7 + (i * 2 + k * 3) % 4
        forma(l, [(x - 3, 37), (x - 1, 37 - h), (x + 1, 36 - h), (x + 4, 37)], F)
    for x, d in ((5, 1), (24, -1)):
        l.linea([(x, 37), (x + d * 6, 34)], MADERA[1], 2)
    vasija(l, 17, [(12, 13), (14, 12), (16, 13), (22, 15), (27, 12), (30, 7)], NEGRO)
    for s in (-1, 1):
        l.rect(17 + s * 9 - (s > 0), 28, 2, 9, NEGRO[1])
        l.linea([(17 + s * 14, 17), (17 + s * 16, 19), (17 + s * 15, 22)], NEGRO[3])
    V = r("1c6c30 3cac48 78dc5c bcfc8c f4ffd0")
    elipse(l, 17, 12, 12, 3, V, borde=False)
    for i, (x, y, a) in enumerate(((11, 10, 2.6), (18, 9, 3.4), (24, 11, 2.2))):
        a = a * (0.7 + 0.3 * ((k + i) % 3) / 2)
        elipse(l, x, y, a, a, V, borde=False)
        l.punto(x - 1, y - 1, "ffffff")
    sin_contorno(l, lambda l: [l.rect(8 + i * 15, 5 - (k + i * 2) % 4, 2, 2, V[2 + i]) for i in range(2)])
    l.rect(7, 13, 3, 5 + k % 2, V[2])
    l.rect(7, 13, 1, 5 + k % 2, V[3])
    l.rect(23, 13, 2, 3, V[1])


@deco("calabaza_farol", "frente", 38, 20, 4)
def _(l, k):
    """Tres calabazas talladas; la vela tiembla adentro."""
    L = ("ffe070", "fff4a8", "ffd050", "fff0a0")[k]

    def cara(x, y, F):
        # el tallado deja ver el grosor de la cáscara
        for dx, dy, c in ((0, -1, "6c240c"), (-1, 0, "6c240c"), (1, 0, "6c240c"), (0, 0, L)):
            letras(l, x + dx, y + dy, F, c)
    calabaza(l, 6, 13.4, 6, 5.6)
    calabaza(l, 32, 13.4, 5.6, 5.6)
    calabaza(l, 19, 11, 9.4, 8.6)
    cara(13, 7, ("..#.....#..", ".##.....##.", "###.....###", "...........", "#...#.#...#", "###########", ".##.###.##.", "....#.#...."))
    cara(3, 11, ("##..##", "......", "#.##.#", ".####."))
    cara(29, 11, ("#...#", "##.##", ".....", "#####", ".#.#."))
    l.rect(1, 19, 36, 1, "5c2410")


@deco("murcielagos_papel", "techo", 19, 38, 4)
def _(l, k):
    """Murciélagos de papel que aletean colgados de un hilo."""
    S = ((5, 12), (13, 22), (6, 33))
    for i, (x, y) in enumerate(S):
        a = (-1, 0, 1, 0)[(k + i) % 4]
        c = ("5c4080", "7c58a4", "5c4080")[i]
        for s in (-1, 1):
            for j, h in ((1, 3), (2, 2), (3, 3), (4, 2), (5, 1)):
                l.rect(x + s * j, y - 1 + round(a * j * 0.45), 1, h, c)
        l.rect(x - 1, y - 2, 3, 5, c)
        l.punto(x - 1, y - 3, c)
        l.punto(x + 1, y - 3, c)
        l.punto(x - 1, y - 1, "ffd860")
        l.punto(x + 1, y - 1, "ffd860")

    def hilos(l):
        for x, y in S:
            for j in range(y - 3):
                if not l.hay(x, j):
                    l.punto(x, j, "b4a4cc")
    sin_contorno(l, hilos)


# ------------------------------------------------------------------ Bosque de setas


@deco("setas_luz", "izquierda", 38, 40, 2)
def _(l, k):
    """Un tronco con setas que brillan despacio."""
    C = r("1c5474 3c9cac 6cd4cc b4fce4 f0fff8") if k else r("1c4c68 2c8098 4cb0b4 84dcc8 d0f8e8")
    T = r("3c2418 5c3c28 80583c a87c54 d0a87c")
    for y in range(28, 40):
        l.rect(2, y, 34, 1, T[3] if y < 30 else T[2] if y < 35 else T[1])
    for x, y, w in ((6, 32, 8), (18, 34, 10), (10, 37, 7), (25, 31, 6)):
        l.rect(x, y, w, 1, T[1] if y < 35 else T[0])
    elipse(l, 32, 34, 4.4, 5.6, r("5c3c28 c49868 dcb888 f0d8b0"), dibujo=lambda u, v, t: "a87c54" if 0.4 < math.hypot(u, v) < 0.62 else None)
    for x in range(3, 30, 4):
        l.rect(x, 27, 3, 2, "5c9c4c")
        l.punto(x + 1, 26, "94cc6c")
    for x, y, a, h in ((13, 9, 9.5, 19), (27, 16, 7, 12), (5, 20, 4.4, 8), (20, 23, 3.4, 5)):
        l.rect(round(x) - 1, round(y), 3, h, PIE[2])
        l.rect(round(x) - 1, round(y), 1, h, PIE[4])
        l.rect(round(x) + 1, round(y), 1, h, PIE[1])
        for j in range(int(a * 0.8) + 1):
            w = a * math.sqrt(max(0, 1 - (1 - (j + 0.5) / (a * 0.8 + 1)) ** 2))
            for i in range(round(x - w), round(x + w) + 1):
                u = (i - x) / a
                l.punto(i, y - a * 0.8 + j, C[4] if j < 2 and u < 0 else C[3] if u < -0.1 else C[2] if u < 0.55 else C[1])
        l.rect(round(x - a), round(y) + 1, round(a * 2) + 1, 1, C[4] if k else C[3])
        for i, j in ((-0.5, -0.35), (0.1, -0.55), (0.5, -0.25)):
            l.rect(round(x + a * i), round(y + a * j), 2 if a > 5 else 1, 1, "ffffff")
    if k:
        sin_contorno(l, lambda l: [l.punto(x, y, "c8fff0") for x, y in ((24, 4), (34, 8), (1, 12), (19, 2), (36, 21))])


@deco("casita_seta", "derecha", 34, 40, 2)
def _(l, k):
    """Una casita de seta; sale humo de la chimenea."""
    l.rect(24, 3, 4, 9, "a86c54")
    l.rect(24, 3, 1, 9, "d09c7c")
    l.rect(23, 2, 6, 2, "7c4438")
    vasija(l, 17, [(19, 9), (26, 10), (35, 11), (38, 12)], PIE)
    for y in range(4, 21):
        w = 16 * math.sqrt(max(0, 1 - ((21 - y) / 18) ** 2))
        for x in range(round(17 - w), round(17 + w) + 1):
            l.punto(x, y, tono(SETA, (x - 1) / 32, (y - 4) / 17))
    l.rect(2, 20, 31, 2, PIE[1])
    l.rect(2, 20, 31, 1, PIE[3])
    for x, y, a in ((8, 15, 2.6), (16, 8, 2.6), (25, 14, 2.8), (17, 16, 1.6), (11, 9, 1.4)):
        elipse(l, x, y, a, a * 0.8, r("e0c4b8 fff4ec ffffff"), borde=False)
    # puerta redonda y ventana con luz
    elipse(l, 13, 31, 4.6, 6, MADERA, borde=False)
    l.rect(9, 32, 9, 6, MADERA[2])
    l.rect(9, 32, 1, 6, MADERA[3])
    l.rect(13, 27, 1, 11, MADERA[1])
    l.punto(16, 33, ORO[4])
    elipse(l, 23, 29, 3.4, 3.4, (MADERA[1], "ffe48c", "fff4b8"))
    l.rect(23, 26, 1, 6, MADERA[1])
    l.rect(20, 29, 6, 1, MADERA[1])
    l.rect(1, 38, 32, 2, "5c9c4c")
    for x in range(2, 32, 4):
        l.rect(x, 37, 1, 2, "94cc6c")
    flor(l, 5, 36, ROSA, rad=1)
    flor(l, 29, 36, r("7c4c0c d09020 f4bc3c ffe48c fff4b0"), rad=1)


@deco("zorro_dormido", "frente", 36, 19, 2)
def _(l, k):
    """Un zorro enroscado; respira despacio."""
    Z = r("6c2c10 b85420 e07c34 f4a45c ffd09c")
    B = r("d8c4b0 f8ecdc ffffff")
    elipse(l, 18, 17, 17, 2, r("4c7c3c 5c9c4c 84c464"), borde=False)
    elipse(l, 18, 11 - k * 0.5, 14, 7.4 + k * 0.5, Z, borde=False)
    # la cola da la vuelta por delante
    tubo(l, [(31, 10, 3), (32, 14, 3.6), (25, 16, 3.6), (17, 16, 2.8)], Z, borde=False)
    tubo(l, [(19, 16, 2.8), (15, 16, 1.8), (13, 15.6, 0.9)], B, borde=False)
    l.linea([(29, 9), (28, 12), (21, 13)], Z[1])
    for x, d in ((4, -1), (12, 1)):
        forma(l, [(x - 2, 8), (x + d, 1), (x + 4, 8)], Z)
        l.rect(x + (d > 0), 5, 1, 2, "4c2c24")
    elipse(l, 9, 10.6, 7, 5, Z, borde=False)
    elipse(l, 7, 13, 5, 2.6, B, borde=False)
    for x in (4, 10):
        l.rect(x, 10, 3, 1, "4c2c24")
        l.punto(x - 1, 9, "4c2c24")
    l.rect(6, 12, 2, 2, "2c1c20")


# ------------------------------------------------------------------ Café de gatos


@deco("arbol_gato", "izquierda", 38, 50, 4)
def _(l, k):
    """Un árbol rascador con una gata negra arriba que mueve la cola."""
    C = r("8c6c54 c4a484 e4ccac f8e8d0 ffffff")
    for x, y, h in ((10, 17, 30), (27, 29, 18)):
        l.rect(x, y, 5, h, PAJA[2])
        for j in range(0, h, 2):
            l.rect(x, y + j, 5, 1, PAJA[3])
        l.rect(x + 4, y, 1, h, PAJA[1])
    for x, y, w in ((2, 15, 22), (18, 27, 19), (1, 45, 36)):
        l.rect(x, y, w, 4, C[2])
        l.rect(x, y, w, 1, C[4])
        l.rect(x, y + 3, w, 1, C[1])
    # la casita de abajo
    l.rect(17, 33, 19, 12, "d88ca4")
    l.rect(17, 33, 19, 1, "f8b8c8")
    l.rect(35, 33, 1, 12, "a85c78")
    elipse(l, 26, 40, 5, 5, r("4c2434 5c2c40 5c2c40"), borde=False)
    l.rect(21, 41, 11, 4, "5c2c40")
    for x in (24, 28):
        l.rect(x, 39, 1, 2, "c8f078")
    # la gata
    N = NEGRO
    d = (0, 1, 2, 1)[k]
    tubo(l, [(18, 13, 1.4), (22, 17, 1.4), (22 + d, 22, 1.3), (20 + d * 2, 25, 1)], N, borde=False)
    elipse(l, 13, 11, 7, 4.6, N, borde=False)
    elipse(l, 8, 7, 4.8, 4.2, N, borde=False)
    for x in (4, 10):
        forma(l, [(x - 1, 5), (x + (x > 7), 0), (x + 3, 5)], N[:4])
    for x in (5, 9):
        l.rect(x, 6, 2, 1 if k == 2 else 2, "c8f078" if k != 2 else "5c586c")
    l.punto(8, 9, "f0849c")
    # ratoncito colgado
    l.rect(32, 31, 1, 0, "8c6c54")
    l.linea([(3, 19), (3, 25 + d // 2)], "8c6c54")
    elipse(l, 3.5, 28 + d // 2, 2.2, 2.6, r("5c6478 8c94a8 b8c0d0 dce4ec"), borde=False)


@deco("gato_cojin", "frente", 38, 19, 2)
def _(l, k):
    G = r("7c3c18 c46c28 f09840 fcbc70 ffe0ac")
    P = r("3c5c7c 5888a8 84b4cc b4dce4 e4f8f8")
    elipse(l, 19, 15, 18, 4, P, borde=False)
    for x in (1, 36):
        l.rect(x, 12, 2, 3, P[4])
    elipse(l, 21, 9.6 - k * 0.5, 12, 6 + k * 0.5, G, borde=False)
    for x in (18, 23, 28):
        l.linea([(x, 4 - k), (x + 1, 8)], G[1], 2)
    tubo(l, [(32, 10, 2), (32, 14, 2.2), (24, 15, 2), (17, 15, 1.6)], G, lambda u, v, s, t: G[1] if int(s) % 6 < 2 else None, borde=False)
    for x, d in ((5, 0), (12, 2)):
        forma(l, [(x - 1, 7), (x + d, 1), (x + 4, 7)], G)
    elipse(l, 9.5, 9.6, 6.6, 5, G, borde=False)
    l.rect(9, 5, 1, 3, G[1])
    l.rect(7, 5, 1, 2, G[1])
    l.rect(11, 5, 1, 2, G[1])
    elipse(l, 9.5, 12, 3.4, 2, r("e4ccac fff4e4 ffffff"), borde=False)
    for x in (5, 11):
        l.rect(x, 10, 3, 1, "4c2418")
    l.rect(9, 11, 2, 1, "f0849c")
    if k:
        sin_contorno(l, lambda l: letras(l, 0, 0, ("###", "..#", ".#.", "###"), "fff8ec"))


@deco("latte_gato", "repisa", 22, 18, 3)
def _(todo, k):
    l = Lienzo(22, 17)
    B = r("a8687c dc94a8 f8bccc ffdce4 fff4f4")
    vasija(l, 10, [(14, 9), (15, 8), (16, 5)], B)
    vasija(l, 9, [(6, 7), (9, 7), (12, 6), (13, 4)], B)
    l.linea([(16, 8), (19, 8), (19, 11), (16, 12)], B[2], 1)
    elipse(l, 9.4, 6, 6.6, 2, r("8c5430 b8784c d49c6c"), borde=False)
    # la espuma es un gatito que se asoma
    F = r("d8c4b0 f8ecdc ffffff")
    elipse(l, 9.4, 4, 4.4, 2.8, F, borde=False)
    for x in (6, 12):
        l.rect(x - (x < 9), 0, 2, 2, "ffffff")
        l.punto(x - (x < 9) + (x > 9), 0, "f8a8b8")
    l.punto(8, 3, "4c2c24")
    l.punto(11, 3, "4c2c24")
    l.rect(9, 4, 2, 1, "f0849c")
    todo.pegar(l, 0, 1)
    sin_contorno(todo, lambda l: vapor(l, 19, 6, k, "fff8ec", 4))


if __name__ == "__main__":
    nuevas = [i for i in D if i not in VIEJOS]
    for id in sys.argv[1:] or nuevas:
        guardar(id)
    print(len(nuevas), "decoraciones")
