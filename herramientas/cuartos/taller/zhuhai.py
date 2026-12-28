"""Zhuhai seaside: casa clara frente al mar, con una concha de mosaico y la doncella pescadora en la ventana."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1a2030"
A = ("84bebc", "98ccc6", "a8d6ce", "c4e8dc")  # agua clara
B = ("b0b4a8", "d4d4c4", "eae8d6", "fcf8ea")  # madera blanca
C = ("b0607c", "dc8c9c", "f4b0b4", "fcd0c8", "fff0e6")  # concha
L = ("c08c30", "ecc058", "fce08c", "fff4c4")  # limón
K = ("6c4420", "98642c", "c08c48", "dcb070")  # ratán
M = ("1c6478", "2c8c9c", "54b4b8", "94d8d0")  # mar
P = ("b49cc0", "e4d4ec", "fcf4fc", "ffffff")  # perla
V = ("246048", "3c8c5c", "6cb86c", "a8dc88")


def concha(l, cx, y, r, c, X=None):
    """Conchita de vieira apoyada en y."""
    if X:
        for j in range(r + 2):
            w = round((r + 1) * math.sqrt(max(0, 1 - ((j - 1) / (r + 1)) ** 2)))
            l.rect(cx - w, y - j, w * 2 + 1, 1, X)
    for j in range(r):
        w = round(r * math.sqrt(max(0, 1 - (j / r) ** 2)) * (0.5 + 0.5 * min(1, j / 2 + 0.3)))
        for i in range(-w, w + 1):
            k = round(i / max(1, j + 1) * 3)
            l.punto(cx + i, y - j, c[1] if k % 2 else c[3] if i < 0 else c[2])
    l.rect(cx - 1, y, 3, 1, c[1])


def perla(l, x, y, r, X=None):
    if X:
        l.disco(x, y, r + 1, X)
    l.disco(x, y, r, P[1])
    l.disco(x - 0.5, y - 0.5, max(0.6, r - 1), P[2])
    l.punto(x - 1, y - 1, P[3])
    if r > 1:
        l.punto(x + r - 1, y + r - 1, P[0])


def esterilla(l, x, y, w, h, k=K):
    """Rejilla de ratán."""
    for j in range(h):
        for i in range(w):
            a, b = (x + i) % 4, (y + j) % 4
            l.punto(x + i, y + j, k[3] if a == b or a + b == 3 else k[2] if (a, b) in ((0, 1), (1, 0)) else k[1])


def coral(l, x, y, c, X=None):
    for w, col in ((3, X), (1, c)) if X else ((2, c),):
        for pts in ([(x, y), (x, y - 5), (x - 4, y - 10)], [(x, y - 5), (x + 4, y - 9), (x + 3, y - 13)], [(x + 2, y - 7), (x + 7, y - 11)], [(x - 2, y - 7), (x - 6, y - 6)]):
            l.linea(pts, col, w)


class Zhuhai(Cuarto):
    id = "zhuhai"
    X = X
    foco = 92
    horizonte = 44
    sol = (106, 14)
    cielos = dict(dia=("74bce0", "9cd4e8", "c4e8ec", "f0f4dc"))
    nubes = ((132, 12, 26), (94, 21, 20), (18, 16, 26), (206, 13, 28))
    muro_id = ("concha", "Mosaic shell wall", "Wall", "pared")
    esquina_id = ("palma", "Fan palm & rattan chair", "Decor", "piso")
    ventana_nombre = "Bay window & rattan cabinet"
    marco_capas = ((B[3], B[2], B[1]), (B[3], B[2], B[0]), (L[3], L[2], L[1]))
    marco_borde = L[0]
    nevera_marco = (M[2], C[2])
    pared = staticmethod(tablas((A[0], A[1], A[2]), 14, A[0], A[3], 0.2))

    def zocalo(self, l, x, y, w, h):
        # tableros blancos con rejilla de ratán
        l.rect(x, y, w, h, B[2])
        for q in range(x - x % 24, x + w, 24):
            for px in range(max(x, q + 3), min(x + w, q + 21)):
                for py in range(y + 5, y + h - 5):
                    a, b = px % 4, py % 4
                    l.punto(px, py, K[3] if a == b or a + b == 3 else K[2])
            for px, py, pw, ph, c in ((q, y, 1, h, B[0]), (q + 2, y + 4, 20, 1, B[0]), (q + 2, y + 4, 1, h - 8, B[0]), (q + 2, y + h - 5, 20, 1, B[3]), (q + 21, y + 4, 1, h - 8, B[3])):
                a, b = max(x, px), min(x + w, px + pw)
                l.rect(a, py, b - a, ph, c)
        l.rect(x, y, w, 1, B[3])
        l.rect(x, y + 1, w, 1, B[1])
        l.rect(x, y + 2, w, 1, B[0])
        l.rect(x, y + h - 2, w, 1, B[1])
        l.rect(x, y + h - 1, w, 1, "98a4a4")

    def piso(self, l, x, y, w, h, plano=False):
        # terrazo claro con piedritas de mar
        baldosas(("ccb08c", "d4ba98", "c6a884"), "a88c68", ("dcc4a4", "e2ccb0", "d6be9c"), 32, None, False)(l, x, y, w, h, plano)
        g = (M[2], C[1], L[1], "94785c", V[2], C[2])
        for py in range(y + 1, y + h - 1):
            for px in range(x, x + w - 1):
                n = ((px % 64) * 73 + (py - y) * 151 + (px % 64) * (py - y) * 17) % 251
                if n < 7:
                    l.rect(px, py, 2 if n % 2 else 1, 1, g[n % 6])

    def techo(self, l, w):
        l.rect(0, 0, w, 8, B[2])
        l.rect(0, 0, w, 1, B[1])
        l.rect(0, 3, w, 1, B[0])
        l.rect(0, 4, w, 1, B[3])
        for x in range(w):  # remate de ondas
            q = x % 12
            l.punto(x, 9, L[2])
            a = 8 + round(3 * math.sin(math.pi * (q + 0.5) / 12))
            l.rect(x, 7, 1, max(3, a - 7), L[2])
            l.punto(x, a, L[0])
            l.punto(x, 7, L[3])
            if q in (5, 6):
                l.rect(x, 8, 1, 2, P[2])

    def izquierda(self, l):
        # persianas de madera pintadas de limón
        for x in (0, 15):
            caja(l, x, 15, 15, 103, (L[0], L[2], L[3]))
            for y0, y1 in ((20, 62), (68, 112)):
                l.rect(x + 2, y0 - 1, 11, y1 - y0 + 1, L[0])
                for y in range(y0, y1, 4):
                    l.rect(x + 3, y, 9, 2, L[2])
                    l.rect(x + 3, y, 9, 1, L[3])
                    l.rect(x + 3, y + 2, 9, 1, L[1])
        l.rect(14, 63, 2, 5, K[1])

    def muro(self, l):
        # nicho de mosaico azul con una vieira enorme
        caja(l, 157, 20, 88, 98, (B[0], B[2], B[3]))
        t = (M[1], "3c9ca8", M[2], "64c0bc", "84d0c8")
        for y in range(23, 116):
            for x in range(160, 242):
                a, b = (x - 160) % 4, (y - 23) % 4
                i, j = (x - 160) // 4, (y - 23) // 4
                k = (i * 5 + j * 7 + i * j) % 5
                l.punto(x, y, "a4dcd4" if a == 3 or b == 3 else t[min(4, max(1, k if j < 14 else k - 1))])
        cx, cy, n = 201, 112, 9
        for y in range(34, 114):
            for x in range(161, 242):
                u, v = (x + 0.5 - cx) / 39, (cy + 1 - y) / 76
                d, a = math.hypot(u, v), math.atan2(v, u)
                q = a / math.pi * n
                borde = 0.93 + 0.07 * abs(math.sin(q * math.pi))
                if d > borde or v < 0 or (v < 0.1 and abs(u) > 0.36 + v * 5):
                    continue
                f = q % 1
                if f < 0.1 or f > 0.9 or d > borde - 0.025:
                    c = C[1]
                elif d > borde - 0.06:
                    c = C[4]
                else:  # cada gajo es redondo: luz a la izquierda, sombra a la derecha
                    c = C[4] if f > 0.68 else C[3] if f > 0.36 else C[2]
                    if d * 4 % 1 < 0.1 and d > 0.3:
                        c = C[3] if f > 0.68 else C[2]
                l.punto(x, y, c)
        caja(l, 190, 110, 23, 5, (C[1], C[2], C[4]))
        # perlas al filo de la concha
        for i in range(1, 11):
            a = math.pi * i / 11
            perla(l, round(cx + 41 * 0.93 * math.cos(a)), round(cy - 77 * math.sin(a)), 2) if 2 < i < 9 else None
        for x in (166, 236):
            l.estrella(x, 108, C[1], L[2])
            l.estrella(x, 33, L[1], B[3])
        # repisa blanca con ménsulas de ola
        co.repisa(l, 157, 56, 88, (B[0], B[2], B[3]), False)
        l.rect(158, 60, 86, 1, "8cbcbc")
        for x, s in ((163, 1), (238, -1)):
            for k, w in enumerate((6, 5, 3, 2)):
                l.rect(x if s > 0 else x - w + 1, 60 + k, w, 1, B[2] if k < 2 else B[0])

    def hueco(self, x, y):
        # rectángulo ancho con las esquinas de arriba muy redondas
        if y >= 40:
            return True
        return ((x - 113) / 33.8) ** 4 + ((y - 42) / 24.4) ** 4 <= 1

    def barrotes(self, l, h):
        for x in (91, 134):
            barrote(l, h, x, 18, 2, 61, B[2])
            barrote(l, h, x + 1, 18, 1, 61, B[0])
        for x in range(80, 147):
            if h[34, x] and not 93 <= x < 134:
                l.rect(x, 34, 1, 1, B[2])

    def hueco_visita(self, x, y):
        return y >= 34 or ((x - 130) / 98.5) ** 6 + ((y - 36) / 24.4) ** 4 <= 1

    def barrotes_visita(self, l, h):
        for x in (72, 186):
            barrote(l, h, x, 12, 3, 65, B[2])
            barrote(l, h, x + 2, 12, 1, 65, B[0])

    def sobre_marco(self, l):
        concha(l, 113, 17, 5, C)
        for x in (104, 122):
            perla(l, x, 15, 1)

    def mueble(self, l):
        # aparador de ratán con puertas de rejilla
        caja(l, 66, 85, 94, 4, (B[0], B[2], B[3]))
        caja(l, 69, 89, 88, 25, (K[0], K[2], K[3]))
        for x in (72, 101, 130):
            caja(l, x, 92, 24, 19, (K[3], K[1], K[0]))
            esterilla(l, x + 2, 94, 20, 15)
            concha(l, x + 12, 104, 4, C)
        for x in (72, 150):
            caja(l, x, 114, 4, 4, (K[0], K[1], K[2]))
        co.velador(l, (L[1], "fff0b4", "fffbe4"), (C[0], C[1], C[3]), 5, (7, 9, 11, 13, 14, 15, 15, 15), L[0])
        # frasco con conchas y arena, y un coral
        l.rect(100, 72, 12, 13, "a8dcd8")
        l.rect(101, 73, 10, 11, "d4f2ec")
        l.rect(101, 80, 10, 4, "ecd4a4")
        concha(l, 104, 80, 3, C)
        perla(l, 109, 79, 1)
        l.rect(101, 73, 1, 10, "ffffff")
        l.rect(99, 70, 14, 2, K[2])
        l.rect(99, 70, 14, 1, K[3])

    def esquina(self, l):
        # palma de abanico en canasto y silla de ratán
        for (a, b, r) in ((343, 58, 14), (333, 72, 11), (354, 70, 11), (344, 78, 9)):
            l.linea([(343, 100), (a, b + r // 2)], V[1], 1)
            for i in range(9):
                t = -math.pi * (0.02 + 0.96 * i / 8)
                p = (round(a + r * math.cos(t)), round(b + r * math.sin(t) * 0.95))
                l.linea([(a, b + 1), p], V[(1, 2, 3, 2)[i % 4]], 2)
            for i in range(8):
                t = -math.pi * (0.08 + 0.96 * i / 8)
                l.linea([(a, b + 1), (round(a + r * 0.8 * math.cos(t)), round(b + r * 0.8 * math.sin(t)))], V[0], 1)
        perfil(l, 343, 97, (22, 23, 22, 22, 22, 21, 21, 21, 20, 20, 20, 19, 19, 19, 18, 18, 18, 17, 17, 17, 16), (K[1], K[2], K[3]))
        esterilla(l, 335, 100, 17, 6)
        for j, c in ((107, M[2]), (108, M[2]), (112, C[1])):
            l.rect(334, j, 18, 1, c)
        # estrella de mar y concha apoyadas al pie
        concha(l, 327, 117, 7, C)

    def adornos(self, l):
        # cuadro redondo con un pez
        l.disco(343, 27, 12, K[1])
        l.disco(343, 27, 11, K[3])
        l.disco(343, 27, 9, M[3])
        for y in range(29, 36):
            for x in range(334, 353):
                if (x - 343) ** 2 + (y - 27) ** 2 <= 81:
                    l.punto(x, y, M[2])
        l.rect(339, 25, 7, 4, C[2])
        l.rect(340, 24, 5, 1, C[3])
        l.rect(346, 24, 2, 1, C[1])
        l.rect(346, 28, 2, 1, C[1])
        l.punto(340, 26, X)

    def tapete(self, l):
        tapete_ovalo(l, (B[2], M[2], B[2], M[3], M[3], B[2], L[2]), K[1])
        cojin(l, (C[0], C[1], C[3], X))

    # --- el mar de Zhuhai
    def lejos(self, l, luces):
        pa.cerros(l, 40, 3, "9cc8d0", 26, 0.6, 1.4)
        for x in range(260):  # islas: entre una y otra se ve el agua
            if (x + 12) % 74 > 44:
                for y in range(36, 74):
                    l.p[x, y] = VACIO
        pa.cerros(l, 45, 0, "84ccd4", 30)
        # el puente del mar
        for x0 in (22, 116, 210):
            for t in (x0, x0 + 30):
                for k in range(1, 7):
                    for s in (-1, 1):
                        l.linea([(t, 16 + k * 2), (t + s * k * 2 + s, 38)], "e8f4f8", 1)
                l.rect(t - 1, 13, 2, 32, "ffffff")
                l.rect(t, 13, 1, 32, "a8bccc")
                l.rect(t - 2, 22, 4, 1, "d4e0e8")
                luces.append((t - 1, 13, 1, 2, 0))
        l.rect(0, 38, 260, 2, "f4f8f8")
        l.rect(0, 40, 260, 1, "8ca8b8")
        for x in range(4, 260, 11):
            l.rect(x, 41, 2, 5, "c4d4dc")
        for x in range(2, 260, 9):
            l.punto(x, 37, "c4d4dc")
            luces.append((x, 37, 1, 1, 0.1))

    def medio(self, l, luces):
        pa.agua(l, 45, 74, ("349cb0", "54b8c4", "9ce0dc", "f0fcf4"), 4, 130)
        # transbordador
        for x, y in ((98, 50), (190, 51), (36, 50)):
            l.rect(x, y, 22, 3, "f8fcfc")
            l.rect(x + 1, y + 3, 20, 1, "2c5c7c")
            l.rect(x + 3, y - 3, 14, 3, "ffffff")
            l.rect(x + 6, y - 5, 7, 2, "e8f0f0")
            l.rect(x + 8, y - 7, 3, 2, C[1])
            for q in range(x + 4, x + 16, 3):
                l.rect(q, y - 2, 2, 1, "4c7c94")
                luces.append((q, y - 2, 2, 1, 0.2))
            l.rect(x - 4, y + 4, 28, 1, "e8fcf8")
        # la doncella pescadora sobre sus rocas
        for x0 in (144, 52, 232):
            for a, b, r in ((-8, 65, 5), (0, 62, 7), (8, 65, 6), (3, 66, 6), (-4, 67, 6)):
                for j in range(-r, r + 1):
                    for i in range(-r - 1, r + 2):
                        if (i / (r + 1)) ** 2 + (j / r) ** 2 <= 1:
                            l.punto(x0 + a + i, b + j, "b8b0a4" if i + j < -2 else "948c88" if i + j < 3 else "6c6870")
            S = ("a89c90", "d4c8b8", "f0e8d8")
            for j, w in enumerate((6, 6, 5, 4, 4, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10)):
                y = 42 + j
                l.rect(x0 - w // 2, y, w, 1, S[1])
                l.rect(x0 - w // 2, y, max(1, w // 3), 1, S[2])
                l.rect(x0 - w // 2 + w - max(1, w // 4), y, max(1, w // 4), 1, S[0])
            l.rect(x0 - 3, 46, 6, 1, "8c8078")
            l.rect(x0 - 2, 34, 5, 7, "8c8078")  # pelo recogido
            l.rect(x0 - 2, 36, 4, 5, S[2])
            l.rect(x0 - 1, 41, 2, 1, S[1])
            l.punto(x0 - 1, 38, "6c6058")
            l.punto(x0 + 1, 38, "6c6058")
            for s in (-1, 1):
                l.linea([(x0 + s * 3, 43), (x0 + s * 6, 38), (x0 + s * 5, 33), (x0 + s * 2, 29)], S[2] if s < 0 else S[1], 1)
                l.linea([(x0 + s * 3 + 1, 43), (x0 + s * 6 + 1, 38), (x0 + s * 5 + 1, 33), (x0 + s * 2 + 1, 29)], S[1] if s < 0 else S[0], 1)
            l.disco(x0 + 0.5, 26, 3, P[1])
            l.disco(x0, 25.5, 2, P[3])
            luces.append((x0 - 1, 24, 3, 4, 0))
        for x in range(260):  # espuma en las rocas
            for x0 in (144, 52, 232):
                if abs(x - x0) < 18 and (x * 3) % 5 < 3:
                    l.rect(x, 70 + (x % 3 == 0), 1, 1, "f4fffa")

    def cerca(self, l, luces):
        # paseo de la costa, con palmeras y buganvilia
        for x in range(260):
            l.rect(x, 71, 1, 3, "ecdcc0")
        l.rect(0, 70, 260, 1, "fff8e8")
        for x, a, i, s in ((88, 44, 7, 1), (170, 46, -6, 2), (14, 42, 5, 3), (250, 44, -5, 4)):
            pa.palmera(l, x, 72, a, ("2c7454", "4ca468", "94d078"), ("8c6c50", "b89470"), i, s, "c89c50")
        for x in (76, 110, 180, 206, 30):
            pa.arbusto(l, x, 71, 16, V[:3], x, "f490b0")

    def porche(self):
        def puerta_ola(l, x, y):
            for k in range(3):
                for i in range(14):
                    l.punto(x + 3 + i, y + 41 + k * 5 + round(1.5 * math.sin(i * 0.9)), M[2])
            concha(l, x + 10, y + 12, 5, C)

        def silla(l, c):
            # silla de ratán con cojín y una mesita de caracol
            for j in range(22):
                w = round(13 * math.sqrt(max(0, 1 - ((j - 13) / 14) ** 2)))
                l.rect(240 - w - 1, 74 + j, w * 2 + 3, 1, X)
                l.rect(240 - w, 74 + j, w * 2 + 1, 1, K[2])
                for i in range(-w + 2, w - 1):
                    if (i + j) % 4 == 0 or (i - j) % 4 == 0:
                        l.punto(240 + i, 74 + j, K[3])
                    elif (i + j) % 2:
                        l.punto(240 + i, 74 + j, K[1])
            l.rect(226, 94, 29, 6, X)
            l.rect(227, 95, 27, 4, C[2])
            l.rect(227, 95, 27, 1, C[4])
            for x in (229, 249):
                l.rect(x, 100, 4, 8, X)
                l.rect(x + 1, 100, 2, 7, K[2])

        return dict(
            borde=X, pared=A, piso=("a88c68", "c6a884", "ccb08c", "d4ba98", "e2ccb0"), madera=(B[0], B[1], B[2], B[3], B[3]), poste=(B[0], B[2], B[3]), banca=(K[0], K[1], K[2], K[3], K[3]),
            jardinera=(M[0], M[1], M[2]), cortina=(B[0], B[2], B[3]), hojas=V, flores=(C[1], C[2], L[2]), tapete=(M[2], M[1], B[2]),
            farol=self._farol, cubierta=co.toldo(X, (L[0], L[2], L[3]), (B[0], B[2], B[3]), 12), hoja=co.puerta(X, (M[1], M[2], M[3]), None, L[1], None, detalle=puerta_ola),
            baranda=self._baranda, objeto=silla,
        )

    def _baranda(self, l, c):
        # baranda blanca de olas
        for y, h in ((60, 4), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, B[2])
            l.rect(41, y, 178, 1, B[3])
        for x in range(41, 219):
            y = 70 + round(3.4 * math.sin(x * math.tau / 22))
            l.rect(x, y, 1, 2, B[3])
            l.punto(x, y + 2, B[0])
            y = 70 - round(3.4 * math.sin(x * math.tau / 22))
            l.rect(x, y, 1, 1, B[1])
        for x in range(46, 219, 22):
            perla(l, x, 70, 2)

    def _farol(self, l, x, luz):
        # pantalla de concha
        l.rect(x, 9, 1, 5, X)
        for j, w in enumerate((3, 7, 11, 13, 15, 15, 15, 13)):
            l.rect(x - w // 2 - 1, 14 + j, w + 2, 1, X)
            for i in range(w):
                l.punto(x - w // 2 + i, 14 + j, luz[2] if (i - w // 2) % 3 == 0 else luz[1])
        l.disco(x, 24, 3, X)
        l.disco(x, 24, 2, luz[2])

    def visita(self, l):
        co.alfeizar(l, (B[0], B[2], B[3]))
        for x in (6, 236):
            for y in range(12, 74, 4):
                l.rect(x, y, 18, 3, L[2])
                l.rect(x, y, 18, 1, L[3])
                l.rect(x, y + 3, 18, 1, L[0])
        concha(l, 46, 77, 8, C, X)
        coral(l, 210, 77, C[1], X)
        perla(l, 60, 75, 2, X)

    def objetos(self):
        def nev(l):
            # vieira grande arriba y rejilla abajo
            for j in range(16):
                w = round(10 * math.sqrt(max(0, 1 - (j / 16) ** 2)))
                for i in range(-w, w + 1):
                    k = round(i / (j + 2) * 5)
                    l.punto(13 + i, 22 - j, C[1] if k % 2 else C[3])
            perla(l, 13, 21, 2)
            l.rect(4, 38, 19, 31, X)
            esterilla(l, 5, 39, 17, 29)

        def cosas(l, x, y, w, h):
            concha(l, x + 7, y + 6, 5, C)
            perla(l, x + 16, y + 5, 2)
            for k, c in enumerate((M[2], L[2], C[2])):
                l.rect(x + 29 + k * 5, y + 1 + k % 2, 4, 7, c)
                l.rect(x + 29 + k * 5, y + 1 + k % 2, 1, 7, B[3])
            coral(l, x + 48, y + 7, C[1])

        def mesa(l):
            # coco con pitillo, revista y concha
            l.disco(11, 4, 4, X)
            l.disco(11, 4, 3, V[2])
            l.rect(9, 1, 5, 2, B[3])
            l.linea([(12, 2), (15, 0)], C[1], 1)
            l.rect(24, 4, 15, 3, X)
            l.rect(25, 5, 13, 2, M[2])
            l.rect(25, 5, 13, 1, B[3])
            concha(l, 48, 6, 4, C, X)

        def alt(l, on):
            for j, w in enumerate((3, 7, 11, 13, 15, 17, 19, 19, 19, 17)):
                l.rect(10 - w // 2 - 1, 15 + j, w + 2, 1, X)
                for i in range(w):
                    k = round((i - w // 2) / (j + 2) * 4)
                    a = ("fcd890", "fff0b8", "fffbe4") if on else (C[1], C[2], C[4])
                    l.punto(10 - w // 2 + i, 15 + j, a[0] if k % 2 else a[2] if i < w // 2 else a[1])
            l.rect(2, 25, 17, 1, X)
            for x, n in ((4, 5), (10, 9), (16, 5)):
                l.rect(x, 26, 1, n, X)
                perla(l, x, 26 + n, 1, X)

        f, fa = ob.lampara(X, L[1], ("fcd890",) * 3, (B[0],) * 3, (3,), 15, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (M[1], M[2], M[3]), (L[0], L[1], L[3]), corte=32, redonda=5, manija="barra", detalle=nev),
            tele=ob.tele(X, (B[0], B[1], B[3]), mando=(C[1], C[2], C[3]), mueble=ob.repisa(X, (K[1], K[2], K[3]), cosas), redonda=6, marco=M[1], perilla=(L[0], L[1], L[3])),
            mesita=ob.mesita(X, (K[1], K[2], K[3]), mesa, "tambor"),
            balde=ob.balde(X, (K[1], K[2], K[3]), "cesta", [(3, 3, 6, 5, M[2]), (9, 2, 6, 6, L[2])], asa=True),
            radio=ob.tocadiscos(X, (C[0], C[1], C[3]), True, tipo="radio", metal=(L[0], L[1], L[3])),
            radio_apagada=ob.tocadiscos(X, (C[0], C[1], C[3]), False, tipo="radio", metal=(L[0], L[1], L[3])),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (K[1], K[2], K[3]), ("d4e8e0", "f4fcf4"), (M[1], M[2]), "mapa", (A[0], A[1], A[3]), detalle=lambda l: [concha(l, x, y, 3, C) for x, y in ((7, 8), (55, 8), (7, 47), (55, 47))]),
            calendario=ob.calendario(X, (M[0], M[1], M[3]), (B[0], B[3]), (L[0], L[1], L[3]), "anillos"),
            botiquin=ob.botiquin(X, (B[0], B[1], B[3]), (C[1], C[2], C[4]), cruz="d8505c", placa=B[3], tipo="maletin", metal=L[1]),
            camara=ob.camara(X, (M[0], M[1], M[3]), (L[0], L[1], L[3]), "telemetro"),
            reloj=ob.reloj(X, (L[0], L[1], L[3]), (B[1], B[3]), M[0], C[0], "flor"),
        )


CUARTO = Zhuhai
