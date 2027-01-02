"""Fuzhu esculpido: el venado blanco de cuatro cuernos que trae la inundación. Cada cuerno es un árbol en otra estación, y las
cuatro se van turnando. El cuerpo es de una sola pieza (barro.py), con la anatomía de un venado albino; la crin, la cola y el
velo son agua con luz.

El venado mira hacia -x, con y hacia arriba y el suelo en y = 0; la cámara lo gira después.
"""
from math import cos, pi, sin

import numpy as np

from barro import Figura, marco
from PIL import Image

from escultura import BAYER, Escena, R, giro, lienzo, ruido, suave, trama, uni

TAU = 2 * pi
CICLO = 6.0
LUZ = uni(np.array([-0.55, 0.70, 0.46]))
CONTRA = uni(np.array([0.80, 0.42, -0.42]))

(PELO, ROSA, NARIZ, LINEA, IRIS, PUPILA, BRILLO, CASCO, ORO, AGUA, HONDA, ESPUMA, RAMA, BROTE, FLOR, VERDE, COBRE, NIEVE, LILA, MOTA) = range(20)
PAL = {
    PELO: R("34407c 5c70b0 90a8dc bcd0f4 dce8fc f0f4ff fffaf8 ffffff"),
    ROSA: R("84507c bc7c9c e4a8bc f8d0d4 ffece8"),
    NARIZ: R("5c2c50 984c6c d07c8c f0a8a8 ffd8d0"),
    LINEA: R("1c1c44 34346c 5c5c98"),
    IRIS: R("0c3c7c 1c74b4 34b0dc 7ce4f4 d4ffff"),
    PUPILA: R("0c1034 182458"),
    BRILLO: R("ffffff"),
    CASCO: R("7c5424 c08c3c f0c868 fff0b4 ffffff"),
    ORO: R("a86c2c e0a848 ffdc80 fff8d0 ffffff"),
    AGUA: R("1c5c9c 3498c4 70d0e0 b8f4f0 f0fffc ffffff"),
    HONDA: R("183c7c 2468a4 3ca0c8 84dce4 d0fcf8"),
    ESPUMA: R("88d0ec c8f4fc f4ffff ffffff"),
    RAMA: R("5c5488 9c8cb0 d8c4cc f8ecdc ffffff"),
    BROTE: R("3c7c54 6cb868 b0e088 e4f8b0"),
    FLOR: R("c05c90 f090b4 ffc4d4 fff0f0 ffffff"),
    VERDE: R("0c4440 1c7454 48ac64 98dc80 dcf8a8"),
    COBRE: R("7c2c2c c05430 f08c40 ffc468 ffecac"),
    LILA: R("5458a8 8c88d4 c0b4f0 e8dcff ffffff"),
    MOTA: R("e0b878 ffe0a0 fff8dc ffffff"),
    NIEVE: R("7c9cd4 b8d8f4 ecfaff ffffff ffffff"),
}

# ------------------------------------------------------------------ cabeza, en su sitio: la nuca en el origen y el hocico en -x
OJO = np.array([-.470, .020, .150])
R_OJO = np.array([.132, .118, .092])


def cabeza(f):
    f.huevo((-.18, .03, 0), (.33, .250, .215), 0, g=1)
    f.huevo((-.44, .055, 0), (.30, .165, .180), .14, g=1)
    f.cono((-.45, -.080, 0), (-1.12, -.215, 0), .190, .112, .16, .84, g=1)
    f.cono((-.40, .105, 0), (-1.12, -.120, 0), .085, .070, .14, 1, g=1)
    f.huevo((-1.165, -.215, 0), (.120, .100, .104), .08, g=1)
    f.cono((-.40, -.250, 0), (-1.10, -.320, 0), .095, .056, .12, 1, g=1)
    for s in (-1, 1):
        f.huevo((-.27, -.17, s * .085), (.28, .215, .110), .14, g=1)
        f.cono((-.32, -.055, s * .165), (-.76, -.145, s * .095), .058, .030, .10, 1, g=1)
        f.cono((-.26, .150, s * .150), (-.62, .075, s * .135), .052, .030, .08, 1, g=1)
        f.huevo((-.505, .015, s * .245), (.15, .085, .060), .07, g=1, s=-1)
        f.huevo((OJO[0], OJO[1], s * OJO[2]), R_OJO, .012, g=2)
        # la oreja: una hoja honda, echada hacia atrás
        A = uni(np.array([.60, .42, s * .72]))
        m = marco(A, np.array([-.55, .12, s * .66]))          # x a lo largo, y hacia donde se abre
        b = np.array([.00, .13, s * .165])
        f.cono(b - A * .05, b + A * .20, .075, .085, .07, 1, g=1)
        f.huevo(b + A * .44, (.38, .130, .165), .05, m, g=3)
        f.cono(b + A * .60, b + A * .92, .100, .018, .06, .5, m[1], g=3)                            # la punta
        f.huevo(b + A * .48 + m[1] * .085, (.36, .100, .120), .02, m, g=4, s=-1)
    f.huevo((-1.245, -.150, 0), (.066, .064, .086), .045, g=5)
    for s in (-1, 1):
        f.huevo((-1.296, -.158, s * .064), (.034, .020, .026), .012, g=6, s=-1)


# ------------------------------------------------------------------ los cuatro cuernos (en el sitio de la cabeza)
def cuerno(i):
    """Varas de un cuerno: (puntos con radio). 0 y 1 suben y se cierran adelante, como una lira; 2 y 3 se echan atrás."""
    s = 1 if i % 2 == 0 else -1
    if i < 2:
        eje = [(-.14, .20, .10), (-.02, .66, .40), (.22, 1.26, .88), (.20, 1.98, 1.26), (-.12, 2.64, 1.36), (-.52, 3.14, 1.20)]
        ramas = ((.07, (-.95, .10, .10), .62, .42), (.28, (-.80, .35, .30), .74, .40), (.48, (-.62, .55, .42), .78, .30), (.66, (.55, .72, .42), .66, .2), (.80, (.34, .9, .22), .56, .1))
    else:
        eje = [(.06, .20, .12), (.50, .58, .46), (1.16, .96, .94), (1.86, 1.50, 1.30), (2.40, 2.20, 1.40), (2.62, 2.90, 1.26)]
        ramas = ((.22, (-.10, .85, .30), .66, .2), (.42, (-.20, .95, .22), .84, .15), (.60, (-.22, .95, .16), .84, .1), (.50, (.90, .05, .34), .60, .4), (.78, (.72, .45, .22), .58, .35))
    e = [(x, y, z * s) for x, y, z in eje]
    o = [[(*p, r) for p, r in zip(e, (.105, .085, .070, .056, .040, .010))]]
    for k, d, L, c in ramas:
        p = suave(np.array(e), k)
        d = uni(np.array([d[0], d[1], d[2] * s]))
        o.append([(*p, .060), (*(p + d * L * .40), .046), (*(p + d * L * .80 + np.array([0, c * L * .28, 0])), .032), (*(p + d * L * 1.10 + np.array([0, c * L * .84, 0])), .008)])
    return [np.array(v) for v in o]


CUERNOS = [cuerno(i) for i in range(4)]


def estacion(i, t):
    """(la de ahora, la que llega, cuánto ha llegado). 0 primavera, 1 verano, 2 otoño, 3 invierno."""
    f = (t / CICLO * 4) % 4
    k, q = int(f), f - int(f)
    orden = (0, 2, 1, 3)[i]
    return (k + orden) % 4, (k + orden + 1) % 4, max(0.0, (q - .45) / .55)


# ------------------------------------------------------------------ cuerpo y patas
CRUZ, PECHO = np.array([-1.0, 3.62, 0]), np.array([-1.35, 3.10, 0])
D_L, T_L = (.92, 1.12, .80, .30), (1.06, 1.16, 1.10, .30)
# ángulos de cada hueso desde abajo hacia adelante, en grados: brazo, antebrazo, caña, cuartilla / muslo, pierna, caña, cuartilla
QUIETO = {"d1": (-34, 7, 1, 30), "d2": (0, 46, -30, -6), "t1": (34, -36, 4, 32), "t2": (20, -46, -3, 26)}


def cadena(p, angs, largos, lado, abre=.05):
    o = [np.array(p, float)]
    for i, (a, L) in enumerate(zip(angs, largos)):
        g = np.radians(a)
        o.append(o[-1] + L * np.array([-sin(g), -cos(g), lado * (abre if i == 0 else 0)]))
    return o


def pezuna(f, p, a, k=1.0):
    g = np.radians(a)
    d = np.array([-sin(g), -cos(g), 0])
    for s in (-1, 1):
        z = np.array([0, 0, .050 * s])
        f.cono(p + z - d * .02, p + z * 1.15 + d * .20 * k + np.array([-.045, 0, 0]), .068, .052, .03, 1, g=9)
    f.huevo(p - d * .10 + np.array([.08, 0, 0]), (.035, .04, .05), .03, g=9)


def patas(f, A):
    pies = []
    for k, s in (("d2", -1), ("t2", -1), ("d1", 1), ("t1", 1)):
        g = 7 if s > 0 else 8
        if k[0] == "d":
            a, b, c, d, e = cadena((-1.30, 2.86, s * .33), A[k], D_L, s, .03)
            f.huevo((-.98, 3.08, s * .34), (.42, .80, .20), .22, marco((-.42, .9, 0), (.9, .4, 0))[[1, 0, 2]], g=g)
            f.cono(a, b, .30, .235, .20, .80, (0, 0, 1), g=g)
            f.cono(b, c, .205, .098, .10, .90, (0, 0, 1), g=g)
            f.huevo(c + (-.015, 0, 0), (.112, .140, .098), .07, g=g)
            f.cono(c, d, .080, .066, .05, .85, (0, 0, 1), g=g)
            f.cono(c + (.055, -.1, 0), d + (.05, .05, 0), .030, .030, .05, 1, g=g)
        else:
            a, b, c, d, e = cadena((1.32, 3.12, s * .30), A[k], T_L, s, .06)
            m = (a + b) / 2
            f.cono(a, b, .60, .30, .22, .62, (0, 0, 1), g=g)
            f.huevo(a * .35 + b * .65 + (.30, .08, 0), (.34, .50, .20), .22, g=g)
            f.cono(b, c, .265, .098, .14, .78, (0, 0, 1), g=g)
            f.cono(b * .4 + c * .6 + (.14, .06, 0), c + (.085, .05, 0), .035, .045, .08, 1, g=g)     # el tendón de Aquiles
            f.huevo(c + (.045, 0, 0), (.115, .135, .090), .06, g=g)
            f.cono(c, d, .088, .068, .05, .85, (0, 0, 1), g=g)
            f.cono(c + (.06, -.1, 0), d + (.05, .05, 0), .034, .030, .05, 1, g=g)
        f.huevo(d, (.088, .092, .082), .05, g=g)
        f.cono(d, e, .066, .070, .05, 1, g=g)
        pezuna(f, e, A[k][-1] + 6)
        pies.append(e)
    return pies


CUELLO = np.array([(-1.08, 3.24, .72), (-1.66, 3.72, .58), (-2.10, 4.26, .45), (-2.32, 4.84, .35), (-2.34, 5.36, .27)])


def tronco(f, cuello):
    f.huevo((-.72, 3.02, 0), (1.02, .76, .56), 0, marco((1, -.06, 0)), g=7)          # costillar
    f.huevo((-1.38, 3.02, 0), (.42, .62, .42), .25, g=7)                               # quilla del pecho
    f.huevo((.35, 3.16, 0), (1.15, .58, .50), .35, marco((1, .10, 0)), g=7)          # vientre, recogido
    for s in (-1, 1):
        f.huevo((.92, 3.02, s * .20), (.50, .46, .26), .30, g=7)                       # ijar
    f.huevo((1.42, 3.28, 0), (.68, .60, .50), .35, g=7)                               # anca
    f.cono((-.95, 3.66, 0), (1.50, 3.74, 0), .13, .13, .30, 1, g=7)                    # lomo
    f.huevo((-.92, 3.66, 0), (.42, .22, .20), .25, g=7)                               # cruz
    for p, q in zip(cuello[:-1], cuello[1:]):
        f.cono(p[:3], q[:3], p[3], q[3], .26, .72, (0, 0, 1), g=7)
    f.cono(cuello[0][:3] + (-.34, -.10, 0), cuello[2][:3] + (-.14, 0, 0), .30, .18, .24, 1, g=7)   # garganta
    f.cono((2.02, 3.50, 0), (2.34, 3.28, 0), .15, .07, .12, 1, g=7)                    # cola corta, de donde nace el agua


def dobla(c, g):
    """El cuello se inclina hacia adelante (+) o hacia atrás (-)."""
    p = np.array([(x, y, 0, r) for x, y, r in c])
    a = np.radians(g) * np.linspace(0, 1, len(p)) ** 1.1
    o = p.copy()
    for i in range(1, len(p)):
        d = p[i, :2] - p[i - 1, :2]
        o[i, :2] = o[i - 1, :2] + (d[0] * cos(a[i]) - d[1] * sin(a[i]), d[0] * sin(a[i]) + d[1] * cos(a[i]))
    return o


def escultura(A=QUIETO, cuello=0.0, cab=(0, 0, 0), solo_cabeza=False):
    f = Figura()
    cu = dobla(CUELLO, cuello)
    H, en = giro(*cab), cu[-1, :3] + (.02, .06, 0)
    pies = []
    if not solo_cabeza:
        tronco(f, cu)
        pies = patas(f, A)
    else:
        for p, q in zip(cu[1:-1], cu[2:]):
            f.cono(p[:3], q[:3], p[3], q[3], .16, .74, (0, 0, 1), g=7)
    n = len(f.b)
    cabeza(f)
    f.b[n][2] = .16                                           # la nuca se funde con el cuello
    f.mueve(n, H, en)
    return f, H, en, pies, cu


# ------------------------------------------------------------------ de qué es cada punto
def piel(P, N, ao, g, H, en, parpado=.46, motas=True):
    """(material, tono) de cada punto de la figura. `parpado`: qué tanto abre el ojo."""
    m, t = np.full(len(P), PELO), np.zeros(len(P))
    q = (P - en) @ H                                          # en el sitio de la cabeza
    cab = np.isin(g, (1, 2, 3, 4, 5, 6))
    # pelo: mechones finos que corren con el cuerpo
    t += .10 * (ruido(P[:, 0] * 5 + P[:, 1] * 3, P[:, 1] * 16 - P[:, 0] * 9 + P[:, 2] * 9, 3) - .5) * ~cab
    t += .07 * (ruido(q[:, 0] * 9, q[:, 1] * 26 + q[:, 2] * 20, 5) - .5) * cab
    m[g == 9] = CASCO
    m[g == 4] = ROSA
    # el pelo de la oreja entra por los bordes
    m[(g == 5)] = NARIZ
    m[(g == 6)] = LINEA
    z = np.abs(q[:, 2])
    boca = (g == 1) & (q[:, 0] < -.93) & (np.abs(q[:, 1] + .272 - .22 * np.maximum(0, -q[:, 0] - 1.10) + .10 * np.maximum(0, q[:, 0] + 1.05)) < .008)
    m[boca] = ROSA
    t[boca] -= .18
    hoc = (g == 1) & (np.hypot(np.hypot(q[:, 0] + 1.245, q[:, 1] + .165), z * .8) < .100)
    m[hoc & ~boca] = ROSA
    t[hoc] += .12
    # el ojo: una almendra de lado, entrecerrada, con pestaña oscura y un borde rosado
    s = np.sign(q[:, 2])
    c = np.stack([np.full(len(P), OJO[0]), np.full(len(P), OJO[1]), s * OJO[2]], 1)
    e = (q - c) / R_OJO
    u, v = e[:, 0], e[:, 1] - .13 * e[:, 0]                   # el lagrimal baja hacia la nariz
    cerca = (np.abs(e) < 2.2).all(1) & (z > .09) & cab
    al = np.sqrt(np.clip(1 - (u / 1.0) ** 2, 0, 1)) ** .8
    arr, aba = al * parpado, -al * .60
    den = cerca & (g == 2) & (v < arr) & (v > aba)
    m[cerca & (g == 2)] = ROSA
    m[den] = IRIS
    t[den] = (-.02 - .85 * (v - .02) - .35 * (np.hypot(u * .92, v) > .74) + .16 * np.sin(np.arctan2(v, u) * 13) * (np.hypot(u, v) > .4))[den]
    m[den & ((np.abs(u + .02) / .44) ** 2 + ((v - .02) / .30) ** 2 < 1)] = PUPILA
    m[den & ((np.abs(u + .30) / .18) ** 2 + ((v - .20) / .16) ** 2 < 1)] = BRILLO
    m[den & ((np.abs(u - .34) / .10) ** 2 + ((v + .26) / .09) ** 2 < 1)] = BRILLO
    borde = np.where(np.abs(u) < 1.0, arr, 0)
    lash = cerca & (u > -1.05) & (u < 1.45) & (v > borde - .03) & (v < borde + .17 + .10 * np.clip(u, -.5, 1)) & (e[:, 2] * s > 0)
    m[lash] = LINEA
    linea = cerca & (v < aba) & (v > aba - .10) & (np.abs(u) < .98)
    m[linea] = LINEA
    t[linea] = .5
    ros = cerca & (m == PELO) & ((u / 1.28) ** 2 + ((v + .06) / .92) ** 2 < 1)
    m[ros] = ROSA
    t[ros] += .30
    # la marca de la frente: una gota entre dos ondas
    fx, fz = q[:, 0] + .46, z
    gota = (q[:, 1] > .1) & cab & ((((fx - .02) / .085) ** 2 + (fz / (.040 - .22 * np.clip(fx, -.1, .1))) ** 2 < 1) | (np.abs(fz - .075 - .9 * np.clip(fx - .02, 0, 1) ** 1.3) < .013) & (fx > -.06) & (fx < .13))
    m[gota] = ORO
    t[gota] += .2
    # las motas de cervato: hileras de luz a los lados del lomo
    if motas:
        tr = (g == 7) | (g == 8)
        lom = P[:, 1] - (3.62 + .05 * P[:, 0])
        for j, (y, d, n) in enumerate(((-.16, .30, .062), (-.42, .34, .056), (-.70, .38, .048))):
            x = P[:, 0] + j * .15
            k = np.round(x / d)
            hx, hy = (ruido(k, k * 0 + j, 7) - .5) * .12, (ruido(k, k * 0 + j, 9) - .5) * .12
            m[tr & (P[:, 0] > -1.0) & (P[:, 0] < 1.9) & (np.hypot(x - k * d - hx, lom - y - hy) < n * (.7 + .5 * ruido(k, k * 0 + j, 11)))] = MOTA
    return m, t


def pinta(e, cuerpo):
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    nl = N @ LUZ
    fres = 1 - np.clip((N * ojo).sum(1), 0, 1)
    contra = np.clip(N @ CONTRA * 1.2, 0, 1) * fres ** 1.2
    L = .17 + .64 * np.clip(nl * .85 + .15, 0, 1) * (.25 + .75 * e.sol) + .25 * (.5 + .5 * N[:, 1]) * e.ao + .5 * contra + e.tono
    fr, de = e.bordes(.3)
    L = L + .08 * fr * (L > .5) - .16 * de
    L[(m == IRIS)] = (.55 + e.tono)[m == IRIS]
    L[(m == LINEA)] = (.2 + e.tono)[m == LINEA]
    c = np.zeros((e.w * e.h, 3), np.uint8)
    for k in np.unique(m[m >= 0]):
        z = m == k
        c[z] = trama(PAL[int(k)], np.clip(L, 0, .995), e.w, e.h)[z]
    return c, m >= 0


# ------------------------------------------------------------------ hilos: crin, cola, hojas y nieve, todo en tiras de un píxel
def hilos(e, C, M, T, mat, tono, ancho=1.0, alfa=None, sombra=False, id=5):
    """C: (n, pasos, 3) en el sitio de la figura. ancho en píxeles, por hilo o por punto."""
    C = np.asarray(C, float)
    if not len(C):
        return
    P = C @ M.T + T
    tg = uni(np.gradient(P, axis=1))
    vis = uni(np.array([0, 0, e.d]) - P)
    lado = uni(np.cross(tg, vis))
    px = (e.d - P[..., 2:]) / e.f
    an = np.broadcast_to(np.asarray(ancho, float), C.shape[:2])
    k = max(1, int(np.ceil(an.max())))
    of = np.arange(k) - (k - 1) / 2
    Q = P[:, :, None] + lado[:, :, None] * (of[:, None] * px[:, :, None])
    ok = np.abs(of) <= an[..., None] / 2 + .01
    N = uni(LUZ - tg * (tg @ LUZ)[..., None] + .5 * vis)
    f = lambda a, d=2: np.broadcast_to(np.asarray(a)[(...,) + (None,) * (3 - np.ndim(a))] if np.ndim(a) else a, Q.shape[:3])
    s = Q.shape
    al = np.where(ok, f(alfa) if alfa is not None else 1.0, -9.0)
    e.malla(Q.reshape(s[0], -1, 3), f(mat).reshape(s[0], -1), f(tono).reshape(s[0], -1), 0.0, N=np.broadcast_to(N[:, :, None], s).reshape(s[0], -1, 3), sombra=sombra, id=id, alfa=al.reshape(s[0], -1))


def mecha(raiz, d, L, t, f, n, pasos, rng, ancho=.16, cae=.5, onda=.22, riza=0.0, abre=(0, 0, 1)):
    """Un mechón: los hilos salen juntos, se abren y vuelven a cerrarse en la punta. Devuelve (n, pasos, 3)."""
    k = np.linspace(0, 1, pasos)
    d, z = uni(np.array(d, float)), uni(np.array(abre, float))
    up = uni(np.cross(z, d))
    g = TAU * t / CICLO
    w = onda * L * k ** 1.2 * (np.sin(k * 5.2 - g * 2 + f) + .35 * np.sin(k * 10 - g * 3 + f * 2.3))
    # la punta se enrosca, como las nubes de las pinturas viejas
    a = riza * k ** 2.6
    x = np.cumsum(np.cos(a)) / pasos
    y = np.cumsum(np.sin(a)) / pasos
    eje = np.array(raiz) + L * x[:, None] * d + (L * y + w)[:, None] * up - np.array([0, 1, 0]) * (cae * L * k ** 2)[:, None] + z * (.3 * w * np.cos(f))[:, None]
    u, v, l = rng.normal(0, .42, n), rng.normal(0, .42, n), 1 - .30 * rng.random(n)
    h = np.sin(pi * np.clip(k, 0, 1) ** .62) * .9 + .22 * (1 - k)
    kk = k[None] * l[:, None]
    E = np.stack([np.interp(kk, k, eje[:, c]) for c in range(3)], -1)
    H = np.interp(kk, k, h)[..., None] * ancho
    return E + H * (u[:, None, None] * up + v[:, None, None] * z)


def aguas(e, G, T, cu, t, viento, largo, alza, px):
    """La crin, la pechera y la cola."""
    rng = np.random.default_rng(4)
    pasos = lambda L: max(10, int(L * px * 1.25))

    def echa(C, mat, base=0.0, alfa=1.0, ancho=1.0):
        n, p = C.shape[:2]
        k = np.linspace(0, 1, p)
        brillo = .26 * np.exp(-((k - .26) / .09) ** 2) + .20 * np.exp(-((k - .58) / .09) ** 2)
        to = base - .10 * (k < .08) - .40 * k + brillo + rng.normal(0, .13, n)[:, None]
        hilos(e, C, G, T, mat, to, np.maximum(1, ancho * gro * (1.3 - k)[None] + 0 * to), (alfa * np.clip((1.06 - k) / .48, 0, 1))[None] + 0 * to)
    gr, gro = max(1.0, (px / 42) ** 1.15), max(1.0, px / 62)
    # crin: de la nuca a la cruz
    for j in range(15):
        u = j / 14
        c = suave(cu, 1 - .90 * u)
        c0 = suave(cu, np.clip(1 - .90 * u + .05, 0, 1)) - suave(cu, np.clip(1 - .90 * u - .05, 0, 1))
        tg = uni(c0[:3])
        atras = np.array([tg[1], -tg[0], 0])
        for s in (-1, 0, 1):
            p = c[:3] + atras * c[3] * (.90 if s == 0 else .74) + np.array([0, 0, s * c[3] * .36])
            L = (1.0 + 1.5 * sin(pi * min(1, u * .75 + .2)) + .5 * ((j * 3 + s) % 4 == 0)) * (1.1 if s == 0 else .86) * (1 - .45 * max(0, u - .62) / .38) * largo
            d = (1.0, .46 - .62 * u + .5 * viento, s * .20)
            C = mecha(p, d, L, t, j * .5 + s, int(17 * gr), pasos(L), rng, .15, .62 - .55 * viento, .12, 1.1 * (1 if (j + s) % 2 else -.6))
            echa(C, (AGUA, ESPUMA, LILA, AGUA, HONDA)[(j + s) % 5], .02 + .10 * (s == 0) - .10 * ((j + s) % 3 == 0))
    # pechera: pelo largo y blanco, de la garganta al pecho
    for j in range(17):
        u = j / 16
        c = suave(cu, .80 - .80 * u)
        for s in (-2, -1, 0, 1, 2):
            g = s * .46
            p = c[:3] + np.array([-c[3] * cos(g) * .92, -.12 * u, c[3] * sin(g) * .72])
            L = .34 + .42 * sin(pi * u) * cos(g)
            C = mecha(p, (-.34 - .1 * u + .6 * viento, -1, s * .07), L, t, j + s * 2, int(15 * gr), pasos(L), rng, .15, .0, .05, .35)
            n, q = C.shape[:2]
            k = np.linspace(0, 1, q)
            hilos(e, C, G, T, PELO, .06 - .26 * k[None] + .10 * (np.abs(k - .35) < .12)[None] + rng.normal(0, .09, n)[:, None], gro, np.clip((1.1 - k) / .4, 0, 1)[None] + np.zeros((n, 1)), id=1)
    # cola: un río que se suelta hacia atrás, con un brazo que sube y otro que baja hasta el lago
    for j in range(15):
        k = j / 14
        L = (2.4 + 2.9 * sin(pi * (.10 + .74 * k)) * (.66 + .34 * ((j * 5) % 3) / 2)) * largo
        a = .74 - 1.14 * k + .7 * alza
        for s in (-1, 1):
            C = mecha((2.20, 3.42 - .10 * k, s * .05), (cos(a), sin(a), s * (.10 + .34 * sin(pi * k))), L, t, k * 3.4 + s * .9, int(20 * gr), pasos(L), rng, .26 + .10 * (j % 2), .30 * k + .10 - .2 * alza, .17, (1.3 - 2.1 * k) * (1 if s > 0 else -.5))
            echa(C, (AGUA, LILA, ESPUMA, HONDA, AGUA, ESPUMA)[(j * 2 + (s > 0)) % 6], .03 - .16 * (s < 0) - .08 * (j % 2))


def gotas(e, M, T, P, mat, r, px):
    """Gotas redondas de r píxeles, siempre de frente."""
    for m in set(mat):
        for q in set(r):
            k = [i for i in range(len(P)) if mat[i] == m and r[i] == q]
            if k:
                C = np.repeat((np.array(P)[k])[:, None], 2, 1) + np.array([[0, 0, 0], [.4 * q / px, 0, 0]])
                hilos(e, C, M, T, m, .12, q, id=9)


def aureola(e, c, R_, t, px, a=1.0):
    """Un aro de agua detrás de los cuernos, con gotas que le dan la vuelta. c en el mundo, de frente a la cámara."""
    I3, g = np.eye(3), TAU * t / CICLO
    an = np.linspace(0, TAU, int(TAU * R_ * px * 1.4))
    for rr, w, mat, amp in ((1.0, 2.0, ORO, .002), (.93, 1.0, ESPUMA, .008)):
        rad = R_ * rr * (1 + amp * np.sin(an * 9 + g * 3) + amp * .6 * np.sin(an * 14 - g * 2))
        C = np.stack([c[0] + np.cos(an) * rad, c[1] + np.sin(an) * rad, np.full(len(an), c[2])], -1)[None]
        hilos(e, C, I3, 0, mat, (.05 + .2 * np.sin(an * 3 - g * 2))[None], w * max(1, px / 42), (a * (.72 + .5 * np.sin(an * 2 + g)))[None], id=9)
    P, m, r = [], [], []
    for k in range(36):
        b = k * TAU / 36 + g / 6
        largo = .10 + .10 * (k % 3 == 0)
        u = np.linspace(1.10, 1.10 + largo, 6)
        C = np.stack([c[0] + cos(b) * R_ * u, c[1] + sin(b) * R_ * u, np.full(6, c[2])], -1)[None]
        hilos(e, C, I3, 0, MOTA if k % 3 == 0 else ESPUMA, .1, 1, a * .8, id=9)
        if k % 3 == 0:
            P.append((c[0] + cos(b) * R_ * 1.27, c[1] + sin(b) * R_ * 1.27, c[2])); m.append(MOTA); r.append(2)
    if a > .5:
        gotas(e, I3, 0, P, m, r, px)


# cada brote: (cuerno, vara, lugar, dirección, tamaño, azar)
def _brotes():
    r, o = np.random.default_rng(11), []
    for i, C in enumerate(CUERNOS):
        for j, v in enumerate(C):
            L = np.linalg.norm(np.diff(v[:, :3], axis=0), axis=1).sum()
            n = int(L * (13 if j == 0 else 17))
            for k in range(n):
                u = (.27 if j == 0 else .22) + (.71 if j == 0 else .74) * (k + r.random()) / n
                p = suave(v[:, :3], u)
                tg = uni(suave(v[:, :3], min(1, u + .03)) - suave(v[:, :3], max(0, u - .03)))
                a = r.normal(0, 1, 3)
                a = uni(uni(a - tg * (a @ tg)) + tg * .55 + np.array([0, .12, 0]))
                o.append((i, *p, *a, (.7 + .6 * r.random()) * (1.12 - .45 * u), r.random(), u))
    return np.array(o)


BROTES = _brotes()


def ramas(e, H, en, G, T, t, px, det=1.0):
    """Las varas son de nácar; encima, lo que esté creciendo en cada una."""
    M, T2 = G @ H, T + G @ en
    g = TAU * t / CICLO
    for i, C in enumerate(CUERNOS):
        a, b, q = estacion(i, t)
        inv = (a == 3) * (1 - q) + (b == 3) * q
        for v in C:
            L = np.linalg.norm(np.diff(v[:, :3], axis=0), axis=1).sum()
            uu, w = np.meshgrid(np.linspace(0, 1, int(L * px * 1.9) + 6), np.linspace(0, TAU, max(12, int(.5 * px))), indexing="ij")
            c = suave(v, uu)
            tg = uni(np.gradient(c[..., :3], axis=0))
            A = uni(np.cross(tg, np.array([.31, .2, .9])))
            B_ = np.cross(tg, A)
            ra = np.maximum(c[..., 3], .55 / px) * (1 + .10 * np.sin(w * 4 + uu * 7))
            N = A * np.cos(w)[..., None] + B_ * np.sin(w)[..., None]
            P = c[..., :3] + N * ra[..., None]
            nieve = (N @ H.T)[..., 1] > 1.1 - 1.0 * inv
            e.malla(P @ M.T + T2, np.where(nieve & (inv > .05), NIEVE, RAMA), .10 * np.sin(w * 4 + uu * 7) + .10 * uu + .06, 0.0, N=N @ M.T, id=4)
    hoja = []                                                  # (puntos, material, tono, ancho) por forma
    col = {}

    def echa(m, C, to, an):
        col.setdefault((m, C.shape[1]), []).append((C, np.broadcast_to(to, C.shape[:2]), np.broadcast_to(an, C.shape[:2])))
    st = [estacion(i, t) for i in range(4)]
    for i in range(4):
        a, b, q = st[i]
        Z = BROTES[BROTES[:, 0] == i]
        for est, cual in ((a, Z[:, 8] >= q), (b, Z[:, 8] < q)):
            z = Z[cual]
            if not len(z):
                continue
            # la hoja que llega crece; la que se va se encoge justo antes
            cr = np.clip(np.abs(q - z[:, 8]) / .18, .15, 1) if q > 0 else np.ones(len(z))
            p, d, s, r = z[:, 1:4], z[:, 4:7].copy(), z[:, 7] * cr, z[:, 8]
            d[:, 2] += .12 * np.sin(g * 3 + r * 9)
            d = uni(d)
            abajo = np.array([0, -1.0, 0]) @ H                 # hacia el suelo, sin importar la cabeza
            if est in (1, 2):
                # ramito de ciprés: un eje y agujas a los lados, que se va cayendo
                L = .30 * s
                lat = uni(np.cross(d, np.array([.2, .3, 1.0]) + .4 * (r[:, None] - .5)))
                n = max(4, int(.16 * px))
                for k in np.linspace(.05, 1, n):
                    c0 = p + d * (L * k)[:, None] + abajo * (L * .34 * k * k)[:, None]
                    for l in (-1, 1):
                        la = (.13 * s * (1 - .72 * k))[:, None]
                        u = np.linspace(0, 1, max(3, int(.15 * px)))[None, :, None]
                        C = c0[:, None] + u * (lat * l * la + d * la * .75 + abajo * la * .25)[:, None]
                        echa(VERDE if est == 1 else COBRE, C, -.42 + .20 * u[..., 0] + (.34 * (r - .5) + .30 * k)[:, None] - .12 * (l > 0), 1.0)
            elif est == 0:
                # flor de cinco pétalos, y un hilo de capullos que cuelga
                L = (.085 * s)[:, None]
                c0 = p + d * .10 * s[:, None]
                x = uni(np.cross(d, [.3, .9, .2])); y = np.cross(d, x)
                fl = r > .22
                for k in range(5):
                    an = k * TAU / 5 + r * 6
                    v = x * np.cos(an)[:, None] + y * np.sin(an)[:, None] + d * .35
                    u = np.linspace(.1, 1, max(3, int(.10 * px)))[None, :, None]
                    echa(FLOR, (c0[:, None] + u * (v * L)[:, None])[fl], (-.28 + .30 * u[..., 0] + .25 * (r - .5)[:, None])[fl], max(1.0, px * .045))
                echa(MOTA, np.repeat((c0 + d * L * .5)[:, None], 2, 1)[fl], .1, max(1.0, px * .02))
                u = np.linspace(0, 1, max(4, int(.34 * px)))
                cu_ = (r < .30)
                C = p[:, None] + abajo * (u[None, :, None] * (.42 * s)[:, None, None]) + np.array([1, 0, 0]) * (.05 * np.sin(u * 4 - g * 2 + r[:, None] * 9) * u)[..., None]
                echa(FLOR, C[cu_], (-.25 + .14 * np.sin(u * 40))[None] + np.zeros((cu_.sum(), 1)), 1.0)
                echa(BROTE, (p[:, None] + np.linspace(0, 1, 5)[None, :, None] * (d * .16 * s[:, None] + y * .05)[:, None])[~fl | (r > .8)], .1, max(1.0, px * .03))
            else:
                # invierno: carámbanos y copos
                u = np.linspace(0, 1, max(4, int(.30 * px)))
                ca = r < .42
                C = p[:, None] + abajo * (u[None, :, None] * (.34 * s)[:, None, None])
                echa(NIEVE, C[ca], (-.10 - .30 * u)[None] + np.zeros((ca.sum(), 1)), np.maximum(1, px * .035 * (1 - u))[None] + np.zeros((ca.sum(), 1)))
                x = uni(np.cross(d, [.3, .9, .2])); y = np.cross(d, x)
                c0 = p + d * .07 * s[:, None]
                for k in range(3):
                    an = k * TAU / 6 + r * 3
                    v = (x * np.cos(an)[:, None] + y * np.sin(an)[:, None]) * (.075 * s)[:, None]
                    w = np.linspace(-1, 1, max(3, int(.14 * px)))[None, :, None]
                    echa(NIEVE, (c0[:, None] + w * v[:, None])[~ca], -.06, 1.0)
    for (m, _), l in col.items():
        C, to, an = (np.concatenate([x[k] for x in l]) for k in range(3))
        hilos(e, C, M, T2, m, to, an)


def venado(t=0.0, patas=QUIETO, yaw=20, pitch=0, roll=0, cab=(0, 0, 0), cuello=0.0, w=640, h=290, foco=560, dist=13.0, cx=320, cy=145, mira=(0, 3.5, 0), parpado=.46, det=1.0, solo_cabeza=False, viento=0.0, largo=1.0, alza=0.0, pelado=False, aro=0.0):
    e = Escena(w, h, foco, dist, cx, cy)
    e.ao, e.sol = np.ones(w * h), np.ones(w * h)
    f, H, en, pies, cu = escultura(patas, cuello, cab, solo_cabeza)
    G = giro(yaw, pitch, roll)
    T = -G @ np.array(mira, float)
    v, P, ao, g = f.mira(e, G, T)
    e.mat[v], e.tono[v] = piel(P, None, ao, g, H, en, parpado)
    e.ao[v] = ao
    e.sol[v] = f.sombra(P, G.T @ LUZ)
    e.id[v] = np.where(g == 8, 2, np.where(np.isin(g, (3, 4)), 3, 1))
    if not pelado:
        px = foco / max(2.0, dist) * det
        ramas(e, H, en, G, T, t, px)
        aguas(e, G, T, cu, t, viento, largo, alza, px)
        # gotas que se sueltan de la cola y de la crin
        q = np.random.default_rng(8).random((90, 5))
        k = (q[:, 0] + t / CICLO * (1 + (q[:, 4] > .5))) % 1
        x = np.where(q[:, 1] < .6, 2.6 + 4.6 * k, -1.6 + 4.2 * k)
        y = np.where(q[:, 1] < .6, 3.2 + (q[:, 2] - .42) * (1.2 + 4.6 * k), 4.9 + (q[:, 2] - .3) * 2.2 * k + .5 * np.sin(k * 6 + q[:, 3] * 6))
        viva = np.sin(k * pi) > .25
        P = np.stack([x, y, (q[:, 3] - .5) * 2.4], -1)[viva]
        gotas(e, G, T, P, [(ESPUMA, AGUA, MOTA)[int(z * 3)] for z in q[viva, 3]], [1 + int(z * 2.2) for z in q[viva, 2]], px)
        if aro > 0:
            c = G @ (H @ np.array([.90, 1.35, 0]) + en) + T
            aureola(e, c + np.array([0, 0, -2.6]), 2.9, t, px, aro)
    return e


def dibujo(**k):
    """`agua`: altura del lago. Lo de abajo no se ve: queda la espuma en el corte y el reflejo, que tiembla."""
    agua = k.pop("agua", None)
    e = venado(**k)
    c, m = pinta(e, None)
    luz = m & (e.id == 9)                                     # la aureola y las gotas son luz: no llevan contorno
    im = np.asarray(lienzo(c, m & ~luz, e.w, e.h, "1c2860")).copy()
    luz = luz.reshape(e.h, e.w) & (im[..., 3] == 0)
    im[luz] = np.concatenate([c.reshape(e.h, e.w, 3)[luz], np.full((luz.sum(), 1), 255, np.uint8)], 1)
    if agua is None:
        return Image.fromarray(im, "RGBA")
    # la línea del agua, a la altura de las patas
    G, T = giro(k.get("yaw", 20), k.get("pitch", 0), k.get("roll", 0)), np.array(k.get("mira", (0, 3.5, 0)), float)
    _, y = e.proy(G @ (np.array([0.0, agua, 0]) - T))
    yl, t = int(round(float(y))), k.get("t", 0)
    if yl < 2 or yl >= e.h:
        return Image.fromarray(im, "RGBA") if yl >= e.h else Image.new("RGBA", (e.w, e.h))
    seco = im.copy()
    im[yl:] = 0
    X = np.arange(e.w)
    for j in range(yl, e.h):
        d = j - yl
        de = yl - 1 - int(d * 1.35)
        if de < 0:
            break
        x = np.clip(X + int(round(np.sin(d * .8 - t * TAU / CICLO * 4) * (1 + d * .09))), 0, e.w - 1)
        f = seco[de, x]
        ver = (f[:, 3] > 0) & (BAYER[j % 4, X % 4] + .5 > .30 + .55 * d / max(1, e.h - yl))
        im[j, ver, :3] = (f[ver, :3] * .62 + np.array([70, 150, 176]) * .38).astype(np.uint8) // 8 * 8
        im[j, ver, 3] = 255
    # espuma donde las patas entran al agua
    pie = np.flatnonzero(seco[yl - 1, :, 3] > 0)
    for x in pie:
        for dx, dy in ((0, 0), (-2, 0), (2, 0), (-4, 1), (4, 1), (0, 1)):
            if 0 <= x + dx < e.w and yl + dy < e.h and (x + dx + int(t * 10)) % 5:
                im[yl + dy, x + dx] = (255, 255, 255, 255) if dy == 0 else (196, 244, 248, 255)
    return Image.fromarray(im, "RGBA")


# ------------------------------------------------------------------ la secuencia, en cuatro tomas
REVELA, CARRERA, FINAL, DURA = 3.0, 4.5, 6.3, 7.8
VUELA = {"d1": (66, 84, 60, 46), "d2": (52, 74, 22, -10), "t1": (-30, -62, -58, -70), "t2": (-16, -52, -46, -66)}


def galope(f):
    """Ángulos de las patas en la fase f (0 a 1) de un galope."""
    o = {}
    for k, d in (("d1", 0.0), ("d2", .12), ("t1", .50), ("t2", .60)):
        a = TAU * (f + d)
        sw, fl = sin(a), max(0.0, cos(a))
        if k[0] == "d":
            o[k] = (-6 + 38 * sw, 12 + 52 * sw + 30 * fl, 4 + 50 * sw - 78 * fl, 20 + 40 * sw - 70 * fl)
        else:
            o[k] = (22 + 40 * sw, -30 + 40 * sw - 26 * fl, 4 + 46 * sw - 22 * fl, 10 + 40 * sw - 60 * fl)
    return o


def mezcla(a, b, q):
    return {k: tuple(x + (y - x) * q for x, y in zip(a[k], b[k])) for k in a}


def escena(s, det=1.0, **k):
    sv = lambda a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))
    o = dict(t=s, det=det)
    if s < REVELA:
        # los cuernos salen del agua como un bosque; después la cabeza, agachada, que se levanta
        sube, alza = sv(0.0, 1.9), sv(1.45, 2.7)
        agua = 9.4 - 7.3 * sube
        o.update(t=s * 1.6, foco=430 - 90 * alza, dist=13.0, cx=330, cy=196, yaw=34 - 8 * alza, cuello=34 - 42 * alza, cab=(10 + 6 * alza, 26 - 34 * alza, 0), mira=(-.4, agua, 0), agua=agua, viento=.5 * alza, aro=0)
    elif s < CARRERA:
        # la cara, de cerca: abre los ojos mientras las cuatro estaciones le pasan por los cuernos
        u = (s - REVELA) / (CARRERA - REVELA)
        o.update(t=s * 2.0, foco=1640 - 240 * u, dist=13.0, cx=330, cy=160, yaw=30 + 10 * u, cuello=-3, cab=(6 + 8 * u, 8 - 3 * u, 0), mira=(-2.72, 5.58, 0), parpado=-.62 + 1.12 * sv(3.25, 3.75), viento=.25, aro=0)
    elif s < FINAL:
        # cruza el bosque de un salto
        u = (s - CARRERA) / (FINAL - CARRERA)
        v = sin(pi * min(1, max(0, (u - .10) / .80)))
        p = mezcla(galope(u * 1.9 + .1), VUELA, sv(CARRERA + .1, CARRERA + .55) * (1 - sv(FINAL - .45, FINAL)))
        o.update(t=s * 1.8, foco=385, dist=13.0, cx=690 - 500 * u, cy=184 - 24 * v, yaw=10 + 16 * u, pitch=-13 * cos(pi * u), patas=p, cab=(8 + 10 * u, -6 + 10 * u, 0), mira=(.3, 4.2, 0), cuello=10 - 8 * v, viento=.9, alza=.25, largo=1.2, aro=0)
    else:
        g = TAU * s / CICLO
        q = sv(FINAL, DURA)
        p = {n: tuple(a + b * d for a, b in zip(QUIETO[n], m)) for n, m, d in (("d1", (0, 0, 0, 0), 0), ("d2", (4, 7, -8, -8), sin(g * 2)), ("t1", (0, 0, 0, 0), 0), ("t2", (0, 0, 0, 0), 0))}
        ag = .98 + .04 * sin(g * 2)
        o.update(foco=590 - 222 * q, dist=13.0, cx=286 + 84 * q, cy=253 + 42 * (1 - q), yaw=24 + 8 * (1 - q), cab=(14 + 5 * sin(g), 7 + 2.5 * sin(g * 2) - 10 * (1 - q), 0), patas=p, mira=(.3, ag, 0), agua=ag, cuello=1.5 * sin(g * 2 + 1),
                 viento=.10 * sin(g) + .4 * (1 - q), alza=.06 * sin(g), aro=sv(FINAL + .3, DURA - .2), parpado=.46 - 1.1 * max(0, 1 - abs((s - DURA) % CICLO - 3.0) / .16) * (s > DURA))
    o.update(k)
    return o
