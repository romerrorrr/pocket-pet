"""Kun Peng, el pez que se volvió cielo. A: el Peng de frente, ave con cola de ballena. B: la ballena con alas, en pleno salto."""
from taller_eterno import *

NOCHE = R("0a0b26 121542 1c2468 2a3a90 3a5cc0 4f8ade 7ab8f0 b0e0fa e6faff")
VIOLETA = R("1a1044 2c1a6c 452897 6a3cc0 9459dc c084f0 e9b8fb")
ORO = R("5a2a12 8f4c16 c8801f f0b53a ffdd74 fff6c8")
MARFIL = R("5c6cac 8ca0d4 bccdf0 e6f0ff ffffff")
AURORA = R("0c4a5c 127c84 24b4a4 6ce4c0 c8fce0")
TURQ = R("4f8ade 7ab8f0 b0e0fa e6faff ffffff")


def cosmos(l, U, V, D, luz=0.0, sem=2):
    neb = ruido(D * 0.075 + 3, V * 1.7 + 5, sem) * 0.62 + ruido(D * 0.2, V * 4, sem + 5) * 0.38
    c = l.rampa(NOCHE, np.clip(0.26 + luz + 0.36 * (neb - 0.34), 0.02, 0.9))
    z = neb > 0.54
    c[z] = l.rampa(VIOLETA, np.clip((neb - 0.48) * 2.9, 0, 0.99))[z]
    z = (neb > 0.40) & (neb < 0.43)
    c[z] = l.rampa(AURORA, np.clip(0.45 + luz, 0, 0.9))[z]
    est = ruido(D * 0.9 + sem, V * 17, 11) > 0.955
    c[est] = R("ffffff")[0]
    return c, neb


def peng(t=0.0, k=1.0):
    l = Lamina(324, 266, k)
    l.dx, l.dy = 12, 16
    ex = 150
    onda = lambda f, a=1.0: a * sin(t - f)
    b = 5 * sin(t)
    # cola del ave: cintas largas de pavo real, de atrás adelante
    for i, (g, L) in enumerate(((147, 88), (134, 98), (121, 106), (108, 110), (96, 112))):
        for h, LL, rr, p in ((g, L, 6.4, (VIOLETA, NOCHE[1:-1])[i % 2]), (g + 5, L * 0.66, 5, (TURQ, ORO[1:])[i % 2])):
            a = radians(h + onda(i * 0.4, 2.4))
            x0, y0 = ex - 4, 128
            x1, y1 = x0 + cos(a) * LL, y0 + sin(a) * LL
            pluma(l, (x0, y0), (x1, y1), 0.16, rr, p, (R("97d6f6 d6f6ff ffffff"), 0.84), None, "ffdd74" if LL == L else None)
            if LL == L:
                for r, c in ((5, "ffdd74"), (3.8, "6ce4c0"), (2.5, "0a0b26")):
                    l.disco(x0 + (x1 - x0) * 0.86, y0 + (y1 - y0) * 0.86, r, lambda A, B, q, c=c: R(c)[np.zeros_like(q, int)], "5a2a12" if r == 5 else None)
    # alas: la izquierda, y su reflejo
    oc = ("ffdd74", "1c2468")
    ala(l, [(ex - 8, 92), (ex - 42, 62 - b * 0.4), (ex - 84, 50 - b), (ex - 112, 62 - b * 1.3)], (96, 128, 196), (42, 78, 46), [
        (1.0, 1.0, NOCHE[1:-1], (TURQ, 0.74), "7ab8f0", oc),
        (0.68, 0.88, VIOLETA, (R("c084f0 e9b8fb ffe9ff"), 0.78), "f6d8ff", None),
        (0.44, 0.76, NOCHE[2:], (R("6ce4c0 c8fce0 ffffff"), 0.74), None, None),
        (0.25, 0.66, ORO[1:], (R("ffdd74 fff6c8 ffffff"), 0.7), None, None)], t, 17, 6.2, 5, ORO, -1, 4)
    espejo(l, ex)
    # aletas de la cola de ballena, encima de las cintas
    yb = 168
    for s in (-1, 1):
        abanico(l, [(ex, yb - 8), (ex + s * 3, yb + 4)], [(ex + s * 46, yb - 6 + onda(1, 3)), (ex + s * 48, yb + 12 + onda(1, 3)), (ex + s * 6, yb + 26)], NOCHE[1:], t, 8, 0.1, 2, s, TURQ[1:], "7ab8f0", 0.12 * -s)
    cuerpo = [(ex, 52, 7), (ex, 64, 12), (ex, 82, 19), (ex, 102, 21), (ex, 124, 16), (ex, 144, 10), (ex, 160, 6), (ex, 172, 4)]

    def piel(U, V, D):
        c, neb = cosmos(l, U, V, D, 0.16 - 0.3 * np.abs(V) ** 1.5 + 0.1 * V)
        lim = 0.62 * np.sin(np.clip((U - 0.2) / 0.62, 0, 1) * pi) ** 0.7
        p = np.abs(V) < lim
        c[p] = l.rampa(MARFIL, np.clip(0.95 - 0.5 * np.abs(V) + 0.2 * V - 0.3 * U, 0, 0.99))[p]
        s = p & (np.abs(((V / np.maximum(lim, 0.05) * 3.5) % 1) - 0.5) < 0.13)
        c[s] = R("8ca0d4")[0]
        o = np.abs(np.abs(V) - lim) < 0.085
        c[o & (U > 0.18) & (U < 0.84)] = l.rampa(ORO, np.clip(0.72 + 0.25 * np.sin(D * 0.4 - t), 0, 0.99))[o & (U > 0.18) & (U < 0.84)]
        return c
    l.tira(cuerpo, piel, n=130)
    # collar de plumas
    for f, (yy, L, p) in enumerate(((70, 25, NOCHE[3:]), (63, 20, VIOLETA[2:]), (56, 15, ORO[2:]))):
        for i in range(9):
            g = radians(90 + (i - 4) * 19)
            pluma(l, (ex + (i - 4) * 2.6, yy), (ex + (i - 4) * 2.6 + cos(g) * L, yy + sin(g) * L), 0, 4, p, None, None, None)
    # gema del pecho: la perla de la luna
    l.disco(ex, 98, 7.5, lambda a, b_, q: l.rampa(ORO, 0.85 - q * 0.3))
    l.disco(ex, 98, 5.4, lambda a, b_, q: l.rampa(R("ffffff e6faff 9ce8e0 4f8ade 2a3a90"), np.clip(np.hypot(a + 0.3, b_ + 0.35) * 0.8, 0, 0.99)), None)
    # cresta, cabeza de águila y pico de oro
    for i, (a, L) in enumerate(((-140, 30), (-116, 38), (-92, 44), (-68, 42), (-44, 34), (-22, 26))):
        g = radians(a + onda(i * 0.4, 5))
        x, y = ex + 2 + i, 33
        pluma(l, (x, y), (x + cos(g) * L, y + sin(g) * L), 0.24 * (1 if i > 2 else -1), 3.6, (NOCHE[2:], VIOLETA, ORO[1:])[i % 3], (R("c8fce0 ffffff"), 0.82), ("ffdd74", "1c2468"), None)
    l.tira([(ex + 1, 60, 8.5), (ex + 5, 48, 8), (ex + 2, 37, 9), (ex - 6, 34, 8), (ex - 12, 36, 5)], lambda U, V, D: cosmos(l, U, V, D, 0.30 - 0.2 * np.abs(V) + 0.16 * V, 4)[0])
    l.tira([(ex - 12, 40, 2.4), (ex - 18, 42, 1.4)], lambda U, V, D: l.rampa(ORO, 0.5 - V * 0.2))
    l.tira([(ex - 11, 35, 4.2), (ex - 17, 35.5, 3.4), (ex - 23, 39, 2.2), (ex - 24, 45, 0.6)], lambda U, V, D: l.rampa(ORO, np.clip(0.68 + V * 0.36, 0, 0.99)))
    l.tira([(ex - 16, 31, 0.6), (ex - 8, 27.5, 1.7), (ex + 2, 30, 1.8), (ex + 13, 39, 0.6)], lambda U, V, D: l.rampa(ORO[2:], np.clip(0.7 + V * 0.3, 0, 0.99)))
    ojo(l, ex - 6, 33.5, 2.8, "fffbe0 ffe98a ffb83a d9641e")
    chispas(l, [(20, 20), (280, 22), (24, 150), (276, 150), (96, 20), (208, 16), (8, 176), (292, 178), (76, 146), (226, 146)], t, ("ffdd74", "97d6f6", "e9b8fb"))
    return l.imagen()


def kun(t=0.0, k=1.0):
    l = Lamina(300, 258, k)
    l.dx, l.dy = 6, 32
    onda = lambda f, a=1.0: a * sin(t - f)
    b = 5 * sin(t)
    HIL = lambda p0: [
        (1.0, 1.0, p0, (TURQ, 0.74), "7ab8f0", ("ffdd74", "1c2468")),
        (0.68, 0.9, VIOLETA, (R("c084f0 e9b8fb ffe9ff"), 0.78), "f6d8ff", None),
        (0.44, 0.78, NOCHE[2:], (R("6ce4c0 c8fce0 ffffff"), 0.74), None, None),
        (0.25, 0.66, ORO[1:], (R("ffdd74 fff6c8 ffffff"), 0.7), None, None)]
    # ala lejana
    ala(l, [(96, 82), (82, 54 - b * 0.3), (84, 26 - b * 0.7), (104, 8 - b)], (20, -14, -62), (30, 48, 34), HIL(NOCHE[:-3]), t, 11, 5, 5, ORO[:-1], 1, 3)
    # aletas de la cola, en plumas
    cx, cy = 226, 170
    for (a0, a1, L, s) in ((-78, 2, 54, -1), (28, 112, 50, 1)):
        for i in range(8):
            u = i / 7
            g = radians(a0 + (a1 - a0) * u + onda(1.5 + u, 5))
            pluma(l, (cx, cy), (cx + cos(g) * L * (0.7 + 0.3 * sin(u * pi)), cy + sin(g) * L * (0.7 + 0.3 * sin(u * pi))), 0.22 * s, 5.4, (NOCHE[1:], VIOLETA)[i % 2], (TURQ, 0.76), ("ffdd74", "1c2468") if i % 2 == 0 else None, "97d6f6")
    # cuerpo de ballena que sube en diagonal
    cuerpo = [(22, 74, 9), (34, 74, 18), (54, 79, 26), (80, 90, 31), (108, 104, 31), (138, 121, 26), (166, 138, 18.5), (190, 152, 12), (210, 162, 7.5), (228, 170, 5)]

    def piel(U, V, D):
        V = V
        c, neb = cosmos(l, U, V, D, 0.10 - 0.26 * np.abs(V + 0.5) ** 1.3)
        c[V < -0.88] = R("7ab8f0")[0]
        lim = 0.16 + 0.12 * np.sin(U * 6) + 0.9 * np.clip(U - 0.62, 0, 1) - 0.1 * (U < 0.1)
        p = V > lim
        z = (V - lim) / np.maximum(1 - lim, 0.05)
        c[p] = l.rampa(MARFIL, np.clip(0.98 - z * 0.9 - 0.1 * U, 0, 0.99))[p]
        s = p & (((z * 7) % 1) < 0.24) & (z > 0.08) & (U < 0.68)
        c[s] = R("7c90cc")[0]
        o = np.abs(V - lim) < 0.05
        c[o] = l.rampa(ORO, np.clip(0.72 + 0.26 * np.sin(D * 0.3 - t), 0, 0.99))[o]
        return c
    l.tira(cuerpo, piel, n=170)
    # constelación en el costado
    L = [(60, 62), (74, 70), (90, 72), (104, 84), (122, 92), (138, 106), (156, 118), (174, 134), (92, 88), (120, 108)]
    for a, c in zip(L[:7], L[1:8]):
        for j in range(1, 14):
            if j % 3:
                l.punto(a[0] + (c[0] - a[0]) * j / 14, a[1] + (c[1] - a[1]) * j / 14, "7fb4ea")
    for i, (x, y) in enumerate(L):
        l.estrella(x, y, "ffe9a0" if i % 3 == 0 else "bfeaff", 2 if sin(t + i * 2.1) > 0 else 1)
    # boca larga y ojo sereno
    l.tira([(15, 80, 0.7), (28, 86, 0.9), (42, 90, 0.9), (54, 88, 0.8), (61, 82, 0.5)], lambda U, V, D: R("0b0a1c")[np.zeros_like(U, int)], None)
    l.tira([(42, 78, 0.6), (50, 72.5, 1.7), (60, 73, 2), (70, 81, 0.5)], lambda U, V, D: l.rampa(ORO, 0.72 - V * 0.3), None)
    ojo(l, 57, 79, 4, "fffbe0 ffe98a ffb83a d9641e")
    for i, (x, y) in enumerate(((24, 64), (30, 60), (37, 58), (28, 69), (35, 66), (43, 63))):
        l.disco(x, y, 1.3, lambda a, b_, q: l.rampa(ORO[2:], 0.9 - q * 0.5), None)
    # aleta larga de jorobada, con plumas en la orilla
    for i in range(10):
        u = i / 9
        x, y = 92 + 6 * u + 30 * u, 118 + 52 * u
        g = radians(128 - 70 * u + onda(u * 2, 6))
        pluma(l, (x, y), (x + cos(g) * 24, y + sin(g) * 24), -0.2, 4, NOCHE[1:], (R("c8801f f0b53a ffdd74 fff6c8"), 0.74), None, "97d6f6")
    l.tira([(86, 112, 7), (98, 126, 7.5), (112, 148, 6), (128, 172 + onda(1, 3), 2)], lambda U, V, D: cosmos(l, U, V, D, 0.22 - 0.2 * V, 6)[0])
    # ala cercana, inmensa
    ala(l, [(112, 84), (134, 54 - b * 0.3), (170, 34 - b * 0.8), (212, 30 - b * 1.3)], (62, 24, -34), (50, 82, 62), HIL(NOCHE[1:-1]), t, 18, 6.6, 5, ORO, 1, 4.4)
    # agua que cae del salto y se vuelve plumas
    for i, (x, y) in enumerate(((70, 168), (92, 190), (150, 176), (176, 196), (52, 140), (196, 204), (130, 202))):
        g = radians(70 + 30 * sin(i * 2 + t))
        pluma(l, (x, y + onda(i, 3)), (x + cos(g) * 11, y + sin(g) * 11 + onda(i, 3)), 0.3, 2.2, TURQ, None, None, None, "2a3a90")
    chispas(l, [(12, 30), (40, 20), (20, 130), (30, 180), (262, 60), (270, 120), (160, 212), (52, 44)], t, ("ffdd74", "97d6f6", "e9b8fb"))
    return l.imagen()


if __name__ == "__main__":
    peng(0.6).save("/tmp/b/kun_A.png")
    kun(0.6).save("/tmp/b/kun_B.png")
