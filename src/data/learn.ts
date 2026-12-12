import type { LearnVideo } from '../types/content';

/**
 * Videos del carrusel "Aprende con Pinterex".
 *
 * TODO: reemplazar `thumbnail` y `href` por las miniaturas y los enlaces
 * reales de YouTube (`watch?v=...`, `youtu.be/...`, `shorts/...` o `embed/...`)
 * cuando estén disponibles. Al hacer clic, todos los videos se reproducen en el
 * modal de la página (`VideoModal.astro`), sin abrir pestañas externas.
 */
const SAMPLE_YOUTUBE_URL = 'https://www.youtube.com/watch?v=M7lc1UVf-VE';

export const learnVideos: LearnVideo[] = [
	{
		title: 'NUESTROS PRODUCTOS',
		description:
			'Conocé las pinturas Pinterex para tela y las PVA para papel, cartón y madera. Una guía rápida para elegir y empezar a pintar.',
		thumbnail:
			'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&h=700&q=80',
		alt: 'Materiales de pintura y pinceles sobre una mesa',
		href: SAMPLE_YOUTUBE_URL,
	},
	{
		title: 'PINTURA PARA TELA',
		description:
			'Prepará la prenda, aplicá el color y fijalo con plancha. Tres pasos simples para que tus diseños duren más.',
		thumbnail:
			'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&h=700&q=80',
		alt: 'Pinceles con pintura de colores sobre una superficie',
		href: SAMPLE_YOUTUBE_URL,
	},
	{
		title: 'PINTURA PVA',
		description:
			'Ideal para papel, cartón y madera. Descubrí cómo lograr acabados parejos con muy pocos materiales.',
		thumbnail:
			'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&h=700&q=80',
		alt: 'Colores de pintura mezclados para una manualidad',
		href: SAMPLE_YOUTUBE_URL,
	},
];
