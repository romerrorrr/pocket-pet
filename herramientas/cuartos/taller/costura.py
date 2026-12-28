"""Sewing workshop: rosa viejo, nogal y rollos de tela de todos los colores. Ropa al sol en la calle."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "2a1820"
L = ("d8a8a4", "e6bcb6", "efcdc6", "f8e0da")  # rosa viejo
A = ("452a22", "6a4231", "8e5c42", "b27c5a", "d2a27c")  # nogal
C = ("d8cbb8", "f2e9da", "fcf7ee", "ffffff")
T = ("1f5a5e", "318086", "5cacaa", "a4d6d0")  # verde azulado
O = ("86602a", "cc9c44", "f4d684")
V = ("48684a", "6c9060", "9cba7c")
TELAS = (
    ("a83a4c", "d25a68", "f08c90"), (T[0], T[1], T[2]), ("b8802c", "e6b04c", "f8d888"), ("5a4a86", "7f6cb0", "aa9ad4"),
    ("d88c9c", "f0b0bc", "fcd6dc"), ("4a6a94", "6e92bc", "a0c0dc"), ("6c8a4a", "94b066", "c0d690"), ("c86a3a", "ec9058", "fcbc8c"),
    (C[0], C[1], C[2]), ("7a3450", "a04c70", "c87a98"),
)


def rollo(l, x, y, w, k, h=6):
    """Rollo de tela acostado, con la punta en espiral."""
    a, b, c = TELAS[k % len(TELAS)]
    l.rect(x, y, w, h, b)
    l.rect(x, y, w, 1, c)
    l.rect(x, y + h - 1, w, 1, a)
    d = k % 4
    for i in range(3, w - 6):
        if d == 0 and i % 5 == 2:
            l.punto(x + i, y + 2 + (i // 5) % 2, C[2])
        elif d == 1 and i % 4 == 0:
            l.rect(x + i, y + 1, 1, h - 2, c)
        elif d == 2 and i % 6 == 3:
            l.rect(x + i, y + 2, 2, 2, c)
    l.rect(x + w - 5, y, 5, h, C[1])
    l.rect(x + w - 4, y + 1, 3, h - 2, a)
    l.rect(x + w - 3, y + 2, 1, h - 4, C[1])


def carrete(l, x, y, c, w=5, h=7):
    l.rect(x, y - h, w, 1, A[3])
    l.rect(x, y - 1, w, 1, A[2])
    l.rect(x + 1, y - h + 1, w - 2, h - 2, c[1])
    l.rect(x + 1, y - h + 1, 1, h - 2, c[2])
    for j in range(1, h - 2, 2):
        l.rect(x + 2, y - h + 1 + j, w - 3, 1, c[0])


def boton(l, cx, cy, r, c):
    l.disco(cx, cy, r, c[0])
    l.disco(cx, cy, r - 1, c[1])
    l.punto(cx - r + 1, cy - 1, c[2])
    for a, b in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        l.punto(cx + a, cy + b, X)


class Costura(Cuarto):
    id = "costura"
    X = X
    foco = 92
    sol = (148, 13)
    muro_id = ("rollos", "Wall of fabric", "Furniture", "piso")
    esquina_id = ("maniqui", "Dress form", "Furniture", "piso")
    ventana_nombre = "Bay window & sewing machine"
    marco_capas = ((C[3], C[2], C[1]), (C[2], C[1], C[0]), (C[3], C[2], C[1]), (C[3], C[1], C[0]))
    marco_borde = L[0]
    nevera_marco = (T[2], A[3])
    pared = staticmethod(papel(L, [(0, 0, C[2]), (-1, 0, L[3]), (1, 0, L[3]), (0, -1, L[3]), (0, 1, "b9706c"), (1, 2, V[2]), (-1, 2, V[2])], 16, 10))
    zocalo = staticmethod(con_moldura(paneles((C[0], C[1], C[2]), C[0], C[3], 24), (C[3], C[2], "b9706c"), (C[2], C[0], A[1])))
    piso = staticmethod(duela((A[2], A[3], "c08c68"), A[1], "c89674", 56))

    def techo(self, l, w):
        l.rect(0, 0, w, 8, C[2])
        for x in range(0, w, 20):
            l.rect(x, 0, 1, 8, C[0])
            l.rect(x + 3, 2, 14, 4, C[1])
            l.rect(x + 3, 2, 14, 1, C[0])
        l.rect(0, 8, w, 1, A[2])
        # cinta métrica como cenefa
        l.rect(0, 9, w, 3, O[2])
        for x in range(0, w, 4):
            l.rect(x, 9, 1, 2 if x % 20 else 3, A[0])
        l.rect(0, 12, w, 1, L[0])

    def izquierda(self, l):
        # tijeras grandes y moldes de papel
        l.rect(3, 22, 22, 36, C[1])
        l.rect(3, 22, 22, 1, C[3])
        for x, y in ((6, 26), (14, 30)):
            l.linea([(x, y), (x + 6, y), (x + 8, y + 12), (x + 3, y + 20), (x - 1, y + 12), (x, y)], T[1], 1)
        l.rect(12, 20, 3, 3, "d25a68")
        l.linea([(6, 70), (18, 96)], P_METAL[1], 2)
        l.linea([(20, 70), (8, 96)], P_METAL[2], 2)
        for x in (5, 21):
            for a in range(26):
                l.punto(round(x + 4 * math.cos(a / 4.1)), round(66 + 5 * math.sin(a / 4.1)), "d25a68")

    def muro(self, l):
        l.rect(154, 11, 92, 107, A[0])
        veta(l, 157, 13, 86, 105, (A[2], A[3], A[4]), True, 5, 0.22)
        for x in (154, 243):
            caja(l, x, 11, 3, 107, (A[0], A[2], A[4]))
        caja(l, 154, 11, 92, 3, (A[0], A[2], A[4]))
        # carretes en su tablero, botones y centímetro
        for j in range(2):
            l.rect(210, 25 + j * 12, 30, 1, A[1])
            for i in range(5):
                carrete(l, 211 + i * 6, 25 + j * 12, TELAS[(i + j * 5) % 10])
        for k, x in enumerate((192, 200, 208, 216, 224, 232)):
            boton(l, x, 48, 3, TELAS[(k * 3 + 1) % 10])
        co.repisa(l, 157, 56, 86, (A[0], C[1], C[3]), False)
        l.rect(157, 60, 86, 58, A[1])
        k = 0
        for j in range(3):
            y = 62 + j * 18
            for i, x in enumerate((158, 201)):
                w = 41
                l.rect(x, y, w, 17, "5a382c")
                for q in range(2):
                    rollo(l, x + q, y + 4 + q * 6, w - 1 - q, k)
                    k += 1
            l.rect(157, y + 16, 86, 1, A[4])
            l.rect(157, y + 17, 86, 1, A[0])
        caja(l, 199, 60, 2, 56, (A[0], A[3], A[4]))

    def hueco(self, x, y):
        # mirador: remate de tres lados
        return y >= 18 + max(0, 92 - x) * 0.9 and y >= 18 + max(0, x - 134) * 0.9

    def hueco_visita(self, x, y):
        k = (x - 32) % 66
        return k <= 62 and y >= 12 + max(0, 12 - k) * 0.8 and y >= 12 + max(0, k - 50) * 0.8

    def barrotes(self, l, h):
        for x in (92, 134):
            barrote(l, h, x, 18, 1, 61, C[3])
            barrote(l, h, x + 1, 18, 1, 61, C[0])
        barrote(l, h, 80, 38, 67, 1, C[3])
        barrote(l, h, 80, 39, 67, 1, C[0])

    def barrotes_visita(self, l, h):
        for k in range(3):
            for q in (12, 50):
                barrote(l, h, 32 + k * 66 + q, 12, 1, 65, C[3])
                barrote(l, h, 33 + k * 66 + q, 12, 1, 65, C[0])
        barrote(l, h, 32, 32, 196, 1, C[3])
        barrote(l, h, 32, 33, 196, 1, C[0])

    def cortinas(self, l):
        l.rect(70, 13, 87, 1, O[2])
        l.rect(70, 14, 87, 1, O[0])
        cortina(l, 72, 14, 84, 11, (T[0], T[1], T[2], T[3]), 0, 0.62, 5, O)
        cortina(l, 154, 14, 84, 11, (T[0], T[1], T[2], T[3]), 1, 0.62, 5, O)

    def mueble(self, l):
        # máquina de pedal: tabla, cajones y pie de hierro
        l.rect(67, 85, 92, 4, A[0])
        caja(l, 67, 85, 92, 3, (A[1], A[3], A[4]))
        for x in (70, 135):
            caja(l, x, 89, 21, 24, (A[1], A[2], A[3]))
            for k in range(3):
                l.rect(x + 2, 91 + k * 7, 17, 6, A[0])
                caja(l, x + 2, 91 + k * 7, 16, 5, (A[1], A[3], A[4]))
                l.rect(x + 8, 93 + k * 7, 4, 1, O[2])
        l.rect(91, 89, 44, 1, A[0])
        H = P_METAL[0]
        l.linea([(95, 90), (101, 117)], H, 2)
        l.linea([(131, 90), (125, 117)], H, 2)
        l.linea([(97, 117), (113, 92), (129, 117)], H, 1)
        for q in (8, 6):
            for a in range(60):
                l.punto(round(126 + q * math.cos(a / 9.5)), round(102 + q * math.sin(a / 9.5)), H if q == 8 else P_METAL[1])
        l.rect(102, 110, 20, 3, H)
        l.rect(102, 110, 20, 1, P_METAL[2])
        for x in range(104, 121, 4):
            l.rect(x, 111, 2, 1, P_METAL[1])
        for x in (72, 87, 137, 152):
            l.rect(x, 113, 3, 5, A[1])
        co.velador(l, ("f0c8c0", "fbe2dc", "fff6f2"), O, 6, (5, 8, 10, 12, 13, 14, 15, 15), "d25a68", 85)
        # alfiletero de tomate y carretes
        l.disco(102, 81, 4, "d25a68")
        l.rect(98, 82, 9, 3, "d25a68")
        l.rect(98, 79, 2, 3, "f08c90")
        l.rect(101, 77, 3, 1, V[1])
        for x, y, c in ((99, 75, 2), (103, 74, 1), (106, 76, 8)):
            l.rect(x, y, 1, 4, P_METAL[2])
            l.punto(x, y - 1, TELAS[c][1])
        carrete(l, 109, 85, TELAS[2], 5, 8)

    def esquina(self, l):
        # maniquí con vestido a medio hacer
        l.rect(345, 100, 2, 14, A[2])
        l.rect(337, 114, 18, 2, A[1])
        l.rect(335, 116, 22, 2, A[2])
        l.rect(343, 34, 5, 4, A[2])
        l.disco(345, 32, 2, A[3])
        l.rect(342, 38, 7, 4, C[1])
        W = (15, 18, 20, 20, 19, 19, 18, 17, 16, 15, 14, 13, 13, 13, 14, 15)
        for j, w in enumerate(W):
            y = 42 + j
            for i in range(w):
                u = i / w
                l.punto(345 - w // 2 + i, y, T[3] if u < 0.15 else T[2] if u < 0.45 else T[1] if u < 0.85 else T[0])
        l.rect(338, 58, 15, 2, "d25a68")
        for j in range(40):
            w = 15 + round(13 * math.sin(j / 40 * 1.5))
            for i in range(w):
                u = math.sin(i * 0.95 + j * 0.03)
                x, y = 345 - w // 2 + i, 60 + j
                c = T[3] if u > 0.75 else T[2] if u > 0 else T[1] if u > -0.8 else T[0]
                if (i + j * 2) % 11 == 0 and j % 4 == 1:
                    c = C[2]
                if j >= 38:
                    c = C[2] if (i // 2) % 2 or j == 38 else C[0]
                if 0 <= x < l.w:
                    l.punto(x, y, c)
        for j in range(12):  # cinta métrica al cuello
            l.rect(338 + j // 4, 40 + j, 2, 1, O[2] if j % 3 else A[0])
            l.rect(351 - j // 4, 40 + j, 2, 1, O[2] if j % 3 else A[0])
        # canasto de retazos
        caja(l, 312, 106, 18, 12, ("8a6a44", "b08c5c", "d2b482"))
        for i in range(0, 17, 3):
            l.rect(312 + i, 107, 1, 11, "8a6a44")
        for k in range(4):
            l.rect(313 + k * 4, 102 + k % 2, 5, 4, TELAS[k * 3 % 10][1])
            l.rect(313 + k * 4, 102 + k % 2, 5, 1, TELAS[k * 3 % 10][2])

    def adornos(self, l):
        co.banderines(l, 247, 326, 12, [t[1] for t in TELAS[:6]], C[0], 9, 3)

    def tapete(self, l):
        # colcha de retazos
        def centro(x, y):
            i, j = (x + 2) // 15, (y - 126) // 6
            a, b, c = TELAS[(i * 3 + j * 7) % 10]
            u, v = (x + 2) % 15, (y - 126) % 6
            if u == 0 or v == 0:
                return C[2]
            k = (i + j) % 3
            return c if k == 0 and (u + v) % 4 == 0 or k == 1 and u % 4 == 1 and v % 3 == 1 else b
        tapete_marco(l, [(1.2, C[1])], centro, X, C[1])
        cojin(l, (T[0], T[1], T[2], X))

    # --- calle con ropa al sol
    def lejos(self, l, luces):
        pa.cerros(l, 39, 3, "b0c4bc", 24, 0.4, 1.5, "c4d4c4")

    def medio(self, l, luces):
        cs = [("f2d6a4", "d0b07c"), ("e8a898", "c48274"), ("a8ccc4", "82a8a0"), ("f4e8d4", "d0c0a8"), ("c8b4d8", "a48eb8"), ("f0c08c", "cc9864")]
        TJ = (("b8624c", "904638", "d88468"), ("8a6a78", "6a4e5c", "ac8c98"))
        x = -4
        for i, w in enumerate((20, 24, 19, 23, 21, 0, 22, 20, 24, 19, 23, 21, 22)):
            if not w:
                x += 25
                continue
            y = 28 + (i * 7) % 8
            pa.casa(l, x, y, w - 1, 62, cs[i % 6], TJ[i % 2], luces, i, "5f7080", puerta=("7a4a3c", "3f6a70")[i % 2], pv=(6, 8))
            for q in range(x + 3, x + w - 6, 6):  # balconcitos con flores
                if (q + i) % 2:
                    l.rect(q - 1, 48, 4, 1, V[1])
                    l.punto(q, 47, "f08c90")
            x += w
        # escalinata del fondo
        for k in range(8):
            l.rect(103 + k, 58 - k * 2, 25 - k * 2 - 4, 2, ("d8ccb8", "c2b49e")[k % 2])
        pa.suelo(l, 62, ("d8c8b0", "c6b498"), ("ece0cc", "b0a086"), 70)
        # cuerdas con ropa
        for y0, x0, x1 in ((34, 62, 132), (40, 126, 198), (36, 196, 258), (38, 4, 64)):
            for x in range(x0, x1):
                y = y0 + round(4 * math.sin((x - x0) / (x1 - x0) * math.pi))
                l.punto(x, y, "6a5a58")
                k = (x - x0) % 12
                if 2 <= k <= 9 and x < x1 - 4 and x > x0 + 2:
                    n = (x - x0) // 12 + y0
                    a, b, c = TELAS[n * 3 % 10]
                    h = (9, 7, 11)[n % 3]
                    if n % 3 == 1 and k in (5, 6):
                        h = 4
                    l.rect(x, y + 1, 1, h, c if k == 2 else a if k == 9 else b)

    def cerca(self, l, luces):
        r = ("7a5aa0", "9c7cc4", "bca0e0", "dcc8f4")  # jacaranda
        for x, y, R in ((95, 27, 10), (170, 26, 10), (40, 26, 11), (222, 27, 11)):
            pa.copa(l, x, y, R, r, x, ("6a4a40", "8c6a58"), 70)
            pa.copa(l, x - 7, y + 4, 6, r, x + 1)
            pa.copa(l, x + 7, y + 5, 6, r, x + 2)
        q = random.Random(3)
        for _ in range(46):
            l.rect(q.randrange(260), q.randrange(67, 74), 2, 1, r[q.randint(1, 3)])
        l.rect(0, 73, 260, 1, "b0a086")
        for x in (116, 150, 68, 200):
            pa.farol_calle(l, x, 71, 26, luces, "4a3a44")

    def porche(self):
        def aguja(l, x, y):
            boton(l, x + 10, y + 15, 7, TELAS[0])
            l.rect(x + 9, y + 26, 2, 11, P_METAL[2])
            l.punto(x + 10, y + 27, X)
            for k in range(5):
                l.linea([(x + 10, y + 26), (x + 5 + k, y + 24 - k)], "d25a68", 1)
            for i in range(5):
                l.rect(x + 3 + i * 3, y + 44, 2, 14, TELAS[i][1])

        def objeto(l, c):
            for k, (x, y, w) in enumerate(((224, 101, 30), (225, 93, 28), (228, 85, 22))):
                l.rect(x - 1, y - 1, w + 2, 10, X)
                rollo(l, x, y, w, k * 3 + 1, 8)
            l.rect(234, 76, 9, 9, X)
            carrete(l, 235, 85, TELAS[2], 7, 9)

        return dict(
            borde=X, pared=L, piso=(A[1], A[2], A[3], "c08c68", "c89674"), madera=(C[0], C[0], C[1], C[2], C[3]), poste=(A[1], A[2], A[4]),
            banca=A, jardinera=(T[0], T[1], T[2]), cortina=(T[1], T[2], T[3]), hojas=V, flores=("f08c90", C[2], "bca0e0"),
            tapete=("d25a68", T[1], O[2]), farol=co.farol_colgante(X, (O[0], O[1], O[2]), (3, 7, 9, 11, 13), 14), cubierta=co.toldo(X, (T[0], T[1], T[2]), (L[0], L[2], L[3]), 11),
            hoja=co.puerta(X, (A[1], A[2], A[3]), None, O[2], None, detalle=aguja), baranda=co.baranda(X, (A[1], C[1], C[3]), 9, 3, "torneada"), objeto=objeto,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], C[1], C[3]))
        for x0 in (1, 239):
            l.rect(x0, 14, 20, 64, A[1])
            for k in range(8):
                rollo(l, x0 + 1, 15 + k * 8, 18, k + x0 % 7, 7)
        for k in range(3):
            carrete(l, 42 + k * 7, 78, TELAS[k * 2], 6, 9)
        l.disco(206, 74, 4, "d25a68")
        l.rect(202, 74, 9, 4, "d25a68")
        l.rect(205, 70, 3, 1, V[1])
        for x, y in ((203, 67), (207, 66), (210, 69)):
            l.rect(x, y, 1, 5, P_METAL[2])
            l.punto(x, y - 1, O[2])

    def objetos(self):
        def nev(l):
            # forrada en retazos cosidos
            for k, (x, y, w, h) in enumerate(((3, 4, 11, 10), (14, 4, 11, 10), (3, 14, 11, 11), (14, 14, 11, 11))):
                a, b, c = TELAS[(k * 3 + 4) % 10]
                l.rect(x, y, w, h, b)
                l.rect(x, y, w, 1, c)
                for q in range(x + 1, x + w, 3):
                    l.punto(q, y + h - 1, C[3])
            for k, y in enumerate((38, 48, 58)):
                boton(l, 14, y, 4, TELAS[k * 2])
            l.rect(23, 9, 4, 11, X)
            l.rect(24, 10, 2, 9, O[1])
            l.rect(24, 10, 1, 8, O[2])
            for y in range(31, 72, 3):
                l.punto(4, y, C[3])
                l.punto(24, y, C[3])

        def telas(l, x, y, w, h):
            rollo(l, x + 1, y + 1, 24, 0, 6)
            for k in range(4):
                carrete(l, x + 29 + k * 6, y + 8, TELAS[k + 2], 5, 7)

        def mesa(l):
            l.rect(4, 5, 22, 2, X)
            l.rect(5, 5, 20, 1, TELAS[1][2])
            l.linea([(10, 4), (17, 1)], P_METAL[2], 1)
            l.linea([(10, 1), (17, 4)], P_METAL[1], 1)
            l.rect(7, 0, 3, 2, "d25a68")
            l.rect(7, 4, 3, 2, "d25a68")
            for k in range(3):
                l.rect(33 + k * 7, 0, 6, 8, X)
                carrete(l, 33 + k * 7, 7, TELAS[(k * 2 + 2) % 10], 6, 7)

        def fl(l, on):
            for x in range(1, 20, 2):
                l.rect(x, 26, 1, 3, "d25a68" if x % 4 == 1 else C[2])

        f, fa = ob.lampara(X, O[1], ("f0a898", "ffd4c4", "fff2ea"), ("b88884", "d4a8a2", "e8c8c2"), (9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 19), 15, O, None, True, fl)
        return dict(
            heladera=ob.nevera(X, (T[0], T[1], T[2]), O, corte=27, redonda=3, pie=A[1], manija="", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(C[0], C[1], C[3]), mueble=ob.repisa(X, (C[0], C[1], C[3]), telas), redonda=2, marco=A[0], perilla=TELAS[0]),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "torneada"),
            balde=ob.balde(X, ("8a6a44", "b08c5c", "d2b482"), "cesta", [(3, 3, 5, 5, TELAS[3][1]), (8, 2, 5, 6, TELAS[2][1]), (13, 4, 3, 4, TELAS[0][1])], banda=TELAS[4]),
            radio=ob.tocadiscos(X, (C[0], C[1], C[3]), True, sello="d25a68", metal=O),
            radio_apagada=ob.tocadiscos(X, (C[0], C[1], C[3]), False, sello="d25a68", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), ("e4d8c0", "f8f0de"), (T[1], T[2]), "corcho", ("d88c9c", "f0b0bc", "fcd6dc"), detalle=lambda l: [boton(l, x, y, 3, TELAS[k]) for k, (x, y) in enumerate(((6, 6), (56, 6), (6, 46), (56, 46)))]),
            calendario=ob.calendario(X, TELAS[0], (C[0], C[3]), O, "anillos", lambda l: [l.punto(x, 7, C[3]) for x in range(2, 15, 2)]),
            botiquin=ob.botiquin(X, TELAS[2], cruz="d25a68", placa=C[3], tipo="maletin", metal=A[1]),
            camara=ob.camara(X, TELAS[9], ("8c8a88", "c9c4ba", "f3efe4"), "telemetro"),
            reloj=ob.reloj(X, TELAS[1], (C[1], C[3]), A[1], "d25a68", "flor"),
        )


P_METAL = ("3a3a48", "7c8494", "c4ccd6")
CUARTO = Costura
