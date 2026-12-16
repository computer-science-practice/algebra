---
title: 'Tema 13. Transformaciones geométricas'
description: Resumen del tema 13 de Álgebra para repasar.
sidebar:
  label: '13. Transformaciones geométricas'
  order: 13
---

## Transformaciones del plano

| Transformación | Matriz | Determinante |
|---|---|---|
| [[escalado\|Escalado]] | $\begin{pmatrix} s_x & 0 \\ 0 & s_y \end{pmatrix}$ | $s_x s_y$ |
| [[rotacion\|Rotación]] | $\begin{pmatrix} \cos \theta & -\operatorname{sen} \theta \\ \operatorname{sen} \theta & \cos \theta \end{pmatrix}$ | $1$ |
| [[reflexion\|Reflexión]] en el eje $X$ | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | $-1$ |
| [[cizallamiento\|Cizallamiento]] horizontal | $\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ | $1$ |

- Las columnas dicen adónde van $(1, 0)$ y $(0, 1)$.
- El [[area-y-orientacion|área]] se multiplica por $|\det A|$; con signo negativo, la figura queda del
  revés.

## Coordenadas homogéneas

- [[coordenadas-homogeneas|Puntos]] con un $1$ al final; vectores, con un $0$. La última columna de la
  matriz dice adónde va el origen.
- [[traslacion|Traslación]]: no es lineal, pero en coordenadas homogéneas tiene matriz.
- [[componer-transformaciones|Encadenar]]: $M_2 M_1$ aplica primero $M_1$. El orden importa.
- [[transformacion-inversa|Deshacer]]: la inversa de cada paso, en el orden contrario.
- [[transformacion-respecto-de-un-punto|Alrededor de un punto]]: $T_P \, A \, T_{-P}$.

## En el espacio

- [[rotacion-en-el-espacio|Giro alrededor de un eje]]: esa coordenada no cambia. Giros de $90°$: alrededor
  de $Z$, $X$ va a $Y$; alrededor de $X$, $Y$ va a $Z$; alrededor de $Y$, $Z$ va a $X$.

## Errores típicos

- Multiplicar las matrices en el orden en que se aplican.
- Girar alrededor del origen cuando el centro es otro punto.
- Cambiar el signo del seno que no es.
- Buscar una matriz $2 \times 2$ para una traslación.
