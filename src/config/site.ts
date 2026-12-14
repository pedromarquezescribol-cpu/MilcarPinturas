import type { NavLink, SeoMeta, SocialLink } from '../types/content';

/** Rutas y textos globales. Cambia aquí, no en los componentes. */
export const SITE = {
	/** Marca protagonista de la web. */
	name: 'Pinterex',
	/** Empresa matriz, dueña de la marca. */
	parent: 'Milcar',
	/** Nombre que muestra la pestaña del navegador. */
	browserTitle: 'milcarpinturas',
	lang: 'es',
	year: 2026,
	/** Razón social que aparece en el footer. */
	legalName: 'Escribol S.A.',
	/** Crédito de creación del sitio. */
	credit: 'Escribol S.A.',
	contact: {
		label: 'Contáctanos',
		/** TODO: reemplazar por el enlace real de WhatsApp. */
		whatsapp: '#contacto',
	},
	routes: {
		home: '/',
		products: '/productos',
		colors: '/colores',
	},
} as const;

/** Tiempo entre slides de la portada. */
export const heroCarousel = {
	intervalMs: 5000,
} as const;

export const navLinks: NavLink[] = [
	{ href: SITE.routes.home, label: 'Inicio' },
	{ href: SITE.routes.products, label: 'Productos' },
	{ href: SITE.routes.colors, label: 'Colores' },
];

/** TODO: reemplazar por los enlaces reales de redes sociales. */
export const socialLinks: SocialLink[] = [
	{ platform: 'youtube', label: 'YouTube', href: '#redes' },
	{ platform: 'instagram', label: 'Instagram', href: '#redes' },
	{ platform: 'facebook', label: 'Facebook', href: '#redes' },
	{ platform: 'tiktok', label: 'TikTok', href: '#redes' },
];

export const seo: Record<'default' | 'home' | 'products' | 'colors', SeoMeta> = {
	default: {
		title: SITE.browserTitle,
		description: 'Pinturas para tela PINTEREX y pinturas PVA para papel, cartón y madera.',
	},
	home: {
		title: SITE.browserTitle,
		description: 'Pinturas PINTEREX para tela y pinturas PVA para papel, cartón y madera. Simple de usar.',
	},
	products: {
		title: `Productos | ${SITE.browserTitle}`,
		description: 'Productos PINTEREX para tela y pinturas PVA para otras superficies.',
	},
	colors: {
		title: `Colores | ${SITE.browserTitle}`,
		description: 'Catálogo de colores PINTEREX por grupo: pintura textil y pintura PVA.',
	},
};
