---
title: 'Tema 12. Valores propios y diagonalización'
description: Resumen del tema 12 de Álgebra para repasar.
sidebar:
  label: '12. Valores propios y diagonalización'
  order: 12
---

## Calcularlos

- [[vector-propio|Vector propio]]: $A\vec{v} = \lambda\vec{v}$ con $\vec{v} \ne \vec{0}$; $\lambda$ es el
  valor propio.
- [[polinomio-caracteristico|Polinomio característico]]: $p(\lambda) = |A - \lambda I|$. Sus raíces son los
  valores propios. Si $A$ es triangular, están en la diagonal.
- [[subespacio-propio|Subespacio propio]]: $E_\lambda = \operatorname{Ker}(A - \lambda I)$.
- Comprobación: la [[traza|traza]] es la suma de los valores propios, y el determinante, su producto.
- En una $2 \times 2$: $p(\lambda) = \lambda^2 - \operatorname{tr}(A) \lambda + |A|$.

## Diagonalizar

- $D = P^{-1}AP$, con los vectores propios en las columnas de $P$ y los valores propios en la diagonal de
  $D$, en el mismo orden. Es una [[matriz-diagonalizable|matriz diagonalizable]].
- [[multiplicidad|Multiplicidades]]: $1 \le \dim E_\lambda \le m_\lambda$, con
  $\dim E_\lambda = n - \operatorname{rg}(A - \lambda I)$.
- [[criterio-de-diagonalizacion|Criterio]]: todas las raíces reales y $\dim E_\lambda = m_\lambda$ en cada
  una.
- [[potencia-de-una-matriz|Potencias]]: $A^n = PD^nP^{-1}$.
- [[diagonalizacion-ortogonal|Simétricas]]: siempre diagonalizables, con $Q$ ortogonal: $D = Q^T A Q$.

| Valores propios | ¿Diagonalizable en $\mathbb{R}$? |
|---|---|
| $n$ reales distintos | Sí |
| Reales, con alguno repetido | Depende de $\dim E_\lambda$ |
| Alguno no real | No |

## Errores típicos

- Dar $\vec{0}$ como vector propio.
- Restar $\lambda$ fuera de la diagonal.
- Decir que no es diagonalizable solo por tener un valor propio repetido.
- Poner los vectores propios en un orden distinto al de los valores propios.
- Calcular $A^n$ elevando cada elemento de $A$.
