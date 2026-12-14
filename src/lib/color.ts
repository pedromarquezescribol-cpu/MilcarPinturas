/**
 * Utilidades puras de color para el catálogo de pinturas.
 * Permiten calcular contraste automático y contorno en tonos claros sin duplicar reglas.
 */

function parseHexRgb(hex: string): [number, number, number] | null {
	const clean = hex.trim().replace('#', '');
	if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;

	return [
		Number.parseInt(clean.slice(0, 2), 16),
		Number.parseInt(clean.slice(2, 4), 16),
		Number.parseInt(clean.slice(4, 6), 16),
	];
}

/** Luminancia relativa aproximada (0 = negro, 1 = blanco). */
export function getRelativeLuminance(hex: string): number {
	const rgb = parseHexRgb(hex);
	if (!rgb) return 0;

	const [r, g, b] = rgb.map((channel) => {
		const normalized = channel / 255;
		return normalized <= 0.03928
			? normalized / 12.92
			: ((normalized + 0.055) / 1.055) ** 2.4;
	});

	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Determina si el texto sobre la mancha debe ser oscuro o blanco. */
export function resolveSwatchTextTone(hex: string, override?: 'light' | 'dark'): 'light' | 'dark' {
	if (override) return override;
	return getRelativeLuminance(hex) > 0.45 ? 'dark' : 'light';
}

/** Determina si la mancha es tan clara que necesita contorno sutil sobre fondo blanco. */
export function needsSwatchOutline(hex: string, override?: boolean): boolean {
	if (typeof override === 'boolean') return override;
	return getRelativeLuminance(hex) > 0.85;
}
