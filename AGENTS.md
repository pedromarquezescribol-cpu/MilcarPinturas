# AGENTS.md — reglas para editar este proyecto

Landing estática de **Pinterex** (marca protagonista), una marca de **Milcar**.
Astro 7 + Tailwind 4 + TypeScript. Sin frameworks de UI y sin librerías de
animación. Todo el contenido visible y los comentarios de código van en español.

> **Estado actual (diciembre 2026):** el sitio anterior fue eliminado y se está
> reconstruyendo por partes. Hoy existen el **navbar**, el **footer**, el
> `Layout`, la home completa (**carrusel de portada**, **“Aprende con
> Pinterex”**, **“¿Qué es?” / “Explora Pinterex”** y la **sección institucional
> de Milcar**) y `/productos` completa (**portada fija + categorías animadas**,
> **“Tipos de pintura”**, **“Colores Pinterex”**, **carrusel “Aprende con
> Pinterex”** y el **cierre de Milcar**), con placeholders provisionales donde
> faltan imágenes definitivas.

Leé `README.md` para el mapa general; este archivo contiene las **reglas de
trabajo** y las decisiones que no conviene revertir sin permiso.

## 1. Comandos y entorno

- Node recomendado en esta máquina: **24.22.3** con **nvm-windows**.
- `package.json` declara `"node": ">=22.23.4"`; Astro 7.4.13 cumple con Node 24.
- pnpm: **12.23.0** (hay `pnpm-lock.yaml`).
- Instalación: `pnpm install`.
- Servidor en segundo plano:

  ```sh
  pnpm astro dev --background
  pnpm astro dev status
  pnpm astro dev logs
  pnpm astro dev stop
  ```

- No levantar un segundo servidor mientras el background siga activo: conflicto
  en el puerto 4321.
- Verificación obligatoria antes de dar por terminado un cambio:

  ```sh
  pnpm run check   # 0 errores, 0 warnings, 0 hints
  pnpm run build   # genera dist/ estático
  ```

- **Despliegue (Hostinger, FTP/FTPS):** el sitio es 100 % estático; se publica
  subiendo el **contenido** de `dist/` (incluido `.htaccess`).
  - Prueba: `dev.milcarpinturas.com` → `pnpm run build:dev` (lee `.env.dev`:
    `PUBLIC_SITE_URL=https://dev.milcarpinturas.com` y `PUBLIC_NOINDEX=true`).
  - **Producción (obligatorio al publicar en el sitio oficial):** `https://milcarpinturas.com`
    → compilar con `pnpm run build` (usa `site` de `astro.config.mjs` y **no**
    lleva `noindex` ni `PUBLIC_SITE_URL` de prueba).
  - Usar una cuenta FTP limitada a la carpeta del sitio; nunca SSH ni la
    cuenta FTP principal para despliegues automáticos.

## 2. Estructura actual

```text
src/
├── assets/
│   ├── colores/             imágenes de botellas para `/colores` (convertidas a WebP en build)
│   ├── hero/                imágenes de portada
│   ├── logos/               logos de Milcar y Pinterex
│   └── productos/           imágenes de `/productos`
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
│   ├── ColorCatalogSection.astro  catálogo interactivo por grupo en `/colores`
│   └── LearnCarouselSection.astro carrusel de tarjetas “Aprende con Pinterex” en `/productos`
├── components/ui/
│   ├── ArrowIcon.astro            flecha reutilizable para carruseles
│   ├── Mascot.astro               mascota de Pinterex en SVG responsive
│   ├── SectionTitle.astro         título naranja reutilizable de sección
│   ├── ExploreCard.astro          producto tipo icono con contorno y hover
│   ├── BottleVisual.astro         resuelve imagen real del JSON o placeholder SVG
│   ├── BottlePlaceholder.astro    botella SVG provisional
│   ├── ColorSwatch.astro          mancha circular de pintura + píldora `COD.`
│   ├── NationalIndustryBadge.astro sello tricolor "Industria Nacional"
│   ├── OptimizedImage.astro       convierte imágenes locales de `src/assets/` a WebP en build
│   ├── PaintIntroOverlay.astro    telón inicial de pintura líquida (solo `/` al cargar/recargar)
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
│   ├── products.ts                reexporta `products.json` con contratos TS
│   ├── colors.json                grupos (Textil, PVA) y catálogo de colores de `/colores`
│   └── colors.ts                  reexporta `colors.json` con contratos TS
├── layouts/Layout.astro           head, navbar, main, footer y modal de video
├── lib/
│   ├── color.ts                   contraste automático y contorno para manchas de color
│   ├── images.ts                  resuelve rutas de `src/assets/` para compilarlas a WebP
│   ├── navigation.ts              regla pura para marcar la ruta activa
│   └── youtube.ts                 convierte URLs/IDs de YouTube a embed del modal
├── pages/
│   ├── index.astro                hero + “Aprende” + “¿Qué es?” + “Milcar”
│   ├── productos.astro            portada + “Tipos” + “Colores” + “Aprende” + “Milcar”
│   ├── colores.astro              catálogo de colores por grupo (Textil / PVA)
│   └── 404.astro                  página de error con la marca (`dist/404.html`)
├── scripts/
│   ├── hero-carousel.ts           avance automático y flechas de la portada
│   ├── learn-carousel.ts          cambio de video en la tarjeta de inicio
│   ├── learn-grid-carousel.ts     carrusel horizontal de videos en `/productos`
│   ├── color-catalog.ts           cambio de grupo por flechas, pestañas y hash en `/colores`
│   ├── paint-intro.ts             limpieza y registro de sesión de la intro de pintura
│   └── video-modal.ts             apertura/cierre del modal de YouTube en página
├── styles/global.css        tokens de color/fuente y transiciones
├── types/content.ts         contratos compartidos
└── env.d.ts                 referencias de tipos de Astro
public/                      favicon, M.webp y `.htaccess` (HTTPS, caché, 404 en Hostinger)
```

- **Dependencia correcta:** página → sección (props) → tipos/UI. Las páginas son
  puntos de composición; no deben contener markup largo ni reglas de negocio.
- Cuando se agreguen secciones, cada una va en `src/components/sections/` y
  recibe sus datos por props desde `src/pages/*.astro`.
- Textos largos o reutilizados van en `src/data/`; los textos cortos de una
  sección pueden vivir en el componente.
- Los logos se importan desde `src/assets/logos/`. No pegar sus rutas a mano.

## 3. Paleta y tipografía

Todo se centraliza en `@theme` dentro de `src/styles/global.css`:

| Token | Valor | Uso |
|---|---|---|
| `--color-brand` | `#FE8300` | primario |
| `--color-brand-deep` | `#FE6B00` | primario 2 / footer |
| `--color-brand-soft` | `#FFF1DC` | fondo suave auxiliar |
| `--color-brand-green` | `#90D500` | verde de botones activos/hover |
| `--color-brand-yellow` | `#FFC61E` | franja amarilla de la onda |
| `--color-heading` | `#FE6B00` | títulos |
| `--color-ink` | `#000000` | texto principal |
| `--color-whatsapp` | `#25D366` | icono de WhatsApp |

- Usar las utilidades generadas (`bg-brand`, `text-heading`, `bg-brand-green`,
  etc.). **No hardcodear colores nuevos** en componentes.
- Tipografías en `Layout.astro` y `global.css`:
  - `--font-sans` (`font-sans`): **Montserrat** (600, 700, 800) para cuerpo y botones.
  - `--font-display` (`font-display`): **Nunito** (800, 900) para títulos naranjas con contorno blanco.
  - `--font-hand` (`font-hand`): **Sweetest Cat Ever** con respaldo **Patrick Hand** para subtítulos manuscritos.
- Si cambia una tipografía, actualizar el `<link>` de Google Fonts (o `@font-face`) y su token en `global.css`; no repartir `font-family` por componentes.

## 4. Decisiones actuales

1. **Navbar:** fondo `bg-brand`, solo el logo de Pinterex (el de Milcar se
   quitó por pedido). Botones en píldora con anillo blanco
   (`ring-2 ring-white/90`), activo/hover en `bg-brand-green` y texto
   blanco. Separación: 16 px móvil, 40 px `sm`, 48 px `lg`. El header mide
   **58 px en móvil** y **70 px desde `sm`**. El `ring` no altera la altura.
2. **Footer:** fondo `bg-brand-deep`, texto legal centrado y bloque de contacto
   a la derecha en desktop. En móvil se apila y sigue centrado. El `body` es
   `flex min-h-screen flex-col` y `main` tiene `flex-1`, así el footer queda
   pegado abajo aunque el body esté vacío.
3. **Contacto:** `SITE.contact.whatsapp` es un placeholder (`#contacto`) hasta
   recibir el número o enlace real. Cambiarlo solo en `src/config/site.ts`.
4. **Páginas:** `/` y `/productos` están implementadas con su estructura completa
   y datos desacoplados (`explore.json`, `products.json`, `learn.ts`,
   `milcar.ts`), usando placeholders SVG/Unsplash hasta recibir los artes
   finales de marketing.
5. **Favicon:** `public/M.webp` (M mayúscula) + `public/favicon.ico`.
6. **Título de pestaña:** `SITE.browserTitle = 'milcarpinturas'`. `/productos`
   usa `Productos | milcarpinturas`.
7. **Transiciones:** solo CSS nativo (`@view-transition` en `global.css`). No
   agregar `ClientRouter` ni librerías de animación sin permiso.
8. **Portada:** `HeroCarousel.astro` ocupa el ancho completo, avanza cada **5 s**
   (`heroCarousel.intervalMs` en `config/site.ts`) y usa flechas naranjas
   rellenas, sin borde. Las imágenes viven en `src/data/hero.ts`.
9. **Aprende con Pinterex y regla de videos:** la tarjeta muestra un video por
   vez con flechas verdes; el muñeco es un SVG (`ui/Mascot.astro`) para escalar
   nítido. En móvil la tarjeta va arriba y el muñeco abajo. El bloque naranja
   contiene “DESDE 2019” y el panel “El color nos une”. **Regla obligatoria:**
   todos los videos de YouTube deben abrirse y reproducirse dentro del modal en
   la misma página (`VideoModal.astro` + `VideoThumbnail.astro` + `lib/youtube.ts`),
   nunca enviando al usuario a una pestaña externa.
10. **¿Qué es? / Explora Pinterex:** el título naranja se factorizó en
    `ui/SectionTitle.astro` y lo comparten las dos secciones. El splash
    (`PinterexSplash.astro`) y las botellas (`BottlePlaceholder.astro`) son
    **placeholders** hasta recibir el material definitivo: los productos y su
    `icon.src` se gestionan desde `src/data/explore.json` (tipado en
    `src/data/explore.ts`), y `BottleVisual.astro` muestra la imagen real o el
    SVG según corresponda. Los productos se muestran tipo icono con contorno
    naranja (`var(--color-brand)`); en desktop el hover atenúa la botella a
    pastel manteniendo el contorno y muestra el recuadro blanco con el nombre y
    “Ver más”; en móvil el nombre, descripción y botón se muestran siempre debajo.
11. **Intro de pintura líquida (`/`):** `PaintIntroOverlay.astro` + `paint-intro.ts`
    se activan con `showIntro` en `index.astro` → `Layout.astro`. Solo se muestra
    en `/` en la primera visita de la sesión o al recargar el navegador (`reload`),
    nunca en navegación interna entre pestañas ni con `prefers-reduced-motion`.
    Para cambiarla o quitarla, basta editar `PaintIntroOverlay.astro` o quitar
    `showIntro` de `src/pages/index.astro`.

## 5. Checklist antes de reportar un cambio

- [ ] `pnpm run check` → 0/0/0.
- [ ] `pnpm run build` → correcto.
- [ ] 320/375/640/1440 px sin scroll horizontal.
- [ ] Navbar: “Inicio” y “Productos” visibles; activo/hover verde.
- [ ] Portada y “Aprende con Pinterex”: flechas funcionan y no hay scroll
      horizontal.
- [ ] “Explora Pinterex”: hover atenúa la botella y muestra nombre + “Ver más” en
      desktop; en móvil se ven siempre debajo.
- [ ] Footer pegado abajo, incluso con body vacío.
- [ ] Colores nuevos solo como tokens en `global.css`.
- [ ] `AGENTS.md` y `README.md` actualizados si cambió la estructura.

## 6. Referencias

- Astro: https://docs.astro.build
- Componentes: https://docs.astro.build/en/basics/astro-components/
- Estilos / Tailwind: https://docs.astro.build/en/guides/styling/
- View Transitions: https://docs.astro.build/en/guides/view-transitions/
