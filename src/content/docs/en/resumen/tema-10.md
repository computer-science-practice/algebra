---
title: 'Topic 10. Dot product and orthogonality'
description: Summary of Algebra topic 10 for revision.
sidebar:
  label: '10. Dot product and orthogonality'
  order: 10
---

## Measuring

| Concept | Formula |
|---|---|
| [[producto-escalar\|Dot product]] | $\vec{u} \cdot \vec{v} = u_1 v_1 + \dots + u_n v_n$ |
| [[norma\|Norm]] | $\sqrt{\vec{u} \cdot \vec{u}}$ |
| Distance between $P$ and $Q$ | $\lVert \overrightarrow{PQ} \rVert$ |
| [[angulo-entre-vectores\|Angle]] | $\cos \theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert \vec{u} \rVert \, \lVert \vec{v} \rVert}$ |
| [[vectores-ortogonales\|Orthogonal]] | $\vec{u} \cdot \vec{v} = 0$ |
| [[proyeccion-ortogonal\|Projection]] of $\vec{x}$ onto $\vec{u}$ | $\dfrac{\vec{x} \cdot \vec{u}}{\vec{u} \cdot \vec{u}} \, \vec{u}$ |

- A vector divided by its norm is a unit vector.
- In the plane, $(-b, a)$ is orthogonal to $(a, b)$.
- The [[vector-normal|normal vector]] of the plane $ax + by + cz = d$ is $(a, b, c)$.

## Orthonormal bases

- [[base-ortonormal|Orthonormal]]: vectors orthogonal to each other with norm $1$. The coordinates are dot
  products: $c_i = \vec{x} \cdot \vec{v}_i$.
- [[gram-schmidt|Gram-Schmidt]]: subtract from each vector its projections onto those already done. At the
  end, divide each one by its norm.
- [[matriz-ortogonal|Orthogonal matrix]]: its columns are an orthonormal basis, and $Q^{-1} = Q^T$.

## Common mistakes

- Giving a vector as the result of a dot product.
- In the projection, dividing by the norm instead of its square.
- In Gram-Schmidt, projecting onto the starting vectors.
- Calling a matrix orthogonal when its columns are orthogonal but do not have norm $1$.
