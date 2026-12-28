"""Wuzhen canal house: cal blanca, madera casi negra y telas teñidas de índigo sobre el canal."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "17151c"
L = ("d4d0c0", "e6e2d2", "f0ecde", "faf7ec")  # cal
A = ("2f1c16", "4a2e22", "6a4430", "906444", "b88c5e")  # madera oscura
I = ("1c2f5a", "2a4682", "4566a8", "86a3d2", "c6d6ee")  # índigo
R = ("8c2a2a", "c4403a", "e87258")  # farol
C = ("cfc8b8", "ebe6da", "faf7ee")
P = ("7c868c", "98a2a6", "b0b9ba", "c8cfce")  # piedra
O = ("8a6226", "d2a044", "f5d98c")
V = ("3f6a54", "5f8f68", "8cb882")


def flor_indigo(l, x, y, c=I[4]):
    for a, b in ((0, -2), (0, 2), (-2, 0), (2, 0), (-1, -1), (1, 1), (-1, 1), (1, -1)):
        l.punto(x + a, y + b, c)
    l.punto(x, y, C[2])


def tela(l, x, y, w, h, tipo=0, base=I[1], dib=I[4]):
    """Tela estampada con reserva: blanco sobre azul."""
    for j in range(h):
        for i in range(w):
            u = math.sin((i + 1) / 2.6 + tipo)
            c = base if u > -0.75 else {C[1]: C[0], I[3]: I[2]}.get(base, I[0])
            a, b = i % 10, (j + (i // 10 % 2) * 5) % 10
            if tipo == 0 and (abs(a - 5) + abs(b - 5) == 2 or (a, b) == (5, 5)):
                c = dib
            elif tipo == 1 and (i + j) % 6 == 0 and (i - j) % 6 in (0, 1):
                c = dib
            elif tipo == 2 and j % 8 in (2, 3) and i % 4 < 2:
                c = dib
            elif tipo == 3 and j % 7 == round(2 + 1.6 * math.sin(i / 2.2)):
                c = dib
            if j in (1, h - 3) or j == h - 2 and i % 2:
                c = dib
            l.punto(x + i, y + j, c)
    l.rect(x, y + h - 1, w, 1, I[0])


def celosia(l, x, y, w, h, c, paso=6):
    """Reja de madera con cuadros quebrados."""
    for j in range(h):
        for i in range(w):
            a, b = i % (paso * 2), j % (paso * 2)
            if a == 0 or b == 0 or (a == paso and b < paso) or (b == paso and a > paso):
                l.punto(x + i, y + j, c)


class Wuzhen(Cuarto):
    id = "wuzhen"
    X = X
    foco = 88
    horizonte = 44
    sol = (152, 12)
    cielos = dict(dia=("8fb4cc", "aecbd8", "cddfe2", "eaeee6"))
    nubes = ((94, 12, 28), (150, 20, 22), (20, 20, 24), (204, 13, 26))
    muro_id = ("telas", "Indigo cloth rack", "Wall", "pared")
    esquina_id = ("tinajas", "Rice wine jars", "Decor", "piso")
    ventana_nombre = "Lattice window & long table"
    marco_capas = ((A[4], A[2], A[1]), (A[3], A[2], A[1]), (A[3], A[1], A[0]), (A[4], A[2], A[0]))
    marco_borde = A[0]
    nevera_marco = (I[3], A[3])
    pared = staticmethod(pintada(L, 4))

    def zocalo(self, l, x, y, w, h):
        tablas((A[1], A[2], A[2]), 12, A[0], A[3], 0.25)(l, x, y, w, h)
        l.rect(x, y, w, 1, A[4])
        l.rect(x, y + 1, w, 2, A[2])
        l.rect(x, y + 3, w, 1, A[0])
        for q in range(x - x % 12, x + w, 12):
            for i in range(2, 11):
                if x <= q + i < x + w:
                    l.punto(q + i, y + 6, A[4] if i % 2 else A[1])
                    l.punto(q + i, y + 8, A[4] if i % 2 == 0 else A[1])
        l.rect(x, y + h - 2, w, 1, A[3])
        l.rect(x, y + h - 1, w, 1, A[0])

    piso = staticmethod(baldosas((P[1], P[2], "a4aeb1"), P[0], (P[2], P[3], P[2]), 26, None, True))

    def techo(self, l, w):
        veta(l, 0, 0, w, 10, (A[0], A[1], A[2]), False, 3)
        l.rect(0, 8, w, 1, A[3])
        l.rect(0, 9, w, 2, A[1])
        l.rect(0, 11, w, 1, L[0])
        for x in range(4, w, 60):  # ménsulas talladas
            caja(l, x, 0, 8, 12, (A[0], A[2], A[4]))
            for k in range(3):
                l.rect(x - 6 + k * 2, 9 + k, 3, 2, A[2])
                l.rect(x + 11 - k * 2, 9 + k, 3, 2, A[2])
            l.rect(x + 3, 3, 2, 5, O[1])
        for x in range(20, w, 60):
            celosia(l, x, 2, 37, 6, A[3], 3)

    def izquierda(self, l):
        # hoja de puerta con celosía
        for x in (0, 15):
            caja(l, x, 14, 15, 104, (A[0], A[2], A[4]))
            l.rect(x + 2, 18, 11, 46, C[1])
            celosia(l, x + 2, 18, 11, 46, A[1], 5)
            caja(l, x + 2, 70, 11, 40, (A[3], A[1], A[0]))
        l.disco(13, 67, 1, O[1])
        l.disco(17, 67, 1, O[1])

    def muro(self, l):
        # caña de bambú con telas secándose
        for x in (155, 242):
            caja(l, x, 11, 3, 107, (A[0], A[2], A[4]))
        l.rect(158, 11, 84, 107, L[1])
        for x in range(158, 242):
            for y in range(11, 118):
                if trama(x, y) < 0.16:
                    l.punto(x, y, L[0])
        l.rect(152, 13, 96, 3, "a8b068")
        l.rect(152, 13, 96, 1, "d2d890")
        for x in range(160, 246, 18):
            l.rect(x, 13, 1, 3, "7c8444")
        for k, (x, w, h, t) in enumerate(((159, 17, 98, 1), (177, 14, 88, 3), (192, 16, 100, 0), (209, 14, 92, 2), (224, 17, 98, 1))):
            b, d = ((I[1], I[4]), (C[1], I[2]), (I[3], C[2]), (C[1], I[1]), (I[1], I[4]))[k]
            tela(l, x, 14, w, h, t, b, d)
            for q in (x + 2, x + w - 3):
                l.rect(q, 12, 1, 4, A[3])
        co.repisa(l, 157, 56, 86, (A[0], A[2], A[4]), True)

    def hueco(self, x, y):
        return True

    def barrotes(self, l, h):
        # celosía arriba y a los lados; el centro queda abierto
        for y in range(18, 79):
            for x in range(80, 147):
                if y < 29 or x < 86 or x > 140:
                    a, b = (x - 80) % 6, (y - 18) % 6
                    if a == 0 and (b < 4) or b == 4 or (a == 3 and b == 2):
                        l.punto(x, y, A[2] if a else A[3])
        for x in (86, 140):
            l.rect(x, 29, 1, 50, A[3])
        l.rect(86, 29, 55, 1, A[4])
        l.rect(86, 30, 55, 1, A[1])
        for x, y, c in ((92, 31, 0), (134, 31, 0)):  # faroles rojos
            l.rect(x, y, 1, 3, A[0])
            l.rect(x - 2, y + 3, 5, 6, R[1])
            l.rect(x - 1, y + 3, 1, 6, R[2])
            l.rect(x - 1, y + 2, 3, 1, O[1])
            l.rect(x - 1, y + 9, 3, 1, O[1])
            l.rect(x, y + 10, 1, 2, R[1])

    def barrotes_visita(self, l, h):
        for y in range(12, 77):
            for x in range(32, 228):
                k = (x - 32) % 49
                if y < 23 or k < 6 or k > 42:
                    a, b = k % 6, (y - 12) % 6
                    if (a == 0 and b < 4) or b == 4 or (a == 3 and b == 2):
                        l.punto(x, y, A[2] if a else A[3])
        for q in range(4):
            x = 32 + q * 49
            l.rect(x + 6, 23, 37, 1, A[4])
            l.rect(x + 6, 24, 37, 1, A[1])
            l.rect(x + 6, 23, 1, 54, A[3])
            l.rect(x + 42, 23, 1, 54, A[3])
            if q:
                l.rect(x - 1, 12, 2, 65, A[2])
                l.rect(x - 1, 12, 1, 65, A[4])

    def mueble(self, l):
        # mesa larga de puntas alzadas
        l.rect(66, 85, 94, 4, A[0])
        caja(l, 66, 85, 94, 3, (A[1], A[2], A[4]))
        l.rect(66, 84, 4, 1, A[4])
        l.rect(156, 84, 4, 1, A[4])
        for x in (73, 146):
            caja(l, x, 89, 7, 29, (A[0], A[2], A[3]))
        l.rect(80, 89, 66, 6, A[1])
        celosia(l, 80, 89, 66, 6, A[3], 3)
        # banquito con telas dobladas debajo, y cesta de hilos
        for k, (c, t) in enumerate(((I[1], 0), (I[3], 1), (I[0], 2), (I[2], 0))):
            tela(l, 86, 113 - k * 5, 26, 5, t, c)
        for x, c in ((118, I[2]), (127, I[3]), (136, I[0])):
            l.disco(x + 3, 107, 4, c)
            for q in range(3):
                l.linea([(x, 105 + q * 2), (x + 6, 103 + q * 2)], I[4] if c != I[3] else C[2], 1)
        caja(l, 116, 109, 27, 9, ("8a6a44", "b08c5c", "d2b482"))
        for i in range(0, 26, 3):
            l.rect(116 + i, 110, 1, 8, "8a6a44")
        co.velador(l, ("e6dcc4", "f8f2de", "ffffff"), (A[0], A[1], A[3]), 4, (12, 13, 14, 15, 15, 15, 15, 14, 13, 12), A[2], 85)
        # florero azul y blanco con una rama
        perfil(l, 104, 75, (3, 3, 5, 7, 8, 8, 8, 6, 5, 5), (I[3], C[2], C[2]))
        flor_indigo(l, 104, 80, I[1])
        l.linea([(104, 75), (102, 66), (106, 58)], A[2], 1)
        l.linea([(103, 68), (98, 63)], A[2], 1)
        for x, y in ((106, 57), (103, 62), (97, 62), (105, 66), (100, 58)):
            l.estrella(x, y, "f0b8c0", "fff0f0")

    def esquina(self, l):
        # tinajas de vino de arroz
        def tinaja(cx, y, w, h):
            f = [round(w * k) for k in (0.42, 0.5, 0.75, 0.92, 1)] + [w] * (h - 9) + [round(w * k) for k in (0.95, 0.88, 0.8, 0.7)]
            perfil(l, cx, y, f, ("5a3a2c", "85583f", "ac7c5a"))
            l.rect(cx - f[0] // 2 - 1, y - 3, f[0] + 2, 3, C[1])
            l.rect(cx - f[0] // 2 - 1, y - 3, f[0] + 2, 1, C[2])
            l.rect(cx - f[0] // 2, y - 1, f[0], 1, R[1])
            for j in range(-5, 6):
                a = 5 - abs(j)
                l.rect(cx - a, y + h // 2 + j, a * 2 + 1, 1, R[1])
            l.rect(cx - 2, y + h // 2 - 2, 5, 1, O[2])
            l.rect(cx, y + h // 2 - 2, 1, 5, O[2])
            l.rect(cx - 2, y + h // 2 + 1, 5, 1, O[2])

        tinaja(347, 92, 26, 26)
        tinaja(323, 100, 18, 18)
        tinaja(346, 66, 21, 22)

    def adornos(self, l):
        for k, x in enumerate((332, 349)):  # sombrillas de papel aceitado
            for j in range(9):
                a = round(9 * math.sqrt((j + 1) / 9))
                l.rect(x - a, 22 + j, a * 2 + 1, 1, (R[1], I[2])[k])
                for q in range(x - a, x + a + 1, 5):
                    l.punto(q, 22 + j, (R[2], I[3])[k])
            l.rect(x, 18, 1, 4, A[1])
            l.rect(x, 31, 1, 12, A[2])

    def tapete(self, l):
        tapete_marco(l, [(1.4, I[4]), (1.2, I[0])], lambda x, y: I[1], X, C[1])
        for x in range(92, 232, 14):
            for k, y in enumerate((132, 139, 146)):
                flor_indigo(l, x + (k % 2) * 7 - 3, y, I[4])
        cojin(l, (R[0], R[1], R[2], X))

    # --- el canal
    def lejos(self, l, luces):
        pa.cerros(l, 38, 2, "a9bdc4", 26, 0.6, 1.2)
        r = ("5a8468", "749c78", "94b88a", "b8d2a0")
        for x in range(-2, 262, 17):
            pa.copa(l, x, 41 + x % 3, 7, r, x)

    def _casa(self, l, x, y, w, base, luces, sem):
        r = random.Random(sem)
        l.rect(x, y, w, base - y, L[2])
        motas(l, x, y, w, base - y - 2, [L[0], "c8cac6"], w, sem)
        l.rect(x + w - 2, y, 2, base - y, L[0])
        for s in (0, 1):  # muros en escalera
            q = x - 1 if not s else x + w - 2
            l.rect(q, y - 8, 3, 8, L[3])
            l.rect(q - 1, y - 9, 5, 2, "3c4048")
        for j in range(5):
            l.rect(x + 2, y - 6 + j, w - 4, 1, "4a5058" if j % 2 else "5e656e")
        l.rect(x, y - 1, w, 2, "33373f")
        for q in range(x + 3, x + w - 5, 8):
            l.rect(q, y + 4, 5, 6, A[1])
            l.rect(q + 1, y + 5, 3, 4, A[3])
            luces.append((q + 1, y + 5, 3, 4, r.random()))
        l.rect(x, base - 9, w, 2, A[2])
        for q in range(x + 1, x + w - 1, 4):
            l.rect(q, base - 7, 3, 7, A[1])
            if q % 3 == 0:
                l.rect(q + 1, base - 6, 1, 4, "c98f4c")
                luces.append((q + 1, base - 6, 1, 4, 0.2))

    def medio(self, l, luces):
        x = -4
        for i, w in enumerate((21, 25, 19, 24, 18, 0, 20, 24, 19, 25, 21, 26)):
            if not w:
                x += 28
                continue
            self._casa(l, x, 33 + (i * 5) % 8, w - 1, 58, luces, i)
            x += w
        for x in (12, 60, 84, 158, 196, 236):
            l.rect(x, 50, 3, 4, R[1])
            l.punto(x + 1, 50, R[2])
            luces.append((x, 50, 3, 4, 0.1))
        l.rect(0, 58, 260, 2, P[1])
        l.rect(0, 58, 260, 1, P[3])
        pa.agua(l, 60, 74, ("5c8c90", "78a4a2", "a2c4ba", "dfeee2"), 4, 120)
        # reflejos de las casas
        for x in range(260):
            for y in range(60, 66):
                if trama(x, y) < 0.35 - (y - 60) * 0.05:
                    l.punto(x, y, "c4d2cc")
        # puente de piedra en arco
        for i in range(-25, 26):
            y = 45 + round(12 * (i / 25) ** 2)
            fin = 60 if abs(i) > 13 else 60 - round(math.sqrt(max(0, 169 - i * i)) * 0.8)
            l.rect(127 + i, y, 1, max(0, fin - y), P[2])
            for yy in range(y + 3, fin):
                if (i + yy * 3) % 9 == 0:
                    l.punto(127 + i, yy, P[0])
            l.rect(127 + i, y - 2, 1, 3, P[3])
            if i % 5 == 0:
                l.rect(127 + i, y - 4, 1, 3, P[1])
            l.punto(127 + i, y + 1, P[0])
            if abs(i) <= 13:
                l.punto(127 + i, fin, P[0])
        self._barca(l, 196, 65)
        self._barca(l, 52, 66)

    def _barca(self, l, x, y):
        l.rect(x, y, 24, 1, A[2])
        l.rect(x + 1, y + 1, 22, 1, A[1])
        l.rect(x + 3, y + 2, 18, 1, A[0])
        l.rect(x + 7, y - 4, 11, 4, "2f3238")
        l.rect(x + 8, y - 5, 9, 1, "4a4f58")
        for q in range(x + 8, x + 18, 3):
            l.rect(q, y - 4, 1, 4, "4a4f58")

    def cerca(self, l, luces):
        # sauce a un lado y escalones
        r = ("4f7c5a", "6fa06c", "97c07e", "bfdb94")
        for x0, s in ((86, 1), (170, 2), (24, 3), (240, 4)):
            q = random.Random(s)
            l.linea([(x0, 73), (x0 + 1, 40), (x0 - 2, 24)], A[2], 2)
            for k in range(26):
                x = x0 - 13 + k
                y0 = 20 + round(abs(k - 13) ** 1.5 * 0.22)
                for j in range(q.randint(10, 27)):
                    if (j + k) % 4:
                        l.punto(x + round(math.sin(j / 6 + k) * 0.7), y0 + j, r[3] if j < 3 else r[2] if (j + k) % 3 else r[1 if k % 2 else 0])
        l.rect(0, 72, 260, 2, P[2])
        l.rect(0, 72, 260, 1, P[3])

    def porche(self):
        def techo(l, c):
            for x in range(260):
                q = x % 7
                l.rect(x, 0, 1, 8, "4a5058" if q in (1, 2, 3) else "33373f")
                if q == 2:
                    l.rect(x, 0, 1, 7, "6a727c")
                f = 9 if 0 < q < 5 else 8
                l.rect(x, 7, 1, f - 7, "5e656e")
                l.punto(x, f, X)

        def celos(l, x, y):
            for a in (1, 11):
                l.rect(x + a, y + 3, 8, 34, X)
                l.rect(x + a + 1, y + 4, 6, 32, "f0dcae")
                celosia(l, x + a + 1, y + 4, 6, 32, A[1], 3)
                caja(l, x + a, y + 42, 8, 16, (A[3], A[1], A[0]))
            l.rect(x + 9, y, 2, 62, X)
            l.rect(x + 8, y + 38, 4, 2, O[1])

        def cubas(l, c):
            # cuba de tinte con una tela
            perfil(l, 239, 92, (28, 28, 28, 28, 27, 27, 27, 26, 26, 26, 25, 25, 25, 24, 24), (A[1], A[2], A[4]), X)
            for y in (95, 103):
                l.rect(226, y, 26, 1, O[1])
            l.rect(226, 90, 26, 2, I[0])
            l.rect(225, 91, 28, 1, I[2])
            l.rect(230, 88, 12, 20, X)
            tela(l, 231, 89, 10, 18, 0)

        return dict(
            borde=X, pared=L, piso=P + (P[3],), madera=A, poste=(A[0], A[1], A[3]), banca=A, jardinera=(I[0], I[1], I[2]),
            cortina=(I[1], I[2], I[3]), hojas=V, flores=("f0b8c0", C[2], R[2]), tapete=(I[1], I[0], I[4]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (A[0], A[2], A[3]), None, O[1], None, detalle=celos),
            baranda=self._baranda, objeto=cubas,
        )

    def _baranda(self, l, c):
        for y, h in ((61, 3), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, A[2])
            l.rect(41, y, 178, 1, A[4])
        for x in range(42, 218, 18):
            for a, b, w, h in ((0, 0, 1, 12), (4, 0, 1, 8), (4, 8, 10, 1), (13, 3, 1, 9), (4, 3, 10, 1), (8, 3, 1, 6)):
                l.rect(x + a, 64 + b, w, h, A[3])

    def _farol(self, l, x, luz):
        l.rect(x, 9, 1, 5, X)
        l.disco(x, 20, 7, X)
        for j in range(-6, 7):
            for i in range(-6, 7):
                if i * i + j * j <= 38:
                    l.punto(x + i, 20 + j, luz[2] if abs(i) < 2 and abs(j) < 3 and luz[0] == "f2a94f" else R[2] if i % 3 == 0 else R[1])
        l.rect(x - 2, 13, 5, 1, O[1])
        l.rect(x - 2, 26, 5, 1, O[1])
        l.rect(x, 28, 1, 4, R[1])

    def visita(self, l):
        co.alfeizar(l, (A[0], A[2], A[4]))
        for k, x0 in enumerate((3, 241)):
            l.rect(x0 - 2, 14, 20, 2, "a8b068")
            tela(l, x0, 15, 16, 56 - k * 4, k, (I[1], I[2])[k])
        perfil(l, 47, 68, (3, 4, 6, 8, 9, 9, 8, 7, 6, 6), (I[3], C[2], C[2]), X)
        flor_indigo(l, 47, 73, I[1])
        l.rect(203, 72, 11, 6, X)
        l.rect(204, 73, 9, 4, C[2])
        l.rect(204, 75, 9, 1, I[2])
        l.rect(213, 73, 3, 1, X)

    def objetos(self):
        def nev(l):
            # armario de laca con celosía y herraje redondo
            l.rect(4, 4, 22, 21, X)
            l.rect(5, 5, 20, 19, C[1])
            celosia(l, 5, 5, 20, 19, A[2], 5)
            l.rect(14, 1, 2, 78, X)
            l.disco(15, 42, 5, X)
            l.disco(15, 42, 4, O[1])
            l.rect(14, 38, 2, 9, O[0])
            l.punto(12, 40, O[2])
            l.punto(18, 43, X)
            for x in (4, 18):
                l.rect(x, 54, 9, 18, A[0])
                caja(l, x, 54, 9, 17, (A[3], A[1], A[0]))
                flor_indigo(l, x + 4, 62, A[4])

        def telas(l, x, y, w, h):
            for k in range(3):
                tela(l, x + 1 + k % 2, y + 5 - k * 2 + 0, 21, 3, (0, 1, 2)[k], (I[1], I[3], I[0])[k])
            for k in range(3):
                l.disco(x + 32 + k * 7, y + 4, 3, (I[2], C[1], I[0])[k])

        def mesa(l):
            ob.libro(l, 5, 6, I[1], X=X)
            l.rect(41, 1, 9, 6, X)
            l.rect(42, 2, 7, 4, C[2])
            l.rect(42, 4, 7, 1, I[2])
            l.rect(44, 0, 3, 2, X)
            l.rect(49, 2, 3, 1, X)
            l.rect(53, 4, 4, 3, X)
            l.rect(54, 5, 2, 1, C[2])

        def alt(l, on):
            # farol cuadrado de madera y papel
            for y in range(13, 34):
                l.rect(3, y, 15, 1, X)
            l.rect(4, 14, 13, 2, A[3])
            l.rect(4, 31, 13, 2, A[2])
            for y in range(17, 30):
                for x in range(5, 16):
                    d = abs(x - 10) / 6 + abs(y - 24) / 9
                    l.punto(x, y, (("fff4d0" if d < 0.5 else "ffdc94" if d < 1.1 else "f2b45e") if on else ("e4dcc6" if d < 0.8 else C[0])))
            for x in (4, 10, 16):
                l.rect(x, 16, 1, 15, A[2])
            l.rect(4, 23, 13, 1, A[2])
            l.rect(10, 34, 1, 5, R[1])
            l.rect(9, 36, 3, 3, R[1])

        f, fa = ob.lampara(X, A[3], ("f2b45e",) * 3, (C[0],) * 3, (3,), 14, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (A[1], A[2], A[3]), O, corte=0, redonda=1, manija="", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(A[0], A[1], A[3]), mueble=ob.repisa(X, (A[1], A[2], A[4]), telas), redonda=1, marco=A[0]),
            mesita=ob.mesita(X, (A[1], A[2], A[4]), mesa, "recta"),
            balde=ob.balde(X, ("8a6a44", "b08c5c", "d2b482"), "cesta", [(3, 3, 7, 4, I[1]), (10, 4, 6, 4, C[2])], banda=(I[0], I[1], I[2])),
            radio=ob.tocadiscos(X, (A[1], A[2], A[4]), True, tipo="caja", metal=O),
            radio_apagada=ob.tocadiscos(X, (A[1], A[2], A[4]), False, tipo="caja", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), (C[0], C[2]), (I[2], I[3]), "tela", (I[0], I[1], I[2]), detalle=lambda l: [flor_indigo(l, x, y) for x, y in ((6, 6), (31, 6), (56, 6), (6, 46), (31, 46), (56, 46))]),
            calendario=ob.calendario(X, R, (C[0], C[2]), O, "cuerda", lambda l: [l.rect(7, 5, 3, 3, O[1]), l.punto(8, 6, O[2])]),
            botiquin=ob.botiquin(X, (A[1], A[2], A[4]), (I[0], I[1], I[2]), cruz=R[1], placa=C[2], tipo="doble"),
            camara=ob.camara(X, (I[0], I[1], I[2]), ("8c8a88", "c9c4ba", "f3efe4"), "telemetro"),
            reloj=ob.reloj(X, (A[1], A[2], A[4]), (C[1], C[2]), I[0], R[1], "cuadrado"),
        )


CUARTO = Wuzhen
