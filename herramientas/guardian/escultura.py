"""Esculturas para los peces eternos: mallas en 3D con perspectiva, luz y sombra propias, pintadas directo a tamaño real.

Nada se achica: cada píxel del dibujo final se calcula una sola vez y se reparte en pocos tonos con trama.
"""
import numpy as np
from PIL import Image

BAYER = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + 0.5) / 16 - 0.5


def R(s):
    return np.array([[int(h[i : i + 2], 16) for i in (0, 2, 4)] for h in s.split()], np.uint8)


def ruido(x, y, sem):
    def h(i, j):
        z = np.sin(i * 127.1 + j * 311.7 + sem * 74.7) * 43758.5453
        return z - np.floor(z)
    i, j = np.floor(x), np.floor(y)
    a, b = x - i, y - j
    a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b)
    return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b


def uni(v):
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)


def giro(yaw=0, pitch=0, roll=0):
    a, b, c = np.radians([yaw, pitch, roll])
    Y = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])
    Z = np.array([[np.cos(b), -np.sin(b), 0], [np.sin(b), np.cos(b), 0], [0, 0, 1]])
    X = np.array([[1, 0, 0], [0, np.cos(c), -np.sin(c)], [0, np.sin(c), np.cos(c)]])
    return Y @ Z @ X


def suave(pts, u):
    """Catmull-Rom por puntos de cualquier dimensión; u de 0 a 1."""
    p = np.asarray(pts, float)
    n = len(p) - 1
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    x = np.clip(np.asarray(u, float), 0, 1) * n
    i = np.minimum(x.astype(int), n - 1)
    t = (x - i)[..., None]
    a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
    return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)


class Escena:
    def __init__(self, w, h, foco, dist, cx, cy):
        self.w, self.h, self.f, self.d, self.cx, self.cy = w, h, foco, dist, cx, cy
        self.z = np.full(w * h, -1e9)
        self.N, self.P = np.zeros((w * h, 3)), np.zeros((w * h, 3))
        self.mat = np.full(w * h, -1)
        self.id = np.zeros(w * h, int)
        self.tono = np.zeros(w * h)
        self.extra = np.zeros(w * h)
        self.nube, self.n = [], 0

    def proy(self, P):
        e = self.f / (self.d - P[..., 2])
        return self.cx + P[..., 0] * e, self.cy - P[..., 1] * e

    def malla(self, P, mat, tono=0.0, extra=0.0, N=None, doble=False, sombra=True, id=None, alfa=None):
        """P: malla (a, b, 3) ya en su sitio. tono suma luz propia del material; extra viaja hasta el pintor."""
        self.n += 1
        if N is None:
            N = uni(np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1)))
        ojo = np.array([0, 0, self.d])
        if doble:
            N = np.where(((ojo - P) * N).sum(-1, keepdims=True) < 0, -N, N)
        s = P.shape[:2]
        x, y = self.proy(P)
        x, y, z = np.floor(x).astype(int).ravel(), np.floor(y).astype(int).ravel(), P[..., 2].ravel()
        # distancia real al ojo, para ordenar bien con perspectiva
        z = -np.linalg.norm(P.reshape(-1, 3) - ojo, axis=1)
        if sombra:
            self.nube.append(P.reshape(-1, 3)[:: max(1, P.shape[0] * P.shape[1] // 60000)])
        ok = np.flatnonzero((x >= 0) & (x < self.w) & (y >= 0) & (y < self.h) & (self.d - P[..., 2].ravel() > 0.3))
        if alfa is not None:
            # velo: la trama deja ver lo que hay detrás
            ok = ok[alfa.ravel()[ok] > BAYER[y[ok] % 4, x[ok] % 4]]
        k = y[ok] * self.w + x[ok]
        o = np.argsort(z[ok], kind="stable")
        ok, k = ok[o], k[o]
        gana = z[ok] > self.z[k]
        ok, k = ok[gana], k[gana]
        self.z[k] = z[ok]
        self.N[k], self.P[k] = N.reshape(-1, 3)[ok], P.reshape(-1, 3)[ok]
        self.tono[k] = np.broadcast_to(tono, s).ravel()[ok]
        self.extra[k] = np.broadcast_to(extra, s).ravel()[ok]
        self.mat[k] = np.broadcast_to(mat, s).ravel()[ok]
        self.id[k] = self.n if id is None else id
        return self.n

    def tapa(self, salto=0.35, veces=2):
        """Cierra los poros: un píxel hundido entre dos vecinos de adelante toma lo que ellos tienen."""
        for _ in range(veces):
            Z = self.z.reshape(self.h, self.w)
            for eje in (1, 0):
                a, b = np.roll(Z, 1, eje), np.roll(Z, -1, eje)
                hueco = np.flatnonzero((np.minimum(a, b) > Z + salto) & (np.minimum(a, b) > -1e8))
                de = hueco + (1 if eje else self.w)
                ok = de < self.w * self.h
                hueco, de = hueco[ok], de[ok]
                for A in (self.z, self.N, self.P, self.mat, self.id, self.tono, self.extra):
                    A[hueco] = A[de]

    def sombras(self, luz, paso=0.05, margen=0.16):
        """1 donde llega la luz, 0 donde otra parte la tapa."""
        luz = uni(np.array(luz, float))
        a = uni(np.cross(luz, [0.1, 1, 0.2])); b = np.cross(luz, a)
        C = np.concatenate(self.nube)
        q = np.stack([C @ a, C @ b], 1)
        m = q.min(0); n = np.ceil((q.max(0) - m) / paso).astype(int) + 3
        i = ((q - m) / paso).astype(int)
        D = np.full(n[0] * n[1], -1e9)
        np.maximum.at(D, i[:, 0] * n[1] + i[:, 1], C @ luz)
        v = np.flatnonzero(self.mat >= 0)
        j = np.clip(((np.stack([self.P[v] @ a, self.P[v] @ b], 1) - m) / paso).astype(int), 0, n - 1)
        r = np.ones(self.w * self.h)
        r[v] = (D[j[:, 0] * n[1] + j[:, 1]] - self.P[v] @ luz) < margen
        return r

    def bordes(self, salto=0.25):
        """(frente, detras): el filo de lo que está adelante y la línea de sombra que deja sobre lo de atrás."""
        Z, I = self.z.reshape(self.h, self.w), self.id.reshape(self.h, self.w)
        fr, de = np.zeros_like(Z, bool), np.zeros_like(Z, bool)
        for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            z2, i2 = np.roll(Z, (dy, dx), (0, 1)), np.roll(I, (dy, dx), (0, 1))
            de |= ((I != i2) & (z2 > Z + 0.004)) | (z2 > Z + salto)
            fr |= ((I != i2) & (z2 < Z - 0.004)) | (z2 < Z - salto)
        return fr.ravel(), de.ravel()


def trama(pal, q, w, h, s=0.85):
    """q en 0..1 reparte los tonos de la rampa con la trama de 4x4."""
    Y, X = np.mgrid[:h, :w]
    n = len(pal)
    return pal[np.clip((q * n + (BAYER[Y % 4, X % 4].ravel() - BAYER.mean()) * s).astype(int), 0, n - 1)]


def lienzo(c, m, w, h, borde="0a0820"):
    c, m = c.reshape(h, w, 3).astype(np.uint8), m.reshape(h, w)
    g = m.copy()
    g[1:] |= m[:-1]; g[:-1] |= m[1:]; g[:, 1:] |= m[:, :-1]; g[:, :-1] |= m[:, 1:]
    c[g & ~m] = R(borde)[0]
    return Image.fromarray(np.dstack([c, np.where(g, 255, 0).astype(np.uint8)]), "RGBA")
