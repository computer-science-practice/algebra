---
title: 'Topic 11. Linear maps'
description: Summary of Algebra topic 11 for revision.
sidebar:
  label: '11. Linear maps'
  order: 11
---

## The map and its matrix

- [[aplicacion-lineal|Linear]]: $f(a\vec{u} + b\vec{v}) = a f(\vec{u}) + b f(\vec{v})$. Always
  $f(\vec{0}) = \vec{0}$, but that alone is not enough.
- [[matriz-de-una-aplicacion|Matrix]]: $f(\vec{x}) = A\vec{x}$, with the images of the standard basis as
  columns. From $\mathbb{R}^n$ to $\mathbb{R}^m$ its order is $m \times n$.
- [[composicion-de-aplicaciones|Composition]]: $g \circ f$ has matrix $M_g M_f$; the first to act goes on
  the right. $f^{-1}$ has the inverse.

## Kernel and image

- [[nucleo|Kernel]]: solutions of $A\vec{x} = \vec{0}$, in the starting space.
- [[imagen|Image]]: what the columns of $A$ span, in the target space. Its dimension is
  $\operatorname{rg}(A)$.
- [[teorema-de-la-dimension|Dimension theorem]]:
  $\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = n$.

| [[tipos-de-aplicaciones\|Type]] of $f : \mathbb{R}^n \to \mathbb{R}^m$ | Condition |
|---|---|
| Injective | $\operatorname{rg}(A) = n$ |
| Surjective | $\operatorname{rg}(A) = m$ |
| Bijective | $\operatorname{rg}(A) = n = m$ |

## Other bases

- [[matriz-en-otras-bases|Matrix]] from $B$ to $B'$: $M_{C \to B'} \, A \, M_{B \to C}$. Its columns are the
  images of the vectors of $B$, written in $B'$.
- [[matrices-semejantes|Similar]]: $P^{-1}AP$, with the vectors of the basis in the columns of $P$. Same
  determinant and same rank.

## Common mistakes

- Writing the images as rows.
- Taking the columns of the echelon matrix for the image.
- Setting the sum of the dimensions equal to that of the target space.
- Multiplying the matrices of a composition in the wrong order.
