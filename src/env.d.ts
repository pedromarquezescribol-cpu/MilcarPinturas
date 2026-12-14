/// <reference types="astro/client" />

interface ImportMetaEnv {
	/** Dominio del entorno actual (ej. https://dev.milcarpinturas.com). Si falta, se usa `site`. */
	readonly PUBLIC_SITE_URL?: string;
	/** `true` en builds de prueba para que Google no los indexe. */
	readonly PUBLIC_NOINDEX?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
