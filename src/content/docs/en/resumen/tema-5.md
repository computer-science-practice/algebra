---
title: 'Topic 5. Rank of a matrix'
description: Summary of Algebra topic 5 for revision.
sidebar:
  label: '5. Rank of a matrix'
  order: 5
---

## Independence

- [[combinacion-lineal|Linear combination]]: $c_1 \vec{v}_1 + \dots + c_k \vec{v}_k$.
- [[independencia-lineal|Independent]]: the only combination that gives $\vec{0}$ has all coefficients equal
  to zero. Otherwise, one of them is a combination of the others.
- Two vectors are dependent if they are proportional. With three or more, checking pairs is not enough.

## Rank

- [[rango|Rank]]: largest number of independent rows. Columns give the same.
- At most, the smaller of the number of rows and the number of columns.
- For a square matrix of order $n$: rank $n \iff |A| \ne 0 \iff$ there is an inverse.

## Two ways of finding it

| Method | How | The rank is |
|---|---|---|
| [[metodo-de-gauss\|Gaussian elimination]] | [[transformaciones-elementales\|Elementary operations]] until [[matriz-escalonada\|echelon form]] | The number of rows with a pivot |
| [[rango-por-menores\|Minors]] | A non-zero minor, bordered step by step | The order of the largest non-zero minor |

- Operations that do not change the rank: $F_i \leftrightarrow F_j$, $k F_i$ with $k \ne 0$, and
  $F_i + k F_j$.
- [[inversa-por-gauss|Inverse by Gaussian elimination]]: $(A \mid I) \to (I \mid A^{-1})$.

## With a parameter

[[rango-con-parametro|Steps]] for a square matrix of order $n$:

1. Solve $|A| = 0$.
2. For all other values, rank $n$.
3. Substitute each solution and find that rank separately.

## Common mistakes

- Counting non-zero rows before reaching echelon form.
- Multiplying a row by $0$, or by an expression with $k$ that may be $0$.
- Saying that the rank is $2$ as soon as $|A| = 0$: it can also be $1$ or $0$.
- Ruling out a rank because of a single zero minor.
