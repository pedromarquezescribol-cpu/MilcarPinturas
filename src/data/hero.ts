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
		kind: 'feature',
		alt: 'Pintura para tela Pinterex: ideal para telas naturales',
		content: {
			bottleSide: 'left',
			background: {
				src: 'hero/slider2/fondo.png',
				alt: 'Fondo con manchas de pintura',
			},
			bottle: {
				src: 'hero/slider2/pintura.png',
				alt: 'Frasco de pintura textil Pinterex rojo',
			},
			arrow: {
				src: 'hero/slider2/flecha.png',
				alt: '',
			},
			title: 'PINTURA',
			subtitle: 'para tela',
			bulletsLeft: [
				'APLICACIÓN DIRECTA SOBRE TELA',
				'COLORES VIVOS, PLENOS E INTENSOS',
			],
			bulletsRight: [
				'PUEDES MEZCLAR LOS COLORES ENTRE SÍ',
				'MAYOR RENDIMIENTO',
				'SOLUBLE EN AGUA',
			],
			highlightTop: 'IDEAL PARA',
			highlightLines: ['TELAS NATURALES'],
		},
	},
	{
		kind: 'feature',
		alt: 'Pintura PVA Pinterex para artesanía: ideal para cerámica, goma eva, madera, cuero, MDF y yeso',
		content: {
			bottleSide: 'right',
			background: {
				src: 'hero/slider3/fondo.png',
				alt: 'Fondo con manchas de pintura',
			},
			bottle: {
				src: 'hero/slider3/pintura.png',
				alt: 'Frasco de pintura PVA Pinterex amarillo',
			},
			arrow: {
				src: 'hero/slider3/flecha.png',
				alt: '',
			},
			title: 'PINTURA PVA',
			subtitle: 'para artesanía',
			bulletsLeft: [
				'LISTO PARA USAR',
				'ACABADO MATE RESISTENTE',
			],
			bulletsRight: [
				'PUEDES MEZCLAR LOS COLORES ENTRE SÍ',
				'SOLUBLE EN AGUA',
			],
			highlightTop: 'IDEAL PARA',
			highlightLines: [
				'CERÁMICA - GOMA EVA',
				'MADERA - CUERO',
				'MDF - YESO',
			],
		},
	},
];
