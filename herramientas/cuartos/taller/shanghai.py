"""Shanghai jazz apartment: art déco de los años treinta en nogal, esmeralda y oro, con el Bund en la ventana."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1a1418"
C = ("dcc49c", "e8d4b0", "f2e2c2", "faf0d8")  # crema
O = ("8c5c1c", "c8923c", "ecc468", "fce8ac")  # oro
M = ("381c14", "5c3020", "844a2c", "ac6c40", "d49c64")  # nogal
E = ("0f3c38", "24685a", "388c78", "64b498", "a8dcc0")  # esmeralda
R = ("6c1c2c", "a83444", "d85c60", "f49c90")  # laca
G = ("2c2830", "4c4650", "7c7684")
P = ("d8d0d8", "f4eef0", "ffffff")
V = ("2c5c40", "4c8c54", "84b868", "bcdc90")


def abanico(l, cx, y, r, c, varillas=5, X=None):
    """Abanico déco: gajos en medio círculo, apoyado en y."""
    for j in range(r + 1):
        for i in range(-r, r + 1):
            d = math.hypot(i, j)
            if d > r + 0.3:
                continue
            q = math.atan2(j, i) / math.pi * varillas
            l.punto(cx + i, y - j, c[2] if d > r - 0.9 else c[0] if abs(q - round(q)) < 0.6 / max(1, d) * varillas / 3 else c[1])


def magnolia(l, x, y, k=3):
    """Flor de magnolia blanca, la flor de la ciudad."""
    for a, b, w, h, c in ((-k, -k + 1, k, k + 1, P[1]), (1, -k + 1, k, k + 1, P[0]), (-1, -k - 1, 3, k + 2, P[2]), (-k + 1, 0, k * 2 - 1, 2, "f0c8d4")):
        l.rect(x + a, y + b, w, h, c)
    l.punto(x, y, O[2])


def escalera(l, cx, y0, pasos, c):
    """Remate escalonado: pasos = [(medio ancho, alto)] de arriba abajo."""
    y = y0
    for w, h in pasos:
        l.rect(cx - w, y, w * 2 + 1, h, c[1])
        l.rect(cx - w, y, w * 2 + 1, 1, c[2])
        l.rect(cx + w, y + 1, 1, h - 1, c[0])
        y += h


class Shanghai(Cuarto):
    id = "shanghai"
    X = X
    foco = 92
    horizonte = 48
    sol = (104, 13)
    cielos = dict(dia=("90bcd0", "b4d0d8", "d8e0d4", "f4e8c8"))
    nubes = ((98, 20, 26), (152, 11, 20), (18, 16, 26), (206, 13, 26))
    muro_id = ("rayos", "Sunburst panel", "Wall", "pared")
    esquina_id = ("bar", "Tea cart & fringed lamp", "Decor", "piso")
    ventana_nombre = "Stepped window & walnut sideboard"
    marco_capas = ((O[3], O[2], O[1]), (M[3], M[2], M[1]), (M[3], M[1], M[0]))
    marco_borde = M[0]
    nevera_marco = (E[2], O[2])

    def pared(self, l, x, y, w, h):
        # papel crema con abanicos dorados en escama
        pintada(C, 9)(l, x, y, w, h)
        for py in range(y, y + h):
            for px in range(x, x + w):
                f = (py - y) // 10
                a, b = (px + (f % 2) * 10) % 20 - 10, 9 - (py - y) % 10
                d = math.hypot(a + 0.5, b)
                if 8.6 < d < 9.6:
                    l.punto(px, py, "d8b478")
                elif 5 < d < 5.9:
                    l.punto(px, py, "e0c490")
                elif d < 1.6:
                    l.punto(px, py, "d8b478")

    def zocalo(self, l, x, y, w, h):
        # nogal con recuadros esmeralda y filetes de oro
        veta(l, x, y, w, h, (M[1], M[2], M[2]), True, 3, 0.3)
        for q in range(x - x % 24, x + w, 24):
            for px in range(max(x, q + 3), min(x + w, q + 22)):
                i = px - q - 3
                k = 3 if i in (0, 18) else 1 if i in (1, 17) else 0
                for py in range(y + 5 + k, y + h - 4):
                    borde = i in (0, 18) or py in (y + 5 + k, y + h - 5) or (i in (1, 17) and py < y + 8)
                    l.punto(px, py, O[1] if borde else E[2] if trama(px, py) < 0.5 - (py - y) * 0.015 else E[1])
                if i in (7, 9, 11):
                    l.rect(px, y + 9 + abs(i - 9), 1, h - 16 - abs(i - 9), O[1] if i != 9 else O[2])
        l.rect(x, y, w, 1, M[4])
        l.rect(x, y + 1, w, 1, M[3])
        l.rect(x, y + 2, w, 1, O[1])
        l.rect(x, y + 3, w, 1, M[0])
        l.rect(x, y + h - 2, w, 1, M[1])
        l.rect(x, y + h - 1, w, 1, M[0])

    def piso(self, l, x, y, w, h, plano=False):
        # parqué en espina: cada fila gira
        t = ("a4683c", "ac7040", "b87c4c", "985c34")
        for j, (yy, hh) in enumerate(filas(l, y, h, plano)):
            for py in range(yy, min(yy + hh, y + h)):
                for px in range(x, x + w):
                    s = (px + round((py - yy) * 1.3) * (1 if j % 2 else -1) + j * 5) % 16
                    k = ((px + round((py - yy) * 1.3) * (1 if j % 2 else -1) + j * 5) // 16 * 3 + j) % 4 if not plano else (s // 8 + j) % 4
                    c = "8c5430" if s % 8 == 0 else t[(k + s // 8) % 4]
                    l.punto(px, py, c)
            l.rect(x, yy, w, 1, "c89060")
            if yy + hh - 1 < y + h:
                l.rect(x, yy + hh - 1, w, 1, "7c4828")

    def techo(self, l, w):
        # moldura escalonada con abanicos de yeso
        for y, hh, c in ((0, 3, C[2]), (3, 3, C[1]), (6, 3, C[2]), (9, 2, C[0])):
            l.rect(0, y, w, hh, c)
            l.rect(0, y, w, 1, C[3])
        l.rect(0, 8, w, 1, O[1])
        l.rect(0, 11, w, 1, O[0])
        for x in range(0, w, 30):
            abanico(l, x + 15, 8, 6, (O[0], C[2], O[2]))
            for i in range(3):
                l.rect(x - 2 + i * 2, 3 + abs(i - 1), 1, 6 - abs(i - 1), O[1])

    def izquierda(self, l):
        # puerta doble de nogal con vidrio esmerilado
        for x in (0, 15):
            caja(l, x, 15, 15, 103, (M[0], M[2], M[4]))
            l.rect(x + 2, 19, 11, 52, O[1])
            l.rect(x + 3, 20, 9, 50, "dce8d4")
            for y in range(20, 70):
                for i in range(9):
                    a = abs(i - 4)
                    if trama(x + i, y) < 0.3:
                        l.punto(x + 3 + i, y, "c0d8c8")
                    if (y - 20 + a * 2) % 17 == 0:
                        l.punto(x + 3 + i, y, E[2])
            l.rect(x + 7, 20, 1, 50, O[1])
            caja(l, x + 2, 78, 11, 34, (M[4], M[1], M[0]))
            for k in range(4):
                l.rect(x + 4 + k, 83 + k * 3, 7 - k * 2, 1, O[1])
            abanico(l, x + 7, 108, 4, (O[0], O[1], O[2]), 4)
        l.rect(12, 74, 6, 2, O[2])
        l.rect(12, 75, 6, 1, O[0])

    def muro(self, l):
        # panel de sol naciente con remate en escalera
        escalera(l, 201, 13, ((20, 4), (30, 4), (38, 4), (44, 93)), (M[0], M[2], M[4]))
        l.rect(160, 28, 83, 87, O[0])
        cx, cy = 201.5, 112
        for y in range(29, 114):
            for x in range(161, 242):
                u, v = x + 0.5 - cx, cy - y
                d, q = math.hypot(u, v), math.atan2(v, u) / math.pi * 15
                f = q % 1
                if d < 17:
                    c = O[3] if d < 11 else O[1] if d < 12.5 else O[2]
                elif d < 19:
                    c = M[1]
                elif f < 0.07 + 0.6 / d or f > 0.94:
                    c = O[1]
                else:
                    k = int(q)
                    c = (E[2] if trama(x, y) < 0.45 else E[1]) if k % 2 else ("d8bc8c" if trama(x, y) < 0.7 - v * 0.004 else "ccac78")
                    if abs(d - 58) < 0.8 or abs(d - 38) < 0.6:
                        c = O[2]
                    elif f < 0.3 and k % 2:
                        c = E[3] if trama(x, y) < 0.4 else E[2]
                l.punto(x, y, c)
        for x in (159, 243):
            l.rect(x, 26, 1, 90, O[2])
        for k, w in enumerate((3, 9, 15)):  # filetes del remate
            l.rect(201 - w, 15 + k * 4, w * 2 + 1, 1, O[2])
        # repisa de nogal con ménsulas en escalera
        co.repisa(l, 157, 56, 88, (M[0], M[3], M[4]), False)
        l.rect(158, 60, 86, 1, O[1])
        for x, s in ((164, 1), (237, -1)):
            for k, w in enumerate((7, 5, 3)):
                l.rect(x if s > 0 else x - w + 1, 61 + k * 2, w, 2, M[2])
                l.rect(x if s > 0 else x - w + 1, 61 + k * 2, w, 1, O[1])

    def hueco(self, x, y):
        # remate en escalones
        a = abs(x - 113)
        return a <= (16 if y < 23 else 25 if y < 28 else 34)

    def barrotes(self, l, h):
        for x in (90, 135):
            barrote(l, h, x, 18, 2, 61, O[2])
            barrote(l, h, x + 1, 18, 1, 61, O[0])
        barrote(l, h, 80, 33, 67, 1, O[2])
        barrote(l, h, 80, 34, 67, 1, O[0])
        for x in range(98, 129):  # abanico de vidrio arriba
            for y in range(18, 33):
                d, q = math.hypot(x - 113, 33 - y), math.atan2(33 - y, x - 113) / math.pi * 6
                if abs(d - 14) < 0.6 or (d < 14 and abs(q - round(q)) < 0.55 / max(1, d) * 2):
                    l.punto(x, y, O[1])
        for x0 in (80, 137):  # vidrios esmeralda a los lados
            for x in range(x0, x0 + 10):
                for y in range(23, 33):
                    if h[y, x] and (x + y) % 2:
                        l.punto(x, y, E[3])

    def hueco_visita(self, x, y):
        a = abs(x - 129.5)
        return a <= (62 if y < 18 else 82 if y < 24 else 98)

    def barrotes_visita(self, l, h):
        for x in (78, 179):
            barrote(l, h, x, 12, 3, 65, O[2])
            barrote(l, h, x + 2, 12, 1, 65, O[0])
        barrote(l, h, 32, 27, 196, 1, O[2])
        barrote(l, h, 32, 28, 196, 1, O[0])
        for x in range(82, 178):
            for y in range(12, 27):
                a = (x - 82) % 32 - 16
                d = math.hypot(a, 27 - y)
                q = math.atan2(27 - y, a) / math.pi * 6
                if abs(d - 14) < 0.6 or (d < 14 and abs(q - round(q)) < 0.55 / max(1, d) * 2):
                    l.punto(x, y, O[1])

    def sobre_marco(self, l):
        for k, w in enumerate((5, 3, 1)):
            l.rect(113 - w, 14 - k, w * 2 + 1, 1, O[2 if k else 1])

    def mueble(self, l):
        # aparador de nogal con frentes curvos
        caja(l, 66, 85, 94, 4, (M[0], M[3], M[4]))
        l.rect(67, 89, 92, 1, O[1])
        caja(l, 68, 90, 90, 24, (M[0], M[2], M[3]))
        for x, w in ((70, 22), (134, 22)):
            for k in range(w):  # puerta redonda: luz al centro
                t = abs(k - w / 2 + 0.5) / (w / 2)
                for y in range(92, 112):
                    v = trama(x + k, y) * 0.4 + t
                    l.punto(x + k, y, M[4] if v < 0.25 else M[3] if v < 0.8 else M[2])
            abanico(l, x + w // 2, 106, 7, (O[0], M[3], O[2]), 5)
            for y in (109, 111):
                l.rect(x, y, w, 1, O[1])
        for y in (92, 99, 106):
            caja(l, 95, y, 36, 6, (M[4], M[2], M[1]))
            l.rect(106, y + 2, 14, 1, O[2])
            l.rect(106, y + 3, 14, 1, O[0])
        caja(l, 70, 114, 86, 4, (M[0], M[1], M[2]))
        # lámpara de abanico y florero de magnolias
        co.velador(l, (O[1], "ffe8b0", "fff8dc"), (E[0], E[1], E[3]), 5, (5, 5, 9, 9, 13, 13, 15, 15), O[0])
        perfil(l, 107, 74, (4, 5, 7, 8, 8, 8, 7, 6, 5, 5, 7), (E[1], E[2], E[3]))
        l.rect(103, 79, 8, 1, O[2])
        for p in ([(107, 74), (105, 66), (100, 61)], [(107, 74), (109, 65), (113, 60)]):
            l.linea(p, M[1], 1)
        magnolia(l, 100, 60)
        magnolia(l, 113, 60)
        magnolia(l, 107, 68, 2)

    def esquina(self, l):
        # lámpara de pie con flecos y carrito de té
        l.rect(347, 60, 2, 56, O[1])
        l.rect(347, 60, 1, 56, O[3])
        l.rect(341, 115, 14, 3, O[1])
        l.rect(341, 115, 14, 1, O[3])
        for j, w in enumerate((7, 9, 11, 15, 19, 21, 23, 25, 25, 25)):
            for i in range(w):
                l.punto(348 - w // 2 + i, 48 + j, (R[1], R[2], R[2], R[3])[min(3, int((1 - i / w) * 4))] if (i - w // 2) % 5 else R[1])
        l.rect(335, 57, 26, 1, O[2])
        for x in range(335, 361, 2):
            l.rect(x, 58, 1, 6 + (x // 2) % 2, O[2])
            l.rect(x + 1, 58, 1, 4, O[1])
        # carrito
        for y in (86, 104):
            l.rect(328, y, 30, 3, M[1])
            l.rect(328, y, 30, 1, M[4])
            l.rect(328, y + 2, 30, 1, O[1])
        for x in (329, 355):
            l.rect(x, 80, 2, 34, O[1])
            l.rect(x, 80, 1, 34, O[3])
        l.rect(329, 80, 28, 1, O[2])
        for x in (331, 354):
            l.disco(x, 114, 3, O[0])
            l.disco(x, 114, 1, O[2])
        perfil(l, 336, 77, (2, 4, 6, 7, 7, 7, 6, 5, 5), (P[0], P[1], P[2]))
        l.rect(340, 79, 3, 1, P[1])
        for x in (344, 350):
            l.rect(x, 82, 5, 4, P[1])
            l.rect(x, 82, 5, 1, O[1])
        for x, w, c in ((333, 8, R[1]), (342, 6, E[2]), (349, 5, O[1])):
            l.rect(x, 97, w, 7, c)
            l.rect(x, 97, w, 1, C[3])
            l.rect(x + 1, 100, w - 2, 1, O[3])

    def adornos(self, l):
        # espejo de sol
        for k in range(16):
            a = k * math.tau / 16
            l.linea([(342 + 7 * math.cos(a), 28 + 7 * math.sin(a)), (342 + (13 if k % 2 == 0 else 10) * math.cos(a), 28 + (13 if k % 2 == 0 else 10) * math.sin(a))], O[1 if k % 2 else 2], 1)
        l.disco(342, 28, 8, O[0])
        l.disco(342, 28, 7, O[2])
        l.disco(342, 28, 5, "b8d4d0")
        l.linea([(339, 30), (344, 25)], "e8f8f4", 2)

    def tapete(self, l):
        def centro(x, y):
            f = (y - 125) // 9
            a, b = (x + (f % 2) * 12) % 24 - 12, 8 - (y - 125) % 9
            d = math.hypot(a * 0.72, b)
            if 6.8 < d < 7.9:
                return O[2]
            if 4 < d < 4.9 or d < 1.4:
                return O[1]
            return E[2] if trama(x, y) < 0.2 else E[1]

        tapete_marco(l, [(1.2, O[2]), (1.4, M[1]), (0.8, O[2])], centro, X, O[1])
        cojin(l, (R[0], R[1], R[2], X))

    # --- el Bund y Pudong
    def _torre_perla(self, l, x, base, luces):
        rosa = ("a04868", "d47894", "f4b4c0")
        l.rect(x, base - 46, 1, 12, "a8a8b8")
        for a in (-2, 0, 2):
            l.rect(x + a, base - 32, 1, 32, "c0b8c0" if a < 2 else "9c98a8")
        for s in (-1, 1):
            l.linea([(x + s * 2, base - 10), (x + s * 6, base)], "a8a0b0", 1)
        for y, r in ((base - 36, 2), (base - 29, 4), (base - 11, 6)):
            for j in range(-r, r + 1):
                for i in range(-r, r + 1):
                    if i * i + j * j <= r * r + 1:
                        l.punto(x + i, y + j, rosa[2] if i + j < -r * 0.6 else rosa[1] if i + j < r * 0.5 else rosa[0])
            l.rect(x - r + 1, y, r * 2 - 1, 1, "fce0b0")
            luces.append((x - r + 1, y, r * 2 - 1, 1, 0))
        for y in (base - 22, base - 19):
            l.rect(x - 1, y, 3, 1, rosa[1])

    def _torres(self, l, x0, base, luces):
        """Pudong: la torre que gira, el destapador, Jin Mao y las demás."""
        a, b, s = "88b0c0", "a8ccd4", "6890a4"
        for j in range(44):  # torre de Shanghái, que gira
            w = 4 + j // 9
            d = round(1.2 * math.sin(j / 9))
            l.rect(x0 + 30 - w // 2 + d, base - 44 + j, w + 1, 1, a)
            l.rect(x0 + 30 - w // 2 + d, base - 44 + j, max(1, w // 3), 1, "d0e8e8")
            l.punto(x0 + 30 - w // 2 + d + (j // 3) % (w + 1), base - 44 + j, s)
        for j in range(37):  # el destapador
            w = 5 + j // 12
            l.rect(x0 + 19 - w // 2, base - 37 + j, w, 1, b)
            l.rect(x0 + 19 - w // 2 + w - 2, base - 37 + j, 2, 1, s)
        l.rect(x0 + 18, base - 35, 2, 4, "d8e4dc")
        for k, (w, h) in enumerate(((1, 4), (3, 4), (5, 7), (7, 8), (9, 9))):  # Jin Mao
            y = base - 32 + (0, 4, 8, 15, 23)[k]
            l.rect(x0 + 40 - w // 2, y, w, h, "c8b498")
            l.rect(x0 + 40 + w // 2, y, 1, h, "a08c78")
            l.rect(x0 + 40 - w // 2, y, w, 1, "e8d8b8")
        for x, w, h, c in ((-9, 8, 17, a), (0, 6, 13, "b8b4b0"), (10, 5, 20, "98b8bc"), (47, 8, 22, a), (55, 7, 15, "bcb0a4"), (24, 5, 18, "a4b4b8")):
            l.rect(x0 + x, base - h, w, h, c)
            l.rect(x0 + x, base - h, w, 1, "e4ece4")
            l.rect(x0 + x + w - 1, base - h, 1, h, s)
            for y in range(base - h + 3, base - 1, 3):
                for q in range(x0 + x + 1, x0 + x + w - 2, 2):
                    l.punto(q, y, "7090a0")
                    luces.append((q, y, 1, 1, (q * 7 + y * 5) % 10 / 10))
        for x, y0 in ((19, 28), (30, 38), (40, 16)):
            for y in range(base - y0, base - 2, 3):
                l.punto(x0 + x, y, "7090a0")
                luces.append((x0 + x - 1, y, 1, 1, (y * 3) % 10 / 14))
                luces.append((x0 + x + 1, y + 1, 1, 1, (y * 7) % 10 / 14))

    def lejos(self, l, luces):
        r = random.Random(4)
        x = 0
        while x < 260:
            w, h = r.randint(5, 10), r.randint(6, 15)
            l.rect(x, 53 - h, w, h, "b8ccd0")
            l.rect(x, 53 - h, w, 1, "d4e0dc")
            if r.random() < 0.7:
                luces.append((x + 2, 55 - h, 1, 1, 0.2))
                luces.append((x + w - 2, 58 - h, 1, 1, 0.3))
            x += w + r.randint(0, 2)
        for x0 in (116, 18, 212):
            self._torres(l, x0, 53, luces)

    def medio(self, l, luces):
        pa.agua(l, 53, 74, ("5c8c94", "78a8a8", "a8ccc0", "e8ecd0"), 5, 130)
        for x in (117, 10, 208):
            pa.arbusto(l, x - 10, 53, 24, V[:3], x)
            self._torre_perla(l, x, 53, luces)
        l.rect(0, 53, 260, 1, "d8d0b8")
        # barcos del Huangpu
        for x, y in ((130, 59), (40, 60), (222, 58), (178, 61)):
            l.rect(x - 3, y + 4, 26, 1, "d8ecdc")
            l.rect(x, y, 19, 3, M[2])
            l.rect(x + 1, y + 3, 17, 1, M[0])
            l.rect(x - 1, y, 21, 1, O[2])
            l.rect(x + 3, y - 3, 13, 3, R[1])
            l.rect(x + 2, y - 4, 15, 1, O[1])
            l.rect(x + 6, y - 6, 7, 2, R[2])
            l.rect(x + 5, y - 7, 9, 1, O[1])
            for q in range(x + 4, x + 15, 3):
                l.rect(q, y - 2, 2, 1, "fce8b0")
                luces.append((q, y - 2, 2, 1, 0))
        for x0, c in ((117, "e498a8"), (10, "e498a8"), (208, "e498a8")):  # reflejos
            for x in range(x0 - 4, x0 + 5):
                for y in range(55, 63):
                    if trama(x, y) < 0.36 - (y - 55) * 0.04:
                        l.punto(x, y, c)

    def cerca(self, l, luces):
        # el malecón: baranda, faroles y ramas de plátano
        l.rect(0, 66, 260, 2, "dcccac")
        l.rect(0, 66, 260, 1, "f4e8cc")
        for x in range(0, 260, 4):
            l.rect(x, 68, 2, 4, "c8b494")
            l.rect(x, 68, 1, 4, "e8dcbc")
        l.rect(0, 72, 260, 2, "b8a484")
        for x in (99, 160, 30, 200, 245):
            l.rect(x - 2, 64, 5, 10, "d0bc98")
            l.rect(x - 2, 64, 5, 1, "f4e8cc")
            pa.farol_calle(l, x, 64, 11, luces, E[0], "f8ecc8")
        for x0, s in ((260, -1), (0, 1), (171, -1), (72, 1)):
            for k, (a, b) in enumerate(((0, 2), (5, 5), (10, 3), (3, 9), (8, 10), (14, 6))):
                follaje(l, x0 + a * s, b, 5, 3.4, ("6c7c2c", "a4a83c", "d8cc64", "f0e498"), k + x0, 0.3)

    def porche(self):
        def techo(l, c):
            # alero escalonado con abanicos
            for y, h, k in ((0, 3, M[2]), (3, 3, M[1]), (6, 2, O[1])):
                l.rect(0, y, 260, h, k)
                l.rect(0, y, 260, 1, M[4] if y < 6 else O[3])
            l.rect(0, 8, 260, 1, X)
            for x in range(10, 260, 20):
                abanico(l, x, 6, 5, (O[0], E[2], O[2]), 4)
                l.rect(x - 3, 9, 7, 1, O[1])
                l.rect(x - 1, 10, 3, 1, O[1])
                for a, b, w in ((-4, 9, 1), (4, 9, 1), (-2, 10, 1), (2, 10, 1), (-1, 11, 3)):
                    l.rect(x + a, b, w, 1, X)

        def vidrio(l, x, y):
            l.rect(x + 4, y + 5, 12, 31, X)
            l.rect(x + 5, y + 6, 10, 29, "fce4a8")
            for yy in range(y + 6, y + 35):
                for i in range(10):
                    if (yy - y + abs(i - 5) * 2) % 10 == 0:
                        l.punto(x + 5 + i, yy, E[2])
            l.rect(x + 9, y + 6, 1, 29, O[1])
            for k in range(3):
                l.rect(x + 5 + k * 2, y + 42 + k * 4, 10 - k * 4, 1, O[2])

        def bicicleta(l, c):
            # bicicleta con canasta de magnolias
            for x in (230, 250):
                l.disco(x, 100, 8, X)
                l.disco(x, 100, 6, G[1])
                l.disco(x, 100, 5, "a89880")
                for a, b in ((5, 0), (0, 5), (3, 3), (3, -3)):
                    l.linea([(x - a, 100 - b), (x + a, 100 + b)], C[1], 1)
                l.disco(x, 100, 1, X)
            for w, k in ((3, X), (1, R[2])):
                for p in ([(230, 100), (236, 89), (248, 89), (240, 100), (230, 100)], [(236, 89), (240, 100)], [(250, 100), (247, 84)]):
                    l.linea(p, k, w)
            l.rect(232, 85, 9, 3, X)
            l.rect(233, 85, 7, 1, M[3])
            l.linea([(247, 84), (243, 81)], X, 2)
            l.rect(245, 80, 11, 8, X)
            l.rect(246, 82, 9, 5, "c89050")
            for x in range(246, 255, 2):
                l.rect(x, 82, 1, 5, "e8b878")
            for x in (247, 251, 254):
                l.disco(x, 78, 3, X)
                l.disco(x, 78, 2, P[1])
                l.punto(x, 78, "f0c8d4")

        return dict(
            borde=X, pared=C, piso=("7c4828", "8c5430", "9c6034", "ac7040", "c89060"), madera=M, poste=(M[0], M[2], M[4]), banca=M,
            jardinera=(E[0], E[1], E[3]), cortina=(C[0], C[2], C[3]), hojas=V, flores=(R[2], P[1], R[3]), tapete=(E[2], E[0], O[2]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (M[0], M[2], M[4]), None, O[2], None, detalle=vidrio),
            baranda=self._baranda, objeto=bicicleta,
        )

    def _baranda(self, l, c):
        # hierro con abanicos
        for y, h in ((60, 4), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, M[2])
            l.rect(41, y, 178, 1, O[2])
        for x in range(50, 219, 17):
            for j in range(12):
                for i in range(-8, 9):
                    d = math.hypot(i, j)
                    q = math.atan2(j, i) / math.pi * 6
                    if abs(d - 8) < 0.6 or abs(d - 11) < 0.5 or (d < 8 and abs(q - round(q)) < 1.1 / max(1, d)):
                        l.punto(x + i, 75 - j, O[1] if d > 7 else G[1])

    def _farol(self, l, x, luz):
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((5, 5, 9, 9, 13, 13, 13, 9, 9, 5)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            l.rect(x - w // 2, 13 + j, w, 1, luz[1] if j % 3 != 1 else O[2])
        l.rect(x - 1, 15, 3, 6, luz[2])
        l.rect(x, 23, 1, 3, O[2])

    def visita(self, l):
        co.alfeizar(l, (M[0], M[3], M[4]))
        for x, s in ((0, 0), (259, 1)):  # cortinas de terciopelo
            cortina(l, x, 6, 78, 26, (E[0], E[1], E[2], E[3]), s, 0.62, 9, (O[0], O[1], O[2]))
        perfil(l, 47, 66, (4, 5, 7, 8, 8, 8, 8, 7, 6, 5, 5, 7), (E[1], E[2], E[3]), X)
        for p, f in (([(47, 65), (45, 58), (41, 54)], (41, 53)), ([(47, 65), (50, 56), (53, 52)], (53, 51))):
            l.linea(p, M[1], 1)
            l.disco(f[0], f[1] - 1, 5, X)
            magnolia(l, *f)
        ob.taza(l, 206, 77, (P[0], P[1], P[2]), X)

    def objetos(self):
        def nev(l):
            # nevera redondeada de los treinta: cromo escalonado y abanico
            for k in range(3):
                l.rect(10 + k, 4 + k * 2, 8 - k * 2, 1, O[2])
            abanico(l, 14, 24, 9, (O[0], E[1], O[2]), 6)
            for x in (6, 9, 12):
                l.rect(x, 42 + (x - 6), 2, 28 - (x - 6), O[1])
                l.rect(x, 42 + (x - 6), 1, 28 - (x - 6), O[3])

        def discos(l, x, y, w, h):
            for k in range(9):
                c = (R[1], E[2], O[1], C[2], R[2], E[3], M[3], O[2], E[1])[k]
                l.rect(x + 1 + k * 3, y + 1 + (k * 5) % 3, 2, 7 - (k * 5) % 3, c)
            abanico(l, x + 41, y + 7, 6, (O[0], O[2], O[3]), 5)

        def mesa(l):
            # partitura, taza y abanico
            l.rect(4, 4, 19, 3, X)
            l.rect(5, 5, 17, 2, P[1])
            for x in (7, 11, 15, 19):
                l.rect(x, 5, 1, 1, G[0])
            ob.taza(l, 29, 6, (P[0], P[1], P[2]), X)
            l.rect(30, 2, 5, 1, O[1])
            for j in range(6):
                l.rect(48 - j, 6 - j, j * 2 + 1, 1, X)
            abanico(l, 48, 6, 5, (R[0], R[2], O[2]), 5, X)

        def alt(l, on):
            # araña escalonada de vidrio
            for y, w, h in ((14, 7, 5), (19, 13, 5), (24, 19, 5)):
                l.rect(10 - w // 2 - 1, y, w + 2, h + 1, X)
                l.rect(10 - w // 2, y + 1, w, 1, O[2])
                for j in range(2, h + 1):
                    for i in range(w):
                        c = ("fff4c8" if i % 3 else "f4c870") if on else (C[2] if i % 3 else C[0])
                        l.punto(10 - w // 2 + i, y + j - (j == h), c)
            l.rect(0, 29, 21, 1, X)
            for x, n in ((4, 3), (10, 6), (16, 3)):
                l.rect(x - 1, 30, 3, n, X)
                l.rect(x, 30, 1, n - 1, "fff4c8" if on else C[2])

        f, fa = ob.lampara(X, O[1], ("f4c870",) * 3, (C[0],) * 3, (3,), 15, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (E[0], E[2], E[3]), O[:3], corte=30, redonda=5, manija="palanca", detalle=nev),
            tele=ob.tele(X, (M[1], M[3], M[4]), mando=(O[0], O[1], O[3]), mueble=ob.repisa(X, (M[1], M[2], M[4]), discos), redonda=5, marco=M[0], perilla=(E[0], E[2], E[4])),
            mesita=ob.mesita(X, (M[0], M[2], M[4]), mesa, "torneada"),
            balde=ob.balde(X, (E[0], E[1], E[3]), "metal", [(3, 3, 6, 5, R[2]), (9, 2, 6, 6, P[1])], banda=O),
            radio=ob.tocadiscos(X, (M[1], M[3], M[4]), True, sello=E[2], metal=O[:3]),
            radio_apagada=ob.tocadiscos(X, (M[1], M[3], M[4]), False, sello=E[2], metal=O[:3]),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (M[1], M[3], M[4]), (C[0], C[3]), (E[1], E[3]), "plano", (E[0], E[1], E[2]), detalle=lambda l: [l.rect(x, y, w, 1, O[2]) for x, y, w in ((5, 5, 7), (5, 47, 7), (51, 5, 7), (51, 47, 7))] + [l.rect(x, y, 1, 7, O[2]) for x, y in ((5, 5), (57, 5), (5, 41), (57, 41))]),
            calendario=ob.calendario(X, (R[0], R[1], R[2]), (C[0], C[3]), O[:3], "clip", lambda l: [l.rect(6, 6, 5, 1, O[2])]),
            botiquin=ob.botiquin(X, (O[0], O[1], O[3]), (C[0], C[2], C[3]), cruz=R[1], placa=P[2], tipo="doble"),
            camara=ob.camara(X, (G[0], G[1], G[2]), O[:3], "caja"),
            reloj=ob.reloj(X, (O[0], O[1], O[3]), (C[1], C[3]), M[0], E[1], "octagono"),
        )


CUARTO = Shanghai
