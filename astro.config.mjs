// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  /**
   * Dominio de producción (canónica por defecto). El build de prueba
   * (`pnpm run build:dev`) lo reemplaza con `PUBLIC_SITE_URL` de `.env.dev`.
   */
  site: 'https://milcarpinturas.com',
  vite: {
    plugins: [tailwindcss()]
  }
});
