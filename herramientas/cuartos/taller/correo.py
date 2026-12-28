"""Little post office: celeste, roble claro y rojo buzón. Casilleros con cartas y una bahía en la ventana."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1c1a26"
Z = ("a9c3dc", "bcd4e8", "cadff0", "dcebf6")  # celeste
A = ("6e4a2c", "93683f", "b98a56", "d6ab73", "efcf9c")  # roble
R = ("7c2428", "a8323a", "cb4a48", "e8806c")  # rojo buzón
N = ("23344f", "34507a", "5577a4", "8aa9cc")  # marino
C = ("cfc2a4", "ece2c8", "faf5e6", "ffffff")
V = ("3d6148", "5c8a5a", "86b070")
O = ("8a6226", "d2a044", "f5d98c")
SELLOS = (R[2], N[2], V[1], O[1], "c98fb0")


def carta(l, x, y, w=8, h=5, sello=None, papel=C[2]):
    l.rect(x, y, w, h, papel)
    l.rect(x, y + h - 1, w, 1, C[0])
    l.linea([(x, y), (x + w // 2 - 1, y + h // 2), (x + w - 1, y)], C[0], 1)
    if sello:
        l.rect(x + w // 2 - 1, y + h // 2, 2, 2, sello)


def paquete(l, x, y, w, h, cinta=R[2], r=("a87a4c", "cda06c", "e8c491")):
    caja(l, x, y, w, h, r)
    l.rect(x + w // 2 - 1, y, 2, h, cinta)
    l.rect(x, y + h // 2, w, 1, cinta)
    l.rect(x + 2, y + 1, 3, 2, C[2])


def corneta(l, x, y, c):
    """Corneta de correo, 11x7."""
    for a, b in ((0, 2), (0, 3), (0, 4), (1, 3), (2, 3), (3, 3), (4, 4), (5, 5), (6, 5), (7, 4), (7, 3), (7, 2), (6, 1), (5, 1), (4, 2), (8, 3), (9, 3), (10, 3)):
        l.punto(x + a, y + b, c)


class Correo(Cuarto):
    id = "correo"
    X = X
    foco = 88
    horizonte = 46
    sol = (142, 16)
    muro_id = ("casilleros", "Pigeonholes", "Furniture", "piso")
    esquina_id = ("buzon", "Red mailbox & parcels", "Furniture", "piso")
    ventana_nombre = "Twin windows & sorting desk"
    marco_capas = ((C[3], C[2], C[1]), (C[2], C[1], C[0]), (C[3], C[2], C[0]), (N[3], N[2], N[1]))
    marco_borde = N[1]
    nevera_marco = (R[3], A[3])
    pared = staticmethod(papel(Z, [(0, 0, Z[3]), (1, 0, Z[3]), (-1, 0, Z[3]), (0, 1, Z[0])], 16, 10))
    zocalo = staticmethod(con_moldura(tablas((A[2], A[3], A[4]), 8, A[1], A[4], 0.2), (A[4], A[3], A[1]), (A[3], A[1], A[0])))
    piso = staticmethod(duela((A[1], A[2], A[3]), A[0], A[3]))

    def techo(self, l, w):
        l.rect(0, 0, w, 7, C[2])
        l.rect(0, 0, w, 1, C[0])
        l.rect(0, 6, w, 1, C[0])
        l.rect(0, 7, w, 3, R[2])
        l.rect(0, 7, w, 1, R[3])
        l.rect(0, 10, w, 1, R[0])
        l.rect(0, 11, w, 1, Z[0])
        for x in range(4, w, 24):
            corneta(l, x + 6, -1, O[1])

    def izquierda(self, l):
        # puerta azul con ranura
        l.rect(0, 16, 28, 102, C[1])
        l.rect(26, 16, 2, 102, C[0])
        caja(l, 0, 19, 24, 99, (N[0], N[1], N[2]))
        l.rect(3, 24, 17, 34, C[1])
        l.rect(4, 25, 15, 32, "a8cde2")
        for k in range(10):
            l.punto(6 + k, 45 - k, "e4f3fa")
            l.punto(9 + k, 47 - k, "e4f3fa")
        l.rect(4, 66, 15, 5, O[1])
        l.rect(5, 68, 13, 1, X)
        caja(l, 3, 78, 17, 32, (N[2], N[1], N[0]))
        l.rect(21, 64, 2, 5, O[2])

    def muro(self, l):
        # tablero de roble arriba y casilleros abajo
        l.rect(154, 11, 92, 107, A[0])
        tablas((A[2], A[3], A[4]), 14, A[2], None, 0.2)(l, 157, 14, 86, 42)
        for x in (154, 243):
            caja(l, x, 12, 3, 106, (A[0], A[2], A[4]))
        caja(l, 154, 11, 92, 3, (A[0], A[2], A[4]))
        # cartel esmaltado
        l.rect(210, 16, 28, 13, X)
        caja(l, 211, 17, 26, 11, (R[1], R[2], R[3]))
        letrero(l, 217, 20, "POST", C[2])
        # estampillas en fila
        for k in range(4):
            x = 190 + k * 12
            l.rect(x, 43, 9, 10, C[2])
            for q in range(0, 9, 2):
                l.punto(x + q, 43, A[3])
                l.punto(x + q, 52, A[3])
            l.rect(x + 2, 45, 5, 6, SELLOS[k])
            l.rect(x + 3, 47, 3, 2, C[1])
        co.repisa(l, 157, 56, 86, (A[0], A[3], A[4]), False)
        q = random.Random(4)
        for j in range(4):
            for i in range(6):
                x, y = 157 + i * 14 + (i > 0), 61 + j * 14
                w = 13
                l.rect(x, y, w + 1, 14, A[1])
                l.rect(x, y, w + 1, 1, A[4])
                l.rect(x, y, 1, 14, A[3])
                l.rect(x + 1, y + 1, w - 1, 12, A[0])
                l.rect(x + 1, y + 1, w - 1, 1, "53361f")
                t = q.random()
                if t < 0.45:
                    for k in range(q.randint(3, 5)):
                        a = x + 2 + k * 2
                        hh = q.randint(6, 9)
                        l.rect(a, y + 13 - hh, 2, hh, q.choice([C[2], C[1], Z[3], "f3d3b4"]))
                        l.punto(a, y + 13 - hh, q.choice(SELLOS))
                elif t < 0.75:
                    carta(l, x + 2, y + 8, 9, 5, q.choice(SELLOS))
                    carta(l, x + 3, y + 5, 9, 4, None, C[1])
                elif t < 0.93:
                    paquete(l, x + 3, y + 5, 9, 8, q.choice((R[2], N[2], V[1])))
                l.rect(x + 5, y + 13, 5, 1, O[1])

    def hueco(self, x, y):
        a, b = (80, 110) if x < 113 else (116, 146)
        q = 3 - (y - 18)
        return a + max(0, q) <= x <= b - max(0, q)

    def hueco_visita(self, x, y):
        k = (x - 32) % 50
        q = max(0, 3 - (y - 12))
        return q <= k <= 45 - q

    def barrotes(self, l, h):
        for a in (80, 116):
            barrote(l, h, a, 47, 31, 1, C[3])
            barrote(l, h, a, 48, 31, 2, C[0])
            barrote(l, h, a + 15, 18, 1, 61, C[2])
            barrote(l, h, a + 16, 18, 1, 61, C[0])

    def barrotes_visita(self, l, h):
        barrote(l, h, 32, 42, 196, 1, C[3])
        barrote(l, h, 32, 43, 196, 2, C[0])
        for k in range(4):
            barrote(l, h, 54 + k * 50, 12, 1, 65, C[2])
            barrote(l, h, 55 + k * 50, 12, 1, 65, C[0])

    def mueble(self, l):
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[1], A[3], A[4]))
        veta(l, 70, 89, 86, 29, (A[1], A[2], A[3]), False, 6)
        l.rect(70, 89, 86, 1, A[0])
        for i in range(4):  # cajones con tarjetero
            for j in range(2):
                x, y = 73 + i * 21, 92 + j * 11
                l.rect(x, y, 18, 9, A[0])
                caja(l, x + 1, y + 1, 16, 7, (A[1], A[3], A[4]))
                l.rect(x + 5, y + 2, 8, 3, C[2])
                l.rect(x + 6, y + 3, 6, 1, SELLOS[(i + j * 2) % 5])
                l.rect(x + 7, y + 6, 4, 1, O[1])
        l.rect(70, 115, 86, 3, N[1])
        l.rect(70, 115, 86, 1, N[2])
        co.velador(l, ("cfdcc0", "e6efd2", "fbfde8"), O, 6, (11, 13, 14, 15, 15, 14), V[0], 85)
        co.planta(l, 104, 85, (R[0], R[2], R[3]), V, 11, "mata", (C[3], O[1]), 9, 6)

    def esquina(self, l):
        # buzón rojo con un gorrión encima, y paquetes
        for y in range(52, 118):
            a = 11 if y > 60 else 13
            if y < 58:
                a = (6, 9, 11, 12, 13, 13)[y - 52]
            for i in range(-a, a + 1):
                u = i / a
                l.punto(345 + i, y, R[3] if -0.75 < u < -0.5 else R[2] if u < 0.35 else R[1] if u < 0.8 else R[0])
        l.rect(332, 58, 27, 1, R[3])
        l.rect(332, 60, 27, 1, R[0])
        l.rect(337, 66, 17, 4, X)
        l.rect(337, 65, 17, 1, R[3])
        l.rect(338, 75, 15, 14, C[2])
        l.rect(338, 88, 15, 1, C[0])
        corneta(l, 340, 77, R[1])
        l.rect(340, 85, 11, 1, N[2])
        l.rect(332, 112, 27, 6, N[0])
        l.rect(332, 112, 27, 1, N[2])
        # gorrión
        l.disco(345, 47, 4, "8a6a4c")
        l.rect(342, 48, 6, 3, C[1])
        l.rect(348, 47, 5, 2, "6b5038")
        l.disco(342, 43, 2, "a57f58")
        l.punto(341, 43, X)
        l.rect(338, 43, 2, 1, O[1])
        l.rect(343, 51, 1, 1, O[1])
        l.rect(346, 51, 1, 1, O[1])
        paquete(l, 317, 104, 17, 14, N[2])
        paquete(l, 320, 94, 12, 10, R[2])

    def adornos(self, l):
        for x in range(247, 326):  # cartas colgadas de una cuerda
            y = 14 + round(4 * math.sin(math.pi * ((x - 247) % 39) / 39))
            l.punto(x, y, N[2])
        for x in (327, 345):
            carta(l, x, 18 + x % 3, 11, 7, SELLOS[x % 5])
            l.rect(x + 5, 17, 1, 3, O[1])
        l.rect(326, 16, 34, 1, N[2])

    def tapete(self, l):
        # borde de sobre aéreo
        def orla(x, y):
            return Z[3]
        tapete_marco(l, [(3, None)], orla, X)
        for y in range(126, 151):
            t = (y - 125) / 26
            a, b = round(81 - 12 * t), round(236 + 12 * t)
            for x in range(a + 1, b):
                if min(x - a, b - x) < 6 or y < 129 or y > 147:
                    k = (x + y) % 18
                    l.punto(x, y, R[2] if k < 6 else C[2] if k < 9 or 15 <= k else N[1])
        l.linea([(92, 129), (158, 143), (225, 129)], Z[0], 1)
        cojin(l, (R[0], R[2], R[3], X))

    def cortinas(self, l):
        l.rect(70, 12, 87, 1, O[2])
        l.rect(70, 13, 87, 1, O[0])
        for x in range(72, 155):
            q = (x - 72) % 6
            l.rect(x, 13, 1, 7 + (q in (2, 3)), N[2] if q in (1, 2) else N[1] if q != 5 else N[0])
            l.punto(x, 17, C[2])

    # --- pueblo sobre la bahía
    def lejos(self, l, luces):
        pa.cerros(l, 33, 3, "a3bccb", 26, 0.4, 1.5, "bfd2da")
        pa.agua(l, 41, 60, ("5f9cc0", "7fb8d4", "a9d6e4", "e6f6f6"))
        for x, y in ((106, 46), (150, 48), (58, 47), (206, 46)):
            pa.velero(l, x, y, R[2] if x % 4 else N[2], ("fffaf0", "e4d9c8"))
        # faro del muelle
        l.rect(178, 33, 4, 11, C[2])
        l.rect(178, 36, 4, 2, R[2])
        l.rect(178, 40, 4, 2, R[2])
        l.rect(177, 31, 6, 2, R[1])
        l.rect(170, 44, 26, 2, "9c8f86")
        luces.append((178, 33, 4, 2, 0))

    def medio(self, l, luces):
        T = ((R[2], R[1], R[3]), (N[2], N[1], N[3]), ("9a6a4c", "7a5038", "b98a62"))
        cs = [(C[2], "cfc2b0"), ("f0d9a8", "d2b684"), ("e8b7a4", "c79080"), ("bcd4c4", "98b4a4")]
        x = -6
        for i, w in enumerate((16, 14, 17, 13, 15, 14, 13, 16, 14, 15, 13, 17, 14, 16, 13, 15, 17, 14)):
            y = 47 + round(5 * math.sin(i * 1.7)) + (4 if 5 <= i <= 8 else 0)
            pa.casa(l, x, y, w - 1, 64, cs[(i * 3) % 4], T[i % 3], luces, i, "5d7486", forma="frente", puerta=(N[1], R[1])[i % 2], pv=(5, 7))
            x += w
        pa.suelo(l, 63, ("a9bf8a", "93ad78"), ("c5d6a0", "7f9a68"), 50)
        l.rect(0, 62, 260, 1, "cfc6b4")

    def cerca(self, l, luces):
        r = ("3f6a4e", "5a8a58", "80aa68", "a9c884")
        for x, y, R_ in ((90, 34, 9), (164, 36, 8), (40, 34, 10), (226, 34, 10), (10, 36, 8)):
            pa.copa(l, x, y, R_, r, x, ("7a5a44", "9a7a5c"), 68)
        l.rect(0, 68, 260, 6, "d6ccb8")
        l.rect(0, 68, 260, 1, "efe8d8")
        pa.cerca_madera(l, 0, 104, 69, (C[0], C[2], C[3]))
        pa.cerca_madera(l, 148, 260, 69, (C[0], C[2], C[3]))
        # buzón de la esquina
        l.rect(136, 54, 9, 15, R[2])
        l.rect(137, 53, 7, 1, R[3])
        l.rect(136, 54, 2, 15, R[3])
        l.rect(143, 54, 2, 15, R[1])
        l.rect(138, 57, 5, 1, X)
        l.rect(138, 60, 5, 4, C[2])
        pa.farol_calle(l, 110, 69, 27, luces, N[0])
        pa.farol_calle(l, 196, 69, 27, luces, N[0])

    def porche(self):
        def ranura(l, x, y):
            l.rect(x + 4, y + 36, 11, 4, X)
            l.rect(x + 5, y + 37, 9, 2, O[1])
            l.rect(x + 6, y + 38, 7, 1, X)
            l.rect(x + 4, y + 8, 12, 8, X)
            l.rect(x + 5, y + 9, 10, 6, C[2])
            corneta(l, x + 5, y + 8, R[2])

        def buzon(l, c):
            for y in range(86, 110):
                a = 9 if y > 88 else 6 + (y - 86)
                l.rect(239 - a - 1, y, a * 2 + 3, 1, X)
                l.rect(239 - a, y, a * 2 + 1, 1, R[2])
                l.rect(239 - a + 1, y, 2, 1, R[3])
                l.rect(239 + a - 3, y, 4, 1, R[1])
            l.rect(234, 85, 11, 1, X)
            l.rect(233, 92, 13, 3, X)
            l.rect(234, 97, 11, 8, C[2])
            corneta(l, 234, 97, R[1])
            l.rect(224, 100, 7, 10, X)
            paquete(l, 219, 101, 11, 9, N[2])

        return dict(
            borde=X, pared=Z, piso=A, madera=(N[0], N[1], N[1], C[1], C[3]), poste=(C[0], C[1], C[3]),
            banca=(A[0], A[1], A[2], A[3], A[4]), jardinera=(R[1], R[2], R[3]), cortina=(N[1], N[2], N[3]),
            hojas=V, flores=(C[3], O[2], R[3]), tapete=(R[2], C[2], N[1]),
            farol=co.farol_vidrio(X, R), cubierta=co.toldo(X, (R[1], R[2], R[3]), (C[0], C[2], C[3]), 13),
            hoja=co.puerta(X, (N[0], N[1], N[2]), ("a8cde2", "cfe6f0"), O[2], (3, 3, 14, 26), False, N[0], ranura),
            baranda=co.baranda(X, (C[0], C[1], C[3]), 8, 2, "cruz"), objeto=buzon,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        q = random.Random(9)
        for x0 in (1, 240):
            l.rect(x0, 16, 20, 62, A[0])
            for j in range(5):
                for i in range(2):
                    x, y = x0 + i * 10, 17 + j * 12
                    l.rect(x, y, 10, 1, A[4])
                    l.rect(x, y, 1, 12, A[3])
                    if q.random() < 0.6:
                        for k in range(3):
                            l.rect(x + 2 + k * 2, y + 4 + k % 2, 2, 8 - k % 2, (C[2], Z[3], "f3d3b4")[k])
                            l.punto(x + 2 + k * 2, y + 4 + k % 2, q.choice(SELLOS))
                    else:
                        paquete(l, x + 1, y + 5, 8, 7, q.choice((R[2], N[2])))
        paquete(l, 38, 67, 16, 11, R[2])
        paquete(l, 41, 59, 10, 8, N[2])
        carta(l, 203, 72, 12, 6, R[2])
        carta(l, 206, 67, 12, 6, N[2])

    def objetos(self):
        def nev(l):
            corneta(l, 6, 9, O[2])
            carta(l, 5, 36, 10, 7, R[2])
            l.rect(6, 48, 7, 8, C[2])
            l.rect(7, 49, 5, 6, N[2])
            l.rect(8, 51, 3, 2, O[2])
            l.rect(14, 58, 6, 7, C[2])
            l.rect(15, 59, 4, 5, V[1])
            l.rect(1, 66, 28, 1, C[1])

        def cartas(l, x, y, w, h):
            for i in range(8):
                if i != 4:
                    l.rect(x + i * 6 + (i > 3) * 2, y + 1 + i % 2, 5, 7 - i % 2, (C[2], Z[3], "f3d3b4")[i % 3])
                    l.punto(x + i * 6 + 3, y + 2, SELLOS[i % 5])

        def mesa(l):
            for k, c in enumerate((C[2], Z[3], C[1])):
                l.rect(7 + k, 4 - k * 2, 17, 3, X)
                l.rect(8 + k, 5 - k * 2, 15, 1, c)
            l.rect(8, 4, 15, 3, C[2])
            carta(l, 27, 3, 11, 4, R[2])
            l.rect(44, 1, 4, 3, X)
            l.rect(45, 0, 2, 3, A[3])
            l.rect(42, 4, 8, 3, X)
            l.rect(43, 4, 6, 2, R[2])

        f, fa = ob.lampara(X, O[1], ("cfd8c0", "f3f6dc", "ffffff"), ("8c98a4", "b4c0c8", "d3dde2"), (5, 9, 13, 15, 17, 17, 17, 15, 13, 9), 16, O, None, False)
        return dict(
            heladera=ob.nevera(X, (R[1], R[2], R[3]), ("a9a294", "e4ded0", "ffffff"), corte=29, redonda=4, pie=R[0], detalle=nev),
            tele=ob.tele(X, (N[0], N[1], N[2]), mando=(N[1], C[1], C[3]), mueble=ob.repisa(X, (A[1], A[2], A[4]), cartas), redonda=3, marco=N[0], antena="c9c0b0"),
            mesita=ob.mesita(X, (A[1], A[2], A[4]), mesa, "recta"),
            balde=ob.balde(X, ("4f6f94", N[2], N[3]), "guacal", [(3, 3, 7, 4, C[2]), (10, 4, 6, 3, R[3])]),
            radio=ob.tocadiscos(X, (A[1], A[2], A[4]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (A[1], A[2], A[4]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (N[0], N[1], N[2]), (C[0], C[2]), estilo="mapa", fondo=(A[1], A[2], A[4]), detalle=lambda l: [l.rect(47, 38, 6, 6, R[2]), l.rect(48, 39, 4, 4, C[2]), l.rect(49, 40, 2, 2, N[2])]),
            calendario=ob.calendario(X, (N[0], N[1], N[2]), (C[0], C[2]), O, "clip", lambda l: corneta(l, 3, 3, O[2])),
            botiquin=ob.botiquin(X, (C[0], C[1], C[3]), (N[1], N[2], N[3]), cruz=R[2], placa=C[3], tipo="gabinete", metal=O[2]),
            camara=ob.camara(X, (R[0], R[1], R[2]), ("8c8a88", "c9c4ba", "f3efe4"), "telemetro"),
            reloj=ob.reloj(X, (R[1], R[2], R[3]), (C[0], C[3]), N[1], R[2], "redondo"),
        )


CUARTO = Correo
