# Pinterex — rediseño de la landing

Landing estática de **Pinterex**, una marca de **Milcar**, hecha con
**Astro 7 + Tailwind 4 + TypeScript**.

> **Estado actual (diciembre 2026):** el sitio anterior se eliminó y se está
> reconstruyendo por partes. Hoy existen el **navbar**, el **footer**, el
> `Layout`, la home completa (**carrusel de portada**, **“Aprende con
> Pinterex”**, **“¿Qué es?” / “Explora Pinterex”** y la **sección institucional
> de Milcar** con menú y redes) y `/productos` completa (**portada fija +
> categorías animadas**, **“Tipos de pintura”**, **“Colores Pinterex”**,
> **carrusel “Aprende con Pinterex”** y el **cierre de Milcar**), con
> placeholders donde faltan artes finales.

## Requisitos

- **Node 24.22.3** (recomendado en esta máquina; con nvm-windows).
- **pnpm 12.23.0**.
- Instalación: `pnpm install`.

## Arranque

```sh
pnpm astro dev --background   # http://localhost:4321
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

Si preferís manejarlo desde tu terminal, primero ejecutá `pnpm astro dev stop`
y recién después `pnpm dev`. No levantes dos servidores en el puerto 4321.

## Despliegue en Hostinger (manual por FTP/FTPS)

El sitio es estático: se publica subiendo el **contenido** de `dist/`.

| Entorno | URL | Build |
|---|---|---|
| Prueba | https://dev.milcarpinturas.com | `pnpm run build:dev` |
| Producción | https://milcarpinturas.com | `pnpm run build` |

- `pnpm run build:dev` usa `.env.dev` (`PUBLIC_SITE_URL=https://dev.milcarpinturas.com` y `PUBLIC_NOINDEX=true` para que Google no indexe la prueba).
- **Importante al pasar a producción:** el sitio oficial (`https://milcarpinturas.com`) debe compilarse con `pnpm run build` (sin `--mode dev` ni `PUBLIC_NOINDEX`) para que use el dominio oficial y permita la indexación en Google.
- `public/.htaccess` se copia a `dist/` y fuerza HTTPS, configura caché y la 404.
- Subir con una cuenta FTP **limitada a la carpeta del sitio** (FTPS si es posible).

## Estructura

```text
src/
├── assets/logos/            logos de Milcar y Pinterex
├── components/layout/
│   ├── Navbar.astro         header naranja con logo Pinterex y botones
│   └── Footer.astro         footer naranja con texto legal y contacto
├── components/sections/
│   ├── HeroCarousel.astro         portada a pantalla completa, auto cada 5 s
│   ├── LearnSection.astro         “Aprende con Pinterex”, videos y cierre naranja
│   ├── AboutSection.astro         “¿Qué es?” y “Explora Pinterex”
│   ├── MilcarSection.astro        cierre institucional de Milcar, menú y redes
│   ├── ProductsHero.astro         portada fija de `/productos` con categorías animadas
│   ├── PaintTypesSection.astro    “Tipos de pintura” con onda bicolor de transición
│   ├── ProductColorsSection.astro “Colores Pinterex” sobre fondo naranja
│   └── LearnCarouselSection.astro carrusel de tarjetas “Aprende con Pinterex” en `/productos`
├── components/ui/
│   ├── ArrowIcon.astro            flecha reutilizable para carruseles
│   ├── Mascot.astro               mascota de Pinterex en SVG responsive
│   ├── SectionTitle.astro         título naranja reutilizable de sección
│   ├── ExploreCard.astro          producto tipo icono con contorno y hover
│   ├── BottleVisual.astro         resuelve imagen real del JSON o placeholder SVG
│   ├── BottlePlaceholder.astro    botella SVG provisional
│   ├── PinterexSplash.astro       splash con el logo, provisional
│   ├── PaintSplashes.astro        manchas SVG provisionales para fondos de sección
│   ├── TwoToneWave.astro          onda bicolor de transición reutilizable
│   ├── VideoThumbnail.astro       miniatura de YouTube con play y CTA para abrir en modal
│   ├── VideoModal.astro           modal `<dialog>` global para reproducir YouTube sin salir
│   ├── MilcarLogo.astro           logo vectorial de Milcar sin fondo opaco
│   └── SocialIcon.astro           iconos circulares de redes sociales
├── config/site.ts                 marca, rutas, navLinks, socialLinks, SEO y tiempos
├── data/
│   ├── hero.ts                    slides de la portada
│   ├── learn.ts                   videos del carrusel de “Aprende”
│   ├── history.ts                 texto de “El color nos une”
│   ├── milcar.ts                  textos de la sección final de Milcar
│   ├── explore.json               intro, textos y lista de productos de “Explora”
│   ├── explore.ts                 reexporta `explore.json` con contratos TS
│   ├── products.json              portada, tipos de pintura y título de colores en `/productos`
│   └── products.ts                reexporta `products.json` con contratos TS
├── layouts/Layout.astro           head, navbar, main, footer y modal de video
├── lib/
│   ├── navigation.ts              regla pura para marcar la ruta activa
│   └── youtube.ts                 convierte URLs/IDs de YouTube a embed del modal
├── pages/
│   ├── index.astro                hero + “Aprende” + “¿Qué es?” + “Milcar”
│   └── productos.astro            portada + “Tipos” + “Colores” + “Aprende” + “Milcar”
├── scripts/
│   ├── hero-carousel.ts           avance automático y flechas de la portada
│   ├── learn-carousel.ts          cambio de video en la tarjeta de inicio
│   ├── learn-grid-carousel.ts     carrusel horizontal de videos en `/productos`
│   └── video-modal.ts             apertura/cierre del modal de YouTube en página
├── styles/global.css        tokens de color/fuente y transiciones
├── types/content.ts         contratos compartidos
└── env.d.ts                 referencias de tipos de Astro
public/                      favicon y M.webp
```

## Dónde cambiar cada cosa

| Qué querés cambiar | Archivo |
|---|---|
| Nombre, razón social, rutas, SEO, contacto | `src/config/site.ts` |
| Colores y tipografía base | `src/styles/global.css` (`@theme`) |
| Fuente cargada desde Google Fonts | `src/layouts/Layout.astro` |
| Logo, links y botones del navbar | `src/components/layout/Navbar.astro` |
| Texto legal, botón de contacto y WhatsApp | `src/components/layout/Footer.astro` |
| Slides de la portada | `src/data/hero.ts` |
| Videos de “Aprende con Pinterex” | `src/data/learn.ts` |
| Texto de “El color nos une” | `src/data/history.ts` |
| Texto de la sección Milcar | `src/data/milcar.ts` |
| Redes sociales y links globales | `src/config/site.ts` |
| Intro de “¿Qué es?” y productos | `src/data/explore.json` |
| Portada de `/productos` y categorías | `src/data/products.json` |
| Catálogo de colores (`/colores`) | `src/data/colors.json` |
| Imágenes optimizadas a WebP en build | `src/assets/` (`colores/`, `productos/`, `hero/`, `logos/`) |
| Animación inicial de pintura (`/`) | `src/components/ui/PaintIntroOverlay.astro` + `src/scripts/paint-intro.ts` |
| Contenido de una página | `src/pages/*.astro` + nuevas secciones |
| Regla de ruta activa | `src/lib/navigation.ts` |

## Paleta

Definida como tokens de Tailwind 4 en `global.css`:

| Token | Valor | Uso |
|---|---|---|
| `brand` | `#FE8300` | primario |
| `brand-deep` | `#FE6B00` | primario 2 / footer |
| `brand-soft` | `#FFF1DC` | fondo suave auxiliar |
| `brand-green` | `#90D500` | activo/hover del navbar |
| `brand-yellow` | `#FFC61E` | franja superior de la onda |
| `heading` | `#FE6B00` | títulos |
| `ink` | `#000000` | texto principal |
| `whatsapp` | `#25D366` | icono de WhatsApp |

Usar las utilidades (`bg-brand`, `text-heading`, etc.) en lugar de valores
sueltos. Si aparece un color nuevo, primero se agrega como token.

## Tipografía

- `--font-sans` (`font-sans`): **Montserrat** (600, 700, 800) para textos normales y botones.
- `--font-display` (`font-display`): **Nunito** (800, 900) para títulos naranjas con contorno blanco.
- `--font-hand` (`font-hand`): **Sweetest Cat Ever** con respaldo web **Patrick Hand** para subtítulos manuscritos (*Ideas para empezar a pintar*, *El color nos une*, *textil*, *Artesanía y PVA*).
- Los tamaños y pesos se eligen por componente con utilidades Tailwind.

## Navbar

- Fondo naranja `bg-brand` y logo de Pinterex (el de Milcar se quitó por pedido).
- Botones “Inicio” y “Productos” en píldora con anillo blanco.
- Fondo fijo `bg-brand-deep` (`#FE6B00`); hover y ruta activa en
  `bg-brand-green` (`#90D500`) con texto blanco.
- Separación: 16 px móvil, 40 px `sm`, 48 px `lg`.
- Altura del header: **58 px** en móvil y **70 px** desde `sm`.
- “Productos” apunta a `/productos`, que ya incluye portada fija, “Tipos de pintura”, “Colores Pinterex”, carrusel de tutoriales y cierre de Milcar.

## Portada

- `HeroCarousel.astro` muestra imágenes de portada a pantalla completa.
- Avanza sola cada **5 s** (`heroCarousel.intervalMs` en `config/site.ts`).
- Flechas naranjas rellenas, sin borde; `←` y `→` en blanco.
- Se pausa cuando la pestaña deja de estar visible.
- Las imágenes se cambian en `src/data/hero.ts`.

## Aprende con Pinterex

- Título, subtítulo y tarjeta blanca con carrusel de videos de YouTube.
- Las flechas verdes cambian la miniatura y el texto del video a la vez.
- Los videos (miniatura, descripción y enlace de YouTube) están en
  `src/data/learn.ts`. Todos los videos se abren en el modal de YouTube dentro
  de la misma página (`VideoModal.astro`), sin abrir nuevas pestañas.
- El muñeco es un **SVG inline** (`components/ui/Mascot.astro`): escala nítido.
- En desktop va a la derecha, sobre la onda naranja. **En móvil la tarjeta va
  arriba y el muñeco abajo**, como en el diseño.
- El bloque naranja contiene “DESDE 2019” y el panel “El color nos une”, cuyo
  texto vive en `src/data/history.ts`.
- El fondo de la sección queda **blanco a propósito** hasta recibir la imagen
  de fondo definitiva, que se aplicará al contenedor.

## ¿Qué es? / Explora Pinterex

- Mismo título naranja con contorno, ahora factorizado en
  `components/ui/SectionTitle.astro` (también lo usa “Aprende con Pinterex”).
- El splash con el logo de Pinterex (`PinterexSplash.astro`) y las botellas
  (`BottlePlaceholder.astro`) son **placeholders**: se reemplazan cuando llegue
  el material definitivo, sin tocar la sección.
- El texto introductorio y la lista de productos viven en
  `src/data/explore.json` (tipados y expuestos desde `src/data/explore.ts`).
  Cuando lleguen las imágenes finales, basta con indicar `icon.src` en el JSON
  y `BottleVisual.astro` las renderiza automáticamente.
- En desktop, las botellas se muestran tipo icono con contorno naranja
  (`var(--color-brand)`); al pasar el cursor la botella se atenúa a pastel
  manteniendo el contorno y aparece el recuadro blanco con el nombre del producto
  y el botón “Ver más”.
- En móvil no hay hover: el nombre, la descripción y el botón se muestran
  siempre debajo de cada botella.

## Footer

- Fondo `bg-brand-deep` (`#FE6B00`).
- Texto legal centrado: año, razón social y crédito.
- Botón “Contáctanos” + icono de WhatsApp a la derecha en desktop.
- En móvil se apila y permanece centrado.
- Queda pegado al fondo gracias a `body` en columna y `main` con `flex-1`.
- El enlace de WhatsApp es un placeholder (`#contacto`) en `SITE.contact`.
  Cuando esté el número real, se cambia solo en `src/config/site.ts`.

## Dónde reemplazar los placeholders cuando lleguen los artes finales

| Recurso provisional | Dónde actualizarlo |
|---|---|
| Slides de la portada (`/`) | `src/data/hero.ts` |
| Miniaturas y enlaces de YouTube | `src/data/learn.ts` |
| Botellas de las 6 líneas Pinterex (`icon.src`) | `src/data/explore.json` |
| Banner fijo y grupos de botellas (`/productos`) | `src/data/products.json` |
| Redes sociales y WhatsApp | `src/config/site.ts` |
| Mascota, splash Pinterex y logo Milcar transparente | `Mascot.astro`, `PinterexSplash.astro`, `MilcarLogo.astro` |
| Manchas de fondo por sección | `src/components/ui/PaintSplashes.astro` |
| Fuente local *Sweetest Cat Ever* (`@font-face`) | `src/styles/global.css` |

## Cómo agregar una sección

1. Crear el componente en `src/components/sections/`.
2. Recibir los textos/datos por props; no importar datos globales dentro de la
   sección.
3. Componer la sección desde `src/pages/index.astro` o `productos.astro`.
4. Si el texto es largo o se repite, moverlo a `src/data/`.
5. Verificar en 320/375/640/1440 px.

## Verificación

```sh
pnpm run check   # 0 errores, 0 warnings, 0 hints
pnpm run build   # genera dist/ estático
```

El build es 100 % estático. Para publicar en Hostinger, subir **el contenido**
de `dist/` a `public_html/`, incluyendo `_astro/`, `index.html`,
`productos/index.html`, `M.webp` y `favicon.ico`. No subir `src/` ni
`node_modules/`.

## Identidad de la pestaña

| Ruta | Título |
|---|---|
| `/` | `milcarpinturas` |
| `/productos` | `Productos | milcarpinturas` |

Favicon: `public/M.webp` + `public/favicon.ico`.
