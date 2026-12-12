import type { ExploreContent, ExploreProduct } from '../types/content';
import rawExplore from './explore.json';

/**
 * Contenido de "¿Qué es?" y catálogo de productos de Pinterex.
 *
 * Para agregar productos o reemplazar iconos/descripciones finales, editá
 * directamente `src/data/explore.json`.
 */
export const exploreContent: ExploreContent = rawExplore;

/** Lista compartida de las líneas Pinterex (usada en Inicio y en `/productos`). */
export const exploreProducts: ExploreProduct[] = exploreContent.products;
