---
title: 'Tema 8. Subespacios, bases y dimensión'
description: Resumen del tema 8 de Álgebra para repasar.
sidebar:
  label: '8. Subespacios, bases y dimensión'
  order: 8
---

## Subespacios

- [[espacio-vectorial|Espacio vectorial]]: se puede sumar y multiplicar por números sin salir de él. El
  principal es $\mathbb{R}^n$.
- [[subespacio-vectorial|Subespacio]]: contiene a $\vec{0}$, a la suma de dos suyos y a los múltiplos de uno
  suyo.
- En $\mathbb{R}^3$: $\{\vec{0}\}$, rectas y planos por el origen, y $\mathbb{R}^3$.

## Base y dimensión

- [[subespacio-generado|Subespacio generado]] $\langle \vec{v}_1, \dots, \vec{v}_k \rangle$: todas las
  combinaciones lineales.
- [[base|Base]]: genera y es independiente. Se saca escalonando los generadores puestos como filas.
- [[dimension|Dimensión]]: número de vectores de cualquier base, es decir, el rango de los generadores.

## Con ecuaciones

- [[ecuaciones-de-un-subespacio|Un sistema homogéneo]] da un subespacio de dimensión
  $n - \operatorname{rg}(A)$.
- De ecuaciones a base: resolver con parámetros y separar cada uno.
- De base a ecuaciones: añadir $(x, y, z)$ y pedir que no suba el rango.

## Dos subespacios

| Qué | Cómo se calcula |
|---|---|
| [[interseccion-de-subespacios\|Intersección]] $S \cap T$ | Juntar las **ecuaciones** y resolver |
| [[suma-de-subespacios\|Suma]] $S + T$ | Juntar los **generadores** y quitar los que sobran |

- [[formula-de-grassmann|Grassmann]]: $\dim(S + T) = \dim S + \dim T - \dim(S \cap T)$.
- [[suma-directa|Suma directa]] $S \oplus T$: la intersección es solo $\vec{0}$.

## Errores típicos

- Dar por subespacio una recta o un plano que no pasa por el origen.
- Dar como base un sistema generador con vectores que sobran.
- Decir que un plano de $\mathbb{R}^3$ tiene dimensión $3$ porque sus vectores tienen tres coordenadas.
- Confundir la suma de dos subespacios con su unión.
