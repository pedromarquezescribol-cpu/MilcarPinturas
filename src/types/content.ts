/** Contratos compartidos de navegación, SEO y secciones de la landing. */
export interface NavLink {
	href: string;
	label: string;
}

export interface SeoMeta {
	title: string;
	description: string;
}

export interface HeroSlide {
	src: string;
	alt: string;
}

/** Video que se muestra en el carrusel de "Aprende con Pinterex". */
export interface LearnVideo {
	title: string;
	description: string;
	thumbnail: string;
	alt: string;
	href: string;
}

/** Bloque de historia dentro del cierre naranja. */
export interface StoryBlock {
	title: string;
	paragraphs: string[];
}

/** Colores de la botella placeholder de "Explora Pinterex". */
export interface BottleColors {
	body: string;
	cap: string;
	accent: string;
}

/** Imagen o icono de producto para "Explora Pinterex". */
export interface ProductIcon {
	/** Ruta de la imagen final (ej. "/images/productos/textil.webp") o null mientras se use el placeholder. */
	src: string | null;
	alt: string;
}

/** Datos provisionales para renderizar la botella SVG mientras llegan las imágenes finales. */
export interface BottlePlaceholderData {
	labelTitle: string;
	labelSubtitle: string;
	colors: BottleColors;
}

/** Producto de "Explora Pinterex" cargado desde JSON. */
export interface ExploreProduct {
	id: string;
	name: string;
	description: string;
	href?: string;
	icon: ProductIcon;
	placeholder: BottlePlaceholderData;
}

/** Estructura completa del catálogo introductorio en `src/data/explore.json`. */
export interface ExploreContent {
	introTitle: string;
	intro: string;
	title: string;
	ctaLabel: string;
	defaultHref: string;
	products: ExploreProduct[];
}

export type SocialPlatform = 'youtube' | 'instagram' | 'facebook' | 'tiktok';

/** Enlace a una red social mostrada en la sección final. */
export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
}

/** Contenido de la sección institucional de Milcar arriba del footer. */
export interface MilcarSectionContent {
	description: string;
	menuTitle: string;
	socialTitle: string;
	backToTopLabel: string;
}
