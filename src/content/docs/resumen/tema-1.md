---
title: 'Tema 1. Demostrar por inducción'
description: Resumen del tema 1 de Álgebra para repasar.
sidebar:
  label: '1. Demostrar por inducción'
  order: 1
---

## Sumatorio

- [[sumatorio|Sumatorio]]: $\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \dots + a_n$.
- Si el término no depende de $k$, se suma una vez por cada valor: $\sum_{k=1}^{n} c = c\,n$.
- Separar el último término: $\sum_{k=1}^{n+1} a_k = \left(\sum_{k=1}^{n} a_k\right) + a_{n+1}$.

## Los dos pasos

Para demostrar $P(n)$ para todo $n \ge n_0$ con el [[principio-de-induccion|principio de inducción]]:

1. [[caso-base|Caso base]]: comprobar $P(n_0)$. El primer valor lo dice el enunciado; no siempre es $1$.
2. [[paso-inductivo|Paso inductivo]]: suponer $P(k)$ para un $k \ge n_0$ cualquiera (hipótesis) y demostrar
   $P(k + 1)$ (meta).

Hacen falta los dos. Comprobar muchos casos no demuestra nada: $n^2 + n + 41$ es primo hasta $n = 39$ y
falla en $n = 40$.

## Cómo se llega a la meta

| Tipo | Idea |
|---|---|
| Suma | A la suma hasta $k$ (hipótesis) se le añade el término $k + 1$. |
| Divisibilidad | Reescribir hasta que aparezca la expresión de $k$: $5^{k+1} + 3 = 4 \cdot 5^k + (5^k + 3)$. |
| Desigualdad | Aplicar la hipótesis y comparar lo que queda con la meta. |
| [[sucesion-recurrente\|Sucesión recurrente]] | Aplicar la regla y después la hipótesis. |

Dos fórmulas que conviene recordar:

$$
\sum_{i=1}^{n} i = \frac{n(n + 1)}{2}, \qquad \sum_{i=1}^{n} (2i - 1) = n^2.
$$

## Inducción completa

- [[induccion-completa|Inducción completa]]: se supone la propiedad para **todos** los enteros de $n_0$ a $k$.
- Se usa cuando $k + 1$ depende de casos anteriores a $k$.
- Si la regla usa los dos términos anteriores, hacen falta **dos** casos base.

## Algoritmos

- [[correccion-de-un-algoritmo|Correcto]]: termina y da el resultado esperado para cualquier entrada válida.
- Función que se llama a sí misma: inducción sobre el tamaño de la entrada.
- Bucle: buscar un [[invariante-de-un-bucle|invariante]].
  1. Se cumple antes de empezar.
  2. Si se cumple al empezar una vuelta, se cumple al acabarla.
  3. El bucle termina y, con el invariante, da el resultado.

## Errores típicos

- Saltarse el caso base.
- Sustituir $n$ por $k + 1$ sin paréntesis: $2(k + 1) - 1 = 2k + 1$.
- Partir de la meta como si ya se supiera.
- Dar por buena una propiedad porque funciona en muchos casos.
