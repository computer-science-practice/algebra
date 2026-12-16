---
title: 'Topic 4. Matrices and determinants'
description: Summary of Algebra topic 4 for revision.
sidebar:
  label: '4. Matrices and determinants'
  order: 4
---

## Matrices

- $m \times n$ [[matriz|matrix]]: $m$ rows and $n$ columns. $a_{ij}$ is in row $i$ and column $j$.
- [[matriz-cuadrada|Square]] ones: triangular, diagonal, identity $I$.
- [[matriz-traspuesta|Transpose]] $A^T$: rows for columns. Symmetric if $A^T = A$.

## Operations

- [[suma-de-matrices|Addition and multiplication by a number]]: entry by entry.
- [[producto-de-matrices|Product]]: row by column, $(m \times n) \cdot (n \times p) = m \times p$.
- In general $AB \ne BA$, and $AB = 0$ does not force either of them to be $0$.
- Transposing or inverting a product changes the order: $(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1} A^{-1}$.

## Determinants

| Order | How to find it |
|---|---|
| $2$ | $ad - bc$ |
| $3$ | [[regla-de-sarrus\|Rule of Sarrus]] |
| Any | [[desarrollo-por-adjuntos\|Cofactor expansion]], along the row or column with most zeros |
| Triangular | Product of the diagonal |

- [[adjunto|Cofactor]]: $A_{ij} = (-1)^{i+j} M_{ij}$.
- [[propiedades-de-los-determinantes|Properties]]: swapping two rows changes the sign; multiplying a row by
  $k$ multiplies by $k$; adding a multiple of one row to another changes nothing.
- $|AB| = |A| \cdot |B|$, $|A^T| = |A|$, $|kA| = k^n |A|$, $|A^{-1}| = \frac{1}{|A|}$.

## Inverse

$$
A^{-1} = \frac{1}{|A|} (\operatorname{adj} A)^T, \qquad \begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.
$$

- The [[matriz-inversa|inverse]] exists only if $|A| \ne 0$.
- [[ecuacion-matricial|Equations]]: $AX = B$ gives $X = A^{-1}B$; $XA = B$ gives $X = BA^{-1}$.
- $AX - 2X = (A - 2I)X$: the number comes out with the identity.

## Common mistakes

- Multiplying entry by entry.
- Changing the order of a product.
- Writing $|2A| = 2|A|$ or $|A + B| = |A| + |B|$.
- Forgetting the signs of the cofactors, or the transpose at the end.
- Using Sarrus with order $4$.
