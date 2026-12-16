/** Contratos compartidos de navegación, SEO y secciones de la landing. */

/* --- Navegación, SEO y enlaces globales --- */

export interface NavLink {
	href: string;
	label: string;
}

export interface SeoMeta {
	title: string;
	description: string;
}

export type SocialPlatform = 'youtube' | 'instagram' | 'facebook' | 'tiktok';

/** Enlace a una red social mostrada en la sección institucional de Milcar. */
export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
}

/* --- Secciones de inicio --- */

export interface HeroSlideImage {
	src: string;
	alt: string;
}

export interface HeroComposedLayers {
	background: HeroSlideImage;
	center: HeroSlideImage;
	leftBottle: HeroSlideImage;
	rightBottle: HeroSlideImage;
	badge: HeroSlideImage;
}

export interface HeroFeatureContent {
	bottleSide: 'left' | 'right';
	background: HeroSlideImage;
	bottle: HeroSlideImage;
	arrow: HeroSlideImage;
	title: string;
	subtitle: string;
	bulletsLeft: string[];
	bulletsRight: string[];
	highlightTop: string;
	highlightLines: string[];
}

export type HeroSlide =
	| { kind?: 'image'; src: string; alt: string }
	| { kind: 'composed'; alt: string; layers: HeroComposedLayers }
	| { kind: 'feature'; alt: string; content: HeroFeatureContent };

/** Video que se muestra en los carruseles de "Aprende con Pinterex". */
export interface LearnVideo {
	title: string;
	description: string;
	thumbnail: string;
	alt: string;
	href: string;
}

/** Bloque de historia dentro del cierre naranja de "Aprende con Pinterex". */
export interface StoryBlock {
	title: string;
	paragraphs: string[];
}

/* --- Catálogo compartido de productos Pinterex --- */

/** Colores de la botella SVG provisional. */
export interface BottleColors {
	body: string;
	cap: string;
	accent: string;
}

/** Datos provisionales para renderizar la botella SVG mientras llegan las imágenes finales. */
export interface BottlePlaceholderData {
	labelTitle: string;
	labelSubtitle: string;
	colors: BottleColors;
}

/** Imagen o icono de producto para "Explora Pinterex" y "Colores Pinterex". */
export interface ProductIcon {
	/** Ruta de la imagen final (ej. "/images/productos/textil.webp") o null mientras se use el placeholder. */
	src: string | null;
	alt: string;
}

/** Producto de Pinterex cargado desde `src/data/explore.json`. */
export interface ExploreProduct {
	id: string;
	name: string;
	description: string;
	href?: string;
	icon: ProductIcon;
	placeholder: BottlePlaceholderData;
}

/** Estructura completa de `src/data/explore.json`. */
export interface ExploreContent {
	introTitle: string;
	intro: string;
	title: string;
	ctaLabel: string;
	defaultHref: string;
	products: ExploreProduct[];
}

/* --- Secciones de `/productos` --- */

/** Botón de categoría de pintura en la portada de `/productos`. */
export interface ProductCategory {
	id: string;
	label: string;
	href: string;
}

/** Banner fijo superior de `/productos` (imagen final o par de botellas provisionales). */
export interface ProductHeroBanner {
	/** Ruta de la imagen final del banner o null mientras se use el placeholder. */
	src: string | null;
	alt: string;
	placeholders: [BottlePlaceholderData, BottlePlaceholderData];
}

/** Contenido de la portada de `/productos` en `src/data/products.json`. */
export interface ProductsHeroContent {
	title: string;
	banner: ProductHeroBanner;
	categories: ProductCategory[];
}

/** Imagen definitiva o grupo de botellas provisionales para "Tipos de pintura". */
export interface PaintTypeMedia {
	/** Ruta de la imagen final (ej. "/images/productos/tipo-textil.webp") o null si usa placeholders. */
	src: string | null;
	alt: string;
	placeholders: BottlePlaceholderData[];
}

/* --- Secciones de `/colores` --- */

/** Color individual dentro de un grupo del catálogo (`src/data/colors.json`). */
export interface PaintColorItem {
	code: string;
	name: string;
	hex: string;
	/** Opcional: imagen PNG/WebP con textura (ej. tonos metálicos) en lugar del SVG plano. */
	swatchImage?: string;
	/** Opcional: fuerza texto claro u oscuro; si se omite se calcula por contraste. */
	textTone?: 'light' | 'dark';
	/** Opcional: fuerza contorno sutil (útil para blanco o tonos muy claros). */
	outline?: boolean;
}

/** Producto complemento mostrado en la vista `/colores#complementos`. */
export interface PaintComplementItem {
	id: string;
	titlePrefix: string;
	subtitle?: string;
	description: string;
	code: string;
	imageSrc: string;
	imageAlt: string;
	arrowSrc: string;
	arrowPosition: 'top-left' | 'bottom-left' | 'bottom-center';
}

/** Grupo de pinturas en `/colores` (ej. Pintura textil, Pintura PVA). */
export interface ColorGroup {
	id: string;
	titlePrefix: string;
	subtitle: string;
	backgroundSrc?: string | null;
	media: PaintTypeMedia;
	colors: PaintColorItem[];
	complements?: PaintComplementItem[];
}

/** Contenido completo de `src/data/colors.json`. */
export interface ColorCatalogContent {
	groups: ColorGroup[];
}

/** Tarjeta de categoría principal dentro de "Tipos de pintura". */
export interface PaintTypeItem {
	id: string;
	titlePrefix: string;
	subtitle: string;
	description: string;
	mediaSide: 'left' | 'right';
	media: PaintTypeMedia;
}

/** Contenido de la sección "Tipos de pintura" en `/productos`. */
export interface PaintTypesContent {
	title: string;
	items: PaintTypeItem[];
}

/** Encabezado de la sección "Colores Pinterex" en `/productos`. */
export interface ProductColorsContent {
	title: string;
	ctaLabel: string;
}

/* --- Cierre institucional de Milcar --- */

/** Contenido de la sección institucional de Milcar arriba del footer. */
export interface MilcarSectionContent {
	description: string;
	menuTitle: string;
	socialTitle: string;
	backToTopLabel: string;
}
