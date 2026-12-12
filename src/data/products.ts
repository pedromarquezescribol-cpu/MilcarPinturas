import type {
	PaintTypeItem,
	PaintTypesContent,
	ProductColorsContent,
	ProductHeroBanner,
	ProductsHeroContent,
} from '../types/content';
import rawProducts from './products.json';

/**
 * Datos de las secciones de `/productos` cargados desde `src/data/products.json`.
 *
 * Para reemplazar imágenes provisionales por los artes finales de marketing,
 * asigná las rutas en `hero.banner.src` o `paintTypes.items[].media.src`.
 * El catálogo de las 6 líneas en "Colores Pinterex" reutiliza `src/data/explore.json`.
 */
export const productsHeroContent: ProductsHeroContent = {
	...rawProducts.hero,
	banner: {
		...rawProducts.hero.banner,
		placeholders: [
			rawProducts.hero.banner.placeholders[0],
			rawProducts.hero.banner.placeholders[1],
		] as ProductHeroBanner['placeholders'],
	},
};

export const paintTypesContent: PaintTypesContent = {
	title: rawProducts.paintTypes.title,
	items: rawProducts.paintTypes.items.map((item) => ({
		...item,
		mediaSide: item.mediaSide as PaintTypeItem['mediaSide'],
	})),
};

export const productColorsContent: ProductColorsContent = rawProducts.colors;
