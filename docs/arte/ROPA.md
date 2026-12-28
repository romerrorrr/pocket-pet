# Anatomía de Baozi y Mantou — ropa y accesorios

El dueño decidió conservar todos los sprites originales del cuerpo. No cambiarlos para
facilitar la ropa. Dibujar los accesorios como pixel art por código; la excepción
anterior de IA para explorar una pose nueva terminó y no se aplica al vestuario.
Trabajar en 96 × 96, con el sprite original de la pose debajo en todo momento.

## Baozi

- De pie (`caras/cuerpo.png`): cuello bajo la cabeza, cuerpo estrecho, brazos
  que cuelgan visualmente detrás/junto al pecho, piernas separadas bajo la pelvis.
  Los brazos tienen poco contorno; no inventar brazos a partir de los pies ni
  aumentar artificialmente el pecho para justificar una prenda. El cuerpo llega
  hasta y69; el top termina por encima de la entrepierna.
- En reposo (`caras/cuerpo_sentado.png`, también `cuerpo_dormido.png`):
  está recostado, con **dos patas hacia delante**. La forma que sale a la izquierda
  de la pantalla es una pata, no un brazo. La pata cercana y grande se superpone
  al pecho/barriga. Su contorno superior, indicado por el dueño, empieza
  aproximadamente en (49,54), sube hasta (54,51) y baja hacia (58,56);
  las coordenadas son orientativas, no una nueva línea que deba pintarse en el cuerpo.
  La curva a la derecha y arriba es su cola.
- El bajo de una prenda de torso sigue la perspectiva y termina detrás del volumen
  de la pata cercana. Mantener las dos patas visibles; no vestir la cola ni usar
  la pata izquierda como manga. Es normal que el top se vea más corto por la
  superposición en reposo. No trasladar la silueta de pie hacia abajo.

## Mantou

- Su cuerpo original tiene perspectiva ligeramente girada. El centro visible de
  pecho y cadera no coincide necesariamente con el centro geométrico de su cabeza.
  Ajustar el cuello debajo de la barbilla y el talle según el contorno del torso,
  no centrar la ropa con una fórmula.
- De pie (`mantou/cuerpo.png`): cuello aproximadamente x41–55/y43;
  las manos llegan a y60–62 y las patas a y72. Mantener las manos y los pies
  legibles. Las mangas de ambos lados tienen su propio ancho y orientación.
- En reposo (`mantou/cuerpo_sentado.png`): el torso se gira; el brazo cercano
  se curva sobre el regazo desde aprox. x52/y48 hacia x44/y58. El otro brazo
  baja por el lado izquierdo de la imagen. La ropa termina sobre la cadera,
  por encima de las patas recogidas (y62–72). Si la prenda no cubre un brazo,
  dejar transparencia donde ese brazo pasa delante; si lleva mangas, dibujar
  la manga curvada sobre el trayecto real y dejar la mano original al final.
  No pegar un rectángulo frontal encima de la figura ni reutilizar la pose de pie.

## Revisión obligatoria del vestuario y del ajuste

1. Diseñar cuatro versiones de cada prenda de cuerpo (Baozi y Mantou,
   de pie y en reposo). Para accesorios de cabeza/cuello/cara, comprobar
   individualmente la posición en ambos personajes y ambas poses,
   y generar variantes adicionales cuando los anclajes cambien.
2. Utilizar colores, contorno y píxel nativo del juego. Primero identificar
   qué elementos son delante, detrás y visibles; recortar una silueta alfa
   por sí solo no resuelve la perspectiva ni el orden de las extremidades.
3. Revisar con `Personaje.capas` real, mostrando cada combinación sin suavizar,
   a tamaño de juego y ampliada. Comprobar que ninguna manga cubre una pata,
   que no haya material flotante, que el cuello y el bajo sigan la anatomía,
   y que las manos y pies que deban estar visibles lo estén.
4. Revisar reposo/dormido, inversión horizontal, movimiento, combinación con
   accesorios de otras zonas y su integración en cuartos. Si el conjunto
   depende de un cuarto, corregir su compatibilidad o no publicarlo.
5. Presentar los candidatos con las fuentes del juego, precio del catálogo y
   las cuatro poses. Compararlos con objetos existentes para evitar repetición.
   Si una sola variante no queda natural, rehacerla antes de presentar el set.
6. El contenido semanal se prepara en una rama nueva y se prueba para revisión.
   Mantener la estética y economía; aprobación explícita antes de publicar.
   No reactivar ni automatizar la entrega semanal sin validar este estándar
   primero con un lote piloto.
