---
title: 'Topic 6. Systems of linear equations'
description: Summary of Algebra topic 6 for revision.
sidebar:
  label: '6. Systems of linear equations'
  order: 6
---

## The system

- [[sistema-lineal|Linear system]]: $A X = B$, with $A$ the coefficient matrix and $B$ the constant terms.
- [[matriz-ampliada|Augmented matrix]]: $(A \mid B)$. Each row is an equation; if an unknown is missing,
  write a $0$.
- [[sistema-homogeneo|Homogeneous]]: $A X = 0$. It always has the trivial solution.

## How many solutions

[[teorema-de-rouche-frobenius|Rouché-Frobenius theorem]], with $n$ unknowns:

| Ranks | [[tipos-de-sistemas\|Type]] | Solutions |
|---|---|---|
| $\operatorname{rg}(A) = \operatorname{rg}(A \mid B) = n$ | Consistent | One |
| $\operatorname{rg}(A) = \operatorname{rg}(A \mid B) < n$ | Consistent | Infinitely many, with $n - \operatorname{rg}(A)$ [[solucion-con-parametros\|parameters]] |
| $\operatorname{rg}(A) \ne \operatorname{rg}(A \mid B)$ | Inconsistent | None |

A square homogeneous system has more solutions than the trivial one only if $|A| = 0$.

## How to solve it

- [[resolver-por-gauss|Gaussian elimination]]: take $(A \mid B)$ to echelon form and solve from the bottom
  up. It always works.
- [[regla-de-cramer|Cramer]]: $x_i = \frac{|A_i|}{|A|}$, with column $i$ replaced by $B$. Only if $A$ is
  square and $|A| \ne 0$.

## Discussing with a parameter

[[discutir-un-sistema|Steps]] if $A$ is square:

1. Solve $|A| = 0$.
2. For all other values, a unique solution.
3. Substitute each of those values and compare the two ranks.

## Common mistakes

- Comparing the rank with the number of equations: compare it with the number of unknowns.
- Thinking that $|A| = 0$ means there is no solution: there may be infinitely many.
- Changing the coefficients of a row but not its constant term.
- Checking the solution in the echelon system and not in the original one.
