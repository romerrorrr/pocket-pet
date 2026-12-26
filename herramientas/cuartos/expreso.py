"""Objetos del Firefly Express: caoba, verde botella, rojo vagón y latón.

La nevera es el ejemplo de un objeto que cambia de forma: aquí es una mini nevera con cubierta de madera,
samovar y un vaso con portavasos de latón. Su caja está en js/pieza.js, CUARTOS.expreso.objetos."""

import math

from lib import Lienzo, trama

X, V0, V1, V2, V3 = "30272c", "18383e", "265054", "356962", "497873"
L0, L1, L2, L3 = "8a5a34", "c88d4f", "e7af59", "ffe7b1"
M0, M1, M2 = "4a2a28", "623a32", "96553c"
R0, R1, R2 = "81353a", "a64543", "cf7054"
P0, P1, P2 = "dac395", "f3e3bd", "fff6dc"


def samovar(l, x, y):
    """Mide 15 de ancho y 20 de alto."""
    filas = (
        (6, 3), (5, 5), (6, 3), (4, 7), (3, 9), (2, 11), (2, 11), (2, 11), (2, 11), (2, 11),
        (3, 9), (3, 9), (4, 7), (5, 5), (6, 3), (5, 5), (3, 9), (2, 11),
    )
    for j, (a, w) in enumerate(filas):
        l.rect(x + a - 1, y + j, w + 2, 1, X)
    l.rect(x + 6, y - 1, 3, 1, X)
    l.rect(x + 2, y + 18, 11, 1, X)
    for j, (a, w) in enumerate(filas):
        for i in range(w):
            t = i / w + (trama(x + i, y + j) - 0.5) * 0.12
            l.punto(x + a + i, y + j, L3 if 0.15 < t < 0.32 and w > 6 else L2 if t < 0.5 else L1 if t < 0.8 else L0)
    for j in (5, 10, 16):
        l.rect(x + filas[j][0], y + j, filas[j][1], 1, L0 if j != 16 else L1)
    for q in (0, 14):
        l.rect(x + q - (q == 0), y + 6, 2, 4, X)
        l.punto(x + q, y + 7, L2)
        l.punto(x + q, y + 8, L1)
    l.rect(x + 7, y + 12, 1, 3, X)
    l.rect(x + 6, y + 12, 3, 1, X)
    l.punto(x + 7, y + 12, "a64543")


def vaso(l, x, y):
    l.rect(x, y, 7, 9, X)
    l.rect(x + 1, y, 5, 1, "d9ecec")
    l.rect(x + 1, y + 1, 5, 3, "b4562f")
    l.rect(x + 1, y + 1, 1, 3, "e08a4a")
    l.rect(x + 1, y + 4, 5, 4, L1)
    l.rect(x + 1, y + 4, 1, 4, L3)
    l.rect(x + 2, y + 5, 1, 1, L0)
    l.rect(x + 4, y + 6, 1, 1, L0)
    l.rect(x + 7, y + 4, 2, 1, X)
    l.rect(x + 8, y + 4, 1, 4, X)
    l.rect(x + 7, y + 7, 1, 1, X)


def mini_nevera():
    l = Lienzo(30, 63)
    samovar(l, 2, 1)
    vaso(l, 19, 11)
    # cubierta de madera
    l.rect(0, 20, 30, 5, X)
    l.rect(1, 21, 28, 1, L1)
    l.rect(1, 22, 28, 1, M2)
    l.rect(1, 23, 28, 1, M1)
    # cuerpo
    l.rect(1, 25, 28, 34, X)
    l.rect(2, 26, 26, 32, V2)
    l.rect(2, 26, 26, 1, V3)
    l.rect(2, 26, 1, 31, V3)
    l.rect(26, 27, 2, 31, V1)
    l.rect(2, 57, 26, 1, V0)
    l.rect(2, 55, 24, 1, L1)
    # placa, manija y bisagras de latón, como los demás objetos del vagón
    l.rect(11, 29, 11, 5, X)
    l.rect(12, 30, 9, 3, L3)
    l.rect(14, 31, 5, 1, M1)
    l.rect(4, 34, 5, 11, X)
    l.rect(5, 35, 3, 9, L2)
    l.rect(5, 35, 1, 9, L3)
    l.rect(7, 41, 1, 3, L1)
    for y in (29, 48):
        l.rect(26, y, 3, 5, X)
        l.rect(27, y + 1, 1, 3, L2)
    # rosa de los vientos
    for j in range(-6, 7):
        for i in range(-6, 7):
            d = i * i + j * j
            if d <= 38:
                l.punto(16 + i, 44 + j, L1 if 22 <= d <= 34 else V1 if d > 34 else V0)
    l.rect(16, 40, 1, 9, L2)
    l.rect(12, 44, 9, 1, L2)
    l.rect(15, 43, 3, 3, L3)
    # patas
    for x in (3, 22):
        l.rect(x, 58, 5, 4, X)
        l.rect(x + 1, 59, 3, 2, L1)
    return l


def marco(l, w, h):
    """Marco de caoba con filete de latón."""
    l.rect(0, 0, w, h, X)
    l.rect(1, 1, w - 2, h - 2, M1)
    l.rect(1, 1, w - 2, 1, M2)
    l.rect(1, 1, 1, h - 2, M2)


def farol(prendido):
    """Lámpara de compartimento: pantalla roja plisada con flecos y brazo de latón."""
    l = Lienzo(21, 41)
    l.rect(9, 0, 3, 13, X)
    l.rect(10, 0, 1, 13, L2)
    l.rect(7, 11, 7, 3, X)
    l.rect(8, 12, 5, 1, L2)
    for j in range(13):
        a = 5 + j * 4 // 12
        l.rect(10 - a, 14 + j, a * 2 + 1, 1, X)
        for i in range(-a + 1, a):
            claro = (i + 12) % 4 == 1
            t = ("f08a5a", "e0644a") if prendido else (R2, R1)
            l.punto(10 + i, 14 + j, t[0] if claro else R0 if (i + 12) % 4 == 3 else t[1])
    l.rect(6, 13, 9, 1, X)
    l.rect(1, 26, 19, 1, X)
    l.rect(2, 26, 17, 1, L2)
    for x in range(1, 20):
        l.rect(x, 27, 1, 3 if x % 2 else 2, L1 if x % 2 else L3)
    l.rect(8, 27, 5, 5, X)
    l.rect(9, 27, 3, 4, "fff2c4" if prendido else P0)
    l.rect(9, 32, 3, 1, X)
    l.rect(10, 33, 1, 4, L1)
    l.disco(10, 38, 1, L2)
    return l


def reloj():
    """Reloj de estación. La app pinta las manecillas."""
    l = Lienzo(21, 21)
    l.disco(10, 10, 10, X)
    l.disco(10, 10, 9, L1)
    for j in range(-9, 10):
        for i in range(-9, 10):
            if 64 < i * i + j * j <= 81 and i + j < -3:
                l.punto(10 + i, 10 + j, L3 if i + j < -10 else L2)
    l.disco(10, 10, 7.6, X)
    l.disco(10, 10, 7, P2)
    for k in range(12):
        a = k * math.pi / 6
        l.punto(round(10 + 6 * math.cos(a)), round(10 + 6 * math.sin(a)), R1 if k % 3 == 0 else M1)
    l.punto(10, 10, R1)
    return l


def botiquin():
    """Gabinete verde con cruz roja y cerrojo de latón."""
    l = Lienzo(26, 22)
    marco(l, 26, 22)
    l.rect(3, 3, 20, 16, X)
    l.rect(4, 4, 18, 14, V2)
    l.rect(4, 4, 18, 1, V3)
    l.rect(4, 4, 1, 14, V3)
    l.rect(4, 17, 18, 1, V1)
    l.rect(8, 6, 10, 10, X)
    l.rect(9, 7, 8, 8, P1)
    l.rect(12, 8, 2, 6, R1)
    l.rect(10, 10, 6, 2, R1)
    l.rect(20, 9, 3, 4, X)
    l.rect(21, 10, 1, 2, L2)
    for x, y in ((1, 1), (24, 1), (1, 20), (24, 20)):
        l.punto(x, y, L2)
    return l


def calendario():
    """Boletero de tren: la app escribe el número del día en la hoja."""
    l = Lienzo(17, 25)
    l.rect(5, 0, 7, 4, X)
    l.rect(6, 1, 5, 2, L2)
    l.rect(1, 3, 15, 22, X)
    l.rect(2, 4, 13, 5, V2)
    l.rect(2, 4, 13, 1, V3)
    l.punto(4, 6, L2)
    l.punto(12, 6, L2)
    l.rect(6, 6, 5, 1, L3)
    l.rect(2, 9, 13, 1, L1)
    l.rect(2, 10, 13, 13, P2)
    l.rect(13, 10, 2, 13, P1)
    l.rect(2, 21, 13, 2, P0)
    l.rect(5, 19, 7, 1, R1)
    for y in range(11, 21, 3):
        l.punto(2, y, P0)
    return l


def camara():
    """Cámara de fuelle, forrada en cuero."""
    l = Lienzo(19, 15)
    l.rect(5, 0, 9, 4, X)
    l.rect(6, 1, 7, 2, L1)
    l.rect(6, 1, 7, 1, L2)
    l.rect(0, 3, 19, 12, X)
    l.rect(1, 4, 17, 10, M2)
    l.rect(1, 4, 17, 2, L2)
    l.rect(1, 4, 17, 1, L3)
    l.rect(1, 13, 17, 1, M1)
    l.disco(9, 9, 4, X)
    l.disco(9, 9, 3, L1)
    l.disco(9, 9, 2, X)
    l.disco(9, 9, 1, V2)
    l.punto(8, 8, "ffffff")
    l.rect(15, 5, 2, 1, R1)
    return l


def radio(prendida):
    """Tocadiscos de maleta."""
    l = Lienzo(31, 10)
    l.rect(0, 4, 31, 6, X)
    l.rect(1, 5, 29, 4, V2)
    l.rect(1, 5, 29, 1, V3)
    l.rect(1, 8, 29, 1, V1)
    for x in (2, 27):
        l.rect(x, 5, 2, 4, L1)
        l.punto(x, 5, L3)
    l.rect(2, 1, 19, 4, X)
    l.rect(4, 0, 15, 1, X)
    l.rect(5, 1, 6, 1, "50464a")
    l.rect(9, 2, 5, 1, R1)
    l.punto(11, 2, L3)
    l.rect(24, 0, 4, 2, X)
    l.rect(25, 1, 2, 5, L2)
    l.rect(20, 3, 6, 1, X)
    l.rect(20, 2, 5, 1, L3)
    l.rect(14, 7, 5, 1, L1)
    l.punto(22, 7, "ffe7b1" if prendida else X)
    return l


def corcho():
    """Mapa de la ruta. Los pines los pinta la app sobre el centro, así que el lago queda en su sitio."""
    l = Lienzo(63, 53)
    marco(l, 63, 53)
    l.rect(3, 3, 57, 47, X)
    l.rect(4, 4, 55, 45, V2)
    l.rect(4, 4, 55, 1, V3)
    l.rect(6, 6, 51, 41, L1)
    l.rect(7, 7, 49, 39, P1)
    for x in range(12, 56, 11):
        l.rect(x, 7, 1, 39, P0)
    for y in range(13, 46, 9):
        l.rect(7, y, 49, 1, P0)
    for j in range(-17, 18):
        for i in range(-15, 16):
            d = (i / 14.5) ** 2 + (j / 17) ** 2 + 0.1 * math.sin(i * 0.9) * math.cos(j * 0.6)
            if d <= 1:
                l.punto(24 + i, 26 + j, "4d8587" if d > 0.86 else "8fc0b8" if j % 5 == 0 and (i + j) % 9 < 3 and d < 0.7 else "6ba3a0")
    l.rect(17, 14, 1, 25, L3)
    l.linea([(25, 13), (30, 16), (36, 18)], L3, 1)
    l.disco(27, 33, 1.2, "7f9a5a")
    # vía del tren con sus estaciones
    via = [(42, 44), (42, 36), (47, 31), (47, 20), (52, 14)]
    l.linea(via, R1, 1)
    for x, y in via[1:]:
        l.rect(x - 1, y - 1, 3, 3, X)
        l.punto(x, y, P2)
    for x, y in ((4, 4), (58, 4), (4, 48), (58, 48)):
        l.punto(x, y, L2)
    return l


def objetos():
    return {
        "heladera": mini_nevera(),
        "farol": farol(True),
        "farol_apagado": farol(False),
        "reloj": reloj(),
        "botiquin": botiquin(),
        "calendario": calendario(),
        "camara": camara(),
        "radio": radio(True),
        "radio_apagada": radio(False),
        "corcho": corcho(),
    }


if __name__ == "__main__":
    for nombre, dibujo in objetos().items():
        dibujo.guardar(f"pieza/expreso/{nombre}.png")
