---
title: 'Tema 11. Aplicaciones lineales'
description: Resumen del tema 11 de Álgebra para repasar.
sidebar:
  label: '11. Aplicaciones lineales'
  order: 11
---

## La aplicación y su matriz

- [[aplicacion-lineal|Lineal]]: $f(a\vec{u} + b\vec{v}) = a f(\vec{u}) + b f(\vec{v})$. Siempre
  $f(\vec{0}) = \vec{0}$, pero eso solo no basta.
- [[matriz-de-una-aplicacion|Matriz]]: $f(\vec{x}) = A\vec{x}$, con las imágenes de la base canónica en
  columnas. De $\mathbb{R}^n$ a $\mathbb{R}^m$ tiene orden $m \times n$.
- [[composicion-de-aplicaciones|Composición]]: $g \circ f$ tiene matriz $M_g M_f$; la primera en actuar va a
  la derecha. $f^{-1}$ tiene la inversa.

## Núcleo e imagen

- [[nucleo|Núcleo]]: soluciones de $A\vec{x} = \vec{0}$, en el espacio de partida.
- [[imagen|Imagen]]: lo que generan las columnas de $A$, en el espacio de llegada. Su dimensión es
  $\operatorname{rg}(A)$.
- [[teorema-de-la-dimension|Teorema de la dimensión]]:
  $\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = n$.

| [[tipos-de-aplicaciones\|Tipo]] de $f : \mathbb{R}^n \to \mathbb{R}^m$ | Condición |
|---|---|
| Inyectiva | $\operatorname{rg}(A) = n$ |
| Sobreyectiva | $\operatorname{rg}(A) = m$ |
| Biyectiva | $\operatorname{rg}(A) = n = m$ |

## Otras bases

- [[matriz-en-otras-bases|Matriz]] de $B$ a $B'$: $M_{C \to B'} \, A \, M_{B \to C}$. Sus columnas son las
  imágenes de los vectores de $B$, escritas en $B'$.
- [[matrices-semejantes|Semejantes]]: $P^{-1}AP$, con los vectores de la base en las columnas de $P$. Mismo
  determinante y mismo rango.

## Errores típicos

- Poner las imágenes por filas.
- Tomar para la imagen las columnas de la matriz escalonada.
- Igualar la suma de las dimensiones a la del espacio de llegada.
- Multiplicar las matrices de una composición en el orden contrario.
