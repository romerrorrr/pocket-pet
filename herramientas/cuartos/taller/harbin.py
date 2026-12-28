"""Harbin winter house: mantequilla, verde pino y rojo de flores, con estufa de azulejos y castillos de hielo afuera."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1e1a22"
A = ("dcb468", "ecc880", "f6da9c", "fceab8")  # mantequilla
B = ("b4b8b4", "dcdcd0", "f2f0e4", "ffffff")  # blanco
V = ("1c4034", "2c6048", "448464", "74b08c", "b0d8b8")  # verde pino
R = ("6c1424", "b02838", "dc4c4c", "f89080")  # rojo
S = ("c04070", "f07ca4", "fcb8cc")  # rosa de flores
Z = ("2c4c88", "4c78b8", "8cb0dc", "c8dcf0")  # azul de loza
M = ("5c3420", "8c5434", "b47c4c", "d8a870")  # miel
H = ("5c90c8", "94c0ec", "ccecfc", "f4fcff")  # hielo
O = ("8c5c1c", "d09c3c", "f8d878")
G = ("3c3c48", "6c6c7c", "a4a4b0")


def peonia(l, x, y, k=5, c=S):
    """La flor grande de la tela del noreste."""
    for i in range(6):
        a = i * math.tau / 6 + 0.4
        l.disco(x + math.cos(a) * k * 0.6, y + math.sin(a) * k * 0.5, max(1, k * 0.42), c[1] if i in (2, 3, 4) else c[0])
        l.punto(round(x + math.cos(a) * k * 0.8), round(y + math.sin(a) * k * 0.7), c[2])
    l.disco(x, y, max(1, k * 0.35), c[2])
    l.punto(x, y, O[2])


def ramita(l, x, y, s=1):
    for j, w in enumerate((3, 5, 4)):
        l.rect(x if s > 0 else x - w + 1, y + j, w, 1, V[3] if j == 0 else V[2])


def copo(l, x, y, c, k=3):
    for i in range(-k, k + 1):
        l.punto(x + i, y, c)
        l.punto(x, y + i, c)
    for i in range(1, k):
        for a, b in ((i, i), (-i, i), (i, -i), (-i, -i)):
            if i < k - 0:
                l.punto(x + a, y + b, c)


def tanghulu(l, x, y, X=None, n=4, c=R):
    """Espino caramelizado en su palito, con la punta arriba."""
    if X:
        for k in range(n):
            l.disco(x, y + 2 + k * 4, 3, X)
        l.rect(x - 1, y + n * 4, 3, 5, X)
    l.rect(x, y - 2, 1, n * 4 + 6, M[3])
    for k in range(n):
        l.disco(x, y + 2 + k * 4, 2, c[1])
        l.rect(x - 1, y + 1 + k * 4, 2, 2, c[2])
        l.punto(x - 1, y + 1 + k * 4, B[3])


def matrioska(l, x, y, h, c, X=None):
    """Muñequita de madera de h de alto, apoyada en y."""
    f = [round((3 + 2.6 * math.sin(max(0, (j / h - 0.3)) / 0.7 * math.pi * 0.72) if j > h * 0.36 else 3.4 * math.sin((j + 1) / (h * 0.4) * math.pi / 2)) * h / 14) for j in range(h)]
    if X:
        for j, w in enumerate(f):
            l.rect(x - w - 1, y - h + j, w * 2 + 3, 2, X)
    for j, w in enumerate(f):
        for i in range(-w, w + 1):
            l.punto(x + i, y - h + 1 + j, c[2] if i < -w * 0.4 else c[1] if i < w * 0.6 else c[0])
    k = max(1, round(h / 9))
    l.disco(x, y - h + round(h * 0.28), k, "fce0c4")
    l.rect(x - 1, y - h + round(h * 0.28), 1, 1, X or G[0])
    l.rect(x + 1, y - h + round(h * 0.28), 1, 1, X or G[0])
    l.disco(x, y - round(h * 0.3), k, O[2])
    l.punto(x, y - round(h * 0.3), S[1])


class Harbin(Cuarto):
    id = "harbin"
    X = X
    foco = 92
    horizonte = 50
    sol = (108, 14)
    cielos = dict(dia=("7cb0dc", "a4cce8", "c8e0ec", "f0e8e4"), noche=("101638", "1c2652", "303c74", "4c5690"))
    nubes = ((132, 13, 24), (96, 22, 20), (18, 15, 26), (206, 12, 26))
    muro_id = ("estufa", "Tiled stove", "Furniture", "piso")
    esquina_id = ("perchero", "Coat stand & felt boots", "Decor", "piso")
    ventana_nombre = "Frosted window & pine cabinet"
    marco_capas = ((B[3], B[2], B[1]), (V[3], V[2], V[1]), (V[3], V[1], V[0]))
    marco_borde = V[0]
    nevera_marco = (V[2], R[1])
    pared = staticmethod(papel(A, [(0, 0, "e4bc74"), (-1, 1, "e4bc74"), (1, 1, "e4bc74"), (0, 1, B[2]), (0, 2, "e4bc74"), (-2, -1, "e4bc74"), (2, -1, "e4bc74")], 16, 12))

    def zocalo(self, l, x, y, w, h):
        # tablero verde pino con cuarterones
        paneles((V[1], V[2], V[2]), V[0], V[3], 20)(l, x, y + 2, w, h - 2)
        for q in range(x - x % 20, x + w, 20):
            for a, b in ((11, 14), (10, 13), (12, 13), (10, 15), (12, 15), (11, 12), (11, 16), (9, 14), (13, 14)):
                if x <= q + a < x + w:
                    l.punto(q + a, y + b, V[3] if (a, b) != (11, 14) else O[2])
        l.rect(x, y, w, 2, B[2])
        l.rect(x, y, w, 1, B[3])
        l.rect(x, y + 2, w, 1, B[0])
        l.rect(x, y + 3, w, 1, V[0])
        l.rect(x, y + h - 2, w, 1, V[1])
        l.rect(x, y + h - 1, w, 1, V[0])

    piso = staticmethod(duela(("a45c3c", "b46c48", "985434"), "7c4028", "c88460"))

    def techo(self, l, w):
        # cornisa blanca de yeso con hojas y carámbanos de papel
        for y, h, c in ((0, 4, B[2]), (4, 2, B[1]), (6, 4, B[2])):
            l.rect(0, y, w, h, c)
            l.rect(0, y, w, 1, B[3])
        l.rect(0, 5, w, 1, B[0])
        l.rect(0, 10, w, 1, B[0])
        for x in range(0, w, 8):
            l.rect(x + 1, 7, 5, 2, B[1])
            l.rect(x + 1, 7, 4, 1, B[3])
        for x in range(0, w, 32):
            peonia(l, x + 16, 3, 4, (B[1], B[2], B[3]))
        l.rect(0, 11, w, 1, V[1])

    def izquierda(self, l):
        # la cortina acolchada de la puerta, de tela roja de flores
        caja(l, 0, 13, 30, 105, (V[0], V[1], V[3]))
        l.rect(3, 17, 24, 101, R[1])
        for x in range(3, 27):
            for y in range(17, 118):
                if (x + y) % 12 == 0 or (x - y) % 12 == 0:
                    l.punto(x, y, R[0])
                elif (x + y) % 12 == 1:
                    l.punto(x, y, "c43844")
        for x, y, k in ((10, 28, 6), (21, 44, 6), (9, 60, 6), (20, 77, 6), (10, 93, 6), (21, 108, 5)):
            peonia(l, x, y, k, S if y % 3 else (S[1], S[2], B[3]))
            ramita(l, x + 5, y + 4, 1) if x < 15 else ramita(l, x - 5, y + 4, -1)
        l.rect(3, 17, 24, 3, V[2])
        l.rect(3, 17, 24, 1, V[4])
        l.rect(25, 20, 2, 98, "8c1c2c")
        l.rect(1, 13, 28, 3, O[1])
        l.rect(1, 13, 28, 1, O[2])

    def muro(self, l):
        # estufa de azulejos blancos y azules, con repisa y fuego
        caja(l, 162, 17, 78, 101, (B[0], B[2], B[3]))
        l.rect(158, 14, 86, 5, B[1])
        l.rect(158, 14, 86, 1, B[3])
        l.rect(158, 18, 86, 1, B[0])
        for y0 in range(20, 116, 13):
            for x0 in range(163, 238, 15):
                k = (x0 // 15 + y0 // 13) % 2
                for y in range(y0, min(116, y0 + 13)):
                    for x in range(x0, x0 + 15):
                        i, j = x - x0, y - y0
                        c = B[2]
                        if i == 14 or j == 12:
                            c = Z[3]
                        elif i == 0 or j == 0:
                            c = B[3]
                        elif i in (1, 13) and j in (1, 11):
                            c = Z[2]
                        else:
                            a, b = abs(i - 7), abs(j - 6)
                            d = math.hypot(a, b)
                            if k:
                                if d < 1.2:
                                    c = O[1]
                                elif d < 4.6 and (a == b or a == 0 or b == 0):
                                    c = Z[1]
                                elif 3.8 < d < 4.9:
                                    c = Z[2]
                            elif a + b == 5 or (a + b == 2) or (a, b) in ((0, 0),):
                                c = Z[2] if a + b != 2 else Z[1]
                        l.punto(x, y, c)
        # boca de la estufa: puerta de hierro abierta y brasas
        for y in range(76, 113):
            for x in range(172, 230):
                u = abs(x - 200.5) / 29
                if y > 76 + 14 * (1 - math.sqrt(max(0, 1 - u * u))):
                    borde = u > 0.93 or y < 79 + 14 * (1 - math.sqrt(max(0, 1 - (u * 1.04) ** 2))) or y > 110
                    l.punto(x, y, O[1] if borde else "4c2420" if trama(x, y) < 0.5 + (y - 95) * 0.02 else "3a1c20")
        for x in range(176, 226):
            h = 8 + 7 * abs(math.sin(x * 0.42)) + 3 * math.sin(x * 1.1)
            h *= 1 - (abs(x - 201) / 32) ** 2
            for j in range(int(h)):
                l.punto(x, 109 - j, "fff0a8" if j < h * 0.3 else "fcc048" if j < h * 0.6 else "f07830")
        for x, w in ((178, 20), (200, 22)):
            l.rect(x, 107, w, 4, M[0])
            l.rect(x, 107, w, 1, M[2])
            l.disco(x + w, 109, 2, M[3])
        l.rect(160, 115, 82, 3, B[1])
        l.rect(160, 115, 82, 1, B[3])
        # repisa de pino verde con medias de fieltro
        co.repisa(l, 157, 56, 88, (V[0], V[2], V[4]), False)
        for x in range(160, 243, 6):
            l.rect(x, 60, 4, 2, V[1])
            l.rect(x + 1, 62, 2, 1, V[0])
        for x, c in ((166, R), (232, Z)):
            l.rect(x, 61, 5, 9, c[1])
            l.rect(x, 61, 5, 2, B[3])
            l.rect(x - 3, 68, 8, 4, c[1])
            l.rect(x - 3, 71, 8, 1, c[0])
            l.rect(x, 65, 5, 1, c[2])

    def hueco(self, x, y):
        return y >= 30 or abs(x - 113) <= 33 * math.sqrt(max(0, 1 - ((30 - y) / 26) ** 2))

    def barrotes(self, l, h):
        barrote(l, h, 111, 18, 4, 61, B[2])
        barrote(l, h, 114, 18, 1, 61, B[0])
        barrote(l, h, 111, 18, 1, 61, B[3])
        barrote(l, h, 80, 35, 67, 2, B[2])
        barrote(l, h, 80, 36, 67, 1, B[0])
        self._escarcha(l, h, ((80, 111), (115, 147)), 37, 79)

    def _escarcha(self, l, h, vidrios, y0, y1):
        """Escarcha en las esquinas de abajo de cada vidrio."""
        for a, b in vidrios:
            for x in range(a, b):
                for y in range(y0, y1):
                    if not h[y, x]:
                        continue
                    d = min(math.hypot(x - a, y - y1 + 1), math.hypot(b - 1 - x, y - y1 + 1))
                    q = 10 + 2.6 * math.sin(math.atan2(y1 - y, min(x - a, b - x) + 0.1) * 9)
                    if d < q - 4 or (d < q and trama(x, y) < 0.55 - (d - q + 4) * 0.1):
                        l.punto(x, y, H[3] if (x + y) % 3 else H[2])

    def hueco_visita(self, x, y):
        q = (x - 32) % 66
        return x < 230 and (y >= 26 or abs(q - 32.5) <= 33 * math.sqrt(max(0, 1 - ((26 - y) / 22) ** 2)))

    def barrotes_visita(self, l, h):
        for x in (97, 163):
            barrote(l, h, x - 2, 12, 4, 65, B[2])
            barrote(l, h, x + 1, 12, 1, 65, B[0])
        for x in (64, 130, 196):
            barrote(l, h, x, 12, 2, 65, B[2])
        barrote(l, h, 32, 30, 196, 2, B[2])
        barrote(l, h, 32, 31, 196, 1, B[0])
        self._escarcha(l, h, ((32, 64), (66, 95), (99, 130), (132, 161), (165, 196), (198, 228)), 32, 77)

    def sobre_marco(self, l):
        # estrella roja de papel y copos colgados en el vidrio
        for x, n, c in ((92, 8, B[3]), (134, 11, B[3])):
            l.rect(x, 18, 1, n, B[1])
            copo(l, x, 18 + n + 3, c, 3)

    def mueble(self, l):
        # alacena de pino verde con mantelito tejido
        caja(l, 66, 85, 94, 4, (V[0], V[2], V[4]))
        caja(l, 69, 89, 88, 27, (V[0], V[1], V[3]))
        for k, x in enumerate((72, 101, 130)):
            caja(l, x, 92, 24, 20, (V[3], V[2], V[0]))
            l.rect(x + 3, 95, 18, 14, A[2])
            l.rect(x + 3, 95, 18, 1, V[0])
            peonia(l, x + 12, 102, 5, (R[1], R[2], R[3]))
            ramita(l, x + 16, 105)
            ramita(l, x + 8, 105, -1)
        for x in (70, 150):
            l.rect(x, 115, 6, 3, V[0])
        for x in range(92, 134):  # mantelito de encaje
            a = abs((x - 92) % 8 - 4)
            l.rect(x, 85, 1, 6 - a // 2, B[3] if x % 2 else B[2])
            l.punto(x, 88, Z[2] if a == 2 else B[2])
        co.velador(l, (R[2], "ffe4b4", "fff8dc"), (Z[1], Z[2], Z[3]), 5, (7, 9, 11, 13, 13, 15, 15, 15), R[1])
        matrioska(l, 102, 84, 15, R)
        matrioska(l, 111, 84, 10, Z[:3])

    def esquina(self, l):
        # perchero con abrigo de flores, gorro, patines y botas de fieltro
        l.rect(343, 46, 3, 70, M[1])
        l.rect(343, 46, 1, 70, M[3])
        l.rect(336, 115, 17, 3, M[1])
        l.rect(336, 115, 17, 1, M[3])
        for s in (-1, 1):
            l.linea([(344, 54), (344 + s * 8, 50), (344 + s * 10, 46)], M[2], 2)
        # gorro de piel
        perfil(l, 344, 42, (9, 12, 13, 14, 17, 18, 18, 17), (M[0], M[1], M[2]))
        l.rect(340, 43, 8, 3, R[1])
        # abrigo
        for j in range(38):
            w = 7 + j // 6
            for i in range(-w, w + 1):
                l.punto(344 + i, 56 + j, R[0] if i == w or i == 0 else R[2] if i < -w * 0.5 else R[1])
        for a, b, k in ((-6, 63, 4), (6, 70, 4), (-6, 79, 4), (6, 87, 4)):
            peonia(l, 344 + a, b, k, S if b % 2 else (S[1], S[2], B[3]))
        l.rect(338, 55, 13, 3, B[2])
        l.rect(332, 91, 26, 3, B[2])
        for x in range(332, 358, 3):
            l.punto(x, 92, B[0])
        # patines colgados
        for x, y in ((329, 62), (331, 70)):
            l.linea([(335, 50), (x + 3, y)], B[0], 1)
            l.rect(x, y, 5, 6, B[3])
            l.rect(x - 3, y + 4, 8, 3, B[2])
            l.rect(x - 4, y + 8, 10, 1, G[1])
        # botas de fieltro
        for x in (326, 334):
            l.rect(x, 101, 7, 14, G[1])
            l.rect(x, 101, 2, 14, G[2])
            l.rect(x - 3, 110, 10, 6, G[1])
            l.rect(x - 3, 115, 10, 2, G[0])
            l.rect(x, 101, 7, 2, R[2])

    def adornos(self, l):
        # corona de tanghulu y ramas de pino
        for k in range(18):
            a = k * math.tau / 18
            x, y = round(342 + 10 * math.cos(a)), round(28 + 10 * math.sin(a))
            l.linea([(x, y), (round(342 + 14 * math.cos(a + 0.35)), round(28 + 14 * math.sin(a + 0.35)))], V[1 + k % 3], 2)
            l.linea([(x, y), (round(342 + 7 * math.cos(a + 0.35)), round(28 + 7 * math.sin(a + 0.35)))], V[2 + k % 2], 1)
        for k in range(9):
            a = k * math.tau / 9
            x, y = round(342 + 10 * math.cos(a)), round(28 + 10 * math.sin(a))
            l.disco(x, y, 1.5, R[1])
            l.punto(x - 1, y - 1, R[3])
        l.rect(338, 39, 9, 3, R[2])
        l.rect(339, 41, 2, 5, R[1])
        l.rect(344, 41, 2, 5, R[1])

    def tapete(self, l):
        # la tela roja de peonías, hecha alfombra
        def centro(x, y):
            for a, b, k in ((92, 131, 0), (118, 143, 1), (145, 132, 0), (172, 144, 1), (229, 131, 0), (240, 145, 1), (205, 145, 0), (84, 146, 1)):
                u, v = x - a, (y - b) * 1.5
                d, q = math.hypot(u, v), math.atan2(v, u)
                if d < 1.8:
                    return O[2]
                if d < 7.5 + 1.8 * math.cos(q * 5):
                    return ((S[0], S[1], S[2]) if not k else (S[1], S[2], B[3]))[2 if d < 3.6 else 1 if d < 6 else 0]
                if d < 13 and abs(math.sin(q * 1.5 + k)) > 0.9:
                    return V[3] if d < 10.5 else V[2]
            return R[1] if trama(x, y) > 0.14 else "9c2030"

        tapete_marco(l, [(1.2, V[2]), (0.8, O[2]), (0.8, R[0])], centro, X, B[2])
        cojin(l, (V[0], V[1], V[3], X))

    # --- el parque de hielo
    def lejos(self, l, luces):
        pa.cerros(l, 45, 3, "b4cce4", 26, 0.6, 1.2, "dcecf4")
        for x in range(1, 260, 9):
            pa.pino(l, x, 55, 11 + x * 7 % 5, ("6c98a4", "8cb4b8", "e8f4f8"))

    def _bloques(self, l, x, y, w, h, luces, tono, almena=True):
        """Torre de hielo: bloques con luz de color adentro."""
        l.rect(x, y, w, h, H[1])
        l.rect(x, y, 1, h, H[3])
        l.rect(x + w - 1, y, 1, h, H[0])
        for j in range(0, h, 4):
            l.rect(x, y + j, w, 1, H[2])
            for i in range((j // 4 % 2) * 2, w - 2, 5):
                l.rect(x + i + 1, y + j + 1, min(3, w - i - 2), 2, (H[2], "f4d0e4", "ccd4fc", "d0f4ec", H[3])[(i * 3 + j) % 5])
                luces.append((x + i + 1, y + j + 1, min(3, w - i - 2), 2, tono))
        if almena:
            for i in range(0, w, 4):
                l.rect(x + i, y - 2, 2, 2, H[3])

    def _aguja(self, l, x, y, w, h):
        for j in range(h):
            a = round((j + 1) / h * w / 2)
            l.rect(x - a, y - h + j, a * 2 + 1, 1, H[2] if j % 3 else H[3])
            l.punto(x + a, y - h + j, H[0])
        l.rect(x, y - h - 3, 1, 3, H[3])

    def medio(self, l, luces):
        pa.suelo(l, 55, ("e4eef8", "ccdcf0"), ("ffffff", "b8cce4"), 90)
        self.tonos = []
        for x in (106, 6, 200):
            t = []
            self._bloques(l, x + 2, 36, 12, 22, t, 0)
            self._aguja(l, x + 8, 34, 14, 10)
            self._bloques(l, x + 44, 38, 12, 20, t, 0)
            self._aguja(l, x + 50, 36, 14, 9)
            self._bloques(l, x + 13, 42, 32, 16, t, 0)
            self._bloques(l, x + 21, 26, 16, 18, t, 0)
            self._aguja(l, x + 29, 24, 18, 13)
            l.rect(x + 25, 48, 8, 10, "5c88c0")
            l.rect(x + 26, 46, 6, 2, "5c88c0")
            l.rect(x + 27, 50, 4, 8, "fce8b0")
            t2 = [(x + 27, 50, 4, 8, 0)]
            # cada torre brilla de un color
            for q in t:
                if x + 22 < q[0] < x + 33 and q[1] > 43:
                    continue  # la puerta
                k = (q[0] - x) // 12 + (q[1] // 10)
                self.tonos.append((*q[:4], ("fc90c8", "88a4fc", "7cecc8", "fcc87c", "c49cfc")[k % 5]))
            luces.extend(t2)
        # tobogán de hielo
        for x0 in (74, 170):
            l.linea([(x0 - 8, 62), (x0 + 6, 58), (x0 + 16, 46)], H[1], 4)
            l.linea([(x0 - 8, 61), (x0 + 6, 57), (x0 + 16, 45)], H[3], 1)
            l.rect(x0 + 15, 46, 5, 14, H[0])
            l.rect(x0 + 15, 46, 1, 14, H[2])

    def cerca(self, l, luces):
        for x in range(260):
            y = 66 + round(1.5 * math.sin(x / 11))
            l.rect(x, y, 1, 74 - y, "f8fcff" if trama(x, y) < 0.7 else "dce8f8")
            l.punto(x, y, "ffffff")
        for x, a in ((95, 30), (162, 34), (3, 32), (66, 26), (200, 30), (254, 34)):
            pa.pino(l, x, 70, a, ("2c6458", "44887c", "f0f8fc"))
        for x in (112, 150, 30, 214):  # faroles rojos en la nieve
            l.rect(x, 58, 1, 11, M[0])
            l.disco(x, 58, 2.4, R[1])
            l.rect(x - 1, 57, 2, 2, R[2])
            l.rect(x - 1, 55, 3, 1, O[1])
            luces.append((x - 1, 57, 3, 3, 0))

    def capas(self, momento):
        # de noche y al caer el sol, los castillos se encienden cada torre de un color
        out = super().capas(momento)
        if momento != "dia":
            t = out[2]
            t._usar(t.img.copy())
            for x, y, w, h, c in self.tonos:
                for i in range(w):
                    for j in range(h):
                        if momento == "noche" or (x + i + y + j) % 2:
                            t.punto(x + i, y + j, c)
        return out

    def porche(self):
        def techo(l, c):
            # nieve sobre la cornisa, con carámbanos y luces
            l.rect(0, 0, 260, 5, "e4eef8")
            l.rect(0, 0, 260, 2, B[3])
            for x in range(260):
                y = 4 + round(1.2 * math.sin(x / 6.5))
                l.rect(x, 2, 1, y - 1, B[3])
                l.punto(x, y + 1, H[1])
                l.rect(x, y + 2, 1, 7 - y, V[2])
                q = (x * 7) % 23
                n = 4 if q == 3 else 3 if q in (4, 9) else 2 if q in (2, 10, 16) else 0
                l.rect(x, 8, 1, 1 + n, H[2] if n else V[0])
                l.punto(x, 9 + n, X)
            for x in range(6, 260, 13):
                k = (O[2], R[2], Z[2], S[1])[x // 13 % 4]
                l.rect(x - 1, 9, 3, 4, X)
                l.rect(x, 10, 1, 2, k)

        def flores_(l, x, y):
            for xx in range(x + 3, x + 17):
                for yy in range(y + 4, y + 36):
                    l.punto(xx, yy, R[0] if (xx + yy) % 8 == 0 or (xx - yy) % 8 == 0 else R[1])
            for a, b in ((7, 11), (13, 20), (7, 29)):
                peonia(l, x + a, y + b, 4)
            caja(l, x + 4, y + 42, 12, 15, (V[3], V[1], V[0]))

        def trineo(l, c):
            # trineo de madera con una manta y un canasto de peras heladas
            for a, b in ((X, 3), (M[2], 1)):
                l.linea([(222, 98), (225, 104), (252, 104)], a, b)
                l.linea([(228, 104), (230, 97)], a, b)
                l.linea([(247, 104), (245, 97)], a, b)
            l.rect(223, 93, 30, 5, X)
            for x in range(224, 252, 4):
                l.rect(x, 94, 3, 3, M[2])
                l.rect(x, 94, 3, 1, M[3])
            l.rect(226, 85, 14, 9, X)
            l.rect(227, 86, 12, 7, R[1])
            l.rect(227, 86, 12, 1, R[3])
            peonia(l, 233, 90, 3)
            l.rect(241, 86, 11, 8, X)
            l.rect(242, 88, 9, 5, M[2])
            for x in (243, 246, 249):
                l.disco(x, 86, 2.4, X)
                l.disco(x, 86, 1.6, M[0])
                l.punto(x - 1, 85, H[2])
            l.rect(220, 105, 36, 2, B[3])

        return dict(
            borde=X, pared=A, piso=("7c4028", "985434", "a45c3c", "b46c48", "c88460"), madera=(M[0], M[0], M[1], M[2], M[3]), poste=(V[0], V[2], V[4]), banca=(M[0], M[0], M[1], M[2], M[3]),
            jardinera=(R[0], R[1], R[2]), cortina=(B[0], B[2], B[3]), hojas=V, flores=(R[2], B[3], R[3]), tapete=(R[1], R[0], S[1]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (V[0], V[1], V[3]), None, O[2], None, detalle=flores_),
            baranda=self._baranda, objeto=trineo,
        )

    def _baranda(self, l, c):
        co.baranda(X, (V[1], V[2], V[4]), 8, 2, "torneada")(l, c)
        for x in range(41, 219):  # nieve encima
            h = 2 + round(0.8 * math.sin(x / 5))
            l.rect(x, 61 - h, 1, h + 1, B[3])
            l.punto(x, 60 - h, X)
            l.punto(x, 62, H[1])

    def _farol(self, l, x, luz):
        # estrella de hielo
        l.rect(x, 9, 1, 3, X)
        for q, c in ((8, X), (7, H[1]), (5, luz[1]), (2, luz[2])):
            for j in range(-q, q + 1):
                for i in range(-q, q + 1):
                    a, b = abs(i), abs(j)
                    if a + b <= q or (a + b <= q * 1.5 and a <= q * 0.62 and b <= q * 0.62):
                        l.punto(x + i, 20 + j, c)

    def visita(self, l):
        co.alfeizar(l, (V[0], V[2], V[4]))
        for x, s in ((0, 0), (259, 1)):
            cortina(l, x, 6, 78, 24, (R[0], R[1], R[1], R[2]), s, 0.62, 8, (B[0], B[2], B[3]))
        for x, y in ((7, 16), (14, 30), (6, 44), (6, 68), (252, 16), (245, 30), (253, 44), (253, 68)):
            peonia(l, x, y, 4)
        for x, h, c in ((44, 18, R), (56, 13, V[1:4]), (65, 9, Z[:3])):
            matrioska(l, x, 77, h, c, X)
        ob.taza(l, 206, 77, (Z[1], B[2], B[3]), X)

    def objetos(self):
        def nev(l):
            # nevera roja de flores, con copo de nieve arriba
            copo(l, 13, 14, B[3], 5)
            copo(l, 13, 14, B[3], 2)
            for x, y, k, c in ((10, 44, 7, S), (18, 60, 6, (S[1], S[2], B[3])), (8, 68, 4, S)):
                peonia(l, x, y, k, c)
            ramita(l, 17, 48)
            ramita(l, 11, 62, -1)

        def cosas(l, x, y, w, h):
            # ovillos y muñequitas
            for a, c in ((4, R[2]), (12, Z[2]), (20, B[2])):
                l.disco(x + a, y + 5, 3, c)
                l.linea([(x + a - 2, y + 4), (x + a + 2, y + 6)], G[1], 1)
            for a, hh, c in ((33, 8, R), (41, 7, V[1:4]), (48, 6, Z[:3])):
                matrioska(l, x + a, y + 7, hh, c)

        def mesa(l):
            # tetera esmaltada, vaso y plato de tanghulu
            l.rect(4, 0, 11, 8, X)
            l.rect(5, 1, 9, 6, B[2])
            l.rect(5, 1, 3, 6, B[3])
            l.rect(5, 5, 9, 1, Z[1])
            peonia(l, 10, 3, 2, R[1:])
            l.rect(14, 2, 3, 2, X)
            l.rect(1, 2, 4, 1, X)
            ob.taza(l, 22, 6, (Z[1], B[2], B[3]), X)
            l.rect(34, 5, 21, 2, X)
            l.rect(35, 5, 19, 1, Z[3])
            for x in range(37, 52, 4):
                l.disco(x, 3, 2.4, X)
                l.disco(x, 3, 1.6, R[2])
                l.punto(x - 1, 2, B[3])
            l.rect(53, 3, 5, 1, M[2])

        def alt(l, on):
            # farol de hielo en estrella
            for q, c in ((10, X), (9, H[2] if on else H[1]), (7, "ffe8a8" if on else H[2]), (4, "fffbe4" if on else H[3])):
                for j in range(-q, q + 1):
                    for i in range(-q, q + 1):
                        a, b = abs(i), abs(j)
                        if a + b <= q or (a + b <= q * 1.5 and a <= q * 0.62 and b <= q * 0.62):
                            l.punto(10 + i, 25 + j, c)
            for i in range(-6, 7):
                l.punto(10 + i, 25, H[1])
                l.punto(10, 25 + i, H[1])
            l.rect(9, 36, 3, 4, X)
            l.rect(10, 36, 1, 3, R[2])

        f, fa = ob.lampara(X, V[3], ("ffe8a8",) * 3, (H[1],) * 3, (3,), 15, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (R[0], R[1], R[2]), (G[0], G[2], B[3]), corte=28, redonda=4, manija="barra", detalle=nev),
            tele=ob.tele(X, (V[0], V[2], V[4]), mando=(A[0], A[1], A[3]), mueble=ob.repisa(X, (M[1], M[2], M[3]), cosas), redonda=3, marco=V[0], perilla=(R[0], R[2], R[3])),
            mesita=ob.mesita(X, (M[0], M[2], M[3]), mesa, "torneada"),
            balde=ob.balde(X, (Z[0], Z[1], Z[2]), "metal", [(3, 3, 6, 5, R[2]), (9, 2, 6, 6, B[2])], banda=(B[1], B[2], B[3])),
            radio=ob.tocadiscos(X, (Z[0], Z[1], Z[2]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (Z[0], Z[1], Z[2]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (V[1], V[2], V[4]), ("d4dce4", "f8fcff"), (H[0], H[1]), "fieltro", (R[0], R[1], R[2]), detalle=lambda l: [copo(l, x, y, B[3], 2) for x, y in ((6, 6), (56, 6), (6, 46), (56, 46))]),
            calendario=ob.calendario(X, (Z[0], Z[1], Z[2]), (B[0], B[3]), (G[0], G[2], B[3]), "anillos", lambda l: [copo(l, 8, 6, B[3], 1)]),
            botiquin=ob.botiquin(X, (B[0], B[1], B[3]), (V[1], V[2], V[3]), cruz=R[1], placa=B[3], tipo="gabinete", metal=O[2]),
            camara=ob.camara(X, (R[0], R[1], R[2]), (G[0], G[2], B[3]), "telemetro"),
            reloj=ob.reloj(X, (M[1], M[2], M[3]), (B[1], B[3]), V[0], R[1], "engrane"),
        )


CUARTO = Harbin
