import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import categories from '../data/categories.json';
import pages from '../data/pages.json';
import tags from '../data/tags.json';
import guides from '../data/guides.json';

export const prerender = false;

const SITE = 'https://www.topantivirussales.com';

// Last date the catalog templates / data materially changed — bump when
// titles, descriptions or shared layouts are overhauled so Google recrawls.
const SITE_UPDATED = '2026-12-22';

function urlEntry(loc: string, lastmod?: string, priority = '0.6') {
  return `  <url><loc>${SITE}${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`;
}

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const products = (await getCollection('products')).map(e => ({ slug: e.id }));
  const urls = [
    urlEntry('/', SITE_UPDATED, '1.0'),
    urlEntry('/shop/', SITE_UPDATED, '0.9'),
    urlEntry('/deals/', SITE_UPDATED, '0.8'),
    ...categories.map(c => urlEntry(c.url, SITE_UPDATED, '0.8')),
    ...products.map(p => urlEntry(`/product/${p.slug}/`, SITE_UPDATED, '0.7')),
    ...tags.map(t => urlEntry(`/product-tag/${t.slug}/`, SITE_UPDATED, '0.4')),
    ...pages.filter(p => p.slug !== 'shop').map(p => urlEntry(p.url, SITE_UPDATED, '0.5')),
    urlEntry('/guides/', SITE_UPDATED, '0.7'),
    ...guides.filter(g => !g.date || g.date <= today).map(g => urlEntry(`/guides/${g.slug}/`, g.date || SITE_UPDATED, '0.6')),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
