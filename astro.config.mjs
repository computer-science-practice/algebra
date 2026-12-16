// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'algebra',
	exerciseTypes: {
		matematica: '@computer-science-practice/toolkit/components/exercises/MathAnswer.astro',
	},
	figures: '@computer-science-practice/toolkit/figures',
	calculator: true,
	parts: [
		{ label: { es: 'Números', en: 'Numbers' }, topics: [1, 2, 3] },
		{ label: { es: 'Matrices y sistemas', en: 'Matrices and systems' }, topics: [4, 5, 6, 7] },
		{ label: { es: 'Espacios vectoriales', en: 'Vector spaces' }, topics: [8, 9, 10] },
		{ label: { es: 'Aplicaciones lineales', en: 'Linear maps' }, topics: [11, 12, 13] },
	],
	name: { es: 'Álgebra', en: 'Algebra' },
	starlight: { customCss: ['@computer-science-practice/toolkit/styles/figures.css', './src/styles/algebra.css'] },
	description: {
		es: 'Números complejos, matrices, sistemas, vectores y las transformaciones que los mueven: el lenguaje de los gráficos por ordenador y del análisis de datos.',
		en: 'Complex numbers, matrices, systems, vectors and the transformations that move them: the language of computer graphics and data analysis.',
	},
});
