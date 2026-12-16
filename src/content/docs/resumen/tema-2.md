---
title: 'Tema 2. Números complejos'
description: Resumen del tema 2 de Álgebra para repasar.
sidebar:
  label: '2. Números complejos'
  order: 2
---

## Lo básico

- [[numero-complejo|Número complejo]]: $z = a + bi$, con $a$ y $b$ reales e $i^2 = -1$.
- [[forma-binomica|Forma binómica]]: $a$ es la parte real y $b$ (sin la $i$), la imaginaria.
- Dos complejos son iguales si coinciden **las dos** partes.

## Operaciones

| Operación | Cómo |
|---|---|
| Suma y resta | Parte real con real, imaginaria con imaginaria. |
| Producto | Distributiva, y $i^2 = -1$. |
| [[division-de-complejos\|División]] | Arriba y abajo por el conjugado del denominador. |
| [[potencias-de-i\|Potencias de $i$]] | Con el resto de $n$ entre $4$: $1$, $i$, $-1$, $-i$. |

$$
\frac{z}{w} = \frac{z \cdot \bar{w}}{|w|^2}, \qquad \frac{1}{i} = -i.
$$

## Conjugado y módulo

- En el [[plano-complejo|plano complejo]], $a + bi$ es el punto $(a, b)$.
- [[conjugado|Conjugado]]: $\bar{z} = a - bi$, el reflejo en el eje real.
- [[modulo-de-un-complejo|Módulo]]: $|z| = \sqrt{a^2 + b^2}$, la distancia al origen.
- $z \cdot \bar{z} = |z|^2$, $|z \cdot w| = |z| \cdot |w|$ y $|z + w| \le |z| + |w|$.

## Ecuaciones

- De primer grado: despejar y dividir. Si aparece $\bar{z}$, poner $z = a + bi$ e igualar las partes.
- De segundo grado con coeficientes reales y discriminante negativo: $\sqrt{-36} = 6i$, y salen dos
  conjugadas.
- [[teorema-fundamental-del-algebra|Teorema fundamental del álgebra]]: un polinomio de grado $n \ge 1$ tiene
  $n$ raíces complejas, contando las repetidas.
- [[raices-conjugadas|Raíces conjugadas]]: si los coeficientes son reales y $z$ es raíz, $\bar{z}$ también.

## Errores típicos

- Dejar $i^2$ sin cambiar por $-1$.
- Decir que la parte imaginaria de $4 - 3i$ es $-3i$: es $-3$.
- Cambiar el signo de las dos partes al conjugar.
- Multiplicar por el conjugado solo abajo.
- Calcular el módulo con la $i$ dentro.
