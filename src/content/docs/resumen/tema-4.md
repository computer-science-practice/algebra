---
title: 'Tema 4. Matrices y determinantes'
description: Resumen del tema 4 de Álgebra para repasar.
sidebar:
  label: '4. Matrices y determinantes'
  order: 4
---

## Matrices

- [[matriz|Matriz]] $m \times n$: $m$ filas y $n$ columnas. $a_{ij}$ está en la fila $i$ y la columna $j$.
- [[matriz-cuadrada|Cuadradas]]: triangular, diagonal, identidad $I$.
- [[matriz-traspuesta|Traspuesta]] $A^T$: filas por columnas. Simétrica si $A^T = A$.

## Operaciones

- [[suma-de-matrices|Suma y producto por un número]]: elemento a elemento.
- [[producto-de-matrices|Producto]]: fila por columna, $(m \times n) \cdot (n \times p) = m \times p$.
- En general $AB \ne BA$, y $AB = 0$ no obliga a que uno de los dos sea $0$.
- Al trasponer o invertir un producto cambia el orden: $(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1} A^{-1}$.

## Determinantes

| Orden | Cómo se calcula |
|---|---|
| $2$ | $ad - bc$ |
| $3$ | [[regla-de-sarrus\|Regla de Sarrus]] |
| Cualquiera | [[desarrollo-por-adjuntos\|Por adjuntos]], por la fila o la columna con más ceros |
| Triangular | Producto de la diagonal |

- [[adjunto|Adjunto]]: $A_{ij} = (-1)^{i+j} M_{ij}$.
- [[propiedades-de-los-determinantes|Propiedades]]: cambiar dos filas cambia el signo; multiplicar una fila
  por $k$ multiplica por $k$; sumar a una fila un múltiplo de otra no cambia nada.
- $|AB| = |A| \cdot |B|$, $|A^T| = |A|$, $|kA| = k^n |A|$, $|A^{-1}| = \frac{1}{|A|}$.

## Inversa

$$
A^{-1} = \frac{1}{|A|} (\operatorname{adj} A)^T, \qquad \begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.
$$

- La [[matriz-inversa|inversa]] existe solo si $|A| \ne 0$.
- [[ecuacion-matricial|Ecuaciones]]: de $AX = B$ sale $X = A^{-1}B$; de $XA = B$, $X = BA^{-1}$.
- $AX - 2X = (A - 2I)X$: el número se saca con la identidad.

## Errores típicos

- Multiplicar elemento a elemento.
- Cambiar el orden de un producto.
- Escribir $|2A| = 2|A|$ o $|A + B| = |A| + |B|$.
- Olvidar los signos de los adjuntos, o trasponer al final.
- Usar Sarrus con orden $4$.
