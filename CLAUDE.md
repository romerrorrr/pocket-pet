# Notas para quien haga contenido nuevo

## Temáticas de los cuartos: la regla del 15%

De todos los cuartos de la app, **solo un 15% aproximadamente puede tener una temática drásticamente
diferente**. Los demás siguen la vibra y las temáticas de los cuartos de referencia.

- **Cuartos de referencia, el ejemplo para todo lo que viene:** Apartment, Tea house, Houseboat, Cabin,
  Finca, Guatapé, Cartagena, Festival y Old bookshop. El modelo es el estilo que comparten todos, no uno
  en particular. Old bookshop es más nuevo, pero está hecho en esa misma línea.
- **Su vibra:** lugares reales, cotidianos y acogedores, de los que uno querría visitar o habitar.
- **Temática diferente ya hecha:** Cloudtop Observatory. Con 12 cuartos, el 15% son uno o dos, así que
  los siguientes deben seguir a los de referencia.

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
- **Los objetos de siempre con el material del cuarto:** la nevera, la tele, la mesita y los demás conservan
  su tamaño y su lugar. Cambian la madera, el color y algún detalle.
- **Contornos:** los fondos casi no llevan contorno negro. El contorno oscuro es para los objetos que se
  tocan.
- **El mismo lugar en todas las vistas:** el balcón y la vista de las visitas muestran el mismo paisaje y
  los mismos materiales que el cuarto.

### Antes de darlo por bueno

- Ponlo al lado de tres cuartos de referencia, a la misma hora. Debe parecer de la misma familia.
- Míralo al amanecer, de día, al atardecer y de noche, con las dos mascotas.
- Muéstralo y espera el visto bueno antes de agregarlo a la app.

## Al agregar un cuarto o un set

- Las piezas nuevas se registran en `js/semanal.js`. Los cuartos también en `js/pieza.js`, `js/ventana.js`,
  `js/ventana_cuartos_datos.js`, `js/nuestroCuarto.js`, `js/decoEspacios.js` y `css/fondos.css`.
- Un cuarto necesita además su balcón (`assets/jardin`), la vista de las visitas (`assets/encuentro`), sus
  piezas para Our Room (`assets/cuarto2`) y la miniatura de la tienda (`assets/tienda`).
- Las pantallas con el cuarto borroso detrás (nevera, menú de juegos, cartas, palabra del día, primeros
  planos y el borde del balcón) toman el fondo de `.con-cuarto::before` en `css/style.css`. Cada cuarto
  necesita su línea ahí, o se ve Apartment.
- `node tests/fondos-cuartos.mjs` revisa que cada cuarto tenga su fondo en todas las pantallas.
- Cada archivo nuevo o cambiado va en `sw.js` con su hash. `node tests/service-worker.mjs` revisa los del
  código.
