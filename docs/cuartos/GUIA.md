# Cómo hacer un cuarto nuevo

Esta guía basta para hacer un cuarto con la misma estética sin haber visto los anteriores. La regla del 15% y el
estilo general están en [AGENTS.md](../../AGENTS.md). Aquí están las medidas y los pasos.

## 1. Mira la referencia

![De día](referencia-dia.jpg)
![De noche](referencia-noche.jpg)

Los nueve son la referencia, en conjunto. No copies uno: copia lo que comparten. Los fondos sin objetos están en
`assets/pieza/<id>/fondo.png` (el de Apartment, en `assets/pieza/fondo.png`). Ábrelos ampliados 4 veces, sin
suavizar, antes de dibujar.

## 2. Elige el tema

1. Cuenta los cuartos de `CUARTOS_DECO` en `js/decoEspacios.js` y aplica la regla del 15%.
2. Elige un lugar real, cotidiano y acogedor, en un momento concreto: "librería antigua en otoño", no "librería".
3. Responde estas cinco preguntas. Si alguna no tiene una respuesta concreta, cambia de tema.
   - ¿Qué pared protagonista va detrás de la mascota?
   - ¿Qué forma tiene la ventana y qué se ve por ella?
   - ¿Qué se mueve despacio afuera?
   - ¿Qué objeto con historia va en la esquina derecha?
   - ¿Qué dos colores mandan, y cuál es el acento?
4. Compara con los que ya existen. No repitas la combinación de colores ni la forma de la ventana de otro.

## 3. La plantilla

![Plantilla](plantilla.png)

El cuarto mide **360x160 píxeles** y la app lo agranda sin suavizar. Estas son las zonas de partida. Los objetos
pueden cambiar de forma y de caja en cada cuarto (mira "Objetos con forma propia" en la sección 5).

| Zona | Medida |
| --- | --- |
| Siempre visible en el teléfono | x 30 a 330, y 14 a 150. Lo importante va ahí |
| Techo o remate | y 0 a 12 |
| Pared | y 12 a 92 |
| Zócalo | y 92 a 118 |
| Piso | desde y 118 |
| Vidrio de la ventana | dentro de x 80 a 146, y 18 a 78, transparente (alfa 0). Puede ser arco, óvalo u octágono |
| Mueble bajo la ventana | x 69 a 157, y 86 a 118 |
| Lámpara de mesa | pantalla centrada en 86,71. La luz sale de 86,76 |
| Planta o florero | centrado cerca de x 99 a 105, sobre el mueble |
| Pared protagonista | x 155 a 245, y 12 a 118 |
| Repisa | x 160 a 235, y 56 a 60. La cámara y los recuerdos se apoyan en y 56 |
| Objeto de la esquina | x 326 a 360, sobre el piso |
| Tapete | trapecio de unos x 70 a 250, y 125 a 151 |
| Cojín | centro x 196, y 123 a 135, dibujado en el fondo |

El cojín tiene que conservar su forma, porque la app copia esas filas para la segunda mascota: en la fila 123 solo
las esquinas, a 21 px del centro; de la 124 a la 133 crece de 21 a 26 px por lado; la 134 va de -27 a +26 y la 135 de
-25 a +25. Está hecho en `herramientas/cuartos/libreria/cuarto.py`. Si el piso lo impide, usa un `cojin.png` de 52x13
y pon `cojin: true` en `js/pieza.js`, como Cabin.

## 4. Cómo se pinta

- **Píxel exacto.** Se dibuja a tamaño real. Nada de reducir imágenes, suavizar bordes, desenfocar ni usar
  degradados lisos. No uses imágenes generadas y achicadas: se nota enseguida.
- **De 3 a 5 tonos por material**, de sombra a luz. La sombra tira a frío u oscuro y la luz a cálido.
- **Degradados con trama 4x4** (`trama()` en `lib.py`), solo en cielo, sombras y luces.
- **La luz viene de arriba a la izquierda.** Borde claro arriba y a la izquierda, borde oscuro abajo y a la derecha.
- **Pared con motas sueltas** de un tono vecino, nunca plana ni con ruido fuerte.
- **Fondo sin contorno negro.** Las piezas se separan con el tono más oscuro de su propio material.
- **Objetos tocables con contorno oscuro** de 1 px (`1a100c`) y formas simples y gruesas.
- **Detalle con descanso.** Si la pared protagonista tiene mucho dibujo, la pared derecha y el zócalo van
  tranquilos. La mascota, negra o blanca, debe leerse de inmediato delante de su pared.
- **Dibuja el cuarto de día.** La app oscurece y pone la luz de la lámpara y del farol.

### Paletas de referencia

Los colores que más ocupan en cada fondo:

| Cuarto | Pared | Zócalo | Piso y tapete | Pared protagonista |
| --- | --- | --- | --- | --- |
| Apartment | `c8baa5` `beb09b` | `482f23` `3a261d` | `4a3024` `543729` | listones `583a2a` `6a4733` |
| Tea house | `cedcc2` `bed0b2` | `70985c` `527a4c` | `c8c27c` `b6b06c` | persiana de bambú `92b870` `70985c` |
| Houseboat | `b8ccba` `aac0b0` | `1c423e` `306258` | `264076` `c6a662` | red de pesca sobre `b8ccba` |
| Cabin | `cca062` `deb67a` | `407058` `2c5442` | `aca69c` `eee8d6` | chimenea `e8e0cc` `bcb8b0` |
| Finca | `e0b888` `d2a674` | `386c46` `245034` | `aa4032` `386c46` | tejido `cec074` `aa9c54` |
| Guatapé | `f0eee8` `e2ded6` | `f0c432` `2c9668` `2e62b0` | `ded4c0` `ac6854` | pared blanca con zócalos de colores |
| Cartagena | `ee988c` `e2847c` | `f4f4ee` `245896` | `d23430` `c86c4a` | arcada `d68058` `6e9682` |
| Festival | `f6e2aa` `ead094` | `7c181c` `e0b248` | `b62626` `6c6a74` | puerta roja `b62626` `e0b248` |
| Old bookshop | `a7bec3` `9ab2b7` | `8a5836` `a97143` | `8a5836` `98363b` | librero `2b1a14` `8a5836` `c98f58` |

La pared siempre es de tono claro o medio, con brillo de 160 a 240 sobre 255. Es lo que más separa a esta familia de
Cloudtop Observatory. `python3 herramientas/cuartos/revisar.py --referencia` muestra todas las medidas.

## 5. Los archivos

Todo va en `assets/`. `<m>` es `amanecer`, `dia`, `atardecer` y `noche`.

| Archivo | Tamaño | Qué es |
| --- | --- | --- |
| `pieza/<id>/fondo.png` | 360x160 | El cuarto sin objetos, con el vidrio transparente |
| `pieza/<id>/cortinas.png` | 360x160 | Lo que va delante de la ventana. Puede ir vacío |
| `pieza/<id>/ventana/<capa>_<m>.png` | 75x69 | Capas `cielo`, `lejos`, `medio` y `cerca`, con 4 px de margen por lado |
| `pieza/<id>/cielo_<m>.png` | 67x61 | Las cuatro capas juntas, sin el margen |
| `pieza/<id>/<objeto>.png` | el de su caja | `heladera`, `tele`, `mesita`, `balde`, `radio`, `radio_apagada`, `farol`, `farol_apagado`, `corcho`, `calendario`, `botiquin`, `camara`, `reloj` |
| `pieza/<id>/heladera_adentro.png` | 260x112 | La nevera abierta. A los lados se ve la pared y el piso de **este** cuarto |
| `pieza/<id>/vista_<m>.png` | 260x108 | La ventana de las visitas, sin la parte de abajo |
| `jardin/balcon_<id>_<m>.png` | 260x112 | El balcón, con puerta, baranda y banca en el mismo lugar que los demás |
| `jardin/vidrio_<id>.png` | 260x112 | Blanco donde se ve el paisaje: ahí caen la lluvia y la nieve |
| `encuentro/<id>_<m>.png` | 260x130 | La ventana grande donde llegan las visitas |
| `encuentro/<id>_vidrio.png` | 260x130 | Blanco donde se ve el paisaje |
| `cuarto2/{pared,zocalo,piso}_<id>.png` | cerca de 48x40, 26 de alto, 42 de alto | Texturas que se repiten sin costura en Our Room |
| `cuarto2/<id>_ventana.png` y `_amanecer`, `_atardecer`, `_noche` | recorte | La ventana con su mueble |
| `cuarto2/<id>_<pieza>.png` | recorte | La pared protagonista y el objeto de la esquina, como muebles |
| `tienda/cuarto_<id>.png` | 92x52 | Recorte de la ventana a tamaño real, sin reducir |

- **Dibuja los objetos para este cuarto.** No copies los de otro: Firefly Express tenía la lámpara y el reloj azules
  de Pottery studio, y se sentía armado con piezas sueltas.
- **El letrero rojo de la pared** (`cartel.png`) es el mismo en todos. No lo dibujes.
- **La pantalla de la tele, la hoja del calendario, las manecillas y el centro del corcho los pinta la app.**
  Deja esas zonas como en el original.
- **El balcón y la ventana de las visitas son el mismo lugar que el cuarto:** mismo paisaje, misma pared y mismos
  materiales. De noche se encienden las ventanas y el farol.

### Objetos con forma propia

La nevera puede ser una mini nevera, la mesa puede ser alta y la tele puede ir en otro mueble. Si un objeto cambia
de tamaño o de lugar, pon su caja (x inicial, y inicial, x final, y final) en `js/pieza.js`:

```js
expreso: {
    objetos: { heladera: [ 33, 57, 62, 119 ] },   // la original es [ 33, 38, 62, 119 ]
    pantalla: [ 8, 11 ],                          // opcional: esquina de la pantalla dentro de la tele
```

La app dibuja el objeto ahí y mueve su zona para tocar. Las cajas originales están en `js/pieza_datos.js`. El
ejemplo completo es `herramientas/cuartos/expreso.py`. Límites:

- El PNG mide exactamente lo que su caja, y `revisar.py` lo comprueba.
- Lo que va en el piso se apoya donde antes: nevera en y 119, tele en 127, mesa en 134 y canasta en 129.
- No tapes a las mascotas ni la ventana, y deja a cada objeto su propio espacio para tocarlo.
- La pantalla de la tele mide siempre 38x24. El reloj necesita 21x21 con el centro libre. El calendario lleva el
  número 11 px debajo de su borde superior. El corcho deja libre su interior, a 8 px de los lados.
- Si algo queda vacío, úsalo: sobre la mini nevera del tren hay un samovar y un vaso de té.
- Revisa el cuarto con todas las decoraciones puestas. Si una choca, muévela en `decos` de ese cuarto.

### El balcón y la nevera abierta

- `porches.py` dibuja el balcón. Agrega el cuarto a `CUARTOS` con sus colores y las funciones de su techo, zócalo,
  puerta, baranda y objeto, y pon el paisaje de 260x72 en `paisajes/<id>_<m>.png`.
- `neveras.py` hace la nevera abierta con el marco, los estantes, la pared y el piso del cuarto.

## 6. Dibújalo con las herramientas

Necesitas Python 3 con `pillow` y `numpy`, y Node con Playwright y Chromium para las capturas. Trabaja en una rama.

```bash
cp -r herramientas/cuartos/libreria herramientas/cuartos/<id>
cd herramientas/cuartos/<id>
# paleta.py: cambia ID, los materiales y los colores del paisaje
# cuarto.py: fondo, cortinas y ventana
# objetos.py: los 13 objetos y la nevera abierta
# vistas.py: balcón, visitas, Our Room y miniatura
python3 cuarto.py && python3 objetos.py && python3 vistas.py
```

`libreria/` es un ejemplo completo que funciona: corre esos tres programas y obtienes los archivos de Old bookshop.
Aprovecha la estructura, las posiciones y las texturas, y **cambia el dibujo**. Si el resultado parece la librería
con otros colores, no está listo.

## 7. Regístralo en la app

Busca `libreria` en cada archivo para ver el ejemplo real.

| Archivo | Qué agregar |
| --- | --- |
| `js/pieza.js` | En `CUARTOS`: `<id>: { luces: { farol: [ 246, 24, 92, [ 255, 206, 132 ] ] }, jardinera: [ 99, 72 ] }`. El farol es x, y, radio y color de la luz. `jardinera` es donde la app pinta las plantas del balcón vistas por la ventana: cuatro en fila, cada 7 px, apoyadas en esa y. Opcionales: `jardineraColor` (brillo, base y sombra de la matera), `objetos` y `pantalla` |
| `js/ventana_cuartos_datos.js` | `<id>` con un objeto por momento. Guarda ahí las posiciones que use la animación |
| `js/ventana.js` | En `dibujarCuarto`: uno o dos movimientos pequeños, entre las capas |
| `js/semanal.js` | La ficha en `CATALOGO_SEMANAL` (nombre y texto en inglés, precio 900, `semana` 99 y en `fecha` el día en que sale a la venta) y `<id>:[92,52]` en `TAM_SEMANALES` |
| `js/decoEspacios.js` | El id en `CUARTOS_DECO` |
| `js/nuestroCuarto.js` | `ESTILOS`, cada lista de `VARIANTES`, `MUEBLES_FONDO`, `FOCOS` (farol y ventana), y `"x:<id>_ventana"` en las dos listas que eligen la imagen del amanecer |
| `css/style.css` | La línea de `.con-cuarto::before`. Sin ella, la nevera, los juegos y las cartas muestran Apartment detrás |
| `css/fondos.css` | Las cuatro líneas de `.pantalla-encuentro` |
| `js/climaAfuera.js` y `js/main.js` | Opcional: el mismo movimiento en el balcón y en las visitas |

Al final corre `python3 herramientas/cuartos/actualizar_sw.py`. Actualiza `sw.js`, que es lo que descarga la app
instalada. Repítelo después de cada cambio.

## 8. Revísalo

```bash
python3 herramientas/cuartos/revisar.py <id>     # archivos, registro y medidas contra la referencia
node herramientas/cuartos/capturas.cjs <id>      # 16 pantallas en /tmp/cuarto-<id>
python3 herramientas/cuartos/hojas.py <id>       # las junta en tres hojas
for t in tests/*.mjs; do node "$t"; done
```

`revisar.py` debe terminar en BIEN. Si dice LEJOS, el cuarto se sale de la familia en esa medida: corrige el dibujo,
no el revisor. Después **mira** las hojas y contesta:

- [ ] Junto a Cabin, Tea house y Cartagena, ¿parece de la misma familia?
- [ ] ¿Se entiende qué lugar es sin leer el nombre?
- [ ] ¿Las dos mascotas se leen bien delante de su pared?
- [ ] ¿La cámara, el reloj, el calendario y el tocadiscos se apoyan bien y no tapan nada importante?
- [ ] ¿El amanecer, el día, el atardecer y la noche se distingen por la ventana?
- [ ] ¿El balcón, las visitas y la nevera muestran este cuarto y no otro?
- [ ] ¿La pared, el zócalo y el piso de Our Room se repiten sin que se note la unión?
- [ ] ¿Es distinto de los que ya existen?

## 9. Muéstralo antes de publicarlo

Enseña las tres hojas a la persona dueña de la app y espera su visto bueno. Todo lo que entra a `main` se publica
solo. Cuando un cuarto quede aprobado y siga esta línea, agrégalo a los de referencia en `AGENTS.md`, en
`REFERENCIA` de `revisar.py` y en la tabla de paletas.
