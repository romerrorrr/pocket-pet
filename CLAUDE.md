# Notas para quien haga contenido nuevo

## Temáticas de los cuartos: la regla del 15%

De todos los cuartos de la app, **solo un 15% aproximadamente puede tener una temática drásticamente
diferente**. Los demás siguen la vibra y las temáticas de los cuartos originales.

- **Cuartos originales (la referencia):** Apartment, Tea house, Houseboat, Cabin, Finca, Guatapé,
  Cartagena y Festival.
- **Su vibra:** lugares reales, cotidianos y acogedores, de los que uno querría visitar o habitar.
- **El ejemplo a seguir para todo lo que viene:** Old bookshop (`libreria`). Es un cuarto nuevo hecho en la
  línea de los originales. Míralo antes de empezar otro.
- **Temática diferente ya hecha:** Cloudtop Observatory. Con 12 cuartos, el 15% son uno o dos, así que
  los siguientes deben seguir a los originales.

Antes de proponer un cuarto, cuenta cuántos hay y cuántos se salen de la vibra original. Si uno más
pasa del 15%, propón uno en la línea de los originales.

### Cómo se ven los originales

- Pared clara con textura, zócalo de otro color, techo con vigas o remate, y piso de duela, baldosa o piedra.
- Una pared protagonista detrás de la mascota (listones, persiana, red, chimenea, guadua, arcada, puerta).
- Una ventana con carácter propio sobre un mueble, con lámpara y planta, y una vista que cambia al
  amanecer, de día, al atardecer y de noche.
- Un objeto con historia en la esquina derecha y un tapete con el cojín dibujado encima.
- Los fondos casi no llevan contorno negro. El contorno oscuro es para los objetos que se tocan.

### El ejemplo: Old bookshop

Sirve de modelo por cómo aplica la vibra original, no para copiar su tema ni sus colores.

- **Tema:** un lugar que existe y al que uno querría entrar, en un momento concreto: una librería antigua
  en otoño. Se entiende sin leer el nombre.
- **Paleta corta:** pared azul grisácea clara, madera caramelo, y borgoña, mostaza y verde azulado como
  acentos. Los mismos colores se repiten en cortinas, tapete, libros y objetos.
- **Pared protagonista:** el librero hasta el techo con su escalera, detrás de la mascota.
- **Ventana:** cortinas y vitral, y abajo un mueble bajo con libros, lámpara y una rama de ginkgo.
- **Vista con vida:** cae hojarasca, pasa una bicicleta cada tanto y de noche se encienden la farola y las
  casas. Son movimientos pequeños, uno o dos a la vez.
- **Rincón con historia:** un fichero de biblioteca con un ginkgo en maceta.
- **Objetos de siempre con el material del cuarto:** la nevera, la tele, la mesita, el corcho y los demás
  conservan su forma, su tamaño y su lugar. Cambian la madera, el color y algún detalle.
- **El mismo lugar en todas las vistas:** el balcón es la entrada de la librería con su toldo, y la vista de
  las visitas usa la misma calle, las mismas cortinas y el mismo vitral.

Está en `assets/pieza/libreria`, `assets/jardin/balcon_libreria_*.png`, `assets/encuentro/libreria_*.png` y
`assets/cuarto2/*libreria*.png`.

### Antes de darlo por bueno

- Ponlo al lado de tres cuartos originales, a la misma hora. Debe parecer de la misma familia.
- Míralo al amanecer, de día, al atardecer y de noche, con las dos mascotas.
- Muéstralo y espera el visto bueno antes de agregarlo a la app.

## Al agregar un cuarto o un set

- Las piezas nuevas se registran en `js/semanal.js`. Los cuartos también en `js/pieza.js`, `js/ventana.js`,
  `js/ventana_cuartos_datos.js`, `js/nuestroCuarto.js`, `js/decoEspacios.js` y `css/fondos.css`.
- Un cuarto necesita además su balcón (`assets/jardin`), la vista de las visitas (`assets/encuentro`), sus
  piezas para Our Room (`assets/cuarto2`) y la miniatura de la tienda (`assets/tienda`).
- Cada archivo nuevo o cambiado va en `sw.js` con su hash. `node tests/service-worker.mjs` revisa los del
  código.
