# Notas para quien haga contenido nuevo

## Temáticas de los cuartos: la regla del 15%

De todos los cuartos de la app, **solo un 15% aproximadamente puede tener una temática drásticamente
diferente**. Los demás siguen la vibra y las temáticas de los cuartos originales.

- **Cuartos originales (la referencia):** Apartment, Tea house, Houseboat, Cabin, Finca, Guatapé,
  Cartagena y Festival.
- **Su vibra:** lugares reales, cotidianos y acogedores, de los que uno querría visitar o habitar.
- **Temática diferente ya hecha:** Cloudtop Observatory. Con 11 cuartos, el 15% son uno o dos, así que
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

## Al agregar un cuarto o un set

- Las piezas nuevas se registran en `js/semanal.js`. Los cuartos también en `js/pieza.js`, `js/ventana.js`,
  `js/nuestroCuarto.js`, `js/decoEspacios.js` y `css/fondos.css`.
- Un cuarto necesita además su balcón (`assets/jardin`), la vista de las visitas (`assets/encuentro`) y sus
  piezas para Our Room (`assets/cuarto2`).
- Cada archivo nuevo o cambiado va en `sw.js` con su hash. `node tests/service-worker.mjs` revisa los del
  código.
