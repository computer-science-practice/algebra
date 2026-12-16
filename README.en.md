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
| Exercises | Over 1,600 at three levels, with hints, instant checking and an explanation. Some are multiple choice; in others you write the result: a number, a matrix, a basis or the equation of a plane. Each topic also has an exam. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open notes, external tools and courses. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Thirteen topics in four blocks:

**Numbers**

1. [Proof by induction](https://computer-science-practice.github.io/algebra/en/temario/tema-1/)
2. [Complex numbers](https://computer-science-practice.github.io/algebra/en/temario/tema-2/)
3. [Polar form and roots](https://computer-science-practice.github.io/algebra/en/temario/tema-3/)

**Matrices and systems**

4. [Matrices and determinants](https://computer-science-practice.github.io/algebra/en/temario/tema-4/)
5. [Rank of a matrix](https://computer-science-practice.github.io/algebra/en/temario/tema-5/)
6. [Systems of linear equations](https://computer-science-practice.github.io/algebra/en/temario/tema-6/)
7. [Lines and planes](https://computer-science-practice.github.io/algebra/en/temario/tema-7/)

**Vector spaces**

8. [Subspaces, bases and dimension](https://computer-science-practice.github.io/algebra/en/temario/tema-8/)
9. [Coordinates and change of basis](https://computer-science-practice.github.io/algebra/en/temario/tema-9/)
10. [Dot product and orthogonality](https://computer-science-practice.github.io/algebra/en/temario/tema-10/)

**Linear maps**

11. [Linear maps](https://computer-science-practice.github.io/algebra/en/temario/tema-11/)
12. [Eigenvalues and diagonalization](https://computer-science-practice.github.io/algebra/en/temario/tema-12/)
13. [Geometric transformations](https://computer-science-practice.github.io/algebra/en/temario/tema-13/)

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

Changes go in through pull requests: `main` is protected and only what builds and passes the
site checks, which run automatically on every pull request, can be merged. Every merge into `main`
publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
