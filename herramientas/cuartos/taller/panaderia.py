"""Corner bakery: mantequilla, canela y frambuesa. Panes en la pared y una placita al frente."""

import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

A = ("7a4a2c", "9c6238", "ba7c49", "d49a62", "ecc08a")  # canela
P = ("e3c883", "f0d99c", "f6e3b0", "fbeec8")  # mantequilla
B = ("cfc4b0", "ece4d3", "f8f3e6", "fffdf6")  # baldosa blanca
F = ("6e2036", "9a3049", "bf4a5e", "dd7f86")  # frambuesa
V = ("3f5f45", "5a7f58", "82a36c", "b2c68c")
O = ("8a5a22", "cf9a44", "f3d585")
PAN = ("8c4f26", "b9733a", "dc9c55", "f3c786")
X = "2a1712"
TOLDO = (F[2], "fff6e6")


def hogaza(l, x, y, w=9, h=5):
    """Pan de campo con cortes."""
    for j in range(h):
        q = 1 if j == 0 else 0
        l.rect(x + q, y + j, w - q * 2, 1, PAN[2] if j < h - 2 else PAN[1] if j < h - 1 else PAN[0])
    l.rect(x + 2, y, w - 4, 1, PAN[3])
    for k in range(2, w - 1, 3):
        l.punto(x + k, y + 1, "fff0cf")
        l.punto(x + k - 1, y + 2, "fff0cf")


def baguette(l, x, y, alto, inc=0):
    for j in range(alto):
        q = x + round(inc * j / alto)
        l.rect(q, y + j, 3, 1, PAN[2])
        l.punto(q, y + j, PAN[3])
        l.punto(q + 2, y + j, PAN[1])
        if j % 4 == 2:
            l.rect(q, y + j, 2, 1, "fff0cf")


def rosca(l, x, y, c=PAN):
    for a, b in ((1, 0), (2, 0), (3, 0), (0, 1), (4, 1), (0, 2), (4, 2), (1, 3), (2, 3), (3, 3), (1, 1), (3, 1)):
        l.punto(x + a, y + b, c[3] if b == 0 else c[2] if b < 3 else c[1])


def bizcocho(l, x, y, c):
    l.rect(x, y + 2, 5, 3, PAN[2])
    l.rect(x, y + 4, 5, 1, PAN[1])
    l.rect(x, y, 5, 2, c[0])
    l.rect(x + 1, y - 1, 3, 1, c[1])
    l.punto(x + 2, y - 2, F[2])


class Panaderia(Cuarto):
    id = "panaderia"
    X = X
    foco = 92
    ancho_zocalo = 48
    muro_id = ("panes", "Bread wall", "Furniture", "piso")
    esquina_id = ("harina", "Flour sacks & baguettes", "Furniture", "piso")
    ventana_nombre = "Shop window & pastry case"
    marco_capas = ((A[4], A[3], A[2]), (A[3], A[2], A[1]), (A[3], A[2], A[1]), (A[4], A[2], A[0]))
    marco_borde = A[0]
    nevera_marco = (F[3], O[1])

    pared = staticmethod(papel(P, [(0, 1, P[0]), (1, 0, P[3]), (2, 1, P[0]), (1, 2, P[0])], 12, 10))
    zocalo = staticmethod(
        con_moldura(
            azulejos(B[2], B[0], lambda i, j, k: F[2] if k and (i, j) in ((4, 3), (3, 4), (5, 4), (4, 5), (4, 4)) else None, 8),
            (A[4], A[2], A[0]),
            (F[2], F[1], F[0]),
        )
    )
    piso = staticmethod(baldosas((A[3], "f3e3c0"), A[1], (A[4], "fff4da"), 15))

    def techo(self, l, w):
        l.rect(0, 0, w, 8, A[1])
        veta(l, 0, 1, w, 6, (A[0], A[1], A[2]), False, 1)
        l.rect(0, 8, w, 1, A[3])
        l.rect(0, 9, w, 2, "fff4da")
        l.rect(0, 11, w, 1, P[0])
        for x in range(6, w, 36):
            caja(l, x, 0, 8, 9, (A[0], A[2], A[4]))

    def izquierda(self, l):
        # perchero con delantal y rodillo
        l.rect(3, 34, 25, 3, A[1])
        l.rect(3, 34, 25, 1, A[3])
        for x in (8, 21):
            l.rect(x, 37, 1, 2, O[1])
        for j in range(34):
            w = 7 if j < 9 else 13
            l.rect(8 - w // 2, 39 + j, w, 1, B[2])
            l.punto(8 - w // 2 + w - 1, 39 + j, B[0])
        l.rect(2, 48, 13, 1, F[2])
        l.rect(4, 58, 9, 7, B[1])
        l.rect(4, 58, 9, 1, F[2])
        l.rect(20, 39, 3, 5, A[1])
        caja(l, 19, 44, 5, 17, (A[2], A[3], A[4]))
        l.rect(20, 61, 3, 5, A[1])

    def muro(self, l):
        # pared de baldosa blanca con repisas de pan
        l.rect(154, 11, 92, 107, A[0])
        ladrillos((B[0], B[1], B[2], B[3]), B[0], 10, 5, 4)(l, 157, 14, 86, 104)
        for x in (154, 243):
            caja(l, x, 12, 3, 106, (A[0], A[2], A[4]))
        caja(l, 154, 11, 92, 3, (A[0], A[2], A[4]))
        # banderita con la palabra
        l.rect(210, 17, 27, 11, X)
        l.rect(211, 18, 25, 9, "3e4a44")
        l.rect(210, 28, 27, 1, A[2])
        letrero(l, 214, 20, "BREAD", "fff4da")
        # repisa principal
        caja(l, 157, 56, 86, 4, (A[0], A[3], A[4]))
        for x in (164, 234):
            caja(l, x, 60, 3, 5, (A[0], A[1], A[3]))
        # estantes con pan
        for y, s in ((79, 1), (97, 2), (116, 3)):
            l.rect(157, y, 86, 2, A[2])
            l.rect(157, y, 86, 1, A[4])
            for x in range(158, 242, 2):
                l.punto(x, y + 2, B[0])
            q = 160
            r = random.Random(s)
            while q < 236:
                k = (q // 11 + s) % 4
                if k == 0:
                    hogaza(l, q, y - 5)
                    hogaza(l, q + 3, y - 9, 7, 4)
                    q += 12
                elif k == 1:
                    for i in range(3):
                        rosca(l, q + i * 4, y - 4 - (i % 2) * 3)
                    q += 14
                elif k == 2:
                    l.rect(q, y - 6, 12, 6, A[1])
                    for i in range(0, 12, 2):
                        l.rect(q + i, y - 6, 1, 6, A[3])
                    l.rect(q, y - 6, 12, 1, A[4])
                    for i in range(4):
                        baguette(l, q + i * 3, y - 14 + r.randint(0, 2), 8)
                    q += 14
                else:
                    hogaza(l, q, y - 7, 12, 7)
                    q += 14

    def hueco(self, x, y):
        q = 21 - y
        return x >= 80 + max(0, q) and x < 147 - max(0, q)

    def _toldo(self, l, h, x0, x1, y0, alto):
        for x in range(x0, x1):
            k = (x - x0) // 7 % 2
            q = (x - x0) % 7
            fin = alto + (0 if q in (0, 6) else 1 if q in (1, 5) else 2)
            for y in range(y0, y0 + fin):
                if h[y, x]:
                    c = TOLDO[k]
                    if y == y0 + fin - 1:
                        c = F[1] if not k else "dcc9ae"
                    l.punto(x, y, c)

    def barrotes(self, l, h):
        barrote(l, h, 102, 18, 1, 61, A[4])
        barrote(l, h, 103, 18, 1, 61, A[1])
        barrote(l, h, 124, 18, 1, 61, A[4])
        barrote(l, h, 125, 18, 1, 61, A[1])
        self._toldo(l, h, 80, 147, 18, 8)

    def mueble(self, l):
        # vitrina de pasteles con mesón de mármol
        l.rect(68, 85, 90, 4, X)
        caja(l, 68, 85, 90, 3, (B[0], B[2], B[3]))
        motas(l, 69, 86, 88, 1, [B[0]], 14)
        caja(l, 70, 89, 86, 29, (A[0], A[2], A[4]))
        for x in (73, 115):
            l.rect(x, 91, 38, 21, A[0])
            l.rect(x + 1, 92, 36, 19, "fbe6b4")
            l.rect(x + 1, 101, 36, 1, B[0])
            l.rect(x + 1, 102, 36, 1, B[1])
            r = [(F[3], "fff6e6"), ("fff6e6", F[3]), ("6a4028", "8c5a3c")]
            for i in range(5):
                bizcocho(l, x + 3 + i * 7, 96, r[(i + x) % 3])
                if x == 73:
                    hogaza(l, x + 2 + i * 7, 107, 6, 4)
                else:
                    rosca(l, x + 3 + i * 7, 107, ("9a3049", "bf4a5e", "dd7f86", "f7b8b4") if i % 2 else PAN)
            for k in range(6):
                l.punto(x + 28 + k, 98 - k, "ffffff")
        l.rect(70, 113, 86, 1, A[4])
        l.rect(70, 115, 86, 3, F[1])
        # velador de cobre
        l.rect(82, 84, 9, 1, O[0])
        l.rect(84, 83, 5, 1, O[1])
        l.rect(86, 75, 1, 8, O[1])
        perfil(l, 86, 67, (6, 8, 10, 11, 12, 13, 14, 15), ("e6cfa0", "f8e9c4", "fffaf0"))
        l.rect(79, 74, 15, 1, F[2])
        # romero
        perfil(l, 104, 79, (8, 8, 7, 7, 6, 6), (F[1], F[2], F[3]))
        mata(l, 104, 79, ((-5, -8), (-3, -12), (0, -14), (3, -11), (5, -8), (-1, -9)), (V[1], V[2], V[3], V[1]))

    def esquina(self, l):
        # costales de harina y canasto de baguettes
        for x, y, w, h in ((330, 84, 30, 34), (314, 97, 22, 21)):
            for j in range(h):
                q = 2 if j < 2 or j > h - 2 else 0 if j > 5 else 1
                l.rect(x + q, y + j, w - q * 2, 1, "eadbb8")
                l.rect(x + q, y + j, 2, 1, "f8efd6")
                l.rect(x + w - q - 4, y + j, 4, 1, "cdb88c")
            l.rect(x + 2, y + 3, w - 4, 1, F[2])
            l.rect(x + 2, y + h - 1, w - 4, 1, "b39c70")
            motas(l, x + 3, y + 5, w - 8, h - 8, ["dccb9f"], 22, x)
        letrero(l, 336, 97, "FLOUR", F[1])
        l.rect(337, 104, 16, 1, F[2])
        l.linea([(325, 114), (325, 104)], O[0], 1)
        for k in range(4):
            l.punto(324, 105 + k * 2, O[1])
            l.punto(326, 105 + k * 2, O[1])
        # canasto encima
        caja(l, 334, 70, 24, 15, (A[1], A[2], A[4]))
        for j in range(14):
            for i in range(22):
                if (i // 2 + j // 2) % 2:
                    l.punto(335 + i, 71 + j, A[3])
        l.rect(333, 69, 26, 2, A[4])
        l.rect(333, 71, 26, 1, A[0])
        for i, (x, y, inc) in enumerate(((336, 48, 1), (341, 42, 0), (346, 46, 1), (350, 40, -1), (354, 50, 0))):
            baguette(l, x, y, 69 - y, inc)

    def adornos(self, l):
        for x in range(247, 326):  # espigas y trapos colgando de un cordel
            y = 14 + round(4 * math.sin(math.pi * ((x - 247) % 39) / 39))
            l.punto(x, y, A[1])
            if (x - 247) % 13 == 6 and x > 260:
                for a, b in ((0, 1), (0, 2), (-1, 3), (1, 3), (0, 4), (-1, 5), (1, 5), (0, 6)):
                    l.punto(x + a, y + b, O[1] if b < 4 else O[2])
        motas(l, 20, 124, 320, 30, ["fff8e8"], 20, 6)

    def tapete(self, l):
        tapete_marco(l, [(1, F[1]), (1.5, "fff4da"), (2, F[2])], lambda x, y: F[3] if (x // 6 + y // 3) % 2 == 0 else "fff4da" if (x // 6) % 2 == (y // 3) % 2 else "f3c9b8", X, "fff4da")
        cojin(l, (O[0], O[1], O[2], F[0]))

    def cortinas(self, l):
        # cenefa de encaje
        for x in range(72, 155):
            q = (x - 72) % 8
            h = 3 + (2 if q in (3, 4) else 1 if q in (2, 5) else 0)
            l.rect(x, 13, 1, h, "fffaf0")
            if q in (3, 4):
                l.punto(x, 15, P[0])
            l.punto(x, 13 + h, "dcc9ae")
        l.rect(69, 12, 89, 1, O[2])
        l.rect(69, 13, 89, 1, O[0])

    # --- la placita
    def lejos(self, l, luces):
        pa.cerros(l, 37, 3, "a9c4b8", 21, 1)
        pa.cerros(l, 42, 2, "8fb09c", 14, 3)
        # iglesia
        l.rect(116, 21, 9, 30, "e8d6b0")
        l.rect(123, 21, 2, 30, "c9b088")
        for j in range(9):
            l.rect(120 - j // 2, 12 + j, j // 2 * 2 + 1, 1, "b0604a" if j % 3 else "c97b5c")
        l.rect(120, 9, 1, 4, "5a4a40")
        l.rect(119, 10, 3, 1, "5a4a40")
        l.rect(119, 25, 3, 5, "6e5a50")
        l.disco(120, 35, 2, "fffaf0")
        l.punto(120, 34, "5a4a40")
        luces.append((119, 26, 3, 4, 0.1))

    def medio(self, l, luces):
        T = ("b0604a", "8a4639", "cf8064")
        cs = [("f0cf8c", "cfa968"), ("e9a08c", "c47a6c"), ("a8c4b4", "84a294"), ("f6ead0", "d4c3a0"), ("c9a4b4", "a5808f")]
        x = -4
        for i, w in enumerate((19, 16, 21, 15, 18, 14, 13, 15, 17, 14, 20, 16, 19, 18, 21)):
            y = 34 - (i * 7) % 9
            pa.casa(l, x, y, w, 58, cs[i % 5], T, luces, i + 3, "6d7d86", puerta="7a4a3c", pv=(5, 7))
            if i % 3 == 1:
                l.rect(x + w - 5, y - 6, 3, 4, "c98a70")
            x += w
        # toldos y mesitas de los cafés
        for q, c in ((66, F[2]), (100, "4c8a7e"), (134, "e0a94e"), (172, F[2]), (210, "4c8a7e")):
            for i in range(14):
                l.rect(q + i, 49, 1, 3 + (i % 3 == 1), c if i // 2 % 2 else "fff4da")
        pa.suelo(l, 58, ("d9cbb0", "c9b896"), ("e9dfc8", "b7a582"), 60)
        for x in (76, 108, 158, 196):
            l.rect(x, 60, 7, 1, "fffaf0")
            l.rect(x + 3, 61, 1, 4, "6a5a50")
            l.rect(x - 3, 61, 2, 4, "4c8a7e")
            l.rect(x + 8, 61, 2, 4, "4c8a7e")
        # fuente
        l.rect(121, 62, 17, 4, "bfb8ac")
        l.rect(121, 62, 17, 1, "dcd6ca")
        l.rect(122, 61, 15, 1, "8fc4d6")
        l.rect(129, 55, 1, 6, "dff2f4")
        l.rect(127, 56, 5, 1, "bfe2ea")

    def cerca(self, l, luces):
        r = ("4f7a45", "6f9a55", "97b96a", "c3d68c")
        for x, y, R in ((96, 26, 10), (166, 24, 11), (52, 28, 10), (214, 27, 10), (16, 25, 11), (250, 26, 10)):
            pa.copa(l, x, y, R, r, x, ("8a6a50", "a88a68"), 66)
        for x in (112, 150, 78, 186):
            pa.farol_calle(l, x, 68, 27, luces)
        l.rect(0, 68, 260, 6, "c4b497")
        l.rect(0, 68, 260, 1, "e9dfc8")
        for x in range(4, 260, 11):
            l.rect(x, 69, 1, 5, "ab9a7c")
        for x in (88, 140, 172, 60, 200):
            pa.arbusto(l, x, 67, 9, r[:3], x, F[3])

    # --- porche
    def porche(self):
        def toldo(l, c):
            for x in range(260):
                k = (x + 4) // 10 % 2
                q = (x + 4) % 10
                f = 1 if q in (0, 9) else 2 if q in (1, 8) else 3
                l.rect(x, 0, 1, 8 + f, TOLDO[k])
                l.punto(x, 0, F[3] if not k else "ffffff")
                l.rect(x, 5, 1, 1, F[1] if not k else "dcc9ae")
                l.punto(x, 7 + f, F[1] if not k else "dcc9ae")
                l.punto(x, 8 + f, X)

        def hoja(l, c, x, y, w, h):
            caja(l, x, y, w, h, (F[1], F[2], F[3]))
            l.rect(x + 2, y + 3, 16, 32, X)
            for j in range(30):
                for i in range(14):
                    l.punto(x + 3 + i, y + 4 + j, "fbe6b4" if trama(i, j) < 0.4 + j / 60 else "f0cf8c")
            for i, q in enumerate((3, 8, 13)):
                hogaza(l, x + q - 1, y + 28 + (i % 2), 5, 4)
            l.rect(x + 4, y + 12, 12, 7, X)
            l.rect(x + 5, y + 13, 10, 5, "fffaf0")
            l.rect(x + 6, y + 15, 8, 1, F[2])
            caja(l, x + 3, y + 40, 14, 18, (F[2], F[1], F[0]))
            l.rect(x + 17, y + 36, 2, 5, O[2])

        def baranda(l, c):
            for y in (61, 76):
                l.rect(41, y, 178, 3, X)
                l.rect(41, y, 178, 2, B[2])
                l.rect(41, y + 1, 178, 1, B[0])
            for x in range(44, 218, 8):
                l.rect(x, 64, 2, 12, B[2])
                l.rect(x + 1, 64, 1, 12, B[0])
                if x % 16 == 12:
                    for a, b in ((3, 5), (4, 4), (5, 4), (6, 5), (6, 6), (5, 7), (4, 8)):
                        l.punto(x + a, 64 + b, F[2])

        def canasto(l, c):
            l.rect(225, 92, 28, 18, X)
            caja(l, 226, 93, 26, 16, (A[1], A[2], A[4]))
            for j in range(13):
                for i in range(24):
                    if (i // 2 + j // 2) % 2:
                        l.punto(227 + i, 95 + j, A[3])
            for k, (x, y) in enumerate(((229, 74), (234, 70), (239, 73), (244, 69), (248, 76))):
                l.rect(x - 1, y - 1, 5, 94 - y, X)
                baguette(l, x, y, 92 - y)
            l.rect(224, 91, 30, 3, X)
            l.rect(225, 92, 28, 1, A[4])

        return dict(
            borde=X,
            pared=P,
            piso=(A[0], A[1], A[2], A[3], A[4]),
            madera=A,
            poste=(A[1], "ece4d3", "fffdf6"),
            banca=(F[0], F[1], F[1], F[2], F[3]),
            jardinera=(F[1], F[2], F[3]),
            cortina=("dcc9ae", "f8efd6", "fffaf0"),
            hojas=(V[0], V[1], V[2]),
            flores=("fff6e6", F[3], "f3d585"),
            tapete=(O[1], F[1], "fff4da"),
            farol=self._farol,
            cubierta=toldo,
            hoja=hoja,
            baranda=baranda,
            objeto=canasto,
        )

    def _farol(self, l, x, luz):
        l.rect(x, 11, 1, 5, X)
        for j, w in enumerate((5, 7, 9, 11, 11)):
            l.rect(x - w // 2 - 1, 16 + j, w + 2, 1, X)
            l.rect(x - w // 2, 16 + j, w, 1, F[2])
            l.punto(x - w // 2, 16 + j, F[3])
        l.disco(x, 23, 4, X)
        l.disco(x, 23, 3, luz[1])
        l.rect(x - 1, 21, 2, 3, luz[2])

    # --- visitas
    def barrotes_visita(self, l, h):
        for x in (81, 130, 179):
            barrote(l, h, x, 12, 1, 65, A[4])
            barrote(l, h, x + 1, 12, 1, 65, A[1])
        self._toldo(l, h, 32, 228, 12, 9)

    def visita(self, l):
        caja(l, 22, 78, 216, 4, (A[0], A[3], A[4]))
        for x0 in (1, 240):  # repisas de pan a los lados
            for y in (36, 54, 72):
                caja(l, x0, y, 20, 3, (A[0], A[3], A[4]))
                if y == 54:
                    hogaza(l, x0 + 1, y - 5, 9, 5)
                    hogaza(l, x0 + 10, y - 5, 9, 5)
                elif y == 36:
                    for i in range(4):
                        rosca(l, x0 + i * 5, y - 4)
                else:
                    for i in range(5):
                        baguette(l, x0 + 1 + i * 4, y - 13 + i % 2, 13 - i % 2)
        l.rect(42, 76, 18, 2, B[1])
        for i in range(3):
            bizcocho(l, 43 + i * 6, 71, [(F[3], "fff6e6"), ("fff6e6", F[3]), ("6a4028", "8c5a3c")][i])
        perfil(l, 207, 70, (8, 8, 7, 7, 6, 6, 6), (F[1], F[2], F[3]), X)
        mata(l, 207, 70, ((-5, -7), (-3, -10), (0, -12), (3, -10), (5, -7)), (V[1], V[2], V[3]))

    # --- objetos
    def objetos(self):
        r, m = (F[0], F[1], F[2]), O
        crema = ("d6c39c", "f3e6c6", "fffaf0")

        def nev(l):
            # vitrina arriba con tortas, puerta abajo con espiga
            l.rect(5, 5, 20, 19, X)
            l.rect(6, 6, 18, 17, "cfe3e0")
            l.rect(6, 14, 18, 1, crema[0])
            bizcocho(l, 8, 9, (F[3], "fff6e6"))
            bizcocho(l, 16, 9, ("fff6e6", F[3]))
            hogaza(l, 7, 18, 8, 5)
            hogaza(l, 15, 18, 8, 5)
            for k in range(5):
                l.punto(19 + k, 11 - k, "ffffff")
            for a in range(14):
                l.punto(12, 45 + a, O[0])
            for k in range(5):
                for s in (-1, 1):
                    l.rect(12 + (s if s > 0 else -2), 44 + k * 2, 2, 1, O[1])
            l.rect(1, 70, 28, 1, F[2])

        def estante(l, x, y, w, h):
            for i in range(4):
                hogaza(l, x + 1 + i * 13 + (i > 1) * 2, y + 3, 10, 5)

        def mesa(l):
            ob.libro(l, 6, 6, F[2], X=X)
            l.rect(43, 5, 13, 2, X)
            l.rect(44, 5, 11, 1, "fffaf0")
            l.rect(44, 1, 11, 4, X)
            hogaza(l, 45, 2, 9, 3)

        f, fa = ob.lampara(X, O[1], ("cf7a5a", "f0a878", "ffd9ae"), (F[0], F[1], F[2]), (5, 7, 9, 13, 16, 17, 18, 19), 15, O, ("fff4da", F[2]))
        rx = lambda l: [l.punto(x, y, O[2]) for x, y in ((3, 3), (17, 3), (3, 17), (17, 17))]
        return dict(
            heladera=ob.nevera(X, crema, O, corte=27, redonda=3, pie=F[1], detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(A[1], "f3e6c6", "fffaf0"), mueble=ob.repisa(X, (A[0], A[2], A[4]), estante), redonda=2, marco=A[0]),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "torneada"),
            balde=ob.balde(X, (A[1], A[2], A[4]), "cesta", [(3, 3, 6, 5, "7fa0c0"), (9, 4, 7, 4, "fffaf0"), (12, 2, 4, 3, F[3])]),
            radio=ob.tocadiscos(X, crema, True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, crema, False, tipo="radio", metal=O),
            farol=f,
            farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[3], A[4]), ("e0cfa4", "fbf0d2"), estilo="tela", fondo=(F[1], F[2], F[3]), clavos=((5, 5), (57, 5), (5, 47), (57, 47))),
            calendario=ob.calendario(X, r, broche=O, tipo="cuerda", detalle=lambda l: rosca(l, 6, 4)),
            botiquin=ob.botiquin(X, crema, (crema[0], crema[1], crema[2]), cruz=F[2], placa="fffaf0", metal=A[2]),
            camara=ob.camara(X, (A[0], A[1], A[2]), O, "caja"),
            reloj=ob.reloj(X, (PAN[1], PAN[2], PAN[3]), marcas=A[0], acento=F[2], tipo="flor"),
        )


CUARTO = Panaderia
