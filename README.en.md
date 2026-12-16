# Algebra

The Algebra subject of **Computer Science Practice**, a project with study material for the Computer
Engineering degree. It explains complex numbers, matrices and linear systems, vector spaces and linear
maps. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/algebra/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, properties, methods… |
| Summary | A condensed version of each topic, for revision. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version. Topics are published
block by block.

## Syllabus

Thirteen topics in four blocks:

**Numbers**

1. Proof by induction
2. Complex numbers
3. Polar form and roots

**Matrices and systems**

4. Matrices and determinants
5. Rank of a matrix
6. Systems of linear equations
7. Lines and planes

**Vector spaces**

8. Subspaces, bases and dimension
9. Coordinates and change of basis
10. Dot product and orthogonality

**Linear maps**

11. Linear maps
12. Eigenvalues and diagonalisation
13. Geometric transformations

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Every change that reaches `main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
