import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://taisniklis.github.io',
  // The test version (branch `preview`) is built into /Portfolio/preview/ by the deploy workflow.
  base: process.env.SITE_BASE || '/Portfolio',
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
