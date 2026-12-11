import type { HeroSlide } from '../types/content';

/**
 * Slides de la portada.
 *
 * Las URLs actuales son placeholders temporales de Unsplash. Reemplazar `src`
 * por las imágenes finales cuando estén disponibles. Mantener una entrada por
 * slide y el mismo contrato `HeroSlide`.
 */
export const heroSlides: HeroSlide[] = [
	{
		src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Pinceles y pintura aplicada sobre una superficie',
	},
	{
		src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Colores de pintura mezclados para una manualidad',
	},
	{
		src: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Materiales de pintura sobre una mesa de trabajo',
	},
];
