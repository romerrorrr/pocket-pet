"""Tayrona beach cabin: caña, palma y hamaca, con las piedras redondas y la selva junto al mar."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "2a1c14"
L = ("cda868", "dfc084", "ead19c", "f5e4bc")  # caña
A = ("5a3a22", "80562f", "a87842", "cba062", "e8c88c")  # madera de playa
T = ("16606a", "249094", "4cbab4", "9ae0d4")  # turquesa
H = ("a82a5a", "e0487a", "f884a4", "ffd0dc")  # cayena
V = ("2a5e3c", "438748", "74b452", "b6dc74")  # selva
C = ("d8cbb0", "f2e9d4", "fffaf0")
Y = ("c07a1e", "f0a838", "ffd772")
P = ("8c8478", "aaa294", "c6beb0", "e0dacc")


def pajaro(l, x, y, r=("c23a34", "e8604a", "f8a070")):
    """Guacamaya de 12x20."""
    for j, w in enumerate((5, 6, 6, 6, 7, 8, 8, 8, 7, 6, 5, 4)):
        l.rect(x + 3 - (j < 3), y + j, w, 1, r[1])
        l.punto(x + 3 - (j < 3), y + j, r[2])
    l.rect(x + 2, y + 1, 3, 3, C[2])
    l.punto(x + 3, y + 2, X)
    l.rect(x, y + 2, 2, 3, X)
    l.punto(x + 1, y + 2, C[0])
    for j in range(7):
        l.rect(x + 7, y + 4 + j, 4 - j // 3, 1, (Y[1], Y[1], "3f8a5a", T[1], T[1], "2f5ab0", "2f5ab0")[j])
    for j in range(8):
        l.rect(x + 6 + j // 3, y + 11 + j, 2, 1, ("e8604a", "2f5ab0")[j % 2])


def concha(l, x, y, c=H):
    for j, w in enumerate((3, 5, 7, 7, 5)):
        for i in range(w):
            l.punto(x + 3 - w // 2 + i, y + j, c[3] if i % 2 else c[2])


class Tayrona(Cuarto):
    id = "tayrona"
    X = X
    foco = 92
    horizonte = 44
    sol = (148, 13)
    cielos = dict(dia=("58b4dc", "8cd0e6", "bfe8ea", "f4f4dc"))
    nubes = ((98, 12, 28), (136, 21, 26), (24, 14, 30), (206, 11, 30))
    muro_id = ("hamaca", "Hammock & driftwood", "Furniture", "piso")
    esquina_id = ("tabla", "Surfboard & palm", "Decor", "piso")
    ventana_nombre = "Open hatch & driftwood bar"
    marco_capas = ((A[4], A[3], A[2]), (A[3], A[2], A[1]), (A[4], A[3], A[1]), (A[2], A[1], A[0]))
    marco_borde = A[0]
    nevera_marco = (T[2], A[3])

    def pared(self, l, x, y, w, h):
        """Cañas verticales amarradas."""
        for px in range(x, x + w):
            q = px % 6
            for py in range(y, y + h):
                c = (L[0], L[2], L[3], L[2], L[1], L[1])[q]
                if (py - y + (px // 6 % 4) * 9) % 20 == 0 and q:
                    c = L[0]
                elif trama(px, py) < 0.12 and q in (2, 3):
                    c = L[1]
                l.punto(px, py, c)
        for yy in range(y + 14, y + h - 2, 40):
            l.rect(x, yy, w, 2, A[3])
            l.rect(x, yy + 1, w, 1, A[2])

    def zocalo(self, l, x, y, w, h):
        duelas_h((T[1], T[2], T[2]), 7, T[0], T[3], 48)(l, x, y + 3, w, h - 5)
        for q in range(x - x % 48, x + w, 48):  # pintura gastada por la sal
            for a, b, t in ((5, 8, 6), (22, 14, 9), (36, 6, 5), (40, 17, 5)):
                if q + a >= x and q + a + t <= x + w and b < h - 3:
                    l.rect(q + a, y + b, t, 1, A[4])
                    l.rect(q + a + 1, y + b + 1, t - 3, 1, A[4])
        for k, c in enumerate((A[4], A[3], A[0])):
            l.rect(x, y + k, w, 1, c)
        l.rect(x, y + h - 2, w, 1, A[2])
        l.rect(x, y + h - 1, w, 1, A[0])

    piso = staticmethod(duela(("c4a478", "d8bb8c", "e6cda2"), "9c7c54", "ecd8b2", 66))

    def techo(self, l, w):
        q = random.Random(5)
        veta(l, 0, 0, w, 10, ("8a6a34", "b08c48", "d0ae66"), True, 3, 0.7)
        l.rect(0, 3, w, 2, A[1])
        l.rect(0, 3, w, 1, A[3])
        for x in range(w):
            a = 9 + q.randint(0, 4)
            l.rect(x, 5, 1, a - 5, ("b08c48", "d0ae66", "9a783c")[x % 3])
            l.punto(x, a, "7a5a2c")
        for x in range(10, w, 58):
            caja(l, x, 0, 9, 9, (A[0], A[2], A[4]))
            for k in range(2, 8, 2):
                l.rect(x, k, 9, 1, C[0])

    def izquierda(self, l):
        # snorkel, aletas y toalla
        l.rect(2, 30, 24, 3, A[2])
        l.rect(2, 30, 24, 1, A[4])
        for x, c in ((3, H), (15, T)):
            for j in range(26):
                w = 7 if j < 12 else 9
                l.rect(x + 4 - w // 2, 33 + j, w, 1, c[1])
                l.punto(x + 4 - w // 2, 33 + j, c[2])
            for i in range(3):
                l.rect(x + 1 + i * 3, 46, 1, 12, c[0])
        l.rect(4, 78, 18, 9, X)
        l.rect(5, 79, 16, 7, T[3])
        l.rect(12, 79, 2, 7, X)

    def muro(self, l):
        # estera, repisa de madera de mar y la hamaca
        for y in range(12, 118):
            for x in range(156, 244):
                k = ((x // 4) + (y // 3)) % 2
                l.punto(x, y, ("e4c892", "d2b276")[k] if (x % 4 and y % 3) else "c09c60")
        for x in (154, 243):
            for y in range(11, 118):
                l.rect(x, y, 4, 1, A[2])
                l.punto(x, y, A[4])
                l.punto(x + 3, y, A[1])
                if y % 26 == 9:
                    l.rect(x, y, 4, 1, C[0])
        l.rect(152, 11, 97, 3, A[3])
        l.rect(152, 11, 97, 1, A[4])
        l.rect(152, 13, 97, 1, A[1])
        # estrella de mar y conchas en la pared
        for a in range(5):
            t = a * 2 * math.pi / 5 - math.pi / 2
            l.linea([(224, 30), (224 + 9 * math.cos(t), 30 + 9 * math.sin(t))], Y[1], 3)
            l.linea([(224, 30), (224 + 7 * math.cos(t), 30 + 7 * math.sin(t))], Y[2], 1)
        concha(l, 192, 43)
        concha(l, 203, 45, (Y[0], Y[1], Y[2], C[2]))
        co.repisa(l, 157, 56, 86, (A[0], A[3], A[4]), False)
        # hamaca de franjas
        F = (H[1], C[2], Y[1], T[1], C[2], H[2], T[2], Y[2])
        for x in range(158, 242):
            t = (x - 158) / 83
            y0 = 68 + round(30 * math.sin(math.pi * t) ** 0.8)
            for j in range(15):
                l.punto(x, y0 + j, F[(j + 0) // 2 % 8])
            l.punto(x, y0, C[1])
            if x % 3 == 0:
                l.rect(x, y0 + 15, 1, 3 + (x % 2), C[1])
        for x, s in ((157, 1), (242, -1)):
            l.linea([(x, 62), (x + s * 3, 70)], C[0], 1)
            l.linea([(x, 62), (x + s * 3, 80)], C[0], 1)
        # chanclas y coco
        l.disco(164, 113, 4, A[1])
        l.punto(163, 111, A[0])
        l.punto(165, 111, A[0])
        for x in (232, 238):
            l.rect(x, 114, 4, 3, T[1])
            l.rect(x + 1, 113, 2, 1, H[1])

    def hueco(self, x, y):
        # abertura ancha de techo inclinado
        return y >= 18 + abs(x - 113) * 0.2

    def hueco_visita(self, x, y):
        return y >= 12 + abs((x - 32) % 98 - 48) * 0.16 and (x - 32) % 98 < 96

    def barrotes(self, l, h):
        q = random.Random(4)
        for x in range(80, 147):  # flecos de palma
            t = 18 + int(abs(x - 113) * 0.2)
            for y in range(t, t + 4 + q.randint(0, 5)):
                if y < 79 and h[y, x]:
                    l.punto(x, y, ("b08c48", "d0ae66", "8a6a34")[(x + y // 3) % 3])
        l.linea([(140, 78), (131, 56)], A[3], 2)

    def barrotes_visita(self, l, h):
        q = random.Random(4)
        for x in range(32, 228):
            t = 12 + int(abs((x - 32) % 98 - 48) * 0.16)
            for y in range(t, t + 4 + q.randint(0, 5)):
                if h[y, x]:
                    l.punto(x, y, ("b08c48", "d0ae66", "8a6a34")[(x + y // 3) % 3])

    def mueble(self, l):
        # barra de tablas de naufragio
        l.rect(66, 85, 94, 4, A[0])
        caja(l, 66, 85, 94, 3, (A[1], A[3], A[4]))
        for k, x in enumerate(range(70, 156, 9)):
            c = ((A[1], A[2], A[3]), (T[1], T[2], T[3]), (A[2], A[3], A[4]), (C[0], C[1], C[2]), (H[1], H[2], H[3]))[(k * 2) % 5]
            veta(l, x, 89, 8, 27, c, True, k, 0.3)
            l.rect(x, 89, 1, 27, c[2])
            l.rect(x + 8, 89, 1, 27, A[0])
            l.punto(x + 3, 92, A[0])
            l.punto(x + 3, 112, A[0])
        l.rect(70, 100, 86, 3, A[2])
        l.rect(70, 100, 86, 1, A[4])
        l.rect(70, 115, 86, 3, A[0])
        # lámpara de coral, piña y coco con pitillo
        co.velador(l, ("f0c890", "ffe4ba", "fff6e2"), (H[0], H[1], H[2]), 6, (9, 10, 11, 12, 13, 14, 15), H[1], 85)
        for j, w in enumerate((5, 7, 8, 8, 8, 8, 7, 5)):
            for i in range(w):
                l.punto(103 - w // 2 + i, 77 + j, Y[0] if (i + j) % 3 == 0 else Y[1] if i > w // 3 else Y[2])
        mata(l, 103, 77, ((-4, -6), (-2, -9), (0, -11), (2, -8), (4, -6), (-3, -3), (3, -3)), V[1:])
        l.disco(112, 81, 3, A[1])
        l.rect(109, 78, 7, 1, C[2])
        l.linea([(113, 78), (116, 72)], H[1], 1)

    def esquina(self, l):
        # tabla de surf con una guacamaya posada y una palma
        for y in range(22, 118):
            t = (y - 22) / 96
            a = round(10 * math.sin(math.pi * min(0.97, 0.06 + t * 0.92)) ** 0.55)
            for i in range(-a, a + 1):
                x = 346 + i
                c = C[2] if i < -a * 0.5 else C[1]
                if abs(i) < 2:
                    c = T[1]
                elif 50 < y < 58 or 62 < y < 66:
                    c = H[1] if y < 58 else Y[1]
                elif i > a * 0.7:
                    c = C[0]
                l.punto(x, y, c)
        l.rect(331, 80, 4, 38, A[1])
        l.rect(331, 80, 1, 38, A[3])
        l.rect(326, 80, 14, 3, A[2])
        l.rect(326, 80, 14, 1, A[4])
        pajaro(l, 326, 63)
        co.planta(l, 320, 118, (A[1], A[2], A[4]), V, 20, "hojas", (H[1], Y[2]), 12, 9)

    def adornos(self, l):
        l.rect(332, 12, 1, 5, C[0])  # móvil de conchas
        l.rect(326, 17, 13, 1, A[2])
        for k, x in enumerate((327, 332, 337)):
            l.rect(x, 18, 1, 6 + k % 2 * 5, C[0])
            concha(l, x - 3, 24 + k % 2 * 5, (H, (T[0], T[1], T[2], T[3]), H)[k])
        motas(l, 10, 124, 340, 32, ["fff4d6", "b8956a"], 60, 3)

    def tapete(self, l):
        # estera de iraca en óvalo
        tapete_ovalo(l, (H[1], C[1], "dcb878", T[1], C[1], "dcb878", H[2]), A[0], 158, 139, 92, 13)
        for a in range(90):
            t = a / 14.3
            x, y = round(158 + 72 * math.cos(t)), round(139 + 9.8 * math.sin(t))
            if a % 3 == 0:
                l.rect(x, y, 2, 1, T[2])
        cojin(l, (T[0], T[1], T[2], X))

    # --- la playa
    def lejos(self, l, luces):
        pa.cerros(l, 30, 5, "8fc0b4", 30, 0.6, 2, "a8d0bc")
        for x in range(260):
            a = 33 + round(4 * math.sin(x / 22 + 2) + 1.5 * math.sin(x / 6))
            for y in range(a, 48):
                l.punto(x, y, "6fae88" if trama(x, y) < 0.6 else "82bc90")
        pa.agua(l, 45, 64, ("2f9fb4", "4cc0c4", "92e2d8", "f0fffa"), 6, 100)
        for x in range(260):
            for y in range(56, 66):
                if trama(x, y) < (y - 55) / 9:
                    l.punto(x, y, "92e2d8")

    def _roca(self, l, x, y, rx, ry, sem):
        q = random.Random(sem)
        for j in range(-ry, ry + 1):
            for i in range(-rx, rx + 1):
                if (i / rx) ** 2 + (j / ry) ** 2 <= 1.03:
                    v = i / rx * 0.55 + j / ry * 0.85 + (trama(x + i, y + j) - 0.5) * 0.35
                    l.punto(x + i, y + j, P[3] if v < -0.6 else P[2] if v < -0.05 else P[1] if v < 0.55 else P[0])
        for _ in range(rx // 2):
            l.punto(x + q.randint(-rx // 2, rx // 2), y + q.randint(-ry // 2, ry // 2), P[0])
        for i in range(-rx, rx + 1):
            if i % 3:
                l.punto(x + i, y + ry, "f0fffa")

    def medio(self, l, luces):
        for x, y, rx, ry in ((104, 52, 13, 10), (92, 57, 9, 6), (122, 57, 7, 5), (180, 53, 14, 10), (198, 58, 9, 6), (60, 54, 11, 8), (228, 55, 12, 8), (24, 56, 13, 8)):
            self._roca(l, x, y, rx, ry, x)
        # orilla y arena
        for x in range(260):
            a = 63 + round(1.6 * math.sin(x / 15) + math.sin(x / 6))
            l.rect(x, a, 1, 74 - a, "f4e2b4")
            l.punto(x, a, "fffdf4")
            l.punto(x, a + 1, "dcc48c")
            for y in range(a + 2, 74):
                if trama(x, y) < 0.12:
                    l.punto(x, y, "e2ca92")
        # maloca lejana
        l.rect(150, 58, 14, 7, A[2])
        for x in range(150, 164, 3):
            l.rect(x, 58, 1, 7, A[1])
        for j in range(8):
            l.rect(157 - j - 1, 50 + j, j * 2 + 3, 1, ("b08c48", "d0ae66")[j % 2])
        l.rect(155, 60, 4, 5, A[0])
        luces.append((155, 60, 4, 5, 0))

    def cerca(self, l, luces):
        for x, b, a, s in ((100, 73, 44, 9), (162, 73, 47, -9), (66, 73, 40, -7), (44, 74, 46, 7), (206, 73, 44, 8), (236, 74, 40, -8), (10, 74, 40, 6)):
            pa.palmera(l, x, b, a, V[:3], ("7a5a3c", "ac8658"), s, x, A[1])
        for x in (92, 170, 56, 214, 246, 2):
            pa.arbusto(l, x, 73, 14, V[:3], x, H[1])

    def porche(self):
        def pez(l, x, y):
            for a in (6, 13):
                l.rect(x + a, y + 1, 1, 60, T[0])
            for j, w in enumerate((5, 9, 11, 11, 9, 5)):
                l.rect(x + 9 - w // 2, y + 15 + j, w, 1, Y[1] if j > 1 else Y[2])
            for j in range(6):
                l.rect(x + 14 + abs(j - 2) // 2, y + 15 + j, 3, 1, H[1])
            l.punto(x + 6, y + 17, X)
            concha(l, x + 6, y + 40)

        def tabla(l, c):
            t = Lienzo(40, 72)
            for y in range(4, 68):
                a = round(7 * math.sin(math.pi * min(0.97, 0.06 + (y - 4) / 64 * 0.92)) ** 0.55)
                for i in range(-a, a + 1):
                    t.punto(20 + i, y, T[1] if abs(i) < 1 else H[1] if 24 < y < 31 else Y[1] if 33 < y < 37 else C[2] if i < 0 else C[1])
            t.contorno(X)
            l.pegar(t, 226, 39)
            l.rect(223, 100, 13, 10, X)
            caja(l, 224, 101, 11, 8, (A[1], A[2], A[4]))
            l.disco(228, 98, 3, A[1])
            l.disco(228, 97, 1, C[2])

        return dict(
            borde=X, pared=L, piso=("9c7c54", "c4a478", "d8bb8c", "e6cda2", "ecd8b2"), madera=A, poste=(A[1], A[2], A[4]), banca=A,
            jardinera=(T[0], T[1], T[2]), cortina=(C[0], C[1], C[2]), hojas=V[:3], flores=(H[1], H[2], Y[1]), tapete=(T[1], C[1], H[1]),
            farol=co.farol_colgante(X, ("8a6a34", "b08c48", "d0ae66"), (5, 7, 9, 11, 11, 9, 7), 13, (2, 6)),
            cubierta=co.techo_paja(X, ("8a6a34", "b08c48", "d0ae66")), hoja=co.puerta(X, (T[0], T[1], T[2]), None, Y[1], None, detalle=pez),
            baranda=co.baranda(X, (L[0], C[0], C[2]), 7, 2, "cuerda", (A[1], A[2], A[4])), objeto=tabla,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        for k, x0 in enumerate((3, 243)):
            l.rect(x0 - 1, 14, 16, 2, A[2])
            for j in range(40):
                l.rect(x0, 16 + j, 14, 1, ((H[1], C[2], Y[1]), (T[1], C[2], T[2]))[k][(j // 4) % 3])
            for i in range(0, 14, 2):
                l.rect(x0 + i, 56, 1, 3, C[1])
        concha(l, 44, 73)
        concha(l, 53, 73, (Y[0], Y[1], Y[2], C[2]))
        l.disco(206, 74, 4, A[1])
        l.rect(202, 70, 9, 1, C[2])
        l.linea([(207, 70), (211, 63)], H[1], 1)
        for x in (126, 128):
            l.rect(x, 9, 6, 69, A[2])
        l.rect(126, 9, 1, 69, A[4])
        l.rect(133, 9, 1, 69, A[1])

    def objetos(self):
        def nev(l):
            # nevera de playa pintada
            for k, c in enumerate((Y[1], H[1])):
                for x in range(1, 29):
                    l.punto(x, 58 + k * 4 + round(1.2 * math.sin(x / 2.5)), c)
                    l.punto(x, 59 + k * 4 + round(1.2 * math.sin(x / 2.5)), c)
            l.disco(12, 14, 5, Y[1])
            l.disco(11, 13, 3, Y[2])
            l.linea([(11, 54), (13, 42)], A[1], 2)
            for a, b in ((-7, 2), (7, 3), (-5, -3), (6, -3), (0, -5)):
                l.linea([(13, 41), (13 + a, 41 + b)], V[1 if b > 0 else 2], 2)
            concha(l, 18, 48)

        def guacal(l):
            ob.cajon_madera(X, (A[1], A[2], A[4]), "MANGO", A[0])(l)

        def mesa(l):
            l.disco(12, 3, 3, X)
            l.disco(12, 3, 3, A[1])
            l.rect(9, 1, 7, 1, C[2])
            l.linea([(13, 1), (15, 0)], H[1], 1)
            l.rect(24, 4, 15, 3, X)
            l.rect(25, 5, 13, 1, T[1])
            for k, c in enumerate((Y[1], H[1], V[2], Y[2])):
                l.rect(26 + k * 3, 3, 3, 2, c)
            concha(l, 46, 2)

        def fl(l, on):
            for x in range(3, 18, 2):
                l.rect(x, 27, 1, 2 + x % 3, "b08c48")

        f, fa = ob.lampara(X, C[0], ("d89a3e", "ffcf74", "fff0b8"), ("8a6a34", "b08c48", "d0ae66"), (3, 7, 11, 15, 17, 19, 19, 19, 17, 15, 11), 15, None, None, False, lambda l, on: [l.rect(2, y, 17, 1, "a87a34" if on else "8a6a34") for y in (18, 21, 24)])
        return dict(
            heladera=ob.nevera(X, (T[1], T[2], T[3]), ("9a9484", "d8d2c0", "fffaf0"), corte=26, redonda=3, pie=A[1], detalle=nev),
            tele=ob.tele(X, (A[1], A[3], A[4]), mando=(T[0], T[1], T[2]), mueble=guacal, redonda=1, marco=A[0], antena=A[2], perilla=(H[0], H[1], H[3])),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "abierta"),
            balde=ob.balde(X, ("a88448", "cfac68", "ecd094"), "cesta", [(3, 3, 6, 4, T[2]), (9, 2, 7, 5, H[2])], asa=True, banda=(H[0], H[1], H[2])),
            radio=ob.tocadiscos(X, (Y[0], Y[1], Y[2]), True, tipo="radio", metal=(C[0], C[1], C[2])),
            radio_apagada=ob.tocadiscos(X, (Y[0], Y[1], Y[2]), False, tipo="radio", metal=(C[0], C[1], C[2])),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[3], A[4]), ("e4d0a0", "fbf0d0"), (T[1], T[2]), "mapa", ("b08c48", "d0ae66", "e8cc88"), detalle=lambda l: [concha(l, 2, 2), concha(l, 54, 46, (Y[0], Y[1], Y[2], C[2])), l.disco(57, 6, 2, H[1])]),
            calendario=ob.calendario(X, (H[0], H[1], H[2]), (C[0], C[2]), Y, "cuerda", lambda l: l.disco(8, 6, 1, Y[2])),
            botiquin=ob.botiquin(X, (T[0], T[1], T[2]), cruz=H[1], placa=C[2], tipo="maletin", metal=Y[1]),
            camara=ob.camara(X, (Y[0], Y[1], Y[2]), (T[0], T[1], T[3]), "telemetro"),
            reloj=ob.reloj(X, (A[1], A[3], A[4]), (C[1], C[2]), A[0], H[1], "redondo"),
        )


CUARTO = Tayrona
