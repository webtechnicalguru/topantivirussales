// Transform raw WP REST data into site-ready JSON and download all images
// into public/uploads/ preserving the original /wp-content/uploads/ paths.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const RAW = join(ROOT, 'src/data/raw');
const PUB = join(ROOT, 'public');
const SITE = 'https://topantivirussales.com';
const CONCURRENCY = 6;

const read = (f) => JSON.parse(readFileSyncSafe(join(RAW, f)));
import { readFileSync } from 'node:fs';
function readFileSyncSafe(p) { return readFileSync(p, 'utf8'); }

const products = read('products.json');
const categories = read('categories.json');
const pages = read('pages.json');
const posts = read('posts.json');
const tags = read('tags.json');

// ---------- collect image URLs ----------
const imageUrls = new Set();
const WP_UPLOADS_RE = /https:\/\/topantivirussales\.com\/wp-content\/uploads\/[^\s"'()\\]+/g;

function collectFromHtml(html) {
  if (!html) return;
  for (const m of html.matchAll(WP_UPLOADS_RE)) {
    imageUrls.add(m[0].split('?')[0]);
  }
}

for (const p of products) {
  for (const img of p.images || []) imageUrls.add(img.src.split('?')[0]);
  collectFromHtml(p.description);
  collectFromHtml(p.short_description);
}
for (const pg of pages) collectFromHtml(pg.content?.rendered);
for (const po of posts) collectFromHtml(po.content?.rendered);

console.log('unique images to download:', imageUrls.size);

// ---------- downloader ----------
async function download(url) {
  const rel = url.replace(SITE + '/wp-content/uploads/', 'uploads/');
  const dest = join(PUB, rel);
  if (existsSync(dest)) return { url, ok: true, cached: true };
  mkdirSync(dirname(dest), { recursive: true });
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (migration)' },
        signal: AbortSignal.timeout(90000),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      writeFileSync(dest, buf);
      return { url, ok: true };
    } catch (e) {
      if (attempt === 2) return { url, ok: false, err: String(e) };
      await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
}

const urls = [...imageUrls];
const results = [];
let idx = 0, done = 0, failed = [];
async function worker() {
  while (idx < urls.length) {
    const u = urls[idx++];
    const r = await download(u);
    results.push(r);
    if (!r.ok) failed.push(r);
    if (++done % 20 === 0 || done === urls.length) console.log(`downloaded ${done}/${urls.length}`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log('failed:', failed.length);
failed.slice(0, 10).forEach(f => console.log('  FAIL', f.url, f.err));

// ---------- rewrite helpers ----------
function localize(html) {
  if (!html) return '';
  return html
    .replace(/https:\/\/topantivirussales\.com\/wp-content\/uploads\/[^\s"'()\\?]+(\?[^\s"'()\\]*)?/g,
      (m) => '/' + m.split('?')[0].replace(SITE + '/wp-content/uploads/', 'uploads/'));
}

const money = (cents) => (cents / 100).toFixed(2);

// ---------- products ----------
const outProducts = products.map(p => ({
  id: p.id,
  name: p.name,
  slug: p.slug,
  url: `/product/${p.slug}/`,
  sku: p.sku,
  type: p.type,
  description: localize(p.description),
  shortDescription: localize(p.short_description),
  price: money(p.prices.price),
  regularPrice: money(p.prices.regular_price),
  salePrice: p.prices.sale_price && p.prices.sale_price !== p.prices.price ? money(p.prices.sale_price) : null,
  onSale: p.on_sale,
  currency: p.prices.currency_code,
  stockText: p.stock_availability?.text ? p.stock_availability.text.replace(/<[^>]+>/g, '') : '',
  inStock: p.is_in_stock,
  images: (p.images || []).map(i => ({
    src: '/' + i.src.split('?')[0].replace(SITE + '/wp-content/uploads/', 'uploads/'),
    alt: i.alt || p.name,
    width: i.width || null,
    height: i.height || null,
  })),
  categories: (p.categories || []).map(c => c.slug),
  tags: (p.tags || []).map(t => t.slug),
  brands: (p.brands || []).map(b => b.slug),
}));

// ---------- categories ----------
const outCats = categories.map(c => ({
  id: c.id, name: c.name, slug: c.slug,
  url: `/product-category/${c.slug}/`,
  count: c.count,
  description: c.description || '',
}));

// ---------- tags ----------
const outTags = tags.map(t => ({ id: t.id, name: t.name, slug: t.slug, count: t.count }));

// ---------- pages ----------
// WooCommerce utility pages we intentionally drop (cart/checkout/account/wishlist/compare)
const DROP_SLUGS = new Set(['cart', 'checkout', 'my-account', 'wishlist', 'compare']);
const outPages = pages
  .filter(p => !DROP_SLUGS.has(p.slug) && p.slug !== 'home')
  .map(p => ({
    id: p.id,
    slug: p.slug,
    title: p.title?.rendered || p.slug,
    url: `/${p.slug}/`,
    content: localize(p.content?.rendered || ''),
    parent: p.parent || 0,
  }));

// ---------- homepage ----------
const home = pages.find(p => p.id === 5947);
const homepage = {
  title: home?.title?.rendered || 'Top Antivirus Sales',
  content: localize(home?.content?.rendered || ''),
};

// ---------- write ----------
const dataDir = join(ROOT, 'src/data');
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, 'products.json'), JSON.stringify(outProducts, null, 1));
writeFileSync(join(dataDir, 'categories.json'), JSON.stringify(outCats, null, 1));
writeFileSync(join(dataDir, 'tags.json'), JSON.stringify(outTags, null, 1));
writeFileSync(join(dataDir, 'pages.json'), JSON.stringify(outPages, null, 1));
writeFileSync(join(dataDir, 'homepage.json'), JSON.stringify(homepage, null, 1));

console.log('products:', outProducts.length, '| categories:', outCats.length, '| pages:', outPages.length, '| tags:', outTags.length);
