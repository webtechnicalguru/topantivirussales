import type { APIRoute } from 'astro';
import { getVisibleProducts } from '../lib/catalog';
import categories from '../data/categories.json';
import brands from '../data/brands.json';
import merchantImages from '../data/merchant-images.json';

const SITE = 'https://www.topantivirussales.com';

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
const merchantImage = (src?: string) => (src && (merchantImages as Record<string, string>)[src]) || src || '';
const activationRegionOf = (html: string) =>
  (html.match(/<strong>Region:<\/strong>\s*([^<]+)/)?.[1] || 'USA & Canada')
    .replace(/&amp;/g, '&')
    .trim();
const shippingCountriesFor = (region: string) => {
  const r = region.toLowerCase();
  if (r === 'usa') return ['US'];
  if (r === 'canada') return ['CA'];
  if (r.includes('europe') || r.includes('uk')) return [];
  return ['US', 'CA'];
};

// Derive a stable item_group_id for variant families from the product NAME
// by cutting at the first license-term marker:
// "Avast Premium Security 1-Year / 1-PC" -> "avast-premium-security"
// "ESET Protect Entry - 1-Year / 5-10 Seats" -> "eset-protect-entry"
// "Acronis True Image 2025 - Perpetual / 1-Device" -> "acronis-true-image-2025"
// Names without a term marker (e.g. "Microsoft Windows 10 Professional - OEM")
// fall back to their own slug so they never group with other products.
const slugifyGroup = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function groupId(name: string, slug: string) {
  const base = name.replace(/\s*\(Digital License\)\s*$/i, '');
  const m = base.match(/\s*-?\s*\d+\s*-?\s*(?:years?|yrs?|months?)|\s*-?\s*(?:perpetual|lifetime)/i);
  const line = (m ? base.slice(0, m.index) : base).replace(/[\s\-–—/]+$/, '').trim();
  const gid = slugifyGroup(line);
  return { gid: gid || slug, hasGroup: gid !== '' && gid !== slugifyGroup(base) };
}

export const GET: APIRoute = async () => {
  const entries = await getVisibleProducts();
  const feedEntries = entries.filter(e => shippingCountriesFor(activationRegionOf(e.data.description || '')).length > 0);

  // Group sibling variants by item_group_id and collect their image URLs so
  // each item can submit up to 3 additional_image_link entries.
  const groupKeyOf = (name: string, slug: string) => {
    const { gid, hasGroup } = groupId(name, slug);
    return hasGroup ? gid : slug;
  };
  const groupImgs = new Map<string, string[]>();
  for (const e of feedEntries) {
    const p = { slug: e.id, ...e.data };
    const src = p.images?.[0]?.src;
    if (!src) continue;
    const key = groupKeyOf(p.name, p.slug);
    const arr = groupImgs.get(key) || [];
    if (!arr.includes(src)) arr.push(src);
    groupImgs.set(key, arr);
  }

  const items = feedEntries.map(e => {
    const p = { slug: e.id, url: `/product/${e.id}/`, ...e.data };
    const cat = categories.find(c => p.categories.includes(c.slug) && !['home-users', 'business'].includes(c.slug));
    const brandSlug = p.brands?.[0];
    const brand = brands.find(b => b.slug === brandSlug) || brands.find(b => b.slug === cat?.slug);
    const brandName = brand?.name || cat?.name || 'Top Antivirus Sales';
    const img = p.images[0];
    const desc = stripHtml(p.description || '') || stripHtml(p.shortDescription || '') || p.name;
    const price = p.price;
    const { gid, hasGroup } = groupId(p.name, p.slug);
    const groupKey = hasGroup ? gid : p.slug;
    const mainImage = merchantImage(img?.src);
    const extraImgs: string[] = [];
    for (const src of groupImgs.get(groupKey) || []) {
      const mapped = merchantImage(src);
      if (mapped && mapped !== mainImage && !extraImgs.includes(mapped)) extraImgs.push(mapped);
      if (extraImgs.length >= 3) break;
    }
    const shippingCountries = shippingCountriesFor(activationRegionOf(p.description || ''));
    const shippingXml = shippingCountries.map(country => `      <g:shipping>
        <g:country>${country}</g:country>
        <g:price>0.00 USD</g:price>
      </g:shipping>`).join('\n');

    return `    <item>
      <g:id>${esc(p.sku || p.slug)}</g:id>
      <g:item_group_id>${esc(hasGroup ? gid : p.slug)}</g:item_group_id>
      <title>${esc(p.name.slice(0, 150))}</title>
      <description>${esc(desc.slice(0, 5000))}</description>
      <link>${esc(SITE + p.url)}</link>
      <g:image_link>${esc(mainImage ? SITE + mainImage : '')}</g:image_link>
${extraImgs.map(s => `      <g:additional_image_link>${esc(SITE + s)}</g:additional_image_link>\n`).join('')}      <g:price>${price} ${p.currency || 'USD'}</g:price>
      <g:availability>${p.inStock ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:condition>new</g:condition>
      <g:brand>${esc(brandName)}</g:brand>
      <g:product_type>${esc(cat?.name || 'Software')}</g:product_type>
      <g:identifier_exists>false</g:identifier_exists>
${shippingXml}
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Top Antivirus Sales</title>
    <link>${SITE}/</link>
    <description>Digital software licenses with email delivery.</description>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
