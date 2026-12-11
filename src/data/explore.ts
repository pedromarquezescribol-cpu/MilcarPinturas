import type { ExploreContent, ExploreProduct } from '../types/content';
import rawExplore from './explore.json';

/**
 * Contenido de "¿Qué es?" y catálogo de "Explora Pinterex".
 *
 * Para agregar productos o reemplazar iconos/descripciones finales, editá
 * directamente `src/data/explore.json`.
 */
export const exploreContent: ExploreContent = rawExplore;

/** Texto introductorio de "¿Qué es?". */
export const exploreIntro: string = exploreContent.intro;

/** Lista de productos de "Explora Pinterex". */
export const exploreProducts: ExploreProduct[] = exploreContent.products;
