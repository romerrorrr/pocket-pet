"""Revisa un cuarto: archivos, registro en la app y parecido con los cuartos de referencia.

Uso: python3 herramientas/cuartos/revisar.py <id>
     python3 herramientas/cuartos/revisar.py --referencia    (tabla con las medidas de todos)

FALTA o MAL: hay que corregirlo. LEJOS: se sale de lo que miden los cuartos de referencia. Un cuarto
nuevo en la línea de siempre no debe tener ninguno. No reemplaza mirar las capturas.
"""

import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
ASSETS = RAIZ / "assets"
REFERENCIA = ["depto", "te", "bote", "cabana", "finca", "guatape", "cartagena", "chunjie", "libreria"]
MOMENTOS = ["amanecer", "dia", "atardecer", "noche"]
OBJETOS = {
    "heladera": (30, 82),
    "tele": (61, 53),
    "mesita": (59, 23),
    "balde": (19, 18),
    "radio": (31, 10),
    "radio_apagada": (31, 10),
    "farol": (21, 41),
    "farol_apagado": (21, 41),
    "corcho": (63, 53),
    "calendario": (17, 25),
    "botiquin": (26, 22),
    "camara": (19, 15),
    "reloj": (21, 21),
}


# Se salen de la vibra a propósito (la regla del 15%): sus medidas se muestran, pero no cuentan como falla.
DIFERENTES = {"observatorio", "ovni", "arbol", "submarino"}
# js/costa.js pinta su ventana en movimiento, así que no tiene capas.
SIN_CAPAS = {"expreso"}


def objetos(c):
    """Tamaño de cada objeto. Manda la caja propia del cuarto, si tiene una en js/pieza.js."""
    cuarto = re.search(rf"\n    {c}: \{{.*?\n    \}}", (RAIZ / "js/pieza.js").read_text(), re.S)
    propios = re.search(r"objetos: ?\{(.*?)\}", cuarto[0], re.S) if cuarto else None
    tam = dict(OBJETOS)
    for o, *caja in re.findall(
        r"(\w+): ?\[ ?(\d+), ?(\d+), ?(\d+), ?(\d+) ?\]", propios[1] if propios else ""
    ):
        x0, y0, x1, y1 = map(int, caja)
        tam[o] = (x1 - x0 + 1, y1 - y0 + 1)
        for gemelo in {"farol": ["farol_apagado"], "radio": ["radio_apagada"]}.get(o, []):
            tam[gemelo] = tam[o]
    return tam


def archivos(c):
    """Ruta y tamaño de todo lo que necesita un cuarto."""
    a = {f"pieza/{c}/{o}.png": t for o, t in objetos(c).items()}
    a[f"pieza/{c}/fondo.png"] = a[f"pieza/{c}/cortinas.png"] = (360, 160)
    a[f"pieza/{c}/heladera_adentro.png"] = (260, 112)
    a[f"jardin/vidrio_{c}.png"] = (260, 112)
    a[f"encuentro/{c}_vidrio.png"] = (260, 130)
    a[f"tienda/cuarto_{c}.png"] = (92, 52)
    for p in ("pared", "zocalo", "piso"):
        a[f"cuarto2/{p}_{c}.png"] = None
    for m in MOMENTOS:
        a[f"pieza/{c}/cielo_{m}.png"] = (67, 61)
        a[f"pieza/{c}/vista_{m}.png"] = (260, 108)
        a[f"jardin/balcon_{c}_{m}.png"] = (260, 112)
        a[f"encuentro/{c}_{m}.png"] = (260, 130)
        a[f"cuarto2/{c}_ventana{'' if m == 'dia' else '_' + m}.png"] = None
        for capa in () if c in SIN_CAPAS else ("cielo", "lejos", "medio", "cerca"):
            a[f"pieza/{c}/ventana/{capa}_{m}.png"] = (75, 69)
    return a


def leer(ruta):
    return np.array(Image.open(ruta).convert("RGBA")).astype(int)


def brillo(a):
    return a[..., :3] @ np.array([0.299, 0.587, 0.114])


def medidas(c):
    carpeta = ASSETS / "pieza" / ("" if c == "depto" else c)
    a = leer(carpeta / "fondo.png")
    opaco, l = a[..., 3] > 0, brillo(a)
    pared = np.zeros_like(opaco)
    pared[14:88, 250:326] = True
    pares = opaco[:, 1:] & opaco[:, :-1]
    bordes = []
    for o in ("heladera", "tele", "mesita", "balde", "botiquin", "reloj", "calendario"):
        b = leer(carpeta / f"{o}.png")
        lleno = np.pad(b[..., 3] > 0, 1)
        adentro = lleno[:-2, 1:-1] & lleno[2:, 1:-1] & lleno[1:-1, :-2] & lleno[1:-1, 2:]
        bordes.append((brillo(b)[lleno[1:-1, 1:-1] & ~adentro] < 62).mean() * 100)
    return {
        "brillo de la pared": l[pared & opaco].mean(),
        "brillo del cuarto": l[opaco].mean(),
        "color (saturación)": (a[opaco][:, :3].max(1) - a[opaco][:, :3].min(1)).mean(),
        "colores distintos": len(np.unique(a[opaco][:, :3], axis=0)),
        "negro en el fondo %": (l[opaco] < 28).mean() * 100,
        "saltos fuertes %": (np.abs(np.diff(l, axis=1))[pares] > 40).mean() * 100,
        "píxeles del vidrio": (~opaco[18:79, 80:147]).sum(),
        "contorno de objetos %": np.mean(bordes),
        "noche / día en la ventana %": 100
        * brillo(leer(carpeta / "cielo_noche.png")).mean()
        / brillo(leer(carpeta / "cielo_dia.png")).mean(),
    }


def referencia():
    return {c: medidas(c) for c in REFERENCIA}


def tabla():
    todos = REFERENCIA + ["ceramica", "expreso", "observatorio"]
    m = {c: medidas(c) for c in todos}
    print(f"{'':30}" + "".join(f"{c[:9]:>10}" for c in todos))
    for k in m["te"]:
        print(f"{k:30}" + "".join(f"{m[c][k]:10.0f}" for c in todos))


def registro(c):
    """Lugares donde la app debe conocer el cuarto."""
    t = lambda f: (RAIZ / f).read_text()
    lista = lambda s: re.search(rf'"{c}"', s) is not None
    # Los cuartos del taller se registran todos juntos (taller/registrar.py).
    if re.search(rf'^    "{c}": ', t("js/cuartos2027.js"), re.M):
        return {
            "js/calendario2027.js": re.search(rf'"id": "{c}", "tipo": "cuarto"', t("js/calendario2027.js")),
            "css/fondos.css": t("css/fondos.css").count(f'data-cuarto="{c}"') >= 5,
        }
    nuestro = t("js/nuestroCuarto.js")
    variantes = nuestro[nuestro.index("const VARIANTES") : nuestro.index("const PARECIDO")]
    return {
        "js/pieza.js: CUARTOS": re.search(rf"\n    {c}: \{{", t("js/pieza.js")),
        "js/ventana_cuartos_datos.js": re.search(rf"\b{c}:", t("js/ventana_cuartos_datos.js")),
        "js/decoEspacios.js: CUARTOS_DECO": lista(t("js/decoEspacios.js").split("export function")[0]),
        "js/semanal.js: CATALOGO_SEMANAL": re.search(
            rf'"id": ?"{c}"', t("js/semanal.js") + t("js/tienda.js")
        ),
        "js/semanal.js: TAM_SEMANALES": re.search(rf"\b{c}: ?\[ ?92", t("js/semanal.js") + t("js/render.js")),
        "js/nuestroCuarto.js: ESTILOS": re.search(rf'\[ "{c}", "', nuestro),
        "js/nuestroCuarto.js: VARIANTES": lista(variantes),
        "js/nuestroCuarto.js: MUEBLES_FONDO": re.search(rf"\n    {c}: \[ \[", nuestro),
        "js/nuestroCuarto.js: FOCOS": f'"{c}:farol"' in nuestro,
        "css/style.css: .con-cuarto": f':root[data-cuarto="{c}"] .con-cuarto::before' in t("css/style.css"),
        "css/fondos.css: .pantalla-encuentro": t("css/fondos.css").count(f'data-cuarto="{c}"') >= 4,
    }


def revisar(c):
    problemas = []
    sw = (RAIZ / "sw.js").read_text()
    for f, tam in archivos(c).items():
        if not (ASSETS / f).exists():
            problemas.append(f"FALTA  assets/{f}")
            continue
        real = Image.open(ASSETS / f).size
        if tam and real != tam:
            problemas.append(f"MAL    assets/{f} mide {real} y debe medir {tam}")
        if f"./assets/{f}" not in sw:
            problemas.append(f"FALTA  assets/{f} en sw.js (corre actualizar_sw.py)")
    for donde, esta in registro(c).items():
        if not esta and not (c in SIN_CAPAS and donde == "js/ventana_cuartos_datos.js"):
            problemas.append(f"FALTA  registrar en {donde}")
    fondo = ASSETS / f"pieza/{c}/fondo.png"
    if fondo.exists():
        hueco = leer(fondo)[..., 3] == 0
        hueco[18:79, 80:147] = False
        if hueco.any():
            y, x = np.argwhere(hueco)[0]
            problemas.append(
                f"MAL    fondo.png tiene {hueco.sum()} píxeles vacíos fuera del vidrio, desde x={x} y={y}"
            )
        # La repisa: ahí se apoyan la cámara y las decoraciones, con el filo parejo entre y=55 y y=58.
        filas = [np.unique(leer(fondo)[y, 165:236, :3], axis=0, return_counts=True)[1].max() for y in range(55, 59)]
        if max(filas) < 71 * 0.8:
            problemas.append("FALTA  la repisa en fondo.png (x de 160 a 235, y de 56 a 60)")
    if all((ASSETS / f).exists() for f in archivos(c)):
        ref, m = referencia(), medidas(c)
        print(f"{'medida':30}{c:>14}{'referencia':>18}")
        for k, v in m.items():
            valores = [r[k] for r in ref.values()]
            bajo, alto = min(valores), max(valores)
            holgura = max(0.1 * (alto - bajo), 0.05 * abs(alto))
            lejos = v < bajo - holgura or v > alto + holgura
            print(f"{k:30}{v:14.0f}{bajo:11.0f} a {alto:.0f}{'   LEJOS' if lejos else ''}")
            if lejos and c not in DIFERENTES:
                problemas.append(f"LEJOS  {k}: {v:.0f}, los de referencia van de {bajo:.0f} a {alto:.0f}")
    bien = "es de temática diferente a propósito" if c in DIFERENTES else "mide como los de referencia"
    print("\n" + ("\n".join(problemas) if problemas else f"BIEN: {c} está completo y {bien}"))
    return not problemas


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    if sys.argv[1] == "--referencia":
        tabla()
    else:
        sys.exit(0 if revisar(sys.argv[1]) else 1)
