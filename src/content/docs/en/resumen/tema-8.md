---
title: 'Topic 8. Subspaces, bases and dimension'
description: Summary of Algebra topic 8 for revision.
sidebar:
  label: '8. Subspaces, bases and dimension'
  order: 8
---

## Subspaces

- [[espacio-vectorial|Vector space]]: we can add and multiply by numbers without leaving it. The main one is
  $\mathbb{R}^n$.
- [[subespacio-vectorial|Subspace]]: it contains $\vec{0}$, the sum of any two of its vectors and the
  multiples of any of them.
- In $\mathbb{R}^3$: $\{\vec{0}\}$, lines and planes through the origin, and $\mathbb{R}^3$.

## Basis and dimension

- [[subespacio-generado|Span]] $\langle \vec{v}_1, \dots, \vec{v}_k \rangle$: all the linear combinations.
- [[base|Basis]]: it spans and is independent. Obtain it by taking the generators, written as rows, to
  echelon form.
- [[dimension|Dimension]]: number of vectors in any basis, that is, the rank of the generators.

## With equations

- [[ecuaciones-de-un-subespacio|A homogeneous system]] gives a subspace of dimension
  $n - \operatorname{rg}(A)$.
- From equations to a basis: solve with parameters and separate each one.
- From a basis to equations: add $(x, y, z)$ and require that the rank does not go up.

## Two subspaces

| What | How to find it |
|---|---|
| [[interseccion-de-subespacios\|Intersection]] $S \cap T$ | Put the **equations** together and solve |
| [[suma-de-subespacios\|Sum]] $S + T$ | Put the **generators** together and remove the redundant ones |

- [[formula-de-grassmann|Grassmann]]: $\dim(S + T) = \dim S + \dim T - \dim(S \cap T)$.
- [[suma-directa|Direct sum]] $S \oplus T$: the intersection is only $\vec{0}$.

## Common mistakes

- Taking as a subspace a line or a plane that does not go through the origin.
- Giving as a basis a spanning set with redundant vectors.
- Saying that a plane in $\mathbb{R}^3$ has dimension $3$ because its vectors have three coordinates.
- Mixing up the sum of two subspaces with their union.
