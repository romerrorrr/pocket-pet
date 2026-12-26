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

- `python3 herramientas/cuartos/revisar.py <id>` debe terminar en BIEN.
- Ponlo al lado de tres cuartos de referencia, a la misma hora. Debe parecer de la misma familia.
- Míralo al amanecer, de día, al atardecer y de noche, con las dos mascotas, y en las demás pantallas.
- **Muestra las capturas a la persona dueña de la app y espera su visto bueno.** Hasta entonces el cuarto vive
  en una rama: lo que entra a `main` se publica solo.

## Al agregar otras cosas (decoraciones, accesorios, peces)

- Se registran en `js/semanal.js`. Una decoración que se cruza con otra en el mismo espacio va como par en
  `js/decoEspacios.js`.
- Cada archivo nuevo o cambiado va en `sw.js` con su hash: `python3 herramientas/cuartos/actualizar_sw.py`.
- Pruebas: `for t in tests/*.mjs; do node "$t"; done`
