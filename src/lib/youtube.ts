const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extrae el ID de 11 caracteres de una URL de YouTube (`watch`, `youtu.be`,
 * `embed`, `shorts` o `live`) o acepta un ID directo. Devuelve `null` si aún
 * es un enlace genérico placeholder (ej. `https://www.youtube.com/`).
 */
export function extractYouTubeId(input: string): string | null {
	const trimmed = input.trim();
	if (!trimmed) return null;
	if (YOUTUBE_ID_PATTERN.test(trimmed)) return trimmed;

	try {
		const url = new URL(trimmed);
		const host = url.hostname.replace(/^www\./, '').toLowerCase();

		if (host === 'youtu.be') {
			const id = url.pathname.split('/').filter(Boolean)[0] ?? '';
			return YOUTUBE_ID_PATTERN.test(id) ? id : null;
		}

		if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
			const queryId = url.searchParams.get('v') ?? '';
			if (YOUTUBE_ID_PATTERN.test(queryId)) return queryId;

			const segments = url.pathname.split('/').filter(Boolean);
			if (segments.length >= 2 && ['embed', 'shorts', 'live'].includes(segments[0])) {
				const pathId = segments[1];
				return YOUTUBE_ID_PATTERN.test(pathId) ? pathId : null;
			}
		}
	} catch {
		return null;
	}

	return null;
}

/** Construye la URL de inserción nativa de YouTube o `null` si no hay ID todavía. */
export function getYouTubeEmbedUrl(input: string): string | null {
	const id = extractYouTubeId(input);
	return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
}
