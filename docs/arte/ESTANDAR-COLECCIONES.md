# Estándar de colecciones: Mercado de flores

**Mínimo visual aprobado por el dueño de la app el 28 de diciembre de 2026.** No es una plantilla temática ni un límite de ambición: cada colección debe verse al menos igual de cuidada, reconocible y coherente. Aplica a ropa, accesorios, peces, decoraciones, mascotas y futuros cuartos (además de su guía específica).

## Referencia que hay que abrir, no solo mencionar

- Set Mercado de flores, [commit 271310a](https://github.com/romerrorrr/pocket-pet/commit/271310adef6d52ed269a4f58381696c360a2a3db).
- `herramientas/arte/mercado_flores.py`: construcción nativa, variantes, orden de dibujo, máscara del pie, composición y animaciones.
- `herramientas/arte/formas.py`: primitivas con volumen, rampas, luz arriba a la izquierda, trazado a escala de píxel real (no redimensionar imágenes).
- `js/personaje.js`, `js/decoEspacios.js`, `js/semanal.js` y `js/render.js`: registro, capas, compatibilidad y movimiento.
- Leer siempre AGENTS.md, docs/cuartos/GUIA.md y catálogo vigente. Comparar capturas contra piezas existentes aprobadas y contra Mercado de flores; también revisar entregas anteriores para evitar repetir. El set de flores es el referente de ropa/decoraciones, no sustituye las referencias aprobadas de peces.

## 1. Dirección artística antes de dibujar

- Elegir una idea que tenga identidad y sentido en el mundo cotidiano/acogedor del juego. Proponer formas, materiales y motivos que la cuenten sin texto. Las piezas deben tener valor individual y, juntas, contar la misma historia. No todos los objetos tienen que repetir un motivo ni todos los sets ser temáticos.
- Hacer piezas distintas por silueta, función o detalle, no recolores de un objeto anterior. Ejemplo: carrito con toldo y ruedas, regadera esmaltada, ramos secos colgados; el tulipán y la margarita unen varias piezas sin volverlas iguales.
- Diseñar en resolución nativa con píxeles enteros, contorno nítido y volumen por rampas de pocos tonos (Mercado usa cinco en hojas/pétalos), luz arriba a la izquierda. Trama cuando corresponda, contraste por material y escala coherente con el juego. No contorno negro obligatorio en ropa: sobre Baozi se pierde; sobre Mantou puede hacer falta un contorno oscuro para distinguir la prenda clara. Fondos y props siguen sus reglas específicas.
- Cero imágenes generativas, incluso como base. Cero suavizado, imágenes pintadas reducidas o rescalado fraccionario. Conservar generador reproducible y PNG transparentes; ampliar solo por vecino más próximo en previews. Fuentes reales Press Start 2P y Pixelify Sans en UI.
- Revisar a tamaño de uso (no solo ampliado). Si no se reconoce al instante o parece plano, pegado, confuso o de otro juego, redibujar antes de entregar.

## 2. Ropa: vestir anatomía, no superponer un dibujo

**Conservar intactos los sprites originales de Baozi y Mantou.** Estudiar los archivos de cuerpo/cara vigentes y componer con el mismo orden de capas del juego. Medir individualmente por filas y columnas en lienzo 96 × 96: orejas, frente, ojos, boca, cuello, torso, brazos/patas, silueta, perspectiva y solapamientos. Las medidas del set de flores son evidencia de un caso, no posiciones universales.

| Referencia en los sprites del set de flores | Baozi | Mantou |
|---|---|---|
| Punta de oreja / frente | y0 / y12–14 | y5 / y12 |
| Ojos y boca/cara | y30–35 / y38–41 | rostro y30–42 |
| Cuello a y43 | x39–53 | x41–55 |
| Suela de pie | y69 | y72 |

- Definir zonas independientes: cabeza, cuello y cuerpo según las ranuras reales. Dibujar el gorro con el contorno de la frente y dejar las orejas/ojos reconocibles; cuello curvo bajo la boca; torso, costuras, caída y volumen siguiendo la anatomía, no como placa rectangular.
- Diseñar de forma independiente para Baozi y Mantou, de pie y sentados. Compartir sprite solo si se comprueba visualmente que el ajuste es idéntico. Revisar asimismo dormir, expresiones y animaciones que utilicen esa prenda. Mantou tiene perspectiva y brazos/patas distintos; no basta trasladar ropa de Baozi unos píxeles.
- **Pie delantero de Baozi sentado:** respetar el contorno indicado por el dueño, visible en `PIE` y `detras_del_pie` del generador de flores. La prenda queda detrás de la pata y su borde sigue la curva real (aprox. columnas 42–58, cresta y50 en esa referencia). Recortar los píxeles de la prenda mediante máscara específica y conservar el volumen/contorno del pie. No tapar indiscriminadamente extremidades ni pintar cambios en el cuerpo original. Si un objeto debe quedar delante de una extremidad por su naturaleza, decidirlo con la perspectiva real.
- Repetir para Mantou sus oclusiones y caída propias. Las gafas, gorros, collares y ropa deben aparentar estar puestos, no flotando.
- Probar cada prenda sola y las tres juntas en las cuatro combinaciones personaje/postura, además de otros accesorios compatibles y expresiones relevantes. Presentar lámina comparativa y captura en el cuarto donde conviven los dos. Revisar particularmente cuello, patas, boca y borde de la ropa. No alterar accesorios antiguos masivamente.

## 3. Decoraciones: diseñar junto con el cuarto

- Abrir el cuarto actual 360 × 160 y medir sus espacios reales, apoyos, perspectiva, repisas y zonas clicables. Ejemplo de Mercado: carrito 40 × 50 en x31,y101; regadera 30 × 36 en x240,y115; flores secas 38 × 40 en x151,y4. Tres zonas distintas que equilibran volumen y mantienen el protagonismo de ambos personajes.
- Comprobar el recorte móvil real (en el ejemplo 844 × 390 se veía aproximadamente x30–327, y12–149; no asumir que todos los dispositivos recortan igual). Mantener visibles soporte, base del objeto y motivo, también en vistas correspondientes. Nada flotando, ni fuera del tapete por culpa de nuevos objetos.
- No bloquear hitboxes o acciones de cámara, mapa, TV, nevera, restaurante, calendario, balcón ni otros elementos funcionales. Comprobar interacción, no solo imagen. Evitar invadir repisas y decoraciones relevantes.
- Comparar las máscaras alfa y posiciones con el catálogo de decoraciones en **todos los cuartos existentes**. Registrar conflictos reales en `js/decoEspacios.js` y comprobar aviso de reemplazo/retirada de la anterior al equipar. Si comparten pocos píxeles pero el orden de profundidad es natural, registrar la justificación; no prohibir por un rectángulo solapado.
- Inspección visual en todos los cuartos de día y una muestra variada de noche (mínimo cuatro si hay cuatro o más); verificar demás horas, climas, iluminación y vistas relevantes según la integración. Animaciones sutiles y específicas al objeto, no movimiento gratuito: en flores, una mariposa intermitente y ramos que oscilan 1 px. Probar fotogramas, tiempos y ausencia de cortes.
- Our Room: solo reutilizar si encaja y funciona allí, sin contenido exclusivo ni priorizarlo sobre el cuarto principal.

## 4. Peces y economía

- Comparar con los peces aprobados del catálogo: silueta legible, anatomía de especie, aletas/ojos y patrones inequívocos, escala, volumen y movimiento compatibles. Evitar tres variantes cromáticas de la misma forma o diseños ultrarrealistas. Revisar captura real de pesca, ficha, colección y demás usos del sprite.
- Comparar precios/rareza con objetos y peces equivalentes de main. Mercado de flores costó entre 100 y 170 monedas; es un ejemplo, no una regla universal. No cambiar economía existente para acomodar contenido.

## 5. Puerta de calidad obligatoria

1. Leer referencias y catálogo, plantear una dirección y medir geometría real.
2. Dibujar por código, revisar y redibujar internamente hasta que la calidad visual sea al menos la del referente. La primera entrega al dueño ya debe pasar esta revisión; no delegar el primer filtro a su feedback. Rechazar incluso un sprite técnicamente válido si se ve mal.
3. Integrar en rama nueva basada en main, con generador, catálogo, capas, animaciones, cache (`python3 herramientas/cuartos/actualizar_sw.py`), y conflictos cuando corresponda. No editar personajes base ni alterar comportamiento ajeno a la entrega.
4. Ejecutar `for t in tests/*.mjs; do node "$t"; done` y los tests específicos de nuevas funciones/arte; para cuartos también el verificador de la guía. Confirmar qué pasó realmente. Mercado reportó 13 pruebas; el número puede cambiar.
5. Mostrar capturas reales del juego/render vigente: prendas solas y juntas en ambos personajes/posturas, ambos juntos en su cuarto; decoraciones a escala real en escenas y horarios; peces en sus pantallas; cards de tienda con fuentes reales. No sustituirlas por mockups genéricos ni declarar compatibilidad sin comprobar.
6. Entregar en español: tema, 3 peces/3 accesorios/3 decoraciones para el semanal, precios y comparación de catálogo, rama, resultados, límites y aprobación solicitada. No publicar en main sin aprobación expresa. Si falta acceso o algo no pasa, informar qué falta o qué falló, sin inventar pruebas ni presentar piezas deficientes como terminadas.

El documento explicativo original de Mercado de flores aportado por el dueño es el fundamento de estas reglas. La referencia ejecutable permanece en el commit indicado.
