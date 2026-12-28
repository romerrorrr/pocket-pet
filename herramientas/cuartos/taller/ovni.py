"""Visiting UFO: una nave redonda y de buen humor, con aliens pequeños y dormilones. Lila, lima y naranja.

Es uno de los cuartos de temática diferente (la regla del 15%)."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "231a3c"
L = ("8d79bd", "ab97d6", "c0afe4", "d9cdf3")  # lila
M = ("4b3d7a", "6a59a0", "8a78c0", "b7a8e2")  # metal morado
G = ("3f7a3a", "6db33f", "a4dc52", "d8f58c")  # lima
N = ("b4502f", "ee8242", "ffab63", "ffd7a0")  # naranja
C = ("d5cbe6", "f1ecfa", "ffffff")
T = ("2b5a72", "3f8ea0", "74c8cc")
ROSA = ("c5588a", "ee86ae", "ffc0d4")


def alien(l, x, y, r=G, dormido=False):
    """Alien de 13x13: antenitas, cabeza grande, ojos enormes y brillantes, y manitos."""
    for a, b, c in ((3, 1, 0), (9, 11, 12)):
        l.punto(x + a, y - 2, r[1])
        l.punto(x + b, y - 3, r[1])
        l.rect(x + c, y - 5, 2, 2, N[2] if r is G else r[3])
        l.punto(x + c, y - 5, C[2])
    for j, w in enumerate((7, 11, 13, 13, 13, 13, 11, 7)):
        l.rect(x + 6 - w // 2, y - 1 + j, w, 1, r[2] if j < 6 else r[1])
        l.punto(x + 6 - w // 2, y - 1 + j, r[3])
    l.rect(x + 4, y - 1, 4, 1, r[3])
    for a in (2, 8):
        if dormido:
            l.rect(x + a, y + 3, 3, 1, X)
            l.punto(x + a - 1 + (a > 2), y + 2, X)
            l.punto(x + a + 3 - (a > 2), y + 2, X)
        else:
            l.rect(x + a, y + 1, 3, 4, X)
            l.punto(x + a + (2 if a == 2 else 0), y + 1, r[2])
            l.punto(x + a + (0 if a == 2 else 2), y + 4, r[2])
            l.punto(x + a + (0 if a == 2 else 1), y + 1 + (a == 2), C[2])
            l.punto(x + a + (1 if a == 2 else 2), y + 1, C[2])
    l.rect(x + 5, y + 5, 3, 1, X)
    l.punto(x + 1, y + 4, ROSA[1])
    l.punto(x + 11, y + 4, ROSA[1])
    l.rect(x + 3, y + 7, 7, 2, r[2])
    l.rect(x + 5, y + 7, 3, 2, r[3])
    l.rect(x + 2, y + 8, 2, 1, r[1])
    l.rect(x + 9, y + 8, 2, 1, r[1])


def hongo(l, x, y, r=ROSA, alto=5, w=7):
    l.rect(x + w // 2 - 1, y - alto, 3, alto, C[0])
    l.rect(x + w // 2 - 1, y - alto, 1, alto, C[2])
    for j, q in enumerate((2, 1, 0, 0)):
        l.rect(x + q, y - alto - 3 + j, w - q * 2, 1, r[2] if j == 0 else r[1] if j < 3 else r[0])
    l.punto(x + 2, y - alto - 2, C[2])
    l.punto(x + w - 3, y - alto - 1, C[2])


def platillo(l, x, y, w=21, luces=True):
    """Platillo volador con cúpula."""
    c = x + w // 2
    for j, a in enumerate((5, 7, 9, 9)):
        l.rect(c - a // 2, y + j, a, 1, T[2] if j else C[2])
        l.punto(c + a // 2, y + j, T[1])
    for j, a in enumerate((w - 8, w - 2, w, w - 6, w - 12)):
        l.rect(c - a // 2, y + 4 + j, a, 1, (M[3], M[3], M[2], M[1], M[0])[j])
    if luces:
        for q in range(c - w // 2 + 2, c + w // 2 - 1, 4):
            l.rect(q, y + 6, 2, 1, N[2])


def vaca(l, x, y, r=("fff6ee", "d9c8c8")):
    l.rect(x, y, 9, 5, r[0])
    l.rect(x, y + 4, 9, 1, r[1])
    l.rect(x + 2, y, 3, 2, "4b3a4a")
    l.rect(x + 6, y + 2, 2, 2, "4b3a4a")
    l.rect(x - 3, y - 1, 4, 4, r[0])
    l.rect(x - 3, y + 2, 3, 1, ROSA[1])
    l.punto(x - 2, y, "2a2030")
    for a in (1, 3, 6, 8):
        l.rect(x + a, y + 5, 1, 2, r[1])


class Ovni(Cuarto):
    id = "ovni"
    X = X
    foco = 97
    horizonte = 44
    sol = (92, 16)
    cielos = dict(
        dia=("7cc4dc", "a4dce0", "cdeedc", "fbf3cf"),
        amanecer=("9a8fd2", "cfa6d8", "f6bccb", "ffe3bd"),
        atardecer=("5a4a9c", "a85a9c", "ee7f84", "ffc684"),
        noche=("120f35", "221a55", "39297a", "5a409a"),
    )
    nubes = ((70, 9, 24), (188, 17, 26), (20, 20, 20))
    muro_id = ("ranitas", "Sleeping alien pods", "Furniture", "piso")
    esquina_id = ("tubo", "Mushroom tube", "Plants", "piso")
    ventana_nombre = "Cockpit window & controls"
    marco_capas = ((M[3], M[2], M[1]), (C[1], M[3], M[2]), (C[2], C[1], C[0]), (C[1], C[0], M[2]), (M[2], M[1], M[0]))
    marco_borde = M[0]
    nevera_marco = (M[3], G[2])

    def pared(self, l, x, y, w, h):
        moteado(l, x, y, w, h, L, 5 + x)
        for q in range(x - x % 24, x + w, 24):  # láminas con remaches
            if q >= x:
                l.rect(q, y, 1, h, L[0])
            if x <= q + 1 < x + w:
                l.rect(q + 1, y, 1, h, L[3])
            for k in range(y + 4, y + h - 1, 20):
                if x <= q + 4 < x + w:
                    l.punto(q + 4, k, L[3])
                    l.punto(q + 4, k + 1, L[0])

    def zocalo(self, l, x, y, w, h):
        l.rect(x, y, w, h, M[1])
        l.rect(x, y, w, 1, C[2])
        l.rect(x, y + 1, w, 2, C[0])
        l.rect(x, y + 3, w, 1, M[0])
        for q in range(x - x % 16, x + w, 16):
            for j in range(h - 9):
                for i in range(12):
                    if x <= q + 2 + i < x + w and not (i in (0, 11) and j in (0, h - 10)):
                        b = i in (0,) or j == 0
                        l.punto(q + 2 + i, y + 5 + j, M[2] if b else M[0] if i == 11 or j == h - 10 else M[1])
            for a in (6, 7, 8, 9):
                if x <= q + a < x + w:
                    l.rect(q + a, y + 5 + (h - 9) // 2 - 1, 1, 2, G[2] if a < 9 else G[1])
        l.rect(x, y + h - 3, w, 1, G[2])
        l.rect(x, y + h - 2, w, 2, M[0])

    def piso(self, l, x, y, w, h, plano=False):
        baldosas((M[2], "9c8bcd"), M[1], (M[3], "b7a8e2"), 20)(l, x, y, w, h, plano)

    def techo(self, l, w):
        l.rect(0, 0, w, 7, M[1])
        l.rect(0, 0, w, 1, M[0])
        l.rect(0, 7, w, 3, C[0])
        l.rect(0, 7, w, 1, C[2])
        l.rect(0, 10, w, 1, M[1])
        l.rect(0, 11, w, 1, L[0])
        for x in range(8, w, 20):
            l.rect(x, 2, 9, 4, M[0])
            l.rect(x + 1, 3, 7, 2, (G[2], N[2], ROSA[1])[x // 20 % 3])
            l.rect(x + 1, 3, 4, 1, (G[3], N[3], ROSA[2])[x // 20 % 3])

    def izquierda(self, l):
        # compuerta redonda
        for y in range(24, 118):
            q = max(0, 10 - (y - 24)) ** 2 // 10
            l.rect(0, y, 27 - q, 1, M[0])
            l.rect(0, y, 25 - q, 1, C[0])
            l.rect(0, y, 21 - q, 1, M[2])
        l.disco(8, 58, 9, M[0])
        l.disco(8, 58, 8, T[1])
        l.disco(6, 56, 4, T[2])
        for y in (80, 88, 96):
            l.rect(2, y, 15, 2, M[1])
            l.rect(2, y, 15, 1, M[3])
        for y in range(108, 118):
            for x in range(0, 24):
                l.punto(x, y, N[1] if (x + y) // 4 % 2 else X)

    def muro(self, l):
        # panel con cápsulas de gel donde duermen las ranitas
        for y in range(11, 118):
            q = 4 if y < 13 else 2 if y < 15 else 0
            l.rect(154 + q, y, 92 - q * 2, 1, M[0])
            l.rect(155 + q, y, 90 - q * 2, 1, C[0])
            l.rect(157 + q, y, 86 - q * 2, 1, M[2])
        l.rect(160, 11, 80, 1, C[2])
        for y in range(14, 56):
            for x in range(158, 243):
                if trama(x, y) < 0.1:
                    l.punto(x, y, M[3])
        # retrato del capitán
        l.rect(212, 16, 24, 24, X)
        caja(l, 213, 17, 22, 22, (N[0], N[1], N[3]))
        l.rect(215, 19, 18, 18, "2d2560")
        for x, y in ((217, 21), (230, 23), (218, 31), (231, 31)):
            l.punto(x, y, C[2])
        alien(l, 217, 26)
        l.rect(218, 34, 13, 3, N[1])
        l.rect(223, 34, 3, 3, G[3])
        # repisa
        l.rect(157, 55, 86, 1, M[0])
        caja(l, 157, 56, 86, 4, (M[1], C[0], C[2]))
        for x in range(162, 240, 12):
            l.rect(x, 58, 3, 1, G[2])
        for k, x in enumerate((158, 180, 202, 224)):
            for y in range(63, 115):
                a = 0 if 69 <= y <= 109 else 1 if 66 <= y <= 112 else 3
                l.rect(x + a, y, 19 - a * 2, 1, M[0])
                if 64 <= y < 114:
                    l.rect(x + a + 1, y, 17 - a * 2, 1, C[0] if y < 67 or y > 110 else (T[2] if k % 2 else "8fdc9c"))
            for y in range(67, 111):
                for i in range(2, 17):
                    t = (y - 67) / 44
                    if trama(x + i, y) < t * 0.8:
                        l.punto(x + i, y, T[1] if k % 2 else G[1])
            l.rect(x + 3, 69, 2, 26, "e8fff4")
            for a, b in ((12, 74), (14, 82), (6, 99), (13, 104), (10, 70)):
                l.punto(x + a, b, "e8fff4")
            alien(l, x + 3, 96, G if k % 2 else ("c07a2f", N[1], N[2], N[3]), dormido=True)

    def hueco(self, x, y):
        return abs((x - 113) / 33.6) ** 3 + abs((y - 48) / 30.8) ** 3 <= 1

    def hueco_visita(self, x, y):
        return abs((x - 129.5) / 98) ** 6 + abs((y - 44) / 33) ** 4 <= 1

    def barrotes(self, l, h):
        for k in range(16):  # brillo de la burbuja
            for j in (0, 1, 5):
                x, y = 88 + k + j, 38 - k
                if h[y, x]:
                    l.punto(x, y, "e8fbf4")

    def barrotes_visita(self, l, h):
        for x0 in (44, 190):
            for k in range(20):
                for j in (0, 1, 6):
                    if h[40 - k, x0 + k + j]:
                        l.punto(x0 + k + j, 40 - k, "e8fbf4")

    def mueble(self, l):
        # tablero de mandos
        l.rect(68, 85, 90, 4, M[0])
        caja(l, 69, 85, 88, 3, (M[2], C[0], C[2]))
        for y in range(89, 118):
            q = 1 if y < 112 else 2 + (y - 112)
            l.rect(69 + q, y, 88 - q * 2, 1, M[1] if y < 113 else M[0])
        l.rect(70, 89, 86, 1, M[3])
        l.rect(74, 92, 34, 17, X)
        l.rect(75, 93, 32, 15, "1f4a48")
        for r in (3, 6):  # radar
            for a in range(24):
                l.punto(round(90 + r * 1.6 * math.cos(a / 3.8)), round(100 + r * math.sin(a / 3.8)), G[1])
        l.linea([(90, 100), (98, 95)], G[3], 1)
        l.rect(84, 97, 2, 1, N[2])
        l.punto(97, 103, ROSA[1])
        for j in range(3):
            for i in range(5):
                c = (G, N, ROSA, T, G)[(i + j * 2) % 5]
                l.rect(113 + i * 8, 92 + j * 6, 6, 4, X)
                l.rect(114 + i * 8, 92 + j * 6, 4, 3, c[1])
                l.rect(114 + i * 8, 92 + j * 6, 4, 1, c[2])
        l.rect(76, 111, 74, 1, G[2])
        # lámpara de medusa
        co.velador(l, ("e6cbe8", "f8e6f4", "ffffff"), (M[0], M[2], C[1]), 7, (5, 9, 11, 13, 14, 15, 15, 15), ROSA[1])
        for x in (80, 84, 89, 92):
            l.rect(x, 76, 1, 3 if x % 2 else 2, ROSA[2])
        # hongo en matera
        co.matera(l, 104, 85, (N[0], N[1], N[3]), 6, 9)
        hongo(l, 99, 79, ROSA, 6, 9)
        hongo(l, 105, 79, G, 2, 5)

    def esquina(self, l):
        # tubo de vidrio con hongos y un alien
        l.rect(328, 108, 32, 10, M[0])
        caja(l, 329, 109, 31, 8, (M[1], C[0], C[2]))
        l.rect(332, 112, 26, 2, G[2])
        l.rect(328, 36, 32, 9, M[0])
        caja(l, 329, 37, 31, 7, (M[1], C[0], C[2]))
        l.rect(330, 45, 30, 63, T[2])
        for y in range(45, 108):
            for x in range(330, 360):
                if trama(x, y) < (y - 45) / 75:
                    l.punto(x, y, "8fdc9c")
        l.rect(330, 45, 1, 63, M[1])
        l.rect(359, 45, 1, 63, M[1])
        l.rect(333, 48, 2, 40, "e8fff4")
        l.rect(330, 103, 30, 5, G[0])
        for x in range(330, 360, 2):
            l.rect(x, 102, 1, 1, G[1])
        hongo(l, 332, 103, ROSA, 22, 11)
        hongo(l, 347, 103, N, 13, 9)
        hongo(l, 341, 103, G, 6, 7)
        alien(l, 343, 78)
        l.rect(347, 87, 9, 1, G[1])
        for x, y in ((338, 62), (350, 56), (354, 66), (343, 52)):
            l.punto(x, y, "ffffff")
            l.punto(x + 1, y, "e8fff4")

    def adornos(self, l):
        # luna, estrella y planeta que cuelgan del techo
        for x, y, k in ((252, 24, 0), (330, 22, 1)):
            l.rect(x, 11, 1, y - 11, M[0])
        l.disco(330, 26, 4, N[1])
        l.disco(329, 25, 2, N[2])
        l.linea([(324, 28), (336, 24)], G[2], 1)

    def tapete(self, l):
        tapete_ovalo(l, (G[1], G[2], G[1], C[1], G[2], G[3], G[2]), G[0], 158, 139, 90, 13)
        for x, y in ((90, 134), (104, 146), (226, 134), (214, 147), (140, 149), (122, 131), (236, 141)):
            l.rect(x, y, 6, 2, ROSA[1])
            l.rect(x + 1, y - 1, 4, 1, ROSA[2])
        cojin(l, (N[0], N[1], N[2], X))

    # --- el campo de abajo, con otra nave llevándose una vaca
    def lejos(self, l, luces):
        pa.cerros(l, 34, 4, "a6d6b4", 23, 1, 2, "c2e6bf")
        pa.cerros(l, 41, 3, "7fc08c", 16, 3, 1.5, "a4d890")

    def medio(self, l, luces):
        pa.cerros(l, 49, 3, "8fcc62", 29, 0.5, 1, "b9e67c")
        # círculos en el cultivo
        for cx, cy, r in ((166, 57, 9), (184, 60, 5), (70, 58, 8), (56, 62, 4)):
            for a in range(60):
                l.punto(round(cx + r * 1.8 * math.cos(a / 9.5)), round(cy + r * 0.45 * math.sin(a / 9.5)), "e3f29a")
            l.rect(cx - 3, cy, 7, 1, "e3f29a")
        # la otra nave, con una vaca a medio camino
        for y in range(23, 60):
            a = 3 + (y - 23) // 5
            for x in range(200 - a, 201 + a):
                if trama(x, y) < 0.42:
                    l.punto(x, y, "fff6b0")
        platillo(l, 188, 14, 25)
        vaca(l, 197, 38)
        for q in range(190, 211, 4):
            luces.append((q, 20, 2, 1, 0))
        # granero y silo
        pa.casa(l, 146, 41, 15, 53, ("d8604f", "a8443f"), ("7a4660", "5a3350", "9c6480"), luces, 3, "fff0c4", forma="frente", ventanas=False)
        l.rect(150, 46, 6, 7, "fff0dc")
        l.linea([(150, 46), (155, 52)], "a8443f", 1)
        l.linea([(155, 46), (150, 52)], "a8443f", 1)
        luces.append((152, 41, 3, 2, 0.1))
        l.rect(163, 38, 6, 15, "d9cdf3")
        l.rect(167, 38, 2, 15, "ab97d6")
        l.rect(163, 36, 6, 2, "8a78c0")
        for x in (98, 40, 212, 236, 14):
            pa.copa(l, x, 44 + x % 5, 6, ("4a8f4c", "6db35a", "9ad468", "cdee90"), x, ("8a6a72", "ab8a90"), 55)

    def cerca(self, l, luces):
        for y in range(61, 74):
            for x in range(260):
                if y > 63 + 2 * math.sin(x / 14):
                    l.punto(x, y, "6db35a" if trama(x, y) < 0.55 else "82c45e")
        for x, y in ((196, 65), (62, 67), (228, 67)):  # la de la ventana está en js/ventanas2027.js
            vaca(l, x, y - 3)
        pa.cerca_madera(l, 0, 260, 74, ("a88a98", "e8dce6", "ffffff"))
        for x in (104, 128, 152, 80, 176, 212, 36):
            for c, d in (((ROSA[1], ROSA[2]), 0), ((N[2], "fff6cf"), 5)):
                l.estrella(x + d, 65 + d % 3, c[0], c[1])

    def porche(self):
        def techo(l, c):
            co.techo_liso(X, (M[0], M[1], M[3]), C[1], G[2])(l, c)
            for x in range(7, 260, 13):
                l.rect(x, 2, 4, 2, (G[2], N[2], ROSA[1])[x // 13 % 3])

        def cara(l, x, y):
            l.disco(x + 10, y + 16, 8, X)
            l.disco(x + 10, y + 16, 7, T[1])
            l.disco(x + 8, y + 14, 4, T[2])
            alien(l, x + 4, y + 15)
            for k in range(3):
                l.rect(x + 4, y + 30 + k * 4, 12, 2, M[1])
                l.rect(x + 4, y + 30 + k * 4, 12, 1, C[2])
            for j in range(12):
                for i in range(16):
                    l.punto(x + 2 + i, y + 46 + j, N[1] if (i + j) // 3 % 2 else X)

        def nave(l, c):
            # platillo de juguete sobre un pedestal
            l.rect(232, 98, 15, 12, X)
            caja(l, 233, 98, 13, 11, (M[0], M[1], M[3]))
            t = Lienzo(33, 16)
            platillo(t, 3, 2, 27)
            t.contorno(X)
            l.pegar(t, 223, 87)
            for x in (228, 236, 244):
                l.rect(x, 97, 3, 1, N[2])

        return dict(
            borde=X, pared=L, piso=(M[0], M[1], M[2], M[2], M[3]), madera=(M[0], M[1], M[2], M[3], C[1]),
            poste=(M[1], C[0], C[2]), banca=(M[0], M[1], M[2], M[3], C[0]), jardinera=(N[0], N[1], N[2]),
            cortina=(ROSA[0], ROSA[1], ROSA[2]), hojas=G[:3], flores=(ROSA[1], ROSA[2], "fff6cf"),
            tapete=(G[1], G[0], G[3]), farol=co.farol_colgante(X, (ROSA[0], ROSA[1], ROSA[2]), (5, 9, 11, 13, 13)),
            cubierta=techo, hoja=co.puerta(X, (M[1], C[0], C[2]), (T[1], T[2]), N[2], None, detalle=cara),
            baranda=co.baranda(X, (M[1], M[3], C[2]), 10, 4, "recta"), objeto=nave,
        )

    def visita(self, l):
        co.alfeizar(l, (M[1], C[0], C[2]))
        for x0 in (2, 239):
            for k, y in enumerate((20, 40, 60)):
                l.rect(x0, y, 19, 15, X)
                caja(l, x0 + 1, y + 1, 17, 13, (M[1], M[2], M[3]))
                if k == 1:
                    alien(l, x0 + 3, y + 4, G if x0 < 9 else ("c07a2f", N[1], N[2], N[3]))
                else:
                    for i in range(6):
                        c = (G, N, ROSA, T)[(i + k) % 4]
                        l.rect(x0 + 3 + i % 3 * 5, y + 3 + i // 3 * 5, 4, 3, c[1])
                        l.rect(x0 + 3 + i % 3 * 5, y + 3 + i // 3 * 5, 4, 1, c[2])
        hongo(l, 46, 78, ROSA, 7, 11)
        hongo(l, 56, 78, N, 3, 7)
        alien(l, 202, 69)

    def objetos(self):
        r = (M[1], M[2], M[3])

        def nev(l):
            # cápsula fría con ojo de buey
            l.disco(14, 14, 9, X)
            l.disco(14, 14, 8, T[1])
            l.disco(12, 12, 5, T[2])
            l.rect(10, 15, 9, 5, G[1])
            alien(l, 8, 13)
            for k, c in enumerate((G, N, ROSA)):
                l.rect(5 + k * 6, 36, 4, 4, X)
                l.rect(6 + k * 6, 37, 2, 2, c[2])
            for y in (50, 54, 58):
                l.rect(5, y, 15, 2, C[0])
                l.rect(5, y + 1, 15, 1, M[1])

        def antenas(l):
            for x, s in ((20, -1), (40, 1)):
                l.disco(x - s * 0, 3, 3, X)
                l.disco(x, 3, 2, G[2])
                l.punto(x - 1, 2, G[3])
                l.linea([(x, 6), (x - s * 2, 8)], X, 1)

        def pie(l):
            for j, w in enumerate((17, 13, 11, 11, 13, 19, 27, 35, 41, 45, 47, 47, 45)):
                l.rect(30 - w // 2, 39 + j, w, 1, X)
                l.rect(31 - w // 2, 39 + j, w - 2, 1, C[0] if j in (6, 7) else M[2] if j < 10 else M[1])
            for x in range(14, 48, 6):
                l.rect(x, 48, 3, 1, G[2])
            l.rect(12, 52, 37, 1, X)

        def mesa(l):
            ob.libro(l, 6, 6, G[1], X=X)
            l.rect(44, 0, 9, 8, X)
            l.rect(45, 1, 7, 6, G[2])
            l.rect(45, 1, 2, 6, G[3])
            l.rect(45, 1, 7, 1, C[2])
            l.punto(49, 4, G[1])
            l.linea([(50, 0), (53, 0)], ROSA[1], 1)

        f, fa = ob.lampara(X, M[3], (N[1], "ffd07a", "fff2c0"), (M[1], M[2], M[3]), (7, 11, 15, 17, 19, 17), 16, None, None, True)
        for l in (f, fa):  # el platillo que alumbra
            l.disco(10, 14, 4, X)
            l.disco(10, 14, 3, T[2])
            l.rect(6, 15, 9, 1, X)
            for x in (3, 7, 11, 15):
                l.rect(x, 20, 2, 1, G[2] if l is f else M[0])
        def pines(l):
            for x, y in ((5, 5), (57, 5), (5, 47), (57, 47)):
                l.rect(x - 1, y - 1, 3, 3, G[2])
        return dict(
            heladera=ob.nevera(X, (C[0], C[1], C[2]), N, corte=28, redonda=7, pie=M[2], detalle=nev),
            tele=ob.tele(X, r, vidrio="2f5a5c", mando=(M[0], C[0], C[2]), antena=False, mueble=pie, redonda=5, perilla=N, detalle=antenas, marco=M[0]),
            mesita=ob.mesita(X, (M[2], C[0], C[2]), mesa, "abierta"),
            balde=ob.balde(X, G, "metal", [(3, 4, 6, 4, ROSA[1]), (9, 3, 6, 5, N[2])], banda=(G[1], C[1], C[2])),
            radio=ob.tocadiscos(X, r, True, disco="2d2560", sello=G[2], luz=G[3], metal=N),
            radio_apagada=ob.tocadiscos(X, r, False, disco="2d2560", sello=G[2], metal=N),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (M[1], C[0], C[2]), ("3b3274", "2d2560"), ("3f8ea0", "74c8cc"), "mapa", (M[0], M[1], M[2]), detalle=pines),
            calendario=ob.calendario(X, (G[1], G[2], G[3]), ("d5cbe6", "ffffff"), N, tipo="anillos", detalle=lambda l: [l.rect(4, 6, 2, 2, X), l.rect(11, 6, 2, 2, X)]),
            botiquin=ob.botiquin(X, (ROSA[0], ROSA[1], ROSA[2]), (C[0], C[1], C[2]), cruz=G[1], placa="ffffff", metal=N[1]),
            camara=ob.camara(X, (T[0], T[1], T[2]), (M[1], C[0], C[2]), "telemetro", N[1]),
            reloj=ob.reloj(X, (N[0], N[1], N[2]), ("d5cbe6", "ffffff"), M[1], G[1], "octagono"),
        )


CUARTO = Ovni
