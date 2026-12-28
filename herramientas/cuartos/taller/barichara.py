"""Barichara patio: piedra dorada, verde de portón, teja y geranios, con el cañón al fondo."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "2a1a14"
T = ("d0a468", "e2bb80", "ecca94", "f5dcae")  # tapia
S = ("a8743c", "c08c4c", "d2a160", "e0b676", "eecb92")  # piedra
G = ("1f4a36", "2f6a4a", "4a8a5e", "7ab07e")  # portón
B = ("8c3f28", "b45c38", "cf7a4c", "e8a072")  # teja
A = ("4f3120", "74492c", "986540", "bd8a5a")  # madera
R = ("a02a34", "d2404a", "f07a72", "ffc0b0")  # geranio
C = ("d8c8a8", "f0e4ca", "fbf5e4", "ffffff")
V = ("3a6a3e", "5a8f4e", "8ab865")
O = ("8a5a22", "cf9a44", "f3d585")


def geranio(l, cx, base, w=11, alto=9, colgante=False, borde=None, sem=1):
    y = co.matera(l, cx, base, (B[0], B[1], B[3]), 6, w - 2, borde)
    follaje(l, cx, y - alto // 2 + 1, w * 0.62, alto * 0.55, V, sem)
    r = random.Random(sem)
    for _ in range(w // 2):
        l.estrella(cx + r.randint(-w // 2, w // 2), y - r.randint(2, alto), R[1], R[2])
    if colgante:
        for k in range(4):
            q = cx - w // 2 + k * (w // 3)
            for j in range(r.randint(3, 7)):
                l.punto(q, y + 1 + j, V[1 + j % 2])


def hormiga(l, x, y):
    """La hormiga culona, tallada en piedra. 28x20."""
    for cx, cy, rx, ry in ((7, 10, 5, 4), (14, 11, 4, 3), (22, 9, 7, 6)):
        for j in range(-ry, ry + 1):
            for i in range(-rx, rx + 1):
                if (i / rx) ** 2 + (j / ry) ** 2 <= 1.05:
                    v = i / rx + j / ry
                    l.punto(x + cx + i, y + cy + j, S[4] if v < -0.7 else S[3] if v < 0.1 else S[2] if v < 0.8 else S[0])
    for a, b in (((10, 13), (6, 19)), ((13, 13), (12, 19)), ((16, 13), (19, 19)), ((4, 7), (1, 2)), ((7, 6), (6, 1))):
        l.linea([(x + a[0], y + a[1]), (x + b[0], y + b[1])], S[0], 1)
    l.rect(x + 4, y + 9, 2, 2, A[0])
    for k in (18, 22, 26):
        l.rect(x + k, y + 5, 1, 8, S[1])


class Barichara(Cuarto):
    id = "barichara"
    X = X
    foco = 88
    horizonte = 46
    sol = (118, 13)
    nubes = ((60, 12, 28), (128, 19, 24), (24, 22, 18), (198, 10, 30))
    muro_id = ("piedra", "Golden stone wall & bench", "Wall", "piso")
    esquina_id = ("hormiga", "Carved stone ant", "Decor", "piso")
    ventana_nombre = "Balustrade window & green chest"
    marco_capas = ((A[3], A[2], A[1]), (G[2], G[1], G[0]), (G[3], G[2], G[1]), (G[2], G[1], G[0]), (C[3], C[2], C[0]))
    nevera_marco = (G[3], S[3])
    pared = staticmethod(pintada(T, 9))
    zocalo = staticmethod(con_moldura(piedra(S, "8c6236", 7, (7, 8, 7)), (S[4], S[3], S[0]), (S[1], S[0])))
    piso = staticmethod(baldosas((B[2], "c26e44", "d8865a"), B[0], (B[3], "d8885c", "eaa67c"), 20, None, True))

    def techo(self, l, w):
        # caña brava con vigas
        l.rect(0, 0, w, 12, "a88250")
        for x in range(0, w, 3):
            l.rect(x, 0, 1, 10, "c9a26a")
            l.rect(x + 2, 0, 1, 10, "80603a")
        l.rect(0, 4, w, 1, "80603a")
        for x in range(14, w, 52):
            veta(l, x, 0, 12, 11, (A[0], A[1], A[2]), True, x)
            l.rect(x, 0, 1, 11, A[3])
            l.rect(x + 11, 0, 1, 11, A[0])
            l.rect(x + 1, 11, 11, 1, A[0])
        l.rect(0, 10, w, 1, A[1])
        l.rect(0, 11, w, 1, A[0])

    def izquierda(self, l):
        # portón verde con marco de piedra
        l.rect(0, 14, 30, 104, S[2])
        for k, y in enumerate(range(14, 118, 13)):
            l.rect(24, y, 6, 12, S[2 + k % 3])
            l.rect(24, y + 12, 6, 1, S[0])
        caja(l, 0, 20, 24, 98, G[:3])
        for x in (6, 13, 20):
            l.rect(x, 22, 1, 94, G[0])
            l.rect(x + 1, 22, 1, 94, G[3])
        for y in (30, 58, 86, 108):
            for x in (3, 10, 17):
                l.rect(x, y, 2, 2, O[1])
                l.punto(x, y, O[2])
        l.disco(18, 68, 2, O[1])

    def muro(self, l):
        piedra(S, "8c6236", 3, (11, 13, 10, 12), (15, 24))(l, 154, 11, 92, 107)
        for k, y in enumerate(range(12, 118, 14)):  # esquinas labradas
            for x, w in ((154, 8 if k % 2 else 12), (246 - (8 if k % 2 else 12), 8 if k % 2 else 12)):
                l.rect(x, y, w, 13, S[3])
                l.rect(x, y, w, 1, S[4])
                l.rect(x, y + 12, w, 1, S[0])
        # nicho con vela y plato de barro
        for y in range(16, 46):
            a = 9 if y > 24 else round(9 * math.sqrt(1 - ((25 - y) / 9.5) ** 2))
            l.rect(223 - a, y, a * 2 + 1, 1, A[1])
            l.rect(223 - a + 2, y, max(0, a * 2 - 2), 1, B[0])
        l.rect(213, 46, 21, 2, S[4])
        l.rect(213, 48, 21, 1, S[0])
        l.rect(221, 36, 5, 10, C[2])
        l.rect(225, 36, 1, 10, C[0])
        l.rect(222, 32, 3, 3, "ffd27a")
        l.punto(223, 31, "fff2c4")
        l.rect(223, 35, 1, 1, A[0])
        for x in (217, 229):
            l.estrella(x, 43, R[1], R[2])
            l.punto(x, 45, V[1])
        co.repisa(l, 157, 56, 86, (A[0], A[2], A[3]), True)
        # poyo de piedra con cojines y materas
        l.rect(158, 100, 84, 18, S[1])
        l.rect(156, 97, 88, 4, S[3])
        l.rect(156, 97, 88, 1, S[4])
        l.rect(156, 101, 88, 1, S[0])
        for x in (178, 200, 222):
            l.rect(x, 102, 1, 16, S[0])
        for x, c in ((159, R), (226, G)):
            caja(l, x, 84, 15, 13, (c[0], c[1], c[2]))
            for j in range(3, 12, 4):
                l.rect(x + 1, 84 + j, 13, 1, C[1])
        geranio(l, 183, 97, 13, 12, False, None, 3)
        geranio(l, 215, 97, 13, 12, False, None, 5)

    def hueco(self, x, y):
        return y >= 18 + round(((x - 113) / 33) ** 2 * 7)

    def hueco_visita(self, x, y):
        k = (x - 32) % 100
        return k <= 95 and y >= 12 + round(((k - 47.5) / 48) ** 2 * 9)

    def _balaustres(self, l, h, x0, x1, y0, alto):
        barrote(l, h, x0, y0, x1 - x0, 2, G[2])
        barrote(l, h, x0, y0, x1 - x0, 1, G[3])
        for x in range(x0 + 2, x1 - 2, 8):
            for j in range(alto):
                w = (3, 1, 1, 3, 3, 4, 4, 3, 3, 1, 1, 3)[min(11, j * 12 // alto)]
                barrote(l, h, x + 2 - w // 2, y0 + 2 + j, w, 1, G[1])
                barrote(l, h, x + 2 - w // 2, y0 + 2 + j, 1, 1, G[3])

    def barrotes(self, l, h):
        self._balaustres(l, h, 80, 147, 62, 17)

    def barrotes_visita(self, l, h):
        self._balaustres(l, h, 32, 228, 60, 17)

    def sobre_marco(self, l):
        # alero de teja sobre la ventana
        for x in range(74, 153):
            q = (x - 74) % 7
            for y in range(11, 16):
                l.punto(x, y, B[3] if q in (2, 3) else B[1] if q > 4 else B[2])
            l.rect(x, 16, 1, 1 if 0 < q < 6 else 0, B[1])
            if q == 6:
                l.rect(x, 12, 1, 4, B[0])

    def mueble(self, l):
        # arcón verde con herrajes
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[1], A[2], A[3]))
        caja(l, 70, 89, 86, 26, G[:3])
        for k in range(3):
            x = 73 + k * 27
            l.rect(x, 92, 25, 20, G[0])
            caja(l, x + 1, 93, 23, 18, (G[0], G[1], G[3]))
            for a in range(4):
                l.rect(x + 12 - a, 98 + a, a * 2 + 1, 1, G[3])
                l.rect(x + 12 - a, 105 - a, a * 2 + 1, 1, G[2])
            l.rect(x + 11, 101, 3, 2, O[1])
        for x in (72, 149):
            l.rect(x, 115, 6, 3, A[1])
        co.velador(l, ("e2c294", "f8e2b8", "fff6dc"), (B[0], B[1], B[3]), 5, (9, 10, 11, 12, 13, 14, 15, 15), O[1], 85)
        for y, w in ((79, 5), (80, 7), (81, 7), (82, 5)):
            l.rect(87 - w // 2, y, w, 1, B[1])
        geranio(l, 104, 85, 12, 11, False, None, 2)

    def esquina(self, l):
        # la hormiga sobre su pedestal
        caja(l, 331, 100, 29, 18, (S[1], S[2], S[4]))
        caja(l, 329, 94, 31, 6, (S[1], S[3], S[4]))
        l.rect(335, 105, 21, 8, S[1])
        for x in range(337, 355, 4):
            l.rect(x, 107, 2, 4, S[3])
        hormiga(l, 331, 74)
        geranio(l, 318, 118, 14, 14, False, None, 8)

    def adornos(self, l):
        # matera colgada de la viga
        l.rect(330, 11, 1, 9, A[1])
        geranio(l, 330, 28, 13, 8, True, None, 6)

    def tapete(self, l):
        # tejido de fique con franjas
        tapete_franjas(l, [(0.1, G[1]), (0.08, C[2]), (0.16, "dcc08c"), (0.05, R[1]), (0.22, "dcc08c"), (0.05, R[1]), (0.16, "dcc08c"), (0.08, C[2]), (0.1, G[1])], X, C[1])
        for x in range(90, 230, 12):
            for a in range(4):
                l.rect(x - a, 136 + a, a * 2 + 1, 1, B[1])
                l.rect(x - a, 142 - a, a * 2 + 1, 1, B[1])
            l.rect(x - 1, 139, 3, 1, C[2])
        cojin(l, (B[0], B[1], B[3], X))

    # --- tejados, la catedral y el cañón
    def lejos(self, l, luces):
        pa.picos(l, 48, ((20, 26, 70), (78, 21, 60), (140, 27, 80), (205, 22, 66), (250, 27, 60)), "8fa3bd", "a9bacb")
        pa.cerros(l, 40, 3, "a3a88c", 22, 0.7, 2, "bcb894")
        pa.cerros(l, 45, 2, "8fa26c", 15, 2, 1.5, "aeb97c")

    def medio(self, l, luces):
        # catedral de piedra
        for x in (112, 134):
            l.rect(x, 25, 9, 32, S[3])
            l.rect(x + 7, 25, 2, 32, S[1])
            for j in range(5):
                l.rect(x + 4 - j, 20 + j, j * 2 + 1, 1, S[2] if j % 2 else S[4])
            l.rect(x + 4, 17, 1, 3, A[0])
            l.rect(x + 3, 28, 3, 5, A[1])
            luces.append((x + 3, 29, 3, 4, 0.1))
            l.rect(x, 36, 9, 1, S[4])
        l.rect(121, 34, 13, 23, S[2])
        for j in range(6):
            l.rect(127 - j, 29 + j, j * 2 + 1, 1, S[3])
        l.disco(127, 38, 2, A[1])
        l.rect(125, 47, 5, 10, G[1])
        cs = [(C[2], C[0]), ("f3e2be", "d4bd90"), (S[4], S[2])]
        TJ = (B[2], B[0], B[3])
        x = -8
        for i, w in enumerate((22, 18, 24, 20, 23, 0, 21, 24, 19, 23, 20, 24, 22)):
            if not w:
                x += 27
                continue
            y = 47 + (i * 4) % 7
            c = cs[i % 3]
            l.rect(x, y, w, 24, c[0])
            l.rect(x + w - 2, y, 2, 24, c[1])
            for j in range(6):
                q = 5 - j
                l.rect(x - 1 + q // 2, y - 6 + j, w + 2 - q // 2 * 2, 1, B[2] if j else B[3])
                for k in range(x + j % 2, x + w, 3):
                    l.punto(k, y - 6 + j, B[1])
            l.rect(x - 1, y, w + 2, 1, B[0])
            for k in range(x + 4, x + w - 5, 8):
                l.rect(k, y + 4, 4, 6, G[1])
                l.rect(k + 1, y + 5, 2, 3, G[3])
                luces.append((k + 1, y + 5, 2, 3, ((k * 3 + i) % 10) / 10))
            l.rect(x, y + 14, w, 3, G[2] if i % 2 else B[1])
            x += w
        pa.suelo(l, 64, (S[3], S[2]), (S[4], S[1]), 60)

    def cerca(self, l, luces):
        for x, y, R_ in ((92, 38, 9), (164, 37, 10), (44, 38, 9), (222, 38, 9)):
            pa.copa(l, x, y, R_, ("456f3e", "648f4a", "8bb35c", "b4cf7c"), x, ("7a5236", "9c7048"), 69)
        for x, y in ((92, 34), (166, 33), (44, 35), (222, 34)):
            motas(l, x - 7, y - 5, 14, 9, [R[2], R[1]], 9, x)
        l.rect(0, 69, 260, 5, S[2])
        for x in range(0, 260, 14):
            l.rect(x, 69, 13, 4, S[3] if x // 14 % 2 else S[2])
            l.rect(x, 69, 13, 1, S[4])
        pa.farol_calle(l, 150, 69, 24, luces, A[0])
        pa.farol_calle(l, 106, 69, 24, luces, A[0])
        pa.farol_calle(l, 200, 69, 24, luces, A[0])

    def porche(self):
        def clavos(l, x, y):
            for yy in (6, 20, 44, 56):
                for xx in (2, 8, 14):
                    l.rect(x + xx, y + yy, 2, 2, O[1])
                    l.punto(x + xx, y + yy, O[2])
            l.rect(x + 9, y + 1, 1, 60, G[0])
            l.disco(x + 13, y + 33, 2, O[1])

        def objeto(l, c):
            l.rect(224, 98, 31, 12, X)
            caja(l, 225, 99, 29, 10, (S[1], S[2], S[4]))
            t = Lienzo(34, 24)
            hormiga(t, 2, 2)
            t.contorno(X)
            l.pegar(t, 222, 76)

        return dict(
            borde=X, pared=T, piso=(B[0], B[1], B[2], B[2], B[3]), madera=(G[0], G[0], G[1], G[2], G[3]), poste=(S[0], S[2], S[4]),
            banca=(A[0], A[1], A[2], A[3], "d6a878"), jardinera=(A[0], A[1], A[2]), cortina=(C[0], C[1], C[3]),
            hojas=V, flores=(R[1], R[2], R[1]), tapete=("dcc08c", R[1], G[1]), farol=co.farol_vidrio(X, (A[0], A[1], A[2]), 9, 12),
            cubierta=co.techo_tejas(X, B), hoja=co.puerta(X, G[:3], None, O[1], None, tablas=True, detalle=clavos),
            baranda=co.baranda(X, (G[0], G[1], G[3]), 8, 3, "torneada"), objeto=objeto,
        )

    def visita(self, l):
        co.alfeizar(l, (S[0], S[3], S[4]))
        for x0 in (0, 239):
            for k, y in enumerate(range(6, 78, 12)):
                l.rect(x0, y, 21, 11, S[2 + k % 2])
                l.rect(x0, y, 21, 1, S[4])
                l.rect(x0, y + 11, 21, 1, S[0])
                l.rect(x0 + 8 + k % 2 * 5, y, 1, 11, S[0])
        geranio(l, 10, 36, 15, 11, True, None, 3)
        geranio(l, 249, 36, 15, 11, True, None, 4)
        geranio(l, 47, 78, 14, 12, False, X, 5)
        geranio(l, 209, 78, 14, 12, False, X, 6)

    def objetos(self):
        def nev(l):
            for y in (4, 32):
                for x in (5, 12):
                    l.rect(x, y, 5, 20 if y == 4 else 32, G[0])
                    caja(l, x, y, 5, 19 if y == 4 else 31, (G[2], G[1], G[0]))
            for x, y in ((3, 3), (24, 3), (3, 74), (24, 74)):
                l.rect(x, y, 2, 2, O[1])

        def cantaros(l, x, y, w, h):
            for k in range(6):
                perfil(l, x + 5 + k * 9 + (k > 2) * 1, y + 1, (3, 5, 7, 7, 6, 4), (B[0], B[1 + k % 2], B[3]) if k % 3 else (S[0], S[2], S[4]))

        def mesa(l):
            ob.libro(l, 5, 6, R[1], X=X)
            l.rect(42, 3, 12, 4, X)
            l.rect(43, 4, 10, 2, B[1])
            l.rect(43, 4, 10, 1, B[3])
            for k in range(4):
                l.rect(43 + k * 3, 2 - k % 2, 2, 2, (O[1], R[1], V[2], O[1])[k])

        f, fa = ob.lampara(X, A[2], ("d98a4a", "ffc27a", "ffe6b0"), ("9a6038", "c28452", "dca878"), (5, 7, 9, 11, 13, 15, 16, 17, 18), 15, (A[0], A[1], A[2]), (B[0], S[4]), True)
        return dict(
            heladera=ob.nevera(X, (G[0], G[1], G[2]), O, corte=27, redonda=1, pie=A[0], manija="pomo", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[3]), mando=(S[1], S[3], S[4]), mueble=ob.repisa(X, (S[1], S[2], S[4]), cantaros), redonda=1, marco=A[0]),
            mesita=ob.mesita(X, (S[1], S[3], S[4]), mesa, "tambor"),
            balde=ob.balde(X, ("a07c48", "c9a468", "e8cc94"), "cesta", [(3, 3, 6, 4, C[2]), (9, 4, 7, 4, R[1])], banda=(R[0], R[1], R[2])),
            radio=ob.tocadiscos(X, (G[0], G[1], G[2]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (G[0], G[1], G[2]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (S[1], S[3], S[4]), ("e0c898", "f8ecca"), ("4f8a8a", "7fb4ac"), "tela", (G[0], G[1], G[2]), ((5, 5), (57, 5), (5, 47), (57, 47))),
            calendario=ob.calendario(X, (B[0], B[1], B[3]), (C[0], C[2]), O, "cuerda", lambda l: [l.estrella(x, 6, R[1], R[2]) for x in (5, 11)]),
            botiquin=ob.botiquin(X, (A[1], A[2], A[3]), (C[0], C[1], C[3]), cruz=R[1], placa=C[3], tipo="gabinete", metal=G[1]),
            camara=ob.camara(X, (B[0], B[1], B[2]), O, "reflex"),
            reloj=ob.reloj(X, (S[0], S[2], S[4]), (C[1], C[3]), A[1], G[1], "flor"),
        )


CUARTO = Barichara
