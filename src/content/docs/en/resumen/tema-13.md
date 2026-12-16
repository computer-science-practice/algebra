---
title: 'Topic 13. Geometric transformations'
description: Summary of Algebra topic 13 for revision.
sidebar:
  label: '13. Geometric transformations'
  order: 13
---

## Transformations of the plane

| Transformation | Matrix | Determinant |
|---|---|---|
| [[escalado\|Scaling]] | $\begin{pmatrix} s_x & 0 \\ 0 & s_y \end{pmatrix}$ | $s_x s_y$ |
| [[rotacion\|Rotation]] | $\begin{pmatrix} \cos \theta & -\operatorname{sen} \theta \\ \operatorname{sen} \theta & \cos \theta \end{pmatrix}$ | $1$ |
| [[reflexion\|Reflection]] in the $X$ axis | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | $-1$ |
| Horizontal [[cizallamiento\|shear]] | $\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ | $1$ |

- The columns say where $(1, 0)$ and $(0, 1)$ go.
- The [[area-y-orientacion|area]] is multiplied by $|\det A|$; with a negative sign, the shape is flipped.

## Homogeneous coordinates

- [[coordenadas-homogeneas|Points]] end in a $1$; vectors, in a $0$. The last column of the matrix says
  where the origin goes.
- [[traslacion|Translation]]: it is not linear, but in homogeneous coordinates it has a matrix.
- [[componer-transformaciones|Chaining]]: $M_2 M_1$ applies $M_1$ first. The order matters.
- [[transformacion-inversa|Undoing]]: the inverse of each step, in the opposite order.
- [[transformacion-respecto-de-un-punto|About a point]]: $T_P \, A \, T_{-P}$.

## In space

- [[rotacion-en-el-espacio|Rotation about an axis]]: that coordinate does not change. $90°$ rotations: about
  $Z$, $X$ goes to $Y$; about $X$, $Y$ goes to $Z$; about $Y$, $Z$ goes to $X$.

## Common mistakes

- Multiplying the matrices in the order in which they are applied.
- Rotating about the origin when the centre is another point.
- Changing the sign of the wrong sine.
- Looking for a $2 \times 2$ matrix for a translation.
