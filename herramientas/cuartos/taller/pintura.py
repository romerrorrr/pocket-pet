"""Painter's studio: pared lavanda, pino crudo, cobalto y naranja de cadmio, con la luz pareja del norte."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "231f2e"
L = ("bdb8d0", "d2cee0", "e0ddea", "eeecf4")  # lavanda claro
A = ("8a5f3a", "b9875a", "d7ab78", "ecc998", "f8e2bc")  # pino
K = ("1f2f6e", "2f4aa4", "5575cc", "93abe6")  # cobalto
N = ("b04a24", "e6743a", "f79f5e", "ffd0a0")  # naranja
C = ("d3cbbc", "ece6d8", "f9f6ec", "ffffff")
O = ("8a6226", "d2a044", "f5d98c")
TINTAS = (K[1], N[1], "e8c33c", "c8425a", "3f9a78", "8a5cb0", C[3], "6fc0d8")


def pincel(l, x, y, alto, c):
    l.rect(x, y - alto, 1, alto, A[2])
    l.rect(x, y - alto - 3, 1, 2, c)
    l.punto(x, y - alto - 1, "c9c9d0")


def frasco(l, x, y, sem=1, w=8, h=7):
    r = random.Random(sem)
    for k in range(3):
        pincel(l, x + 2 + k * 2, y - h + 1, r.randint(4, 8), r.choice(TINTAS))
    l.rect(x, y - h, w, h, "b9d4e0")
    l.rect(x, y - h, 1, h, "eaf6fa")
    l.rect(x + w - 1, y - h, 1, h, "8fb0c0")
    l.rect(x + 1, y - 4, w - 2, 3, r.choice(("9fb0d8", "e8b8a0", "b8d8b8")))


def lienzo_mar(l, x, y, w, h):
    """El cuadro a medio terminar: un atardecer en la costa."""
    ban = ((0.2, "7a6cc0"), (0.34, "b888c8"), (0.46, "f0a0a4"), (0.56, "ffc98c"), (0.72, K[2]), (0.86, K[1]), (1, "2f8a90"))
    for j in range(h):
        for i in range(w):
            t = j / h + (trama(x + i, y + j) - 0.5) * 0.07 + math.sin(i / 5 + j) * 0.012
            c = next((c for a, c in ban if t <= a), ban[-1][1])
            if t > 0.93 and i > w * 0.2 and math.sin(i / 3) > -0.2:
                c = C[2]
            l.punto(x + i, y + j, c)
    l.disco(x + w * 2 // 3, y + round(h * 0.5), 6, "fff0b8")
    for j in range(round(h * 0.57), round(h * 0.85), 2):
        l.rect(x + w * 2 // 3 - 5 + j % 3, y + j, 8 - j % 4, 1, "ffd9a0")
    for i in range(4):
        q = x + 6 + i * 3
        l.rect(q, y + h - 1, 1, 3 + i % 3, "2f8a90")


class Pintura(Cuarto):
    id = "pintura"
    X = X
    foco = 98
    sol = (164, 14)
    nubes = ((100, 11, 26), (138, 17, 30), (30, 18, 24), (200, 10, 28))
    muro_id = ("lienzo", "Big canvas & swatches", "Furniture", "piso")
    esquina_id = ("caballete", "Easel & paints", "Furniture", "piso")
    ventana_nombre = "North window & flat files"
    marco_capas = ((C[3], C[2], C[1]), (K[3], K[2], K[1]), (K[2], K[1], K[0]), (K[2], K[1], K[0]))
    marco_borde = K[0]
    nevera_marco = (N[2], A[3])
    pared = staticmethod(pintada(L, 6))

    def zocalo(self, l, x, y, w, h):
        tablas((A[1], A[2], A[3]), 12, A[1], A[4], 0.25)(l, x, y, w, h)
        l.rect(x, y, w, 1, A[4])
        l.rect(x, y + 1, w, 2, C[2])
        l.rect(x, y + 3, w, 1, A[0])
        l.rect(x, y + h - 3, w, 1, A[4])
        l.rect(x, y + h - 2, w, 2, A[0])
        for q in range(x - x % 48, x + w, 48):  # salpicaduras
            for a, b, c, t in ((7, 8, 0, 3), (19, 14, 1, 2), (31, 9, 4, 2), (40, 15, 3, 3)):
                if x <= q + a and q + a + t <= x + w and b < h - 4:
                    l.rect(q + a, y + b, t, 2, TINTAS[c])
                    l.punto(q + a + 1, y + b - 1, TINTAS[c])
                    l.punto(q + a + 1, y + b + 2, TINTAS[c])

    def piso(self, l, x, y, w, h, plano=False):
        duela(("a3a7bd", "b6bace", "c6cadb"), "868aa4", "cfd3e2", 58)(l, x, y, w, h, plano)
        r = random.Random(12)
        for _ in range(w * h // 260):
            q = (x + r.randrange(max(1, w - 4)), y + r.randrange(max(1, h - 2)), r.choice((1, 2, 3)))
            l.rect(q[0], q[1], q[2], 1, r.choice(TINTAS))

    def techo(self, l, w):
        l.rect(0, 0, w, 12, C[2])
        l.rect(0, 10, w, 1, C[0])
        l.rect(0, 11, w, 1, L[0])
        for x in range(10, w, 40):
            veta(l, x, 0, 10, 11, (A[1], A[2], A[3]), True, x)
            l.rect(x, 0, 1, 11, A[4])
            l.rect(x + 9, 0, 1, 11, A[0])
            l.rect(x, 10, 10, 1, A[0])
        l.rect(0, 3, w, 2, A[2])
        l.rect(0, 3, w, 1, A[4])
        l.rect(0, 5, w, 1, A[0])

    def izquierda(self, l):
        # bastidores apoyados
        for x, y, w, c in ((0, 60, 25, K[2]), (0, 72, 18, N[2]), (0, 82, 12, "e8c33c")):
            l.rect(x, y, w, 118 - y, A[1])
            l.rect(x, y, w - 2, 116 - y, C[2])
            l.rect(x, y + 3, w - 5, 110 - y, c)
            l.rect(x, y + 14, w - 5, 6, C[1])
        for k in range(3):
            l.rect(3, 20 + k * 11, 20, 9, A[1])
            l.rect(4, 21 + k * 11, 18, 7, (N[2], K[2], "8fc8a0")[k])
            l.disco(12, 25 + k * 11, 2, C[2])

    def muro(self, l):
        # tablón de pino con la carta de colores, y el lienzo grande abajo
        l.rect(154, 11, 92, 107, A[0])
        duelas_h((A[2], A[3], A[4]), 9, A[2], None, 44)(l, 156, 13, 88, 105)
        l.rect(154, 11, 92, 2, A[4])
        l.rect(154, 13, 1, 105, A[4])
        l.rect(211, 15, 27, 36, C[1])
        l.rect(211, 50, 27, 1, A[1])
        ramp = [K, N, ("a07c10", "d2a81c", "e8c33c", "f8e48c"), ("8a2438", "c8425a", "e87a88", "f8bcc0"), ("20584a", "3f9a78", "78c49c", "b8e4c4")]
        for i in range(5):
            for j in range(4):
                l.rect(213 + i * 5, 17 + j * 7, 4, 6, ramp[i][j])
        l.rect(223, 46, 5, 3, "d8d8e0")
        for x in (190, 197, 204):
            pincel(l, x, 54, 12, TINTAS[x % 5])
        co.repisa(l, 157, 56, 86, (A[0], C[2], C[3]), False)
        # lienzo
        l.rect(158, 63, 84, 54, A[0])
        l.rect(159, 64, 82, 52, C[2])
        lienzo_mar(l, 161, 66, 78, 45)
        l.rect(157, 116, 86, 2, A[1])

    def hueco(self, x, y):
        return y >= 18 + max(0, (112 - x)) * 0.72

    def hueco_visita(self, x, y):
        return y >= 12 + max(0, (92 - x)) * 0.5

    def barrotes(self, l, h):
        for x in (96, 113, 130):
            barrote(l, h, x, 18, 1, 61, C[3])
            barrote(l, h, x + 1, 18, 1, 61, K[1])
        for y in (40, 60):
            barrote(l, h, 80, y, 67, 1, C[3])
            barrote(l, h, 80, y + 1, 67, 1, K[1])

    def barrotes_visita(self, l, h):
        for x in range(64, 228, 33):
            barrote(l, h, x, 12, 1, 65, C[3])
            barrote(l, h, x + 1, 12, 1, 65, K[1])
        for y in (34, 56):
            barrote(l, h, 32, y, 196, 1, C[3])
            barrote(l, h, 32, y + 1, 196, 1, K[1])

    def mueble(self, l):
        # planera de cajones anchos
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[2], A[4], C[2]))
        caja(l, 70, 89, 86, 26, (K[0], K[1], K[2]))
        for j in range(4):
            y = 91 + j * 6
            l.rect(72, y, 82, 5, K[0])
            l.rect(73, y, 80, 4, K[2])
            l.rect(73, y, 80, 1, K[3])
            for x in (88, 128):
                l.rect(x, y + 1, 9, 2, C[2])
                l.rect(x + 3, y + 3, 3, 1, O[1])
        for x in (72, 111, 149):
            l.rect(x, 115, 4, 3, A[1])
        l.rect(141, 90, 7, 3, N[1])  # papel que se sale del cajón
        co.velador(l, ("e6b48a", "ffdfc0", "fff4e6"), (K[0], K[1], K[3]), 7, (5, 7, 9, 11, 12, 13, 14, 15), N[1], 85)
        frasco(l, 96, 85, 3, 8, 8)
        frasco(l, 106, 85, 6, 7, 6)

    def esquina(self, l):
        # caballete con una pera, y carrito de pinturas
        for a, b in (((336, 117), (346, 34)), ((358, 117), (348, 34)), ((347, 117), (347, 30))):
            l.linea([a, b], A[1], 2)
            l.linea([(a[0], a[1]), (b[0], b[1])], A[3], 1)
        l.rect(331, 44, 29, 40, A[0])
        l.rect(332, 45, 28, 38, C[3])
        l.rect(334, 47, 25, 34, "8fc4c8")
        l.rect(334, 68, 25, 13, N[2])
        for j, w in enumerate((2, 4, 5, 5, 6, 8, 10, 11, 12, 12, 12, 11, 9, 6)):
            l.rect(346 - w // 2, 55 + j, w, 1, "e8c33c")
            l.rect(346 - w // 2, 55 + j, max(1, w // 4), 1, "f8e48c")
            l.rect(346 - w // 2 + w - max(1, w // 4), 55 + j, max(1, w // 4), 1, "b9922a")
        l.linea([(346, 54), (348, 50)], A[0], 1)
        l.rect(349, 50, 4, 2, "3f9a78")
        l.rect(339, 69, 14, 2, N[1])
        l.rect(330, 84, 30, 3, A[3])
        l.rect(330, 86, 30, 1, A[0])
        for k, x in enumerate((332, 337, 352)):
            l.rect(x, 80, 3, 4, TINTAS[k])
        caja(l, 312, 100, 20, 18, (A[0], A[2], A[4]))
        for k in range(4):
            l.rect(314 + k * 4, 102, 3, 5, TINTAS[k + 1])
            l.rect(314 + k * 4, 101, 3, 1, C[2])
        frasco(l, 314, 100, 5, 7, 6)
        l.rect(313, 109, 18, 1, A[0])

    def adornos(self, l):
        for x in range(247, 326):  # pinceladas de prueba en la pared
            if x % 13 == 4 and x > 258:
                l.rect(x, 71 + x % 3, 1, 1, L[0])
        for x, y, c in ((254, 30, 1), (330, 60, 0), (250, 86, 4), (334, 24, 3), (346, 22, 2)):
            l.rect(x, y, 5, 2, TINTAS[c])
            l.rect(x + 1, y - 1, 3, 1, TINTAS[c])
            l.rect(x + 1, y + 2, 1, 2, TINTAS[c])

    def tapete(self, l):
        # lona de pintor
        tapete_marco(l, [(1, C[0])], lambda x, y: C[2] if (x * 3 + y * 5) % 11 else C[1], X)
        r = random.Random(21)
        for _ in range(26):
            x, y, c = r.randrange(88, 232), r.randrange(128, 149), r.choice(TINTAS[:6])
            w = r.randint(2, 7)
            l.rect(x, y, w, 2, c)
            l.rect(x + 1, y - 1, max(1, w - 2), 1, c)
            l.punto(x + w + 1, y + 2, c)
        l.linea([(96, 146), (112, 140), (126, 146), (142, 139)], N[1], 2)
        cojin(l, (K[0], K[1], K[2], X))

    # --- tejados de la ciudad
    def lejos(self, l, luces):
        pa.cerros(l, 38, 3, "a9b6cc", 30, 0.2, 1)
        # basílica en la colina
        for x in range(150, 200):
            a = round(6 * math.sin((x - 150) / 50 * math.pi))
            l.rect(x, 40 - a, 1, 20, "9cae9c")
        l.rect(166, 26, 19, 10, "f0ecf0")
        for cx, w, y in ((175, 9, 17), (167, 5, 22), (183, 5, 22)):
            for j in range(w):
                q = round(w / 2 * math.sqrt(1 - ((w - j) / w) ** 2))
                l.rect(cx - q, y + j, q * 2 + 1, 1, "fffdf8")
                l.punto(cx + q, y + j, "cfc8d8")
            l.rect(cx, y - 2, 1, 3, "cfc8d8")
        for x in range(168, 184, 4):
            l.rect(x, 30, 2, 5, "b9b0c8")
        for i, x in enumerate(range(-4, 262, 13)):
            y = 41 + (i * 7) % 5
            l.rect(x, y, 13, 20, ("d9d2d8", "e6dcd0", "ccd0dc")[i % 3])
            l.rect(x, y - 2, 13, 2, "8d9ab0")

    def medio(self, l, luces):
        cs = [("f0e2cc", "cfbfa6"), ("e4d0c4", "c0a89c"), ("dcdce6", "b6b6c6"), ("f3d9b4", "d2b48c")]
        P = [("7c8cab", "5f6d8c", "a3b2cc"), ("b86a4c", "93503a", "d68c6c")]
        x = -6
        for i, w in enumerate((23, 19, 25, 18, 22, 24, 17, 23, 20, 25, 18, 22, 24)):
            y = 45 + (i * 5) % 8
            c, t = cs[i % 4], P[(i * 2 + i // 3) % 2]
            l.rect(x, y, w, 74 - y, c[0])
            l.rect(x + w - 3, y, 3, 74 - y, c[1])
            for j in range(7):  # mansarda
                q = max(0, 3 - j // 2)
                l.rect(x + q, y - 7 + j, w - q * 2, 1, t[2] if j == 0 else t[0] if j < 6 else t[1])
            for q in range(x + 4, x + w - 5, 7):
                l.rect(q, y - 6, 4, 5, C[2])
                l.rect(q + 1, y - 5, 2, 4, "56647c")
                luces.append((q + 1, y - 5, 2, 4, ((q * 5 + i) % 10) / 10))
                for yy in range(y + 3, 72, 8):
                    l.rect(q, yy, 3, 4, "56647c")
                    l.rect(q, yy + 4, 3, 1, c[1])
                    luces.append((q, yy, 3, 4, ((q * 3 + yy) % 10) / 10))
            for q in (x + 3, x + w - 7):  # chimeneas
                l.rect(q, y - 12, 5, 6, "c98a68" if i % 2 else "d9b48c")
                l.rect(q, y - 12, 5, 1, "8a5a48")
                l.rect(q + 1, y - 14, 1, 2, "a8583c")
                l.rect(q + 3, y - 14, 1, 2, "a8583c")
            x += w

    def cerca(self, l, luces):
        # terraza con materas y un gato
        l.rect(0, 68, 260, 6, "8d9ab0")
        l.rect(0, 68, 260, 1, "c3cede")
        for x in range(0, 260, 9):
            l.rect(x, 69, 1, 5, "6f7c96")
        for x in (102, 154, 60, 206, 20, 246):
            l.rect(x, 62, 8, 6, "c06a48")
            l.rect(x, 62, 8, 1, "e09a74")
            pa.arbusto(l, x - 1, 61, 10, ("3f7050", "5c9464", "8cbc78"), x, ("f79f5e", "ffffff", "c8425a")[x % 3])
        for a, b, w, h in ((186, 62, 8, 6), (184, 59, 5, 5), (194, 66, 5, 1)):
            l.rect(a, b, w, h, "3a3448")
        l.punto(184, 58, "3a3448")
        l.punto(188, 58, "3a3448")

    def porche(self):
        def puerta(l, x, y):
            l.disco(x + 9, y + 47, 6, A[1])
            l.disco(x + 9, y + 47, 5, A[3])
            for a, b, c in ((6, 45, 0), (10, 43, 1), (12, 47, 2), (7, 50, 3), (11, 50, 4)):
                l.rect(x + a, y + b, 2, 2, TINTAS[c])

        def cuadros(l, c):
            for x, y, w, h, k in ((224, 84, 22, 26, 0), (236, 92, 18, 18, 1)):
                l.rect(x, y, w, h, X)
                l.rect(x + 1, y + 1, w - 2, h - 2, C[2])
                if k:
                    l.rect(x + 3, y + 3, w - 6, h - 6, "8fc4c8")
                    l.rect(x + 3, y + 11, w - 6, 4, N[2])
                    l.disco(x + 9, y + 9, 3, "e8c33c")
                else:
                    lienzo_mar(l, x + 2, y + 2, w - 4, h - 7)

        return dict(
            borde=X, pared=L, piso=("868aa4", "a3a7bd", "b6bace", "c6cadb", "cfd3e2"), madera=(K[0], K[0], K[1], K[2], K[3]),
            poste=(A[1], A[2], A[4]), banca=A, jardinera=(N[0], N[1], N[2]), cortina=(C[0], C[1], C[3]),
            hojas=("3f7050", "5c9464", "8cbc78"), flores=("e8c33c", "c8425a", K[3]), tapete=(C[2], N[1], K[1]),
            farol=co.farol_colgante(X, (K[0], K[1], K[3]), (5, 5, 9, 13, 13), 14), cubierta=co.techo_liso(X, (K[0], K[1], K[2]), N[1]),
            hoja=co.puerta(X, (N[0], N[1], N[2]), ("cfe0ea", "ecf4f8"), O[2], (3, 3, 14, 32), True, None, puerta),
            baranda=co.baranda(X, (A[0], A[2], A[4]), 9, 3, "recta"), objeto=cuadros,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], A[2], A[4]))
        for k, x0 in enumerate((2, 240)):
            for j in range(3):
                y = 18 + j * 20
                l.rect(x0, y, 18, 17, A[1])
                l.rect(x0 + 1, y + 1, 16, 15, C[2])
                c = TINTAS[(j * 2 + k * 3) % 6]
                l.rect(x0 + 3, y + 3, 12, 11, c)
                l.disco(x0 + 8 + j, y + 8, 3, TINTAS[(j + 2 + k) % 6])
                l.rect(x0 + 3, y + 11, 12, 3, TINTAS[(j + 4) % 6])
        frasco(l, 44, 78, 3, 9, 9)
        frasco(l, 56, 78, 8, 8, 7)
        frasco(l, 204, 78, 5, 9, 9)

    def objetos(self):
        def nev(l):
            # nevera blanca pintada a mano
            for x, y, w, h, c in ((4, 34, 9, 3, 0), (6, 38, 13, 3, 7), (4, 58, 16, 4, 4), (9, 62, 14, 3, 0), (15, 8, 7, 3, 1), (4, 18, 5, 3, 2)):
                l.rect(x, y, w, h, TINTAS[c])
                l.rect(x + 1, y - 1, w - 3, 1, TINTAS[c])
            l.disco(12, 48, 5, "e8c33c")
            l.disco(12, 48, 3, N[1])
            for a in range(8):
                l.rect(12 + round(7 * math.cos(a * 0.785)), 48 + round(7 * math.sin(a * 0.785)), 1, 1, "e8c33c")
            l.rect(4, 62, 2, 3, TINTAS[4])
            l.rect(17, 65, 1, 4, K[1])

        def caballete(l):
            l.rect(0, 37, 61, 5, X)
            caja(l, 1, 38, 59, 3, (A[1], A[2], A[4]))
            for x, s in ((6, 1), (50, -1)):
                for j in range(11):
                    q = round(j * 0.45)
                    for a in (-q, q):
                        l.rect(x + 1 + a, 42 + j, 3, 1, X)
                for j in range(10):
                    q = round(j * 0.45)
                    for a in (-q, q):
                        l.rect(x + 2 + a, 42 + j, 1, 1, A[3])
            for k in range(6):
                l.rect(20 + k * 4, 43, 3, 7, X)
                l.rect(20 + k * 4, 44, 3, 5, TINTAS[k])
            l.rect(18, 50, 26, 2, X)
            l.rect(18, 50, 26, 1, A[2])

        def mesa(l):
            # paleta y acuarelas
            l.rect(5, 4, 21, 3, X)
            l.rect(6, 4, 19, 2, A[3])
            for k in range(6):
                l.rect(7 + k * 3, 3, 2, 2, TINTAS[k])
            l.rect(31, 4, 8, 3, X)
            l.rect(32, 5, 6, 1, C[2])
            l.rect(44, 1, 7, 6, X)
            l.rect(45, 2, 5, 4, "b9d4e0")
            l.rect(45, 4, 5, 2, "9fb0d8")
            l.rect(46, 0, 1, 2, N[1])
            l.rect(48, 0, 1, 2, A[3])

        f, fa = ob.lampara(X, "9aa0b4", ("c9d0e0", "f4f6fc", "ffffff"), ("8a90a8", "b0b6ca", "d2d6e4"), (5, 5, 7, 9, 13, 17, 19, 19), 15, (K[0], K[1], K[3]), (N[1],), True)
        return dict(
            heladera=ob.nevera(X, (C[0], C[2], C[3]), ("8c90a4", "c4c8d6", "ffffff"), corte=26, redonda=2, pie=K[1], detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(K[0], K[1], K[2]), mueble=caballete, redonda=1, marco=A[0], perilla=(N[0], N[1], N[3]), detalle=lambda l: [l.rect(x, y, 3, 1, TINTAS[c]) for x, y, c in ((5, 9, 0), (30, 8, 3), (4, 36, 1))]),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "recta"),
            balde=ob.balde(X, ("8c90a4", "b4b8c8", "e2e4ee"), "metal", [(3, 4, 6, 4, K[2]), (9, 3, 6, 5, C[2])], asa=True, banda=(N[0], N[1], N[2])),
            radio=ob.tocadiscos(X, (N[0], N[1], N[2]), True, tipo="radio", metal=(C[0], C[1], C[3])),
            radio_apagada=ob.tocadiscos(X, (N[0], N[1], N[2]), False, tipo="radio", metal=(C[0], C[1], C[3])),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[3], A[4]), (C[0], C[2]), (K[2], "8fc4d8"), "tela", (C[0], C[1], C[3]), detalle=lambda l: [l.rect(12 + k * 6, 47, 4, 3, TINTAS[k]) for k in range(7)]),
            calendario=ob.calendario(X, (K[0], K[1], K[2]), (C[0], C[3]), O, "clip", lambda l: [l.rect(3 + k * 3, 6, 2, 2, TINTAS[k + 1]) for k in range(4)]),
            botiquin=ob.botiquin(X, (A[0], A[2], A[4]), cruz="c8425a", placa=C[3], tipo="maletin", metal=O[1]),
            camara=ob.camara(X, (K[0], K[1], K[2]), ("8c90a4", "c4c8d6", "ffffff"), "reflex"),
            reloj=ob.reloj(X, (A[1], A[2], A[4]), (C[1], C[3]), K[0], N[1], "cuadrado"),
        )


CUARTO = Pintura
