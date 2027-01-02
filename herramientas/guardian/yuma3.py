"""Yuma esculpida: una serpiente de río larguísima que lleva en la espalda todo el camino, del nevado al mar.

El cuerpo vive en coordenadas propias: d (de la nariz a la cola), y (alto sobre el eje) y z (a los lados). `Sitio` lo acomoda
sobre el camino que hace en cada segundo, así que montañas, palmas y pueblos se doblan con ella.
"""
import sys
from functools import lru_cache
from math import cos, pi, sin

import numpy as np
from PIL import Image

from escultura import BAYER, Escena, R, lienzo, ruido, suave, trama, uni



def K(d):
    """Estira el cuerpo del cafetal para abajo: más larga, sin engordar."""
    return np.where(np.asarray(d) < 11, d, 11 + (np.asarray(d) - 11.0) * 1.42) * 1.0


LARGO = float(K(52))
(AGUA, NIEVE, ROCA, PARAMO, CAFE, SELVA, CIENAGA, ARENA, MAR, ESCAMA, VIENTRE, TIERRA, ORO, CARA, OJO, BOCA, TRONCO, HOJA, CAL, TEJA,
 MURO, ROJO, NUBE, ESPUMA, HUESO) = range(25)
PAL = {
    AGUA: (R("0a2a5c 124a94 1c78c4 3cacea 86dcfa dcfaff"), 0.92, 0.16),
    NIEVE: (R("3c4c8c 6480c0 98b8e8 ccdef8 f4faff ffffff"), 1.05, 0.08),
    ROCA: (R("161430 2c2c50 4c4c70 74748c a4a4ac d4d0c8"), 0.95, 0.02),
    PARAMO: (R("20301c 3c4c24 646c2c 94903c c8b858 f0e08c"), 0.95, 0.02),
    CAFE: (R("08281c 104828 1c7030 3c9c3c 7cc848 c8ec74"), 0.95, 0.02),
    SELVA: (R("041c1c 083424 0c5430 1c7c38 48a844 94d85c"), 0.95, 0.0),
    CIENAGA: (R("0c3430 145848 2c8058 5cac60 a4d874 e0f4a0"), 0.95, 0.04),
    ARENA: (R("5c3424 94603c cc9458 ecc07c fce0a4 fff6d4"), 0.95, 0.06),
    MAR: (R("062448 0a4878 107ca4 20b4c4 74e4dc e4fff4"), 0.95, 0.10),
    ESCAMA: (R("04122c 08244c 0c4470 107494 24a8b0 78e0cc dcfff0"), 0.95, 0.02),
    VIENTRE: (R("3c2030 744434 b47c44 e4b460 fcdc8c fff8d0"), 0.92, 0.04),
    TIERRA: (R("20101c 442428 744030 a46c40 d4a060"), 0.9, 0.02),
    ORO: (R("3c1420 7c3c1c bc741c eCAc34 ffdc68 fffad0 ffffff"), 1.0, 0.06),
    CARA: (R("04122c 082850 0c4c7c 1480a0 34b8b8 94ecd4 f0fff4"), 0.98, 0.03),
    OJO: (R("7c2c10 f08c20 ffd860 ffffff"), 1.0, 0.25),
    BOCA: (R("20041c 5c0c28 a42434 e05c50"), 0.9, 0.0),
    TRONCO: (R("302024 604838 987c58 ccb488 f4e8c4"), 0.95, 0.04),
    HOJA: (R("062420 0c4428 1c7034 44a43c 94d854 e4f890"), 0.95, 0.05),
    CAL: (R("5c5c8c 9c9cbc d8d4dc fffcf0 ffffff"), 0.95, 0.12),
    TEJA: (R("3c1020 782420 b4442c e07c48 fcb878"), 0.95, 0.04),
    MURO: (R("7c4418 c0802c ecb840 ffe070 fff8b8"), 0.95, 0.08),
    ROJO: (R("4c0c20 981c28 dc3c34 ff8058"), 0.95, 0.08),
    NUBE: (R("6c7cb4 a0b4dc d4e0f4 f8fcff ffffff"), 0.9, 0.2),
    ESPUMA: (R("3cacd4 94e4f0 e4fcff ffffff"), 0.9, 0.3),
    HUESO: (R("8c7460 d4c49c fff8dc ffffff"), 0.9, 0.2),
}
FINAS = (HOJA, MAR, ESPUMA, CAFE)
LUZ = uni(np.array([-0.55, 0.62, 0.56]))
CONTRA = uni(np.array([0.80, 0.50, -0.50]))

# ------------------------------------------------------------------ medidas del cuerpo
_D = K(np.array([0, 2, 4, 6, 10, 15, 22, 30, 38, 44, 48, 52.0]))
_A = np.array([.9, 1.15, 1.2, 1.25, 1.55, 1.7, 1.75, 1.6, 1.25, .9, .55, .22])     # medio ancho
_H = np.array([.8, .95, 1.0, 1.0, 1.15, 1.2, 1.2, 1.1, .9, .65, .4, .16])          # alto
ancho = lambda d: np.interp(d, _D, _A)
alto = lambda d: np.interp(d, _D, _H)
cima = lambda d, z: alto(d) * np.clip(1 - (z / ancho(d)) ** 2, 0, 1) ** 0.3
rio_z = lambda d: ancho(d) * 0.46 * np.sin(d * 0.60 + 0.5) * np.clip((K(44) - d) / 5, 0, 1)
rio_a = lambda d: ancho(d) * np.interp(d, K((9, 14, 24, 36, 42, 45)), (0.07, 0.11, 0.18, 0.26, 0.5, 1.3))

PICOS = np.array([  # d, z, alto, radio
    (4.5, 0.0, 1.5, 1.15), (5.6, .45, 2.7, 1.45), (5.9, -.55, 2.1, 1.3), (7.3, -.05, 4.1, 1.9), (8.6, .55, 2.7, 1.5), (8.9, -.6, 3.0, 1.5), (10.2, .1, 2.2, 1.5), (11.4, -.65, 1.5, 1.3)])
LOMAS = np.array([(11.6, .8, 1.2, 1.5), (13.0, -.8, 1.1, 1.5), (14.6, .9, 1.0, 1.6), (16.4, -.95, .95, 1.6), (18.4, .95, .85, 1.5), (20.2, -1.0, .75, 1.5), (22.0, .9, .6, 1.4)])


def copas(d, z):
    """Copas de árboles apretadas: cuánto sube cada una y qué tan cerca se está de su centro."""
    f = np.round(z * 2.6)
    dx, dz = ((d * 2.4 + (f % 2) * 0.5) % 1) - 0.5 + 0.18 * np.sin(f * 3.1 + np.floor(d * 2.4)), z * 2.6 - f
    a = np.clip(1 - (dx**2 + dz**2) * 3.4, 0, 1)
    return np.sqrt(a)


def piel(d, v, t):
    """El cuerpo entero como una malla: devuelve puntos, material, tono y extra."""
    c, s = np.cos(v), np.sin(v)
    A, H = ancho(d), alto(d)
    z = A * np.sign(s) * np.abs(s) ** 0.92
    y = np.where(c > 0, H * np.abs(c) ** 0.6, -H * 1.35 * np.abs(c) ** 0.8)
    n1, n2 = ruido(d * 0.9 + 40, z * 2.0 + 9, 5), ruido(d * 3.1 + 40, z * 4.1 + 9, 7)
    borde = 0.40 + 0.10 * np.sin(d * 2.3) + 0.14 * (n2 - 0.5)
    arriba = c > borde
    rz, ra = rio_z(d), rio_a(d)
    dr = np.abs(z - rz) - ra * (1 + 0.25 * (n1 - 0.5))
    rio = arriba & (dr < 0) & (d > 9.6)
    w = d + 2.2 * (n1 - 0.5)
    m = np.select([w < 11.5, w < K(19.5), w < K(34), w < K(39.5), w < K(42)], [PARAMO, CAFE, SELVA, CIENAGA, ARENA], MAR)
    tono = 0.25 * (n2 - 0.5)
    tono = np.where(m == CAFE, tono + 0.16 * np.sign(np.sin(d * 9 + z * 5)) - 0.05, tono)
    lag = (m == CIENAGA) & (n1 > 0.52)
    m = np.where(lag, AGUA, m)
    co = copas(d, z)
    cu = arriba & (m == SELVA) & (dr > 0.05)
    y = y + np.where(cu, 0.34 * co, 0)
    tono = np.where(cu, 0.42 * co - 0.24 + 0.10 * np.sin(np.round(z * 2.6) * 5 + np.floor(d * 2.4) * 3), tono)
    # el agua corre: líneas claras que bajan con la corriente
    cor = np.sin(d * 2 * pi / 1.6 - t * 2 * pi * 2 / CICLO + np.sin(z * 7 + d) * 1.4)
    tono = np.where(rio | lag, 0.10 + 0.20 * (cor > 0.55) - 0.10 * (dr > -0.06), tono)
    pl = arriba & (dr >= 0) & (dr < 0.07) & (d > 9.6)
    mar = arriba & (m == MAR)
    ola = np.sin(d * 2 * pi / 1.3 - t * 2 * pi * 2 / CICLO + np.sin(z * 4) * 0.9)
    y = y + np.where(mar, 0.12 * ola, 0)
    mm = np.where(rio, np.where(d > K(40.5), MAR, AGUA), np.where(pl, ARENA, m))
    mm = np.where(mar & (ola > 0.72), ESPUMA, mm)
    # barranco: la tierra cortada en el filo
    ba = (c <= borde) & (c > borde - 0.16 - 0.10 * n2) & (d < K(42))
    # costados de escama turquesa con filo de oro, y vientre de escudos
    fila = np.round(v * 7.5)
    ex = ((d * 2.2 + (fila % 2) * 0.5) % 1) - 0.5
    ey = v * 7.5 - fila
    rho = np.hypot(ex * 1.05 + 0.12, ey)
    vi = c < -0.52
    esc = np.where(vi, 0.20 * (((d * 2.0) % 1) < 0.72) - 0.16, 0.34 * (0.42 - rho) + 0.10 * np.sin(d * 0.9))
    filo = ~vi & (rho > 0.50) & (((fila + np.floor(d * 2.2)) % 3) == 0)
    mat = np.where(arriba, mm, np.where(ba, TIERRA, np.where(vi, VIENTRE, np.where(filo, ORO, ESCAMA))))
    tono = np.where(arriba, tono, np.where(ba, 0.3 * (n2 - 0.5), esc))
    return np.stack([d, y, z], -1), mat, tono


def sierra(d, v, t):
    """Los nevados y las lomas: una tela que se levanta sobre el lomo."""
    z = ancho(d) * np.sin(v)
    y = cima(d, z)
    h, he, ma = np.zeros_like(d), np.zeros_like(d), np.zeros(d.shape, int)
    for i, (a, b, H, r) in enumerate(PICOS):
        x, w = d - a, z - b
        g = np.arctan2(w, x)
        q = np.hypot(x, w) / (r * (1 + 0.20 * np.sin(g * 4 + i * 2) + 0.12 * np.sin(g * 9 + i * 5) + 0.05 * np.sin(g * 17 + i)))
        k = H * np.clip(1 - q, 0, 1) ** 1.18
        h, he = np.maximum(h, k), np.where(k > h, H, he)
    hl = np.zeros_like(d)
    for a, b, H, r in LOMAS:
        q = np.hypot(d - a, z - b) / r
        hl = np.maximum(hl, H * np.cos(np.clip(q, 0, 1) * pi / 2) ** 1.6)
    n = ruido(d * 3 + 7, z * 3 + 11, 21)
    alt = h + 0.55 * (n - 0.5)
    mat = np.select([hl > h, alt > 1.25, alt > 0.42], [CAFE, NIEVE, ROCA], PARAMO)
    sur = np.sign(np.sin(hl * 34)) * 0.13
    tono = np.where(mat == CAFE, sur, 0.35 * (n - 0.5))
    hh = np.maximum(h, hl)
    # solo existe donde se levanta de verdad
    return np.stack([d, y + hh - 0.05, z], -1), np.where(hh > 0.06, mat, -2), tono


# ------------------------------------------------------------------ piezas sueltas (en coordenadas del cuerpo)
def tubo(pts, n, mat, tono=0.0, lados=22, cierra=True):
    """pts: (d, y, z, radio)."""
    L = np.hypot.reduce(np.diff(np.array(pts)[:, :3], axis=0), axis=1).sum()
    a, v = np.meshgrid(np.linspace(0, 1, max(8, int(L * n * 1.3))), np.linspace(0, 2 * pi, max(10, int(n * lados / 22))), indexing="ij")
    q = suave(pts, a)
    c, r = q[..., :3], q[..., 3]
    T = uni(np.gradient(c, axis=0))
    k = np.array([0.31, 0.9, 0.3]) if abs(T[0, 0, 1]) < 0.9 else np.array([1, 0.1, 0.2])
    A = uni(np.cross(T, k)); B = np.cross(T, A)
    if cierra:
        r = r * np.sqrt(np.clip(np.minimum(a, 1 - a) / 0.03, 0.05, 1))
    N = A * np.cos(v)[..., None] + B * np.sin(v)[..., None]
    return c + N * r[..., None], mat, tono(a, v) if callable(tono) else tono


def bola(c, r, n, mat, tono=0.0, gru=0.0, sem=1):
    r = np.broadcast_to(np.array(r, float), 3)
    m = max(12, int(r.max() * n * 4.6))
    a, b = np.meshgrid(np.linspace(0, pi, m), np.linspace(0, 2 * pi, 2 * m), indexing="ij")
    N = np.stack([np.sin(a) * np.cos(b), np.cos(a), np.sin(a) * np.sin(b)], -1)
    g = ruido(a * 4 + sem, b * 3 + sem, sem) if gru else 0.5 + 0 * a
    return np.array(c) + N * r * (1 + gru * (g - 0.5))[..., None], mat, tono + (g - 0.5) * gru * 1.5


def plano(a, b, c, d, n, mat, tono=0.0):
    a, b, c, d = (np.array(k, float) for k in (a, b, c, d))
    i, j = max(4, int(np.linalg.norm(b - a) * n) + 2), max(4, int(np.linalg.norm(d - a) * n) + 2)
    u, v = np.meshgrid(np.linspace(0, 1, i), np.linspace(0, 1, j), indexing="ij")
    P = a + (b - a) * u[..., None] * (1 - v)[..., None] + (c - d) * u[..., None] * v[..., None] + (d - a) * v[..., None]
    return P, mat, tono(u, v) if callable(tono) else tono


def cinta(pts, an, n, mat, tono=0.0, lado=(0, 0, 1), punta=0.8, raya=True):
    """Hoja, pluma u ola: una tira con nervio. pts: (d, y, z)."""
    L = np.hypot.reduce(np.diff(np.array(pts), axis=0), axis=1).sum()
    a, v = np.meshgrid(np.linspace(0, 1, max(8, int(L * n * 1.3))), np.linspace(-1, 1, max(5, int(an * 2 * n * 1.4))), indexing="ij")
    c = suave(pts, a)
    T = uni(np.gradient(c, axis=0))
    S = uni(np.cross(T, np.cross(np.array(lado, float), T)))
    w = an * np.minimum(1, 0.35 + 2.6 * a) * np.sqrt(np.clip(1 - np.clip((a - punta) / (1 - punta), 0, 1) ** 2, 0, 1))
    return c + S * (v * w)[..., None], mat, tono + (0.22 * (np.abs(v) < 0.14) if raya else 0) - 0.10 * (v > 0.3)


def palma(d, z, h, n, k=0):
    y = cima(d, z) - 0.05
    o = [tubo([(d, y, z, .07), (d + .06, y + h * .5, z, .05), (d, y + h, z, .045)], n, TRONCO, lambda a, v: 0.16 * np.sign(np.sin(a * h * 26)), 24)]
    for i in range(9):
        g = i * 2 * pi / 9 + k
        L = h * (0.34 + 0.05 * sin(i * 2.2))
        o.append(cinta([(d, y + h, z), (d + cos(g) * L * .5, y + h + L * .32, z + sin(g) * L * .5), (d + cos(g) * L, y + h - L * .12, z + sin(g) * L)], .075, n, HOJA, 0.05, (-sin(g), 0, cos(g))))
    return o


def ceiba(d, z, h, n, k=0):
    y = cima(d, z) - 0.05
    o = [tubo([(d, y, z, .16), (d, y + h * .3, z, .08), (d, y + h * .8, z, .07)], n, TRONCO, 0.05, 24)]
    for i, (a, b, c, r) in enumerate(((0, .96, 0, .46), (.36, .78, .12, .34), (-.34, .74, -.1, .36), (.05, .76, .36, .33), (-.05, .72, -.36, .32))):
        o.append(bola((d + a * h * .8, y + h * b, z + c * h * .8), (h * r, h * r * .5, h * r), n, SELVA if (i + k) % 2 else HOJA, 0.06, 0.5, i + k))
    return o


def casa(d, z, n, muro=CAL, teja=TEJA, s=1.0, patas=0.0, alto_=.42):
    y = cima(d, z) - 0.03 + patas
    a, b, h = .42 * s, .30 * s, alto_ * s
    o = []
    for g in (-1, 1):
        puerta = lambda u, v: np.where((np.abs(((u * 3) % 1) - .5) < .2) & (v < .72) & (v > .1), -0.75, 0)
        o.append(plano((d - a, y, z + g * b), (d + a, y, z + g * b), (d + a, y + h, z + g * b), (d - a, y + h, z + g * b), n, muro, puerta))
        o.append(plano((d + g * a, y, z - b), (d + g * a, y, z + b), (d + g * a, y + h, z + b), (d + g * a, y + h, z - b), n, muro, -0.08))
        o.append(plano((d - a * 1.2, y + h * .93, z + g * b * 1.35), (d + a * 1.2, y + h * .93, z + g * b * 1.35), (d + a * .8, y + h * 1.65, z), (d - a * .8, y + h * 1.65, z), n, teja, lambda u, v: 0.14 * np.sign(np.sin(u * 40 * s))))
        o.append(plano((d + g * a * 1.2, y + h * .93, z - b * 1.35), (d + g * a * 1.2, y + h * .93, z + b * 1.35), (d + g * a * .8, y + h * 1.65, z), (d + g * a * .8, y + h * 1.65, z), n, teja, -0.05))
        if patas:
            for q in (-1, 1):
                o.append(tubo([(d + g * a * .9, y - patas - .1, z + q * b * .9, .03), (d + g * a * .9, y, z + q * b * .9, .03)], n, TRONCO))
    return o


def torre(d, z, n):
    """Santa Bárbara de Mompox: torre amarilla de ocho lados con balcón y cúpula roja."""
    y = cima(d, z) - .05
    o = casa(d + .75, z, n, MURO, TEJA, 1.25)
    ven = lambda a, v: np.where((np.abs(((v / 2 / pi * 4) % 1) - .5) < .13) & (np.abs(((a * 3) % 1) - .5) < .25), -0.7, 0.06 * np.sign(np.cos(v * 4)))
    o.append(tubo([(d, y, z, .30), (d, y + .6, z, .30), (d, y + 1.2, z, .29)], n, MURO, ven, 26, False))
    o.append(tubo([(d, y + 1.16, z, .38), (d, y + 1.25, z, .38)], n * 2, CAL, 0.1, 26))
    o.append(tubo([(d, y + 1.2, z, .22), (d, y + 1.5, z, .22), (d, y + 1.75, z, .21)], n, MURO, ven, 26, False))
    o.append(tubo([(d, y + 1.72, z, .27), (d, y + 1.84, z, .25), (d, y + 2.02, z, .12), (d, y + 2.15, z, .03)], n, ROJO, 0.05, 26))
    o.append(tubo([(d, y + 2.1, z, .025), (d, y + 2.5, z, .025)], n * 2, ORO, 0.3, 24))
    o.append(tubo([(d - .1, y + 2.36, z, .025), (d + .1, y + 2.36, z, .025)], n * 2, ORO, 0.3, 24))
    return o


def bote(d, n, vela=True):
    z = float(rio_z(d)); y = float(cima(d, z)) + .05
    o = [bola((d, y, z), (.42, .13, .15), n, TRONCO, 0.0)]
    if vela:
        o.append(tubo([(d, y, z, .02), (d, y + .8, z, .02)], n * 2, TRONCO, 0, 24))
        o.append(plano((d, y + .78, z), (d, y + .14, z), (d + .5, y + .16, z + .1), (d + .04, y + .74, z + .02), n, CAL, 0.1))
    return o


OBJ = []


def planta(f, *a):
    OBJ.append((float(a[0]), lambda n: f(*a[:2], n, *a[2:]) if f is casa else f(*a[:-1], n, a[-1])))


for d, z, h in ((12.2, .1, 2.3), (12.9, .75, 2.7), (13.9, -.25, 2.5), (14.8, -1.0, 2.2), (15.8, 1.05, 2.5), (17.0, .1, 2.2), (K(39.0), .75, 1.7), (K(39.7), -.6, 2.0), (K(40.4), .8, 1.6), (K(41.0), -.45, 1.9), (K(41.6), .5, 1.5)):
    planta(palma, d, z, h, d)
for d, z, *r in ((18.4, .1, CAL, TEJA, 1.3), (20.8, .6, ROJO, TEJA, 1.0), (22.4, -.9, CAL, TEJA, 1.1),
                 (K(27.0), -.95, CAL, TEJA, 1.1), (K(27.9), -1.0, MURO, TEJA, 1.05), (K(28.8), -.9, CAL, TEJA, 1.15), (K(29.7), .95, CAL, TEJA, 1.1), (K(30.5), -.9, ROJO, TEJA, 1.0),
                 (K(34.6), .85, AGUA, ARENA, .95, .3), (K(35.4), -.85, ROJO, ARENA, .9, .3), (K(36.3), .8, MURO, ARENA, .9, .3), (K(37.1), -.7, CAL, ARENA, .9, .3)):
    planta(casa, d, z, *r)
for q, (d, z, h) in enumerate(((19.4, -.8, 1.3), (23.6, 1.0, 1.7), (24.6, -.95, 2.1), (25.8, .6, 1.6), (27.0, -1.1, 1.9), (28.2, .95, 2.2), (29.4, -.45, 1.7), (30.5, 1.1, 1.8), (31.6, -1.0, 2.1), (32.6, .6, 1.5),
                                (K(31.5), .95, 1.9), (K(32.2), -.95, 2.1), (K(33.0), .8, 1.8), (K(33.7), -.7, 1.6), (K(38.0), 1.0, 1.3))):
    planta(ceiba, d, z, h, q)
OBJ.append((float(K(28.2)), lambda n: torre(float(K(28.2)), .75, n)))
for d in (26.4, 33.4, float(K(31.0)), float(K(36.0)), float(K(38.6)), float(K(43.5))):
    OBJ.append((d, lambda n, d=d: bote(d, n)))
for i, (d, y, z, r) in enumerate(((5.9, 2.5, 1.3, .42), (6.5, 2.35, 1.5, .55), (7.2, 2.5, 1.45, .4), (8.6, 2.9, -1.4, .5), (9.3, 2.8, -1.5, .4), (10.4, 2.5, .9, .42), (11.0, 2.4, 1.1, .55), (11.7, 2.5, 1.0, .36))):
    OBJ.append((d, lambda n, d=d, y=y, z=z, r=r, i=i: [bola((d, y, z), (r * 1.25, r * .62, r), n, NUBE, 0.05, 0.3, i)]))


@lru_cache(None)
def objeto(i, nivel):
    return OBJ[i][1](nivel)


# ------------------------------------------------------------------ cabeza
CAB = np.array([  # d, centro, alto arriba, alto abajo, medio ancho
    (0.00, -.02, .04, .03, .10), (0.12, .02, .26, .10, .55), (0.6, .08, .42, .16, .92), (1.4, .14, .60, .20, 1.12), (2.3, .16, .80, .30, 1.24), (3.3, .10, .92, .62, 1.30), (4.3, .02, .98, .92, 1.24), (5.2, 0, .98, .92, 1.20)])
QUI = np.array([(0.10, -.10, .05, .10, .30), (0.4, -.12, .10, .24, .78), (1.2, -.10, .12, .36, 1.00), (2.2, -.06, .14, .50, 1.08), (3.2, .0, .2, .72, 1.10), (4.0, .0, .2, .86, 1.05)])


def cabeza(n, boca, t):
    o = []
    for cual, T in ((0, CAB), (1, QUI)):
        u, v = np.meshgrid(np.linspace(0, 1, int(8.5 * n)), np.linspace(-pi, pi, int(11 * n)), indexing="ij")
        q = suave(T, u)
        c, s = np.cos(v), np.sin(v)
        d = q[..., 0]
        y = q[..., 1] + np.where(c > 0, q[..., 2] * np.abs(c) ** 0.85, -q[..., 3] * np.abs(c) ** 0.8)
        z = q[..., 4] * np.sign(s) * np.abs(s) ** 0.85
        rho = np.hypot(((d * 3.0 + (np.round(v * 6) % 2) * .5) % 1) - .5, v * 6 - np.round(v * 6))
        if cual == 0:
            # cuencas de los ojos y labio de oro
            cue = np.exp(-(((d - 1.75) / .42) ** 2 + ((c - .48) / .22) ** 2))
            z = z * (1 - 0.10 * cue)
            lab = (c < 0.10) & (c > -0.16) & (d < 3.4)
            pal = c <= -0.16
            mat = np.where(lab, ORO, np.where(pal & (d < 3.2), BOCA, CARA))
            esp = np.abs(((np.hypot((d - 2.95), (c - .32) * 1.2) * 5.2 - np.arctan2(c - .32, d - 2.95) / 2 / pi) % 1) - .5) < .17
            esp &= np.hypot(d - 2.95, (c - .32) * 1.2) < .50
            mat = np.where(esp & ~lab, ORO, mat)
            tono = np.where(mat == CARA, 0.20 * (0.4 - rho) * (d > 2.0) - 0.35 * cue + 0.10 * (np.abs(s) < .12), 0.05)
        else:
            mat = np.where(c > 0.12, BOCA, np.where(c > -0.10, ORO, np.where(c < -0.55, VIENTRE, CARA)))
            tono = np.where(mat == VIENTRE, 0.16 * np.sign(np.sin(d * 14)), 0.0)
            bx, by = d - 3.0, y + .05
            y = by * np.cos(boca) - (3.0 - d) * np.sin(boca) * np.clip((3.2 - d) / .4, 0, 1) - .05
        o.append((np.stack([d, y, z], -1), mat, tono))
    for g in (-1, 1):
        # ceja, pómulo y cuernos de oro: la máscara
        o.append(tubo([(.55, .46, g * .55, .05), (1.1, .70, g * .80, .13), (1.75, .86, g * .92, .17), (2.4, .84, g * 1.02, .13), (2.9, .62, g * 1.22, .05)], n, ORO, 0.05, 26))
        o.append(tubo([(1.0, .22, g * 1.06, .03), (1.6, .18, g * 1.17, .08), (2.3, .30, g * 1.25, .05)], n, ORO, 0.0, 24))
        o.append(tubo([(2.5, .85, g * .72, .17), (3.2, 1.35, g * .98, .13), (4.1, 1.95, g * 1.30, .09), (5.0, 2.75, g * 1.25, .02)], n, ORO, lambda a, v: 0.14 * np.sign(np.sin(a * 60)), 26))
        o.append(tubo([(3.3, 1.42, g * 1.0, .09), (3.3, 1.95, g * 1.25, .06), (3.7, 2.45, g * 1.42, .02)], n, ORO, 0.0, 24))
        o.append(bola((1.72, .50, g * .99), (.27, .24, .14), n * 1.6, CARA, -0.5))
        o.append(bola((1.68, .50, g * 1.04), (.20, .18, .14), n * 2, OJO, 0.1))
        o.append(bola((1.64, .50, g * 1.13), (.05, .15, .07), n * 2.4, CARA, -0.9))
        o.append(bola((.22, .24, g * .26), (.09, .06, .09), n * 2, CARA, -0.9))
        # esmeraldas
        for a, b, c in ((1.1, .80, .84), (1.75, 1.0, .94), (2.35, .95, 1.04)):
            o.append(bola((a, b, g * c), .085, n * 2, HOJA, 0.35))
        # colmillos
        for k, a in enumerate((.35, .62, .9, 1.2, 1.5)):
            o.append(tubo([(a, .0, g * (.60 + .30 * min(1, a)), .05), (a + .03, -.20 - .10 * (k == 0), g * (.60 + .30 * min(1, a)), .012)], n * 1.5, HUESO, 0.1, 22))
        # bigotes largos de bagre: hilos de agua y oro que ondean hacia atrás
        for b, (L, y0, am) in enumerate(((9.0, .05, 1.0), (5.2, -.30, .7))):
            pts = []
            for j in range(9):
                k = j / 8
                on = sin(t * 2 * pi / CICLO - k * 5.2 + b * 1.4 + g * .4) * am * k
                pts.append((.35 - 1.5 * sin(min(1, k * 3.2) * pi / 2) * (1 - k) ** 1.5 + L * k**1.25, y0 - .2 * sin(k * pi) + .55 * on + (.5 if b == 0 else -.9) * k, g * (.72 + 1.9 * k**.6 - 0.5 * k * k + .35 * on), (.10 if b == 0 else .08) * (1 - k) + .02))
            o.append(tubo(pts, n * .8, ORO if b == 0 else AGUA, 0.1, 22))
        # agallas: abanico de hojas
        for j in range(8):
            a = -0.9 + 2.0 * j / 7
            L = 1.35 + .35 * sin(j * 1.9)
            w = 0.18 * sin(t * 2 * pi / CICLO - j * .6)
            o.append(cinta([(3.9, .15 + .55 * sin(a), g * 1.12), (4.5, .25 + (.9 * sin(a) + w * .5) * L * .6, g * (1.35 + .45 * L * .6)), (5.3, .3 + (sin(a) * 1.1 + w) * L, g * (1.35 + .55 * L))], .20, n, HOJA if j % 2 else ORO, 0.05, (0, 1, 0)))
    return o


def aletas(n, t):
    """Aletas de hojas grandes, como alas de selva, y la cola de olas."""
    o = []
    for g in (-1, 1):
        for d0, m, E in ((9.0, 11, 2.7), (30.0, 9, 2.4)):
            for f, (esc, mat) in enumerate(((1, HOJA), (.62, CAFE), (.36, ORO))):
                for j in range(m):
                    k = j / (m - 1)
                    L = E * esc * (.65 + .35 * sin(k * pi * .9 + .3))
                    gol = .55 * sin(t * 2 * pi / CICLO - k * 1.1 - d0)
                    a = .25 + 1.15 * k
                    d1, z1 = d0 + k * 1.0, float(ancho(d0)) * .93
                    o.append(cinta([(d1, -.1 + f * .05, g * z1), (d1 + sin(a) * L * .55, .05 + gol * L * .22 + f * .06, g * (z1 + cos(a) * L * .6)), (d1 + sin(a) * L, -.25 + gol * L * .55, g * (z1 + cos(a) * L))], .27 * (1 if f == 0 else .85), n, mat, 0.03, (-cos(a), 0, g * sin(a))))
    for f, (esc, mat) in enumerate(((1, MAR), (.72, AGUA), (.45, ESPUMA))):
        for j in range(15):
            k = j / 14 * 2 - 1
            L = (3.6 + 5.4 * sin(min(1, abs(k) * 1.25) * pi / 2) ** 1.4 - 1.6 * max(0, abs(k) - .8) * 5) * esc
            on = lambda q: .8 * sin(t * 2 * pi / CICLO - q * 3.2 - abs(k)) * q
            pts = [(float(K(48.6)) + .5 * f + q * L * (1 - .30 * abs(k) * q), .1 + .05 * f + on(q) + .9 * q * q * (1 - abs(k)), k * (.25 + 3.9 * q**1.2 * esc)) for q in (0, .25, .5, .75, 1)]
            o.append(cinta(pts, .40, n, mat, 0.05 + 0.1 * (f == 2), (0, 0.15, 1), .82))
            if f == 0:
                o.append(bola(pts[-1], (.20, .12, .17), n, ESPUMA, 0.1, .5, j))
    return o


# ------------------------------------------------------------------ el camino
class Sitio:
    """Acomoda el cuerpo sobre una línea de puntos (de la nariz a la cola) ya en el espacio de la cámara."""
    def __init__(self, pts, arriba):
        s = np.r_[0, np.linalg.norm(np.diff(pts, axis=0), axis=1).cumsum()]
        self.d = np.linspace(-4, LARGO + 9, 900)
        C = np.stack([np.interp(self.d, s, pts[:, k]) for k in range(3)], 1)
        # fuera de la línea sigue derecho
        for lado, q in ((self.d < 0, (pts[0], uni(pts[0] - pts[3]), -self.d)), (self.d > s[-1], (pts[-1], uni(pts[-1] - pts[-4]), self.d - s[-1]))):
            C[lado] = q[0] + q[1] * q[2][lado][:, None]
        for _ in range(3):
            C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4
        T = uni(np.gradient(C, axis=0))
        if callable(arriba):
            arriba = arriba(C)
        U = uni(arriba - T * (T * arriba).sum(-1, keepdims=True))
        for _ in range(40):
            U[1:-1] = (U[:-2] + U[1:-1] + U[2:]) / 3
        U = uni(U - T * (T * U).sum(1)[:, None])
        self.C, self.U, self.S = C, U, np.cross(U, T)

    def __call__(self, P):
        i = np.clip((P[..., 0] - self.d[0]) / (self.d[1] - self.d[0]), 0, len(self.d) - 1.001)
        j = i.astype(int); f = (i - j)[..., None]
        m = lambda A: A[j] * (1 - f) + A[j + 1] * f
        return m(self.C) + m(self.U) * P[..., 1:2] + m(self.S) * P[..., 2:3]


CICLO = 2.4


def yuma(pts, arriba, t, boca=0.1, w=520, h=290, foco=262, dist=13.0, cx=260, cy=145, det=1.0, mojado=None):
    e = Escena(w, h, foco, dist, cx, cy)
    S = Sitio(pts, np.array(arriba, float))

    def zoom(d, r=2.5):
        """Píxeles por unidad en ese tramo, o 0 si no se ve."""
        c = S(np.array([d, 0.5, 0.0]))
        q = dist - c[2]
        if q < -r:
            return 0
        k = foco / max(1.6, q)
        if q > r and (abs(c[0]) * k - w / 2 > r * k * 1.6 or abs(c[1]) * k - h / 2 > r * k * 1.6):
            return 0
        return min(k, 110)

    def pon(l, id=None):
        P, mat, tono = l
        e.malla(S(P), mat, tono, 0.0, doble=True, id=id)
    paso = 1.3
    for a in np.arange(4.4, LARGO - 0.01, paso):
        k = zoom(a + paso / 2)
        if not k:
            continue
        n = k * 1.55 * det
        b = min(LARGO, a + paso + 0.02)
        d, v = np.meshgrid(np.linspace(a, b, int((b - a) * n) + 2), np.linspace(-pi, pi, int(9.5 * n) + 2), indexing="ij")
        pon(piel(d, v, t), 100000)
        if a < 23:
            d, v = np.meshgrid(np.linspace(a, b, int((b - a) * n * 1.9) + 2), np.linspace(-1.35, 1.35, int(5.5 * n * 1.6) + 2), indexing="ij")
            P, mat, tono = sierra(d, v, t)
            e.malla(np.where((mat == -2)[..., None], np.array([0, 0, -900.0]), S(P)), mat, tono, 0.0, N=uni(np.cross(np.gradient(S(P), axis=0), np.gradient(S(P), axis=1))), doble=True, id=100001)
    nivel = lambda k: int(np.ceil(k * 1.25 * det / 12) * 12)
    for i, (d, _) in enumerate(OBJ):
        k = zoom(d)
        if k:
            for l in objeto(i, nivel(k)):
                pon(l)
    k = zoom(2.5, 4)
    if k:
        for l in cabeza(nivel(min(k, 130) * (1.7 if k > 30 else 1.15)), boca, t):
            pon(l)
    k = max(zoom(10, 5), zoom(30, 5), zoom(K(50), 6))
    if k:
        for l in aletas(nivel(k), t):
            pon(l)
    return e


def pinta(e, PAL=PAL, FINAS=FINAS):
    e.tapa()
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    som = e.sombras(LUZ, 0.08, 0.28)
    fina = np.isin(m, FINAS)
    nl = N @ LUZ
    dif = np.clip(nl, 0, 1) * (0.25 + 0.75 * som)
    dif = np.where(fina, np.maximum(dif, 0.18 + 0.6 * np.abs(nl) * (0.5 + 0.5 * som)), dif)
    fres = 1 - np.clip((N * ojo).sum(1), 0, 1)
    contra = np.clip(N @ CONTRA, 0, 1) * fres**1.5
    fr, de = e.bordes(0.5)
    lejos = np.clip((-e.z - 14) / 22, 0, 1)
    L = 0.10 + 0.60 * dif + 0.17 * (0.5 + 0.5 * N[:, 1]) + 0.50 * contra + e.tono * 0.55
    L = L + 0.10 * fr * (dif > 0.25) - 0.20 * de
    L = L * (1 - 0.40 * lejos) + 0.20 * lejos
    c = np.zeros((e.w * e.h, 3), np.uint8)
    for k in np.unique(m[m >= 0]):
        pal, g, b = PAL[int(k)]
        z = m == k
        c[z] = trama(pal, np.clip(L * g + b, 0, 0.995), e.w, e.h)[z]
    return c, m >= 0


def dibujo(**k):
    """Dibuja un cuadro. `agua` = (altura, inclinación): lo que queda bajo el agua no se ve y deja espuma en el corte."""
    agua = k.pop("agua", None)
    e = yuma(**k)
    c, m = pinta(e)
    if agua:
        y0, th = agua
        yw = e.P[:, 1] * cos(th) + e.P[:, 2] * sin(th)
        m = m & (yw > y0)
        Y, X = np.mgrid[: e.h, : e.w]
        es = m & (yw < y0 + 0.28 + 0.16 * np.sin(X.ravel() * 0.9 + Y.ravel() * 0.5 + k["t"] * 9))
        c[es] = trama(R("3cacd4 94e4f0 e4fcff ffffff"), 0.35 + 0.5 * (yw - y0), e.w, e.h)[es]
    return lienzo(c, m, e.w, e.h)


# ------------------------------------------------------------------ la secuencia, en tres tomas
def curva_larga(p, n=700):
    return suave(np.array(p, float), np.linspace(0, 1, n))


def camara(P, th, mueve):
    """Mundo (x, y arriba, z hacia el ojo) visto con la cámara inclinada th hacia abajo."""
    c, s = cos(th), sin(th)
    return np.stack([P[:, 0], P[:, 1] * c - P[:, 2] * s, P[:, 1] * s + P[:, 2] * c], 1) + np.array(mueve, float), np.array([0, c, s])


def riel(camino, cabeza_en, n=800):
    """El cuerpo pasa por donde pasó la cabeza."""
    s = np.r_[0, np.linalg.norm(np.diff(camino, axis=0), axis=1).cumsum()]
    q = cabeza_en - np.linspace(0, LARGO + 4, n)
    P = np.stack([np.interp(q, s, camino[:, k]) for k in range(3)], 1)
    atras = q < 0
    P[atras] = camino[0] + (camino[0] - camino[3]) / (np.linalg.norm(camino[0] - camino[3]) + 1e-9) * -q[atras][:, None]
    return P


SALTO = curva_larga([(-12, -9, -16), (-10, -4, -15), (-7.6, 4.0, -13.5), (-4.2, 5.0, -12), (-1.6, -4, -10.5), (0.2, -8, -9.5), (2.2, -3, -8), (4.4, 5.0, -6.6), (6.4, 4.0, -5.2), (7.0, -5, -4.0), (4.6, -8.5, -3.0), (1.4, -6, -2.4), (.2, -1, -2.2), (-.3, 3.0, -1.4), (-1.0, 3.6, .6), (-1.6, 2.7, 2.8)], 1200)
L_SALTO = np.linalg.norm(np.diff(SALTO, axis=0), axis=1).sum()
POSE = [(-8.4, 3.4, 7.2), (-7.0, 3.8, 6.4), (-5.0, 2.9, 5.4), (-1.8, .9, 5.2), (3.0, .1, 6.4), (8.4, 0, 5.6), (11.2, 0, 2.0), (9.0, 0, -1.8), (3.4, 0, -3.0), (-3.2, 0, -3.0), (-8.6, 0, -4.8), (-10.6, 0, -8.8), (-7.6, 0, -12.4), (-1.4, 0, -13.4), (5.0, 0, -13.2), (10.4, .2, -14.8), (13.2, .8, -18.4), (10.8, 1.6, -22.4), (5.6, 2.6, -24.0), (0, 3.8, -24.6)]
REVELA, FINAL = 3.0, 6.2
DURA = 7.8


def escena(s, det=1.0, **k):
    sv = lambda a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))
    o = dict(t=s, det=det)
    if s < REVELA:
        th = -0.14
        P = riel(SALTO, L_SALTO * np.interp(s, (0, 2.15, 2.6, 3.0), (0.12, 0.86, 0.97, 1.0)))
        P, up = camara(P, th, (0, 0, 0))
        o.update(pts=P, arriba=up + np.array([0, 0, .5]), boca=0.05 + 0.55 * sv(2.3, 2.8), agua=(-2.5, th))
    elif s < FINAL:
        u = (s - REVELA) / (FINAL - REVELA)
        q = np.linspace(0, LARGO + 4, 800)
        av = -7 + (LARGO + 15) * u
        x = 2.0 - (av - q) * 0.42 + 3.0 * np.sin(q * 0.22 + 0.4)
        z = -6 + (av - q) * 0.86
        P = np.stack([x, 0.5 * np.sin(q * 0.3 - s * 2), z], 1)
        P, up = camara(P, 0.62 - 0.16 * u, (0.5, -2.6, 2.4))
        o.update(pts=P, arriba=up, boca=0.4 * (1 - sv(3.0, 3.8)))
    else:
        g = 2 * pi * (s - DURA) / CICLO
        P = curva_larga(POSE, 800)
        q = np.linspace(0, LARGO + 4, 800)
        T = uni(np.gradient(P, axis=0)); S = uni(np.cross([0, 1, 0], T))
        am = np.clip(q / 9, 0.12, 1)
        P = P + S * (0.55 * am * np.sin(q * 0.42 - g))[:, None] + np.array([0, 1, 0]) * (0.32 * am * np.sin(q * 0.42 - g + 1.3))[:, None]
        P[:, 1] += 0.18 * np.sin(g) * np.clip(1 - q / 8, 0, 1)
        r = 1 - sv(FINAL, DURA)
        P, up = camara(P, 0.64 - 0.28 * r, (-.6 + 5.6 * r, -2.9 + 1.0 * r, -12.0 + 13.0 * r))
        o.update(pts=P, arriba=up, boca=0.10 + 0.05 * sin(g) + 0.45 * sv(6.9, 7.3) * (1 - sv(7.5, 7.8)))
    return {**o, **k}


if __name__ == "__main__":
    dibujo(**escena(float(sys.argv[1]) if len(sys.argv) > 1 else 8.0)).save("/tmp/b/y3.png")
