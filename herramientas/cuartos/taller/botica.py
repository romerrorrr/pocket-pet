"""Herb apothecary: cajoncitos de palo de rosa hasta el techo, marfil y jade. Huertas en terrazas afuera."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "24130f"
L = ("d8c8a4", "ebdfc0", "f3e9d0", "faf4e2")  # marfil
A = ("4c1f1a", "74332a", "96483a", "b5644e", "d58d70")  # palo de rosa
J = ("2c5a50", "43806f", "6fae97", "a8d8c0")  # jade
C = ("d6cbb2", "f0e8d4", "fdf9ec")
O = ("83581f", "c6953c", "f0d080")
V = ("42603a", "66894c", "95b465")
Z = ("4a6c9c", "8fb0d4")


def manojo(l, x, y, r=V, alto=12, flor=None, ancho=7, sem=1):
    """Hierbas colgadas boca abajo."""
    q = random.Random(sem)
    l.rect(x, y, 1, 3, C[0])
    l.rect(x - 1, y + 3, 3, 2, A[3])
    for k in range(ancho):
        a = (k - ancho // 2)
        h = alto - abs(a) - q.randint(0, 2)
        for j in range(h):
            px = x + round(a * min(1, j / 5))
            l.punto(px, y + 5 + j, r[(j + k) % 3])
        if flor:
            l.punto(x + a, y + 5 + h, flor)
            l.punto(x + a, y + 4 + h, flor)


def tarro(l, cx, base, w=8, h=9, tipo=0):
    f = [w - 3, w - 3] + [w] * (h - 4) + [w - 1, w - 2]
    r = ((Z[1], C[2], C[2]), (J[0], J[1], J[3]), ("8a5a34", "b27a48", "dba872"))[tipo % 3]
    perfil(l, cx, base - h, f, (C[0], C[1], C[2]) if tipo % 3 == 0 else r)
    l.rect(cx - 1, base - h - 1, 3, 1, r[0] if tipo % 3 else Z[0])
    l.rect(cx - w // 2 + 1, base - h + 4, w - 2, 3, ("d04a38", C[1], C[1])[tipo % 3] if tipo % 3 else Z[0])
    if tipo % 3 == 0:
        l.rect(cx - w // 2 + 2, base - h + 5, w - 4, 1, C[2])


class Botica(Cuarto):
    id = "botica"
    X = X
    foco = 94
    horizonte = 44
    sol = (110, 14)
    cielos = dict(dia=("9cc0cc", "bcd6d6", "d8e6dc", "f2efdc"))
    nubes = ((92, 24, 30), (138, 31, 34), (24, 28, 34), (196, 27, 34))
    muro_id = ("cajones", "Hundred-drawer chest", "Furniture", "piso")
    esquina_id = ("fogon", "Tea stove & herbs", "Furniture", "piso")
    ventana_nombre = "Clover window & counter"
    marco_capas = ((A[4], A[3], A[2]), (A[3], A[2], A[1]), (C[2], C[1], C[0]), (A[4], A[2], A[1]), (A[2], A[1], A[0]))
    marco_borde = A[0]
    nevera_marco = (J[2], A[3])
    pared = staticmethod(pintada(L, 8))
    zocalo = staticmethod(
        con_moldura(
            azulejos(J[1], J[0], lambda i, j, k: J[3] if (i, j) in ((4, 2), (4, 6), (2, 4), (6, 4)) else J[2] if (i, j) in ((4, 4), (3, 3), (5, 5), (3, 5), (5, 3)) or i == 1 and j == 0 else None, 8),
            (A[4], A[2], A[0]),
            (A[2], A[1], A[0]),
        )
    )

    def piso(self, l, x, y, w, h, plano=False):
        def rombo(l, cx, cy, k, a, b):
            for j in range(-1, 2):
                q = 1 - abs(j)
                for i in range(-q * 2, q * 2 + 1):
                    if a <= cx + i < b:
                        l.punto(cx + i, cy + j, A[3])
        baldosas(("cdbd98", "dccfae"), "a99870", ("e0d2b0", "ece2c6"), 16, rombo)(l, x, y, w, h, plano)

    def techo(self, l, w):
        veta(l, 0, 0, w, 9, (A[0], A[1], A[1]), False, 4)
        l.rect(0, 9, w, 1, A[3])
        l.rect(0, 10, w, 2, J[1])
        l.rect(0, 11, w, 1, J[0])
        for x in range(12, w, 48):
            caja(l, x, 0, 10, 10, (A[0], A[2], A[4]))
            l.rect(x + 3, 3, 4, 4, J[2])
            l.punto(x + 4, 4, J[3])

    def izquierda(self, l):
        # escala corrediza y manojos
        for x, c in ((4, A[3]), (22, A[2])):
            l.rect(x, 12, 3, 106, c)
            l.rect(x, 12, 1, 106, A[4])
        for y in range(22, 116, 12):
            l.rect(5, y, 18, 3, A[3])
            l.rect(5, y, 18, 1, A[4])

    def muro(self, l):
        l.rect(153, 11, 94, 107, A[0])
        veta(l, 155, 13, 90, 105, (A[0], A[1], A[1]), True, 6)
        for x in (153, 244):
            caja(l, x, 11, 3, 107, (A[0], A[2], A[4]))
        caja(l, 153, 11, 94, 3, (A[0], A[3], A[4]))
        r = random.Random(3)

        def cajon(x, y, w, h):
            l.rect(x, y, w, h, A[0])
            caja(l, x, y, w - 1, h - 1, (A[1], A[2], A[3]))
            l.rect(x + 2, y + 2, w - 5, 3, C[1])
            c = r.choice((A[1], J[0], Z[0]))
            l.rect(x + 3, y + 3, r.randint(3, max(3, w - 8)), 1, c)
            l.rect(x + w // 2 - 1, y + h - 3, 2, 2, O[1])
            l.punto(x + w // 2 - 1, y + h - 3, O[2])

        for j in range(4):
            for i in range(8):
                cajon(156 + i * 11, 14 + j * 10, 11, 10)
        l.rect(156, 54, 88, 2, A[0])
        co.repisa(l, 156, 56, 88, (J[0], J[1], J[3]), False)
        for j in range(6):
            for i in range(8):
                cajon(156 + i * 11, 61 + j * 9 + (j > 2) * 1, 11, 9)
        l.rect(153, 115, 94, 3, A[1])
        l.rect(153, 115, 94, 1, A[3])

    def hueco(self, x, y):
        # trébol de cuatro hojas
        return any((x - 113 - a) ** 2 / 1.12 + (y - 48 - b) ** 2 <= 15.2 ** 2 * 1.02 for a, b in ((-16, -14), (16, -14), (-16, 14), (16, 14))) or (abs(x - 113) <= 16 and abs(y - 48) <= 27) or (abs(x - 113) <= 30 and abs(y - 48) <= 14)

    def hueco_visita(self, x, y):
        for cx in (64, 130, 196):
            if any((x - cx - a) ** 2 + (y - 44 - b) ** 2 <= 16 ** 2 for a, b in ((-15, -15), (15, -15), (-15, 15), (15, 15))) or (abs(x - cx) <= 15 and abs(y - 44) <= 31) or (abs(x - cx) <= 30 and abs(y - 44) <= 15):
                return True
        return False

    def barrotes(self, l, h):
        barrote(l, h, 113, 18, 1, 61, A[3])
        barrote(l, h, 114, 18, 1, 61, A[1])
        barrote(l, h, 80, 48, 67, 1, A[3])
        barrote(l, h, 80, 49, 67, 1, A[1])

    def barrotes_visita(self, l, h):
        for cx in (64, 130, 196):
            barrote(l, h, cx, 12, 1, 65, A[3])
            barrote(l, h, cx + 1, 12, 1, 65, A[1])
        barrote(l, h, 32, 44, 196, 1, A[3])
        barrote(l, h, 32, 45, 196, 1, A[1])

    def mueble(self, l):
        # mostrador con tarros de porcelana
        l.rect(67, 85, 92, 4, A[0])
        caja(l, 67, 85, 92, 3, (A[1], A[3], A[4]))
        caja(l, 70, 89, 86, 29, (A[0], A[1], A[3]))
        for x in (73, 115):
            l.rect(x, 91, 38, 23, A[0])
            l.rect(x + 1, 92, 36, 21, "d9c9a2")
            l.rect(x + 1, 92, 36, 2, "b9a67a")
            l.rect(x + 1, 102, 36, 1, A[4])
            l.rect(x + 1, 103, 36, 1, A[2])
            for k in range(4):
                tarro(l, x + 6 + k * 9, 102, 7, 8, k + (x > 90))
                tarro(l, x + 6 + k * 9, 113, 7, 8, k + 1 + (x > 90))
        l.rect(70, 115, 86, 3, J[1])
        l.rect(70, 115, 86, 1, J[3])
        co.velador(l, ("dfe8cc", "f2f6e0", "ffffff"), (J[0], J[1], J[3]), 5, (7, 9, 11, 13, 14, 15, 15, 14, 13), J[1], 85)
        # mortero
        perfil(l, 104, 78, (11, 11, 10, 9, 7, 5, 7), (J[0], J[1], J[3]))
        l.linea([(105, 78), (110, 70)], C[1], 2)
        for x, y in ((100, 77), (102, 76), (104, 77)):
            l.rect(x, y, 2, 1, V[2])

    def esquina(self, l):
        # fogón de barro con olla que humea, y hierbas secándose arriba
        l.rect(326, 26, 34, 2, A[3])
        l.rect(326, 26, 34, 1, A[4])
        for k, x in enumerate((330, 338, 346, 354)):
            manojo(l, x, 28, (V, ("7a6a3a", "a08c4c", "c4b46c"), V, ("6a5a8a", "8c7cb0", "b4a4d0"))[k], 14 + k % 2 * 4, (None, "e8a04a", C[2], "8c7cb0")[k], 7, k)
        perfil(l, 345, 96, (24, 26, 28, 28, 28, 28, 28, 27, 27, 27, 26, 26, 26, 26, 26, 26, 26, 27, 28, 28, 28, 28), ("8a4a30", "b0683f", "d08e60"))
        l.rect(337, 104, 16, 9, X)
        for x, h in ((339, 4), (342, 6), (345, 7), (348, 5), (350, 3)):
            l.rect(x, 112 - h, 2, h, "f08a3a")
            l.rect(x, 113 - h // 2, 2, h // 2, "ffd27a")
        perfil(l, 345, 82, (9, 13, 17, 19, 20, 20, 20, 19, 18, 17, 15, 14), ("5a3426", "7c4a36", "a86c50"))
        l.rect(340, 80, 11, 2, "a86c50")
        l.rect(344, 78, 3, 2, "7c4a36")
        l.rect(355, 84, 5, 3, "7c4a36")
        for x, y in ((342, 74), (346, 70), (343, 66), (348, 64)):
            l.rect(x, y, 2, 2, C[2])
        # canasto de raíces
        caja(l, 314, 105, 14, 13, ("9c7a48", "c0a068", "dcc490"))
        for k in range(5):
            l.linea([(315 + k * 3, 105), (314 + k * 3, 100 + k % 2)], ("b0683f", "d8b888")[k % 2], 2)

    def tapete(self, l):
        def centro(x, y):
            a, b = (x - 158) % 28 - 14, y - 138.5
            d = abs(a) / 2.2 + abs(b)
            return C[1] if 4 < d < 5 else A[3] if d < 2 else J[2] if d < 4 else J[1]
        tapete_marco(l, [(1, J[0]), (1.6, C[1]), (1.2, A[2])], centro, X, C[0])
        cojin(l, (A[1], A[2], A[4], X))

    # --- terrazas de hierbas entre la bruma
    def lejos(self, l, luces):
        pa.picos(l, 52, ((30, 34, 54), (76, 28, 50), (112, 38, 52), (150, 30, 46), (190, 36, 56), (236, 30, 50)), "9cb8b4", "b8d0c4")
        for y, x0, w in ((38, 10, 70), (41, 86, 60), (36, 150, 54), (43, 190, 66), (44, 40, 60), (39, 120, 40)):
            l.rect(x0, y, w, 2, "edf2e6")
            l.rect(x0 + 6, y - 1, w - 16, 1, "edf2e6")
            l.rect(x0 + 4, y + 2, w - 12, 1, "d4e0d4")

    def medio(self, l, luces):
        tonos = [("8cb86a", "a8cc7c"), ("7aa860", "98c070"), ("a294c4", "bcb0d8"), ("8cb86a", "b0d084"), ("d8b85c", "ecd27c"), ("6f9e5c", "8cb86a")]
        for k, y in enumerate((46, 50, 54, 58, 63, 68)):
            for x in range(260):
                a = y + round(2.2 * math.sin(x / 27 + k * 0.8))
                c = tonos[k]
                l.rect(x, a, 1, 74 - a, c[0])
                l.punto(x, a, "e4dcb4")
                if (x + k * 3) % 4 < 2:
                    for q in range(a + 2, a + 5):
                        l.punto(x, q, c[1] if q % 2 else c[0])
        # pabellón
        for x0, y0 in ((116, 36), (208, 38), (40, 39)):
            l.rect(x0 + 2, y0 + 8, 18, 11, "e8dcc0")
            l.rect(x0 + 2, y0 + 8, 1, 11, A[2])
            l.rect(x0 + 19, y0 + 8, 1, 11, A[2])
            l.rect(x0 + 8, y0 + 12, 6, 7, A[1])
            l.rect(x0 + 5, y0 + 11, 2, 3, "7a6a58")
            l.rect(x0 + 15, y0 + 11, 2, 3, "7a6a58")
            luces.append((x0 + 5, y0 + 11, 2, 3, 0))
            luces.append((x0 + 9, y0 + 13, 4, 6, 0.1))
            for j, w in enumerate((3, 5, 9, 13, 19, 23, 25)):
                l.rect(x0 + 11 - w // 2, y0 + 1 + j, w, 1, "4c6a68" if j % 2 else "668886")
            l.punto(x0 - 2, y0 + 6, "4c6a68")
            l.punto(x0 + 24, y0 + 6, "4c6a68")
            l.rect(x0 + 11, y0 - 1, 1, 2, O[1])

    def cerca(self, l, luces):
        r = ("3f6a48", "5a8a50", "82ac60", "b0cc7c")
        # bambú a los lados y bandejas de secado
        for x0 in (96, 160, 30, 226):
            for k in range(5):
                x = x0 + k * 3 - 3
                y0 = 18 + (k * 7) % 13
                for y in range(y0, 72):
                    l.punto(x, y, "a4c06a" if (y + k * 3) % 8 else "6c8c44")
                for q in range(y0, 50, 6):
                    s = 1 if (q + k) % 2 else -1
                    l.linea([(x, q), (x + s * 4, q + 3)], r[2], 1)
                    l.linea([(x, q + 2), (x + s * 3, q + 5)], r[1], 1)
        for x in (112, 136, 74, 190):
            l.rect(x, 66, 16, 2, "dcc490")
            l.rect(x, 68, 16, 1, "9c7a48")
            for q in range(x + 1, x + 15, 2):
                l.punto(q, 65, ("d8b85c", "a294c4", "d07048")[(q // 2) % 3])
            l.rect(x + 2, 69, 1, 5, "9c7a48")
            l.rect(x + 13, 69, 1, 5, "9c7a48")

    def porche(self):
        def techo(l, c):
            for x in range(260):
                q = x % 9
                l.rect(x, 0, 1, 8, "668886" if q in (2, 3, 4) else "4c6a68")
                if q == 3:
                    l.rect(x, 0, 1, 7, "8cacaa")
                f = 9 if 0 < q < 7 else 8
                l.rect(x, 7, 1, f - 7, "4c6a68")
                l.punto(x, f, X)

        def letrero_(l, x, y):
            l.rect(x + 4, y + 6, 12, 26, X)
            caja(l, x + 5, y + 7, 10, 24, (J[0], J[1], J[3]))
            for k, y0 in enumerate((10, 17, 24)):
                l.disco(x + 10, y + y0 + 1, 2, C[1])
                l.rect(x + 9, y + y0 + 1, 2, 1, V[1])
            for i in range(2):
                for j in range(2):
                    caja(l, x + 3 + i * 7, y + 40 + j * 9, 6, 8, (A[3], A[1], A[0]))
                    l.rect(x + 5 + i * 7, y + 43 + j * 9, 2, 2, O[1])

        def objeto(l, c):
            perfil(l, 239, 94, (22, 24, 26, 26, 26, 25, 25, 24, 24, 24, 24, 25, 26, 26), ("8a4a30", "b0683f", "d08e60"), X)
            l.rect(234, 100, 11, 6, X)
            l.rect(236, 103, 7, 3, "f08a3a")
            perfil(l, 239, 82, (9, 13, 17, 18, 18, 18, 17, 16, 14, 12), ("5a3426", "7c4a36", "a86c50"), X)
            l.rect(238, 79, 3, 3, X)
            for x, y in ((236, 75), (241, 72)):
                l.rect(x, y, 2, 2, C[2])

        return dict(
            borde=X, pared=L, piso=("a99870", "cdbd98", "cdbd98", "dccfae", "ece2c6"), madera=A, poste=(A[0], A[2], A[4]),
            banca=A, jardinera=(J[0], J[1], J[2]), cortina=(C[0], C[1], C[2]), hojas=V, flores=("a294c4", "ecd27c", C[2]),
            tapete=(J[1], A[2], C[1]), farol=self._farol, cubierta=techo,
            hoja=co.puerta(X, (A[1], A[2], A[4]), None, O[1], None, detalle=letrero_),
            baranda=co.baranda(X, (A[0], A[2], A[4]), 10, 1, "cruz"), objeto=objeto,
        )

    def _farol(self, l, x, luz):
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((5, 7, 9, 9, 9, 9, 9, 9, 9, 9, 7, 5)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            l.rect(x - w // 2, 13 + j, w, 1, J[1] if j in (0, 1, 10, 11) else luz[1])
            if 1 < j < 10:
                l.rect(x - 1, 13 + j, 3, 1, luz[2])
                l.punto(x - 3, 13 + j, A[2])
                l.punto(x + 3, 13 + j, A[2])
        l.rect(x, 25, 1, 4, J[2])

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        for x0 in (1, 239):
            l.rect(x0, 14, 20, 64, A[0])
            for j in range(7):
                for i in range(2):
                    x, y = x0 + 1 + i * 9, 15 + j * 9
                    caja(l, x, y, 9, 8, (A[1], A[2], A[3]))
                    l.rect(x + 2, y + 2, 5, 2, C[1])
                    l.rect(x + 4, y + 5, 2, 2, O[1])
        for x in (97, 163):
            manojo(l, x, 8, V if x < 100 else ("6a5a8a", "8c7cb0", "b4a4d0"), 14, None, 7, x)
        tarro(l, 46, 78, 10, 12, 0)
        tarro(l, 58, 78, 9, 9, 1)
        tarro(l, 206, 78, 9, 10, 2)

    def objetos(self):
        def nev(l):
            for y in (4, 14):
                for x in (4, 11, 18):
                    l.rect(x, y, 7, 9, A[0])
                    caja(l, x, y, 6, 8, (A[1], A[3], A[4]))
                    l.rect(x + 1, y + 2, 4, 2, C[1])
                    l.rect(x + 2, y + 5, 2, 2, O[1])
            l.disco(12, 50, 8, X)
            l.disco(12, 50, 7, C[1])
            for a, b in ((12, 45), (12, 48), (12, 51), (12, 54)):
                l.rect(a, b, 1, 3, V[0])
            for a, b in ((9, 47), (13, 49), (9, 51), (13, 53)):
                l.rect(a, b, 3, 2, V[1])
                l.punto(a, b, V[2])
            l.rect(1, 68, 28, 1, C[1])

        def tarros(l, x, y, w, h):
            for k in range(5):
                tarro(l, x + 5 + k * 11, y + 8, 7, 7, k)

        def mesa(l):
            l.rect(6, 1, 9, 6, X)  # balanza
            l.rect(10, 0, 1, 6, O[1])
            l.rect(4, 2, 14, 1, O[2])
            for x in (3, 15):
                l.rect(x, 4, 5, 2, O[1])
            l.rect(8, 6, 6, 1, O[0])
            ob.libro(l, 22, 6, J[1], X=X)

        f, fa = ob.lampara(X, A[3], ("c8dca0", "e8f4c8", "ffffff"), (J[0], J[1], J[2]), (7, 9, 13, 15, 17, 19, 17, 15, 11, 7), 15, (A[1], A[2], A[4]), None, False,
                              lambda l, on: [l.rect(10, 26, 1, 8, J[1]), l.rect(9, 33, 3, 3, J[2])] + [l.rect(x, 16, 1, 8, "a8c08a" if on else J[0]) for x in (6, 10, 14)])
        return dict(
            heladera=ob.nevera(X, J, O, corte=26, redonda=1, pie=A[1], manija="pomo", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(J[0], J[1], J[3]), mueble=ob.repisa(X, (A[1], A[2], A[4]), tarros), redonda=2, marco=A[0]),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "recta", None),
            balde=ob.balde(X, ("9c7a48", "c0a068", "dcc490"), "cesta", [(3, 2, 5, 5, V[1]), (8, 4, 8, 4, C[1])], asa=True),
            radio=ob.tocadiscos(X, J, True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, J, False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), ("dccca4", "f4ead0"), (J[1], J[2]), "tela", (J[0], J[1], J[3])),
            calendario=ob.calendario(X, (A[1], A[2], A[4]), (C[0], C[2]), O, "cuerda", lambda l: [l.rect(5, 5, 2, 2, V[2]), l.rect(9, 5, 3, 2, V[1])]),
            botiquin=ob.botiquin(X, (A[1], A[2], A[4]), (C[0], C[1], C[2]), cruz=J[1], placa=C[2], tipo="doble"),
            camara=ob.camara(X, (A[1], A[2], A[3]), ("8c8a88", "c9c4ba", "f3efe4"), "reflex"),
            reloj=ob.reloj(X, (J[0], J[1], J[3]), (C[1], C[2]), A[1], A[3], "octagono"),
        )


CUARTO = Botica
