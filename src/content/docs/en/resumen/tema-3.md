---
title: 'Topic 3. Polar form and roots'
description: Summary of Algebra topic 3 for revision.
sidebar:
  label: '3. Polar form and roots'
  order: 3
---

## The four forms

| Form | Written as | Best for |
|---|---|---|
| [[forma-binomica\|Rectangular]] | $a + bi$ | Adding and subtracting |
| [[forma-polar\|Polar]] | $r_\theta$ | Multiplying, dividing, powers and roots |
| [[forma-trigonometrica\|Trigonometric]] | $r(\cos \theta + i \operatorname{sen} \theta)$ | Going from polar to rectangular |
| [[forma-exponencial\|Exponential]] | $r e^{i\theta}$ | The same as polar, with $\theta$ in radians |

## From rectangular to polar

1. Modulus: $r = \sqrt{a^2 + b^2}$.
2. Quadrant of the point $(a, b)$.
3. Acute angle $\alpha$ with $\operatorname{tg} \alpha = \frac{|b|}{|a|}$.
4. [[argumento|Argument]]: $\alpha$, $180^\circ - \alpha$, $180^\circ + \alpha$ or $360^\circ - \alpha$, for
   the first, second, third or fourth quadrant.

## Operations

$$
r_\alpha \cdot s_\beta = (rs)_{\alpha + \beta}, \qquad \frac{r_\alpha}{s_\beta} = \left(\frac{r}{s}\right)_{\alpha - \beta}, \qquad (r_\theta)^n = (r^n)_{n\theta}.
$$

- [[producto-en-forma-polar|Multiplying]] by $s_\beta$ rotates by an angle $\beta$ and multiplies the length
  by $s$. By $i$: a quarter turn.
- The last one is [[formula-de-de-moivre|De Moivre's formula]].
- At the end, take off or add turns until the angle is between $0^\circ$ and $360^\circ$.

## Roots

$$
\sqrt[n]{r_\theta} = \left(\sqrt[n]{r}\right)_{\frac{\theta + 360^\circ k}{n}}, \qquad k = 0, 1, \dots, n - 1.
$$

- There are $n$ [[raices-n-esimas|roots]], all with the same modulus, $\frac{360^\circ}{n}$ apart.
- If $n \ge 3$, they form a regular polygon.
- $z^n = w$ is solved like this: $w$ in polar form and its $n$ roots.

## Common mistakes

- Giving the calculator's angle without checking the quadrant.
- Writing a negative modulus: $-5 = 5_{180^\circ}$.
- Adding two complex numbers in polar form by adding moduli or angles: go to rectangular form.
- Using degrees in exponential form.
- Giving only one root.
