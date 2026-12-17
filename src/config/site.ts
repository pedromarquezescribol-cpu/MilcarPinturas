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
		catalog: '/catalogo',
	},
} as const;

/** Tiempo entre slides de la portada. */
export const heroCarousel = {
	intervalMs: 5000,
} as const;

export const navLinks: NavLink[] = [
	{ href: SITE.routes.home, label: 'Inicio' },
	{ href: SITE.routes.products, label: 'Productos' },
	{ href: SITE.routes.catalog, label: 'Catálogo' },
];

export const socialLinks: SocialLink[] = [
	{ platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@milcarbolivia6879/featured' },
	{ platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/milcar_srl/' },
	{ platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/milcar.srl/?locale=es_LA' },
	{ platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@milcar.srl' },
];

export const seo: Record<'default' | 'home' | 'products' | 'catalog', SeoMeta> = {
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
	catalog: {
		title: `Catálogo | ${SITE.browserTitle}`,
		description:
			'Catálogo PINTEREX por grupo: pintura textil, textil metálico, PVA, PVA metálico, PVA fosforescente y complementos.',
	},
};
