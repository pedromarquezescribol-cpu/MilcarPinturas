import type { ImageMetadata } from 'astro';

/**
 * Índice automático de imágenes locales en `src/assets/`.
 * Permite referenciar rutas relativas (ej. "colores/textil.png") desde los JSON
 * para que Astro las convierta a `.webp` optimizado durante `pnpm run build`.
 */
const localAssets = import.meta.glob<{ default: ImageMetadata }>(
	'/src/assets/**/*.{png,jpg,jpeg,webp,avif}',
	{ eager: true },
);

/**
 * Resuelve una ruta de imagen a `ImageMetadata` si existe en `src/assets/`.
 * Acepta rutas relativas ("colores/textil.png") o absolutas ("/src/assets/colores/textil.png").
 */
export function resolveAssetImage(src: string): ImageMetadata | null {
	const normalized = src.startsWith('/src/assets/')
		? src
		: `/src/assets/${src.replace(/^\/+/, '')}`;

	return localAssets[normalized]?.default ?? null;
}
