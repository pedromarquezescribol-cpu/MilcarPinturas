import type { HeroSlide } from '../types/content';

/**
 * Slides de la portada.
 *
 * El slide principal (`kind: 'composed'`) combina las capas de `src/assets/hero/`
 * convertidas a WebP en build. Los demás slides son imágenes simples.
 */
export const heroSlides: HeroSlide[] = [
	{
		kind: 'composed',
		alt: 'Portada Pinterex con pinturas textil y PVA',
		layers: {
			background: {
				src: 'hero/fondo-manchas.png',
				alt: 'Fondo con manchas de pintura Pinterex',
			},
			center: {
				src: 'hero/centro.png',
				alt: 'Pinturas Pinterex',
			},
			leftBottle: {
				src: 'hero/bote-izquierdo.png',
				alt: 'Bote de pintura Pinterex izquierdo',
			},
			rightBottle: {
				src: 'hero/bote-derecho.png',
				alt: 'Bote de pintura Pinterex derecho',
			},
			badge: {
				src: 'hero/industria-nacional.png',
				alt: 'Industria Nacional',
			},
		},
	},
	{
		kind: 'image',
		src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Colores de pintura mezclados para una manualidad',
	},
	{
		kind: 'image',
		src: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Materiales de pintura sobre una mesa de trabajo',
	},
];
