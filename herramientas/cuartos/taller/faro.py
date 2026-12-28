"""Lighthouse home: cal blanca, azul marino y rojo, con la escalera de caracol y el mar por todos lados."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "17202e"
L = ("cfd6d8", "e2e7e6", "eef1ee", "fafbf7")  # cal
N = ("1f3a5c", "2f5480", "4c79a8", "86aed0")  # marino
R = ("8c2a30", "c43f40", "e2685c", "f6a898")  # rojo
A = ("5c4030", "86604a", "ae8364", "d0a884", "e8caa8")  # madera lavada
C = ("d4ccb8", "f0ead8", "fcf8ec", "ffffff")
O = ("86602a", "cc9c44", "f4d684")
P = ("6c7480", "8c949c", "aeb4b8", "ccd0d0")


def gaviota(l, x, y):
    """Gaviota parada, 13x13."""
    for j, w in enumerate((7, 10, 11, 10, 7)):
        l.rect(x + 1, y + 5 + j, w, 1, C[3] if j < 3 else C[0])
    l.rect(x + 5, y + 5, 7, 3, P[2])
    l.rect(x + 9, y + 7, 4, 2, X)
    l.rect(x + 1, y, 4, 6, C[3])
    l.punto(x + 2, y + 2, X)
    l.rect(x - 2, y + 3, 3, 1, O[1])
    l.rect(x + 4, y + 10, 1, 3, O[1])
    l.rect(x + 7, y + 10, 1, 3, O[1])


def boya(l, cx, cy, r):
    for j in range(-r, r + 1):
        for i in range(-r, r + 1):
            d = math.hypot(i, j)
            if r * 0.45 < d <= r + 0.2:
                a = math.atan2(j, i) + 0.4
                rojo = math.cos(a * 4) > 0
                c = (R[2], R[1], R[0]) if rojo else (C[3], C[1], C[0])
                l.punto(cx + i, cy + j, c[0] if i + j < -r * 0.6 else c[2] if i + j > r * 0.7 else c[1])


class Faro(Cuarto):
    id = "faro"
    X = X
    foco = 90
    horizonte = 40
    sol = (156, 11)
    cielos = dict(dia=("6cacd8", "98c8e4", "c4e0ec", "eaf0e8"))
    nubes = ((94, 10, 26), (138, 18, 28), (22, 16, 28), (204, 9, 28))
    muro_id = ("caracol", "Spiral staircase", "Furniture", "piso")
    esquina_id = ("lente", "Lighthouse lens", "Decor", "piso")
    ventana_nombre = "Lantern window & sea chest"
    marco_capas = ((R[2], R[1], R[0]), (R[3], R[1], R[0]), (P[1], P[2], C[2]), (P[2], C[1], C[3]), (P[3], C[2], C[3]))
    marco_borde = P[2]
    nevera_marco = (N[2], R[2])

    def pared(self, l, x, y, w, h):
        """Piedra encalada: apenas se notan las hiladas."""
        moteado(l, x, y, w, h, L, 4 + x)
        for j in range(h // 10 + 1):
            for px in range(x, x + w):
                if (px * 5 + j * 11) % 13 < 9 and y + j * 10 + 9 < y + h:
                    l.punto(px, y + j * 10 + 9, L[0])
                    if y + j * 10 + 10 < y + h:
                        l.punto(px, y + j * 10 + 10, L[3])
            for q in range(x - x % 24 + (j % 2) * 12, x + w, 24):
                if q >= x:
                    l.rect(q, y + j * 10, 1, min(9, y + h - y - j * 10), L[0])

    zocalo = staticmethod(con_moldura(tablas((N[0], N[1], N[2]), 8, N[0], N[2], 0.2), (C[3], C[1], R[1], N[0]), (R[1], N[0])))
    piso = staticmethod(duela(("a88468", "c09c7e", "d4b294"), "7c5c46", "dcc0a2", 60))

    def techo(self, l, w):
        l.rect(0, 0, w, 12, C[2])
        for x in range(0, w, 9):
            l.rect(x, 0, 1, 9, C[0])
        l.rect(0, 8, w, 1, C[0])
        l.rect(0, 9, w, 2, N[1])
        l.rect(0, 9, w, 1, N[3])
        l.rect(0, 11, w, 1, N[0])
        for x in range(20, w, 62):
            veta(l, x, 0, 9, 12, (A[1], A[2], A[3]), True, x)
            l.rect(x, 0, 1, 12, A[4])
            l.rect(x + 8, 0, 1, 12, A[0])

    def izquierda(self, l):
        boya(l, 13, 38, 12)
        # impermeable amarillo y botas
        l.rect(3, 58, 22, 2, A[1])
        for j in range(36):
            w = 9 + j // 4 if j > 3 else 5 + j
            l.rect(14 - w // 2, 60 + j, w, 1, "eab83c")
            l.rect(14 - w // 2, 60 + j, 2, 1, "f8dc78")
        l.rect(14, 64, 1, 32, "b88a20")
        for x in (6, 16):
            l.rect(x, 104, 6, 13, "eab83c")
            l.rect(x, 114, 8, 3, "b88a20")
            l.rect(x, 104, 6, 2, R[1])

    def muro(self, l):
        # nicho curvo con la escalera de caracol
        for y in range(11, 118):
            q = 10 - round(10 * math.sqrt(max(0, 1 - ((25 - y) / 14) ** 2))) if y < 25 else 0
            l.rect(154 + q, y, 92 - q * 2, 1, P[2])
            l.rect(156 + q, y, 88 - q * 2, 1, C[3])
            l.rect(158 + q, y, 84 - q * 2, 1, "b9d3e0")
            for x in range(158 + q, 242 - q):
                u = abs(x - 200) / 42
                if trama(x, y) < u * 0.55:
                    l.punto(x, y, "9cbcd0")
        # poste y peldaños que giran
        for k in range(13):
            y = 113 - k * 8
            a = k * 0.62 + 0.5
            c, s = math.cos(a), math.sin(a)
            r = 36
            if s < -0.35:  # peldaños de atrás, más oscuros
                w = round(abs(c) * r)
                x0 = 200 if c > 0 else 200 - w
                l.rect(x0, y, w, 2, N[1])
        l.rect(197, 14, 6, 104, N[0])
        l.rect(198, 14, 4, 104, N[1])
        l.rect(198, 14, 1, 104, N[3])
        ant = None
        for k in range(13):
            y = 113 - k * 8
            a = k * 0.62 + 0.5
            c, s = math.cos(a), math.sin(a)
            if s >= -0.35:
                w = max(5, round(abs(c) * 38))
                x0 = 200 if c > 0 else 200 - w
                l.rect(x0, y, w, 3, N[0])
                l.rect(x0, y, w, 2, N[2])
                l.rect(x0, y, w, 1, N[3])
                p = (round(200 + c * 38), y)
                l.rect(p[0], y - 15, 1, 15, N[1])
                if ant and abs(ant[1] - y) < 10:
                    l.linea([(ant[0], ant[1] - 15), (p[0], y - 15)], R[1], 2)
                ant = p
            else:
                ant = None
        co.repisa(l, 157, 56, 86, (A[0], A[3], A[4]), False)
        for x in (168, 232):  # cuerdas que sostienen la repisa
            l.rect(x, 60, 2, 6, C[0])

    def hueco(self, x, y):
        dx = abs(x - 113)
        return dx <= 33 and (y >= 40 or (dx / 33.5) ** 2 + ((40 - y) / 22.4) ** 2 <= 1)

    def hueco_visita(self, x, y):
        k = abs((x - 32) % 49 - 23)
        return k <= 22 and (y >= 28 or (k / 22.5) ** 2 + ((28 - y) / 16.4) ** 2 <= 1)

    def _rombos(self, l, h, x0, x1, y0, y1, p=22):
        for y in range(y0, y1):
            for x in range(x0, x1):
                if h[y, x] and ((x - x0 + y - y0) % p == 0 or (x - x0 - y + y0) % p == 0):
                    l.punto(x, y, R[1])

    def barrotes(self, l, h):
        self._rombos(l, h, 80, 147, 18, 79, 33)

    def barrotes_visita(self, l, h):
        for k in range(4):
            x = 32 + k * 49
            self._rombos(l, h, x + 1, min(228, x + 46), 12, 77, 22)

    def mueble(self, l):
        # baúl de marinero con franjas
        l.rect(67, 85, 92, 4, A[0])
        caja(l, 67, 85, 92, 3, (A[1], A[3], A[4]))
        caja(l, 70, 89, 86, 29, (N[0], N[1], N[2]))
        for x in (76, 112, 146):
            l.rect(x, 89, 5, 29, O[0])
            l.rect(x, 89, 4, 29, O[1])
            l.rect(x, 89, 1, 29, O[2])
            for y in (91, 112):
                l.punto(x + 2, y, O[0])
        l.rect(81, 101, 31, 1, N[0])
        l.rect(117, 101, 29, 1, N[0])
        l.rect(110, 98, 9, 8, X)
        l.rect(111, 99, 7, 6, O[2])
        l.rect(114, 101, 1, 3, X)
        for cx in (96, 131):  # ancla pintada
            l.rect(cx, 93, 1, 18, C[2])
            l.rect(cx - 3, 96, 7, 1, C[2])
            for a, b in ((-5, 106), (-4, 108), (-3, 109), (-2, 110), (-1, 111), (1, 111), (2, 110), (3, 109), (4, 108), (5, 106), (-5, 107), (5, 107)):
                l.punto(cx + a, b, C[2])
            l.punto(cx, 92, C[2])
        co.velador(l, (C[0], C[2], C[3]), (N[0], N[1], N[3]), 6, (7, 9, 10, 11, 12, 13, 14, 15), R[1], 85)
        # velero en una botella
        l.disco(104, 80, 4, "cfe4ea")
        l.rect(100, 77, 9, 8, "cfe4ea")
        l.rect(108, 79, 5, 4, "cfe4ea")
        l.rect(112, 80, 2, 2, A[2])
        l.rect(101, 82, 7, 1, N[1])
        l.rect(101, 83, 7, 1, N[2])
        l.rect(102, 81, 5, 1, R[1])
        l.rect(104, 77, 1, 4, A[1])
        l.rect(102, 78, 2, 3, C[3])
        l.rect(105, 77, 2, 3, C[3])

    def esquina(self, l):
        # la gran lente del faro sobre su base
        caja(l, 330, 98, 30, 20, (N[0], N[1], N[2]))
        l.rect(330, 104, 30, 3, R[1])
        l.rect(330, 104, 30, 1, R[2])
        caja(l, 333, 92, 25, 6, (O[0], O[1], O[2]))
        for y in range(48, 92):
            t = (y - 70) / 22.5
            a = round(12.5 * math.sqrt(max(0, 1 - t * t)) + 2)
            for i in range(-a, a + 1):
                k = int(abs(t) * 6)
                c = ("fff6cc", "f3ecc0", "cfe6e4", "b0d4da", "98c2ce", "86b0c0", "7aa2b4")[k]
                if (y - 70) % 4 == 0:
                    c = "7aa2b4" if k else "e8c860"
                elif i < -a * 0.55:
                    c = "f4fbfa"
                l.punto(345 + i, y, c)
        for x in (333, 345, 357):
            l.rect(x, 48, 1, 44, O[1])
        caja(l, 335, 42, 21, 6, (O[0], O[1], O[2]))
        l.rect(341, 38, 9, 4, O[1])
        l.rect(341, 38, 9, 1, O[2])
        gaviota(l, 319, 105)

    def adornos(self, l):
        co.banderines(l, 328, 360, 14, (R[1], C[1], N[2], "eab83c"), N[0], 8, 4, 32)

    def tapete(self, l):
        tapete_franjas(l, [(1 / 9, c) for c in (N[1], C[2], N[1], C[2], N[1], C[2], N[1], C[2], N[1])], X, C[1])
        cojin(l, (R[0], R[1], R[2], X))

    # --- mar abierto
    def lejos(self, l, luces):
        for x in range(260):
            a = round(3 * math.sin(x / 31 + 1) + 2 * math.sin(x / 11))
            if x < 86 or x > 206:
                l.rect(x, 37 - a, 1, 8 + a, "9ab4c0")
        pa.agua(l, 41, 74, ("2f6f9c", "4a8fb8", "84bcd4", "e8f6f8"), 7, 170)
        for x, y in ((104, 45), (216, 47), (46, 46)):
            pa.velero(l, x, y, (N[1], R[1])[x % 2], ((C[3], C[0]), (R[3], R[1]))[x // 100 % 2])

    def medio(self, l, luces):
        # otro faro en su islote
        for i in range(-24, 25):
            a = round(9 * math.sqrt(max(0, 1 - (i / 24.5) ** 2)) + 1.5 * math.sin(i * 0.9))
            for j in range(a):
                y = 61 - j
                l.punto(142 + i, y, "88a060" if j > a - 3 and abs(i) < 19 else P[2] if (i + j) % 7 < 2 else P[1] if i < 3 else P[0])
            if i % 2:
                l.punto(142 + i, 62, C[3])
        for y in range(24, 54):
            w = 7 + (y - 24) // 8
            for i in range(w):
                rojo = (y - 24) // 6 % 2 == 0
                c = (R[2], R[1], R[0]) if rojo else (C[3], C[2], C[0])
                l.punto(142 - w // 2 + i, y, c[0] if i < 2 else c[2] if i > w - 3 else c[1])
        l.rect(137, 22, 11, 2, X)
        l.rect(139, 17, 7, 5, "f8e8a0")
        l.rect(142, 17, 1, 5, X)
        luces.append((139, 17, 3, 5, 0))
        luces.append((143, 17, 3, 5, 0))
        for j in range(4):
            l.rect(142 - j, 13 + j, j * 2 + 1, 1, R[1])
        l.rect(141, 46, 3, 5, N[0])
        pa.casa(l, 150, 46, 13, 55, (C[2], C[0]), (R[1], R[0], R[2]), luces, 3, "4c6478", forma="frente")
        # islotes sueltos
        for cx, cy, r in ((76, 60, 9), (196, 63, 12), (30, 57, 10), (238, 58, 9)):
            for i in range(-r, r + 1):
                a = round(r * 0.55 * math.sqrt(1 - (i / (r + 0.5)) ** 2) + math.sin(i))
                for j in range(a):
                    l.punto(cx + i, cy - j, P[3] if j > a - 2 else P[1] if i < 2 else P[0])
                if i % 2:
                    l.punto(cx + i, cy + 1, C[3])

    def cerca(self, l, luces):
        # acantilado con pasto, lavanda y una cerca
        for x in range(260):
            a = 68 + round(1.5 * math.sin(x / 13) + math.sin(x / 5))
            l.rect(x, a, 1, 74 - a, "6f9650")
            l.punto(x, a, "a4c468")
            if x % 3 == 0:
                l.punto(x, a - 1, "88ac58")
        for x in (92, 116, 164, 184, 56, 208, 30, 236):
            for k in range(4):
                h = 5 + k % 2 * 2
                l.rect(x + k * 2, 70 - h, 1, h, "5a7e48")
                l.rect(x + k * 2, 69 - h, 1, 3, ("a08cd0", "e07a8c")[x % 4 // 2])
        for x in range(4, 260, 16):
            l.rect(x, 64, 2, 9, C[1])
            l.rect(x + 1, 64, 1, 9, C[0])
        for x in range(0, 260):
            l.punto(x, 66 + round(1.2 * math.sin((x - 4) % 16 / 16 * math.pi)), C[2] if x % 3 else C[0])

    def porche(self):
        def ojo(l, x, y):
            l.disco(x + 10, y + 16, 7, X)
            l.disco(x + 10, y + 16, 6, O[1])
            l.disco(x + 10, y + 16, 4, "9cd0e4")
            l.disco(x + 8, y + 14, 1, C[3])
            l.rect(x + 1, y + 28, 18, 3, C[2])
            boya(l, x + 10, y + 46, 7)

        def objeto(l, c):
            t = Lienzo(38, 46)
            for y in range(14, 42):
                w = 13
                for i in range(w):
                    t.punto(13 + i, y, (C[3] if i < 3 else C[1] if i < 10 else C[0]) if (y // 7) % 2 else (R[2] if i < 3 else R[1] if i < 10 else R[0]))
            t.rect(11, 13, 17, 2, N[1])
            t.contorno(X)
            gaviota(t, 14, 0)
            for a in range(60):
                k = 1 + a // 30 * 2
                t.punto(round(19 + (12 - k) * math.cos(a / 4.8)), round(38 + 3 * math.sin(a / 4.8)), C[1 - a % 2])
            l.pegar(t, 219, 66)

        return dict(
            borde=X, pared=L, piso=("7c5c46", "a88468", "c09c7e", "d4b294", "dcc0a2"), madera=(N[0], N[0], N[1], N[2], N[3]), poste=(C[0], C[1], C[3]),
            banca=(A[0], A[1], A[2], A[3], A[4]), jardinera=(R[0], R[1], R[2]), cortina=(N[1], C[2], C[3]), hojas=("48703c", "6f9650", "a4c468"),
            flores=("a08cd0", C[3], "f0c848"), tapete=(N[1], R[1], C[2]), farol=co.farol_vidrio(X, R, 9, 13), cubierta=co.techo_liso(X, (R[0], R[1], R[2]), C[2]),
            hoja=co.puerta(X, (N[0], N[1], N[2]), None, O[2], None, detalle=ojo), baranda=co.baranda(X, (C[0], C[1], C[3]), 11, 2, "recta"), objeto=objeto,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        boya(l, 11, 30, 10)
        boya(l, 249, 30, 10)
        for x0 in (6, 244):
            l.rect(x0 + 4, 46, 2, 24, A[2])
            l.rect(x0 + 1, 68, 8, 6, A[3])
            l.rect(x0 + 1, 44, 8, 3, R[1])
        gaviota(l, 48, 65)
        l.rect(204, 70, 10, 8, X)
        l.rect(205, 71, 8, 6, "eab83c")
        l.rect(206, 73, 6, 2, C[2])

    def objetos(self):
        def nev(l):
            # como el faro: franjas y luz arriba
            for y0 in (33, 57):
                for y in range(y0, y0 + 12):
                    l.rect(1, y, 2, 1, R[2])
                    l.rect(3, y, 23, 1, R[1])
                    l.rect(26, y, 3, 1, R[0])
            l.rect(6, 7, 16, 11, X)
            l.rect(7, 8, 14, 9, N[2])
            pa.velero(l, 8, 15, R[1], (C[3], C[0]))
            l.rect(22, 33, 4, 11, X)
            l.rect(23, 34, 2, 9, O[1])
            l.rect(23, 34, 1, 8, O[2])

        def redes(l, x, y, w, h):
            for k, c in enumerate((R, N, C, N, R)):
                q = x + 5 + k * 11
                l.disco(q, y + 4, 3, c[1])
                l.disco(q - 1, y + 3, 1, c[2])
                l.rect(q - 3, y + 4, 7, 1, C[3] if c is not C else N[1])

        def mesa(l):
            ob.libro(l, 5, 6, N[1], X=X)
            ob.taza(l, 42, 6, (N[0], N[1], N[2]), X)
            l.rect(43, 3, 5, 1, C[2])

        def ancla(l, on):
            for x in (5, 10, 15):
                l.rect(x, 17, 1, 11, N[1])
            l.rect(4, 22, 13, 1, N[1])
            l.rect(10, 31, 1, 4, O[1])
            l.disco(10, 36, 1, R[1])

        f, fa = ob.lampara(X, N[1], ("e8b850", "ffe49a", "fff8d8"), ("9cb4bc", "c0d2d6", "e0eaea"), (9, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 9), 17, (R[0], R[1], R[2]), None, False, ancla)
        return dict(
            heladera=ob.nevera(X, (C[0], C[2], C[3]), O, corte=25, redonda=3, pie=N[1], manija="", detalle=nev),
            tele=ob.tele(X, (N[0], N[1], N[2]), mando=(C[0], C[2], C[3]), mueble=ob.repisa(X, (A[1], A[2], A[4]), redes), redonda=2, marco=N[0], antena=O[1], perilla=(R[0], R[1], R[3])),
            mesita=ob.mesita(X, (A[1], A[3], A[4]), mesa, "recta"),
            balde=ob.balde(X, (C[0], C[2], C[3]), "metal", [(3, 3, 6, 5, N[2]), (9, 4, 6, 4, R[1])], asa=True, banda=(R[0], R[1], R[2])),
            radio=ob.tocadiscos(X, (N[0], N[1], N[2]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (N[0], N[1], N[2]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), ("d8dcd4", "f4f4ea"), (N[2], "8cc0d8"), "mapa", (N[0], N[1], N[2]), detalle=lambda l: [l.rect(47, 38, 5, 1, R[1]), l.rect(49, 36, 1, 5, R[1]), l.punto(49, 35, N[1])]),
            calendario=ob.calendario(X, (N[0], N[1], N[2]), (C[0], C[3]), O, "cuerda", lambda l: [l.rect(8, 4, 1, 4, C[2]), l.rect(6, 7, 5, 1, C[2])]),
            botiquin=ob.botiquin(X, (R[0], R[1], R[2]), (C[0], C[2], C[3]), cruz=R[1], placa=C[3], tipo="gabinete", metal=N[1]),
            camara=ob.camara(X, (A[1], A[2], A[3]), O, "reflex"),
            reloj=ob.reloj(X, (O[0], O[1], O[2]), (C[1], C[3]), N[0], R[1], "redondo", lambda l: [l.rect(x, y, 2, 2, N[1]) for x, y in ((9, 0), (9, 19), (0, 9), (19, 9))]),
        )


CUARTO = Faro
