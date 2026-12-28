"""Ice cream parlor: menta, rosado y cereza, piso de cuadros y la rueda de la feria junto al mar."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "2a1c26"
L = ("7cbca6", "96d0ba", "aadcc8", "c6ecdc")  # menta
R = ("b04c6a", "dc7690", "f09cb0", "fccdd6")  # rosado
H = ("7a1a30", "b82a44", "dc4a5c", "f88a90")  # cereza
C = ("dcd0c4", "f4ebe0", "fffaf4", "ffffff")
K = ("8a5a34", "c08a50", "e2b273", "f7d6a0")  # barquillo
B = ("4a3038", "6a4850")
V = ("3f7a5c", "62a478", "9cd09c")
SAB = ((R[1], R[3]), ("fff2d0", C[3]), ("7a4a38", "a06a50"), ("9ad8b0", "d0f4dc"), ("c4a0e0", "e6d0f8"), ("f8d25c", "fff0a8"))
O = ("8a8a96", "bcc0cc", "f0f2f8")  # cromo


def helado(l, x, y, bolas=(0, 1), k=1):
    """Cono de 7 de ancho; y es la punta."""
    for j in range(8):
        w = 7 - (j * 7) // 9
        l.rect(x + (7 - w) // 2, y - 8 + j, w, 1, K[2] if j % 2 else K[1])
        l.punto(x + (7 - w) // 2, y - 8 + j, K[3])
    yy = y - 8
    for b in bolas:
        a, c = SAB[b]
        l.rect(x + 1, yy - 4, 5, 1, c)
        l.rect(x, yy - 3, 7, 3, a)
        l.rect(x, yy - 3, 2, 1, c)
        l.punto(x + 1, yy, a)
        l.punto(x + 5, yy, a)
        yy -= 4
    l.rect(x + 3, yy - 1, 2, 2, H[2])
    l.punto(x + 4, yy - 2, V[0])


def copa_(l, x, y, b=0):
    """Copa de helado de 9x11."""
    l.rect(x + 2, y - 1, 5, 1, O[1])
    l.rect(x + 4, y - 3, 1, 2, O[2])
    for j, w in enumerate((9, 9, 7, 5)):
        l.rect(x + (9 - w) // 2, y - 7 + j, w, 1, "d6eef2")
    l.rect(x + 1, y - 9, 7, 2, SAB[b][0])
    l.rect(x + 2, y - 10, 4, 1, SAB[b][1])
    l.rect(x + 4, y - 12, 2, 2, H[2])


class Heladeria(Cuarto):
    id = "heladeria"
    X = X
    foco = 90
    horizonte = 46
    sol = (150, 13)
    cielos = dict(dia=("7cc0e0", "a8daea", "cdeeee", "f6f4e0"))
    nubes = ((98, 15, 28), (142, 10, 24), (20, 13, 28), (210, 18, 28))
    muro_id = ("sabores", "Flavour board & counter", "Furniture", "piso")
    esquina_id = ("cono", "Giant cone", "Decor", "piso")
    ventana_nombre = "Scalloped window & soda bar"
    marco_capas = ((C[3], C[2], C[1]), (C[3], C[1], C[0]), (R[3], R[1], R[0]), (R[2], R[1], R[0]))
    marco_borde = H[1]
    nevera_marco = (R[1], C[1])
    ancho_zocalo = 48

    def pared(self, l, x, y, w, h):
        moteado(l, x, y, w, h, L, 4 + x)
        for q in range(x - x % 16, x + w, 16):
            for a in range(7):
                if x <= q + a < x + w:
                    for yy in range(y, y + h):
                        if trama(q + a, yy) < 0.62:
                            l.punto(q + a, yy, L[3])

    zocalo = staticmethod(con_moldura(ladrillos((R[0], R[1], R[2], R[3]), C[1], 8, 7, 5), (C[3], C[2], H[2]), (H[2], H[1])))
    piso = staticmethod(baldosas(("ecd6c0", H[1]), None, ("f8e8d6", H[2]), 14))

    def techo(self, l, w):
        l.rect(0, 0, w, 12, L[1])
        l.rect(0, 0, w, 8, C[2])
        l.rect(0, 0, w, 1, C[0])
        for x in range(w):  # merengue y salsa
            q = x % 18
            h = 8 + (3 if q in (7, 8, 9, 10) else 2 if q in (5, 6, 11, 12) else 1 if q in (3, 4, 13, 14) else 0)
            l.rect(x, 5, 1, h - 5, R[1])
            l.punto(x, 5, R[3])
            l.punto(x, h, R[0])
        for x in range(3, w, 11):
            l.rect(x, 2 + x % 2, 2, 1, (H[2], V[1], "f8d25c", "7ab8e0")[x // 11 % 4])

    def izquierda(self, l):
        # butacas altas
        for x in (6, 20):
            l.rect(x - 6, 74, 13, 5, H[2])
            l.rect(x - 6, 74, 13, 1, H[3])
            l.rect(x - 6, 78, 13, 2, O[1])
            l.rect(x - 1, 80, 3, 34, O[1])
            l.rect(x - 1, 80, 1, 34, O[2])
            l.rect(x - 5, 100, 11, 1, O[1])
            l.rect(x - 5, 114, 11, 3, O[0])
        for k, x in enumerate((5, 17)):
            helado(l, x, 48, (k, k + 3))

    def muro(self, l):
        # tablero de sabores a rayas y vitrina con las cubetas
        l.rect(154, 11, 92, 107, H[1])
        for x in range(157, 243):
            k = (x - 157) // 7 % 2
            l.rect(x, 14, 1, 42, R[3] if k else C[2])
        for x in (154, 243):
            caja(l, x, 11, 3, 107, (O[0], O[1], O[2]))
        caja(l, 154, 11, 92, 3, (O[0], O[1], O[2]))
        for k, x in enumerate((211, 220, 229)):
            helado(l, x, 40, ((0, 1), (3, 2), (5, 4))[k])
        l.rect(210, 43, 28, 9, X)
        l.rect(211, 44, 26, 7, H[2])
        letrero(l, 214, 45, "SWEET", C[3])
        co.repisa(l, 157, 56, 86, (O[0], C[2], C[3]), False)
        # vitrina curva
        l.rect(156, 62, 88, 56, C[1])
        l.rect(156, 62, 88, 1, C[3])
        l.rect(157, 64, 86, 26, X)
        l.rect(158, 65, 84, 24, "cfeaf0")
        for j in range(2):
            for i in range(6):
                a, c = SAB[(i + j * 2) % 6]
                x, y = 159 + i * 14, 67 + j * 12
                l.rect(x, y + 3, 13, 7, O[1])
                l.rect(x, y + 9, 13, 1, O[0])
                l.rect(x + 1, y + 1, 11, 6, a)
                l.rect(x + 2, y, 8, 1, a)
                l.rect(x + 2, y + 1, 4, 1, c)
                l.rect(x + 7, y + 3, 3, 1, c)
        for x in (164, 206):
            for k in range(14):
                l.punto(x + k, 85 - k, C[3])
                l.punto(x + k + 1, 85 - k, C[3])
        for x in range(157, 243):
            l.rect(x, 91, 1, 22, R[1] if (x - 157) // 8 % 2 else C[2])
        l.rect(156, 90, 88, 2, O[2])
        l.rect(156, 92, 88, 1, O[0])
        l.rect(156, 113, 88, 5, H[1])
        l.rect(156, 113, 88, 1, H[3])

    def hueco(self, x, y):
        k = (x - 80) % 22.4 - 11.2
        return y >= 27 - math.sqrt(max(0, 1 - (k / 11.4) ** 2)) * 9

    def hueco_visita(self, x, y):
        k = (x - 32) % 28 - 14
        return y >= 22 - math.sqrt(max(0, 1 - (k / 14.2) ** 2)) * 10

    def barrotes(self, l, h):
        for x in (102, 124):
            barrote(l, h, x, 18, 1, 61, C[3])
            barrote(l, h, x + 1, 18, 1, 61, R[1])

    def barrotes_visita(self, l, h):
        for x in (87, 143, 199):
            barrote(l, h, x, 12, 2, 65, C[2])
            barrote(l, h, x + 1, 12, 1, 65, R[1])

    def mueble(self, l):
        # barra de sodas
        l.rect(67, 85, 92, 4, H[1])
        caja(l, 67, 85, 92, 3, (O[0], C[2], C[3]))
        l.rect(69, 89, 88, 29, H[1])
        for x in range(70, 156):
            q = (x - 70) % 9
            l.rect(x, 89, 1, 24, (L[0], L[1], L[2], L[3], L[3], L[2], L[1], L[0], V[1])[q])
        for y in (93, 108):
            l.rect(70, y, 86, 2, O[1])
            l.rect(70, y, 86, 1, O[2])
        l.rect(70, 113, 86, 5, H[2])
        l.rect(70, 113, 86, 1, H[3])
        l.disco(113, 101, 8, C[3])
        l.disco(113, 101, 7, R[1])
        helado(l, 110, 108, (1,))
        co.velador(l, (R[1], R[3], "fff6f4"), (O[0], O[1], O[2]), 6, (5, 9, 11, 13, 14, 15, 15), H[2], 85)
        # frasco de pitillos y sirope
        l.rect(98, 77, 8, 8, "d6eef2")
        l.rect(98, 77, 1, 8, C[3])
        for k, x in enumerate((99, 101, 103, 105)):
            for y in range(70 + k % 2 * 2, 80):
                l.punto(x, y, H[2] if y % 3 else C[3])
        l.rect(108, 78, 6, 7, H[2])
        l.rect(108, 78, 1, 7, H[3])
        l.rect(110, 75, 2, 3, C[2])

    def esquina(self, l):
        # el cono gigante de la entrada
        for j in range(44):
            w = round(26 * (1 - j / 50))
            for i in range(w):
                x, y = 345 - w // 2 + i, 70 + j
                c = K[1] if (x + y) % 7 == 0 or (x - y) % 7 == 0 else K[3] if i < w * 0.2 else K[2]
                l.punto(x, y, c)
        l.rect(338, 112, 15, 6, O[1])
        l.rect(338, 112, 15, 1, O[2])
        for y, r_, b in ((62, 14, 0), (46, 12, 1), (32, 9, 3)):
            a, c = SAB[b]
            l.disco(345, y, r_, a)
            l.disco(341, y - r_ // 3, r_ // 3, c)
            for i in range(-r_, r_ + 1, 4):
                l.disco(345 + i, y + r_ - 4 + abs(i) // 6, 2, a)
            motas(l, 345 - r_ + 3, y - r_ // 2, r_ * 2 - 6, r_, [H[2], "f8d25c", "7ab8e0", C[3]], 8, y)
        l.disco(346, 20, 4, H[2])
        l.punto(344, 18, C[3])
        l.punto(345, 18, H[3])
        l.linea([(347, 16), (351, 11)], V[0], 1)

    def adornos(self, l):
        co.banderines(l, 247, 326, 12, (R[1], C[3], "f8d25c", V[1]), H[1], 9, 3)

    def tapete(self, l):
        # oblea de fresa
        tapete_marco(l, [(1.2, C[3]), (1.6, R[0]), (0.6, C[3])], lambda x, y: R[3] if (x // 5 + y // 3) % 2 else R[2], X, None)
        for x, y, c in ((98, 135, 0), (120, 145, 1), (139, 133, 2), (160, 147, 3), (112, 131, 2), (226, 146, 1), (150, 140, 0), (90, 146, 3), (132, 148, 0), (182, 145, 2), (232, 138, 3)):
            l.rect(x, y, 4, 1, (H[2], V[1], "f8d25c", "7ab8e0")[c])
        cojin(l, (H[1], H[2], H[3], X))

    # --- el malecón con la feria
    def lejos(self, l, luces):
        pa.agua(l, 42, 62, ("4ca0c0", "6fc0d4", "a4e0e6", "f0fcfa"), 3, 110)
        for x, y, c in ((100, 45, 0), (60, 47, 1), (220, 45, 0), (24, 48, 1)):
            pa.velero(l, x, y, (H[2], C[2])[c], ((C[3], C[0]), (R[2], R[1]))[c])

    def medio(self, l, luces):
        # rueda, carrusel y muelle
        cx, cy, r = 134, 29, 20
        l.linea([(cx, cy), (cx - 11, 60)], C[0], 2)
        l.linea([(cx, cy), (cx + 11, 60)], C[1], 2)
        for q in (r, r - 3):
            for a in range(150):
                l.punto(round(cx + q * math.cos(a / 23.9)), round(cy + q * math.sin(a / 23.9)), C[3] if q == r else R[1])
        cab = (H[2], "f8d25c", V[1], "7ab8e0", R[1], "c4a0e0")
        for k in range(12):
            a = k * math.pi / 6
            x, y = cx + r * math.cos(a), cy + r * math.sin(a)
            l.linea([(cx, cy), (x, y)], C[1], 1)
        for k in range(12):
            a = k * math.pi / 6 + 0.26
            x, y = round(cx + r * math.cos(a)), round(cy + r * math.sin(a))
            l.rect(x - 1, y, 4, 3, cab[k % 6])
            l.rect(x - 1, y - 1, 4, 1, C[3])
            luces.append((x, y + 1, 2, 1, 0))
        l.disco(cx, cy, 2, H[2])
        luces.append((cx - 1, cy - 1, 2, 2, 0))
        l.rect(0, 58, 260, 3, K[2])
        l.rect(0, 58, 260, 1, K[3])
        for x in range(4, 260, 12):
            l.rect(x, 61, 2, 6, K[0])
        # carpas
        for x, w, c in ((168, 24, H[2]), (66, 22, "5aa8c4"), (202, 20, V[1]), (34, 24, R[1]), (96, 16, "f0b04c")):
            for j in range(9):
                a = round(w / 2 * (j + 1) / 9)
                for i in range(-a, a + 1):
                    l.punto(x + w // 2 + i, 40 + j, c if (i * 9 // (j + 1) + 40) // 5 % 2 else C[3])
            l.rect(x, 49, w + 1, 9, C[2])
            for i in range(x, x + w + 1):
                l.rect(i, 49, 1, 2 + i % 2, c if i // 3 % 2 else C[3])
            l.rect(x + w // 2 - 3, 52, 7, 6, B[0])
            luces.append((x + w // 2 - 3, 52, 7, 5, 0.1))
            l.rect(x + w // 2, 37, 1, 3, B[1])
            l.rect(x + w // 2 + 1, 37, 3, 2, c)

    def cerca(self, l, luces):
        l.rect(0, 64, 260, 10, "f0dcae")
        for x in range(260):
            a = 64 + round(math.sin(x / 11) * 0.9)
            l.punto(x, a - 1, "fffaf0")
            for y in range(65, 74):
                if trama(x, y) < 0.14:
                    l.punto(x, y, "dcc48c")
        for x, c in ((104, H[2]), (160, "5aa8c4"), (54, "f0b04c"), (222, R[1]), (18, V[1])):  # sombrillas
            l.rect(x, 56, 1, 14, C[0])
            for j, w in enumerate((5, 9, 13, 15)):
                for i in range(w):
                    l.punto(x - w // 2 + i, 54 + j, c if (i * 5 // w) % 2 == 0 else C[3])
            l.rect(x + 3, 69, 9, 2, C[3])
            l.rect(x + 3, 69, 9, 1, c)
        for x in (122, 146, 84, 194):
            pa.farol_calle(l, x, 72, 26, luces, "8a7a84", C[3])
        for x0, x1 in ((84, 122), (122, 146), (146, 194), (194, 260), (0, 84)):
            for x in range(x0, x1):
                t = (x - x0) / (x1 - x0)
                y = 45 + round(4 * math.sin(t * math.pi))
                l.punto(x, y, B[1])
                if x % 5 == 0:
                    l.punto(x, y + 1, ("f8d25c", H[3], C[3])[x // 5 % 3])
                    luces.append((x, y + 1, 1, 1, 0))

    def porche(self):
        def cartel(l, x, y):
            l.disco(x + 10, y + 16, 8, X)
            l.disco(x + 10, y + 16, 7, C[3])
            helado(l, x + 7, y + 23, (0,))
            for k in range(5):
                caja(l, x + 3, y + 40 + k * 4, 14, 3, (R[0], C[2], C[3]))

        def cono(l, c):
            t = Lienzo(36, 50)
            for j in range(20):
                w = round(18 * (1 - j / 26))
                for i in range(w):
                    x, y = 18 - w // 2 + i, 24 + j
                    t.punto(x, y, K[1] if (x + y) % 6 == 0 or (x - y) % 6 == 0 else K[3] if i < w * 0.2 else K[2])
            for y, r_, b in ((20, 9, 0), (10, 7, 3)):
                t.disco(18, y, r_, SAB[b][0])
                t.disco(15, y - 2, 2, SAB[b][1])
            t.disco(18, 3, 2, H[2])
            t.rect(12, 44, 13, 3, O[1])
            t.contorno(X)
            l.pegar(t, 221, 63)

        return dict(
            borde=X, pared=L, piso=("b8707a", H[2], C[2], C[2], C[3]), madera=(R[0], R[0], R[1], C[2], C[3]), poste=(R[0], C[1], C[3]),
            banca=(O[0], H[1], H[2], H[2], H[3]), jardinera=(R[0], R[1], R[2]), cortina=(H[1], H[2], H[3]), hojas=V,
            flores=(R[2], C[3], "f8d25c"), tapete=(C[2], H[2], R[1]),
            farol=co.farol_colgante(X, (K[1], K[2], K[3]), (9, 9, 7, 5), 14, (4, 4)), cubierta=co.toldo(X, (V[1], L[0], L[2]), (C[0], C[2], C[3]), 9),
            hoja=co.puerta(X, (R[0], R[1], R[2]), None, O[2], None, detalle=cartel),
            baranda=co.baranda(X, (C[0], C[1], C[3]), 12, 1, "hierro"), objeto=cono,
        )

    def visita(self, l):
        co.alfeizar(l, (O[0], C[2], C[3]))
        for x0 in (2, 240):
            for k, y in enumerate((36, 57, 77)):
                l.rect(x0, y, 18, 2, O[1])
                l.rect(x0, y, 18, 1, C[3])
                copa_(l, x0, y, (k + x0) % 6)
                copa_(l, x0 + 9, y, (k * 2 + 1 + x0) % 6)
        copa_(l, 44, 78, 0)
        copa_(l, 55, 78, 2)
        l.rect(204, 68, 8, 10, "d6eef2")
        for k, x in enumerate((205, 207, 209, 211)):
            for y in range(62 + k % 2 * 2, 72):
                l.punto(x, y, H[2] if y % 3 else C[3])

    def objetos(self):
        def nev(l):
            # congelador rosado con ventana de paletas
            l.rect(4, 5, 21, 17, X)
            l.rect(5, 6, 19, 15, "d6f0f4")
            for k, c in enumerate((0, 5, 3, 4)):
                x = 6 + k * 5
                l.rect(x, 9, 3, 7, SAB[c][0])
                l.punto(x, 9, SAB[c][1])
                l.rect(x + 1, 16, 1, 3, K[2])
            for k in range(5):
                l.punto(17 + k, 12 - k, C[3])
            helado(l, 9, 60, (0, 1))
            l.rect(1, 31, 28, 2, C[2])

        def cromo(l):
            l.rect(0, 38, 61, 5, X)
            caja(l, 1, 39, 59, 3, O)
            l.rect(27, 43, 7, 8, X)
            l.rect(28, 43, 5, 8, O[1])
            l.rect(28, 43, 2, 8, O[2])
            l.rect(16, 50, 29, 3, X)
            l.rect(17, 50, 27, 2, O[1])
            l.rect(17, 50, 27, 1, O[2])

        def mesa(l):
            l.rect(6, 2, 23, 5, X)  # banana split
            l.rect(7, 4, 21, 2, "d6eef2")
            l.rect(8, 3, 19, 1, "f8d25c")
            for k, b in enumerate((0, 1, 2)):
                l.rect(10 + k * 6, 1, 5, 3, SAB[b][0])
                l.rect(10 + k * 6, 1, 3, 1, SAB[b][1])
                l.punto(12 + k * 6, 0, H[2])
            l.rect(40, 5, 12, 2, X)
            l.rect(41, 5, 10, 1, C[3])
            l.rect(42, 3, 8, 2, K[2])
            l.rect(43, 2, 6, 1, K[3])
            l.rect(45, 0, 2, 2, H[2])

        def cer(l, on):
            l.disco(10, 13, 2, X)
            l.rect(9, 12, 3, 3, H[2])
            l.punto(9, 12, H[3])

        f, fa = ob.lampara(X, O[1], ("f0a0b0", "ffd0d6", "fff4f0"), (R[0], R[1], R[2]), (7, 11, 13, 15, 17, 17, 19, 19), 15, None, (C[3], C[3], H[2]), True, cer)
        return dict(
            heladera=ob.nevera(X, (R[0], R[1], R[2]), O, corte=0, redonda=5, pie=H[1], detalle=nev),
            tele=ob.tele(X, (V[1], L[0], L[2]), mando=(O[0], C[2], C[3]), mueble=cromo, redonda=5, marco=B[0], antena=O[1], perilla=(H[1], H[2], C[3])),
            mesita=ob.mesita(X, (O[0], C[2], C[3]), mesa, "abierta", None),
            balde=ob.balde(X, (C[0], C[2], C[3]), "metal", [(3, 3, 6, 5, L[1]), (9, 4, 6, 4, R[2])], banda=(H[1], H[2], H[3])),
            radio=ob.tocadiscos(X, (H[1], H[2], H[3]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (H[1], H[2], H[3]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (R[0], R[1], R[3]), ("e8dcd0", "fffaf4"), ("5aa8c4", "94d4e0"), "tela", (O[0], C[1], C[3]), detalle=lambda l: [l.rect(x, y, 3, 1, (H[2], V[1], "f8d25c", "7ab8e0")[(x + y) % 4]) for x, y in ((9, 5), (22, 4), (36, 5), (50, 4), (12, 47), (28, 48), (44, 47), (4, 16), (57, 22), (4, 34), (57, 38))]),
            calendario=ob.calendario(X, (R[0], R[1], R[2]), (C[0], C[3]), O, "anillos"),
            botiquin=ob.botiquin(X, (C[0], C[2], C[3]), (L[0], L[1], L[3]), cruz=H[2], placa=C[3], tipo="gabinete", metal=O[0]),
            camara=ob.camara(X, (V[1], L[0], L[2]), O, "telemetro"),
            reloj=ob.reloj(X, (K[1], K[2], K[3]), (C[1], C[3]), B[0], H[2], "flor"),
        )


CUARTO = Heladeria
