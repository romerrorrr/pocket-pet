"""Zhuhai seaside: apartamento moderno de roble y azul mar, con un mural abstracto y la doncella pescadora en la ventana."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1a2030"
A = ("a8c4bc", "b8d2c8", "c6dcd0", "dcecdc")  # salvia clara
F = ("3c6c74", "4c8088", "64989c", "84b4b0")  # azul mar apagado
B = ("b0aca0", "d4d0c0", "eae6d6", "fcf8ec")  # blanco cálido
C = ("a84c3c", "d87458", "f09c78", "f8c4a0", "fce4cc")  # coral
L = ("a87828", "dcac48", "f4cc70", "fce8a8")  # mostaza
K = ("7c5434", "a87848", "c89860", "e0b880", "f0d0a0")  # roble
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


class Zhuhai(Cuarto):
    id = "zhuhai"
    X = X
    foco = 92
    horizonte = 44
    sol = (106, 14)
    cielos = dict(dia=("74bce0", "9cd4e8", "c4e8ec", "f0f4dc"))
    nubes = ((132, 12, 26), (94, 21, 20), (18, 16, 26), (206, 13, 28))
    muro_id = ("mural", "Abstract sea mural", "Wall", "pared")
    esquina_id = ("monstera", "Monstera & pouf", "Decor", "piso")
    ventana_nombre = "Bay window & oak sideboard"
    marco_capas = ((B[3], B[2], B[1]), (K[4], K[3], K[2]), (K[3], K[2], K[1]))
    marco_borde = K[0]
    nevera_marco = (F[2], K[2])
    pared = staticmethod(pintada(A, 9))

    def zocalo(self, l, x, y, w, h):
        # panel acanalado azul mar con remate de roble
        for px in range(x, x + w):
            i = px % 6
            l.rect(px, y, 1, h, (F[0], F[3], F[2], F[2], F[1], F[1])[i])
        l.rect(x, y, w, 1, K[4])
        l.rect(x, y + 1, w, 2, K[2])
        l.rect(x, y + 3, w, 1, F[0])
        l.rect(x, y + h - 3, w, 3, B[1])
        l.rect(x, y + h - 3, w, 1, B[3])
        l.rect(x, y + h - 1, w, 1, B[0])

    piso = staticmethod(duela(("cc9c68", "d8a878", "c08c58"), "9c7044", "e8c090"))

    def techo(self, l, w):
        # cielo raso liso, con una luz escondida y focos pequeños
        l.rect(0, 0, w, 9, B[2])
        l.rect(0, 0, w, 1, B[1])
        l.rect(0, 6, w, 1, B[0])
        l.rect(0, 7, w, 2, "fff0c0")
        l.rect(0, 9, w, 1, K[3])
        l.rect(0, 10, w, 1, K[2])
        l.rect(0, 11, w, 1, K[0])
        for x in range(18, w, 36):
            l.rect(x, 2, 7, 2, B[0])
            l.rect(x + 1, 2, 5, 1, L[3])

    def izquierda(self, l):
        # estantería de roble abierta
        caja(l, 0, 15, 30, 103, (K[0], K[2], K[4]))
        for y, h in ((18, 21), (42, 21), (66, 21), (90, 25)):
            l.rect(2, y, 26, h, F[1])
            l.rect(2, y, 26, 2, F[0])
            l.rect(2, y + h, 26, 1, K[4])
        for x, h, c in ((4, 14, C[1]), (8, 16, B[2]), (12, 13, L[1]), (16, 15, F[3])):
            l.rect(x, 39 - h, 3, h, c)
            l.rect(x, 39 - h + 3, 3, 1, B[3])
        l.disco(24, 35, 3, C[2])
        perfil(l, 10, 50, (3, 3, 5, 8, 10, 10, 10, 10, 9, 8, 7, 6, 6), (B[0], B[2], B[3]))
        l.linea([(10, 50), (7, 45)], V[1], 1)
        l.linea([(10, 50), (13, 44)], V[2], 1)
        for x, y in ((6, 45), (8, 47), (13, 44), (12, 47)):
            l.rect(x, y, 2, 2, V[2])
        for k, (w, c) in enumerate(((10, L[1]), (12, C[1]), (11, B[2]))):
            l.rect(16, 60 - k * 3, w, 3, c)
        l.rect(4, 74, 9, 13, B[2])  # marco con una ola
        l.rect(5, 75, 7, 11, F[3])
        l.rect(5, 81, 7, 5, M[1])
        for x, h, c in ((16, 16, F[3]), (20, 13, B[2]), (24, 15, C[2])):
            l.rect(x, 87 - h, 3, h, c)
        caja(l, 4, 98, 22, 17, (K[1], K[3], K[4]))
        esterilla(l, 5, 100, 20, 13)
        l.rect(12, 104, 6, 2, K[0])

    def muro(self, l):
        # mural abstracto: un sol coral sobre olas anchas de color plano
        caja(l, 157, 14, 88, 104, (K[0], K[2], K[4]))
        for y in range(17, 115):
            for x in range(160, 242):
                o = lambda b, a, p, f: b + a * math.sin(x / p + f)
                c = "f0e4c8" if trama(x, y) < 0.9 else "e8d8b8"
                d = math.hypot(x - 212, (y - 50) * 1.02)
                if d < 29:
                    c = C[2] if d < 28 and trama(x, y) < 0.94 else C[1]
                if math.hypot(x - 174, y - 34) < 9:
                    c = L[2]
                for b, a, p, f, q in ((66, 6, 13, 0.6, F[3]), (76, 7, 15, 2.2, "f4d8b0"), (84, 6, 12, 3.6, M[2]), (95, 6, 16, 1.0, F[1]), (105, 4, 11, 2.8, C[1])):
                    z = y - o(b, a, p, f)
                    if z > 0:
                        c = q if trama(x, y) < 0.95 else B[2]
                        if q == M[2] and 3 < z < 4.2:
                            c = A[3]
                l.punto(x, y, c)
        l.rect(158, 16, 86, 1, K[1])
        # repisa flotante de roble
        co.repisa(l, 157, 56, 88, (K[0], K[3], K[4]), False)
        l.rect(158, 60, 86, 1, K[0])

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
        l.rect(100, 13, 27, 1, K[4])

    def mueble(self, l):
        # aparador bajo de roble, de frentes acanalados y patas finas
        caja(l, 66, 85, 94, 4, (K[1], K[3], K[4]))
        caja(l, 69, 89, 88, 22, (K[0], K[2], K[3]))
        for x in (71, 129):
            for i in range(26):
                l.rect(x + i, 91, 1, 18, (K[1], K[3], K[2])[i % 3])
        for y in (91, 100):
            caja(l, 99, y, 28, 8, (B[0], B[2], B[3]))
            l.rect(110, y + 1, 6, 1, K[1])
        for x in (74, 149):
            l.rect(x, 111, 2, 7, F[0])
            l.rect(x, 116, 2, 2, L[1])
        co.velador(l, (B[1], "fff0c8", "fffbe8"), (C[0], C[1], C[2]), 5, (7, 11, 13, 15, 15, 15), B[1])
        # florero de rayas con eucalipto y una sola conchita
        perfil(l, 104, 74, (4, 4, 6, 8, 9, 9, 9, 9, 8, 7, 6), (F[0], F[2], F[3]))
        l.rect(100, 79, 9, 1, B[2])
        for p in ([(104, 74), (102, 66), (98, 60)], [(104, 74), (106, 65), (110, 59)]):
            l.linea(p, V[0], 1)
            for k in range(4):
                t = k / 3
                a, b = p[1][0] + (p[2][0] - p[1][0]) * t, p[1][1] + (p[2][1] - p[1][1]) * t
                l.rect(round(a) - 2, round(b), 2, 2, V[2])
                l.rect(round(a) + 1, round(b) - 1, 2, 2, V[1])
        concha(l, 114, 84, 2, C)

    def esquina(self, l):
        # monstera en matera blanca y un puf coral
        for a, b in ((336, 62), (352, 58), (345, 46), (333, 80), (355, 77)):
            l.linea([(345, 100), (a, b)], V[1], 1)
        for a, b, r, s in ((334, 80, 7, -1), (355, 77, 7, 1), (336, 62, 9, -1), (352, 58, 9, 1), (344, 45, 10, 1)):
            for y in range(-r, r + 1):
                for x in range(-r, r + 1):
                    u, v = x * s / r, y / r
                    if u * u + v * v <= 1 and not (abs(math.sin(math.atan2(v, u) * 4)) < 0.32 and math.hypot(u, v) > 0.55 and abs(u) + v > -0.4):
                        l.punto(a + x, b + y, V[1] if abs(v - u * 0.3) < 0.12 else V[2] if x + y < 0 else V[3] if x + y < -r else "50a064")
        perfil(l, 345, 98, (18, 20, 20, 20, 19, 19, 18, 18, 17, 16, 15, 14), (B[0], B[2], B[3]))
        for x in (338, 350):
            l.rect(x, 110, 2, 8, K[1])
        perfil(l, 326, 105, (14, 17, 18, 18, 18, 18, 18, 18, 18, 18, 17, 16, 14), (C[0], C[1], C[2]))
        l.rect(319, 107, 15, 1, C[3])

    def adornos(self, l):
        # dos láminas modernas
        for x, y, a, b in ((331, 14, C[1], F[2]), (344, 20, F[2], L[1])):
            caja(l, x, y, 11, 16, (K[0], K[2], K[4]))
            l.rect(x + 1, y + 1, 9, 14, B[2])
            l.disco(x + 5, y + 5, 2, a)
            l.rect(x + 2, y + 9, 7, 2, b)
            l.rect(x + 2, y + 12, 5, 1, b)

    def tapete(self, l):
        # alfombra moderna de manchas grandes
        def centro(x, y):
            for a, b, p, q, c in ((104, 133, 24, 8, F[3]), (146, 146, 30, 8, C[3]), (224, 144, 24, 9, L[2]), (180, 129, 26, 5, F[3])):
                if ((x - a) / p) ** 2 + ((y - b) / q) ** 2 + 0.16 * math.sin(x / 5 + b) < 1:
                    return c
            return B[2] if trama(x, y) < 0.88 else B[1]

        tapete_marco(l, [(1, B[2]), (0.8, F[2])], centro, K[0], B[1])
        cojin(l, (F[0], F[1], F[3], X))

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
            l.rect(x + 8, y - 7, 3, 2, "dc8c9c")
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
        def techo(l, c):
            # losa lisa con listones de roble y luz escondida
            l.rect(0, 0, 260, 4, B[2])
            l.rect(0, 0, 260, 1, B[3])
            l.rect(0, 4, 260, 4, K[2])
            for x in range(0, 260, 5):
                l.rect(x, 4, 1, 4, K[1])
                l.rect(x + 1, 4, 1, 4, K[3])
            l.rect(0, 7, 260, 1, "fff0c0")
            l.rect(0, 8, 260, 1, X)

        def ventana(l, x, y):
            l.rect(x + 5, y + 4, 10, 48, X)
            for yy in range(y + 5, y + 51):
                for i in range(8):
                    l.punto(x + 6 + i, yy, "f8e4b0" if trama(x + i, yy) < 0.7 else "fcf0cc")
            l.rect(x + 6, y + 5, 2, 46, "fffbe8")

        def silla(l, c):
            # poltrona baja de cojines coral
            l.rect(224, 78, 9, 24, X)
            l.rect(225, 79, 7, 22, C[1])
            l.rect(225, 79, 7, 2, C[2])
            l.rect(224, 92, 31, 10, X)
            l.rect(225, 93, 29, 8, C[1])
            l.rect(225, 93, 29, 2, C[2])
            l.rect(232, 84, 9, 9, X)
            l.rect(233, 85, 7, 7, F[3])
            l.rect(233, 85, 7, 1, B[3])
            for x in (226, 250):
                l.rect(x, 101, 4, 7, X)
                l.rect(x + 1, 101, 2, 6, K[2])

        return dict(
            borde=X, pared=A, piso=("9c7044", "c08c58", "cc9c68", "d8a878", "e8c090"), madera=(K[0], K[1], K[2], K[3], K[4]), poste=(B[0], B[2], B[3]), banca=(K[0], K[0], K[1], K[2], K[3]),
            jardinera=(B[0], B[2], B[3]), cortina=(B[0], B[2], B[3]), hojas=V, flores=(C[1], C[2], L[2]), tapete=(F[2], F[0], B[2]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (F[0], F[1], F[3]), None, L[1], None, detalle=ventana),
            baranda=self._baranda, objeto=silla,
        )

    def _baranda(self, l, c):
        # baranda de vidrio con pasamanos de roble
        l.rect(41, 60, 178, 4, X)
        l.rect(41, 60, 178, 3, K[2])
        l.rect(41, 60, 178, 1, K[4])
        for x in range(41, 219):
            for y in range(64, 77):
                if (x + y) % 22 in (4, 5, 9) and x % 44 > 5:
                    l.punto(x, y, "d8f0ec")
        for x in range(41, 219, 44):
            l.rect(x, 64, 3, 13, X)
            l.rect(x, 64, 2, 13, B[2])
        l.rect(41, 76, 178, 3, X)
        l.rect(41, 76, 178, 2, B[1])
        l.rect(41, 76, 178, 1, B[3])

    def _farol(self, l, x, luz):
        # globo de papel
        l.rect(x, 9, 1, 4, X)
        l.disco(x, 20, 7, X)
        l.disco(x, 20, 6, luz[1])
        l.disco(x - 1, 19, 3, luz[2])
        for y in (17, 20, 23):
            l.rect(x - 4, y, 9, 1, luz[0])

    def visita(self, l):
        co.alfeizar(l, (K[1], K[3], K[4]))
        for x, s in ((0, 0), (259, 1)):  # cortinas de lino
            cortina(l, x, 6, 78, 22, (B[0], B[1], B[2], B[3]), s, 0.95, 14)
        perfil(l, 46, 66, (4, 4, 6, 8, 9, 9, 9, 9, 8, 7, 6, 6), (F[0], F[2], F[3]), X)
        for p in ([(46, 65), (42, 54)], [(46, 65), (51, 53)]):
            l.linea(p, V[0], 1)
            for k in range(4):
                a, b = p[0][0] + (p[1][0] - p[0][0]) * (k + 1) / 4, p[0][1] + (p[1][1] - p[0][1]) * (k + 1) / 4
                l.rect(round(a) - 2, round(b), 2, 2, V[2])
                l.rect(round(a) + 1, round(b) - 1, 2, 2, V[1])
        ob.taza(l, 206, 77, (C[0], C[1], C[2]), X)

    def objetos(self):
        oro = (L[0], L[1], L[3])

        def nev(l):
            # lisa y moderna, con un imán y una nota
            l.rect(5, 9, 8, 8, X)
            l.rect(6, 10, 6, 6, B[3])
            l.rect(7, 12, 4, 1, F[3])
            l.rect(7, 14, 3, 1, F[3])
            l.rect(8, 8, 2, 2, C[1])
            l.disco(8, 22, 1.5, L[1])
            l.rect(5, 70, 17, 1, F[0])

        def cosas(l, x, y, w, h):
            for k, c in enumerate((C[1], B[2], L[1], F[3], B[1], C[2])):
                l.rect(x + 2 + k * 3, y + 1 + k % 2, 2, 7 - k % 2, c)
            l.disco(x + 34, y + 5, 3, B[2])
            l.rect(x + 40, y + 3, 11, 5, K[3])
            l.rect(x + 40, y + 3, 11, 1, K[4])

        def mesa(l):
            # revista, jugo y un platito con fruta
            l.rect(4, 4, 17, 3, X)
            l.rect(5, 5, 15, 2, F[3])
            l.rect(5, 5, 6, 2, C[2])
            l.rect(27, 0, 7, 8, X)
            l.rect(28, 1, 5, 6, L[2])
            l.rect(28, 1, 5, 1, B[3])
            l.rect(32, 0, 1, 2, C[1])
            l.rect(40, 5, 15, 2, X)
            l.rect(41, 5, 13, 1, B[2])
            for x, c in ((43, C[1]), (48, L[2]), (52, V[2])):
                l.disco(x, 3, 2.4, X)
                l.disco(x, 3, 1.6, c)

        def alt(l, on):
            # globo grande de papel
            for q, c in ((10, X), (9, None)):
                for j in range(-q, q + 1):
                    for i in range(-q, q + 1):
                        if i * i + (j * 1.12) ** 2 <= q * q + 1:
                            if c:
                                l.punto(10 + i, 25 + j, c)
                            else:
                                a = ("f8d890", "fff0c0", "fffbe8") if on else (B[1], B[2], B[3])
                                l.punto(10 + i, 25 + j, a[0] if j % 4 == 0 else a[2] if i + j < -2 else a[1])
            l.rect(8, 35, 5, 1, X)

        f, fa = ob.lampara(X, X, ("f8d890",) * 3, (B[1],) * 3, (3,), 16, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (F[1], F[2], F[3]), (K[0], K[2], K[4]), corte=28, redonda=2, manija="barra", detalle=nev),
            tele=ob.tele(X, (B[0], B[1], B[3]), mando=(K[1], K[2], K[4]), antena=False, mueble=ob.repisa(X, (K[1], K[2], K[4]), cosas), redonda=2, marco=F[0], perilla=(C[0], C[1], C[3])),
            mesita=ob.mesita(X, (K[1], K[3], K[4]), mesa, "abierta"),
            balde=ob.balde(X, (B[0], B[2], B[3]), "liso", [(3, 3, 6, 5, F[3]), (9, 2, 6, 6, C[2])], banda=(C[0], C[1], C[1])),
            radio=ob.tocadiscos(X, (B[0], B[1], B[3]), True, sello=C[1], metal=oro),
            radio_apagada=ob.tocadiscos(X, (B[0], B[1], B[3]), False, sello=C[1], metal=oro),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (K[1], K[2], K[4]), ("d8dccc", "f8f4e4"), (F[1], F[3]), "plano", (B[0], B[2], B[3])),
            calendario=ob.calendario(X, (C[0], C[1], C[2]), (B[1], B[3]), oro, "clip"),
            botiquin=ob.botiquin(X, (K[1], K[2], K[4]), (B[0], B[2], B[3]), cruz=C[1], placa=B[3], tipo="gabinete", metal=F[1]),
            camara=ob.camara(X, (F[0], F[1], F[3]), (B[0], B[1], B[3]), "telemetro"),
            reloj=ob.reloj(X, (K[1], K[2], K[4]), (B[1], B[3]), F[0], C[1], "redondo"),
        )


CUARTO = Zhuhai
