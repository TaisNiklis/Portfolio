// sitemap.xml: every public page, with absolute addresses, for search engines.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cases = await getCollection('cases');
  const paths = ['', 'work/', 'about/', 'cv/', 'playground/', ...cases.map((c) => `work/${c.data.slug}/`), 'privacy/', 'terms/'];
  const urls = paths.map((p) => `  <url><loc>${new URL(`${base}/${p}`, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
