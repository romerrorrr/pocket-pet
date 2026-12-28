"""Pone mangas y manos a una prenda de Baozi de pie.

Los brazos de Baozi cuelgan pegados al cuerpo: la línea que los separa está en x 40 y en x 53, y las manos llegan a
y 60. La prenda se sombrea en esas líneas, el puño cierra la manga y debajo se deja ver la mano.

Uso, una sola vez por prenda: python3 herramientas/arte/mangas.py <id> <última fila de la manga> <puño arriba> <puño abajo>
Por ejemplo: python3 herramientas/arte/mangas.py sueter 55 faeed6 d37388
Después: python3 herramientas/cuartos/actualizar_sw.py
"""

import sys
from pathlib import Path

from PIL import Image

TIENDA = Path(__file__).resolve().parents[2] / "assets" / "tienda"
IZQUIERDA, DERECHA = range(30, 40), range(54, 66)
MANO = 60


def _tono(c, k=1.0):
    if isinstance(c, str):
        c = tuple(int(c[i : i + 2], 16) for i in (0, 2, 4))
    return (*(int(v * k) for v in c[:3]), 255)


def mangas(prenda, fin, puno, desde=46):
    """fin: última fila de la manga. puno: los dos colores de sus dos últimas filas."""
    im = prenda.copy()
    p, o = im.load(), prenda.load()
    abajo = max(y for y in range(96) if o[46, y][3])
    for y in range(desde, min(abajo, MANO + 1) + 1):
        for x, dentro in ((40, 41), (53, 52)):
            if o[x, y][3]:
                p[x, y] = _tono(o[x, y], 0.62)
            if o[dentro, y][3]:
                p[dentro, y] = _tono(o[dentro, y], 0.86)
    for lado, luz in ((IZQUIERDA, 1), (DERECHA, 0.84)):
        orilla = min if lado is IZQUIERDA else max
        for y, c in zip((fin - 1, fin), puno):
            tela = [x for x in lado if o[x, y][3]]
            for x in tela:
                if x != orilla(tela):
                    p[x, y] = _tono(_tono(c), luz)
        for x in lado:
            if o[x, fin][3]:
                p[x, fin + 1] = _tono(puno[1], 0.4)
            for y in range(fin + 2, MANO + 1):
                p[x, y] = (0, 0, 0, 0)
    return im


if __name__ == "__main__":
    prenda, fin, *puno = sys.argv[1:]
    archivo = TIENDA / f"acc_{prenda}.png"
    mangas(Image.open(archivo).convert("RGBA"), int(fin), puno).save(archivo)
