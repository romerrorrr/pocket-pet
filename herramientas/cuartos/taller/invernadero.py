"""Glass greenhouse: hierro blanco, vidrio aguamarina, barro y limones. Afuera siempre cae una llovizna."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1b2622"
Z = ("93c2b8", "b0d6cb", "c6e4d9", "e0f3ea")  # vidrio
C = ("b9c4bc", "dfe6de", "f3f7f0", "ffffff")  # hierro blanco
B = ("8a4a34", "b26447", "cf8260", "e8a986")  # barro
V = ("2f5c42", "47805a", "6fa866", "a5cf7e")  # hojas
Y = ("b98a1e", "eec23c", "ffe27a", "fff5c0")  # limón
A = ("5c4632", "7d6246", "a08460", "c4a980")  # madera gris
ROSA = ("c4587e", "ee92ae", "ffd0da")


def limon(l, x, y):
    l.rect(x, y, 3, 3, Y[1])
    l.punto(x, y, Y[2])
    l.punto(x + 2, y + 2, Y[0])


def helecho(l, x, y, r, sem=1, largo=13):
    """Helecho colgante: frondas que caen desde (x, y)."""
    for k in range(9):
        a = (k - 4) / 4
        for t in range(largo):
            u = t / largo
            px = round(x + a * largo * 0.85 * u)
            py = round(y - 4 * math.sin(u * 2.6) * (1 - abs(a) * 0.3) + u * u * largo * (0.55 + 0.5 * (k % 2)))
            l.punto(px, py, r[2] if k % 2 else r[1])
            if t % 2:
                l.punto(px - 1, py + 1, r[0] if k % 3 else r[1])
                l.punto(px + 1, py, r[3] if k % 2 else r[2])


class Invernadero(Cuarto):
    id = "invernadero"
    X = X
    foco = 92
    sol = (152, 13)
    cielos = dict(
        dia=("9dbccb", "b5ced6", "cddfe0", "e6eee6"),
        amanecer=("938fb8", "b9a5c2", "dfbcc0", "f6dcc8"),
        atardecer=("5e5a86", "94688e", "cf8080", "f0b688"),
        noche=("131a34", "1d2848", "2b3a5e", "3b4f72"),
    )
    nubes = ((70, 10, 34), (112, 18, 30), (150, 9, 36), (26, 15, 30), (200, 14, 34))
    muro_id = ("semillero", "Potting shelves", "Plants", "piso")
    esquina_id = ("limonero", "Lemon tree", "Plants", "piso")
    ventana_nombre = "Pointed window & potting bench"
    marco_capas = ((C[3], C[2], C[1]), (C[2], C[1], C[0]), (C[3], C[2], C[0]), (V[2], V[1], V[0]))
    marco_borde = V[0]
    nevera_marco = (V[2], B[2])

    def pared(self, l, x, y, w, h):
        """Vidriera con el jardín borroso detrás."""
        l.rect(x, y, w, h, Z[2])
        for py in range(y, y + h):
            for px in range(x, x + w):
                k = (px % 24, (py - y) % 20)
                f = 0.5 + 0.5 * math.sin(px * 2 * math.pi / 48 + 1) * math.cos((py - y) * 2 * math.pi / 40)
                if k[0] == 0 or k[1] == 0:
                    c = C[2]
                elif k[0] == 1 or k[1] == 1:
                    c = Z[0]
                elif (k[0] + k[1]) in (13, 14, 17) and 4 < k[0] < 13:
                    c = Z[3]
                else:
                    c = Z[1] if trama(px, py) < f * 0.75 else Z[2]
                l.punto(px, py, c)

    zocalo = staticmethod(con_moldura(ladrillos(B[:4], "dcb49a", 12, 5, 8), (C[3], C[2], C[0]), (B[1], B[0])))
    piso = staticmethod(baldosas(("c8c4b0", "d8d4c0", "beb9a4"), "a29d88", ("dad6c4", "e8e5d4", "d0ccb8"), 22, None, True))

    def techo(self, l, w):
        l.rect(0, 0, w, 12, Z[1])
        for x in range(0, w):
            for y in range(12):
                if (x + y) % 24 in (8, 9, 12):
                    l.punto(x, y, Z[3])
        for x in range(0, w, 24):
            l.rect(x, 0, 2, 12, C[2])
            l.rect(x + 2, 0, 1, 12, Z[0])
        l.rect(0, 0, w, 2, C[1])
        l.rect(0, 9, w, 3, C[2])
        l.rect(0, 9, w, 1, C[3])
        l.rect(0, 12, w, 1, C[0])

    def izquierda(self, l):
        co.planta(l, 13, 118, (B[0], B[1], B[3]), V, 70, "hojas", None, 20, 18)
        follaje(l, 13, 74, 13, 24, V, 4)
        for x, y in ((8, 66), (17, 80), (12, 58)):
            l.estrella(x, y, ROSA[1], ROSA[2])

    def muro(self, l):
        for y in range(11, 118):
            l.rect(154, y, 92, 1, V[1])
        tablas((V[0], V[1], V[1]), 10, V[0], V[2], 0.2)(l, 156, 13, 88, 105)
        for x in (154, 243):
            caja(l, x, 11, 3, 107, (C[0], C[2], C[3]))
        caja(l, 154, 11, 92, 3, (C[0], C[2], C[3]))
        # herramientas y etiqueta
        l.rect(212, 17, 24, 11, X)
        caja(l, 213, 18, 22, 9, (C[0], C[2], C[3]))
        letrero(l, 215, 20, "FERNS", V[0])
        for x, k in ((192, 0), (200, 1)):
            l.rect(x, 40, 2, 8, A[3])
            l.rect(x - 1, 48, 4, 6, "8f9a98" if k else "a9b4b0")
            l.punto(x, 54, "8f9a98")
        helecho(l, 226, 34, (V[1], V[2], V[3], "c9e6a0"), 1, 13)
        co.repisa(l, 157, 56, 86, (C[0], C[2], C[3]), False)
        r = random.Random(7)
        for j, y in enumerate((78, 97, 116)):
            caja(l, 157, y, 86, 2, (A[1], A[2], A[3]))
            l.rect(157, y + 2, 86, 1, V[0])
            x = 163
            k = j
            while x < 240:
                t = ("mata", "hojas", "bola", "cactus", "mata")[k % 5]
                barro = ((B[0], B[1], B[3]), (C[0], C[2], C[3]), (Y[0], Y[1], Y[2]))[(k * 2) % 3]
                co.planta(l, x, y, barro, V if t != "hojas" else V[1:], r.randint(9, 12) if t != "cactus" else 9, t, (None, (ROSA[1], ROSA[2]), None, None, (Y[1], Y[3]))[k % 5], 7, 5, None, k)
                x += 11
                k += 1

    def hueco(self, x, y):
        # ojiva
        dx = abs(x - 113)
        if y >= 46:
            return dx <= 33
        t = (46 - y) / 28.5
        return dx <= 33 * math.sqrt(max(0, 1 - t ** 1.7))

    def hueco_visita(self, x, y):
        k = (x - 32) % 66
        dx = abs(k - 32)
        if y >= 36:
            return dx <= 31
        t = (36 - y) / 25
        return dx <= 31 * math.sqrt(max(0, 1 - t ** 1.8))

    def _traceria(self, l, h, cx, w, y0, y1, corte):
        for y in range(y0, y1):
            for s in (-1, 1):
                if y < corte:
                    q = round(w / 2 * (1 - ((corte - y) / (corte - y0)) ** 1.6))
                    if h[y, cx + s * q]:
                        l.punto(cx + s * q, y, C[2])
        barrote(l, h, cx, y0, 1, y1 - y0, C[3])
        barrote(l, h, cx + 1, y0, 1, y1 - y0, C[0])
        barrote(l, h, cx - w // 2 - 2, corte, w + 4, 1, C[3])
        barrote(l, h, cx - w // 2 - 2, corte + 1, w + 4, 1, C[0])

    def barrotes(self, l, h):
        self._traceria(l, h, 113, 66, 18, 79, 46)
        for x in (96, 129):
            barrote(l, h, x, 47, 1, 32, C[2])
        r = random.Random(5)
        for _ in range(26):  # gotas en el vidrio
            x, y = r.randrange(81, 146), r.randrange(24, 78)
            if h[y, x] and h[y + 1 if y < 78 else y, x]:
                l.punto(x, y, "ffffff")

    def barrotes_visita(self, l, h):
        for k in range(3):
            self._traceria(l, h, 64 + k * 66, 62, 11, 77, 36)
        r = random.Random(6)
        for _ in range(70):
            x, y = r.randrange(33, 227), r.randrange(14, 75)
            if h[y, x]:
                l.punto(x, y, "ffffff")
                if r.random() < 0.3:
                    l.punto(x, y + 1, Z[3])

    def mueble(self, l):
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[1], A[3], "dcc7a2"))
        for x in (71, 111, 151):
            caja(l, x, 89, 4, 29, (C[0], C[2], C[3]))
        l.rect(75, 89, 36, 29, V[0])
        l.rect(115, 89, 36, 29, V[0])
        caja(l, 73, 109, 80, 3, (C[0], C[2], C[3]))
        for x, w in ((79, 9), (91, 11), (104, 8)):  # materas apiladas
            for k in range(3):
                perfil(l, x + 3, 91 + k * 6, (w + 1, w + 1, w - 1, w - 2, w - 3, w - 3), (B[0], B[2 - k % 2], B[3]))
        # regadera
        caja(l, 121, 97, 15, 12, ("5f8f94", "86b8b8", "c2e0da"))
        l.linea([(136, 104), (145, 95)], "86b8b8", 2)
        l.rect(143, 92, 5, 3, "c2e0da")
        l.linea([(122, 97), (126, 92), (132, 92), (135, 97)], "5f8f94", 1)
        for x in (77, 90, 118, 134):
            l.rect(x, 113, 12, 5, A[2])
            l.rect(x, 113, 12, 1, A[3])
            motas(l, x + 1, 112, 10, 1, [V[2], V[3]], 6, x)
        co.velador(l, ("cfe6d2", "eaf6e4", "ffffff"), (C[0], C[2], C[3]), 6, (3, 7, 9, 11, 13, 14, 15, 15), V[1], 85)
        co.planta(l, 104, 85, (B[0], B[2], B[3]), V[1:], 14, "hojas", (ROSA[1], ROSA[2]), 9, 6, None, 5)

    def esquina(self, l):
        # limonero en matera grande
        perfil(l, 345, 92, (26, 26, 26, 22, 22, 22, 21, 21, 21, 20, 20, 20, 19, 19, 19, 18, 18, 18, 17, 17, 17, 16, 16, 16, 16, 16), (B[0], B[1], B[3]))
        l.rect(332, 95, 26, 1, B[0])
        for x in range(336, 356, 4):
            l.rect(x, 104, 2, 2, B[3])
        l.linea([(345, 92), (344, 76), (346, 60), (343, 48)], A[1], 3)
        l.linea([(345, 72), (353, 60)], A[1], 2)
        l.linea([(344, 66), (336, 56)], A[1], 2)
        for x, y, rx, ry, s in ((345, 34, 15, 11, 1), (336, 45, 10, 10, 2), (354, 46, 10, 10, 3), (345, 52, 12, 7, 4)):
            follaje(l, x, y, rx, ry, V, s, 0.35)
        for x, y in ((336, 38), (349, 30), (355, 44), (341, 50), (331, 48), (350, 54), (343, 40)):
            limon(l, x, y)

    def adornos(self, l):
        # helechos que cuelgan junto al tablero
        motas(l, 4, 122, 350, 34, [V[2], V[1]], 26, 4)
        r = random.Random(2)
        for x in range(247, 326):  # enredadera sobre el tablero
            y = 12 + round(1.5 * math.sin(x / 5))
            l.punto(x, y, V[1])
            if x % 3 == 0:
                l.rect(x, y + 1, 2, 1 + r.randint(0, 2), V[2] if x % 2 else V[1])
            if x % 17 == 0:
                l.estrella(x, y + 2, ROSA[1], ROSA[2])

    def tapete(self, l):
        # estera de fique con hojas
        tapete_marco(l, [(1, B[1]), (1, Y[2]), (1, B[1])], lambda x, y: "d9c493" if (x // 3 + y // 2) % 2 else "c9b17d", "6e5a38", "d9c493")
        for x in range(96, 232, 17):
            for a, b, c in ((0, 0, 1), (1, -1, 2), (2, -2, 2), (-1, 1, 1), (2, 0, 2), (3, -1, 3), (0, -2, 2), (1, -3, 3), (-2, 2, 0)):
                l.rect(x + a, 141 + b, 2, 1, V[c])
        cojin(l, (Y[0], Y[1], Y[2], "7a5a14"))

    # --- jardín con lluvia
    def lejos(self, l, luces):
        pa.cerros(l, 36, 3, "a4c0b8", 25, 0.6, 1.5)
        for x in range(-4, 264, 9):
            pa.copa(l, x, 43 + x % 4, 6, ("6f9a86", "82ad94", "96bfa2", "aed0b0"), x)
        l.rect(0, 47, 260, 27, "7fae84")

    def medio(self, l, luces):
        pa.suelo(l, 49, ("8fbf78", "7dae6a"), ("abd38c", "6c9c5e"), 60)
        # senderos de grava
        for y in range(50, 74):
            t = (y - 50) / 24
            for x in range(260):
                if abs(x - 130) < 4 + t * 22 or abs((x - 130)) in range(round(52 + t * 14), round(56 + t * 22)):
                    l.punto(x, y, "e4dcc4" if trama(x, y) < 0.7 else "d2c8ac")
        # setos podados
        r = ("3c6b4a", "548a56", "74a866", "9cc67e")
        for x, y in ((104, 53), (156, 53), (84, 57), (176, 57), (46, 57), (214, 57), (22, 53), (238, 53)):
            for k, R in ((0, 5), (7, 3), (12, 2)):
                pa.copa(l, x, y - k, R, r, x + k)
        # fuente
        l.rect(121, 53, 19, 4, "c4c8c0")
        l.rect(121, 53, 19, 1, "e6eae2")
        l.rect(129, 45, 3, 8, "c4c8c0")
        l.rect(125, 45, 11, 2, "e6eae2")
        l.rect(130, 41, 1, 4, "e8f8fa")
        l.rect(123, 52, 15, 1, "9cd0d8")
        # arco de rosas
        for s in (68, 192):
            for a in range(-8, 9):
                y = 40 - round(math.sqrt(max(0, 64 - a * a)) * 0.7)
                l.rect(s + a, y, 1, 3, r[1 + a % 2])
                if a % 3 == 0:
                    l.punto(s + a, y + 1, ROSA[1])
            for a in (-8, 8):
                for y in range(40, 58):
                    l.rect(s + a - 1, y, 2, 1, r[y % 3])
                    if y % 5 == 0:
                        l.punto(s + a, y, ROSA[1])

    def cerca(self, l, luces):
        for x in range(0, 260, 13):
            if abs(x - 130) > 16:
                pa.arbusto(l, x, 73, 15, V[:3], x, (ROSA[1], Y[2], "ffffff", ROSA[2])[x // 13 % 4])
        for x in (98, 162, 56, 206):
            pa.farol_calle(l, x, 72, 22, luces, "2f4a40")

    def porche(self):
        def techo(l, c):
            l.rect(0, 0, 260, 8, Z[1])
            for x in range(260):
                for y in range(8):
                    if (x + y) % 22 in (5, 6, 9):
                        l.punto(x, y, Z[3])
            for x in range(0, 260, 22):
                l.rect(x, 0, 2, 8, C[2])
                l.rect(x + 2, 0, 1, 8, Z[0])
            l.rect(0, 0, 260, 1, C[1])
            l.rect(0, 6, 260, 2, C[2])
            l.rect(0, 8, 260, 1, X)
            r = random.Random(4)
            for x in range(0, 260, 2):
                if (x // 26) % 3 != 1:
                    h = r.randint(1, 5)
                    l.rect(x, 8, 2, h, V[1 + x // 2 % 2])
                    if x % 14 == 0:
                        l.estrella(x, 9 + h // 2, ROSA[1], ROSA[2])

        def limonero(l, c):
            perfil(l, 239, 96, (18, 18, 17, 16, 16, 15, 15, 14, 14, 13, 13, 12), (B[0], B[1], B[3]), X)
            t = Lienzo(40, 40)
            t.rect(19, 24, 2, 14, A[1])
            follaje(t, 20, 14, 12, 10, V, 3, 0.2)
            t.contorno(X)
            for x, y in ((13, 12), (22, 8), (26, 16), (17, 19)):
                limon(t, x, y)
            l.pegar(t, 219, 58)

        return dict(
            borde=X, pared=Z, piso=("a29d88", "beb9a4", "c8c4b0", "d8d4c0", "e8e5d4"), madera=(C[0], C[0], C[1], C[2], C[3]),
            poste=(C[0], C[1], C[3]), banca=(V[0], V[0], V[1], V[2], V[3]), jardinera=(B[0], B[1], B[2]),
            cortina=(Z[0], Z[1], Z[3]), hojas=V[:3], flores=(ROSA[1], Y[2], C[3]), tapete=("c9b17d", V[1], "e6d4a4"),
            farol=co.farol_vidrio(X, V, 9, 13), cubierta=techo,
            hoja=co.puerta(X, (C[0], C[2], C[3]), (Z[1], Z[3]), B[1], (2, 2, 16, 40), True, V[1]),
            baranda=co.baranda(X, (V[0], C[1], C[3]), 14, 1, "hierro"), objeto=limonero,
        )

    def visita(self, l):
        co.alfeizar(l, (C[0], C[2], C[3]))
        for x0 in (2, 239):
            for k, y in enumerate((30, 53, 76)):
                caja(l, x0, y, 19, 2, (A[1], A[2], A[3]))
                for i, t in enumerate(("mata", "hojas") if (k + x0) % 2 else ("cactus", "bola")):
                    co.planta(l, x0 + 5 + i * 9, y, (B[0], B[1 + i], B[3]), V, 10, t, (ROSA[1], ROSA[2]) if k == 1 else None, 7, 5, None, k + i)
        co.planta(l, 46, 78, (B[0], B[1], B[3]), V, 14, "mata", (Y[1], Y[3]), 11, 7, X)
        for k in range(3):
            limon(l, 200 + k * 5, 74)

    def objetos(self):
        def nev(l):
            # alacena de invernadero: vidrio arriba, plantas adentro
            l.rect(4, 4, 21, 28, X)
            l.rect(5, 5, 19, 26, Z[2])
            l.rect(5, 17, 19, 1, C[0])
            for x, c in ((7, "e06a5a"), (13, Y[1]), (19, "8fc060")):
                l.rect(x, 12, 4, 5, c)
                l.punto(x, 12, "ffffff")
            for x, c in ((7, ROSA[1]), (13, "f3a04a"), (19, V[2])):
                l.disco(x + 1, 28, 2, c)
            l.rect(14, 5, 1, 26, C[2])
            for k in range(6):
                l.punto(6 + k, 12 - k, "ffffff")
            for a, b in ((11, 62), (11, 59), (10, 56), (12, 53)):
                l.rect(a, b, 1, 3, V[1])
            for a, b in ((8, 57), (13, 55), (9, 53), (12, 50), (13, 59)):
                l.rect(a, b, 3, 2, V[2])
                l.punto(a, b, V[3])
            limon(l, 10, 46)

        def banco(l):
            l.rect(0, 37, 61, 5, X)
            caja(l, 1, 38, 59, 3, (A[1], A[2], A[3]))
            for x in (4, 51):
                l.rect(x, 42, 6, 11, X)
                l.rect(x + 1, 42, 4, 10, C[2])
                l.rect(x + 1, 42, 1, 10, C[3])
            l.rect(10, 48, 41, 3, X)
            l.rect(10, 49, 41, 1, C[1])
            for x, t in ((17, "mata"), (30, "cactus"), (43, "bola")):
                co.planta(l, x, 48, (B[0], B[2], B[3]), V, 4, "mata" if t != "cactus" else "mata", (ROSA[1], ROSA[2]) if x == 30 else None, 6, 3)

        def mesa(l):
            ob.libro(l, 5, 6, V[1], X=X)
            perfil(l, 47, 2, (8, 8, 7, 6, 5), (B[0], B[1], B[3]), X)
            l.rect(45, 0, 2, 2, V[2])
            l.rect(48, 0, 1, 2, V[3])

        f, fa = ob.lampara(X, C[1], ("d8b45a", "ffe9a6", "fffbe0"), ("8fb0a4", "b5d0c4", "d8ebe0"), (5, 9, 11, 13, 13, 13, 13, 13, 11), 16, (C[0], C[2], C[3]), None, False,
                              lambda l, on: [l.rect(x, 17, 1, 8, C[2]) for x in (6, 10, 14)] + [l.rect(4, 25, 13, 2, C[2]), l.rect(3, 27, 15, 1, X)])
        return dict(
            heladera=ob.nevera(X, (V[0], V[1], V[2]), (C[0], C[2], C[3]), corte=35, redonda=1, pie=V[0], manija="pomo", detalle=nev),
            tele=ob.tele(X, (C[0], C[2], C[3]), mando=(V[0], V[1], V[2]), mueble=banco, redonda=4, marco=C[0], antena=V[1]),
            mesita=ob.mesita(X, (C[0], C[2], C[3]), mesa, "torneada"),
            balde=ob.balde(X, ("5f8f94", "86b8b8", "c2e0da"), "metal", [(3, 4, 5, 4, C[2]), (8, 3, 7, 5, Y[2])], asa=True),
            radio=ob.tocadiscos(X, (B[0], B[1], B[3]), True, tipo="radio", metal=(C[0], C[1], C[3])),
            radio_apagada=ob.tocadiscos(X, (B[0], B[1], B[3]), False, tipo="radio", metal=(C[0], C[1], C[3])),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (C[0], C[2], C[3]), ("cfd6b0", "eef2d6"), ("4f8f8a", "80bcae"), "tela", (V[0], V[1], V[2]), detalle=lambda l: [follaje(l, x, y, 6, 4, V[1:], x) or l.estrella(x, y, ROSA[1], ROSA[2]) for x, y in ((5, 4), (57, 48))]),
            calendario=ob.calendario(X, (V[0], V[1], V[2]), (C[0], C[3]), Y, "cuerda", lambda l: l.rect(5, 5, 7, 1, C[2])),
            botiquin=ob.botiquin(X, (A[1], A[2], A[3]), (C[0], C[2], C[3]), cruz=V[1], placa=C[3], tipo="doble"),
            camara=ob.camara(X, (V[0], V[1], V[2]), ("9a7a2c", Y[1], Y[3]), "caja"),
            reloj=ob.reloj(X, (B[0], B[1], B[3]), (C[1], C[3]), V[0], B[1], "octagono"),
        )


CUARTO = Invernadero
