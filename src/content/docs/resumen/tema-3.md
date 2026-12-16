---
title: 'Tema 3. Forma polar y raíces'
description: Resumen del tema 3 de Álgebra para repasar.
sidebar:
  label: '3. Forma polar y raíces'
  order: 3
---

## Las cuatro formas

| Forma | Se escribe | Mejor para |
|---|---|---|
| [[forma-binomica\|Binómica]] | $a + bi$ | Sumar y restar |
| [[forma-polar\|Polar]] | $r_\theta$ | Multiplicar, dividir, potencias y raíces |
| [[forma-trigonometrica\|Trigonométrica]] | $r(\cos \theta + i \operatorname{sen} \theta)$ | Pasar de polar a binómica |
| [[forma-exponencial\|Exponencial]] | $r e^{i\theta}$ | Lo mismo que la polar, con $\theta$ en radianes |

## De binómica a polar

1. Módulo: $r = \sqrt{a^2 + b^2}$.
2. Cuadrante del punto $(a, b)$.
3. Ángulo agudo $\alpha$ con $\operatorname{tg} \alpha = \frac{|b|}{|a|}$.
4. [[argumento|Argumento]]: $\alpha$, $180^\circ - \alpha$, $180^\circ + \alpha$ o $360^\circ - \alpha$,
   según sea el cuadrante primero, segundo, tercero o cuarto.

## Operaciones

$$
r_\alpha \cdot s_\beta = (rs)_{\alpha + \beta}, \qquad \frac{r_\alpha}{s_\beta} = \left(\frac{r}{s}\right)_{\alpha - \beta}, \qquad (r_\theta)^n = (r^n)_{n\theta}.
$$

- [[producto-en-forma-polar|Multiplicar]] por $s_\beta$ gira un ángulo $\beta$ y multiplica la longitud por
  $s$. Por $i$: un cuarto de vuelta.
- La última es la [[formula-de-de-moivre|fórmula de De Moivre]].
- Al acabar, se quitan o se añaden vueltas hasta dejar el ángulo entre $0^\circ$ y $360^\circ$.

## Raíces

$$
\sqrt[n]{r_\theta} = \left(\sqrt[n]{r}\right)_{\frac{\theta + 360^\circ k}{n}}, \qquad k = 0, 1, \dots, n - 1.
$$

- Son $n$ [[raices-n-esimas|raíces]], todas con el mismo módulo, separadas $\frac{360^\circ}{n}$.
- Si $n \ge 3$, forman un polígono regular.
- $z^n = w$ se resuelve así: $w$ en forma polar y sus $n$ raíces.

## Errores típicos

- Dar el ángulo de la calculadora sin mirar el cuadrante.
- Escribir un módulo negativo: $-5 = 5_{180^\circ}$.
- Sumar dos complejos en forma polar sumando módulos o ángulos: hay que pasar a binómica.
- Usar grados en la forma exponencial.
- Dar una sola raíz.
