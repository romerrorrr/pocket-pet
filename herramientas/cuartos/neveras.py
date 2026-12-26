"""Dibuja la nevera abierta de un cuarto a partir de la original: mismos estantes, cajón y puerta con frascos.

Cambian el color del marco y de los estantes, y a los lados se ven la pared y el piso del cuarto.
Uso: python3 neveras.py [cuarto ...]"""

import sys

from lib import ASSETS, Lienzo

# marco, estante, y cuánto tiñen la pared y el piso a la nevera del Apartment
CUARTOS = {
    "ceramica": ((94, 134, 160), (118, 152, 170), (2.3, 2.08, 1.72), (2.9, 1.75, 1.3)),
    "expreso": ((62, 116, 112), (200, 141, 79), (2.2, 1.86, 1.36), (1.95, 1.2, 0.98)),
    "observatorio": ((98, 114, 179), (224, 169, 78), (1.3, 1.4, 2.0), (1.95, 1.2, 1.2)),
}


def nevera_abierta(marco, estante, pared, piso):
    depto = Lienzo.abrir(ASSETS / "pieza/heladera_adentro.png")
    l = Lienzo.abrir(ASSETS / "pieza/cabana/heladera_adentro.png")
    for y in range(l.h):
        for x in range(l.w):
            if x < 62 or x >= 233:
                v = sum(depto.p[x, y][:3]) / 3
                l.p[x, y] = tuple(min(255, int(v * q)) for q in (pared if y < 80 else piso)) + (255,)
                continue
            r, g, b, _ = l.p[x, y]
            if g > r + 20 and g > b:
                l.p[x, y] = tuple(min(255, int(q * g / 112)) for q in marco) + (255,)
            elif r > g + 25 and r > 150 and b < 150 and 40 < y < 82 and x < 195 and g < 175:
                l.p[x, y] = estante + (255,)
    return l


if __name__ == "__main__":
    for cuarto in sys.argv[1:] or CUARTOS:
        nevera_abierta(*CUARTOS[cuarto]).guardar(f"pieza/{cuarto}/heladera_adentro.png")
