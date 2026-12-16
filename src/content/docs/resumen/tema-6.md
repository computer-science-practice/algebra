---
title: 'Tema 6. Sistemas de ecuaciones lineales'
description: Resumen del tema 6 de Álgebra para repasar.
sidebar:
  label: '6. Sistemas de ecuaciones lineales'
  order: 6
---

## El sistema

- [[sistema-lineal|Sistema lineal]]: $A X = B$, con $A$ la matriz de coeficientes y $B$ los términos
  independientes.
- [[matriz-ampliada|Matriz ampliada]]: $(A \mid B)$. Cada fila es una ecuación; si falta una incógnita, va
  un $0$.
- [[sistema-homogeneo|Homogéneo]]: $A X = 0$. Siempre tiene la solución trivial.

## Cuántas soluciones

[[teorema-de-rouche-frobenius|Teorema de Rouché-Frobenius]], con $n$ incógnitas:

| Rangos | [[tipos-de-sistemas\|Tipo]] | Soluciones |
|---|---|---|
| $\operatorname{rg}(A) = \operatorname{rg}(A \mid B) = n$ | Compatible determinado | Una |
| $\operatorname{rg}(A) = \operatorname{rg}(A \mid B) < n$ | Compatible indeterminado | Infinitas, con $n - \operatorname{rg}(A)$ [[solucion-con-parametros\|parámetros]] |
| $\operatorname{rg}(A) \ne \operatorname{rg}(A \mid B)$ | Incompatible | Ninguna |

Un homogéneo cuadrado tiene más soluciones que la trivial solo si $|A| = 0$.

## Cómo se resuelve

- [[resolver-por-gauss|Gauss]]: escalonar $(A \mid B)$ y despejar de abajo arriba. Sirve siempre.
- [[regla-de-cramer|Cramer]]: $x_i = \frac{|A_i|}{|A|}$, con la columna $i$ cambiada por $B$. Solo si $A$ es
  cuadrada y $|A| \ne 0$.

## Discutir con un parámetro

[[discutir-un-sistema|Pasos]] si $A$ es cuadrada:

1. Resolver $|A| = 0$.
2. Para los demás valores, solución única.
3. Sustituir cada uno de esos valores y comparar los dos rangos.

## Errores típicos

- Comparar el rango con el número de ecuaciones: se compara con el de incógnitas.
- Pensar que $|A| = 0$ significa que no hay solución: puede haber infinitas.
- Cambiar los coeficientes de una fila y no su término independiente.
- Comprobar la solución en el sistema escalonado y no en el del principio.
