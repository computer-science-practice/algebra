---
title: 'Topic 12. Eigenvalues and diagonalisation'
description: Summary of Algebra topic 12 for revision.
sidebar:
  label: '12. Eigenvalues and diagonalisation'
  order: 12
---

## Finding them

- [[vector-propio|Eigenvector]]: $A\vec{v} = \lambda\vec{v}$ with $\vec{v} \ne \vec{0}$; $\lambda$ is the
  eigenvalue.
- [[polinomio-caracteristico|Characteristic polynomial]]: $p(\lambda) = |A - \lambda I|$. Its roots are the
  eigenvalues. If $A$ is triangular, they are on the diagonal.
- [[subespacio-propio|Eigenspace]]: $E_\lambda = \operatorname{Ker}(A - \lambda I)$.
- Check: the [[traza|trace]] is the sum of the eigenvalues, and the determinant, their product.
- For a $2 \times 2$: $p(\lambda) = \lambda^2 - \operatorname{tr}(A) \lambda + |A|$.

## Diagonalizing

- $D = P^{-1}AP$, with the eigenvectors in the columns of $P$ and the eigenvalues on the diagonal of $D$, in
  the same order. It is a [[matriz-diagonalizable|diagonalizable matrix]].
- [[multiplicidad|Multiplicities]]: $1 \le \dim E_\lambda \le m_\lambda$, with
  $\dim E_\lambda = n - \operatorname{rg}(A - \lambda I)$.
- [[criterio-de-diagonalizacion|Criterion]]: all the roots real and $\dim E_\lambda = m_\lambda$ for each
  one.
- [[potencia-de-una-matriz|Powers]]: $A^n = PD^nP^{-1}$.
- [[diagonalizacion-ortogonal|Symmetric ones]]: always diagonalizable, with $Q$ orthogonal: $D = Q^T A Q$.

| Eigenvalues | Diagonalizable over $\mathbb{R}$? |
|---|---|
| $n$ different real ones | Yes |
| Real, with some repeated | It depends on $\dim E_\lambda$ |
| Some not real | No |

## Common mistakes

- Giving $\vec{0}$ as an eigenvector.
- Subtracting $\lambda$ outside the diagonal.
- Saying that it is not diagonalizable just because an eigenvalue is repeated.
- Writing the eigenvectors in a different order from the eigenvalues.
- Finding $A^n$ by raising each entry of $A$.
