"""Suzhou garden house: seda verde agua, palo de rosa y glicinias, con una puerta de luna al patio."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "231a22"
S = ("b0d0b8", "c4e0ca", "d2ecd4", "e6f6de")  # seda verde agua
B = ("d6d6cc", "ebebe2", "f8f8f0")  # cal del jardín
M = ("4a2220", "74382c", "985038", "bc7450", "dca47c")  # palo de rosa
G = ("6a4a94", "9270bc", "b89cdc", "dccaf2")  # glicinia
T = ("4a525a", "69737a", "8a949a", "b0b8ba")  # teja gris
J = ("2f6c58", "4f9478", "80bc9c", "b8e0c4")  # jade
P = ("8c98a0", "a4b0b4", "bac4c4", "d0d8d4")
O = ("8a6426", "cca04a", "f0d890")
V = ("3f7450", "619a60", "90bf78", "c0dc9c")


def glicinia(l, x, y, n, sem=0):
    """Un racimo que cuelga, ancho arriba y en punta abajo."""
    for j in range(n):
        w = max(1, round(3.4 * (1 - j / n) + 0.6))
        for i in range(-w, w + 1):
            if (i * 3 + j * 2 + sem) % 5 and abs(i) <= w - (j % 2):
                k = (i + j * 2 + sem) % 4
                l.punto(x + i, y + j, G[3] if i < 0 and k == 0 else G[2] if k < 2 else G[1])
    l.punto(x, y + n, G[0])


def hojitas(l, x, y, n, sem=1):
    q = random.Random(sem)
    for _ in range(n):
        a, b = x + q.randint(-7, 7), y + q.randint(-2, 3)
        l.rect(a, b, q.choice((2, 3)), 1, q.choice(V[1:]))
        l.punto(a + 1, b + 1, V[0])


def celos(l, x, y, w, h, c, luz=None):
    """Celosía de jardín: rombo al centro y cuadros en las esquinas."""
    cx, cy = x + w / 2 - 0.5, y + h / 2 - 0.5
    for j in range(h):
        for i in range(w):
            u, v = abs(x + i - cx) / (w / 2), abs(y + j - cy) / (h / 2)
            d = u + v
            if abs(d - 0.7) < 1.3 / min(w, h) or abs(d - 1.25) < 1.3 / min(w, h) or (d > 0.7 and (abs(x + i - cx) < 0.6 or abs(y + j - cy) < 0.6)):
                l.punto(x + i, y + j, c)


def ciruelo(cx, cy, q):
    """Hueco en forma de flor de cinco pétalos."""

    def f(x, y):
        for k in range(5):
            a = -math.pi / 2 + k * math.tau / 5
            if math.hypot(x - cx - math.cos(a) * q * 0.52, y - cy - math.sin(a) * q * 0.52) < q * 0.56:
                return True
        return math.hypot(x - cx, y - cy) < q * 0.5

    return f


class Suzhou(Cuarto):
    id = "suzhou"
    X = X
    foco = 92
    horizonte = 46
    sol = (150, 13)
    cielos = dict(dia=("88bcd0", "a8d0da", "c8e2e0", "e6f0e2"))
    nubes = ((100, 13, 26), (150, 21, 20), (18, 16, 24), (206, 14, 26))
    muro_id = ("puerta_luna", "Moon gate", "Wall", "pared")
    esquina_id = ("bonsai", "Pine bonsai stand", "Decor", "piso")
    ventana_nombre = "Plum-blossom window & scroll table"
    marco_capas = ((M[4], M[2], M[1]), (M[3], M[2], M[1]), (M[3], M[1], M[0]))
    marco_borde = M[0]
    nevera_marco = (J[2], M[3])
    pared = staticmethod(
        papel(S, [(0, 0, S[3]), (1, 0, S[3]), (-1, 1, S[3]), (2, 1, S[3]), (0, 2, S[0]), (1, 2, S[0]), (0, 1, S[3]), (1, 1, S[0])], 18, 11)
    )

    def zocalo(self, l, x, y, w, h):
        paneles((M[2], M[2], M[3]), M[1], M[4], 24)(l, x, y, w, h)
        for q in range(x - x % 24, x + w, 24):
            for a, b in ((12, 0), (13, 0), (11, 1), (14, 1), (10, 2), (15, 2), (11, 3), (14, 3), (12, 4), (13, 4), (12, 2), (13, 2)):
                if x <= q + a < x + w:
                    l.punto(q + a, y + 11 + b, M[4])
        l.rect(x, y, w, 1, M[4])
        l.rect(x, y + 1, w, 1, M[3])
        l.rect(x, y + 2, w, 1, M[0])
        l.rect(x, y + h - 2, w, 1, M[3])
        l.rect(x, y + h - 1, w, 1, M[0])

    piso = staticmethod(baldosas(("aeb6b0", "bcc4bc", "c6cdc4"), "8f9a96", ("c4cac2", "d0d6cc", "d8ddd2"), 24, None, True))

    def techo(self, l, w):
        veta(l, 0, 0, w, 11, (M[1], M[2], M[2]), False, 3)
        l.rect(0, 9, w, 1, M[4])
        l.rect(0, 10, w, 1, M[1])
        l.rect(0, 11, w, 1, M[0])
        for x in range(0, w, 36):
            caja(l, x, 0, 5, 12, (M[0], M[1], M[3]))
            for k in range(3):  # nube tallada
                l.rect(x - 7 + k * 2, 11 - (2 - k), 3, 3 - k + k, M[2])
                l.rect(x + 9 - k * 2, 11 - (2 - k), 3, 3, M[2])

    def izquierda(self, l):
        # biombo de seda con glicinias
        for x in (0, 15):
            caja(l, x, 16, 15, 102, (M[0], M[2], M[4]))
            l.rect(x + 2, 20, 11, 58, B[2])
            for y in range(20, 78):
                if trama(x, y) < 0.2:
                    l.punto(x + 3 + y % 9, y, B[1])
            caja(l, x + 2, 82, 11, 32, (M[4], M[1], M[0]))
            celos(l, x + 3, 86, 9, 24, M[3])
        l.linea([(2, 24), (12, 27), (20, 24), (27, 28)], M[1], 1)
        for x, y, n in ((5, 27, 15), (10, 30, 20), (19, 27, 17), (25, 30, 12)):
            glicinia(l, x, y, n, x)
        hojitas(l, 8, 24, 5, 2)
        hojitas(l, 22, 24, 4, 3)
        l.rect(13, 16, 4, 102, M[1])
        l.rect(14, 16, 1, 102, M[3])

    def muro(self, l):
        # muro de cal con remate de tejas y una puerta de luna hacia el patio
        l.rect(157, 20, 88, 98, B[1])
        for x in range(157, 245):
            for y in range(20, 118):
                if trama(x, y) < 0.18:
                    l.punto(x, y, B[2])
                elif trama(x + 2, y + 1) < 0.05 + max(0, y - 96) * 0.012:
                    l.punto(x, y, B[0])
        cx, cy, q = 201, 71, 39
        for y in range(28, 118):
            for x in range(158, 244):
                d = math.hypot(x - cx, y - cy)
                if d <= q + 4:
                    if d > q + 3:
                        l.punto(x, y, T[1])
                    elif d > q:
                        l.punto(x, y, T[3] if (x - cx) + (y - cy) < 0 else T[2])
                    else:
                        self._patio(l, x, y, cx, cy)
        # el patio de adentro: piedra, bambú y rocas
        dentro = lambda x, y: math.hypot(x - cx, y - cy) <= q - 0.5
        t = Lienzo(360, 160)
        for k, (x, y0) in enumerate(((172, 44), (177, 38), (184, 41), (222, 40), (229, 46), (216, 45))):
            for y in range(y0, 104):
                t.rect(x, y, 2, 1, V[2] if y % 11 else V[0])
                t.punto(x + 1, y, V[1])
            for j in range(9):
                a, b = x + (j * 7 + k * 3) % 13 - 6, y0 + 1 + j * 4
                t.linea([(a, b), (a + (3 if j % 2 else -3), b + 2)], V[1 + (j + k) % 3], 1)
                t.punto(a, b + 1, V[1])
        for x, y, a, b in ((226, 92, 12, 15), (218, 98, 8, 9), (233, 97, 7, 8)):  # roca de Taihu
            for j in range(-b, b + 1):
                for i in range(-a, a + 1):
                    if (i / a) ** 2 + (j / b) ** 2 <= 1 + 0.2 * math.sin(i * 1.7 + j):
                        v = i / a + j / b
                        c = T[3] if v < -0.4 else P[2] if v < 0.3 else T[2]
                        t.punto(x + i, y + j, c)
        for x, y, r in ((224, 86, 3), (230, 94, 2), (219, 97, 2)):
            t.disco(x, y, r, T[1])
        for x in range(160, 243):
            if x % 3:
                t.rect(x, 103 - x % 4, 1, 3 + x % 4, V[1 + x % 3])
        for (x, y) in [(x, y) for x in range(158, 244) for y in range(28, 118)]:
            if t.hay(x, y) and dentro(x, y):
                l.p[x, y] = t.p[x, y]
        for x, y, n in ((183, 32, 17), (191, 33, 24), (199, 32, 19), (208, 33, 22), (217, 32, 15), (176, 38, 14), (225, 37, 14)):
            glicinia(l, x, y, n, x)
        l.linea([(168, 36), (184, 29), (204, 31), (222, 30), (236, 38)], M[1], 2)
        for k, x in enumerate(range(172, 236, 8)):
            hojitas(l, x, 31 + abs(x - 202) // 9, 5, k)
        # escalón de piedra
        caja(l, 178, 111, 47, 7, (P[0], P[2], P[3]))
        # tejadillo de tejas con puntas alzadas
        for x in range(152, 250):
            q2 = (x - 152) % 6
            s = max(0, abs(x - 201) - 40) // 3
            for y in range(13, 21):
                l.punto(x, y - s, T[3] if q2 == 1 else T[0] if q2 == 5 else T[2] if y < 19 else T[1])
            l.punto(x, 21 - s, T[0] if q2 in (0, 5) else T[1])
            l.punto(x, 12 - s, T[1])

        # repisa de palo de rosa con ménsulas de nube
        co.repisa(l, 157, 56, 88, (M[0], M[3], M[4]), False)
        for x, s in ((163, 1), (238, -1)):
            for k, w in enumerate((6, 5, 3, 1)):
                l.rect(x if s > 0 else x - w + 1, 60 + k, w, 1, M[2] if k < 2 else M[1])

    def _patio(self, l, x, y, cx, cy):
        if y > 101:
            c = P[3] if trama(x, y) < 0.5 else P[2]
        else:
            c = "f4f6e8" if trama(x, y) < 0.75 - (y - 32) * 0.007 else "e2eedc"
        l.punto(x, y, c)

    hueco = staticmethod(ciruelo(113, 49, 31))

    def hueco_visita(self, x, y):
        for cx in (62, 130, 198):
            if ciruelo(cx, 45, 33)(x, y):
                return True
        return False

    def barrotes(self, l, h):
        for y in range(18, 79):
            for x in range(80, 147):
                if not h[y, x]:
                    continue
                d, a = math.hypot(x - 113, y - 49), math.atan2(y - 49, x - 113)
                k = (a + math.pi / 2 + math.pi / 5) % (math.tau / 5) - math.pi / 5
                # rayos entre pétalos: el centro queda libre
                if d > 19 and abs(abs(k) - math.pi / 5) * d < 0.9:
                    l.punto(x, y, M[2])

    def sobre_marco(self, l):
        for x, y, n in ((82, 17, 12), (89, 15, 16), (137, 15, 15), (144, 17, 11)):
            glicinia(l, x, y, n, x)
        hojitas(l, 86, 15, 5, 5)
        hojitas(l, 140, 15, 5, 6)

    def mueble(self, l):
        # mesa de altar con puntas alzadas, rollos y un cajón con herraje de jade
        l.rect(66, 85, 94, 4, M[0])
        caja(l, 66, 85, 94, 3, (M[1], M[3], M[4]))
        for x in (66, 157):
            l.rect(x, 83, 3, 2, M[3])
            l.punto(x + 1, 83, M[4])
        for x in (72, 148):
            caja(l, x, 89, 6, 29, (M[0], M[2], M[4]))
        caja(l, 78, 89, 70, 12, (M[0], M[2], M[3]))
        for x in (81, 104, 127):
            caja(l, x, 91, 18, 8, (M[4], M[2], M[1]))
            l.rect(x + 7, 94, 4, 2, J[2])
            l.punto(x + 7, 94, J[3])
        l.rect(78, 101, 70, 13, M[1])
        for x in range(78, 148):
            for y in range(101, 114):
                if trama(x, y) < 0.3:
                    l.punto(x, y, M[0])
        for k, x in enumerate((83, 90, 97, 86, 93)):  # rollos de pintura
            y = 109 if k < 3 else 104
            l.disco(x + 2, y + 1, 3, (B[2], G[2], J[3], B[1], O[2])[k])
            l.disco(x + 2, y + 1, 1, M[3])
        for x, w, c in ((108, 15, J[1]), (126, 15, G[1])):  # cajas de seda
            caja(l, x, 104, w, 10, (M[0], c, B[1]))
            l.rect(x + w // 2 - 1, 104, 2, 10, O[1])
        caja(l, 72, 114, 82, 4, (M[0], M[2], M[4]))
        co.velador(l, (G[2], "f0e6fa", "ffffff"), (J[0], J[1], J[3]), 5, (9, 11, 13, 14, 15, 15, 14, 13, 11), G[1])
        # jarrón de jade con una rama de ciruelo
        perfil(l, 106, 74, (4, 3, 4, 6, 8, 8, 8, 7, 5, 6, 7), (J[1], J[2], J[3]))
        l.linea([(106, 74), (103, 67), (108, 60)], M[1], 1)
        for x, y in ((108, 59), (104, 63), (102, 68), (108, 65)):
            l.estrella(x, y, "f4b0c4", "fff4d0")

    def esquina(self, l):
        # pino en bonsái sobre un pedestal alto, y un banco de porcelana
        caja(l, 331, 78, 26, 3, (M[1], M[3], M[4]))
        for x in (333, 351):
            caja(l, x, 81, 3, 37, (M[0], M[2], M[4]))
        l.rect(336, 84, 15, 5, M[1])
        celos(l, 336, 84, 15, 5, M[3])
        l.rect(334, 106, 20, 2, M[2])
        caja(l, 333, 72, 22, 6, (J[0], J[1], J[3]))
        l.rect(333, 72, 22, 2, J[2])
        l.linea([(344, 72), (341, 64), (347, 57), (342, 49)], M[1], 3)
        l.linea([(344, 72), (341, 64), (347, 57), (342, 49)], M[2], 1)
        l.linea([(346, 58), (354, 55)], M[1], 2)
        for x, y, a, b in ((341, 46, 10, 5), (353, 53, 7, 4), (334, 60, 7, 4), (345, 40, 6, 3)):
            follaje(l, x, y, a, b, V, x, 0.2)
        perfil(l, 343, 94, (9, 11, 12, 13, 13, 13, 13, 13, 13, 13, 13, 12), ("8ca4c4", "e4ecf2", "ffffff"))
        for x in range(338, 349, 3):
            l.punto(x, 95, G[1])
            l.punto(x, 104, G[1])
        for a, b in ((0, 0), (-1, 1), (1, 1), (-2, 2), (2, 2), (-1, 3), (1, 3), (0, 4)):
            l.punto(343 + a, 98 + b, G[1])

    def adornos(self, l):
        # rollo con pintura de tinta
        l.rect(333, 14, 19, 2, M[1])
        l.rect(335, 16, 15, 20, B[2])
        l.rect(335, 16, 15, 2, G[2])
        for i in range(13):
            h = round(5 + 3 * math.sin(i * 0.8))
            l.rect(336 + i, 30 - h, 1, h, P[2 if i % 3 else 1])
        l.disco(346, 21, 1, "d86a5c")
        l.rect(333, 36, 19, 1, M[2])

    def tapete(self, l):
        def centro(x, y):
            a, b = (x + (y // 7 % 2) * 8) % 16, (y - 125) % 7
            if (a, b) in ((7, 2), (8, 1), (9, 2), (8, 3), (6, 3), (10, 3)):
                return G[3]
            return "8fb8a0" if trama(x, y) < 0.2 else "9cc4aa"

        tapete_marco(l, [(1.2, B[2]), (1.4, J[1]), (0.8, B[2])], centro, X, B[1])
        cojin(l, (G[0], G[1], G[2], X))

    # --- el jardín
    def lejos(self, l, luces):
        pa.cerros(l, 40, 2, "a8c4bc", 30, 0.4, 1)
        r = ("5a8c6c", "78a87c", "9cc490", "c2dca8")
        for x in range(-2, 264, 13):
            pa.copa(l, x, 42 + x % 4, 7, r, x)

    def _pabellon(self, l, x, base, w, luces, alto=17):
        y = base - alto
        for k in (x + 1, x + w - 3):
            l.rect(k, y, 2, alto, M[2])
            l.punto(k, y, M[3])
        l.rect(x + 3, y, w - 6, alto - 5, "e6e6d6")
        for q in range(x + 5, x + w - 6, 6):
            l.rect(q, y + 3, 4, 7, "d8b880")
            l.rect(q + 1, y + 3, 1, 7, M[2])
            luces.append((q, y + 3, 4, 7, 0.1))
        l.rect(x, base - 5, w, 1, M[3])
        for q in range(x, x + w, 3):
            l.rect(q, base - 4, 1, 4, M[2])
        l.rect(x - 1, base, w + 2, 2, P[2])
        cx = x + w / 2
        for j in range(8):  # alero que se levanta en las puntas
            a = 3 + j * (w / 2 + 2) / 7
            l.rect(round(cx - a), y - 8 + j, round(a * 2), 1, T[1] if j % 2 else T[2])
        for s in (-1, 1):
            e = round(cx + s * (w / 2 + 3))
            l.rect(e - (s < 0), y - 2, 2, 2, T[0])
            l.punto(e + s, y - 3, T[0])
            l.punto(e + s * 2, y - 4, T[0])
        l.rect(round(cx) - 1, y - 12, 2, 4, T[1])
        l.rect(round(cx - w / 2 - 1), y, w + 2, 1, T[0])

    def _roca(self, l, x, base, a, b):
        for j in range(b):
            w = round(a * (0.55 + 0.45 * math.sin(j * 1.1 + x) ** 2) * (0.5 + j / b * 0.6))
            for i in range(-w, w + 1):
                l.punto(x + i, base - b + j, "c6ccc8" if i < -w * 0.2 else "a2aaaa" if i < w * 0.6 else "7e888c")
            if j % 5 == 3:
                l.rect(x - 1, base - b + j, 2, 2, "626c74")

    def medio(self, l, luces):
        # muro blanco con remate ondulado
        for x in range(260):
            y = 40 + round(2.4 * math.sin(x / 13))
            l.rect(x, y, 1, 54 - y, B[2] if x % 40 < 38 else B[0])
            l.rect(x, y - 2, 1, 2, T[1] if x % 4 else T[2])
        for x in range(16, 260, 40):  # ventanitas caladas
            l.disco(x, 47, 3, T[1])
            l.disco(x, 47, 2, "8fb890")
            l.rect(x - 2, 47, 5, 1, T[2])
        pa.suelo(l, 53, ("8cb880", "7aa874"), ("b4d498",), 60)
        self._pabellon(l, 116, 56, 26, luces)
        self._pabellon(l, 214, 56, 24, luces, 15)
        self._pabellon(l, 28, 56, 28, luces, 16)
        for x, a, b in ((158, 6, 17), (165, 4, 11), (84, 5, 14), (196, 5, 13), (8, 6, 15)):
            self._roca(l, x, 58, a, b)
        for x, s in ((100, 4), (176, 6), (70, 5), (248, 7)):
            pa.copa(l, x, 42, 8, ("9c4438", "c8664c", "e89068", "f8bc90"), s, (M[1], M[2]), 56)
        pa.agua(l, 57, 74, ("6ca49c", "88bcae", "b0d8c4", "e4f4e4"), 4, 90)
        for x in range(112, 146):  # reflejo del pabellón
            for y in range(58, 65):
                if trama(x, y) < 0.32 - (y - 58) * 0.04:
                    l.punto(x, y, "c0a484")
        # puente en zigzag
        for x0, x1, y in ((142, 156, 60), (155, 172, 63), (171, 186, 60), (60, 76, 62), (75, 92, 60)):
            l.rect(x0, y, x1 - x0, 2, P[3])
            l.rect(x0, y + 2, x1 - x0, 1, P[0])
            for x in range(x0, x1, 4):
                l.rect(x, y - 4, 1, 4, B[2])
                l.rect(x, y + 3, 1, 2, P[0])
            l.rect(x0, y - 3, x1 - x0, 1, B[1])

    def cerca(self, l, luces):
        q = random.Random(5)
        for x in list(range(4, 260, 11)):
            y = 66 + (x * 7) % 6
            if 118 < x < 140:
                continue
            w = q.choice((7, 9, 10))
            l.rect(x, y, w, 2, V[1])
            l.rect(x + 1, y - 1, w - 2, 1, V[2])
            l.rect(x + 1, y + 2, w - 2, 1, V[0])
            if x % 3 == 0:
                l.rect(x + 3, y - 4, 1, 3, V[1])
                l.rect(x + 1, y - 6, 5, 3, "f4a8c0")
                l.rect(x + 2, y - 7, 3, 3, "fcd4e0")
                l.punto(x + 3, y - 5, "ffe8a0")

    def porche(self):
        def techo(l, c):
            for x in range(260):
                q = x % 6
                l.rect(x, 0, 1, 8, T[2] if q in (1, 2, 3) else T[0])
                if q == 2:
                    l.rect(x, 0, 1, 7, T[3])
                l.rect(x, 7, 1, 2 if 0 < q < 4 else 1, T[1])
                l.punto(x, 9 if 0 < q < 4 else 8, X)
            for x, n in ((46, 13), (54, 9), (150, 10), (158, 14), (166, 9), (212, 12)):
                glicinia(l, x, 9, n, x)
                hojitas(l, x, 9, 3, x)

        def luna(l, x, y):
            l.disco(x + 10, y + 19, 8, X)
            l.disco(x + 10, y + 19, 7, "fff0c4")
            l.rect(x + 9, y + 11, 2, 16, M[1])
            l.rect(x + 3, y + 18, 14, 2, M[1])
            for a, b in ((-4, -4), (4, -4), (-4, 4), (4, 4)):
                l.disco(x + 10 + a, y + 19 + b, 1, G[1])
            caja(l, x + 4, y + 38, 12, 18, (M[4], M[2], M[0]))

        def tina(l, c):
            # tina de loto
            perfil(l, 239, 93, (26, 27, 28, 28, 28, 27, 26, 25, 23, 21, 19, 18, 18), (J[0], J[1], J[3]), X)
            l.rect(227, 97, 24, 1, J[3])
            for x, y, w in ((226, 90, 9), (236, 88, 10), (244, 91, 8)):
                l.rect(x - 1, y - 1, w + 2, 4, X)
                l.rect(x, y, w, 2, V[2])
                l.rect(x, y, w, 1, V[3])
            for x, y in ((232, 80), (246, 83)):
                l.rect(x, y + 4, 1, 5, V[0])
                l.disco(x, y + 1, 4, X)
                l.disco(x, y + 1, 3, "f4a8c0")
                l.rect(x - 1, y - 1, 3, 3, "fcdce6")
                l.punto(x, y + 1, O[1])

        return dict(
            borde=X, pared=S, piso=("8f9a96", "aeb6b0", "bcc4bc", "c6cdc4", "d8ddd2"), madera=M, poste=(M[1], M[2], M[4]), banca=M,
            jardinera=(J[0], J[1], J[2]), cortina=(G[1], G[2], G[3]), hojas=V, flores=(G[2], G[3], "fcd4e0"), tapete=(J[1], J[0], B[2]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (M[1], M[2], M[4]), None, J[2], None, detalle=luna),
            baranda=self._baranda, objeto=tina,
        )

    def _baranda(self, l, c):
        # la banca-baranda curva de los jardines ("meirenkao")
        for y, h in ((60, 4), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, M[2])
            l.rect(41, y, 178, 1, M[4])
        for x in range(44, 217, 6):
            for j, d in enumerate((0, 0, 1, 1, 2, 2, 2, 1, 1, 0, 0, 0)):
                l.rect(x + d, 64 + j, 2, 1, M[3])
                l.punto(x + d, 64 + j, M[4])

    def _farol(self, l, x, luz):
        # farolito hexagonal de seda
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((5, 11, 13, 13, 13, 13, 13, 13, 13, 11, 5)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            l.rect(x - w // 2, 13 + j, w, 1, luz[1] if 1 < j < 9 else M[2])
        l.rect(x - 2, 15, 4, 7, luz[2])
        for a in (-4, 3):
            l.rect(x + a, 14, 1, 9, M[2])
        l.rect(x, 25, 1, 5, G[1])
        l.rect(x - 1, 27, 3, 4, G[2])

    def barrotes_visita(self, l, h):
        for y in range(12, 77):
            for x in range(32, 228):
                if h[y, x]:
                    for cx in (62, 130, 198):
                        d, a = math.hypot(x - cx, y - 45), math.atan2(y - 45, x - cx)
                        k = (a + math.pi / 2 + math.pi / 5) % (math.tau / 5) - math.pi / 5
                        if 21 < d < 36 and abs(abs(k) - math.pi / 5) * d < 0.9:
                            l.punto(x, y, M[2])

    def visita(self, l):
        co.alfeizar(l, (M[0], M[2], M[4]))
        for x, n in ((6, 26), (14, 34), (22, 22), (238, 24), (247, 34), (255, 26), (96, 14), (164, 14)):
            glicinia(l, x, 6, n, x)
            hojitas(l, x, 6, 4, x)
        perfil(l, 47, 69, (4, 5, 7, 8, 8, 8, 7, 6, 6), (J[1], J[2], J[3]), X)
        l.linea([(47, 68), (45, 62), (49, 57)], M[1], 1)
        for x, y in ((49, 56), (45, 61), (48, 64)):
            l.estrella(x, y, "f4b0c4", "fff4d0")
        ob.taza(l, 206, 77, ("8ca4c4", "e4ecf2", "ffffff"), X)

    def objetos(self):
        def nev(l):
            # armario redondo de luna: círculo calado y herraje de jade
            l.disco(14, 24, 11, X)
            l.disco(14, 24, 10, B[2])
            l.rect(14, 1, 2, 78, X)
            for a, b in ((-5, -5), (5, -5), (-5, 5), (5, 5), (0, 0)):
                l.disco(14 + a, 24 + b, 2, G[1])
                l.punto(14 + a, 24 + b, G[3])
            l.disco(14, 46, 4, X)
            l.disco(14, 46, 3, O[1])
            l.rect(14, 43, 1, 7, O[0])
            for x in (4, 17):
                caja(l, x, 54, 9, 17, (M[4], M[2], M[0]))
                glicinia(l, x + 4, 57, 9, x)

        def rollos(l, x, y, w, h):
            for k in range(3):
                l.disco(x + 4 + k * 7, y + 4, 3, (B[2], G[2], J[2])[k])
                l.disco(x + 4 + k * 7, y + 4, 1, M[2])
            l.rect(x + 30, y + 2, 9, 6, J[1])
            l.rect(x + 41, y + 1, 9, 7, G[1])
            l.rect(x + 30, y + 2, 9, 1, J[3])
            l.rect(x + 41, y + 1, 9, 1, G[3])

        def mesa(l):
            # bastidor de bordado, tijeras e hilos
            l.disco(12, 4, 4, X)
            l.rect(4, 3, 17, 4, X)
            l.rect(5, 4, 15, 2, B[2])
            l.rect(8, 4, 2, 1, "f4a8c0")
            l.rect(12, 4, 3, 1, J[2])
            for x, c in ((28, G[1]), (35, "e88ca4"), (42, J[1])):
                l.rect(x, 1, 6, 6, X)
                l.rect(x + 1, 2, 4, 4, c)
                l.rect(x + 1, 2, 4, 1, O[2])
            l.rect(51, 3, 5, 4, X)
            l.rect(52, 4, 3, 2, "ffffff")

        def alt(l, on):
            # farol hexagonal de seda con glicinias bordadas
            for j, w in enumerate((9, 15, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 15, 9)):
                l.rect(10 - w // 2 - 1, 14 + j, w + 2, 1, X)
                for i in range(w):
                    d = abs(i - w // 2) / 8
                    c = ("fff6d8" if d < 0.5 else "f8dca0") if on else ("ece8e0" if d < 0.6 else "d0ccc8")
                    l.punto(10 - w // 2 + i, 14 + j, M[2] if j in (1, 13) else c)
            l.rect(6, 13, 9, 1, X)
            for x in (4, 15):
                l.rect(x, 16, 1, 11, M[2])
            for x, n in ((7, 7), (12, 5)):
                for j in range(n):
                    l.rect(x, 17 + j, 2 if j < n - 2 else 1, 1, G[1 + j % 2])
            l.rect(6, 29, 9, 1, X)
            l.rect(10, 30, 1, 3, G[1])
            l.rect(9, 33, 3, 6, G[1])
            l.rect(9, 33, 1, 6, G[2])

        def flor5(l):
            for k in range(5):
                a = -math.pi / 2 + k * math.tau / 5
                l.punto(round(10 + 3 * math.cos(a)), round(10 + 3 * math.sin(a)), G[2])

        f, fa = ob.lampara(X, M[3], ("f8dca0",) * 3, (B[0],) * 3, (3,), 15, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (M[1], M[2], M[4]), O, corte=0, redonda=3, manija="", detalle=nev),
            tele=ob.tele(X, (M[1], M[3], M[4]), mando=(J[0], J[1], J[3]), mueble=ob.repisa(X, (M[1], M[3], M[4]), rollos), redonda=4, marco=M[0], perilla=(G[0], G[2], G[3])),
            mesita=ob.mesita(X, (M[1], M[3], M[4]), mesa, "abierta"),
            balde=ob.balde(X, ("8a9a58", "b0bc74", "d4dc9c"), "cesta", [(3, 3, 6, 5, G[2]), (9, 2, 6, 6, B[2])], asa=True),
            radio=ob.tocadiscos(X, (J[0], J[1], J[3]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (J[0], J[1], J[3]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (M[1], M[3], M[4]), (B[1], B[2]), (J[1], J[2]), "seda", (S[0], S[1], S[3]), detalle=lambda l: [glicinia(l, x, 5, n, x) for x, n in ((6, 14), (57, 12))]),
            calendario=ob.calendario(X, (G[0], G[1], G[2]), (B[0], B[2]), O, "cuerda", lambda l: [l.rect(7, 5, 3, 2, B[2])]),
            botiquin=ob.botiquin(X, (M[1], M[3], M[4]), (J[0], J[1], J[3]), cruz="d8584c", placa=B[2], tipo="gabinete", metal=O[1]),
            camara=ob.camara(X, (G[0], G[1], G[2]), ("8c8a88", "c9c4ba", "f3efe4"), "reflex"),
            reloj=ob.reloj(X, (M[1], M[3], M[4]), (B[1], B[2]), M[1], J[1], "flor", None),
        )


CUARTO = Suzhou
