import type { ExploreProduct } from '../types/content';

/** Texto introductorio de "¿Qué es?". */
export const exploreIntro =
	'Pinterex es la línea de pinturas y complementos de Milcar, fabricada en Bolivia para proyectos textiles, artesanías y manualidades. Incluye pintura para tela, pintura PVA y acabados metalizados en ambas versiones.';

/**
 * Productos de "Explora Pinterex".
 *
 * Las botellas son placeholders SVG hasta recibir las imágenes definitivas.
 * Solo hay que reemplazar el componente de la botella o estos datos.
 */
export const exploreProducts: ExploreProduct[] = [
	{
		id: 'tela',
		name: 'Pintura para tela',
		description: 'Colores vivos para prendas y telas. Fáciles de aplicar y fijar.',
		labelTitle: 'PINTURA',
		labelSubtitle: 'PARA TELA',
		colors: { body: '#C62828', cap: '#E23B2E', accent: '#E23B2E' },
	},
	{
		id: 'metalizado',
		name: 'Acabado metalizado',
		description: 'Terminación con brillo metálico para tus proyectos especiales.',
		labelTitle: 'METALIZADO',
		labelSubtitle: 'PINTEREX',
		colors: { body: '#D89A1E', cap: '#6B4B12', accent: '#A06A00' },
	},
	{
		id: 'cola',
		name: 'Cola permanente',
		description: 'Adhesivo resistente para manualidades, papel, cartón y madera.',
		labelTitle: 'COLA',
		labelSubtitle: 'PERMANENTE',
		colors: { body: '#F2F2F2', cap: '#E23B2E', accent: '#1C7CC4' },
	},
];
