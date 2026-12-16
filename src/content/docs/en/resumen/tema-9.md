---
title: 'Topic 9. Coordinates and change of basis'
description: Summary of Algebra topic 9 for revision.
sidebar:
  label: '9. Coordinates and change of basis'
  order: 9
---

## Coordinates

- [[coordenadas|Coordinates]] of $\vec{x}$ in $B$: the numbers $c_i$ with
  $\vec{x} = c_1 \vec{v}_1 + \dots + c_n \vec{v}_n$. They are unique.
- Find them by solving a system. In the standard basis they are the numbers of the vector itself.
- In a [[coordenadas-en-un-subespacio|subspace]] there are as many as its dimension.

## Change matrices

$[\vec{x}]_{B'} = M_{B \to B'} \, [\vec{x}]_B$, with the coordinates as a column. The columns of the
[[matriz-de-cambio-de-base|matrix]] are the vectors of $B$ written in $B'$.

| Change | Matrix |
|---|---|
| From $B$ to the [[cambio-a-la-canonica\|standard basis]] | The vectors of $B$ as columns |
| From the [[cambio-desde-la-canonica\|standard basis]] to $B$ | The inverse of the previous one |
| [[cambio-entre-dos-bases\|Between two bases]], $B$ and $B'$ | $(M_{B' \to C})^{-1} \, M_{B \to C}$ |

- The opposite change is the inverse: $M_{B' \to B} = (M_{B \to B'})^{-1}$.
- The first change applied goes on the right.

## Common mistakes

- Writing the vectors of the basis as rows.
- Using the matrix in the wrong direction.
- Forgetting the order of the vectors in the basis.
- Not checking: just go back to the standard basis with the coordinates obtained.
