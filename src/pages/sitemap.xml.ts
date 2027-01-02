import type { APIRoute } from 'astro';
import { getVisibleProducts } from '../lib/catalog';
import categories from '../data/categories.json';
import pages from '../data/pages.json';
import tags from '../data/tags.json';
import guides from '../data/guides.json';

const SITE = 'https://www.topantivirussales.com';


function urlEntry(loc: string, lastmod?: string, priority = '0.6') {
  return `  <url><loc>${SITE}${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`;
}

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const products = (await getVisibleProducts()).map(e => ({ slug: e.id }));
  const urls = [
    urlEntry('/', today, '1.0'),
    urlEntry('/shop/', today, '0.9'),
    ...categories.map(c => urlEntry(c.url, today, '0.8')),
    ...products.map(p => urlEntry(`/product/${p.slug}/`, today, '0.7')),
    ...tags.map(t => urlEntry(`/product-tag/${t.slug}/`, today, '0.4')),
    ...pages.filter(p => p.slug !== 'shop').map(p => urlEntry(p.url, today, '0.5')),
    urlEntry('/guides/', today, '0.7'),
    urlEntry('/resources/', today, '0.7'),
    urlEntry('/resources/antivirus-renewal-price-index/', today, '0.8'),
    urlEntry('/resources/antivirus-cost-calculator/', today, '0.8'),
    urlEntry('/resources/license-safety-checklist/', today, '0.8'),
    urlEntry('/editorial-policy/', today, '0.5'),
    ...guides.filter(g => !g.date || g.date <= today).map(g => urlEntry(`/guides/${g.slug}/`, g.date || today, '0.6')),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
