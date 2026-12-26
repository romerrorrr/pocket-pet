"""Paleta de Old bookshop, los libros de los estantes y los colores de la calle en cada momento."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from lib import *

ID = "libreria"

# Cada letra es un material. El número sube de sombra a luz.
PALETA.update(
    # a: madera caramelo (friso, piso, muebles)
    a0="4a2c1e",
    a1="6b412a",
    a2="8a5836",
    a3="a97143",
    a4="c98f58",
    a5="e0b077",
    # n: nogal (interior de los estantes, sombras)
    n0="2b1a14",
    n1="3b251b",
    n2="503324",
    n3="6a4530",
    n4="845a3e",
    # p: pared azul grisácea
    p0="9ab2b7",
    p1="a7bec3",
    p2="b1c7ca",
    p3="bfd2d1",
    # b: borgoña, m: mostaza y latón, t: verde azulado, c: crema
    b0="4e1a24",
    b1="73262f",
    b2="98363b",
    b3="b95148",
    m0="8c5a22",
    m1="b98031",
    m2="dda544",
    m3="f0c765",
    m4="fae3a0",
    t0="1f4246",
    t1="2f6064",
    t2="44807d",
    t3="6ba59a",
    c0="cbb994",
    c1="e6d8ba",
    c2="f6eed8",
)
PARED = ("p0", "p1", "p2", "p3")

# Lomos: (sombra, borde, base, luz)
LIB = [
    ("b0", "b1", "b2", "b3"),
    ("t0", "t1", "t2", "t3"),
    ("m0", "m0", "m1", "m2"),
    ("c0", "c0", "c1", "c2"),
    ("n1", "a1", "a2", "a4"),
    ("24324f", "31456b", "47618c", "6b87ad"),
    ("3a4a28", "4d6334", "6a8445", "8ca35f"),
]

# Calle de otoño. g: cielo de arriba abajo, hl: cerros, cs: casas (pared, sombra), tj: tejas, v: vidrio,
# tr: troncos, hj: hojas de sombra a luz, ac: andén, cl: calle, pi: puesto, po: postes, lu: luces prendidas
M = {
    "dia": dict(
        g=["6fa7d6", "93c0e2", "b7d8ea", "dcebe6"],
        hl=["a9bfc6", "93adb4"],
        cs=[("d9c7a8", "b7a386"), ("c98f6e", "a36e55"), ("b7c2b8", "939f97")],
        tj=("8c5a4a", "6e4439"),
        v="5c6f7a",
        tr=("8d8571", "b9b096", "655d4e"),
        hj=("b9702a", "dc9a3a", "f2c55b", "fae08e"),
        ac="c9c3b4",
        cl=("8f949b", "a7abaf"),
        pi="d9a441",
        po="38403f",
        lu=None,
    ),
    "amanecer": dict(
        g=["8f93c6", "bfa9cb", "ecbfbd", "ffe0bd"],
        hl=["b3a4c0", "9c8fb0"],
        cs=[("d6b3a4", "b0908c"), ("c08478", "9a6664"), ("b0a5b4", "8d8498")],
        tj=("86505a", "673d4a"),
        v="f3cf8e",
        tr=("80717a", "a9949a", "5c5060"),
        hj=("a65f3a", "cf8648", "eeb068", "fbd49a"),
        ac="c4aeb0",
        cl=("8d8296", "a598a6"),
        pi="cf9250",
        po="3a3646",
        lu="ffe2a0",
    ),
    "atardecer": dict(
        g=["5b5590", "a2648f", "e57f73", "ffc07a"],
        hl=["8a5f86", "744f78"],
        cs=[("c98a6a", "9a6258"), ("a85a50", "7f4248"), ("8d7486", "6d586e")],
        tj=("6e3a48", "53293a"),
        v="ffd584",
        tr=("6a4f56", "a87358", "452f40"),
        hj=("99472c", "d06f32", "f59d46", "ffcf7c"),
        ac="a8828a",
        cl=("735a72", "8d6d7e"),
        pi="d17f3c",
        po="2e2438",
        lu="ffdf9a",
    ),
    "noche": dict(
        g=["10142f", "1a2145", "262f5c", "364273"],
        hl=["232b52", "1d2447"],
        cs=[("3a4066", "2b3052"), ("3d3354", "2d2642"), ("333d62", "262e4e")],
        tj=("272440", "1c1a31"),
        v="ffcf73",
        tr=("2a2c42", "42415a", "1b1c2f"),
        hj=("4a3440", "6e4a42", "9a6b45", "c69654"),
        ac="3d4365",
        cl=("2a3052", "363d62"),
        pi="7a5a48",
        po="10122a",
        lu="ffe08e",
    ),
}


def libros(l, x0, x1, b, alto, sem, huecos=()):
    r = random.Random(sem)
    x = x0
    while x < x1:
        z = [h_ for h_ in huecos if h_[0] <= x < h_[1]]
        if z:
            x = z[0][1]
            continue
        w = min(r.choice([2, 3, 3, 4, 4, 5]), x1 - x)
        for h_ in huecos:
            if x < h_[0] < x + w:
                w = h_[0] - x
        hh = r.randint(int(alto * 0.68), alto)
        c = r.choice(LIB)
        if r.random() < 0.1 and w >= 3 and x + w + 4 < x1:  # libro inclinado
            for j in range(hh):
                s = (hh - 1 - j) // 4
                l.rect(
                    x + max(0, 3 - s) if 0 else x + s * 0 + (3 - min(3, (hh - 1 - j) * 4 // hh)),
                    b - 1 - j,
                    w,
                    1,
                    c[2],
                )
                l.punto(x + 3 - min(3, (hh - 1 - j) * 4 // hh), b - 1 - j, c[3])
                l.punto(x + w - 1 + 3 - min(3, (hh - 1 - j) * 4 // hh), b - 1 - j, c[1])
            x += w + 3
            continue
        l.rect(x, b - hh, w, hh, c[2])
        l.rect(x, b - hh, 1, hh, c[3])
        if w > 2:
            l.rect(x + w - 1, b - hh, 1, hh, c[1])
        l.rect(x, b - hh, w, 1, c[3] if w < 4 else c[2])
        k = r.random()
        oro = "m3" if c[2] not in ("m1", "c1") else "b1"
        if k < 0.35:
            l.rect(x, b - hh + 2, w, 1, oro)
            l.rect(x, b - 3, w, 1, oro)
        elif k < 0.6 and w >= 3:
            l.rect(x + 1, b - hh + 3, w - 2, 3, "c2" if c[2] != "c1" else "b2")
        elif k < 0.8:
            l.rect(x, b - hh // 2, w, 1, c[0])
        l.rect(x, b - 1, w, 1, c[0])
        x += w
