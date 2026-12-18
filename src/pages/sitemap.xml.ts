import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import categories from '../data/categories.json';
import pages from '../data/pages.json';
import tags from '../data/tags.json';
import guides from '../data/guides.json';

export const prerender = false;

const SITE = 'https://www.topantivirussales.com';

function urlEntry(loc: string, lastmod?: string, priority = '0.6') {
  return `  <url><loc>${SITE}${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`;
}

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const products = (await getCollection('products')).map(e => ({ slug: e.id }));
  const urls = [
    urlEntry('/', undefined, '1.0'),
    urlEntry('/shop/', undefined, '0.9'),
    urlEntry('/deals/', undefined, '0.8'),
    ...categories.map(c => urlEntry(c.url, undefined, '0.8')),
    ...products.map(p => urlEntry(`/product/${p.slug}/`, undefined, '0.7')),
    ...tags.map(t => urlEntry(`/product-tag/${t.slug}/`, undefined, '0.4')),
    ...pages.filter(p => p.slug !== 'shop').map(p => urlEntry(p.url, undefined, '0.5')),
    urlEntry('/guides/', undefined, '0.7'),
    ...guides.filter(g => !g.date || g.date <= today).map(g => urlEntry(`/guides/${g.slug}/`, g.date, '0.6')),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
