"""Barro: esculturas de una sola pieza para los eternos con piel. Los bultos se funden unos con otros, así que un hombro o
una mejilla no dejan costura. El motor está en barro.c y se compila solo la primera vez (hace falta gcc o cc)."""
import ctypes
import hashlib
import os
import subprocess
import tempfile
from pathlib import Path

import numpy as np

from escultura import uni

F = Path(__file__).with_name("barro.c")


def motor():
    so = Path(tempfile.gettempdir()) / f"barro_{hashlib.md5(F.read_bytes()).hexdigest()[:10]}.so"
    if not so.exists():
        t = so.with_suffix(f".{os.getpid()}")
        subprocess.run(["cc", "-O3", "-ffast-math", "-march=native", "-shared", "-fPIC", "-o", str(t), str(F), "-lm"], check=True)
        t.replace(so)
    return ctypes.CDLL(str(so))


C = motor()
D, I = np.ctypeslib.ndpointer(float, flags="C"), np.ctypeslib.ndpointer(np.int32, flags="C")
d, i = ctypes.c_double, ctypes.c_int
C.mira.argtypes = [D, i, i, i, d, d, d, D, D, D, D, D, I, D]
C.sombra.argtypes = [D, i, D, i, D, D]


def marco(x, y=(0, 1, 0)):
    """Filas: el eje x del bulto, y el que quede más cerca de `y`, y el tercero."""
    x = uni(np.array(x, float))
    y = np.array(y, float) + np.array([1e-6, 0, 2e-6])
    y = uni(y - x * (x @ y))
    return np.array([x, y, np.cross(x, y)])


class Figura:
    def __init__(self):
        self.b = []

    def huevo(self, c, r, k=.1, ejes=None, g=0, s=1):
        self.b.append([0, s, k, *c, *(np.eye(3) if ejes is None else ejes).ravel(), *r, 0, g, 0])

    def cono(self, a, b, ra, rb, k=.1, plano=1.0, arriba=(0, 1, 0), g=0, s=1):
        """plano < 1 lo aplasta de lado (en la dirección que no es ni el largo ni `arriba`)."""
        a, b = np.array(a, float), np.array(b, float)
        self.b.append([1, s, k, *a, *marco(b - a, arriba).ravel(), np.linalg.norm(b - a), ra, rb, plano, g, 0])

    def mueve(self, desde, M, t):
        """Gira y corre todos los bultos agregados desde `desde`."""
        for b in self.b[desde:]:
            b[3:6] = M @ np.array(b[3:6]) + t
            b[6:15] = (np.array(b[6:15]).reshape(3, 3) @ M.T).ravel()

    def mira(self, e, G, T):
        """Pinta la figura en una Escena. Devuelve (índices, posición en la figura, oclusión, grupo)."""
        A = np.array(self.b, float)
        n = e.w * e.h
        P, N, Z, g, ao = np.zeros((n, 3)), np.zeros((n, 3)), np.zeros(n), np.zeros(n, np.int32), np.zeros(n)
        ojo = G.T @ (np.array([0, 0, e.d]) - T)
        C.mira(A, len(A), e.w, e.h, e.f, e.cx, e.cy, ojo.copy(), np.ascontiguousarray(G.T.T, float), P, N, Z, g, ao)
        v = np.flatnonzero(g >= 0)
        v = v[-Z[v] > e.z[v]]
        e.z[v], e.P[v], e.N[v] = -Z[v], P[v] @ G.T + T, N[v] @ G.T
        return v, P[v], ao[v], g[v]

    def sombra(self, P, luz):
        A, S = np.array(self.b, float), np.ones(len(P))
        C.sombra(A, len(A), np.ascontiguousarray(P, float), len(P), np.ascontiguousarray(luz, float), S)
        return S
