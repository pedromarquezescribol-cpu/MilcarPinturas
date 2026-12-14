import type { ColorCatalogContent, ColorGroup } from '../types/content';
import rawColors from './colors.json';

/** Catálogo completo de colores por grupo, listo para ampliar en `src/data/colors.json`. */
export const colorCatalogContent: ColorCatalogContent = rawColors as ColorCatalogContent;

export const colorGroups: ColorGroup[] = colorCatalogContent.groups;
