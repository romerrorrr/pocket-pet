# Mochi: notas para quien haga contenido nuevo

Para cualquier agente o persona. La app es HTML, CSS y JavaScript sin compilar, en pixel art.

**Si vas a hacer un cuarto, lee completa [docs/cuartos/GUIA.md](docs/cuartos/GUIA.md) y mira sus imágenes antes de
dibujar.** Tiene las medidas, las paletas, los archivos, el registro en la app y los programas para dibujarlo y
revisarlo. Un cuarto nuevo debe verse hecho por la misma mano que los de referencia.

![Cuartos de referencia](docs/cuartos/referencia-dia.jpg)

## Temáticas de los cuartos: la regla del 15%

De todos los cuartos de la app, **solo un 15% aproximadamente puede tener una temática drásticamente
diferente**. Los demás siguen la vibra y las temáticas de los cuartos de referencia.

- **Cuartos de referencia, el ejemplo para todo lo que viene:** Apartment, Tea house, Houseboat, Cabin,
  Finca, Guatapé, Cartagena, Festival y Old bookshop. El modelo es el estilo que comparten todos, no uno
  en particular. Old bookshop es más nuevo, pero está hecho en esa misma línea.
- **Su vibra:** lugares reales, cotidianos y acogedores, de los que uno querría visitar o habitar.
- **Temáticas diferentes ya hechas:** Cloudtop Observatory, Visiting UFO, Treehouse y Deep-sea submarine (4 de 36).
  Cloudtop Observatory también le gustó mucho a la persona dueña de la app: es el
  ejemplo de cómo hacer uno diferente con la misma calidad y las mismas reglas de dibujo. Con 36 cuartos, cuatro temáticas diferentes siguen dentro del límite. No perder de vista la proporción
  a medida que se sumen cuartos.

Antes de proponer un cuarto, cuenta cuántos hay y cuántos se salen de esa vibra. Si uno más pasa del 15%,
propón uno en la línea de los de referencia.

### El estilo que comparten

- **Un lugar que se reconoce sin leer el nombre:** una casa de té, una cabaña con nieve, una finca
  cafetera, una librería en otoño.
- **Paleta corta y propia:** uno o dos colores mandan y se repiten en pared, muebles y objetos. En Tea
  house son los verdes, en Cartagena el coral con azul y amarillo, en Old bookshop el caramelo con borgoña.
- **Estructura:** pared con textura suave, zócalo de otro color o material, techo con vigas o remate, y
  piso de duela, baldosa o piedra.
- **Una pared protagonista detrás de la mascota:** la persiana de bambú de Tea house, la red de Houseboat,
  la chimenea de Cabin, la puerta amarilla de Guatapé, la arcada de Cartagena, el librero de Old bookshop.
- **Una ventana con carácter propio** sobre un mueble, con lámpara y planta. La vista cambia al amanecer,
  de día, al atardecer y de noche, y tiene movimientos pequeños.
- **Un objeto con historia en la esquina derecha:** los costales de café de Finca, la silla de mimbre de
  Cartagena, el fichero con ginkgo de Old bookshop.
- **Un tapete** con el cojín de la mascota encima.
- **Los objetos de siempre, hechos para ese cuarto:** la nevera, la tele, la mesa y los demás pueden cambiar
  bastante de forma y de tamaño, siempre con la misma estética. La nevera puede ser una mini nevera, como la de
  Firefly Express con su samovar encima, y la mesa puede ser alta. Se tienen que reconocer de un vistazo.
  Nunca copies los objetos de otro cuarto.
- **Contornos:** los fondos casi no llevan contorno negro. El contorno oscuro es para los objetos que se
  tocan.
- **El mismo lugar en todas las vistas:** el balcón y la vista de las visitas muestran el mismo paisaje y
  los mismos materiales que el cuarto.

### Antes de darlo por bueno

- `python3 herramientas/cuartos/revisar.py <id>` debe terminar en BIEN.
- Ponlo al lado de tres cuartos de referencia, a la misma hora. Debe parecer de la misma familia.
- Míralo al amanecer, de día, al atardecer y de noche, con las dos mascotas, y en las demás pantallas.
- **Muestra las capturas a la persona dueña de la app y espera su visto bueno.** Hasta entonces el cuarto vive
  en una rama: lo que entra a `main` se publica solo.

## Toda la app se siente como una sola

Lo más importante para la persona dueña de la app: que no parezca una reconstrucción de mil cosas diferentes.
Vale para cualquier pantalla, no solo para los cuartos.

- **Una sola mano:** pixel art dibujado a tamaño real, con pocos tonos por material y trama en vez de degradados
  lisos. Nada de imágenes pintadas o generadas y luego achicadas, ni transparencias a medias en los bordes.
  **No se permite arte generativo de IA, ni siquiera como base para convertirlo en sprites.**
- **Un solo tamaño de píxel por pantalla.** Se agranda parejo y sin suavizar (`image-rendering: pixelated`). Nunca
  estires un dibujo a una medida que deja unos píxeles más anchos que otros.
- **Letras:** Press Start 2P para títulos (`--fuente-display`) y Pixelify Sans para lo demás (`--fuente-cuerpo`).
- **Tarjetas y botones:** papel crema, contorno oscuro de 2 px, sombra dura y esquinas rectas. Usa las variables de
  `css/style.css` (`--papel`, `--crema`, `--tinta`…) antes de inventar un color.
- **El cuarto acompaña:** la nevera, los juegos, las cartas, el balcón y las visitas muestran el cuarto puesto.
- **Todos los balcones son un porche de frente:** techo, puerta a la izquierda, dos postes, baranda, ventana con
  jardinera a la derecha, banca, tapete y un objeto. `herramientas/cuartos/porches.py` ya tiene esa construcción.
- **La app es horizontal.** En vertical solo se ve el aviso de girar (`css/girar.css` y `js/girar.js`), con el cuarto puesto
  y quienes viven ahí. Tapa solo cualquier pantalla o diálogo que cuelgue de `<body>`: no agregues diseños para vertical ni otra
  regla para el aviso. Ejecutar `node tests/girar.mjs`.
- **Miniaturas:** recortes a tamaño real, nunca una captura reducida.

## Al agregar otras cosas (decoraciones, accesorios, peces)

- **El calendario de 2027** (tres peces, tres accesorios y tres decoraciones cada lunes, y uno o dos cuartos al mes) se
  genera con `herramientas/arte/calendario_2027.py`. Los cuartos se dibujan con `herramientas/cuartos/taller/`: un archivo por
  cuarto, `motor.py <id>` hace todas las imágenes y `registrar.py` los pone en la app. Lo que se mueve en cada ventana está en
  `js/ventanas2027.js`. Las semanas 35 a 44 (tanda china) salen de los archivos `*_china.py` de `herramientas/arte/`;
  sus fechas van en `FECHAS`, en `calendario_2027.py`. Las 45 a 48 (Zhuhai, Shanghái, Chengdu y Harbin) salen de los
  `*_ciudades.py`. Las 49 a 52
  (calabazas, Halloween, setas y café de gatos) salen de los `*_otono.py`.
- Lo demás se registra en `js/semanal.js`.
- **Los lugares de pesca** están en `LUGARES_PESCA`, en `js/pesca.js`: el libro, el álbum, el pez del día y los encargos los
  toman de ahí. Matcha Lake (`matcha`) es el bosque de cipreses de Qingshan, en Hangzhou: el fondo sale de
  `herramientas/arte/lago_matcha.py` y sus 162 peces y 6 objetos, con sus datos, de `peces_matcha.py` y
  `peces_matcha_raros.py`, que escribe `js/pecesMatcha.js`. Un legendario mide hasta 89 px de ancho: más grande se corta en el libro.
  Sus míticos (Conejo de Jade y Bixi) salen de `herramientas/guardian/miticos_matcha.py`. Los Amantes Mariposa se esculpen en
  `mariposas3.py` y se hornean como los eternos; su prólogo y su cinemática están en `js/prologoMariposas.js`. Ejecutar `node tests/lago-matcha.mjs`.
- **Peces chinos en West Lake (`lago`), colombianos en el Magdalena (`rio`).** Los colombianos sueltos, sin set, se dibujan en
  `herramientas/arte/peces_magdalena.py` y su fecha va en `EXTRAS`, en `calendario_2027.py`.
- **Peces eternos** (Kun Peng, Yin y Yang, Yuma, Fuzhu y Zhulong): van por encima de los celestiales. Se esculpen en 3D a tamaño real con
  `herramientas/guardian/escultura.py`, un módulo por pez (`kunpeng3.py`, `dual3.py`, `yuma3.py`, `fuzhu3.py`, `candela3.py`). Los animales con piel
  se modelan con `barro.py`, que funde los bultos en una sola pieza (compila `barro.c` con `cc`). `hornear.py <modulo> <id>` hace
  la secuencia, `fichas.py` las imágenes del libro y `rollos.py` el rollo vivo de Our Room. En `js/`: `introEterna.js` es lo que pasa antes de que salga del agua (cada
  uno tiene la suya), `pescaEterna.js` la picada, el cielo y la cinemática, `eternosMatcha.js` los lugares de Fuzhu y Zhulong, y `trazosEternos.js` lo que comparten. Los tiempos
  siguen la música. Dos eternos nunca comparten lugar y hora. La caña de Jade es la mejor, sin bonificación exclusiva para eternos. Ejecutar `node tests/eternos.mjs`.
- **Economía de pesca:** los míticos, celestiales y eternos dan 350, 700 y 1.200 monedas la primera vez por especie;
  las recapturas dan 75, 150 y 250. Celestiales y eternos ya en el libro pueden volver a picar con un tercio y un cuarto
  de su probabilidad respectivamente, sin garantía de espera. La primera captura mantiene su garantía, clima, caña y horarios.
  La caña eterna está retirada; las compras antiguas se convierten en Jade sin devolución de monedas.
  El premio se calcula antes de actualizar el libro y las cinemáticas muestran el importe real. Ejecutar `node tests/pesca-recapturas.mjs`.
- **Recuerdos de pesca:** en Collections → Fish book, los especiales ya atrapados permiten reproducir la cinemática original.
  Compartir el mismo camino visual de captura, sin ejecutar el cierre de partida ni volver a dar monedas, peces o recuerdos.
  Ejecutar `node tests/replay-capturas.mjs`.
- **Canciones:** todas las voces de una canción duran los mismos pasos. Ejecutar `node tests/estaciones.mjs`.
- **En el cuarto viven los dos personajes.** Ocupan de x 170 a 280, desde la repisa hasta el piso: ninguna decoración
  va ahí. Los sitios libres están en `ESPACIOS`, en `herramientas/arte/mueble.py`.
- **Ni los personajes, ni sus cojines, ni la valija tapan la mesa, la tele o la canasta.** Baozi es ancho: cuando viven
  juntos va en el cojín del centro y Mantou a la derecha, sin importar cuál eligió la persona. Los sitios salen de `asiento` y
  `lugarValija`, en `js/pieza.js`. Al agregar un cuarto o cambiar `lados`, ejecutar `node tests/asientos.mjs`.
- **Dos decoraciones nunca se enciman: una reemplaza a la otra.** El cuarto principal usa posiciones fijas diseñadas para su arte; no añadir arrastre libre. Las confirmaciones deben usar el diálogo de papel del juego, nunca alert/confirm/prompt nativos. Después de agregar o mover una, corre
  `node herramientas/cuartos/choques.cjs --escribir`: mide todas en todos los cuartos, escribe los pares que se turnan en
  `js/choquesDeco.js` y avisa si alguna queda detrás de un personaje.
- **Baozi sentado estira un pie hacia el frente y ese pie va delante de la ropa.** Al dibujar una prenda sentada, pásala
  por `detras_del_pie` de `herramientas/arte/mercado_flores.py`. Si la prenda usa el mismo dibujo de pie y sentado,
  agrégala a `TRAS_EL_PIE` en `js/personaje.js`.
- **La ropa con mangas las muestra también en Baozi de pie,** con puño y con las manos a la vista, como en Mantou:
  `herramientas/arte/mangas.py`.
- **El gesto especial de cada mascota** tiene cuadros propios: `herramientas/arte/gestos_mascotas.py` los dibuja en sus seis
  colores y `js/gestosMascota.js` tiene los tiempos y las partículas, iguales para el jardín y para el cuarto. Una mascota o un
  color nuevo también necesita el suyo. Ejecutar `node tests/gestos-mascotas.mjs`.
- **Lo que hacen las mascotas en el cuarto** está en `js/vidaMascotas.js`. Cada una tiene su rutina propia con los muebles
  (el gato busca el sol o el fuego, el dragón calienta el té, el búho se posa en la tele, el alien sale en la pantalla…): una
  mascota nueva necesita una que no tenga ninguna otra. **Cada cuarto nuevo necesita su hallazgo** en `js/hallazgosMascota.js`:
  una cosa pequeña de ese lugar que cae, rueda, flota o camina y con la que juegan todas. Con movimiento reducido se quedan
  tranquilas. Ejecutar `node tests/mascotas-cuartos.mjs`.
- **Las luces tienen que iluminar el entorno, no solamente el sprite.** Al añadir una lámpara, farol, fuego u objeto
  luminoso, registrar su posición y color reales en `js/iluminacion.js`; probar de día, al amanecer, al atardecer y
  de noche, también en Our Room si el objeto es movible, y mantener su animación sin halos de objetos retirados.
  Ejecutar `node tests/iluminacion.mjs`.
- **Baozi y Mantou reciben la misma luz y sus prendas también.** Aplicar el tinte sobre la figura
  compuesta, según su posición; nunca excluir a uno de la sombra del cuarto ni redibujarlo sin ella.
  Su sombra es `sombraApoyo`: sale de la figura y va pegada a lo que apoyan; una elipse suelta los hace ver flotando.
  Ejecutar `node tests/luz-personajes.mjs`.
- Las preguntas diarias viven en `js/preguntas.js`, `js/diario.js` y `js/preguntasExtra.js`: 365 de pareja y 365 del diario, en inglés natural. Nunca cambies ni reasignes IDs ya usados ni el texto de preguntas guardadas. Conserva el ciclo de fechas del diario (sin repetir durante 365 días, igual en ambos teléfonos) y prueba las migraciones con `node tests/preguntas-365.mjs`.
- Cada archivo nuevo o cambiado va en `sw.js` con su hash: `python3 herramientas/cuartos/actualizar_sw.py`.
  La instalación descarga lo ya publicado; la app abierta y con red adelanta hasta siete días. Las descargas parciales
  no invalidan el caché activo. No añadas recursos de una entrega futura al bloque permanente.
- **Abrir rápido:** `actualizar_sw.py` también anota cada módulo en `index.html` para que bajen juntos. En `sw.js`, la
  activación no debe esperar nada pesado (el caché viejo se borra después, con `limpiar_viejos`): mientras activa, la
  pantalla está negra. La pantalla de carga es `#screen:empty`, en `css/style.css`.
- Las fechas de lanzamiento también limitan los estilos nuevos de Our Room y la pesca. Los diseños ya guardados y
  capturas previas se conservan incluso al salir del modo de desbloqueo total.
- **Together** (cartas, sobres, regalos, dibujos, árbol, visitas) se explica en `docs/together.md`. El resumen de cada mes vive solo en
  "Our months": no crear otro. Los módulos nuevos de `js/` se agregan a mano en `HASHES` y `SHELL`, en `sw.js`.
- Pruebas: `for t in tests/*.mjs; do node "$t"; done`
