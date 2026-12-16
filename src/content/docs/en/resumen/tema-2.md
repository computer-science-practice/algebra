---
title: 'Topic 2. Complex numbers'
description: Summary of Algebra topic 2 for revision.
sidebar:
  label: '2. Complex numbers'
  order: 2
---

## The basics

- [[numero-complejo|Complex number]]: $z = a + bi$, with $a$ and $b$ real and $i^2 = -1$.
- [[forma-binomica|Rectangular form]]: $a$ is the real part and $b$ (without the $i$), the imaginary part.
- Two complex numbers are equal if **both** parts match.

## Operations

| Operation | How |
|---|---|
| Addition and subtraction | Real part with real, imaginary with imaginary. |
| Product | Expand, and $i^2 = -1$. |
| [[division-de-complejos\|Division]] | Top and bottom times the conjugate of the denominator. |
| [[potencias-de-i\|Powers of $i$]] | With the remainder of $n$ divided by $4$: $1$, $i$, $-1$, $-i$. |

$$
\frac{z}{w} = \frac{z \cdot \bar{w}}{|w|^2}, \qquad \frac{1}{i} = -i.
$$

## Conjugate and modulus

- In the [[plano-complejo|complex plane]], $a + bi$ is the point $(a, b)$.
- [[conjugado|Conjugate]]: $\bar{z} = a - bi$, the reflection in the real axis.
- [[modulo-de-un-complejo|Modulus]]: $|z| = \sqrt{a^2 + b^2}$, the distance to the origin.
- $z \cdot \bar{z} = |z|^2$, $|z \cdot w| = |z| \cdot |w|$ and $|z + w| \le |z| + |w|$.

## Equations

- Linear: isolate and divide. If $\bar{z}$ appears, put $z = a + bi$ and match the parts.
- Quadratic with real coefficients and negative discriminant: $\sqrt{-36} = 6i$, giving two conjugates.
- [[teorema-fundamental-del-algebra|Fundamental theorem of algebra]]: a polynomial of degree $n \ge 1$ has
  $n$ complex roots, counting repeated ones.
- [[raices-conjugadas|Conjugate roots]]: if the coefficients are real and $z$ is a root, so is $\bar{z}$.

## Common mistakes

- Leaving $i^2$ without replacing it with $-1$.
- Saying that the imaginary part of $4 - 3i$ is $-3i$: it is $-3$.
- Changing the sign of both parts when conjugating.
- Multiplying only the bottom by the conjugate.
- Working out the modulus with the $i$ inside.
