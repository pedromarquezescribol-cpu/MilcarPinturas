/** Contratos base que usa el navbar. Se ampliarán al reconstruir el sitio. */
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

/** Producto placeholder de "Explora Pinterex". */
export interface ExploreProduct {
	id: string;
	name: string;
	description: string;
	labelTitle: string;
	labelSubtitle: string;
	colors: BottleColors;
}
