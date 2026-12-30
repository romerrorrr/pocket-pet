"""Dibuja el teléfono del aviso de girar: assets/ui/girar_telefono.png, ocho cuadros de 88 px en fila.

Cada cuadro se dibuja otra vez en su ángulo sobre la cuadrícula real: no se rota ni se achica ningún dibujo.
0 parado · 1 a 5 girando · 6 y 7 acostado, con el cuartito prendido y el corazón latiendo.
"""
from math import cos, hypot, radians, sin
from pathlib import Path

from PIL import Image, ImageColor

RAIZ = Path(__file__).resolve().parents[2]
C = 88
TINTA, SOMBRA = "#161416", "#d8ccb6"
CUERPO, BRILLO, OSCURO = "#e88ea0", "#f7bcc4", "#ba4e68"
APAGADA, APAGADA2 = "#4b4260", "#5b5174"
PARED, PARED2, ZOCALO, PISO, PISO2 = "#f6d9a8", "#efca90", "#a8623f", "#c98a55", "#b47747"
MARCO, CIELO, CIELO2, SOL = "#7d4630", "#9fd3de", "#c4e6e4", "#fff3cf"
ROJO, ROJO2, CREMA = "#de4a5f", "#f58a94", "#fff6e2"
FLECHA, FLECHA2 = "#ba4e68", "#e88ea0"
LARGO, ANCHO = 34, 18  # medias medidas del teléfono

CORAZON = [".##.##.", "#o#####", "#######", ".#####.", "..###..", "...#..."]
CORAZON_GRANDE = [".###.###.", "#oo######", "#o#######", "#########", ".#######.", "..#####..", "...###...", "....#...."]


def rect(im, x0, y0, x1, y1, color):
    im.paste(color, (x0, y0, x1 + 1, y1 + 1))


def dibujito(im, filas, x, y, tonos):
    for j, fila in enumerate(filas):
        for i, t in enumerate(fila):
            if t in tonos:
                rect(im, x + i, y + j, x + i, y + j, tonos[t])


def dentro(x, y, largo, ancho, radio):
    dx, dy = max(0, abs(x) - (ancho - radio)), max(0, abs(y) - (largo - radio))
    return abs(x) <= ancho and abs(y) <= largo and hypot(dx, dy) <= radio + .2


def flechas(im):
    """Dos flechas curvas en las esquinas, en el sentido en que se gira."""
    c = (C - 1) / 2
    for lado in (1, -1):
        for y in range(C):
            for x in range(C):
                vx, vy = (x - c) * lado, (y - c) * lado
                r = hypot(vx, vy)
                # Arriba a la izquierda (y abajo a la derecha, dada la vuelta).
                if 43 <= r <= 45.6 and vx < -19 and vy < -23:
                    im.putpixel((x, y), ImageColor.getrgb(FLECHA2 if r > 44.6 else FLECHA) + (255,))
        for j in range(6):  # punta, hacia abajo
            for i in range(-5 + j, 6 - j):
                x, y = 7 + i, 20 + j
                if lado < 0:
                    x, y = C - 1 - x, C - 1 - y
                if 0 <= x < C and 0 <= y < C:
                    im.putpixel((x, y), ImageColor.getrgb(FLECHA) + (255,))


def telefono(angulo, con_flechas=True):
    im = Image.new("RGBA", (C, C))
    if con_flechas:
        flechas(im)
    c, a = (C - 1) / 2, radians(angulo)
    local = lambda x, y: ((x - c) * cos(a) - (y - c) * sin(a), (x - c) * sin(a) + (y - c) * cos(a))
    cuerpo = {(x, y) for y in range(C) for x in range(C) if dentro(*local(x, y), LARGO, ANCHO, 5)}
    vidrio = {(x, y) for y in range(C) for x in range(C) if dentro(*local(x, y), LARGO - 7, ANCHO - 4, 1)}
    borde = lambda s: {(x, y) for x, y in s if {(x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)} - s}
    for x, y in cuerpo:  # sombra dura
        if y + 3 < C and x + 2 < C:
            im.paste(SOMBRA, (x + 2, y + 3, x + 3, y + 4))
    orilla, orilla_vidrio = borde(cuerpo), borde(vidrio)
    interior = cuerpo - orilla
    for x, y in cuerpo:
        luz = (x, y - 1) in orilla or (x - 1, y) in orilla
        som = (x, y + 1) in orilla or (x + 1, y) in orilla
        im.paste(TINTA if (x, y) in orilla else BRILLO if luz else OSCURO if som else CUERPO, (x, y, x + 1, y + 1))
    for x, y in vidrio:
        u, v = local(x, y)
        reflejo = (x, y) not in orilla_vidrio and -6 < u + v * .5 < 0
        im.paste(TINTA if (x, y) in orilla_vidrio else APAGADA2 if reflejo else APAGADA, (x, y, x + 1, y + 1))
    for x, y in interior:  # parlante y botón
        u, v = local(x, y)
        if abs(u) <= 3.1 and abs(v + LARGO - 4) <= .7 or hypot(u, v - LARGO + 3.6) <= 1.3:
            im.paste(OSCURO, (x, y, x + 1, y + 1))
    return im


def acostado(latido):
    im = telefono(90, con_flechas=False)
    x0, y0, x1, y1 = 18, 31, 69, 56  # por dentro del borde del vidrio
    rect(im, x0, y0, x1, y1, PARED)
    for x in range(x0 + 2, x1, 6):
        rect(im, x, y0, x, y1 - 9, PARED2)
    rect(im, x0, y1 - 8, x1, y1 - 7, ZOCALO)
    rect(im, x0, y1 - 6, x1, y1, PISO)
    for x, y in [(20, 0), (33, 0), (46, 0), (60, 0), (27, 3), (40, 3), (53, 3), (66, 3)]:
        rect(im, x, y1 - 5 + y, min(x1, x + 6), y1 - 5 + y, PISO2)
    rect(im, 22, 34, 34, 45, MARCO)
    rect(im, 23, 35, 33, 44, CIELO)
    rect(im, 23, 41, 33, 44, CIELO2)
    rect(im, 29, 36, 31, 38, SOL)
    rect(im, 28, 35, 28, 44, MARCO)
    rect(im, 21, 46, 35, 46, MARCO)
    # Lámpara de pie
    rect(im, 61, 39, 61, 51, MARCO)
    rect(im, 59, 52, 63, 52, MARCO)
    rect(im, 59, 35, 63, 36, "#fff0b8")
    rect(im, 58, 37, 64, 39, "#ffd97a")
    # Tapete
    rect(im, 38, 53, 54, 54, ROJO)
    rect(im, 40, 53, 52, 53, CREMA)
    if latido:
        dibujito(im, CORAZON_GRANDE, 42, 37, {"#": ROJO, "o": ROJO2})
    else:
        dibujito(im, CORAZON, 43, 38, {"#": ROJO, "o": ROJO2})
    return im


if __name__ == "__main__":
    cuadros = [telefono(a) for a in (0, 15, 33, 51, 69, 84)] + [acostado(False), acostado(True)]
    hoja = Image.new("RGBA", (C * len(cuadros), C))
    for i, q in enumerate(cuadros):
        hoja.paste(q, (i * C, 0))
    hoja.save(RAIZ / "assets/ui/girar_telefono.png", optimize=True)
