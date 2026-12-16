---
title: 'Tema 9. Coordenadas y cambio de base'
description: Resumen del tema 9 de Álgebra para repasar.
sidebar:
  label: '9. Coordenadas y cambio de base'
  order: 9
---

## Coordenadas

- [[coordenadas|Coordenadas]] de $\vec{x}$ en $B$: los números $c_i$ con
  $\vec{x} = c_1 \vec{v}_1 + \dots + c_n \vec{v}_n$. Son únicos.
- Se hallan resolviendo un sistema. En la canónica son los números del propio vector.
- En un [[coordenadas-en-un-subespacio|subespacio]] hay tantas como su dimensión.

## Matrices de cambio

$[\vec{x}]_{B'} = M_{B \to B'} \, [\vec{x}]_B$, con las coordenadas en columna. Las columnas de la
[[matriz-de-cambio-de-base|matriz]] son los vectores de $B$ escritos en $B'$.

| Cambio | Matriz |
|---|---|
| De $B$ a la [[cambio-a-la-canonica\|canónica]] | Los vectores de $B$ en columnas |
| De la [[cambio-desde-la-canonica\|canónica]] a $B$ | La inversa de la anterior |
| [[cambio-entre-dos-bases\|Entre dos bases]], $B$ y $B'$ | $(M_{B' \to C})^{-1} \, M_{B \to C}$ |

- El cambio contrario es la inversa: $M_{B' \to B} = (M_{B \to B'})^{-1}$.
- El primer cambio que se aplica va a la derecha.

## Errores típicos

- Poner los vectores de la base por filas.
- Usar la matriz en el sentido contrario.
- Olvidar el orden de los vectores de la base.
- No comprobar: basta con volver a la canónica con las coordenadas obtenidas.
