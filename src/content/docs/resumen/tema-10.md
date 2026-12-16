---
title: 'Tema 10. Producto escalar y ortogonalidad'
description: Resumen del tema 10 de Álgebra para repasar.
sidebar:
  label: '10. Producto escalar y ortogonalidad'
  order: 10
---

## Medir

| Concepto | Fórmula |
|---|---|
| [[producto-escalar\|Producto escalar]] | $\vec{u} \cdot \vec{v} = u_1 v_1 + \dots + u_n v_n$ |
| [[norma\|Norma]] | $\sqrt{\vec{u} \cdot \vec{u}}$ |
| Distancia entre $P$ y $Q$ | $\lVert \overrightarrow{PQ} \rVert$ |
| [[angulo-entre-vectores\|Ángulo]] | $\cos \theta = \dfrac{\vec{u} \cdot \vec{v}}{\lVert \vec{u} \rVert \, \lVert \vec{v} \rVert}$ |
| [[vectores-ortogonales\|Ortogonales]] | $\vec{u} \cdot \vec{v} = 0$ |
| [[proyeccion-ortogonal\|Proyección]] de $\vec{x}$ sobre $\vec{u}$ | $\dfrac{\vec{x} \cdot \vec{u}}{\vec{u} \cdot \vec{u}} \, \vec{u}$ |

- Un vector dividido entre su norma es unitario.
- En el plano, $(-b, a)$ es ortogonal a $(a, b)$.
- El [[vector-normal|vector normal]] del plano $ax + by + cz = d$ es $(a, b, c)$.

## Bases ortonormales

- [[base-ortonormal|Ortonormal]]: vectores ortogonales dos a dos y de norma $1$. Las coordenadas son
  productos escalares: $c_i = \vec{x} \cdot \vec{v}_i$.
- [[gram-schmidt|Gram-Schmidt]]: a cada vector se le restan sus proyecciones sobre los ya hechos. Al final,
  se divide cada uno entre su norma.
- [[matriz-ortogonal|Matriz ortogonal]]: sus columnas son una base ortonormal, y $Q^{-1} = Q^T$.

## Errores típicos

- Dar un vector como resultado de un producto escalar.
- En la proyección, dividir entre la norma y no entre su cuadrado.
- En Gram-Schmidt, proyectar sobre los vectores de partida.
- Llamar ortogonal a una matriz con columnas ortogonales que no tienen norma $1$.
