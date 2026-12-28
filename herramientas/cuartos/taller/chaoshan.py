"""Chaoshan tea courtyard: verde mar y dorado, con figuras de porcelana en el muro y té gongfu en la mesa."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1c1a1e"
W = ("e4d2ac", "f0e2c0", "f8eed2", "fdf8e6")  # cal amarillenta
T = ("1c4e4a", "2c726a", "469488", "7cbcaa", "bce0cc")  # verde mar
M = ("3e2418", "68402a", "94603a", "bc8452", "deae78")  # camfor
O = ("8a5a18", "cc9430", "f0c458", "fce8a0")  # talla dorada
R = ("8c2c20", "c84c34", "ec7c58", "fcb490")  # coral
P = ("a8bcc4", "d8e4e4", "f4f8f4", "ffffff")  # porcelana
N = ("c05c14", "f08c28", "fcbc60")  # mandarina
V = ("2c6038", "4c8c48", "7cb45c", "b4d47c")
Q = ("e4544c", "f4b83c", "3c9c8c", "4478c4", "f090a8", "78b858")  # trocitos de porcelana


def trozos(l, pts, r, sem=0):
    """Curva hecha con pedacitos de porcelana: pts = [(x, y)], r = colores."""
    for k, (x, y) in enumerate(pts):
        l.rect(x, y, 2, 2, r[(k + sem) % len(r)])
        l.punto(x, y, P[3])


def peonia(l, x, y, c, k=4):
    """Flor de porcelana en relieve: dos vueltas de pétalos cortados."""
    for q, n in ((k, 10), (k - 2, 6)):
        for i in range(n):
            a = i * math.tau / n + q
            l.rect(round(x + q * math.cos(a)) - 1, round(y + q * math.sin(a) * 0.9) - 1, 3, 2, c[1 if i % 2 else 0])
            l.punto(round(x + q * math.cos(a)) - 1, round(y + q * math.sin(a) * 0.9) - 1, c[2])
    l.rect(x - 1, y - 1, 2, 2, Q[1])


ROJA, ROSA, AZUL = ("c83c3c", "ec6c5c", "fcc0ac"), ("d86c8c", "f4a0b4", "fee0e4"), ("3464b0", "6494d4", "c8e0f8")


def hoja(l, x, y, s=1, c=V):
    for j, w in enumerate((2, 4, 5, 4, 2)):
        l.rect(x + (j if s > 0 else -j - w), y + j // 2, w, 1, c[2] if j < 2 else c[1])
    l.punto(x + s * 3, y + 1, c[3])


def tetera(l, x, y, c, X=None):
    """Teterita de barro de 11x8, apoyada en y."""
    if X:
        l.rect(x, y - 7, 9, 8, X)
        l.rect(x + 8, y - 6, 4, 3, X)
        l.rect(x - 2, y - 6, 3, 5, X)
        l.rect(x + 3, y - 9, 3, 3, X)
    l.rect(x + 1, y - 6, 7, 6, c[1])
    l.rect(x + 1, y - 6, 2, 5, c[2])
    l.rect(x + 6, y - 5, 2, 5, c[0])
    l.rect(x + 4, y - 8, 1, 2, c[2])
    l.rect(x + 8, y - 5, 3, 1, c[1])
    l.punto(x - 1, y - 5, c[1])
    l.rect(x - 1, y - 4, 1, 2, c[1])


class Chaoshan(Cuarto):
    id = "chaoshan"
    X = X
    foco = 92
    horizonte = 45
    sol = (148, 13)
    cielos = dict(dia=("78bcc8", "a0d0d0", "c8e4d8", "f0f0d8"))
    nubes = ((98, 12, 26), (150, 20, 22), (18, 18, 26), (206, 12, 24))
    muro_id = ("mural", "Porcelain-inlay mural", "Wall", "pared")
    esquina_id = ("fogon", "Tea stove & mandarin tree", "Decor", "piso")
    ventana_nombre = "Coloured-glass window & tea counter"
    marco_capas = ((O[2], O[1], O[0]), (T[3], T[2], T[1]), (T[3], T[1], T[0]))
    marco_borde = T[0]
    nevera_marco = (T[2], O[1])
    pared = staticmethod(pintada(W, 9))

    def zocalo(self, l, x, y, w, h):
        # baldosa de cemento: rosa de cuatro pétalos
        def motivo(i, j, k):
            a, b = i - 6, j - 5.5
            d = abs(abs(a) - 3) + abs(abs(b) - 3)
            if d < 1.6:
                return T[4] if k else W[2]
            if abs(a) + abs(b) < 1.8:
                return O[2]
            if abs(a) + abs(b) > 8.6:
                return R[2]

        azulejos(T[2], T[1], motivo, 12, T[1])(l, x, y + 2, w, h - 4)
        l.rect(x, y, w, 1, T[4])
        l.rect(x, y + 1, w, 2, T[2])
        l.rect(x, y + 3, w, 1, T[0])
        l.rect(x, y + h - 3, w, 2, T[1])
        l.rect(x, y + h - 1, w, 1, T[0])

    piso = staticmethod(baldosas(("cc8460", "d4906c", "c47c5a"), "a86446", ("dca080", "e0a888", "d49878"), 20, None, False))

    def techo(self, l, w):
        # viga dorada tallada y calada
        l.rect(0, 0, w, 12, T[0])
        l.rect(0, 0, w, 2, T[1])
        for x in range(0, w, 40):
            for i in range(40):
                a = abs(i - 20)
                y = 3 + round(5 * (1 - (a / 20) ** 2)) if a > 6 else 8
                l.rect(x + i, 2, 1, max(1, y - 1), O[1])
                l.punto(x + i, y, O[0])
                if (i * 3 + 1) % 7 < 2:
                    l.punto(x + i, max(2, y - 3), T[0])
                if i % 5 == 0:
                    l.punto(x + i, 3, O[3])
            peonia(l, x + 20, 5, (O[0], O[2], O[3]), 3)
            caja(l, x - 3, 0, 6, 13, (O[0], O[1], O[2]))
            l.rect(x - 1, 3, 2, 6, R[1])
        l.rect(0, 10, w, 1, O[2])
        l.rect(0, 11, w, 1, T[1])

    def izquierda(self, l):
        # puerta plegable verde con tallas doradas
        for x in (0, 15):
            caja(l, x, 15, 15, 103, (T[0], T[1], T[3]))
            l.rect(x + 2, 19, 11, 40, O[0])
            l.rect(x + 3, 20, 9, 38, W[2])
            for y in range(20, 58):
                for i in range(9):
                    a, b = i % 4, (y - 20) % 8
                    if a == 0 or b == 0 or (b == 4 and a != 2):
                        l.punto(x + 3 + i, y, O[1])
            for y, h in ((63, 12), (79, 34)):
                caja(l, x + 2, y, 11, h, (O[1], T[0], O[1]))
            peonia(l, x + 7, 69, (O[0], O[2], O[3]), 3)
            peonia(l, x + 7, 90, (O[0], O[2], O[3]), 4)
            l.rect(x + 7, 94, 1, 14, O[1])
            hoja(l, x + 8, 98, 1, (O[0], O[1], O[2], O[3]))
            hoja(l, x + 7, 103, -1, (O[0], O[1], O[2], O[3]))

    def muro(self, l):
        # mural de qianci (porcelana cortada) bajo un caballete de tejas curvo
        caja(l, 157, 24, 88, 94, (T[0], T[2], T[3]))
        l.rect(161, 28, 80, 86, O[1])
        l.rect(161, 28, 80, 1, O[3])
        for y in range(29, 113):
            for x in range(162, 240):
                l.punto(x, y, "d4ecdc" if trama(x, y) < 0.7 - (y - 29) * 0.006 else "e8f4e4")
        # roca, tronco y flores en trocitos
        trozos(l, [(x, 110 - round(5 * math.sin((x - 163) / 76 * math.pi) + (x % 7) // 3)) for x in range(163, 238, 3)], (T[2], T[1], T[3]))
        l.rect(162, 111, 78, 2, T[1])
        for p in ([(172, 108), (175, 98), (170, 88), (176, 76), (184, 66), (196, 58), (210, 54)], [(176, 76), (168, 66), (170, 54), (178, 46)], [(230, 108), (227, 96), (232, 84), (227, 72), (231, 60)], [(210, 54), (222, 48), (232, 44)]):
            l.linea(p, M[1], 2)
            l.linea(p, M[3], 1)
        for x, y, s in ((174, 98, 1), (170, 90, -1), (182, 68, 1), (190, 60, -1), (204, 56, 1), (168, 66, -1), (228, 96, -1), (231, 86, 1), (228, 74, -1), (216, 51, 1), (172, 54, 1), (232, 64, 1)):
            hoja(l, x, y + 1, s)
        for x, y, c, k in ((180, 44, ROJA, 6), (212, 40, ROSA, 6), (169, 74, ROSA, 5), (231, 56, ROJA, 5), (171, 100, ROJA, 5), (231, 78, AZUL, 5), (194, 52, AZUL, 5), (230, 102, ROSA, 5), (233, 41, ROSA, 4), (167, 47, AZUL, 4)):
            peonia(l, x, y, c, k)
        # dos golondrinas de porcelana
        for x, y, s in ((196, 36, 1), (221, 64, -1)):
            for a, b, c in ((0, 0, Q[3]), (2, 0, Q[3]), (4, -1, Q[2]), (-2, 1, Q[1]), (-4, 1, Q[0]), (-4, 3, Q[0]), (1, -2, Q[2]), (0, -4, Q[2]), (6, -1, Q[1])):
                l.rect(x + a * s, y + b, 2, 2, c)
            l.punto(x + 5 * s, y - 1, X)
        # caballete: teja vidriada con puntas que se enroscan
        for x in range(150, 252):
            d = abs(x - 201)
            s = round(max(0, d - 26) ** 1.5 / 24)
            q = (x - 150) % 5
            for y in range(15, 24):
                l.punto(x, y - s, (T[1], T[3], T[2], T[2], T[0])[q] if y > 17 else Q[(x // 3 + y) % 6] if y > 15 else O[2])
            l.punto(x, 24 - s, T[0])
        for s in (-1, 1):
            peonia(l, 201 + s * 40, 13, ROJA if s < 0 else ROSA, 3)

        # repisa de alcanfor con talla dorada
        co.repisa(l, 157, 56, 88, (M[0], M[3], M[4]), False)
        l.rect(158, 60, 86, 1, O[1])
        for x in range(160, 242, 8):
            l.rect(x, 61, 5, 1, O[1])
            l.rect(x + 1, 62, 3, 1, O[0])

    def hueco(self, x, y):
        return True

    def barrotes(self, l, h):
        # vidrios de color arriba y a los lados, como en las casas de Shantou
        C = (T[3], "f8d078", R[2], "a8d4d8")
        for y in range(18, 79):
            for x in range(80, 147):
                a, b = (x - 80) % 13, (y - 18)
                if b < 13:
                    k = (x - 80) // 13
                    if a in (0,) or b in (0, 12):
                        l.punto(x, y, O[1])
                    else:
                        d = abs(a - 6.5) + abs(b - 6)
                        c = C[k % 4] if d < 4.5 else C[(k + 1) % 4]
                        l.punto(x, y, "ffffff" if (a, b) in ((3, 2), (4, 3)) else c if d < 4 or d > 5 else O[2])
                elif x < 88 or x > 138:
                    k = (y - 31) // 12
                    if x in (87, 139) or (y - 31) % 12 == 0:
                        l.punto(x, y, O[1])
                    else:
                        l.punto(x, y, C[(k + (x > 138)) % 4])
        l.rect(80, 31, 67, 1, O[0])

    def barrotes_visita(self, l, h):
        C = (T[3], "f8d078", R[2], "a8d4d8")
        for x in range(32, 228):
            q = (x - 32) % 49
            for y in range(12, 77):
                a, b = (x - 32) % 14, y - 12
                if b < 13:
                    d = abs(a - 7) + abs(b - 6)
                    k = (x - 32) // 14
                    l.punto(x, y, O[1] if a == 0 or b == 12 else O[2] if 4 <= d <= 5 else C[k % 4] if d < 4 else C[(k + 1) % 4])
                elif q in (0, 1) and x > 34:
                    l.punto(x, y, O[2] if q == 0 else O[0])

    def mueble(self, l):
        # mostrador de té con frascos y cajitas
        caja(l, 66, 85, 94, 4, (M[1], M[3], M[4]))
        caja(l, 69, 89, 88, 29, (M[0], M[2], M[3]))
        for x in (72, 101, 130):
            l.rect(x, 92, 25, 10, X)
            l.rect(x, 92, 25, 10, M[0])
        for k, (x, c) in enumerate(((74, T[2]), (82, R[1]), (90, T[2]), (103, O[1]), (111, T[1]), (119, O[1]), (132, R[1]), (140, T[2]), (148, R[1]))):  # latas de té
            l.rect(x, 94, 6, 8, c)
            l.rect(x, 94, 1, 8, mezcla_clara(c))
            l.rect(x + 1, 93, 4, 1, O[2])
            l.rect(x + 1, 97, 4, 3, W[3])
        for x in (72, 86, 101, 115, 130, 144):  # cajoncitos
            for y in (104, 110):
                caja(l, x, y, 11, 5, (M[4], M[2], M[1]))
                l.rect(x + 4, y + 2, 3, 1, O[2])
        l.rect(69, 116, 88, 2, M[0])
        co.velador(l, (T[2], "e0f0d4", "fafff0"), (O[0], O[1], O[2]), 4, (9, 9, 11, 13, 15, 15, 15, 15, 15), O[1])
        # bandeja de té: tetera y tres tacitas
        l.rect(97, 82, 18, 3, M[1])
        l.rect(97, 82, 18, 1, M[4])
        tetera(l, 98, 82, ("7c3424", "a85038", "d07c5c"))
        for x in (109, 112):
            l.rect(x, 79, 2, 3, P[3])
            l.punto(x + 1, 81, P[0])

    def esquina(self, l):
        # mandarino en maceta de porcelana, fogón de barro con su tetera
        l.rect(343, 74, 3, 24, M[2])
        l.rect(343, 74, 1, 24, M[3])
        follaje(l, 344, 62, 16, 17, V, 5, 0.25)
        for x, y in ((335, 58), (344, 51), (352, 59), (338, 68), (347, 66), (355, 69), (333, 67), (344, 76), (351, 50)):
            l.disco(x, y, 2, N[1])
            l.rect(x - 1, y - 1, 1, 1, N[2])
            l.punto(x + 1, y + 2, N[0])
        perfil(l, 344, 97, (22, 24, 22, 22, 22, 21, 21, 20, 20, 19, 18, 17, 16, 15, 15, 16, 17, 17, 18, 18, 18), P[:3])
        l.rect(332, 98, 24, 1, "4478c4")
        peonia(l, 344, 106, AZUL, 4)
        for x in (335, 352):
            l.rect(x, 104, 2, 4, "6494d4")
        # fogón
        perfil(l, 323, 104, (10, 11, 11, 11, 10, 9, 9, 10, 10, 11, 11, 11, 11, 11), ("a05030", "cc7448", "eca478"))
        l.rect(320, 112, 6, 4, X)
        l.rect(321, 113, 4, 3, "fc9c3c")

    def adornos(self, l):
        # farol de Chaozhou: tela con flores
        l.rect(344, 12, 1, 5, M[1])
        perfil(l, 344, 17, (6, 10, 13, 14, 15, 15, 15, 15, 14, 13, 10, 6), (W[1], W[3], "ffffff"))
        l.rect(341, 16, 7, 1, O[1])
        l.rect(341, 29, 7, 1, O[1])
        peonia(l, 344, 23, ROJA, 3)
        for x in (342, 344, 346):
            l.rect(x, 30, 1, 5, R[1])

    def tapete(self, l):
        def centro(x, y):
            a, b = (x + (y // 6 % 2) * 6) % 12, (y - 125) % 6
            if (a - 6) ** 2 + (b * 1.7 - 9) ** 2 < 34 and (a - 6) ** 2 + (b * 1.7 - 9) ** 2 > 18:
                return T[3]  # escamas de olas
            return W[2] if trama(x, y) > 0.12 else W[1]

        tapete_marco(l, [(1.4, T[1]), (0.8, O[2]), (1, R[1])], centro, X, T[2])
        cojin(l, (R[0], R[1], R[2], X))

    # --- el puente Guangji y el río Han
    def lejos(self, l, luces):
        pa.cerros(l, 38, 4, "a4c8c4", 28, 0.9, 1.4)
        pa.cerros(l, 43, 2, "7cac94", 20, 2.1, 1, "98c4a4")
        r = random.Random(7)
        x = 0
        while x < 260:
            w = r.randint(9, 15)
            h = r.randint(4, 8)
            l.rect(x, 49 - h, w, h, W[2])
            l.rect(x - 1, 48 - h, w + 2, 2, T[1])
            for s in (0, w - 1):
                l.punto(x + s, 47 - h, T[1])
            l.rect(x + 3, 51 - h, 2, 2, "887058")
            luces.append((x + 3, 51 - h, 2, 2, r.random()))
            x += w + r.randint(1, 6)
        l.rect(0, 49, 260, 2, "8cb48c")

    def _pabellon(self, l, x, base, w, luces, pisos=1):
        """Pila de piedra con su pabellón de aleros verdes."""
        l.rect(x, base - 6, w, 13, "b4ac98")
        for y in range(base - 6, base + 7, 3):
            l.rect(x, y, w, 1, "ccc4ac")
        l.rect(x + w - 2, base - 6, 2, 13, "948c7c")
        l.rect(x - 1, base - 7, w + 2, 2, "dcd4bc")
        y = base - 7
        for k in range(pisos):
            a, h = w / 2 - 1 - k * 2, 9
            cx = x + w // 2
            for q in range(round(cx - a), round(cx + a), 4):
                l.rect(q, y - h, 1, h, R[1])
            l.rect(round(cx - a), y - h, round(a * 2), 2, R[0])
            l.rect(round(cx - a), y - 3, round(a * 2), 1, R[2])
            l.disco(cx, y - 5, 1, "fcd488")
            luces.append((cx - 1, y - 6, 3, 3, 0.05))
            y -= h
            for j in range(5):
                b = a * 0.35 + j * (a * 0.75) / 4 + 1
                l.rect(round(cx - b), y - 5 + j, round(b * 2) + 1, 1, T[2] if j % 2 else T[1])
            for s in (-1, 1):
                e = round(cx + s * (a + 2.4))
                l.punto(e, y - 2, T[0])
                l.punto(e + s, y - 3, T[0])
            y -= 4
        l.rect(x + w // 2, y - 4, 1, 3, O[1])

    def medio(self, l, luces):
        pa.agua(l, 51, 74, ("4c9c98", "68b4a8", "9cd4c0", "ecf8e4"), 4, 130)
        # tramo de barcas unidas en el centro
        l.rect(0, 55, 260, 2, M[3])
        l.rect(0, 55, 260, 1, M[4])
        l.rect(0, 57, 260, 1, M[1])
        for x in range(0, 260, 4):
            l.rect(x, 52, 1, 3, R[1])
        l.rect(0, 52, 260, 1, R[2])
        for x in range(6, 260, 12):
            l.rect(x, 58, 10, 2, M[2])
            l.rect(x + 1, 60, 8, 1, M[1])
            l.rect(x + 2, 58, 6, 1, R[2])
        for x, w, n in ((97, 19, 1), (142, 21, 2), (4, 21, 2), (48, 19, 1), (190, 21, 2), (234, 19, 1)):
            self._pabellon(l, x, 57, w, luces, n)
        for x0, x1 in ((95, 120), (140, 168), (2, 28), (46, 70), (188, 214), (232, 256)):  # reflejos
            for x in range(x0, x1):
                for y in range(64, 71):
                    if trama(x, y) < 0.34 - (y - 64) * 0.045:
                        l.punto(x, y, "d08c6c" if x % 4 == 0 else "3c8480")

    def cerca(self, l, luces):
        # barquita de té y ramas de mandarino
        for x in (118, 30, 214):
            l.rect(x, 67, 22, 1, M[4])
            l.rect(x + 1, 68, 20, 1, M[2])
            l.rect(x + 3, 69, 16, 1, M[1])
            l.rect(x + 7, 62, 9, 5, O[1])
            for q in range(x + 6, x + 17):
                l.punto(q, 61, O[2])
            l.rect(x + 9, 63, 5, 4, M[1])
            l.disco(x + 3, 64, 1, R[1])
            luces.append((x + 9, 63, 5, 4, 0.1))
        for x0, s in ((84, 1), (172, -1), (0, 1), (260, -1)):
            l.linea([(x0 - s * 6, 0), (x0 - s * 3, 12), (x0, 20), (x0 + s * 12, 24), (x0 + s * 22, 30)], M[1], 2)
            for a, b in ((-6, 6), (-3, 9), (-4, 13), (2, 18), (8, 20), (14, 25), (20, 29), (5, 25), (17, 32), (11, 29)):
                hoja(l, x0 + s * a, b, s)
            for a, b in ((6, 29), (15, 30), (22, 34), (11, 22)):
                l.disco(x0 + s * a, b, 2, N[1])
                l.punto(x0 + s * a - 1, b - 1, N[2])

    def porche(self):
        def techo(l, c):
            for x in range(260):
                q = x % 7
                l.rect(x, 0, 1, 8, (T[1], T[3], T[2], T[2], T[1], T[0], T[0])[q])
                l.rect(x, 0, 1, 2, Q[(x // 3) % 6] if x % 3 else P[3])
                f = 9 if q < 5 else 8
                l.rect(x, 7, 1, f - 7, O[1])
                l.punto(x, f, X)
            for x in (20, 80, 140, 200, 248):
                peonia(l, x, 4, (ROJA, ROSA, AZUL)[x % 3], 3)

        def tallas(l, x, y):
            l.rect(x + 9, y, 2, 62, T[0])
            for a in (1, 11):
                l.rect(x + a + 1, y + 4, 7, 28, X)
                l.rect(x + a + 2, y + 5, 5, 26, "fcdc98")
                for yy in range(y + 5, y + 31, 5):
                    l.rect(x + a + 2, yy, 5, 1, O[1])
                l.rect(x + a + 4, y + 5, 1, 26, O[1])
                caja(l, x + a + 1, y + 37, 7, 19, (O[1], T[0], O[1]))
                peonia(l, x + a + 4, y + 46, (O[0], O[2], O[3]), 2)

        def servicio(l, c):
            # mesita con el té servido
            l.rect(224, 91, 30, 4, X)
            l.rect(225, 92, 28, 2, M[3])
            l.rect(225, 92, 28, 1, M[4])
            for x in (227, 247):
                l.rect(x, 94, 4, 14, X)
                l.rect(x + 1, 94, 2, 13, M[2])
            l.rect(229, 101, 20, 3, X)
            l.rect(229, 102, 20, 1, M[3])
            tetera(l, 228, 90, ("7c3424", "a85038", "d07c5c"), X)
            for x in (241, 246):
                l.rect(x, 86, 5, 5, X)
                l.rect(x + 1, 87, 3, 3, P[3])
                l.rect(x + 1, 87, 3, 1, "d08c3c")

        return dict(
            borde=X, pared=W, piso=("a86446", "c47c5a", "cc8460", "d4906c", "e0a888"), madera=M, poste=(T[0], T[2], T[3]), banca=M,
            jardinera=(R[0], R[1], R[2]), cortina=(W[0], W[2], W[3]), hojas=V, flores=(N[1], N[2], R[2]), tapete=(T[2], T[0], O[2]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (T[0], T[1], T[3]), None, O[1], None, detalle=tallas),
            baranda=self._baranda, objeto=servicio,
        )

    def _baranda(self, l, c):
        # balaustres de loza vidriada
        for y, h in ((60, 4), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, W[1])
            l.rect(41, y, 178, 1, W[3])
        for x in range(44, 216, 8):
            for j, w in enumerate((3, 2, 3, 5, 5, 5, 5, 3, 2, 3, 3, 4)):
                l.rect(x + 2 - w // 2, 64 + j, w, 1, T[2])
                l.punto(x + 2 - w // 2, 64 + j, T[4])
                l.punto(x + 2 - w // 2 + w - 1, 64 + j, T[1])

    def _farol(self, l, x, luz):
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((5, 9, 11, 13, 13, 13, 13, 13, 11, 9, 5)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            l.rect(x - w // 2, 13 + j, w, 1, luz[1] if 1 < j < 9 else O[1])
        l.rect(x - 1, 16, 3, 5, luz[2])
        for a, b in ((-3, 18), (3, 17), (0, 20)):
            l.rect(x + a, b, 2, 2, R[1])
        for a in (-2, 0, 2):
            l.rect(x + a, 25, 1, 4, R[1])

    def visita(self, l):
        co.alfeizar(l, (M[1], M[3], M[4]))
        for x, c in ((14, ROJA), (246, AZUL)):
            l.rect(x - 9, 14, 18, 50, O[1])
            l.rect(x - 8, 15, 16, 48, "dcf0e0")
            l.linea([(x - 3, 62), (x + 2, 46), (x - 2, 32), (x + 1, 24)], M[2], 1)
            for a, b, k in ((0, 24, 5), (-2, 40, 4), (2, 53, 4)):
                peonia(l, x + a, b, (c, ROSA, c)[k % 3], k)
            hoja(l, x, 32, 1)
            hoja(l, x, 47, -1)
        tetera(l, 43, 77, ("7c3424", "a85038", "d07c5c"), X)
        for x in (200, 207, 214):
            l.rect(x, 73, 5, 5, X)
            l.rect(x + 1, 74, 3, 3, P[3])
            l.rect(x + 1, 74, 3, 1, "d08c3c")

    def objetos(self):
        def nev(l):
            # vitrina de té: vidrio con repisas arriba, talla dorada abajo
            l.rect(4, 5, 20, 34, X)
            l.rect(5, 6, 18, 32, "2c4844")
            for y in (16, 27, 37):
                l.rect(5, y, 18, 1, M[4])
            for x, c in ((6, R[1]), (12, O[1]), (18, T[2])):
                l.rect(x, 9, 4, 7, c)
                l.rect(x + 1, 8, 2, 1, O[3])
                l.rect(x + 1, 11, 2, 3, W[3])
            tetera(l, 7, 26, ("7c3424", "a85038", "d07c5c"))
            for x in (6, 10, 14, 18):
                l.rect(x, 33, 3, 3, P[2])
                l.punto(x + 1, 36, P[0])
            l.linea([(6, 14), (12, 6)], "88b4a8", 1)
            l.rect(4, 47, 20, 24, O[0])
            caja(l, 4, 47, 20, 23, (O[2], T[0], O[1]))
            peonia(l, 14, 57, (O[0], O[2], O[3]), 6)
            hoja(l, 16, 64, 1, (O[0], O[1], O[2], O[3]))
            hoja(l, 12, 64, -1, (O[0], O[1], O[2], O[3]))

        def latas(l, x, y, w, h):
            for k, c in enumerate((T[2], R[1], O[1], T[2])):
                l.rect(x + k * 6, y + 2, 5, 6, c)
                l.rect(x + 1 + k * 6, y + 1, 3, 1, O[3])
                l.rect(x + 1 + k * 6, y + 4, 3, 2, W[3])
            tetera(l, x + 31, y + 8, ("7c3424", "a85038", "d07c5c"))
            for q in (44, 48):
                l.rect(x + q, y + 5, 3, 3, P[3])

        def mesa(l):
            # el té gongfu servido
            l.rect(3, 4, 28, 3, X)
            l.rect(4, 5, 26, 2, M[1])
            l.rect(4, 5, 26, 1, M[4])
            l.rect(6, 0, 7, 5, X)
            l.rect(7, 1, 5, 4, "a85038")
            l.rect(7, 1, 1, 4, "d07c5c")
            l.rect(12, 1, 3, 2, X)
            for x in (16, 21, 26):
                l.rect(x, 2, 4, 3, X)
                l.rect(x + 1, 3, 2, 2, P[3])
            for x in (40, 47):
                l.disco(x, 3, 3, X)
                l.disco(x, 3, 2, N[1])
                l.punto(x - 1, 2, N[2])
            l.rect(36, 6, 16, 1, P[1])

        def alt(l, on):
            # farol de tela pintada de Chaozhou
            for j, w in enumerate((7, 11, 14, 16, 17, 17, 17, 17, 17, 16, 14, 11, 7)):
                l.rect(10 - w // 2 - 1, 15 + j, w + 2, 1, X)
                for i in range(w):
                    k = abs(i - w // 2)
                    c = ("fffbe4" if k < 4 else "fce4a4") if on else (W[3] if k < 5 else W[1])
                    l.punto(10 - w // 2 + i, 15 + j, O[1] if j in (0, 12) else c)
            peonia(l, 9, 21, ROJA, 3)
            hoja(l, 12, 23, 1)
            l.rect(6, 28, 9, 1, X)
            for x in (7, 10, 13):
                l.rect(x, 29, 1, 7, R[1])
                l.punto(x, 30, O[2])

        f, fa = ob.lampara(X, O[1], ("fce4a4",) * 3, (W[1],) * 3, (3,), 16, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (T[0], T[1], T[3]), O[:3], corte=42, redonda=1, manija="pomo", detalle=nev),
            tele=ob.tele(X, (R[0], R[1], R[2]), mando=(W[0], W[2], W[3]), mueble=ob.repisa(X, (M[1], M[3], M[4]), latas), redonda=3, marco=M[0], perilla=O[:3]),
            mesita=ob.mesita(X, (M[1], M[3], M[4]), mesa, "abierta"),
            balde=ob.balde(X, (M[2], M[3], M[4]), "guacal", [(3, 3, 6, 5, T[3]), (9, 2, 6, 6, W[3])]),
            radio=ob.tocadiscos(X, (T[1], T[2], T[3]), True, tipo="caja", metal=O[:3]),
            radio_apagada=ob.tocadiscos(X, (T[1], T[2], T[3]), False, tipo="caja", metal=O[:3]),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (O[0], O[1], O[2]), (W[1], W[3]), (T[2], T[3]), "mapa", (T[0], T[1], T[2]), detalle=lambda l: [l.rect(x, y, 2, 2, Q[(x + y) % 6]) for x in range(5, 58, 4) for y in (5, 46)]),
            calendario=ob.calendario(X, (T[1], T[2], T[3]), (W[1], W[3]), O[:3], "cuerda", lambda l: [l.rect(7, 5, 3, 3, R[1])]),
            botiquin=ob.botiquin(X, (O[0], O[1], O[2]), (T[1], T[2], T[3]), cruz=R[1], placa=W[3], tipo="doble"),
            camara=ob.camara(X, (R[0], R[1], R[2]), O[:3], "telemetro"),
            reloj=ob.reloj(X, (T[1], T[2], T[4]), (W[1], W[3]), M[0], R[1], "redondo", lambda l: [l.rect(x, y, 2, 2, Q[k]) for k, (x, y) in enumerate(((9, 0), (17, 5), (17, 13), (10, 18), (2, 14), (2, 5)))]),
        )


def mezcla_clara(c):
    r, g, b = (int(c[i : i + 2], 16) for i in (0, 2, 4))
    return "%02x%02x%02x" % tuple(min(255, q + 44) for q in (r, g, b))


CUARTO = Chaoshan
