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
| Ejercicios | Más de 1600, de tres niveles, con pistas, corrección al momento y explicación. Unos son de tipo test; en otros se escribe el resultado: un número, una matriz, una base o la ecuación de un plano. Cada tema tiene además un examen. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, apuntes abiertos, herramientas y cursos externos. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Trece temas en cuatro bloques:

**Números**

1. [Demostrar por inducción](https://computer-science-practice.github.io/algebra/temario/tema-1/)
2. [Números complejos](https://computer-science-practice.github.io/algebra/temario/tema-2/)
3. [Forma polar y raíces](https://computer-science-practice.github.io/algebra/temario/tema-3/)

**Matrices y sistemas**

4. [Matrices y determinantes](https://computer-science-practice.github.io/algebra/temario/tema-4/)
5. [Rango de una matriz](https://computer-science-practice.github.io/algebra/temario/tema-5/)
6. [Sistemas de ecuaciones lineales](https://computer-science-practice.github.io/algebra/temario/tema-6/)
7. [Rectas y planos](https://computer-science-practice.github.io/algebra/temario/tema-7/)

**Espacios vectoriales**

8. [Subespacios, bases y dimensión](https://computer-science-practice.github.io/algebra/temario/tema-8/)
9. [Coordenadas y cambio de base](https://computer-science-practice.github.io/algebra/temario/tema-9/)
10. [Producto escalar y ortogonalidad](https://computer-science-practice.github.io/algebra/temario/tema-10/)

**Aplicaciones lineales**

11. [Aplicaciones lineales](https://computer-science-practice.github.io/algebra/temario/tema-11/)
12. [Valores propios y diagonalización](https://computer-science-practice.github.io/algebra/temario/tema-12/)
13. [Transformaciones geométricas](https://computer-science-practice.github.io/algebra/temario/tema-13/)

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

Los cambios entran por pull request: `main` está protegida y solo se une lo que compila y
pasa las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a `main`
publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
