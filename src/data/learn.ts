import type { LearnVideo } from '../types/content';

/**
 * Videos del carrusel "Aprende con Pinterex".
 *
 * TODO: reemplazar `thumbnail` y `href` por las miniaturas y los enlaces
 * reales de YouTube (`watch?v=...`, `youtu.be/...`, `shorts/...` o `embed/...`)
 * cuando estén disponibles. Al hacer clic, todos los videos se reproducen en el
 * modal de la página (`VideoModal.astro`), sin abrir pestañas externas.
 */
const SAMPLE_YOUTUBE_URL = 'https://www.youtube.com/watch?v=B_rgGFDYOK4';
const SAMPLE_YOUTUBE_THUMB = 'https://i.ytimg.com/vi/B_rgGFDYOK4/hqdefault.jpg';

export const learnVideos: LearnVideo[] = [
	{
		title: 'NUESTROS PRODUCTOS',
		description:
			'Conocé las pinturas Pinterex para tela y las PVA para papel, cartón y madera. Una guía rápida para elegir y empezar a pintar.',
		thumbnail: SAMPLE_YOUTUBE_THUMB,
		alt: 'Video tutorial de productos Pinterex',
		href: SAMPLE_YOUTUBE_URL,
	},
	{
		title: 'PINTURA PARA TELA',
		description:
			'Prepará la prenda, aplicá el color y fijalo con plancha. Tres pasos simples para que tus diseños duren más.',
		thumbnail: SAMPLE_YOUTUBE_THUMB,
		alt: 'Video tutorial de pintura para tela Pinterex',
		href: SAMPLE_YOUTUBE_URL,
	},
	{
		title: 'PINTURA PVA',
		description:
			'Ideal para papel, cartón y madera. Descubrí cómo lograr acabados parejos con muy pocos materiales.',
		thumbnail: SAMPLE_YOUTUBE_THUMB,
		alt: 'Video tutorial de pintura PVA Pinterex',
		href: SAMPLE_YOUTUBE_URL,
	},
];
