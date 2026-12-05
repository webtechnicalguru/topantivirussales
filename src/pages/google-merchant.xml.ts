import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import categories from '../data/categories.json';

const SITE = 'https://topantivirussales.com';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const decodeEntities = (s: string) => s
  .replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#0?39;|&apos;/g, "'")
  .replace(/&#8217;|&#x2019;/g, '’')
  .replace(/&#8220;|&#x201C;/g, '“')
  .replace(/&#8221;|&#x201D;/g, '”')
  .replace(/&#8211;|&#x2013;/g, '–')
  .replace(/&#8212;|&#x2014;/g, '—')
  .replace(/&#\d+;/g, ' ');

const stripHtml = (s: string) => decodeEntities(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async () => {
  const entries = await getCollection('products');
  const items = entries.map(e => {
    const p = { slug: e.id, url: `/product/${e.id}/`, ...e.data };
    const cat = categories.find(c => p.categories.includes(c.slug));
    const img = p.images[0];
    const desc = stripHtml(p.shortDescription || '') || p.name;
    return `    <item>
      <g:id>${esc(p.sku || p.slug)}</g:id>
      <title>${esc(p.name)}</title>
      <description>${esc(desc.slice(0, 5000))}</description>
      <link>${esc(SITE + p.url)}</link>
      <g:image_link>${esc(img ? SITE + img.src : '')}</g:image_link>
      <g:price>${p.price} ${p.currency || 'USD'}</g:price>
      <g:availability>${p.inStock ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:brand>${esc(cat?.name || 'Top Antivirus Sales')}</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>false</g:identifier_exists>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Top Antivirus Sales</title>
    <link>${SITE}/</link>
    <description>Digital antivirus and internet security licenses with instant email delivery.</description>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
