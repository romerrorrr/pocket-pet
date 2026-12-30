# Minijuegos · pruebas y decisiones

El acceso a Minigames está en el cuaderno de colecciones. El álbum vive aquí para no duplicar el catálogo de especies ni ocupar espacio en el menú de la tele. Conserva las 100 últimas postales, con fecha local, tamaño y condiciones. Son datos de partida que usan las ilustraciones del juego, sin fotos personales. Las copas quedan en el cuaderno. No hay trofeos físicos ni cambios en el restaurante.

## Dibujos de la sección

La portada, los sellos de cada juego, las postales y la copa usan `sellos.png`, `pegatina_*.png`, `cintas.png`, `iconos_mini.png`, `copa_tejo.png` y `matasellos.png`, hechos con `herramientas/arte/sellos_minijuegos.py`. Todo se muestra exactamente al doble. Cada meta de `goals` tiene su sello en la misma posición de la fila de su juego: al sumar una meta hay que dibujar su motivo.

## Partidas y progreso

- Festival Fever · Last Light. Solo puntúa la fila al llegar a cero. Salir antes abandona la partida. Un corte suelta la cola y un choque frontal suelta toda la fila. Los dorados se triplican al recogerlos, también al rescatarlos. El combo hasta ×32 y los dobles de Fever y del poder verde afectan a las luces rojas nuevas. Las rojas recuperadas devuelven su valor anterior. Tras 36 luces se agrupan por color, todas siguen en riesgo. La corona indica el grupo dorado suelto más valioso si supera ocho puntos. El máximo de la ronda es informativo. Las monedas siguen calculándose por luces conservadas.
- Steamer Stack mantiene las dificultades y la progresión entre pisos. Cada recorrido es uniforme. Probar los pisos 27, 31 y 63, pausa y vuelta. Los materiales se abren con 14, 49 y 92 pisos.
- En Tejo la mecha dorada conserva su posición desde el lanzamiento y retoma el movimiento al apuntar. Tres victorias contra rivales distintos en la misma semana local desde el lunes dan una copa. Un empate no cuenta como derrota.
- En un mismo teléfono juegan dos personas por turnos. Tejo tiene nueve lanzamientos por persona y Rana diez. Se excluyen estas partidas de la economía, misiones, copas y récords individuales. Las cinco mesas comparten la geometría de Rana y varían los objetivos dorados y los acabados.
- Los cuatro mercados de Snack Rain tienen elección manual, rotación y sello al completar un pedido. After Hours se abre con tres recetas. Sus tres bebidas sin alcohol son guiadas, fuera del programa de 32 recetas.
- Pesca conserva la tirada especial de las cañas. Las especies míticas aún no registradas pesan 5 frente a 4 dentro de esa tirada. Un intento fallido bloquea la tirada mítica de esa orilla 24 horas y una captura especial durante cinco días. Los eventos diarios por orilla multiplican por 1,12 el peso ordinario de rareza 3 o superior, sin cambiar la tirada celestial.
- La mejor partida diaria por juego paga la diferencia hasta 15 monedas. Siguen los cinco extras diarios compartidos. Un guardado anterior con la primera partida cobrada conserva ese cobro.

## Revisión en iPhone

Abrir desde inicio en horizontal, jugar con ambos personajes, pausar, bloquear y volver. Revisar el ritmo con el dedo y con sensores, los controles de cierre y repetición, el modo sin conexión y la recuperación tras recargar. Probar la puntería del último turno y las imágenes del álbum con lluvia. Confirmar si 80 faroles es una meta alcanzable con controles normales antes de ajustar los retos.

## Pendiente de diseño

Desafíos de pareja entre teléfonos, separados del modo local. Pensar en una meta semanal compartida y asíncrona, sin penalizar días de descanso. Acordar cómo se intercambia el resultado sin transmitir fotos, diario o ubicación. Nada de sincronización nueva en esta entrega.

Para posibles orillas en Zhuhai y Cartagena preparar primero una muestra de arte por código con horas, lluvia, animación, peces propios y revisión de escala. No se añaden ubicaciones provisionales. Boat Ride y Ritmo permanecen fuera.
