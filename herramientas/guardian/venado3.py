"""Fuzhu esculpido: el venado blanco de cuatro cuernos que trae la inundación. Cada cuerno es una rama de ciprés en otra
estación, y las cuatro se van turnando. La crin, la cola y los tobillos son agua del lago.

El venado mira hacia -x, con y hacia arriba; la cámara lo gira después.
"""
from math import cos, pi, sin

import numpy as np

from escultura import Escena, R, giro, lienzo, ruido, suave, trama, uni
from yuma3 import bola, cinta, tubo

(PELO, CARA, OSCURO, OJO, CASCO, AGUA, HONDA, ESPUMA, RAMA, BROTE, FLOR, VERDE, COBRE, NIEVE, ORO, TRONCO) = range(16)
PAL = {
    PELO: (R("34487c 6484b4 9cc0dc d0e8f4 f8fcff ffffff"), 1.0, 0.13),
    CARA: (R("34487c 6484b4 9cc0dc d0e8f4 f8fcff ffffff"), 1.0, 0.16),
    OSCURO: (R("14183c 28345c 4c6088"), 0.9, 0.0),
    OJO: (R("0c5c74 24b4b4 a0fce4 ffffff"), 1.0, 0.25),
    CASCO: (R("5c3414 b07424 f0bc4c fff0ac ffffff"), 1.0, 0.1),
    AGUA: (R("0c3c6c 1870a0 30acc8 7ce0e0 d4fcf4 ffffff"), 0.95, 0.14),
    HONDA: (R("08284c 10507c 1c80a0 44b8c0 a4ecdc"), 0.95, 0.10),
    ESPUMA: (R("64c4d8 b4f0f0 ecfffc ffffff"), 0.95, 0.3),
    RAMA: (R("2c1c24 5c3c34 94684c c89c70 f0d0a0"), 0.95, 0.08),
    BROTE: (R("2c6434 58a044 98d460 d4f490 f8ffd0"), 0.95, 0.12),
    FLOR: (R("b45c84 f098b0 ffd0d8 ffffff"), 0.95, 0.25),
    VERDE: (R("083428 105438 1c8048 44ac58 90d870"), 0.95, 0.08),
    COBRE: (R("501820 903020 d0602c f4984c ffd088"), 0.95, 0.10),
    NIEVE: (R("7c98cc b4d0ec e8f8ff ffffff ffffff"), 0.95, 0.2),
    ORO: (R("5c3414 b07424 f0bc4c fff0ac ffffff"), 1.0, 0.1),
    TRONCO: (R("1c1c30 3c3044 6c4c4c a07858"), 0.95, 0.05),
}
FINAS = (BROTE, VERDE, COBRE, FLOR, AGUA, ESPUMA, NIEVE, HONDA)
LUZ = uni(np.array([-0.50, 0.66, 0.58]))
CONTRA = uni(np.array([0.85, 0.35, -0.45]))
CICLO = 6.0
TAU = 2 * pi
CUERPO = 100000

# espinazo: x, y, medio alto arriba, medio alto abajo, medio ancho
LOMO = np.array([(-1.95, .42, .10, .10, .10), (-1.80, .30, .55, .52, .46), (-1.35, .16, .72, .78, .66), (-.6, .06, .68, .80, .72), (.3, .06, .62, .66, .68),
                 (1.1, .14, .68, .56, .66), (1.75, .16, .62, .56, .56), (2.15, .10, .36, .42, .34), (2.30, .06, .05, .05, .05)])
# cuello: x, y, radio
CUELLO = [(-1.15, .12, .64), (-1.58, .66, .52), (-1.92, 1.30, .36), (-2.12, 1.95, .275), (-2.26, 2.50, .27)]


def cuerpo(n):
    u, v = np.meshgrid(np.linspace(0, 1, int(5.2 * n)), np.linspace(-pi, pi, int(5.2 * n)), indexing="ij")
    q = suave(LOMO, u)
    c, s = np.cos(v), np.sin(v)
    x, z = q[..., 0], np.maximum(.02, q[..., 4]) * s
    y = q[..., 1] + np.where(c > 0, q[..., 2], q[..., 3]) * c
    # paleta y anca: el músculo apenas marcado
    for mx, my, r, k in ((-1.15, -.05, .62, .07), (1.35, .02, .70, .09)):
        z = z + np.sign(s) * k * np.exp(-(((x - mx) / r) ** 2 + ((y - my) / r) ** 2) * 1.6)
    P = np.stack([x, y, z], -1)
    # las manchas son gotas de agua, en filas a los lados del lomo
    fila = np.round((c - .15) * 4.2)
    a = ((x * 2.5 + (fila % 2) * .5) % 1) - .5
    b = (c - .15) * 4.2 - fila
    man = (c > -.05) & (c < .93) & (np.hypot(a * .8, b * .9) < .33) & (x > -1.35) & (x < 2.1)
    raya = (np.abs(s) < .10) & (c > 0) & (x > -1.2)
    mat = np.where(man | raya, AGUA, PELO)
    t = np.where(man, -.16 - .5 * np.hypot(a, b), 0.0) + 0.10 * (ruido(x * 7, y * 3 + z * 3, 3) - .5) * (mat == PELO)
    return P, mat, t


def hueso(pts, n, mat=PELO, tono=0.0, plano=1.0):
    """Un tramo de pata o cuello. pts: (x, y, z, radio)."""
    P, m, t = tubo(pts, n, mat, tono, 24)
    return P, m, t


def pata(cadera, angs, largos, radios, n, lado):
    """Ángulos desde abajo hacia adelante (-x), en grados."""
    p = np.array(cadera, float)
    pts = [(*p, radios[0])]
    for i, (a, L) in enumerate(zip(angs, largos)):
        g = np.radians(a)
        d = np.array([-sin(g), -cos(g), lado * .05 * (i == 0)])
        m = p + d * L * .5
        p = p + d * L
        pts += [(*m, (radios[i] + radios[i + 1]) / 2 * (1.10 if i < 2 else .88)), (*p, radios[i + 1])]
    pie = p
    o = [hueso(pts, n)]
    g = np.radians(angs[-1] + 24)
    d, s = np.array([-sin(g), -cos(g), 0]), np.array([0, 0, .07])
    for k in (-1, 1):
        o.append(tubo([(*(pie + s * k - d * .05), .10), (*(pie + d * .12 + s * k), .125), (*(pie + d * .27 + s * k * 1.1 + np.array([-.05, 0, 0])), .09)], n * 1.4, CASCO, 0.05, 26))
    return o, pie, pts


F_LARGO, F_RADIO = (.80, 1.05, .90, .26), (.40, .20, .105, .082, .09)
T_LARGO, T_RADIO = (.92, 1.08, 1.06, .26), (.56, .27, .11, .088, .095)
# ángulos de las cuatro patas: delantera izquierda/derecha (lado +z es el que mira a la cámara), trasera
QUIETO = {"d1": (-16, 6, 2, 30), "d2": (30, 84, -38, -30), "t1": (24, -34, 8, 30), "t2": (10, -48, -4, 24)}


def galope(f):
    """Ángulos de las patas en la fase f (0 a 1) de un galope."""
    o = {}
    for k, d in (("d1", 0.0), ("d2", .12), ("t1", .50), ("t2", .60)):
        a = TAU * (f + d)
        sw, fl = sin(a), max(0.0, cos(a))
        if k[0] == "d":
            o[k] = (-6 + 38 * sw, 12 + 52 * sw + 30 * fl, 4 + 50 * sw - 78 * fl, 20 + 40 * sw - 70 * fl)
        else:
            o[k] = (18 + 44 * sw, -30 + 40 * sw - 26 * fl, 4 + 46 * sw - 22 * fl, 10 + 40 * sw - 60 * fl)
    return o


def mezcla(a, b, q):
    return {k: tuple(x + (y - x) * q for x, y in zip(a[k], b[k])) for k in a}


# ------------------------------------------------------------------ cabeza (en su propio sitio: el hocico en -x)
def cabeza(n, boca=0.0):
    o = []
    T = np.array([(-1.46, -.30, .05, .05, .07), (-1.38, -.26, .15, .15, .16), (-1.1, -.17, .18, .19, .185), (-.72, -.02, .225, .24, .215), (-.36, .14, .32, .33, .33), (0, .18, .35, .38, .36), (.28, .10, .26, .32, .26), (.44, .04, .05, .05, .05)])
    u, v = np.meshgrid(np.linspace(0, 1, int(2.9 * n)), np.linspace(-pi, pi, int(2.8 * n)), indexing="ij")
    q = suave(T, u)
    c, s = np.cos(v), np.sin(v)
    x = q[..., 0]
    y = q[..., 1] + np.where(c > 0, q[..., 2], q[..., 3]) * c
    z = q[..., 4] * np.sign(s) * np.abs(s) ** .92
    nariz = (x < -1.36) & (c > -.1)
    linea = (np.abs(c + .42) < .07) & (x < -.86)
    mat = np.where(nariz | linea, OSCURO, CARA)
    tono = np.where(x < -1.0, .05, 0.0) - .10 * np.exp(-(((x + .42) / .16) ** 2 + ((c - .28) / .25) ** 2))
    o.append((np.stack([x, y, z], -1), mat, tono))
    for g in (-1, 1):
        # ojo grande y oscuro, con un anillo de agua y brillo
        o.append(bola((-.46, .18, g * .262), (.165, .140, .075), n * 2, OSCURO, 0.0))
        o.append(bola((-.465, .18, g * .300), (.125, .108, .06), n * 2.4, OJO, -.05))
        o.append(bola((-.475, .185, g * .330), (.085, .092, .045), n * 3, OSCURO, -.4))
        o.append(bola((-.515, .235, g * .368), (.034, .034, .02), n * 3, NIEVE, .6))
        o.append(tubo([(-.66, .19, g * .235, .015), (-.52, .33, g * .285, .035), (-.34, .33, g * .315, .035), (-.20, .25, g * .34, .01)], n * 2, OSCURO, 0, 24))
        # orejas
        o.append(cinta([(.10, .30, g * .28), (.24, .46, g * .72), (.40, .44, g * 1.22)], .23, n * 1.3, CARA, 0.0, (-1, .3, 0), .55))
        o.append(cinta([(.05, .33, g * .40), (.16, .46, g * .72), (.31, .44, g * 1.08)], .12, n * 1.3, FLOR, -.1, (-1, .3, 0), .5, False))
    # la marca de la frente: una gota de oro
    o.append(bola((-.20, .44, 0), (.10, .045, .075), n * 2, ORO, .1))
    o.append(bola((-.42, .345, 0), (.06, .04, .045), n * 2, ORO, .1))
    return o


# ------------------------------------------------------------------ los cuatro cuernos
def curva(pts, k):
    return suave(np.array(pts, float), np.array(k, float))


def cuerno(i):
    """Las varas de un cuerno: (puntos con radio). i: 0 y 1 los de adelante, 2 y 3 los de atrás; par = lado +z."""
    g = 1 if i % 2 == 0 else -1
    if i < 2:
        eje = [(-.06, .40, .17), (-.30, .98, .58), (-.36, 1.62, 1.16), (-.22, 2.30, 1.52), (.02, 3.02, 1.58), (.10, 3.56, 1.40)]
        ramas = ((.14, (-.62, .50, .10), .78), (.36, (-.72, .56, .26), .98), (.56, (-.50, .80, .52), .96), (.74, (-.56, .62, .10), .78), (.48, (.34, .72, .44), .82))
    else:
        eje = [(.16, .34, .20), (.52, .84, .74), (1.02, 1.30, 1.36), (1.62, 1.84, 1.82), (2.20, 2.48, 1.98), (2.54, 3.02, 1.88)]
        ramas = ((.24, (.02, .86, .34), .86), (.44, (-.10, .84, .46), 1.0), (.64, (-.14, .90, .24), .94), (.80, (.56, .50, .40), .74), (.56, (.72, .10, .62), .80))
    e = [(x, y, z * g) for x, y, z in eje]
    o = [[(*p, r) for p, r in zip(e, (.115, .10, .085, .07, .05, .02))]]
    for k, d, L in ramas:
        p = curva(e, k)
        d = np.array([d[0], d[1], d[2] * g])
        d = d / np.linalg.norm(d)
        o.append([(*p, .065), (*(p + d * L * .5 + np.array([0, -.05, 0])), .05), (*(p + d * L + np.array([0, .16 * L, 0])), .016)])
    return o


CUERNOS = [cuerno(i) for i in range(4)]
HOJAS = []                                                    # (cuerno, punto, dirección, tamaño, azar)
for i_, C_ in enumerate(CUERNOS):
    for j_, v_ in enumerate(C_):
        v_ = np.array(v_)[:, :3]
        m_ = 10 if j_ == 0 else 6
        for k_ in range(m_):
            u_ = (.34 if j_ == 0 else .30) + (.66 if j_ == 0 else .70) * k_ / (m_ - 1)
            p_ = curva(v_, u_)
            t_ = uni(curva(v_, min(1, u_ + .02)) - curva(v_, max(0, u_ - .02)))
            for l_ in range(3):                               # tres ramitos alrededor de la vara, girando como en el ciprés
                g_ = l_ * TAU / 3 + k_ * 1.1
                s_ = uni(np.cross(t_, np.array([.35, .1, 1.0])))
                a_ = uni(s_ * cos(g_) + np.cross(t_, s_) * sin(g_) * .6 + t_ * .42)
                HOJAS.append((i_, p_, a_, .50 * (1 - .30 * u_) * (.80 + .4 * ((k_ * 7 + j_ + l_) % 5) / 4), ((k_ * 37 + j_ * 53 + l_ * 29 + i_ * 11) % 97) / 97))


def estacion(i, t):
    """(la de ahora, la que llega, cuánto ha llegado). 0 primavera, 1 verano, 2 otoño, 3 invierno."""
    f = (t / CICLO * 4) % 4
    k, q = int(f), f - int(f)
    orden = (0, 2, 1, 3)[i]
    return (k + orden) % 4, (k + orden + 1) % 4, max(0.0, (q - .45) / .55)


def cuernos(n, t, hojas=1.0):
    o = []
    for i, C in enumerate(CUERNOS):
        a, b, q = estacion(i, t)
        for v in C:
            o.append(tubo(v, n, RAMA, lambda u, w: .14 * np.sign(np.sin(w * 3 + u * 9)) - .04, 26))
            fr = (a == 3) * (1 - q) + (b == 3) * q
            if fr > .05:                                      # nieve encima de la vara
                w = [(x, y + r * .75, z, max(.012, r * .85 * fr)) for x, y, z, r in v]
                o.append(tubo(w, n, NIEVE, .12, 24))
    for i, p, d, L, r in HOJAS:
        a, b, q = estacion(i, t)
        e = b if r < q else a
        # cada hoja nueva crece; la vieja se encoge justo antes
        k = min(1, abs(q - r) / .16) if 0 < q else 1
        L = L * max(.25, k) * hojas
        m = .05 * sin(t * TAU / CICLO * 3 + r * 9)
        d = d + np.array([0, m, m])
        if e == 3:
            if r > .5:
                o.append(bola(p + d * .07 + np.array([0, .05, 0]), (.10, .07, .10), n * 1.6, NIEVE, .15, .3, int(r * 50)))
            else:
                o.append(tubo([(*p, .02), (*(p + d * L * .5), .012)], n * 1.6, NIEVE, .1, 24))
            continue
        mat = (BROTE, VERDE, COBRE)[e]
        L = L * (.78, 1.12, 1.0)[e]
        cae = np.array([0, (-.02, -.07, -.10)[e], 0])
        o.append(cinta([p, p + d * L * .5, p + d * L + cae], (.075, .10, .09)[e], n * 1.25, mat, (.10, -.02, .06)[e] + .12 * (r - .5), (d[2], .2, -d[0]), .6))
        if e == 0 and r < .42:
            c = p + d * L * 1.05
            o.append(bola(c, (.095, .085, .095), n * 1.6, FLOR, .15, .2, int(r * 90)))
    return o


# ------------------------------------------------------------------ agua: crin, cola y tobillos
def onda(p, d, L, am, t, f, caida=0.0, lado=(0, 0, 1), pasos=6):
    """Una tira que ondea: sale de p hacia d y se curva."""
    p, d = np.array(p, float), uni(np.array(d, float))
    q = uni(np.cross(d, np.array(lado, float)))
    o = []
    for k in np.linspace(0, 1, pasos):
        w = sin(t * TAU / CICLO * 3 - k * 4.6 + f) * am * k
        o.append(p + d * L * k + q * w + np.array([0, -caida * k * k, 0]) + np.array(lado, float) * .5 * w * cos(f))
    return o


def crin(n, t, viento=0.0):
    o = []
    for j in range(17):
        u = j / 16
        c = suave(np.array(CUELLO), 1 - u * .96)
        for g in (-1, 0, 1):
            r = c[3 - 1]
            p = (c[0] + r * (.50 if g else .80), c[1] + r * (.45 if g else .5), g * r * .62)
            L = (.55 + 2.1 * u ** 1.3) * (1.0 if g == 0 else .78)
            d = (1.0, .05 - .25 * u + viento * .4, g * .34)
            mat = ESPUMA if (j + g) % 4 == 0 else AGUA if (j + g) % 2 else HONDA
            o.append(cinta(onda(p, d, L, .24, t, j * .45 + g, .75 * u + .2 - viento * .4), .175, n, mat, .04, (0, .25, 1), .62))
    for g in (-1, 1):                                         # barba y mechón del pecho
        for j in range(5):
            o.append(cinta(onda((-1.80 - .06 * j + .1, .72 - .24 * j, g * (.18 + .04 * j)), (-.30, -1, g * .12), .62 + .1 * j, .10, t, j + g), .11, n, (ESPUMA, AGUA)[j % 2], .06, (.3, 0, 1), .6))
    return o


def cola(n, t, largo=1.0, alza=0.0):
    """Dos lóbulos de agua, como la cola de un pez de velo."""
    o = []
    for g in (-1, 1):
        for j in range(15):
            k = j / 14
            L = (3.0 + 1.9 * sin(pi * (.15 + .7 * k))) * largo
            a = .95 - 1.55 * k + alza * .6
            d = (cos(a), sin(a), g * (.20 + .42 * sin(pi * k)))
            mat = (AGUA, HONDA, AGUA, ESPUMA, HONDA)[(j + (g > 0) * 2) % 5]
            o.append(cinta(onda((2.10, .20 - .12 * k, g * .06), d, L, .40, t, k * 1.9 + g * .5, .95 * k + .35 - alza * .6, (0, .3, 1), 8), .25, n, mat, .03, (0, .30, 1), .60))
    return o


def tobillos(pies, n, t, k=1.0):
    o = []
    for i, p in enumerate(pies):
        for j in range(7):
            a = j * TAU / 7 + i
            d = (.75 + .5 * cos(a) * .4, .30 + .30 * sin(j * 2.1), sin(a) * .55)
            o.append(cinta(onda(p + np.array([.02, .10, 0]), d, (.50 + .22 * (j % 3)) * k, .10, t, j + i, .05), .075, n * 1.2, (AGUA, ESPUMA, HONDA)[j % 3], .06, (0, .2, 1), .55))
    return o


# ------------------------------------------------------------------ todo junto
def venado(t, patas=QUIETO, mueve=(0, 0, 0), yaw=32, pitch=0, roll=0, cab=(0, 0, 0), cuello=0.0, hojas=1.0, viento=0.0, largo=1.0, alza=0.0, w=640, h=290, foco=262, dist=13.0, cx=320, cy=145, det=1.0, agua=None):
    e = Escena(w, h, foco, dist, cx, cy)
    G, T0 = giro(yaw, pitch, roll), np.array(mueve, float)
    cerca = foco / max(2.0, dist - T0[2])
    n = min(110, cerca * 1.55) * det
    nc = min(140, cerca * 2.0) * det

    def pon(l, id=None, M=None, en=(0, 0, 0)):
        P, mat, tono = l
        if M is not None:
            P = P @ M.T + np.array(en)
        e.malla(P @ G.T + T0, mat, tono, 0.0, doble=True, id=id)
    pon(cuerpo(n), CUERPO)
    # el cuello se dobla hacia adelante (+) o hacia atrás
    cu = np.array(CUELLO)
    a = np.radians(cuello) * np.linspace(0, 1, len(cu)) ** 1.1
    base = cu[0, :2].copy()
    for i in range(1, len(cu)):
        d = cu[i, :2] - base
        cu[i, :2] = base + np.array([d[0] * cos(a[i]) - d[1] * sin(a[i]), d[0] * sin(a[i]) + d[1] * cos(a[i])])
    pon(hueso([(x, y, 0, r) for x, y, r in cu], n), CUERPO)
    pies = []
    for k, (x, z) in {"d1": (-1.18, .34), "d2": (-1.18, -.34), "t1": (1.38, .32), "t2": (1.38, -.32)}.items():
        L, r = (F_LARGO, F_RADIO) if k[0] == "d" else (T_LARGO, T_RADIO)
        o, pie, _ = pata((x, -.18 if k[0] == "d" else -.06, z), patas[k], L, r, n, 1 if z > 0 else -1)
        pon(o[0], CUERPO + (k == "d2" or k == "t2"))
        for l in o[1:]:
            pon(l)
        pies.append(pie)
    # la cabeza
    H = giro(*cab)
    en = (cu[-1, 0] - .02, cu[-1, 1] + .04, 0)
    for i, l in enumerate(cabeza(nc)):
        pon(l, CUERPO if i == 0 else None, H, en)
    for l in cuernos(n, t, hojas):
        pon(l, None, H, en)
    if abs(cuello) < 50:
        for l in crin(n, t, viento):
            pon(l)
    for l in cola(n, t, largo, alza) + tobillos(pies, n, t):
        pon(l)
    return e


def pinta(e):
    e.tapa()
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    som = e.sombras(LUZ, 0.07, 0.24)
    fina = np.isin(m, FINAS)
    nl = N @ LUZ
    dif = np.clip(nl, 0, 1) * (0.30 + 0.70 * som)
    dif = np.where(fina, np.maximum(dif, 0.20 + 0.55 * np.abs(nl) * (0.5 + 0.5 * som)), dif)
    fres = 1 - np.clip((N * ojo).sum(1), 0, 1)
    contra = np.clip(N @ CONTRA, 0, 1) * fres**1.5
    fr, de = e.bordes(0.4)
    L = 0.10 + 0.62 * dif + 0.18 * (0.5 + 0.5 * N[:, 1]) + 0.45 * contra + e.tono * 0.6
    L = L + 0.10 * fr * (dif > 0.25) - 0.20 * de
    c = np.zeros((e.w * e.h, 3), np.uint8)
    for k in np.unique(m[m >= 0]):
        pal, g, b = PAL[int(k)]
        z = m == k
        c[z] = trama(pal, np.clip(L * g + b, 0, 0.995), e.w, e.h)[z]
    return c, m >= 0


def dibujo(**k):
    """`agua`: altura del lago en la pantalla; lo que queda debajo no se ve y deja espuma en el corte."""
    agua = k.pop("agua", None)
    e = venado(**k)
    c, m = pinta(e)
    if agua is not None:
        y = e.P[:, 1]
        m = m & (y > agua)
        Y, X = np.mgrid[: e.h, : e.w]
        es = m & (y < agua + 0.16 + 0.10 * np.sin(X.ravel() * 0.9 + Y.ravel() * 0.5 + k["t"] * 9))
        c[es] = trama(R("3cacd4 94e4f0 e4fcff ffffff"), 0.35 + 0.8 * (y - agua), e.w, e.h)[es]
    return lienzo(c, m, e.w, e.h)


# ------------------------------------------------------------------ la secuencia, en cuatro tomas
REVELA, CARRERA, FINAL, DURA = 3.0, 4.5, 6.3, 7.8
ALZADO = {"d1": (64, 96, -30, -40), "d2": (52, 104, -46, -52), "t1": (52, 6, 38, 62), "t2": (40, -4, 30, 52)}
VUELA = {"d1": (64, 82, 58, 44), "d2": (52, 70, 20, -10), "t1": (-34, -66, -60, -70), "t2": (-22, -58, -48, -66)}


def escena(s, det=1.0, **k):
    sv = lambda a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))
    o = dict(t=s, det=det)
    if s < REVELA:
        # los cuernos salen del agua como un bosque; después él, y se alza
        sube, alza = sv(0.0, 1.5), sv(1.35, 2.5)
        o.update(t=s * 2, foco=300, dist=13.5, cx=330, cy=150, yaw=34, cab=(30 - 10 * alza, 10 * alza, 0), roll=0, pitch=0 - 34 * alza, patas=mezcla(QUIETO, ALZADO, alza),
                 mueve=(.3, -7.2 + 3.1 * sube + 3.3 * alza + .12 * sin(s * 9), 0), cuello=14 * (1 - alza), viento=.6 * alza, alza=.5 * alza, agua=-3.35)
    elif s < CARRERA:
        # la cara, de cerca, mientras las cuatro estaciones le pasan por los cuernos
        u = (s - REVELA) / (CARRERA - REVELA)
        o.update(t=s * 2.2, foco=560 - 120 * u, dist=12.0, cx=390, cy=150, yaw=30, cab=(-8 + 52 * sv(3.15, 4.1), -4 + 8 * sv(3.1, 4.2), 0), mueve=(1.9 - .2 * u, -2.75 + .1 * u, .6 * u), viento=.5)
    elif s < FINAL:
        # cruza la pantalla de un salto
        u = (s - CARRERA) / (FINAL - CARRERA)
        v = sin(pi * min(1, max(0, (u - .18) / .66)))
        p = mezcla(galope(u * 2.1 + .1), VUELA, sv(CARRERA + .25, CARRERA + .7) * (1 - sv(FINAL - .55, FINAL - .1)))
        o.update(t=s * 2.2, foco=300, dist=13.0 - 2.4 * sin(pi * u), cx=320, cy=206, yaw=12 + 20 * u, pitch=-16 * cos(pi * min(1, max(0, (u - .18) / .66))) * (v > 0), patas=p, cab=(10 + 14 * u, 0, 0),
                 mueve=(9.4 - 15.6 * u, -1.2 + 2.0 * v, 0), cuello=12 - 16 * v, viento=1.0, alza=.45 * v, largo=1.15)
    else:
        g = TAU * s / CICLO
        q = sv(FINAL, DURA)
        cae = 1 - sv(FINAL, FINAL + .45)
        p = {n: tuple(a + b * d for a, b in zip(QUIETO[n], m)) for n, m, d in (("d1", (0, 0, 0, 0), 0), ("d2", (4, 7, -6, -8), sin(g * 2)), ("t1", (0, 0, 0, 0), 0), ("t2", (1, 1, 1, 1), 0))}
        o.update(foco=430 - 85 * q, dist=15.5, cx=362, cy=190, yaw=26 - 10 * (1 - q), cab=(36 + 5 * sin(g), 2 * sin(g * 2), 0), patas=p, mueve=(0, .035 * sin(g * 2) + 1.5 * cae * cae, 0), cuello=1.6 * sin(g * 2 + 1), viento=.12 * sin(g) + .7 * cae, alza=.10 * sin(g) + .5 * cae)
    o.update(k)
    return o
