"""Arma todos los archivos de un cuarto de 2027 a partir de su descripción.

Cada cuarto es una clase en su propio archivo (panaderia.py, ovni.py…) que hereda de `Cuarto` y dibuja lo suyo:
pared, piso, muro protagonista, ventana, mueble, esquina, objetos, paisaje y porche. Aquí solo se juntan las
piezas y se recortan para el cuarto, el balcón, las visitas, Our Room y la tienda.

Uso: python3 herramientas/cuartos/taller/motor.py <id> [<id> ...]     (sin nombres, dibuja todos)"""

import importlib
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paisaje as pa
import porches
from texturas import MO, SALIDA, VACIO, Lienzo, abrir_hueco, color, forma, marco, tinte, trama

AQUI = Path(__file__).resolve().parent
IDS = (
    "panaderia ovni correo discos invernadero pintura barichara wuzhen relojeria arbol botica heladeria "
    "tayrona submarino faro costura suzhou xian urumqi chaoshan zhuhai shanghai chengdu harbin"
).split()


class Cuarto:
    id = ""
    X = "1a100c"  # contorno de los objetos
    foco = 93  # dónde empieza, dentro del paisaje de 260, lo que se ve por la ventana del cuarto
    alto_foco = 3
    horizonte = 48
    cielos = None
    sol = (150, 18)
    nubes = ((84, 14, 30), (150, 21, 24), (26, 25, 20), (206, 12, 26))
    marco_capas = ()
    marco_borde = None
    marco_visita = None
    muro_id = ("muro", "Feature wall", "Furniture", "piso")
    esquina_id = ("esquina", "Corner", "Furniture", "piso")
    ventana_nombre = "Window & cabinet"
    luces_porche = ((22, 34, 44), (240, 40, 60))

    # --- lo que cada cuarto dibuja
    def pared(self, l, x, y, w, h): ...
    def zocalo(self, l, x, y, w, h): ...
    def piso(self, l, x, y, w, h, plano=False): ...
    def techo(self, l, w): ...
    def izquierda(self, l): ...
    def muro(self, l): ...
    def mueble(self, l): ...
    def esquina(self, l): ...
    def adornos(self, l): ...
    def tapete(self, l): ...
    def cortinas(self, l): ...
    def hueco(self, x, y): return 80 <= x < 147 and 18 <= y < 79
    def barrotes(self, l, h): ...
    def sobre_marco(self, l): ...
    def hueco_visita(self, x, y): return 32 <= x < 228 and 12 <= y < 77
    def barrotes_visita(self, l, h): ...
    def visita(self, l): ...
    def lejos(self, l, luces): ...
    def medio(self, l, luces): ...
    def cerca(self, l, luces): ...
    def objetos(self): return {}

    # --- cuarto
    def _hueco(self):
        return forma(360, 160, lambda x, y: 80 <= x < 147 and 18 <= y < 79 and self.hueco(x, y))

    def ventana(self, l):
        h = self._hueco()
        marco(l, h, self.marco_capas, self.marco_borde)
        self.barrotes_y_vidrio(l, h)
        self.sobre_marco(l)

    def barrotes_y_vidrio(self, l, h):
        abrir_hueco(l, h)
        self.barrotes(l, h)

    def sombra_piso(self, l):
        for x in range(360):
            for y in range(118, 123):
                if trama(x, y) < 0.8 - (y - 118) * 0.2:
                    r, g, b, a = l.p[x, y]
                    l.p[x, y] = (int(r * 0.72), int(g * 0.7), int(b * 0.72), a)

    def fondo(self):
        l = Lienzo(360, 160)
        self.pared(l, 0, 10, 360, 84)
        for y in range(12, 20):
            for x in range(360):
                if trama(x, y) < 0.7 - (y - 12) * 0.09:
                    r, g, b, a = l.p[x, y]
                    l.p[x, y] = (int(r * 0.88), int(g * 0.87), int(b * 0.89), a)
        self.techo(l, 360)
        self.zocalo(l, 0, 92, 360, 26)
        self.piso(l, 0, 118, 360, 42)
        self.sombra_piso(l)
        self.tapete(l)
        self.izquierda(l)
        self.muro(l)
        self.ventana(l)
        self.mueble(l)
        self.esquina(l)
        self.adornos(l)
        return l

    # --- paisaje
    def capas(self, momento):
        out = [pa.cielo(momento, self.horizonte, self.cielos, self.sol, self.nubes)]
        for f in (self.lejos, self.medio, self.cerca):
            l, luces = Lienzo(pa.W, pa.H), []
            f(l, luces)
            t = Lienzo(pa.W, pa.H)
            t._usar(pa.pasar_a(l.img, momento))
            pa.encender(t, luces, momento)
            out.append(t)
        return out

    # --- porche: datos para porches.py
    def datos_porche(self):
        return dict(
            muro=self.pared,
            zocalo=lambda l, c, x, w: self.zocalo(l, x, 56, w, 24),
            suelo=lambda l, c: self.piso(l, 0, 80, 260, 32),
            alero=11,
            **self.porche(),
        )

    # --- visitas
    def cuarto_visita(self, momento):
        l = Lienzo(260, 130)
        self.pared(l, 0, 0, 260, 82)
        t = Lienzo(360, 20)
        self.techo(t, 360)
        l.pegar(t.img.crop((0, 6, 260, 12)), 0, 0)
        self.zocalo(l, 0, 80, 260, 50)
        h = forma(260, 130, lambda x, y: 32 <= x < 228 and 12 <= y < 77 and self.hueco_visita(x, y))
        marco(l, h, self.marco_visita or self.marco_capas, self.marco_borde)
        l.rect(0, 80, 0, 0, "000000")
        abrir_hueco(l, h)
        self.barrotes_visita(l, h)
        self.visita(l)
        tinte(l, momento, [(36, 20, 80), (224, 20, 80)])
        return l

    # --- todo
    def dibujar(self):
        g, pieza = self.id, f"pieza/{self.id}"
        for d in (f"{pieza}/ventana", "jardin", "encuentro", "cuarto2", "tienda"):
            (SALIDA / d).mkdir(parents=True, exist_ok=True)
        fondo, cort = self.fondo(), Lienzo(360, 160)
        self.cortinas(cort)
        fondo.guardar(f"{pieza}/fondo.png")
        cort.guardar(f"{pieza}/cortinas.png")
        c, registro = self.datos_porche(), {}
        for mo in MO:
            capas = self.capas(mo)
            x, y = self.foco, self.alto_foco
            junto = Lienzo(75, 69)
            for n, capa in zip(("cielo", "lejos", "medio", "cerca"), capas):
                r = Lienzo(75, 69)
                r._usar(capa.img.crop((x, y, x + 75, y + 69)))
                r.guardar(f"{pieza}/ventana/{n}_{mo}.png")
                junto.pegar(r, 0, 0)
            cielo = junto.img.crop((4, 4, 71, 65))
            cielo.save(SALIDA / f"{pieza}/cielo_{mo}.png")
            todo = Lienzo(pa.W, pa.H)
            for capa in capas:
                todo.pegar(capa, 0, 0)
            # balcón
            p = porches.porche(c, mo)
            z = Lienzo(260, 112)
            z.pegar(todo, 0, 8)
            z.pegar(p, 0, 0)
            z.img.convert("RGB").save(SALIDA / f"jardin/balcon_{g}_{mo}.png")
            # visitas
            e = self.cuarto_visita(mo)
            z = Lienzo(260, 130)
            z.pegar(todo, 0, 10)
            z.pegar(e, 0, 0)
            z.img.convert("RGB").save(SALIDA / f"encuentro/{g}_{mo}.png")
            z.img.convert("RGB").crop((0, 0, 260, 108)).save(SALIDA / f"{pieza}/vista_{mo}.png")
            if mo == "dia":
                _mascara(p).guardar(f"jardin/vidrio_{g}.png")
                _mascara(e).guardar(f"encuentro/{g}_vidrio.png")
                v = Lienzo(360, 160)
                v.img.paste(cielo, (80, 18))
                v.pegar(fondo, 0, 0)
                v.pegar(cort, 0, 0)
                v.img.crop((67, 23, 159, 75)).save(SALIDA / f"tienda/cuarto_{g}.png")
            # ventana de Our Room
            v = Lienzo(360, 160)
            self.ventana(v)
            h = self._hueco()
            self.mueble(v)
            v.pegar(cort, 0, 0)
            f = Lienzo(360, 160)
            f.img.paste(cielo, (80, 18))
            for j in range(18, 79):
                for i in range(80, 147):
                    if not h[j, i]:
                        f.p[i, j] = VACIO
            f.pegar(v, 0, 0)
            caja = _caja(f)
            registro["ventana"] = caja
            f.img.crop(caja).save(SALIDA / f"cuarto2/{g}_ventana{'' if mo == 'dia' else '_' + mo}.png")
        # muebles de Our Room
        for n, dibuja in ((self.muro_id[0], self.muro), (self.esquina_id[0], self.esquina)):
            t = Lienzo(372, 160)
            dibuja(t)
            t.img.crop(_caja(t)).save(SALIDA / f"cuarto2/{g}_{n}.png")
        for n, dibuja, w, h in (("pared", self.pared, 48, 40), ("zocalo", self.zocalo, self.ancho_zocalo, 26)):
            t = Lienzo(w, h)
            dibuja(t, 0, 0, w, h)
            t.guardar(f"cuarto2/{n}_{g}.png")
        t = Lienzo(64, 42)
        self.piso(t, 0, 0, 64, 42, True)
        t.guardar(f"cuarto2/piso_{g}.png")
        # objetos
        registro["objetos"] = {}
        for n, o in self.objetos().items():
            o.guardar(f"{pieza}/{n}.png")
            registro["objetos"][n] = (o.w, o.h)
        self.nevera_abierta().guardar(f"{pieza}/heladera_adentro.png")
        ruta = AQUI / "registro.json"
        r = json.loads(ruta.read_text()) if ruta.exists() else {}
        r[g] = dict(
            registro,
            muro=self.muro_id,
            esquina=self.esquina_id,
            nombre_ventana=self.ventana_nombre,
        )
        ruta.write_text(json.dumps(r, indent=1, ensure_ascii=False, sort_keys=True) + "\n")

    ancho_zocalo = 48
    nevera_marco = ("8a8a8a", "b0b0b0")

    def nevera_abierta(self):
        """Los estantes de siempre, con el marco del cuarto, y su pared y su piso a los lados."""
        from lib import ASSETS

        l = Lienzo.abrir(ASSETS / "pieza/cabana/heladera_adentro.png")
        lado = Lienzo(260, 112)
        self.pared(lado, 0, 0, 260, 58)
        self.zocalo(lado, 0, 56, 260, 24)
        self.piso(lado, 0, 80, 260, 32)
        m, e = (color(c)[:3] for c in self.nevera_marco)
        k = max(m)
        for y in range(l.h):
            for x in range(l.w):
                if x < 62 or x >= 233:
                    d = 62 - x if x < 62 else x - 232
                    r, g, b, a = lado.p[x, y]
                    s = 0.62 if d < 5 and trama(x, y) < 1 - d / 6 else 0.86
                    l.p[x, y] = (int(r * s), int(g * s), int(b * s), 255)
                    continue
                r, g, b, _ = l.p[x, y]
                if g > r + 20 and g > b:
                    l.p[x, y] = tuple(min(255, int(q * g / 112 * (1.0 if k < 200 else 0.9))) for q in m) + (255,)
                elif r > g + 25 and r > 150 and b < 150 and 40 < y < 82 and x < 195 and g < 175:
                    l.p[x, y] = e + (255,)
        return l


def _caja(l):
    a = np.array(l.img)[:118, :, 3] > 0
    ys, xs = np.where(a)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, 118 if ys.max() >= 114 else int(ys.max()) + 1


def _mascara(g):
    v = Lienzo(g.w, g.h)
    for y in range(g.h):
        for x in range(g.w):
            if not g.hay(x, y):
                v.punto(x, y, "ffffff")
    return v


def cuarto(nombre):
    return importlib.import_module(nombre).CUARTO()


if __name__ == "__main__":
    for nombre in sys.argv[1:] or [i for i in IDS if (AQUI / f"{i}.py").exists()]:
        cuarto(nombre).dibujar()
        print(nombre, "listo")
