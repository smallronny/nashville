import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * El sitio se publica en la raíz del dominio (/) y no en una subcarpeta.
 * Las variables de entorno pueden reemplazar estos valores al compilar.
 */
const site = process.env.SITE_URL ?? 'https://nashvillecraftingclub.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: {
    enabled: false,
  },
});




