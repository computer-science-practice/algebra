---
title: 'Tema 5. Rango de una matriz'
description: Resumen del tema 5 de Álgebra para repasar.
sidebar:
  label: '5. Rango de una matriz'
  order: 5
---

## Independencia

- [[combinacion-lineal|Combinación lineal]]: $c_1 \vec{v}_1 + \dots + c_k \vec{v}_k$.
- [[independencia-lineal|Independientes]]: la única combinación que da $\vec{0}$ tiene todos los
  coeficientes a cero. Si no, alguno es combinación de los demás.
- Dos vectores son dependientes si son proporcionales. Con tres o más no basta con mirar parejas.

## Rango

- [[rango|Rango]]: número máximo de filas independientes. Sale lo mismo con columnas.
- Como mucho, el menor entre el número de filas y el de columnas.
- En una cuadrada de orden $n$: rango $n \iff |A| \ne 0 \iff$ hay inversa.

## Dos formas de calcularlo

| Método | Cómo | El rango es |
|---|---|---|
| [[metodo-de-gauss\|Gauss]] | [[transformaciones-elementales\|Transformaciones elementales]] hasta una [[matriz-escalonada\|escalonada]] | El número de filas con pivote |
| [[rango-por-menores\|Menores]] | Un menor no nulo, que se va orlando | El orden del mayor menor no nulo |

- Transformaciones que no cambian el rango: $F_i \leftrightarrow F_j$, $k F_i$ con $k \ne 0$, y
  $F_i + k F_j$.
- [[inversa-por-gauss|Inversa por Gauss]]: $(A \mid I) \to (I \mid A^{-1})$.

## Con un parámetro

[[rango-con-parametro|Pasos]] para una matriz cuadrada de orden $n$:

1. Resolver $|A| = 0$.
2. Para los demás valores, rango $n$.
3. Sustituir cada solución y calcular ese rango aparte.

## Errores típicos

- Contar filas sin ceros antes de escalonar.
- Multiplicar una fila por $0$, o por una expresión con $k$ que puede valer $0$.
- Decir que el rango es $2$ en cuanto $|A| = 0$: también puede ser $1$ o $0$.
- Descartar un rango por un solo menor nulo.
