# Álgebra

Asignatura de Álgebra de **Computer Science Practice**, un proyecto con material de refuerzo para el
Grado en Ingeniería Informática. Explica los números complejos, las matrices y los sistemas lineales,
los espacios vectoriales y las aplicaciones lineales. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/algebra/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, propiedades, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican
por bloques.

## Temario

Trece temas en cuatro bloques:

**Números**

1. Demostrar por inducción
2. Números complejos
3. Forma polar y raíces

**Matrices y sistemas**

4. Matrices y determinantes
5. Rango de una matriz
6. Sistemas de ecuaciones lineales
7. Rectas y planos

**Espacios vectoriales**

8. Subespacios, bases y dimensión
9. Coordenadas y cambio de base
10. Producto escalar y ortogonalidad

**Aplicaciones lineales**

11. Aplicaciones lineales
12. Valores propios y diagonalización
13. Transformaciones geométricas

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
