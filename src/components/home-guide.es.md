## Cómo usar esta calculadora

1. Elige la pestaña que corresponde a tu tabla. «Lineal» sirve para la mayoría de las consultas. La siguiente sección trata los demás casos.
2. Busca las dos filas que quedan a cada lado del valor que necesitas. Escribe la primera fila en x₁ e y₁, y la segunda en x₂ e y₂.
3. Introduce tu x en «x (objetivo)». El resultado y los pasos se actualizan mientras escribes, así que no hay ningún botón que pulsar.
4. Fíjate en la etiqueta junto al resultado. «Interpolado» significa que tu objetivo está entre las dos filas. «Extrapolado» significa que queda fuera de ellas, y entonces conviene fiarse menos del número.

Aquí tienes uno para probar. La curva de una bomba indica una altura de 42,0 m con un caudal de 15 L/s y de 36,5 m con 20 L/s, y necesitas la altura a 18 L/s. Introduce x₁ = 15, y₁ = 42, x₂ = 20, y₂ = 36.5 y un objetivo de 18. En la calculadora, los decimales se escriben con punto. La pendiente es (36,5 − 42,0) / (20 − 15) = −1,1 m por L/s, y 3 L/s después de la primera fila da 42,0 − 3,3 = 38,7 m. La pendiente es negativa porque la altura baja cuando sube el caudal. La fórmula lo resuelve sola, siempre que cada y se quede con su propia x.

## Qué pestaña encaja con tu tabla

Mira cómo cambian los números de una fila a la siguiente y busca la línea que coincida en esta tabla.

| Cómo es tu tabla | Qué usar | Caso típico |
| --- | --- | --- |
| Una entrada, e y cambia en pasos parecidos | Pestaña «Lineal» | Densidad de líquidos, curvas de bombas, hojas de calibración |
| Una entrada, y x va 1, 10, 100, 1000 | Pestaña «Logarítmica» | Respuesta en frecuencia, intensidad sonora |
| Una entrada, e y se multiplica mientras x sube de forma regular | Pestaña «Lineal» sobre ln(y) y luego deshacer el cambio | Presión de vapor, interés compuesto |
| Dos entradas, con filas y columnas | Pestaña «Doble (bilineal)» | Vapor sobrecalentado, tablas de conductos y de viento |
| Conoces y y buscas x | Pestaña «Lineal» con x e y intercambiadas | Altura en la varilla a partir del volumen, la tasa que da un VAN de cero |

La tercera línea es la que más confunde. Para reconocerla, compara diferencias con cocientes. La presión de saturación del agua es 2,34 kPa a 20 °C, 4,25 kPa a 30 °C y 7,38 kPa a 40 °C. Las diferencias son 1,91 y 3,14, muy distintas. Los cocientes son 1,82 y 1,74, bastante parecidos. Cuando los cocientes son la pareja más estable, y se comporta como una exponencial, y una recta trazada sobre ln(y) la seguirá mejor que una recta sobre y.

## ¿Cuánto puede desviarse el resultado?

El error de interpolación depende sobre todo de lo separadas que estén tus dos filas. Para ponerle cifras, estimé la presión de saturación del agua a 25 °C con cuatro pares de filas, cada uno más amplio que el anterior. El valor real según la [ecuación IAPWS-IF97](https://www.iapws.org/relguide/IF97-Rev.html) es 3,170 kPa.

| Filas usadas | Recta simple | Error | Recta sobre ln(y) | Error |
| --- | --- | --- | --- | --- |
| 20 °C y 30 °C | 3,293 kPa | +3,9 % | 3,152 kPa | −0,6 % |
| 15 °C y 35 °C | 3,667 kPa | +15,7 % | 3,099 kPa | −2,2 % |
| 10 °C y 40 °C | 4,306 kPa | +35,9 % | 3,012 kPa | −5,0 % |
| 5 °C y 45 °C | 5,233 kPa | +65,1 % | 2,893 kPa | −8,7 % |

Duplicar la separación de 10 a 20 grados multiplica por cuatro el error de la recta simple. Tomar logaritmos primero reduce el error a una sexta parte o menos en todas las filas. Aun así, no salva una separación excesiva: una recta simple entre 20 °C y 30 °C supera a la versión logarítmica entre 5 °C y 45 °C. Usa las filas más cercanas que tenga tu tabla y piensa en el método después.

Para reproducir el primer resultado logarítmico, introduce en la pestaña «Lineal» x₁ = 20, y₁ = 0.8498 (es decir, ln 2,3392), x₂ = 30, y₂ = 1.4461 (ln 4,2467) y x = 25. Obtienes 1.14795, y e elevado a ese número da 3,152. La guía sobre el [error de la interpolación lineal](/linear-interpolation-error/) (en inglés) explica cómo acotar el error cuando no conoces el valor real.

## Comprueba el resultado antes de usarlo

Estas comprobaciones llevan menos de un minuto y detectan la mayoría de los errores al teclear.

- ¿Está entre los dos valores de y? Un resultado interpolado siempre lo está. Si el tuyo queda fuera, has tecleado mal algún dato o tu objetivo no está entre las dos filas.
- ¿Está en la fracción correcta del recorrido? En el ejemplo de la bomba, 18 está al 60 % del camino de 15 a 20, así que el resultado debería estar al 60 % del camino de 42,0 a 36,5, y 38,7 lo está. Si intercambias por error las dos alturas, obtienes 39,8, que supera la primera comprobación y falla esta.
- ¿Coinciden las unidades? Los dos valores de x necesitan la misma unidad, y los dos de y también. Una tabla que pasa de kPa a MPa a mitad de camino te dará un resultado limpio y equivocado.
- ¿Has redondeado demasiado pronto? Conserva todas las cifras de la pendiente y redondea una sola vez, al final. No des al resultado más cifras significativas que las que tiene la tabla, porque la interpolación no puede añadir una precisión que la tabla nunca tuvo.

## Dónde te vas a encontrar la interpolación

En termodinámica la usas con las [tablas de vapor](/steam-table-interpolation-calculator/), porque ninguna tabla impresa recoge todas las temperaturas y presiones. En una clase de estadística te da la [mediana y los cuartiles de datos agrupados](/blog/linear-interpolation-median-quartiles/), cuando los valores originales ya no están y solo quedan las frecuencias de cada clase. En finanzas sirve para [estimar la TIR a partir de dos VAN](/blog/irr-linear-interpolation-formula/) sin hoja de cálculo. Estas guías están en inglés.

Si tienes cientos de consultas, escribirlas una a una no es trabajo para esta página. Las guías de [interpolación en Excel](/interpolation-in-excel/) y de [interpolación lineal en Python](/linear-interpolation-python/) (en inglés) traen fórmulas y código que puedes copiar y aplicar a una columna entera.

## Lo que esta calculadora no hace

Trabaja con dos puntos conocidos cada vez, o con cuatro en la pestaña «Doble (bilineal)». No traza una curva suave a través de una lista larga de puntos. Para eso hace falta un spline o un polinomio, y recurrirías a uno cuando importa la forma de la curva entre los puntos, como en la trayectoria de una cámara o el perfil de una lente.

Tampoco elimina el ruido. Si tus lecturas se dispersan alrededor de una tendencia, una recta que pase por dos de ellas arrastra el error de ambas. Ajusta una recta a todas las lecturas mediante regresión y lee tu valor sobre esa recta. La interpolación es la mejor opción cuando confías en los puntos conocidos y solo falta el tramo entre ellos.

La pestaña «Doble (bilineal)» espera una cuadrícula rectangular, con dos valores de x, dos valores de y y un dato en cada esquina. Las lecturas tomadas en posiciones dispersas, como muestras de suelo repartidas por un campo, necesitan un método pensado para datos dispersos.
