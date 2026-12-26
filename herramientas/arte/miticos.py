"""Las seis criaturas míticas de la pesca, en pixel art a tamaño real (unos 120 px de alto).

    python3 herramientas/arte/miticos.py [dragon_jade] [mohan] ...

Escribe en assets/pesca:
- mitico_<id>.png y celestial_<id>.png: en grande, para su aparición y su página del libro de peces.
- pez_<id>.png: la misma criatura vuelta a dibujar más chica, para el libro, la pelea y los trofeos del cuarto.
- celestial_bai_suzhen_pintura.png (con luna y nubes), _orden.png (por dónde corre el brillo, de la cola a la
  cabeza) y _cerca.png (la misma pintura dibujada al triple, para los acercamientos).
- celestial_nudo.png y celestial_orbe.png.
"""

import math
import random
import sys

from PIL import Image

from formas import Escalado, Lienzo, color, curva, elipse, letras, poli, trama, tubo

ORO = ("7a4a16", "b87a22", "e2ac3c", "f8dc7c")
HUESO = ("5a4632", "9c8262", "cdb48c", "f0e2bc")


def espinas(l, pts, lado, cada, alto, c, borde, desde=0.0, hasta=1.0):
    """Cresta: puntas a un lado de un cuerpo hecho con tubo()."""
    q = getattr(l, "k", 1)
    cada = max(4 / q, cada)
    k = curva(pts)
    s, ult = 0.0, -99.0
    total = sum(math.hypot(*(k[i + 1][:2] - k[i][:2])) for i in range(len(k) - 1))
    for i in range(1, len(k) - 1):
        d = k[i + 1][:2] - k[i - 1][:2]
        s += math.hypot(*(k[i][:2] - k[i - 1][:2]))
        if s - ult < cada or not desde <= s / total <= hasta:
            continue
        ult = s
        t = d / max(1e-6, math.hypot(*d))
        n = (-t[1] * lado, t[0] * lado)
        x, y, r = k[i]
        a = alto * min(1, r / 7)
        base = (x + n[0] * (r - 1.5), y + n[1] * (r - 1.5))
        punta = (x + n[0] * (r + a) + t[0] * a * 0.7, y + n[1] * (r + a) + t[1] * a * 0.7)
        w = cada * 0.55
        poli(l, [(base[0] - t[0] * w, base[1] - t[1] * w), punta, (base[0] + t[0] * w, base[1] + t[1] * w)], c, borde)


def ondas(l, cx, y, rx, c="bfe6ea", c2="7db9c9"):
    """Anillo de agua alrededor de una pata."""
    for x in range(round(cx - rx), round(cx + rx) + 1):
        b = math.sqrt(max(0, 1 - ((x - cx) / rx) ** 2)) * rx * 0.24
        l.punto(x, round(y + b), c if x < cx + rx * 0.4 else c2)
        if abs(x - cx) > rx * 0.55:
            l.punto(x, round(y - b), c2)


def recorte(l, borde="1a100c"):
    """Recorta al dibujo, con su contorno de 1 px."""
    m = Lienzo(l.w + 4, l.h + 4)
    m.pegar(l, 2, 2)
    m.contorno(borde)
    m._usar(m.img.crop(m.img.getbbox()))
    return m


# ---------------------------------------------------------------- dragón de jade

JADE = ("173b2c", "27634a", "3f8f5f", "68b878", "a5dc98")
VIENTRE = ("8d6a34", "c79f56", "ecd08a", "faedbc")


def escamas(rampa, panza=None, lado=1, corte=0.38, paso=4):
    def dibujo(u, v, s, tono):
        if panza and v * lado > corte:
            return panza[0] if v * lado < corte + 0.12 else panza[1] if int(s) % paso == 0 else panza[min(3, 2 + (tono > 1))]
        fila = int((v + 1) * 4.5)
        if (s + (fila % 2) * paso / 2) % paso < 1:
            return rampa[max(0, tono)]
        return None

    return dibujo


def garra(l, x, y, giro, rampa, c="f4e6b8"):
    """Mano de dragón: palma y cuatro dedos con uña. giro es hacia dónde apunta, en grados."""
    for d in (-58, -20, 18, 150):
        a = math.radians(giro + d)
        n = 6 if d != 150 else 4
        fx, fy = x + math.cos(a) * n, y + math.sin(a) * n
        tubo(l, [(x, y, 2.2), (fx, fy, 1.5)], rampa, recta=True)
        l.linea([(fx + math.cos(a) * 1, fy + math.sin(a) * 1), (fx + math.cos(a) * 3.4, fy + math.sin(a) * 3.4 + 1)], c)
    elipse(l, x, y, 3.4, 3.2, rampa)


def dragon_jade(k=1.0):
    l = Escalado(128, 126, k)
    cuerpo = [(42, 44, 8), (52, 24, 9.5), (74, 16, 11), (93, 32, 12), (84, 54, 12.5), (54, 66, 12.5), (27, 82, 12), (34, 105, 11.5), (62, 112, 10), (88, 104, 7.5), (103, 88, 5), (102, 72, 2.4)]
    # Patas de atrás, detrás del cuerpo
    tubo(l, [(88, 46, 6), (103, 54, 5), (108, 64, 3.6)], JADE)
    garra(l, 110, 68, 70, JADE)
    tubo(l, [(40, 100, 5), (52, 92, 4.6), (62, 90, 3.4)], JADE)
    garra(l, 66, 89, 0, JADE)
    # Penacho de la cola
    for dx, dy, r in ((-8, -10, 2.4), (-1, -14, 2.8), (7, -10, 2.4), (10, -3, 2)):
        tubo(l, [(102, 73, 2.4), (102 + dx * 0.6, 73 + dy * 0.6, r), (102 + dx, 73 + dy, 0.6)], ORO, suave=0.1)
    espinas(l, cuerpo, -1, 6, 7, "f2c65a", "c58a2a", 0.03, 0.97)
    tubo(l, cuerpo, JADE, escamas(JADE, VIENTRE, 1), suave=0.12)
    # Melena
    r = random.Random(3)
    for i, a in enumerate(range(-100, 100, 14)):
        q = math.radians(a)
        n = 17 + r.random() * 6
        x, y = 38, 45
        tubo(l, [(x, y, 4), (x + math.cos(q) * n * 0.6, y + math.sin(q) * n * 0.55, 3), (x + math.cos(q) * n + 2, y + math.sin(q) * n - 3, 0.6)], ("3b7a4c", "6fb46a", "b0da84", "dcf0a8") if i % 2 else ("8a3a24", "c85a34", "ea8c4c", "f8bc74"), suave=0.1)
    # Cuernos
    for dx in (0, 11):
        tubo(l, [(32 + dx, 36, 2.8), (34 + dx, 25, 2.5), (40 + dx, 15, 1.9), (39 + dx, 6, 0.9)], ORO)
        tubo(l, [(37 + dx, 20, 1.8), (45 + dx, 15, 1.5), (48 + dx, 9, 0.7)], ORO)
    # Cabeza
    tubo(l, [(33, 56, 4.4), (22, 60, 4), (12, 60, 2.6)], JADE)
    tubo(l, [(33, 55, 2.6), (22, 57.6, 2.4), (13, 58, 1.4)], ("5c1f22", "8d2f30", "8d2f30"), borde=False)
    elipse(l, 33, 45, 13, 11, JADE)
    tubo(l, [(30, 48, 8), (20, 51, 6.6), (10, 51, 5.6)], JADE)
    for x, y in ((9, 56), (14, 57), (19, 57), (24, 57)):
        l.rect(x, y, 2, 2, "fdf6dc")
        l.punto(x, y + 2, "fdf6dc")
    elipse(l, 9, 47.5, 4.4, 3.2, JADE)
    l.rect(7, 47, 2, 2, JADE[0])
    l.linea([(12, 47), (22, 45)], JADE[4])
    l.linea([(26, 43), (33, 40)], JADE[0])
    l.linea([(25, 41), (34, 38)], "f8dc7c", 2)
    l.rect(26, 43, 6, 4, JADE[0])
    l.rect(27, 43, 4, 3, "f8dc7c")
    l.rect(28, 43, 2, 3, "c22f2a")
    l.punto(28, 43, "fff6dc")
    elipse(l, 38, 53, 5, 4, ("3b7a4c", "6fb46a", "b0da84", "dcf0a8"))
    # Barba y bigotes
    for x, n in ((15, 9), (19, 12), (24, 11), (29, 9)):
        tubo(l, [(x, 62, 2), (x + 1, 62 + n * 0.6, 1.5), (x + 4, 62 + n, 0.5)], ("27634a", "8cc873", "dcf0a8"), suave=0)
    for p in ([(8, 50), (2, 44), (5, 34), (13, 31), (15, 36)], [(11, 54), (3, 60), (2, 71), (9, 76), (14, 71)]):
        q = [(round(a), round(b)) for a, b in curva(p)]
        l.linea([(a, b + 1) for a, b in q], "8a5a1c")
        l.linea(q, "f8dc7c")
    # Pata de adelante con la perla
    tubo(l, [(78, 66, 6), (68, 80, 5), (79, 88, 3.8)], JADE)
    tubo(l, [(84, 93, 9.6), (84.1, 93, 9.6)], ("8fb8c8", "b9dce0", "e2f4ee", "ffffff"), recta=True)
    for x in (79, 84, 89):
        tubo(l, [(x - 3, 84, 1.8), (x + 0.5, 88, 1.5), (x, 92, 1)], JADE, suave=0)
        l.rect(round(x) - 1, 92, 1, 3, "f4e6b8")
    return recorte(l)


# ---------------------------------------------------------------- buey dorado

BUEY = ("5a3010", "96581a", "c98526", "eab043", "fbdd84")
CUERNO = ("4c4038", "8b7c6c", "c4b69c", "eee4c8")


def buey_dorado(k=1.0):
    l = Escalado(138, 124, k)
    for x, y in ((8, 22), (24, 8), (108, 14), (122, 34), (4, 66), (132, 60)):
        l.estrella(x, y, "f2c65a", "fff4c4")
    # Cola
    tubo(l, [(119, 58, 2.4), (127, 68, 2), (126, 82, 1.8)], BUEY)
    tubo(l, [(126, 80, 2), (127, 88, 3.4), (124, 96, 0.8)], ("3a2010", "5e3516", "8a5220"))
    # Patas de atrás
    for x in (76, 108):
        tubo(l, [(x, 80, 8), (x + 1, 96, 5.5), (x, 112, 5)], ("4a2610", "7a4516", "a86a1e", "c98526"))
    # Cuerpo
    elipse(l, 82, 61, 41, 31, BUEY)
    elipse(l, 66, 40, 25, 12, BUEY, giro=-8, borde=False)
    elipse(l, 104, 62, 18, 24, BUEY, borde=False)
    for a, b in (((96, 44), (92, 58)), ((92, 58), (95, 72)), ((78, 80), (90, 84)), ((66, 34), (78, 32))):
        l.linea([a, b], BUEY[1])
    # Patas de adelante
    for x in (30, 62):
        tubo(l, [(x + 2, 74, 10), (x, 92, 6.6), (x, 112, 6)], BUEY)
        l.rect(x - 5, 111, 11, 6, "4a2c18")
        l.rect(x - 5, 111, 4, 6, "6e4526")
        l.rect(x, 112, 1, 5, "2c180c")
    elipse(l, 46, 68, 27, 23, BUEY)
    # Cuernos en media luna
    for s in (-1, 1):
        q = [(46 + s * 10, 37, 5.2), (46 + s * 24, 34, 5), (46 + s * 33, 22, 4), (46 + s * 30, 9, 2.4), (46 + s * 25, 3, 0.9)]
        tubo(l, q, CUERNO, lambda u, v, z, t: CUERNO[1] if u < 0.72 and int(z) % 6 == 0 else None)
    # Orejas
    for s in (-1, 1):
        tubo(l, [(46 + s * 13, 46, 3.4), (46 + s * 22, 48, 4.2), (46 + s * 30, 52, 1.4)], ("4a2610", "7a4516", "a86a1e", "c98526"))
        l.linea([(46 + s * 18, 48), (46 + s * 25, 50)], "e8a878")
    # Cabeza
    elipse(l, 46, 48, 16, 14, BUEY)
    tubo(l, [(46, 46, 14), (46, 62, 11.5), (46, 70, 11)], BUEY)
    # Copete
    for x, y, a in ((38, 36, 5), (54, 36, 5), (46, 33, 6), (42, 40, 4), (50, 40, 4), (46, 42, 4)):
        elipse(l, x, y, a, a, ("3a2010", "5e3516", "8a5220", "b0722c"))
    # Ojos
    for s in (-1, 1):
        x = 46 + s * 9
        l.rect(x - 3, 50, 6, 5, BUEY[0])
        l.rect(x - 2, 51, 4, 3, "ffe9a0")
        l.rect(x - 1 + (s < 0), 51, 2, 3, "c4481e")
        l.linea([(x - 4 * s, 50), (x + 4 * s, 48)], BUEY[0], 2)
    # Hocico
    elipse(l, 46, 74, 13, 8.5, ("5a3010", "b5722c", "e09c58", "f6c78a", "fde2b0"))
    for s in (-1, 1):
        l.rect(46 + s * 6 - 1, 71, 3, 3, "4a2610")
    l.rect(41, 79, 11, 1, "5a3010")
    tubo(l, [(46, 83, 4.4), (46.1, 83, 4.4)], ORO, recta=True)
    l.rect(43, 79, 7, 4, "5a3010")
    # Guirnalda roja con cascabel
    for s in (-1, 1):
        tubo(l, [(46 + s * 5, 91, 3), (46 + s * 17, 87, 3.2), (46 + s * 27, 78, 2.8)], ("6a1a1a", "a82a26", "d8493f", "f58c64"), lambda u, v, z, t: "f2c65a" if int(z) % 7 == 0 and abs(v) < 0.6 else None)
        elipse(l, 46 + s * 27, 79, 4.5, 4.5, ("6a1a1a", "a82a26", "d8493f", "f58c64"))
        tubo(l, [(46 + s * 27, 82, 2.4), (46 + s * 28, 92, 2.8)], ("6a1a1a", "a82a26", "d8493f", "f58c64"), recta=True)
    # El agua que devuelve
    for y in range(80, 114):
        a = 3.2 + (y - 80) / 34 * 2.4
        for x in range(round(46 - a), round(46 + a) + 1):
            f = (x * 7 + y // 5) % 5
            l.punto(x, y, "5fb0cf" if abs(x - 46) > a - 1 else "ffffff" if f == 0 else "bfe9f2" if f < 3 else "8fd3e6")
    m = recorte(l)
    # Anillos en el agua, sin contorno
    for x, r in ((30, 10), (46, 14), (62, 10), (77, 9), (109, 9)):
        ondas(m, (x - 2) * k, m.h - 7 * k, r * k)
    for x, y in ((36, 105), (56, 106), (33, 99), (59, 100)):
        m.punto(x * k, y * k, "e2f7fa")
    return m


# ---------------------------------------------------------------- hombre caimán

CAIMAN = ("1f3320", "36552c", "54783a", "7fa04a", "b2c86a")
PANZA = ("7a6a3c", "b8a662", "dcca8a", "f2e6b4")
PIEL = ("5a2f20", "9a5c3c", "c98558", "e8b080")


def hombre_caiman(k=1.0):
    l = Escalado(130, 128, k)
    # Cola con cresta
    cola = [(62, 92, 11), (78, 107, 9), (98, 110, 6.5), (113, 100, 4.6), (112, 85, 2.8), (103, 80, 1)]
    espinas(l, cola, -1, 6, 6, CAIMAN[3], CAIMAN[0], 0.1, 0.95)
    tubo(l, cola, CAIMAN, escamas(CAIMAN, paso=5), suave=0.12)
    # Piernas
    for q, pie in (([(50, 88, 9), (32, 88, 7.5), (30, 108, 5)], (27, 112)), ([(66, 90, 9), (78, 96, 7), (72, 112, 5)], (71, 115))):
        tubo(l, q, CAIMAN, escamas(CAIMAN, paso=5), suave=0.12)
        elipse(l, pie[0], pie[1], 8, 3.6, CAIMAN)
        for d in (-7, -3, 1):
            l.rect(pie[0] + d, pie[1] + 2, 2, 2, "f0e6c0")
    # Tronco
    tronco = [(57, 50, 12), (57, 64, 16.5), (57, 80, 16), (58, 92, 12)]
    espinas(l, tronco, -1, 6, 5, CAIMAN[3], CAIMAN[0], 0.1, 0.95)
    tubo(l, tronco, CAIMAN, escamas(CAIMAN, paso=5), suave=0.12)
    elipse(l, 55, 74, 10.5, 21, PANZA, dibujo=lambda a, b, t: PANZA[1] if round((b + 1) * 21) % 5 == 0 else None)
    # Brazo que saluda y brazo en la cintura
    tubo(l, [(44, 53, 6.4), (27, 60, 5.6), (19, 44, 4.6), (18, 36, 4)], CAIMAN, escamas(CAIMAN, paso=5), suave=0.12)
    for a in (-145, -110, -75, -30):
        q = math.radians(a)
        tubo(l, [(18, 34, 2.4), (18 + 8 * math.cos(q), 34 + 8 * math.sin(q), 1.4)], CAIMAN, recta=True)
        l.linea([(18 + 9 * math.cos(q), 34 + 9 * math.sin(q)), (18 + 11 * math.cos(q), 34 + 11 * math.sin(q))], "f0e6c0")
    elipse(l, 18, 34, 4.4, 4.2, CAIMAN)
    tubo(l, [(71, 53, 6.4), (89, 62, 5.6), (84, 77, 4.4), (74, 80, 4)], CAIMAN, escamas(CAIMAN, paso=5), suave=0.12)
    for y in (77, 80, 83):
        l.rect(66, y, 5, 2, CAIMAN[2])
        l.rect(64, y, 2, 1, "f0e6c0")
    # Pelo, cuello y cara
    PELO = ("120c0c", "2a1d1c", "46302a", "6a4a3a")
    for s in (-1, 1):
        tubo(l, [(57 + s * 9, 24, 6), (57 + s * 13, 38, 5), (57 + s * 13, 52, 3), (57 + s * 11, 58, 0.8)], PELO, lambda u, v, z, t: PELO[1] if int((v + 1) * 4) % 2 else None)
    tubo(l, [(57, 40, 6), (57, 46, 6.4)], PIEL, recta=True)
    elipse(l, 57, 31, 11, 14, PIEL)
    for s in (-1, 1):
        x = 57 + s * 5
        l.rect(x - 2, 29, 4, 3, "fdf3dc")
        l.rect(x - 1 + (s < 0), 29, 2, 3, "2a1d1c")
        l.rect(x - 3, 26, 6, 1, "2a1d1c")
    l.rect(56, 31, 3, 4, PIEL[1])
    l.rect(56, 31, 1, 4, PIEL[3])
    l.rect(50, 36, 14, 2, "2a1d1c")
    l.rect(49, 37, 3, 2, "2a1d1c")
    l.rect(62, 37, 3, 2, "2a1d1c")
    if k == 1:
        l.rect(53, 39, 8, 2, "7a3028")
        l.rect(54, 39, 6, 1, "fdf3dc")
    # Sombrero vueltiao
    PAJA = ("5a4326", "c0a468", "e6d096", "f8ecc0")
    banda = lambda a, b, t: "2a1d1c" if (round((a + 1) * 24) // 2 + round((b + 1) * 4)) % 5 == 0 else None
    elipse(l, 57, 19, 26, 6, PAJA, dibujo=banda)
    elipse(l, 57, 21, 18, 2.6, ("5a4326", "8a7040", "a88c54"), borde=False)
    for y in range(3, 18):
        a = 11 - (y < 5) - (y < 4) * 2 + (y > 13)
        for x in range(57 - a, 57 + a + 1):
            b = (x - 57 + a) / (2 * a)
            c = PAJA[3] if b < 0.3 else PAJA[2] if b < 0.72 else PAJA[1]
            if y in (6, 10, 15, 16) and (x + y) % 4 < 2 or y in (8, 13):
                c = "2a1d1c"
            l.punto(x, y, PAJA[0] if x in (57 - a, 57 + a) or y == 3 else c)
    l.linea([(51, 3), (63, 3)], PAJA[0])
    l.linea([(53, 5), (61, 5)], PAJA[1])
    m = recorte(l)
    ondas(m, 24 * k, m.h - 8 * k, 14 * k)
    ondas(m, 69 * k, m.h - 5 * k, 17 * k)
    return m


# ---------------------------------------------------------------- Mohán

MOHAN = ("4a3428", "8a6a4c", "b8946a", "dcbc8c", "f2deb4")
PELAJE = ("17100f", "2c201d", "4a3630", "705448")


def mohan(k=1.0):
    l = Escalado(128, 128, k)
    # Cola
    tubo(l, [(80, 84, 5), (98, 94, 4), (112, 86, 3.2), (108, 72, 2.6), (99, 76, 1.4)], MOHAN)
    # Flechas y arpón a la espalda
    for x, y, h in ((78, 8, 46), (84, 4, 50), (92, 12, 42)):
        l.linea([(x, y), (x - 8, y + h)], "8a5a34", 2)
        poli(l, [(x - 2, y + 2), (x + 1, y - 5), (x + 3, y + 3)], "cfd6d0", "6a6f70")
        l.rect(x - 2, y + 5, 4, 2, "c8433a")
    # Pierna de atrás
    tubo(l, [(74, 80, 10), (62, 92, 7), (66, 110, 5)], MOHAN[:4])
    elipse(l, 61, 114, 9, 4, MOHAN[:4])
    # Tronco encorvado
    tubo(l, [(84, 82, 13), (84, 62, 17), (70, 46, 16), (54, 38, 11)], MOHAN)
    for i in range(4):
        l.linea([(75 + i, 60 + i * 5), (83 + i, 63 + i * 5)], MOHAN[1])
    # Tiple terciado
    tubo(l, [(98, 66, 13), (92, 52, 9), (88, 44, 10)], ("4a2412", "8a4a22", "c07a38", "e6a658"), suave=0.2)
    elipse(l, 94, 57, 4.6, 4.6, ("4a2412", "24120c", "24120c"))
    tubo(l, [(86, 42, 3), (70, 12, 2.6)], ("3a1c10", "5e3218", "8a4a22"), recta=True)
    tubo(l, [(70, 13, 4), (66, 5, 3.6)], ("4a2412", "8a4a22", "c07a38"), recta=True)
    for x, y in ((63, 11), (72, 6), (61, 6), (70, 2)):
        l.rect(x, y, 3, 2, "e8dcc0")
    l.linea([(100, 71), (69, 12)], "f0e2b8")
    # Pierna de adelante y faldón de hojas
    tubo(l, [(90, 82, 11), (100, 96, 7.5), (94, 112, 5.5)], MOHAN)
    elipse(l, 89, 116, 10, 4.2, MOHAN)
    for x in (81, 85, 89):
        l.rect(x, 118, 2, 2, "f8f0d4")
    for x, y in ((72, 86), (80, 90), (88, 92), (96, 90), (103, 85)):
        tubo(l, [(x, y - 9, 3), (x, y, 5), (x - 2, y + 9, 0.8)], ("234428", "3d6b34", "659445", "a0c460"), lambda u, v, z, t: "234428" if abs(v) < 0.14 else None)
    tubo(l, [(68, 77, 2), (86, 82, 2.4), (104, 76, 2)], ("5a3a1c", "a07038", "d0a058"))
    # Brazo de atrás
    tubo(l, [(52, 48, 7), (40, 66, 5.5), (30, 86, 4.5)], MOHAN[:4])
    # Melena hasta el suelo y cara
    for x, y, dx, n in ((60, 26, 8, 50), (52, 24, 2, 62), (24, 28, -9, 58), (30, 24, -6, 68), (46, 26, 1, 72)):
        tubo(l, [(x, y, 6), (x + dx, y + n * 0.5, 6), (x + dx * 0.7, y + n, 0.8)], PELAJE, lambda u, v, z, t: PELAJE[1] if int((v + 1) * 4.5 + z / 19) % 2 else None)
    elipse(l, 40, 30, 22, 20, PELAJE, dibujo=lambda a, b, t: PELAJE[1] if int(math.degrees(math.atan2(b + 0.9, a)) / 9) % 2 else None)
    elipse(l, 36, 38, 13, 15, MOHAN)
    for x in range(24, 50):
        n = 27 + abs(x - 37) // 2 + (x * 5) % 4
        l.rect(x, 22, 1, n - 20, PELAJE[1 + (x % 3 == 0)])
    for x in (30, 42):
        l.disco(x, 38, 3.4, PELAJE[0])
        l.disco(x, 38, 2.3, "ffd65c")
        l.rect(x - 1, 37, 2, 2, "fff8d8")
    l.linea([(26, 33), (33, 35)], PELAJE[0], 2)
    l.linea([(46, 33), (39, 35)], PELAJE[0], 2)
    tubo(l, [(36, 40, 1.8), (35, 45, 3)], MOHAN, recta=True)
    l.rect(29, 49, 13, 2, "4a1f1c")
    for x in (30, 34, 39):
        l.rect(x, 49, 2, 1, "f8f0d4")
    # Tabaco encendido
    l.linea([(28, 50), (18, 53)], "6a4020", 3)
    l.rect(15, 52, 3, 3, "ff8a3c")
    l.rect(15, 52, 1, 2, "ffe08a")
    # Brazo de adelante, con una bolsa de oro
    tubo(l, [(66, 52, 9), (64, 72, 7), (50, 90, 5.5), (44, 98, 5)], MOHAN)
    for a in (75, 105, 135, 165):
        q = math.radians(a)
        tubo(l, [(42, 100, 3), (42 + 9 * math.cos(q), 100 + 10 * math.sin(q), 2)], MOHAN, recta=True)
        l.rect(round(42 + 10 * math.cos(q)), round(100 + 11 * math.sin(q)), 2, 3, "f8f0d4")
    for a in (70, 100, 130):
        q = math.radians(a)
        tubo(l, [(28, 88, 2.6), (28 + 8 * math.cos(q), 88 + 9 * math.sin(q), 1.7)], MOHAN[:4], recta=True)
        l.rect(round(28 + 9 * math.cos(q)), round(88 + 10 * math.sin(q)), 2, 2, "f8f0d4")
    for x, y in ((61, 60), (66, 66), (59, 70)):
        l.disco(x, y, 1.5, "f2deb4")
        l.punto(x + 1, y + 1, MOHAN[1])
    m = recorte(l)
    for i, (x, y) in enumerate(((11, 45), (9, 39), (12, 33), (8, 27))):
        m.disco(round(x * k), round(y * k), (1 + i * 0.5) * k, "d9d4cc" if i < 2 else "b4b0ac")
    return m


# ---------------------------------------------------------------- Bai Suzhen

NIEVE = ("6d7488", "a3a9ba", "ced2da", "eceae4", "fffdf4")
# De la punta de la cola a la nuca.
CUERPO = [(34, 86, 0.6), (46, 89, 2.4), (62, 85, 3.8), (80, 78, 5.8), (97, 80, 7.6), (100, 96, 9), (78, 106, 9.8), (46, 106, 10.4), (18, 100, 10.6), (13, 82, 10.6), (32, 70, 10.6), (58, 67, 10.6), (80, 54, 11), (87, 32, 11), (72, 14, 11), (52, 13, 10.8), (39, 26, 10.8)]


def _serpiente(S=1.0, con_orden=False):
    """La serpiente blanca. S agranda las medidas y se vuelve a dibujar: no es un estirado."""
    W, H = round(113 * S), round(120 * S)
    l = Lienzo(W, H)
    K = lambda pts: [tuple(v * S for v in p) for p in pts]
    paso, filas = (6, 2.6) if S < 1 else (7, 3.2) if S == 1 else (15, 4)

    def piel(u, v, s, tono):
        # Rombos: dos familias de líneas cruzadas, un tono más oscuras que la piel.
        a, b = s / paso, (v + 1) * filas / 2
        w = 0.16 if S <= 1 else 0.11
        if (a + b) % 1 < w or (a - b) % 1 < w:
            return NIEVE[max(1 if S <= 1 else 0, tono)]
        return None

    todo = tubo(l, K(CUERPO), NIEVE, piel, suave=0.12, tramos=((0, 0.45), (0.45, 1)), pasos=50)
    n = 50 * (len(CUERPO) - 1)
    orden = {xy: 0.92 * t[0] / n for xy, t in todo.items()}
    # Cabeza de frente
    antes = l.img.copy()
    cx, cy = 37 * S, 38 * S
    for s in (-1, 1):
        tubo(l, K([(37 + s * 9, 34, 2.6), (37 + s * 13, 30, 2), (37 + s * 13.5, 25, 0.7)]), NIEVE)
    elipse(l, cx, cy - 4 * S, 12 * S, 11 * S, NIEVE)
    tubo(l, K([(37, 36, 11.5), (37, 45, 8), (37, 50, 5.4)]), NIEVE)
    ROJO, OSC = "d23a34", "7c1f28"
    e = lambda x, y, w, h, c: l.rect(round(x * S), round(y * S), max(1, round(w * S)), max(1, round(h * S)), c)
    if S < 1:
        for s in (-1, 1):
            e(37 + s * 7 - 1.5, 38, 3, 3, OSC)
            e(37 + s * 7 - 0.5, 39, 1, 1, "ff9a5c")
        e(36, 27, 2, 5, ROJO)
        e(36, 34, 2, 2, ROJO)
        e(35, 51, 5, 1, NIEVE[0])
        l.linea([(cx, round(53 * S)), (cx, round(57 * S)), (cx - 2, round(60 * S))], ROJO)
    elif S == 1:
        for s in (-1, 1):
            x = 37 + s * 7
            l.rect(x - 2 + (s > 0), 39, 3, 3, OSC)
            l.rect(x - 1 + (s > 0), 40, 1, 1, "ff9a5c")
            l.linea([(x + s * 2, 36), (x - s * 2, 39)], ROJO)
        letras(l, 34, 27, ("...#...", "..###..", "..###..", "...#...", "#.....#", ".#...#.", ".#...#.", "...#...", "...#..."), ROJO)
        l.punto(35, 48, NIEVE[0])
        l.punto(39, 48, NIEVE[0])
        l.rect(34, 52, 7, 1, NIEVE[0])
        l.linea([(37, 54), (37, 58), (34, 62)], ROJO)
        l.linea([(37, 58), (39, 62)], ROJO)
    else:
        for s in (-1, 1):
            q = lambda pts: [((37 + s * a) * S, b * S) for a, b in pts]
            poli(l, q([(2.6, 41.8), (6, 38), (10.6, 36.2), (10, 40.4), (6, 42.8)]), OSC)
            poli(l, q([(3.8, 41.2), (6.4, 38.8), (9.4, 37.8), (8.8, 40.2), (6, 41.8)]), "ff8a4c")
            poli(l, q([(5.4, 40.8), (6.6, 39), (8, 38.6), (7.4, 40.6)]), "ffdf8c")
            l.rect(round((37 + s * 6.7) * S), round(38.8 * S), 2, round(2.4 * S), "2a0c12")
            poli(l, q([(2, 38.6), (6, 35.4), (11.4, 34), (6, 36.6)]), ROJO)
            poli(l, q([(2.2, 35), (4.6, 30.4), (4, 34)]), ROJO)
            poli(l, q([(1.4, 47.2), (2.6, 46.6), (2.4, 48)]), NIEVE[0])
            l.linea([(round(a), round(b)) for a, b in q([(0, 51.6), (3, 51), (5.6, 48.6)])], NIEVE[0], 2)
        poli(l, [((37 + a) * S, b * S) for a, b in ((0, 25.6), (2, 29), (0, 32.6), (-2, 29))], ROJO)
        poli(l, [((37 + a) * S, b * S) for a, b in ((0, 27), (1, 29), (0, 31), (-1, 29))], "f58c64")
        poli(l, [((37 + a) * S, b * S) for a, b in ((0, 34.6), (0.9, 37), (0, 39.6), (-0.9, 37))], ROJO)
        for p in ([(37, 53), (37, 58), (34, 63)], [(37, 58), (39.6, 62.4)]):
            l.linea([(round(a * S), round(b * S)) for a, b in p], ROJO, 3)
    if con_orden:
        a, b = antes.load(), l.p
        for y in range(H):
            for x in range(W):
                if b[x, y][3] and a[x, y] != b[x, y]:
                    orden[x, y] = min(1.0, 0.92 + 0.08 * (y / S - 24) / 28)
    return l, orden


def bai_suzhen(k=1.0):
    return recorte(_serpiente(k)[0], "2c3244")


def pintura(S=1):
    """La serpiente frente a la luna, entre nubes chinas, para la cinemática."""
    s, orden = _serpiente(S, True)
    m = Lienzo(s.w, s.h)
    e = lambda *v: [k * S for k in v]
    NUBE = ("8e92a8", "c4c2c8", "e8dfd0")
    cx, cy, r = e(56, 42, 38)
    for y in range(m.h):
        for x in range(m.w):
            d = math.hypot(x - cx, y - cy) / r
            if d < 1:
                v = d + (trama(x, y) - 0.5) * 0.18 + 0.05 * math.sin(x / S / 5) * math.sin(y / S / 6)
                m.punto(x, y, "dfe0dc" if v < 0.45 else "c3c8d2" if v < 0.76 else "a2abc0")
    for x, y, a, b in ((42, 22, 7, 4), (72, 30, 5, 3), (60, 52, 9, 5), (34, 44, 4, 3), (74, 58, 5, 3)):
        elipse(m, *e(x, y, a, b), ("b4bccb", "b4bccb"), borde=False)

    def nube(x, y, n, vuelta):
        for dx, dy, a, c in ((0, 2, 5, 1), (n * 0.3, -1, 6, 2), (n * 0.62, 0, 5, 1), (n * 0.88, 2, 3.5, 1)):
            elipse(m, *e(x + dx, y + dy, a, a * 0.8), (NUBE[0], NUBE[c], NUBE[2]), suave=0.1)
        m.rect(round((x - 4) * S), round((y + 2) * S), round((n + 6) * S), round(3 * S), NUBE[2])
        m.rect(round((x - 2) * S), round((y + 5) * S), round((n + 1) * S), round(S), NUBE[2])
        m.rect(round((x - 2) * S), round((y + 6) * S), round((n + 1) * S), max(1, round(S * 0.8)), NUBE[0])
        m.rect(round((x - 9) * S), round((y + 4) * S), round(5 * S), max(1, round(S * 1.4)), NUBE[1])
        m.rect(round((x + n + 2) * S), round((y + 3) * S), round(7 * S), max(1, round(S * 1.4)), NUBE[1])
        # Rizo
        qx, qy = x + n * vuelta, y
        m.linea([(round((qx + 3.2 * k / 9 * math.cos(k * 0.8)) * S), round((qy + 3 * k / 9 * math.sin(k * 0.8)) * S)) for k in range(10)], NUBE[0], max(1, round(S * 0.7)))

    nube(10, 52, 20, 0.3)
    nube(88, 26, 16, 0.3)
    nube(90, 54, 15, 0.62)
    cuerpo = Lienzo(s.w, s.h)
    cuerpo.pegar(s, 0, 0)
    cuerpo.contorno("2c3244")
    m.pegar(cuerpo, 0, 0)
    nube(9, 110, 20, 0.62)
    nube(82, 109, 18, 0.3)
    if S > 1:
        return m, None
    o = Image.new("L", (s.w, s.h))
    for (x, y), v in orden.items():
        o.putpixel((x, y), max(1, round(v * 255)))
    return m, o


# ---------------------------------------------------------------- hilo rojo

SEDA = ("5e0e1c", "a51d32", "d8344a", "f56f78", "ffc0bc")


def nudo(a=12, borla=13):
    """Nudo chino con borla. a es la mitad de su ancho: con 12 mide 27x49."""
    l = Lienzo(2 * a + 3, 2 * a + 12 + borla)
    cx, cy, r = a + 1, a + 1, a * 0.3
    for s in (-1, 1):
        for dy in (-0.42, 0.42):
            x, y = cx + s * round(a * 0.75), round(cy + a * dy)
            elipse(l, x + (s > 0), y, r, r, SEDA[:4], suave=0)
            if a > 9:
                l.rect(x - (s < 0), y, 2, 1, (0, 0, 0, 0))
    paso = 6 if a > 9 else 4
    for y in range(1, 2 * a + 2):
        n = a - abs(y - cy)
        for x in range(cx - n, cx + n + 1):
            p, q = (x - cx + y) % paso, (x - cx - y) % paso
            orilla = abs(x - cx) == n
            ancho = (0, 1) if a > 9 else (0,)
            c = SEDA[1] if orilla and x > cx else SEDA[2] if orilla else SEDA[3] if p in ancho and q not in ancho[1:] else SEDA[2] if q in ancho else SEDA[0]
            l.punto(x, y, c)
    y = 2 * a + 2
    l.disco(cx, y + 1, 2.6 if a > 9 else 1.4, ORO[2])
    l.punto(cx - 1, y, ORO[3])
    y += 4 if a > 9 else 2
    m = 3 if a > 9 else 2
    for k in range(3):
        l.rect(cx - m, y + k, 2 * m + 1, 1, ORO[3 - k])
    for k in range(borla):
        n = m + k // 5
        for x in range(cx - n, cx + n + 1):
            if k < borla - 2 or (x + k) % 2:
                l.punto(x, y + 3 + k, SEDA[1 + (x * 2 + (x > cx)) % 3])
    return l


def hilo_rojo(k=1.0):
    l = Escalado(96, 128, k)
    pts = []
    for i in range(61):
        t = i / 60 * math.tau
        s = math.sin(t)
        x, y = 16 * s**3, -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
        pts.append((47.5 + x * 2.7, 36 + y * 2.7, 2.7))
    tubo(l, pts, SEDA, lambda u, v, s, t: SEDA[max(1, t)] if int(s + v * 3) % 5 == 0 else None, recta=True)
    n = nudo() if k == 1 else nudo(7, 8)
    l.pegar(n, round(47.5 * k) - n.w // 2, round(79 * k))
    m = recorte(l, "2a0a12")
    for x, y in ((8, 66), (84, 70), (47, 40), (40, 26), (57, 30)):
        m.estrella(round(x * k), round(y * k), "f2a0a0", "fff0e4")
    return m


def orbe():
    """Moneda antigua con hueco cuadrado."""
    l = Lienzo(16, 16)
    elipse(l, 8, 8, 7.4, 7.4, ORO, suave=0.1)
    l.rect(6, 6, 4, 4, ORO[0])
    for x, y, w, h in ((7, 3, 2, 1), (7, 12, 2, 1), (3, 7, 1, 2), (12, 7, 1, 2)):
        l.rect(x, y, w, h, ORO[1])
    return l


# Las del libro de peces, la tarjeta y los trofeos: la misma criatura, vuelta a dibujar más chica.
CHICA = 0.62

if __name__ == "__main__":
    todas = {f.__name__: f for f in (dragon_jade, mohan, buey_dorado, hombre_caiman, bai_suzhen, hilo_rojo)}
    pedidas = sys.argv[1:] or list(todas)
    for n in pedidas:
        clase = "celestial" if n in ("bai_suzhen", "hilo_rojo") else "mitico"
        g, c = todas[n](), todas[n](CHICA)
        g.guardar(f"pesca/{clase}_{n}.png")
        c.guardar(f"pesca/pez_{n}.png")
        print(n, g.img.size, c.img.size, len(g.img.getcolors(9999)), "colores")
    if "bai_suzhen" in pedidas:
        m, o = pintura()
        m.guardar("pesca/celestial_bai_suzhen_pintura.png")
        k = Lienzo(1, 1)
        k.img = o
        k.guardar("pesca/celestial_bai_suzhen_orden.png")
        pintura(3)[0].guardar("pesca/celestial_bai_suzhen_cerca.png")
    if "hilo_rojo" in pedidas:
        nudo().guardar("pesca/celestial_nudo.png")
        orbe().guardar("pesca/celestial_orbe.png")
