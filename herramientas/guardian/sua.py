"""Sua, el pez que se tragó el sol. A, cuerpo de ámbar con el sol encendido adentro; B, obsidiana con plumas que salen como rayos."""
from taller_eterno import *

AMBAR = R("3a0a14 6c1418 a82c14 dc5a10 f8901c ffbc38 ffe078 fff6c0 ffffff")
FUEGO = R("4c0c1c 8c1820 c8301c f0601c ff9828 ffc848 ffec90")
ORO = R("5a2a12 8f4c16 c8801f f0b53a ffdd74 fff6c8 ffffff")
ROJO = R("4c0818 88101c c42420 ec4c28 ff8040")
AZUL = R("0a1c50 123c8c 1c68c8 30a0e8 84dcf8")
VERDE = R("06342c 0c6448 1c9c60 48d088 b0f8c0")
OBSI = R("08060f 120e20 1e1834 30284c 4c4470 7870a0 b0acd4")
BORDE = "22060c"


def rayos(l, x, y, r, t):
    """El sol adentro: cuánta luz llega a cada sitio, con sus rayos girando despacio."""
    a, b = l.X / l.k - l.dx - x, l.Y / l.k - l.dy - y
    q, g = np.hypot(a, b), np.arctan2(b, a)
    lus = np.clip(1.12 - q / r, 0, 1)
    lus += 0.11 * (np.sin(g * 12 + t) > 0.35) * (q > r * 0.2) * np.clip(1.5 - q / r, 0, 1)
    return lus, q, g


def sol(l, x, y, r, t):
    for i in range(16):
        g = i * TAU / 16 + t / 16
        L = r * (1.62 if i % 2 == 0 else 1.34) + sin(t * 2 + i)
        l.tira([(x + cos(g) * r * 0.9, y + sin(g) * r * 0.9, r * 0.17), (x + cos(g) * L, y + sin(g) * L, 0.3)], lambda U, V, D: l.rampa(R("ffbc38 ffe078 fff6c0 ffffff"), np.clip(1 - U * 0.9, 0, 0.99)), None, 16)

    def f(a, b, q):
        g = np.arctan2(b, a) - t / 16
        c = l.rampa(R("ffc848 ffe078 fff6c0 ffffff ffffff"), np.clip(1.08 - q * 0.8 - (a + b) * 0.1, 0, 0.99))
        c[np.abs(q - 0.86) < 0.07] = R("f08c1c")[0]
        # la espiral muisca
        e = (np.abs(((q * 2.6 - g / TAU) % 1) - 0.5) < 0.16) & (q < 0.68)
        c[e] = R("f8a428")[0]
        return c
    l.disco(x, y, r, f, None)


def cabeza(l, x, y, t, s, pal, brasa=None, ojos="d8ffe8 48d088 0c8858 064c34"):
    P = lambda a, b: (x + a * s, y + b * s)
    T = lambda pts, f, **q: l.tira([(*P(a, b), r * s) for a, b, r in pts], f, **{"borde": BORDE, **q})
    onda = lambda f, a=1.0: a * sin(t - f)
    # mandíbula
    T([(12, 20, 10), (-8, 23, 8), (-24, 20, 5), (-33, 16, 2.4)], lambda U, V, D: l.rampa(ORO[1:], np.clip(0.5 + V * 0.4 - U * 0.1, 0, 0.99)))

    def cara(U, V, D):
        # la luz sale de la altura real, para que la nuca no quede partida en dos
        V = np.clip(-((l.Y / l.k - l.dy - y) / s - np.interp(U, (0, 0.3, 0.55, 0.8, 1), (0, 0, 3, 8, 13))) / np.interp(U, (0, 0.3, 0.55, 0.8, 1), (26, 25, 20, 13, 4)), -1, 1)
        c = l.rampa(pal, np.clip(0.44 + 0.32 * V - 0.06 * V * V, 0.04, 0.97))
        f = (np.abs(((D * 0.22 + V * 1.4) % 1) - 0.5) < 0.09) & (V < -0.2)
        c[f] = l.rampa(pal, np.clip(0.30 + 0.3 * V, 0.02, 0.9))[f]
        D = 60 - (l.X / l.k - l.dx - x) / s
        # escamas menudas de la nuca y, en la obsidiana, brasas entre ellas
        rho, _ = escamas(D, V, 7, 6)
        e = (rho > 0.46) & (V > 0.28)
        c[e] = (l.rampa(pal, np.clip(0.28 + 0.32 * V, 0, 0.9)) if brasa is None else l.rampa(brasa, np.clip(0.75 - U * 0.9, 0, 0.9)))[e]
        return c
    T([(18, 0, 26), (4, 0, 25), (-12, 3, 20), (-26, 8, 13), (-36, 12, 7), (-41, 13, 4)], cara, n=110)
    T([(-40, 18, 0.7), (-26, 21, 1), (-8, 22, 1), (4, 15, 0.7)], lambda U, V, D: R(BORDE)[np.zeros_like(U, int)], borde=None)
    # diadema de oro: placa en la frente, ceja y pómulo
    T([(-34, 5, 1), (-22, -6, 2.6), (-8, -11, 3.4), (8, -8, 2.8), (13, 4, 2.4), (6, 13, 0.8)], lambda U, V, D: l.rampa(ORO[1:], np.clip(0.62 + V * 0.36 - 0.2 * ((D * s) % 5 < 1), 0, 0.99)))
    for j, (a, b) in enumerate(((-21, -6), (-8, -11), (6, -8.6))):
        l.disco(*P(a, b), 2 * s, lambda A, B, q: l.rampa(VERDE[1:], np.clip(1 - q * 0.7 - A * 0.2, 0, 0.99)), "5a2a12")
    ojo(l, *P(-9, 2), 5.4 * s, ojos)
    l.punto(*P(-37, 10), BORDE); l.punto(*P(-36, 10), BORDE)
    # espiral de oro en el cachete
    for j in range(70):
        g = j / 70 * 2.1 * TAU
        l.punto(P(24, 6)[0] + cos(g) * (0.8 + g * 0.5) * s, P(24, 6)[1] + sin(g) * (0.8 + g * 0.5) * s, "fff6c8" if sin(g) < 0 else "f0b53a")
    # nariguera de oro: media luna con colgantes
    nx, ny = P(-38, 15)
    l.tira([(nx - 2, ny - 2, 0.6), (nx - 6, ny + 4, 2), (nx - 2, ny + 9, 2.4), (nx + 3, ny + 5, 0.8)], lambda U, V, D: l.rampa(ORO[2:], np.clip(0.6 - V * 0.4, 0, 0.99)), "5a2a12", 24)


def escamas(D, V, paso=8.0, filas=5.0):
    f = np.round(V * filas)
    dx, dy = ((D + (f % 2) * paso / 2) % paso) / paso - 0.5, V * filas - f
    return np.hypot(dx * 1.05 - 0.1, dy), f


def sua_a(t=0.0, k=1.0):
    l = Lamina(306, 246, k)
    l.dx, l.dy = 16, 12
    onda = lambda f, a=1.0: a * sin(t - f)
    SX, SY = 128, 120
    filo = R("ffe078 fff6c0 ffffff")

    def llama(c, U, V):
        z = (np.sin(V * 13 - t * 2 + np.sin(U * 24) * 1.1) > 0.9) & (V > 0.3) & (V < 0.84)
        c[z] = FUEGO[6]
    velo = lambda base, tip, n, fase, pal=FUEGO, on=6, co=0.0, me=0.24: abanico(l, base, tip, pal, t, n, me, on, fase, filo, None, co, BORDE, llama)
    # velos de atrás
    velo([(196, 112), (206, 118)], [(206, 34 + onda(1, 5)), (252, 28 + onda(1.3, 6)), (278, 62 + onda(1.6, 6)), (272, 104 + onda(1.8, 5))], 9, 0, co=0.10)
    velo([(206, 120), (196, 128)], [(276, 118 + onda(1.8, 5)), (282, 168 + onda(1.6, 6)), (252, 214 + onda(1.3, 6)), (208, 214 + onda(1, 5))], 9, 2, co=-0.10)
    velo([(74, 84), (104, 76), (140, 80), (176, 98)], [(88, 22 + onda(0.4, 3)), (130, 2 + onda(0.8, 4)), (176, 8 + onda(1.2, 5)), (212, 42 + onda(1.6, 5))], 15, 1, co=0.06)
    velo([(140, 158), (162, 150), (180, 140)], [(132, 214 + onda(1, 4)), (172, 224 + onda(1.3, 5)), (204, 196 + onda(1.6, 5))], 9, 3, co=-0.08)
    # plumas de guacamaya al arranque del velo
    for i in range(13):
        u = i / 12
        x, y = np.interp(u, (0, 0.35, 0.7, 1), (76, 106, 142, 176)), np.interp(u, (0, 0.35, 0.7, 1), (86, 78, 82, 100))
        g = radians(-112 + 72 * u + onda(u * 3, 4))
        L = 25 + 8 * sin(u * pi)
        pluma(l, (x, y), (x + cos(g) * L, y + sin(g) * L), 0.2, 4.2, (AZUL, ROJO)[i % 2], (ORO[3:], 0.74), None, None, BORDE)
    lus, q, g = rayos(l, SX, SY, 62, t)
    C = [(54, 118, 30), (72, 118, 37), (98, 119, 43), (126, 120, 44), (154, 120, 37), (178, 119, 25), (196, 119, 14), (206, 119, 9)]

    def piel(U, V, D):
        rho, f = escamas(D, V, 9, 5)
        base = 0.10 + lus * 0.74 - 0.10 * np.abs(V) ** 3
        c = l.rampa(AMBAR, np.clip(base, 0.02, 0.97))
        bor = rho > 0.47
        c[bor] = l.rampa(AMBAR, np.clip(base - 0.17, 0.0, 0.9))[bor]
        br = (rho < 0.2) & (base < 0.5)
        c[br] = l.rampa(AMBAR, np.clip(base + 0.16, 0.0, 0.9))[br]
        # costillas a contraluz
        co = (np.abs(((D - 6 * V * V) % 13) - 6.5) < 0.8) & (np.abs(V) < 0.74) & (np.abs(V) > 0.10) & (q > 24) & (D > 24)
        c[co] = l.rampa(AMBAR, np.clip(base - 0.26, 0, 0.9))[co]
        c[(V < -0.90)] = l.rampa(ORO[2:], np.clip(1.0 - U * 0.5, 0, 0.99))[V < -0.90]
        return c
    l.tira(C, piel, BORDE, 170)
    sol(l, SX, SY, 15, t)
    # aleta del pecho
    velo([(84, 138), (96, 146)], [(66, 192 + onda(1.2, 5)), (96, 208 + onda(1.5, 5)), (126, 190 + onda(1.8, 5))], 7, 1.4)
    for i in range(6):
        g2 = radians(128 - 15 * i + onda(1.3 + i * 0.1, 5))
        pluma(l, (88 + i, 140), (88 + i + cos(g2) * 24, 140 + sin(g2) * 24), 0.14, 4, (AZUL, VERDE)[i % 2], (ORO[3:], 0.76), None, None, BORDE)
    # cuello de plumas
    for i in range(11):
        u = i / 10
        y = 88 + 64 * u
        x = 80 + 11 * sin(u * pi)
        g2 = radians(-44 + 88 * u + onda(u * 2, 4))
        pluma(l, (x, y), (x + cos(g2) * (20 + 12 * (1 - u) ** 2), y + sin(g2) * (20 + 12 * (1 - u) ** 2)), 0.1, 4.8, (ROJO, ORO[1:])[i % 2], (R("ffec90 ffffff"), 0.8), None, None, BORDE)
    cabeza(l, 48, 118, t, 1.14, AMBAR[1:7])
    chispas(l, [(6, 60), (22, 40), (240, 120), (30, 180), (52, 206), (256, 14), (150, 214), (-6, 90)], t, ("ffdd74", "ff9828", "84dcf8"))
    return l.imagen()


def sua_b(t=0.0, k=1.0):
    l = Lamina(300, 262, k)
    l.dx, l.dy = 12, 8
    onda = lambda f, a=1.0: a * sin(t - f)
    cx, cy = 138, 120
    # la cola: tres hojas largas
    def hilera(n, a0, a1, r0, L, r, pal, pt, oc, lomo, fase=0, alt=None):
        for i in range(n):
            u = i / (n - 1)
            g = a0 + (a1 - a0) * u
            gg = radians(g + onda(u * 5 + fase, 3))
            x, y = cx + cos(radians(g)) * r0, cy + sin(radians(g)) * r0 * 0.92
            k2 = L * (0.78 + 0.22 * np.cos(radians(g - 8)) ) * (1 if i % 2 == 0 else 0.86)
            pluma(l, (x, y), (x + cos(gg) * k2, y + sin(gg) * k2), 0.12 * (1 if sin(radians(g)) < 0 else -1), r, (pal, alt if alt is not None else pal)[i % 2], pt, oc if i % 2 == 0 else None, lomo, BORDE)
    hilera(33, -142, 142, 34, 88, 6, FUEGO[:-1], (ORO[3:], 0.8), ("ffe078", "0c3c8c"), "ffc848", 0, ROJO)
    hilera(30, -140, 140, 34, 58, 5.6, AZUL, (R("84dcf8 e0ffff"), 0.78), None, None, 0.6, VERDE)
    hilera(29, -138, 138, 36, 36, 5, ORO[1:-1], (R("fff6c8 ffffff"), 0.8), None, None, 1.2)
    lus, q, g = rayos(l, cx, cy + 2, 50, t)
    C = [(74, 120, 30), (92, 120, 39), (112, 120, 46), (136, 120, 49), (160, 120, 45), (178, 120, 34), (190, 120, 20)]

    def piel(U, V, D):
        rho, f = escamas(D, V, 11, 5)
        c = l.rampa(OBSI, np.clip(0.30 - 0.42 * V * 0.7 + 0.24 * (rho < 0.24) - 0.1, 0.02, 0.92))
        gr = rho > 0.47
        c[gr] = l.rampa(AMBAR, np.clip(0.12 + lus * 0.9, 0.05, 0.97))[gr]
        br = (q < 31) & (rho > 0.36)
        c[br] = l.rampa(AMBAR, np.clip(0.2 + lus * 0.75, 0.05, 0.97))[br]
        c[np.abs(V) > 0.94] = l.rampa(ORO[1:], np.clip(0.9 - U * 0.4, 0, 0.99))[np.abs(V) > 0.94]
        return c
    l.tira(C, piel, BORDE, 150)
    l.disco(cx, cy + 1, 27, lambda a, b, q: l.rampa(R("fff6c0 ffe078 ffbc38 f8901c dc5a10 a82c14"), np.clip(q * 0.96, 0, 0.99)), "5a2a12")
    sol(l, cx, cy + 1, 15, t)
    for i in range(24):
        g2 = i * TAU / 24 - t / 24
        l.disco(cx + cos(g2) * 28, cy + 1 + sin(g2) * 28, 2, lambda A, B, q: l.rampa(ORO[2:], np.clip(1 - q * 0.6 - A * 0.2, 0, 0.99)), "5a2a12")
    for i in range(7):
        g2 = radians(118 - 15 * i + onda(1.3 + i * 0.1, 5))
        pluma(l, (98 + i, 146), (98 + i + cos(g2) * 42, 146 + sin(g2) * 42), 0.16, 4.8, (ROJO, AZUL)[i % 2], (ORO[3:], 0.78), None, "ffc848", BORDE)
    for i in range(11):
        u = i / 10
        y, x = 88 + 64 * u, 97 + 11 * sin(u * pi)
        g2 = radians(-46 + 92 * u + onda(u * 2, 4))
        pluma(l, (x, y), (x + cos(g2) * 20, y + sin(g2) * 20), 0.1, 4.8, (VERDE, ORO[1:])[i % 2], (R("ffec90 ffffff"), 0.8), None, None, BORDE)
    cabeza(l, 64, 118, t, 1.16, OBSI[:-1], AMBAR[2:7], "ffffff ffe078 f8901c a82c14")
    chispas(l, [(10, 60), (20, 180), (40, 30), (6, 210), (270, 20), (272, 226), (0, 100)], t, ("ffdd74", "ff9828", "84dcf8"))
    return l.imagen()


if __name__ == "__main__":
    sua_a(0.6).save("/tmp/b/sua_A.png")
    sua_b(0.6).save("/tmp/b/sua_B.png")
