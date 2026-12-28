"""Treehouse: adentro de un árbol enorme. Miel, musgo y hongos rojos, con luciérnagas entre las ramas.

Es uno de los cuartos de temática diferente (la regla del 15%)."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "22160f"
L = ("a87a48", "c1945c", "d1a86e", "e4c28a")  # madera viva
A = ("3f2718", "5e3b22", "80522e", "a5703f", "cb9a62")  # corteza
V = ("34552f", "4f7d3a", "78a84c", "b0d46c")  # musgo
R = ("9a2a26", "d04a38", "f08058", "ffd0a8")  # hongo
Y = ("c98a2a", "f5c04a", "ffe48a", "fff8d0")  # luciérnaga
C = ("d8c8a0", "f2e6c4", "fffaea")
P = ("7a7468", "989284", "b8b2a2")


def hongo(l, x, y, w=9, alto=6, r=R):
    l.rect(x + w // 2 - 1, y - alto, 3, alto, C[1])
    l.rect(x + w // 2 + 1, y - alto, 1, alto, C[0])
    f = [w - 4, w - 2, w, w]
    for j, q in enumerate(f):
        l.rect(x + (w - q) // 2, y - alto - 3 + j, q, 1, r[2] if j == 0 else r[1] if j < 3 else r[0])
    l.punto(x + w // 2 - 1, y - alto - 2, C[2])
    l.punto(x + w - 3, y - alto - 1, C[2])
    l.punto(x + 1, y - alto - 1, C[2])


def buho(l, x, y):
    """Búho de 15x20 dormilón."""
    for j, w in enumerate((9, 11, 13, 13, 13, 13, 13, 15, 15, 15, 15, 15, 13, 13, 11, 9)):
        l.rect(x + 7 - w // 2, y + 2 + j, w, 1, A[2])
        l.rect(x + 7 - w // 2, y + 2 + j, 2, 1, A[3])
    l.rect(x + 1, y, 3, 3, A[2])
    l.rect(x + 11, y, 3, 3, A[2])
    for cx in (4, 10):
        l.disco(x + cx, y + 6, 3, C[1])
        l.rect(x + cx - 1, y + 6, 3, 1, X)
    l.rect(x + 7, y + 8, 1, 2, Y[1])
    for j in range(4):
        for i in range(4):
            l.punto(x + 3 + i * 2 + j % 2, y + 11 + j * 2, C[0])
    l.rect(x + 4, y + 18, 2, 1, Y[1])
    l.rect(x + 9, y + 18, 2, 1, Y[1])


def rama(l, pts, w=3):
    l.linea(pts, A[1], w + 1)
    l.linea([(a, b - 1) for a, b in pts], A[3], max(1, w - 1))


class Arbol(Cuarto):
    id = "arbol"
    X = X
    foco = 90
    horizonte = 50
    sol = (122, 12)
    cielos = dict(dia=("8cc8d8", "b0dcd8", "d4ecd0", "f6f4cc"))
    nubes = ((96, 11, 24), (190, 10, 26), (30, 16, 20))
    muro_id = ("escalera", "Trunk shelves & ladder", "Furniture", "piso")
    esquina_id = ("buho", "Owl on a stump", "Decor", "piso")
    ventana_nombre = "Knothole window & log table"
    marco_capas = ((L[3], L[1], A[3]), (A[4], A[3], A[2]), (A[3], A[2], A[1]), (A[4], A[2], A[1]), (A[2], A[1], A[0]))
    marco_borde = A[0]
    nevera_marco = (V[2], A[4])

    def pared(self, l, x, y, w, h):
        """Interior del tronco: vetas verticales onduladas."""
        for py in range(y, y + h):
            for px in range(x, x + w):
                t = 2 * math.pi / 48
                g = math.sin(px * t * 6 + 1.6 * math.sin(py * 2 * math.pi / 40 + px * t)) + 0.5 * math.sin(px * t * 13 + 1)
                g += (trama(px, py) - 0.5) * 0.7
                l.punto(px, py, L[0] if g < -1.05 else L[3] if g > 1.15 else L[1] if g < 0.1 else L[2])

    def zocalo(self, l, x, y, w, h):
        # raíces y musgo
        for py in range(y, y + h):
            for px in range(x, x + w):
                t = 2 * math.pi / 48
                g = math.sin(px * t * 5 + (py - y) * 0.12) + (trama(px, py) - 0.5) * 0.6
                l.punto(px, py, A[1] if g < -0.7 else A[3] if g > 0.65 else A[2])
        for px in range(x, x + w):
            t = 2 * math.pi / 48
            a = 2 + round(1.6 + 1.5 * math.sin(px * t * 3) + math.sin(px * t * 7))
            for j in range(a + 1):
                l.punto(px, y + j, V[3] if j == 0 else V[2] if j < a - 1 else V[1] if j < a else V[0])
        l.rect(x, y + h - 1, w, 1, A[0])

    piso = staticmethod(duela((A[2], A[3], "b88350"), A[1], A[4], 70))

    def techo(self, l, w):
        l.rect(0, 0, w, 11, V[0])
        veta(l, 0, 0, w, 8, (A[0], A[1], A[2]), False, 2, 0.5)
        r = random.Random(6)
        for x in range(w):  # follaje que baja
            a = 7 + round(2.4 * math.sin(x / 7) + 1.8 * math.sin(x / 3.1) + r.random())
            for y in range(4, a + 2):
                l.punto(x, y, V[3] if trama(x, y) < 0.14 else V[2] if y < a - 2 and trama(x, y) < 0.55 else V[1] if y < a else V[0])
        for x in range(14, w, 38):
            l.rect(x, 2, 2, 7, A[3])

    def izquierda(self, l):
        # escala de cuerda que sube
        for x in (5, 21):
            for y in range(8, 118):
                l.rect(x, y, 2, 1, C[0] if y % 4 < 2 else L[0])
        for y in range(20, 116, 13):
            l.rect(3, y, 22, 3, A[3])
            l.rect(3, y, 22, 1, A[4])
            l.rect(3, y + 2, 22, 1, A[1])
        for x, y in ((12, 116), (2, 117)):
            hongo(l, x, y + 1, 9, 5)

    def muro(self, l):
        # hueco del tronco con repisas de rama
        for y in range(11, 118):
            d = 2.2 * math.sin(y / 9) + 1.2 * math.sin(y / 4)
            a, b = round(156 + d), round(243 - 2.0 * math.sin(y / 8 + 1))
            l.rect(a - 3, y, b - a + 6, 1, A[1])
            l.rect(a - 2, y, 2, 1, A[4])
            l.rect(b + 1, y, 1, 1, A[2])
            for x in range(a, b):
                g = math.sin(x * 0.55 + math.sin(y / 11) * 2) + (trama(x, y) - 0.5) * 0.8
                l.punto(x, y, "b48654" if g > 0.8 else "8a5f38" if g < -0.8 else "a07246")
        # guirnalda de bombillos
        for x in range(160, 240):
            y = 15 + round(6 * math.sin((x - 160) / 80 * math.pi))
            l.punto(x, y + 14, A[0])
            if x % 9 == 4:
                l.rect(x, y + 15, 2, 3, Y[2])
                l.punto(x, y + 15, Y[3])
        # casita de pájaros
        l.rect(214, 18, 17, 18, A[0])
        caja(l, 215, 22, 15, 14, (R[0], R[1], R[2]))
        for j in range(7):
            l.rect(222 - j - 2, 15 + j, j * 2 + 5, 1, A[4] if j % 2 else A[3])
        l.disco(222, 28, 3, A[0])
        l.rect(221, 33, 4, 1, A[4])
        # repisa de rama viva
        rama(l, [(157, 59), (185, 58), (215, 58), (243, 58)], 4)
        l.rect(157, 56, 86, 1, A[4])
        l.rect(157, 57, 86, 2, A[3])
        for x in (166, 190, 236):
            follaje(l, x, 61, 4, 2.5, V, x)
        # libros, frascos con luciérnagas y hongos
        for j, y in enumerate((80, 99, 116)):
            l.rect(158, y, 84, 2, A[3])
            l.rect(158, y, 84, 1, A[4])
            l.rect(158, y + 2, 84, 1, A[0])
            r = random.Random(j + 2)
            x = 161
            k = j
            while x < 232:
                t = k % 4
                if t == 0:
                    for q in range(5):
                        h = r.randint(8, 12)
                        c = r.choice((R[1], V[1], Y[0], "4f7a84", C[0], "7a4a6a"))
                        l.rect(x + q * 3, y - h, 3, h, c)
                        l.rect(x + q * 3, y - h + 2, 3, 1, C[1])
                        l.rect(x + q * 3 + 2, y - h, 1, h, A[0])
                    x += 17
                elif t == 1:
                    l.rect(x, y - 11, 9, 11, "a8c8a8")
                    l.rect(x, y - 11, 1, 11, "e4f4d8")
                    l.rect(x + 1, y - 13, 7, 2, A[4])
                    for a, b in ((3, 4), (6, 6), (4, 8)):
                        l.rect(x + a, y - 11 + b, 2, 2, Y[2])
                        l.punto(x + a, y - 11 + b, Y[3])
                    x += 13
                elif t == 2:
                    hongo(l, x, y, 9, 5)
                    hongo(l, x + 7, y, 7, 2, (Y[0], Y[1], Y[2]))
                    x += 17
                else:
                    for q in range(3):  # bellotas
                        l.disco(x + 2 + q * 4, y - 3, 2, "c98a4a")
                        l.rect(x + q * 4, y - 6, 5, 2, A[1])
                    x += 15
                k += 1

    def hueco(self, x, y):
        a = math.atan2(y - 48, x - 113)
        r = 1 + 0.045 * math.sin(3 * a + 0.8) + 0.03 * math.sin(5 * a)
        return ((x - 113) / (32.2 * r)) ** 2 + ((y - 48) / (29.4 * r)) ** 2 <= 1

    def hueco_visita(self, x, y):
        for cx, rx in ((76, 42), (178, 47)):
            a = math.atan2(y - 44, (x - cx) * 0.7)
            r = 1 + 0.04 * math.sin(3 * a + cx) + 0.03 * math.sin(5 * a)
            if ((x - cx) / (rx * r)) ** 2 + ((y - 44.5) / (31 * r)) ** 2 <= 1:
                return True
        return False

    def barrotes(self, l, h):
        for x in range(80, 147):  # lianas en el borde de arriba
            n = (x * 7) % 11
            if n in (2, 5):
                for y in range(18, 26 + (x * 5) % 9):
                    if h[y, x]:
                        l.punto(x, y, V[2] if y % 3 else V[1])

    def sobre_marco(self, l):
        for x, y, r_ in ((82, 24, 6), (145, 22, 6), (150, 70, 4)):
            follaje(l, x, y, r_, r_ * 0.7, V, x)
        hongo(l, 147, 63, 9, 3)

    def mueble(self, l):
        # troncos cortados como mesa
        for y in range(85, 89):
            l.rect(67, y, 92, 1, (A[4], A[3], A[2], A[0])[y - 85])
        for k, x in enumerate((71, 100, 129)):
            w = 26
            l.rect(x, 89, w, 29, A[1])
            for y in range(89, 118):
                for q in range(w):
                    if math.sin(q * 1.3 + y * 0.12 + k) > 0.55:
                        l.punto(x + q, y, A[2])
            l.rect(x, 89, 2, 29, A[3])
            l.disco(x + 13, 103, 10, A[0])
            l.disco(x + 13, 103, 9, L[2])
            for r_ in (7, 5, 3, 1):
                for a in range(40):
                    l.punto(round(x + 13 + r_ * math.cos(a / 6.3)), round(103 + r_ * math.sin(a / 6.3)), L[0] if r_ % 4 == 3 else A[4])
        follaje(l, 98, 116, 7, 3, V, 3)
        follaje(l, 128, 117, 8, 3, V, 4)
        # lámpara de hongo
        l.rect(84, 76, 5, 9, C[1])
        l.rect(84, 76, 2, 9, C[2])
        l.rect(82, 84, 9, 1, V[1])
        for j, w in enumerate((7, 10, 12, 14, 15, 15, 15)):
            l.rect(86 - w // 2, 69 + j, w, 1, "ffe0a0" if j < 5 else "f2b86a")
            l.rect(86 - w // 2, 69 + j, w // 4, 1, "fff4cf")
        for x, y in ((82, 71), (88, 70), (91, 73), (85, 73)):
            l.punto(x, y, C[2])
        # tetera de barro con retoño
        co.planta(l, 104, 85, (P[0], P[1], P[2]), V, 12, "hojas", (Y[1], Y[3]), 9, 5)

    def esquina(self, l):
        # tocón con búho, hongos y musgo
        for y in range(84, 118):
            w = 26 + max(0, (y - 108)) // 2
            l.rect(345 - w // 2, y, w, 1, A[2])
            l.rect(345 - w // 2, y, 3, 1, A[3])
            for q in range(345 - w // 2, 345 + w // 2):
                if math.sin(q * 1.2 + y * 0.1) > 0.6:
                    l.punto(q, y, A[1])
        l.rect(332, 82, 27, 3, L[2])
        l.rect(332, 82, 27, 1, L[3])
        l.rect(338, 83, 14, 1, L[0])
        buho(l, 338, 63)
        for x, w in ((330, 9), (351, 11)):
            hongo(l, x, 118, w, 5)
        follaje(l, 340, 116, 9, 3, V, 5)
        # rama con hojas
        rama(l, [(360, 34), (344, 38), (332, 32)], 3)
        for x, y, r_ in ((334, 28, 7), (347, 33, 6), (356, 28, 7)):
            follaje(l, x, y, r_, r_ * 0.7, V, x)

    def adornos(self, l):
        for x, h in ((252, 10), (328, 14)):  # frascos de luciérnagas
            l.rect(x, 10, 1, h, C[0])
            l.rect(x - 3, 10 + h, 7, 9, "b8d4a0")
            l.rect(x - 3, 10 + h, 1, 9, "e8f8d0")
            l.rect(x - 2, 9 + h, 5, 1, A[4])
            l.rect(x - 1, 13 + h, 2, 2, Y[2])
            l.rect(x + 1, 16 + h, 2, 1, Y[3])

    def tapete(self, l):
        # musgo
        r = random.Random(3)
        for y in range(125, 153):
            t = ((y - 139) / 14.2) ** 2
            if t > 1:
                continue
            a = 92 * math.sqrt(1 - t) + 3 * math.sin(y * 1.7)
            for x in range(round(158 - a), round(158 + a) + 1):
                e = min(x - (158 - a), 158 + a - x)
                v = trama(x, y) + r.random() * 0.25
                l.punto(x, y, V[0] if e < 2 or y > 150 else V[3] if v < 0.16 else V[2] if v < 0.62 else V[1])
        for x, y in ((92, 140), (110, 131), (226, 133), (216, 147), (134, 148), (150, 130), (236, 142)):
            l.estrella(x, y, C[2], Y[1])
        cojin(l, (R[0], R[1], R[2], X))

    # --- el bosque desde arriba
    def lejos(self, l, luces):
        r = ("8fb8a0", "a4cbab", "bcdcb8", "d4eac4")
        for x in range(-6, 268, 13):
            pa.copa(l, x, 41 + (x * 3) % 6, 9, r, x)
        l.rect(0, 48, 260, 26, r[0])

    def _casita(self, l, x, y, luces, techo=R):
        l.rect(x - 2, y + 10, 21, 2, A[2])
        l.rect(x - 2, y + 10, 21, 1, A[4])
        l.rect(x, y, 16, 10, A[4])
        for q in range(x, x + 16, 3):
            l.rect(q, y, 1, 10, A[3])
        for j in range(7):
            l.rect(x + 8 - j - 3, y - 7 + j, j * 2 + 6, 1, techo[1] if j % 2 else techo[2])
        l.rect(x + 3, y + 3, 3, 3, A[0])
        l.rect(x + 9, y + 3, 4, 7, A[1])
        luces.append((x + 3, y + 3, 3, 3, 0))
        luces.append((x + 10, y + 4, 2, 6, 0.1))

    def medio(self, l, luces):
        r = ("3f7048", "5a8f50", "80b05e", "b0d07a")
        for x in range(-8, 270, 17):
            pa.copa(l, x, 56 + (x * 5) % 7, 11, r, x + 1)
        l.rect(0, 64, 260, 10, r[0])
        for x, w in ((104, 6), (166, 7), (48, 7), (214, 6)):
            for y in range(20, 74):
                q = w + (y > 64) * 2
                l.rect(x - q // 2, y, q, 1, A[2])
                l.rect(x - q // 2, y, 2, 1, A[4])
                l.rect(x - q // 2 + q - 1, y, 1, 1, A[0])
        # puentes colgantes
        for a, b in ((48, 104), (104, 166), (166, 214)):
            for x in range(a, b):
                t = (x - a) / (b - a)
                y = 45 + round(6 * math.sin(t * math.pi))
                l.rect(x, y, 1, 2, A[4] if x % 3 else A[1])
                l.punto(x, y - 5, C[0])
                if x % 6 == 0:
                    l.rect(x, y - 5, 1, 5, C[0])
        self._casita(l, 96, 33, luces)
        self._casita(l, 158, 32, luces, (V[0], "5f8f9a", "8cc0c4"))
        self._casita(l, 40, 32, luces, Y)
        self._casita(l, 206, 33, luces)
        for x, y in ((104, 17), (166, 16), (48, 17), (214, 17)):
            pa.copa(l, x, y, 11, r, x, None, None, 1.3)
            pa.copa(l, x - 9, y + 5, 7, r, x + 2)
            pa.copa(l, x + 10, y + 4, 7, r, x + 3)

    def cerca(self, l, luces):
        r = ("2f5a38", "47783e", "6a9c4a", "98c25e")
        for x in range(-4, 266, 12):
            pa.copa(l, x, 74, 6 + (x * 3) % 3, r, x)
        for x in (92, 134, 172, 60, 200, 22, 240):
            l.estrella(x, 69, C[2], Y[1])

    def porche(self):
        def techo(l, c):
            veta(l, 0, 0, 260, 6, (A[0], A[1], A[2]), False, 2, 0.5)
            r = random.Random(9)
            for x in range(260):
                a = 7 + round(1.7 * math.sin(x / 6) + 1.4 * math.sin(x / 2.7) + r.random())
                for y in range(2, a):
                    l.punto(x, y, V[3] if trama(x, y) < 0.16 else V[2] if trama(x, y) < 0.6 else V[1])
                l.punto(x, a, V[0])
                l.punto(x, a + 1, X)

        def ojo(l, x, y):
            l.disco(x + 10, y + 18, 6, X)
            l.disco(x + 10, y + 18, 5, Y[1])
            l.disco(x + 9, y + 17, 3, Y[2])
            l.rect(x + 10, y + 13, 1, 11, A[1])
            l.rect(x + 5, y + 18, 11, 1, A[1])
            hongo(l, x + 1, y + 61, 7, 3)

        def objeto(l, c):
            t = Lienzo(36, 44)
            for y in range(24, 42):
                t.rect(6, y, 24, 1, A[2])
                t.rect(6, y, 3, 1, A[3])
            t.rect(6, 22, 24, 3, L[2])
            t.rect(12, 23, 12, 1, L[0])
            buho(t, 10, 3)
            t.contorno(X)
            hongo(t, 2, 42, 9, 4)
            l.pegar(t, 221, 68)

        return dict(
            borde=X, pared=L, piso=A, madera=A, poste=(A[1], A[2], A[4]), banca=(A[0], A[1], A[2], A[3], A[4]),
            jardinera=(A[1], A[2], A[4]), cortina=(V[0], V[1], V[2]), hojas=V[:3], flores=(Y[1], C[2], R[2]),
            tapete=(V[2], V[0], Y[2]), farol=co.farol_colgante(X, (R[0], R[1], R[2]), (5, 9, 11, 13, 13), 14, (2, 4)),
            cubierta=techo, hoja=co.puerta(X, (A[1], A[2], A[4]), None, Y[1], None, tablas=True, detalle=ojo),
            baranda=co.baranda(X, (L[0], C[0], C[1]), 7, 2, "cuerda", (A[1], A[2], A[4])), objeto=objeto,
        )

    def visita(self, l):
        for y, c in ((78, A[4]), (79, A[3]), (80, A[2]), (81, A[0])):
            l.rect(22, y, 216, 1, c)
        for x0 in (4, 243):
            for y in (34, 56):
                l.rect(x0 - 2, y, 18, 2, A[3])
                l.rect(x0 - 2, y, 18, 1, A[4])
                hongo(l, x0, y, 9, 4) if (y + x0) % 4 else l.rect(x0 + 2, y - 9, 8, 9, "b8d4a0")
                if not (y + x0) % 4:
                    l.rect(x0 + 5, y - 5, 2, 2, Y[2])
        follaje(l, 126, 14, 14, 8, V, 4)
        follaje(l, 30, 14, 10, 7, V, 5)
        follaje(l, 230, 13, 11, 7, V, 6)
        buho(l, 118, 59)
        hongo(l, 50, 78, 11, 6)
        hongo(l, 60, 78, 7, 3, (Y[0], Y[1], Y[2]))
        hongo(l, 204, 78, 9, 5)

    def objetos(self):
        def nev(l):
            # tronco hueco con puerta redondeada
            for y in range(2, 78):
                for x in range(3, 27):
                    if math.sin(x * 1.3 + math.sin(y / 8) * 1.5) > 0.72 and l.hay(x, y):
                        l.punto(x, y, A[1])
            l.disco(14, 14, 8, X)
            l.disco(14, 14, 7, L[2])
            for q in (5, 3, 1):
                for a in range(36):
                    l.punto(round(14 + q * math.cos(a / 5.7)), round(14 + q * math.sin(a / 5.7)), L[0])
            l.rect(20, 40, 4, 9, X)
            l.rect(21, 41, 2, 7, A[4])
            for j, w in enumerate((3, 5, 7, 7, 5, 3)):  # hoja tallada
                l.rect(11 - w // 2, 50 + j, w, 1, V[2])
            l.rect(11, 49, 1, 9, V[0])
            for x in range(1, 29):
                h = 2 + (x * 5) % 4
                l.rect(x, 1, 1, h, V[2] if x % 3 else V[3])
                l.punto(x, 1 + h, V[0])
            hongo(l, 2, 72, 9, 3)

        def tronco(l):
            l.rect(1, 37, 59, 14, X)
            for y in range(38, 50):
                for x in range(2, 59):
                    g = math.sin(y * 1.4 + math.sin(x / 9) * 1.4)
                    l.punto(x, y, A[4] if y == 38 else A[1] if g < -0.6 else A[3] if g > 0.7 else A[2])
            for cx in (7, 53):
                l.disco(cx, 44, 6, X)
                l.disco(cx, 44, 5, L[2])
                l.disco(cx, 44, 3, L[0])
                l.disco(cx, 44, 2, L[3])
            for x in (12, 43):
                l.rect(x, 50, 6, 3, X)
            follaje(l, 30, 38, 7, 2, V, 4)

        def ant(l):
            l.linea([(27, 7), (20, 2), (15, 3)], X, 2)
            l.linea([(33, 7), (40, 1), (46, 3)], X, 2)
            for x, y in ((15, 2), (21, 1), (40, 1), (46, 2)):
                l.rect(x - 1, y - 1, 4, 3, V[2])
                l.punto(x, y - 1, V[3])

        def mesa(l):
            ob.libro(l, 5, 6, V[1], X=X)
            l.disco(47, 3, 3, X)
            l.rect(44, 3, 7, 3, "c98a4a")
            l.rect(43, 1, 9, 2, A[1])
            l.rect(47, 0, 1, 1, A[1])

        def flor(l, on):
            for x in (3, 7, 13, 17):
                l.rect(x, 26, 2, 3, X)
                l.rect(x, 26, 1, 2, (Y[1] if on else V[2]))

        f, fa = ob.lampara(X, V[1], ("f0a83c", "ffd46a", "fff2b8"), (V[0], V[1], V[2]), (3, 5, 7, 9, 13, 15, 17, 17, 19, 19), 15, (V[0], V[1], V[3]), None, True, flor)
        return dict(
            heladera=ob.nevera(X, (A[1], A[2], A[3]), O_LATON, corte=0, redonda=6, manija="", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(V[0], V[1], V[3]), antena=False, mueble=tronco, redonda=4, marco=A[0], detalle=ant, perilla=(R[0], R[1], R[3])),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "tambor"),
            balde=ob.balde(X, (A[1], A[3], A[4]), "cesta", [(3, 3, 6, 5, V[2]), (9, 4, 7, 4, R[1])], asa=True),
            radio=ob.tocadiscos(X, (A[1], A[2], A[4]), True, sello=V[2], metal=O_LATON),
            radio_apagada=ob.tocadiscos(X, (A[1], A[2], A[4]), False, sello=V[2], metal=O_LATON),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), ("d8c090", "f0deb0"), ("5a9488", "8cc0a8"), "mapa", (V[0], V[1], V[2]), detalle=lambda l: [follaje(l, x, y, 6, 3.5, V, x) for x, y in ((6, 4), (56, 48), (55, 4))]),
            calendario=ob.calendario(X, (V[0], V[1], V[2]), (C[0], C[2]), O_LATON, "cuerda", lambda l: l.rect(7, 5, 3, 3, R[1])),
            botiquin=ob.botiquin(X, (A[1], A[2], A[4]), (L[0], L[2], L[3]), cruz=R[1], placa=C[2], tipo="doble"),
            camara=ob.camara(X, (V[0], V[1], V[2]), (A[1], A[3], A[4]), "caja"),
            reloj=ob.reloj(X, (A[1], A[3], A[4]), (L[3], C[2]), A[1], R[1], "redondo"),
        )


O_LATON = Y[:3]
CUARTO = Arbol
