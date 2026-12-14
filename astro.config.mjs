// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * ¿Dónde se publica el sitio?
 *  - false → prueba en GitHub Pages: https://amordeser.github.io/webiste/
 *  - true  → dominio propio: https://www.amordeser.com (agregar también public/CNAME)
 */
const DOMINIO_PROPIO = false;

export default defineConfig({
  site: DOMINIO_PROPIO ? 'https://www.amordeser.com' : 'https://amordeser.github.io',
  base: DOMINIO_PROPIO ? '/' : '/webiste',
  integrations: [sitemap()],
});
