"""Deep-sea submarine: petróleo, latón y luz coral. Dos ojos de buey enormes y mucha vida afuera.

Es uno de los cuartos de temática diferente (la regla del 15%)."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "141a26"
L = ("3f7480", "538c94", "68a2a6", "8cc0bc")  # petróleo
M = ("1f3f50", "2f5a6a", "447886", "6fa4ac")
O = ("7a4c1e", "b8802f", "e2ae4c", "f9dc92")  # latón
K = ("a83a3a", "e4604c", "f8937a", "ffd0b8")  # coral
C = ("cfc6ac", "f0e8d0", "fffaea")
A = ("4a2a22", "6e4232", "965e42", "bd845a")
B = ("b8f0e4", "e4fff8")


def tornillo(l, x, y):
    l.rect(x, y, 2, 2, O[2])
    l.punto(x, y, O[3])
    l.punto(x + 1, y + 1, O[0])


def tubo(l, pts, w=4):
    l.linea(pts, O[0], w + 1)
    l.linea(pts, O[2], w - 1)
    l.linea([(x, y - 1) for x, y in pts], O[3], 1)


def manometro(l, cx, cy, r, a=-0.8):
    l.disco(cx, cy, r, O[0])
    l.disco(cx, cy, r - 1, O[2])
    l.disco(cx, cy, r - 2, C[2])
    for k in range(7):
        t = math.pi * (0.8 + k * 0.23)
        l.punto(round(cx + (r - 3) * math.cos(t)), round(cy + (r - 3) * math.sin(t)), K[0] if k > 4 else X)
    l.linea([(cx, cy), (cx + (r - 4) * math.cos(a), cy + (r - 4) * math.sin(a))], K[1], 1)


def pulpo(l, x, y, r=K):
    """Pulpito de 15x14."""
    for j, w in enumerate((7, 9, 11, 11, 11, 11, 9)):
        l.rect(x + 7 - w // 2, y + j, w, 1, r[1])
        l.rect(x + 7 - w // 2, y + j, 2, 1, r[2])
    for a in (4, 9):
        l.rect(x + a, y + 3, 2, 2, X)
        l.punto(x + a, y + 3, C[2])
    for k in range(5):
        a = x + 2 + k * 3
        for j in range(5 + k % 2):
            l.rect(a + round(math.sin(j * 1.2 + k)), y + 7 + j, 2, 1, r[1] if j % 2 else r[0])


class Submarino(Cuarto):
    id = "submarino"
    X = X
    foco = 94
    muro_id = ("maquinas", "Pipes & bookcase", "Furniture", "piso")
    esquina_id = ("periscopio", "Periscope", "Furniture", "piso")
    ventana_nombre = "Twin portholes & chart table"
    marco_capas = ((O[3], O[2], O[1]), (O[2], O[1], O[0]), (O[3], O[2], O[0]), (O[2], O[1], O[0]))
    marco_borde = M[0]
    nevera_marco = (O[2], K[2])

    def pared(self, l, x, y, w, h):
        moteado(l, x, y, w, h, L, 6 + x)
        for q in range(x - x % 24, x + w, 24):
            if q >= x:
                l.rect(q, y, 1, h, L[0])
            if x <= q + 1 < x + w:
                l.rect(q + 1, y, 1, h, L[3])
        for yy in range(y + 16, y + h, 40):
            l.rect(x, yy, w, 1, L[0])
            if yy + 1 < y + h:
                l.rect(x, yy + 1, w, 1, L[3])
        for q in range(x - x % 8 + 4, x + w - 1, 8):
            for yy in range(y + 13, y + h - 1, 40):
                l.punto(q, yy, L[3])
                l.punto(q, yy + 1, L[0])

    zocalo = staticmethod(con_moldura(paneles((A[1], A[2], A[2]), A[0], A[3], 24), (O[3], O[2], O[0]), (O[1], M[0])))

    def piso(self, l, x, y, w, h, plano=False):
        # plancha antideslizante
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                a, b = xx % 8, (yy - y) % 6 if plano else (yy - y) % 6
                k = (xx // 8 + (yy - y) // 6) % 2
                c = M[1]
                if k and a in (2, 3, 4, 5) and b == 2 or not k and a in (3, 4) and b in (1, 2, 3):
                    c = M[3]
                elif k and a in (2, 3, 4, 5) and b == 3 or not k and a == 5 and b in (1, 2, 3):
                    c = M[0]
                l.punto(xx, yy, c)
        for yy in range(y, y + h, 21):
            l.rect(x, yy, w, 1, M[0])
            if yy + 1 < y + h:
                l.rect(x, yy + 1, w, 1, M[2])

    def techo(self, l, w):
        l.rect(0, 0, w, 11, M[1])
        for y, r in ((1, O), (5, K)):
            l.rect(0, y, w, 4 if r is O else 3, r[1])
            l.rect(0, y, w, 1, r[2])
            l.rect(0, y + (3 if r is O else 2), w, 1, r[0])
        for x in range(12, w, 40):
            l.rect(x, 0, 5, 11, O[0])
            l.rect(x + 1, 0, 3, 10, O[2])
            l.rect(x + 1, 0, 1, 10, O[3])
        l.rect(0, 9, w, 1, M[2])
        l.rect(0, 10, w, 2, M[0])

    def izquierda(self, l):
        # escotilla
        for y in range(18, 118):
            q = max(0, 9 - (y - 18)) ** 2 // 9
            l.rect(0, y, 28 - q, 1, O[0])
            l.rect(0, y, 26 - q, 1, O[2])
            l.rect(0, y, 22 - q, 1, M[2])
        for y in (28, 50, 86, 108):
            tornillo(l, 23, y)
        l.disco(8, 62, 11, O[0])
        l.disco(8, 62, 10, O[2])
        l.disco(8, 62, 7, M[2])
        l.rect(-2, 61, 21, 2, O[1])
        l.rect(7, 52, 2, 21, O[1])
        l.disco(8, 62, 2, K[1])

    def muro(self, l):
        # panel de madera con tubos, manómetros y libros sujetos
        l.rect(154, 11, 92, 107, O[0])
        veta(l, 156, 13, 88, 105, (A[2], A[3], "cf9a6c"), True, 6, 0.3)
        for x in (154, 243):
            caja(l, x, 11, 3, 107, (O[0], O[2], O[3]))
        caja(l, 154, 11, 92, 3, (O[0], O[2], O[3]))
        for y in (18, 40, 64, 88, 110):
            tornillo(l, 155, y)
            tornillo(l, 244, y)
        tubo(l, [(238, 14), (238, 53)], 4)
        tubo(l, [(210, 46), (238, 46)], 4)
        manometro(l, 223, 27, 10, -0.7)
        manometro(l, 199, 46, 7, -2.2)
        co.repisa(l, 157, 56, 86, (O[0], O[2], O[3]), False)
        r = random.Random(8)
        cs = (K[1], M[2], O[1], C[0], "5a8a6a", "7a5a8c", M[0])
        for j, y in enumerate((80, 99, 116)):
            l.rect(158, y - 19 + (j == 0), 84, 18, "5a3626")
            x = 160
            while x < 238:
                if 194 < x < 199:
                    x = 200
                w, h, c = r.choice((3, 3, 4)), r.randint(9, 14), r.choice(cs)
                if r.random() < 0.14 and x < 226:
                    manometro(l, x + 6, y - 7, 5, -r.random() * 3)
                    x += 14
                    continue
                l.rect(x, y - h, w, h, c)
                l.rect(x, y - h + 2, w, 1, O[3])
                l.rect(x + w - 1, y - h, 1, h, X)
                x += w
            caja(l, 157, y, 86, 2, (O[0], O[2], O[3]))
            l.rect(158, y - 6, 84, 1, O[2])  # baranda para que no se caigan
        caja(l, 197, 61, 3, 56, (O[0], O[2], O[3]))

    def hueco(self, x, y):
        return (x - 97.5) ** 2 + (y - 49) ** 2 <= 17.2 ** 2 + 0.1 or (x - 129) ** 2 + (y - 45) ** 2 <= 17.6 ** 2

    def hueco_visita(self, x, y):
        return any((x - cx) ** 2 + (y - 44) ** 2 <= 31.8 ** 2 for cx in (64, 130, 196))

    def _brillo(self, l, h, cx, cy, r):
        for k in range(round(r * 0.8)):
            x, y = round(cx - r * 0.72 + k * 0.75), round(cy - k * 0.8)
            for a in (0, 1, 4):
                if h[y, x + a]:
                    l.punto(x + a, y, B[1])

    def barrotes(self, l, h):
        self._brillo(l, h, 97, 49, 16)
        self._brillo(l, h, 129, 45, 16)

    def barrotes_visita(self, l, h):
        for cx in (64, 130, 196):
            self._brillo(l, h, cx, 40, 28)

    def sobre_marco(self, l):
        for cx, cy, r in ((97.5, 49, 20), (129, 45, 20.4)):
            for k in range(10):
                a = k * math.pi / 5 + 0.3
                x, y = round(cx + r * math.cos(a)), round(cy + r * math.sin(a))
                if (x - (226.5 - cx)) ** 2 + (y - 47) ** 2 > 19 ** 2:
                    tornillo(l, x, y)
        tubo(l, [(74, 24), (74, 84)], 4)
        l.disco(74, 38, 5, K[0])
        l.disco(74, 38, 4, K[1])
        l.disco(74, 38, 2, L[1])
        l.rect(70, 38, 9, 1, K[2])

    def mueble(self, l):
        # mesa de cartas con timón
        l.rect(67, 85, 92, 4, A[0])
        caja(l, 67, 85, 92, 3, (A[1], A[2], A[3]))
        l.rect(67, 85, 92, 1, O[2])
        caja(l, 70, 89, 86, 29, (M[0], M[1], M[3]))
        for x in (73, 134):
            for k in range(3):
                l.rect(x, 92 + k * 8, 19, 7, X)
                caja(l, x + 1, 92 + k * 8, 17, 6, (A[1], A[2], A[3]))
                l.rect(x + 7, 94 + k * 8, 5, 2, O[2])
        for k in range(8):  # timón
            a = k * math.pi / 4
            l.linea([(113, 103), (113 + 13 * math.cos(a), 103 + 12 * math.sin(a))], A[3], 2)
        for q, c in ((10, O[0]), (9, O[2]), (8, O[1])):
            for a in range(80):
                l.punto(round(113 + q * math.cos(a / 12.7)), round(103 + q * math.sin(a / 12.7)), c)
        l.disco(113, 103, 3, O[2])
        l.punto(112, 102, O[3])
        l.rect(70, 115, 86, 3, O[1])
        l.rect(70, 115, 86, 1, O[3])
        co.velador(l, ("f0a07a", "ffd2b4", "fff2e4"), (O[0], O[2], O[3]), 6, (7, 9, 11, 13, 15, 15, 15), K[1], 85)
        # pulpo en un frasco
        l.rect(97, 71, 17, 14, "bfe8ec")
        l.rect(97, 71, 1, 14, B[1])
        l.rect(99, 69, 13, 2, O[2])
        l.rect(99, 69, 13, 1, O[3])
        pulpo(l, 98, 72)

    def esquina(self, l):
        # periscopio
        tubo(l, [(345, 0), (345, 60)], 12)
        for y in (18, 40):
            l.rect(337, y, 17, 3, O[0])
            l.rect(337, y, 17, 2, O[2])
            l.rect(337, y, 17, 1, O[3])
        caja(l, 334, 58, 23, 20, (O[0], O[2], O[3]))
        l.rect(337, 62, 7, 7, X)
        l.rect(347, 62, 7, 7, X)
        l.rect(338, 63, 5, 5, M[3])
        l.rect(348, 63, 5, 5, M[3])
        l.rect(337, 71, 17, 4, K[1])
        l.rect(337, 71, 17, 1, K[2])
        for x in (325, 357):
            l.rect(x, 65, 10, 3, A[1])
            l.rect(x, 65, 10, 1, A[3])
        l.rect(341, 78, 9, 28, O[1])
        l.rect(341, 78, 2, 28, O[3])
        l.rect(348, 78, 2, 28, O[0])
        caja(l, 330, 106, 30, 12, (M[0], M[2], M[3]))
        for x in (332, 344, 356):
            tornillo(l, x, 110)
        # casco de buzo
        l.disco(320, 104, 9, O[0])
        l.disco(320, 104, 8, O[2])
        l.disco(319, 103, 4, X)
        l.disco(319, 103, 3, M[3])
        l.punto(317, 101, B[1])
        l.rect(311, 112, 18, 6, O[1])
        l.rect(311, 112, 18, 1, O[3])

    def adornos(self, l):
        tubo(l, [(252, 12), (252, 22), (252, 40)], 3)

    def tapete(self, l):
        def centro(x, y):
            return M[2] if math.sin(x / 4.5 + math.sin(y / 2) * 0.8) + (y % 5 - 2) * 0.5 > 0.9 else M[1]
        tapete_marco(l, [(1, O[2]), (1.6, K[1]), (0.8, O[2])], centro, X, O[2])
        for x, y in ((104, 139), (132, 139), (160, 139), (216, 144)):
            for a in range(5):
                t = a * 2 * math.pi / 5 - math.pi / 2
                l.linea([(x, y), (x + 6 * math.cos(t), y + 3.6 * math.sin(t))], O[2], 1)
            l.punto(x, y, K[2])
        cojin(l, (K[0], K[1], K[2], X))

    # --- el fondo del mar
    def capas(self, momento):
        """Bajo el agua el cielo es la luz que baja: cambia de tono con la hora."""
        g = dict(
            dia=("8fe0dc", "4cb4c4", "2a86a8", "1c5f8a"),
            amanecer=("f0c4c0", "a89cc4", "5c74a8", "3a5488"),
            atardecer=("f8a478", "b4688c", "5c4c88", "38386c"),
            noche=("2a4a80", "1c3466", "14244c", "0e1838"),
        )[momento]
        s = Lienzo(pa.W, pa.H)
        for y in range(pa.H):
            for x in range(pa.W):
                t = min(0.999, y / 66) * 3
                k = int(t)
                fr = max(0, min(1, (t - k - 0.5) * 2.2 + 0.5))
                s.punto(x, y, g[min(3, k + (1 if fr > trama(x, y) else 0))])
        for x0, w in ((20, 9), (70, 6), (108, 10), (150, 6), (190, 11), (236, 7)):  # rayos de luz
            for y in range(0, 56):
                for i in range(w + y // 9):
                    x = x0 + i - y // 3
                    if 0 <= x < pa.W and trama(x, y) < 0.34 * (1 - y / 56):
                        s.punto(x, y, g[0])
        r = random.Random(4)
        for _ in range(46):
            s.punto(r.randrange(pa.W), r.randrange(70), g[0])
        otras = super().capas(momento)[1:]
        return [s] + otras

    def lejos(self, l, luces):
        c = ("2f7f98", "3f94a8")
        for x, a, w in ((30, 24, 40), (96, 30, 34), (158, 26, 44), (214, 32, 40), (250, 20, 30)):
            for j in range(a):
                m = round((w / 2) * ((j + 3) / a) ** 0.6)
                for i in range(-m, m + 1):
                    l.punto(x + i, 74 - a + j, c[1] if i < -m * 0.3 else c[0])
        # ballena
        for i in range(-20, 21):
            h = round(7 * math.sqrt(max(0, 1 - (i / 20.5) ** 2)))
            for j in range(-h, round(h * 0.8) + 1):
                l.punto(146 + i, 22 + j, "4f7fa4" if j < h * 0.3 else "a4cbd8")
        l.linea([(165, 21), (174, 15)], "4f7fa4", 3)
        l.linea([(174, 15), (180, 13)], "4f7fa4", 2)
        l.linea([(174, 15), (177, 9)], "4f7fa4", 2)
        l.punto(133, 22, X)
        l.linea([(142, 28), (150, 33)], "4f7fa4", 2)

    def _pez(self, l, x, y, c, s=1):
        for j, w in enumerate((3, 6, 7, 6, 3)):
            l.rect(x - w // 2, y + j, w, 1, c[1] if j < 3 else c[0])
        l.rect(x - 1, y + 1, 1, 3, c[2])
        for j, w in enumerate((2, 1, 1, 1, 2)):
            l.rect(x + s * 4 - (w - 1 if s < 0 else 0), y + j, w, 1, c[1])
        l.punto(x - s * 3, y + 2, X)

    def medio(self, l, luces):
        # restos de un barco y peces
        for x, y, c, s in ((104, 30, (K[0], K[1], C[2]), 1), (116, 34, (K[0], K[1], C[2]), 1), (110, 40, (K[0], K[1], C[2]), 1), (146, 44, (O[0], O[2], C[2]), -1), (158, 48, (O[0], O[2], C[2]), -1), (60, 32, (O[0], O[2], C[2]), 1), (72, 38, (O[0], O[2], C[2]), 1), (206, 34, ("4a5aa8", "7a8ae0", C[2]), -1), (218, 40, ("4a5aa8", "7a8ae0", C[2]), -1), (32, 44, ("4a5aa8", "7a8ae0", C[2]), 1)):
            self._pez(l, x, y, c, s)
        for x in range(176, 222):
            a = 8 + round(4 * abs(math.sin((x - 176) / 15)))
            l.rect(x, 70 - a, 1, a, "4a4a5c" if x % 6 else "2f3448")
        l.linea([(196, 60), (190, 38)], "4a4a5c", 2)
        l.linea([(184, 48), (200, 45)], "4a4a5c", 1)
        for x in range(260):
            a = 64 + round(2 * math.sin(x / 17) + math.sin(x / 6))
            l.rect(x, a, 1, 74 - a, "d2bc8c")
            l.punto(x, a, "f0dcac")
            for y in range(a + 1, 74):
                if trama(x, y) < 0.25:
                    l.punto(x, y, "b09a70")

    def cerca(self, l, luces):
        r = random.Random(2)
        for x0, c, a in ((98, K, 22), (134, ("7a4a9c", "a878cc", "d4b0ec"), 16), (160, K, 20), (58, ("7a4a9c", "a878cc", "d4b0ec"), 22), (40, K, 15), (214, (O[0], O[2], O[3]), 18), (236, K, 22), (12, (O[0], O[2], O[3]), 20)):
            for k in range(5):  # coral
                t = -1.57 + (k - 2) * 0.42
                h = a * (0.7 + 0.3 * r.random())
                x1, y1 = x0 + h * math.cos(t), 73 + h * math.sin(t)
                l.linea([(x0, 73), (x1, y1)], c[1], 3)
                l.linea([(x0 - 1, 73), (x1 - 1, y1)], c[2], 1)
                l.disco(round(x1), round(y1), 2, c[1])
                l.punto(round(x1) - 1, round(y1) - 1, c[2])
        for x0 in (112, 148, 170, 78, 88, 26, 196, 250):  # algas
            for k in range(3):
                a = r.randint(16, 30)
                for j in range(a):
                    x = x0 + k * 3 + round(1.6 * math.sin(j / 4 + k + x0))
                    l.rect(x, 73 - j, 2, 1, ("2f7a5a", "4fa06a", "86cc80")[2 if j > a - 5 else (j // 3 + k) % 2])

    def porche(self):
        def techo(l, c):
            l.rect(0, 0, 260, 8, M[1])
            l.rect(0, 1, 260, 3, O[2])
            l.rect(0, 1, 260, 1, O[3])
            l.rect(0, 3, 260, 1, O[0])
            l.rect(0, 5, 260, 2, K[1])
            l.rect(0, 5, 260, 1, K[2])
            l.rect(0, 7, 260, 1, M[0])
            l.rect(0, 8, 260, 1, X)
            for x in range(10, 260, 30):
                l.rect(x, 0, 4, 8, O[1])
                l.rect(x, 0, 1, 8, O[3])

        def rueda(l, x, y):
            l.disco(x + 10, y + 16, 8, X)
            l.disco(x + 10, y + 16, 7, O[2])
            l.disco(x + 10, y + 16, 5, "4cb4c4")
            l.disco(x + 8, y + 14, 2, B[0])
            l.disco(x + 10, y + 42, 7, X)
            for a in range(44):
                l.punto(round(x + 10 + 6 * math.cos(a / 7)), round(y + 42 + 6 * math.sin(a / 7)), K[1])
            l.rect(x + 4, y + 42, 13, 1, K[1])
            l.rect(x + 10, y + 36, 1, 13, K[1])
            l.disco(x + 10, y + 42, 1, O[3])
            for a, b in ((1, 1), (17, 1), (1, 58), (17, 58)):
                tornillo(l, x + a, y + b)

        def casco(l, c):
            l.disco(239, 93, 12, X)
            l.disco(239, 93, 11, O[2])
            l.disco(238, 93, 6, X)
            l.disco(238, 93, 5, "4cb4c4")
            l.disco(236, 91, 2, B[0])
            for a in range(8):
                tornillo(l, round(238 + 9 * math.cos(a * 0.785)), round(92 + 9 * math.sin(a * 0.785)))
            l.rect(225, 102, 28, 8, X)
            l.rect(226, 103, 26, 6, O[1])
            l.rect(226, 103, 26, 1, O[3])
            for x in (229, 238, 247):
                tornillo(l, x, 105)

        return dict(
            borde=X, pared=L, piso=(M[0], M[1], M[1], M[2], M[3]), madera=(O[0], O[0], O[1], O[2], O[3]), poste=(O[0], O[1], O[3]),
            banca=(K[0], K[0], K[0], K[1], K[2]), jardinera=(O[0], O[1], O[2]), cortina=(K[0], K[1], K[2]), hojas=("2f7a5a", "4fa06a", "86cc80"),
            flores=(K[2], "d4b0ec", O[3]), tapete=(K[1], M[1], O[2]), farol=co.farol_vidrio(X, O[:3], 11, 13), cubierta=techo,
            hoja=co.puerta(X, (M[0], M[2], M[3]), None, O[2], None, detalle=rueda), baranda=co.baranda(X, (O[0], O[1], O[3]), 13, 2, "recta"), objeto=casco,
        )

    def visita(self, l):
        co.alfeizar(l, (O[0], O[2], O[3]))
        for x0 in (11, 249):
            tubo(l, [(x0, 6), (x0, 78)], 4)
            manometro(l, x0, 28, 8, -0.8 if x0 < 20 else -2)
            manometro(l, x0, 56, 7, -2.4 if x0 < 20 else -1)
        for cx in (64, 130, 196):
            for k in range(12):
                a = k * math.pi / 6 + 0.26
                x, y = round(cx + 34 * math.cos(a)), round(43 + 34 * math.sin(a))
                if 8 < y < 76 and all((x - q) ** 2 + (y - 44) ** 2 > 33 ** 2 for q in (64, 130, 196)):
                    tornillo(l, x, y)
        pulpo(l, 40, 66)

    def objetos(self):
        def nev(l):
            # tanque con escotilla
            l.disco(14, 16, 10, X)
            l.disco(14, 16, 9, O[2])
            l.disco(14, 16, 7, X)
            l.disco(14, 16, 6, "4cb4c4")
            l.disco(12, 14, 3, B[0])
            for a in range(8):
                l.punto(round(14 + 8 * math.cos(a * 0.785)), round(16 + 8 * math.sin(a * 0.785)), O[0])
            l.disco(14, 46, 7, X)
            for a in range(44):
                l.punto(round(14 + 6 * math.cos(a / 7)), round(46 + 6 * math.sin(a / 7)), K[1])
            l.rect(8, 46, 13, 1, K[1])
            l.rect(14, 40, 1, 13, K[1])
            l.disco(14, 46, 1, O[3])
            for x, y in ((3, 33), (24, 33), (3, 68), (24, 68)):
                tornillo(l, x, y)
            l.rect(6, 60, 18, 5, X)
            l.rect(7, 61, 16, 3, C[1])
            l.rect(9, 62, 9, 1, M[2])

        def tuberia(l):
            l.rect(0, 38, 61, 6, X)
            l.rect(1, 39, 59, 4, O[2])
            l.rect(1, 39, 59, 1, O[3])
            l.rect(1, 42, 59, 1, O[0])
            for x in (8, 46):
                l.rect(x, 43, 7, 10, X)
                l.rect(x + 1, 43, 5, 9, O[1])
                l.rect(x + 1, 43, 2, 9, O[3])
                l.rect(x - 1, 50, 9, 3, X)
                l.rect(x, 51, 7, 1, O[2])
            for x in (16, 45):
                l.rect(x - 1, 47, 1, 1, X)
            l.rect(15, 46, 31, 3, X)
            l.rect(15, 47, 31, 1, K[1])
            l.disco(30, 47, 3, X)
            l.disco(30, 47, 2, K[1])
            l.punto(29, 46, K[3])

        def mesa(l):
            l.rect(5, 4, 27, 3, X)
            l.rect(6, 4, 25, 2, C[1])
            for x in range(8, 30, 5):
                l.punto(x, 4, M[2])
                l.punto(x + 2, 5, K[1])
            l.rect(4, 3, 3, 4, X)
            l.rect(31, 3, 3, 4, X)
            l.disco(47, 3, 3, X)
            l.disco(47, 3, 2, O[2])
            l.punto(47, 2, K[1])
            l.punto(47, 4, X)

        def reja(l, on):
            for x in (6, 10, 14):
                l.rect(x, 18, 1, 12, O[1])
            l.rect(3, 24, 15, 1, O[1])
            l.rect(6, 31, 9, 2, X)
            l.rect(7, 31, 7, 1, O[2])

        f, fa = ob.lampara(X, O[1], ("f28c5c", "ffc48c", "fff0d0"), (M[1], M[2], M[3]), (9, 11, 13, 13, 13, 13, 13, 13, 13, 13, 11, 9, 7), 18, (O[0], O[2], O[3]), None, False, reja)
        return dict(
            heladera=ob.nevera(X, (M[1], M[2], M[3]), O, corte=30, redonda=6, pie=O[1], manija="", detalle=nev),
            tele=ob.tele(X, (O[0], O[2], O[3]), vidrio="2a5a68", mando=(M[0], M[1], M[3]), antena=False, mueble=tuberia, redonda=6, marco=O[0], perilla=(K[0], K[1], K[3]), detalle=lambda l: [l.rect(27, 2, 7, 6, X), l.rect(28, 3, 5, 5, O[2]), l.rect(25, 1, 11, 2, X), l.rect(26, 1, 9, 1, O[3])] + [tornillo(l, x, y) for x, y in ((8, 8), (45, 8), (8, 36), (45, 36))]),
            mesita=ob.mesita(X, (O[0], O[2], O[3]), mesa, "abierta"),
            balde=ob.balde(X, (O[0], O[1], O[2]), "metal", [(3, 4, 6, 4, M[3]), (9, 3, 6, 5, C[1])], asa=True, banda=(K[0], K[1], K[2])),
            radio=ob.tocadiscos(X, (M[1], M[2], M[3]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (M[1], M[2], M[3]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (O[0], O[2], O[3]), (C[0], C[1]), (M[2], "8cc0bc"), "mapa", (A[1], A[2], A[3]), detalle=lambda l: [tornillo(l, x, y) for x, y in ((5, 5), (56, 5), (5, 46), (56, 46), (30, 5), (30, 46))]),
            calendario=ob.calendario(X, (K[0], K[1], K[2]), (C[0], C[2]), O, "clip"),
            botiquin=ob.botiquin(X, (O[0], O[2], O[3]), (C[0], C[1], C[2]), cruz=K[1], placa=C[2], tipo="doble"),
            camara=ob.camara(X, (M[1], M[2], M[3]), O, "reflex", K[1]),
            reloj=ob.reloj(X, (O[0], O[2], O[3]), (C[1], C[2]), M[0], K[1], "redondo", lambda l: [l.rect(x, y, 2, 2, O[0]) for x, y in ((2, 4), (17, 4), (2, 15), (17, 15))]),
        )


CUARTO = Submarino
