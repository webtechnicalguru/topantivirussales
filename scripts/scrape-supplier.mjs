// Scrapes antivussales.com product pages → supplier-products.json
// Extracts: slug, name, sku(mpn), priceOld, priceNew, image, description
import fs from 'fs';

const slugs = JSON.parse(fs.readFileSync('supplier-slugs.json', 'utf8'));
const OUT = 'supplier-products.json';
const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const todo = slugs.filter(s => !done[s]);
console.log(`total ${slugs.length}, cached ${Object.keys(done).length}, fetching ${todo.length}`);

const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; catalog-sync)' };

function parse(html, slug) {
  const get = (re) => (html.match(re) || [])[1] || '';
  const name = get(/<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
  const mpn = get(/mpn"\s+content="([^"]+)"/i) || get(/itemprop="mpn"\s+content="([^"]+)"/i);
  const priceNew = parseFloat(get(/price-new[^>]*>\$?([0-9]+\.?[0-9]*)/i)) ||
                   parseFloat(get(/itemprop="price"\s+content="([0-9.]+)"/i)) || 0;
  const priceOld = parseFloat(get(/price-old[^>]*>\$?([0-9]+\.?[0-9]*)/i)) || priceNew;
  // product image: prefer /image/data/ non-cache, else cache 500x500
  let img = '';
  const imgs = [...html.matchAll(/src="([^"]*\/image\/(?:cache\/)?data\/[^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/gi)].map(m => m[1]);
  img = imgs.find(u => !u.includes('/cache/')) || imgs.find(u => u.includes('500x500')) || imgs[0] || '';
  // description: first substantial text block
  let desc = '';
  const dm = html.match(/itemprop="description"[^>]*>([\s\S]*?)<\/div>/i) || html.match(/class="product-description"[^>]*>([\s\S]*?)<\/div>/i);
  if (dm) desc = dm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return { slug, name, sku: mpn, priceNew, priceOld, image: img, description: desc.slice(0, 3000) };
}

async function fetchOne(slug) {
  const url = `https://www.antivirussales.com/store/${slug}`;
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(url, { headers: UA });
      if (r.status === 404) return { slug, error: '404' };
      const html = await r.text();
      return parse(html, slug);
    } catch (e) {
      if (a === 2) return { slug, error: String(e) };
      await new Promise(r => setTimeout(r, 800 * (a + 1)));
    }
  }
}

const CONC = 6;
let i = 0, ok = 0, fail = 0;
async function worker() {
  while (i < todo.length) {
    const s = todo[i++];
    const p = await fetchOne(s);
    if (p.error) { fail++; } else { done[s] = p; ok++; }
    if ((ok + fail) % 25 === 0) {
      fs.writeFileSync(OUT, JSON.stringify(done, null, 1));
      console.log(`${ok + fail}/${todo.length} (${fail} failed)`);
    }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
fs.writeFileSync(OUT, JSON.stringify(done, null, 1));
console.log(`done: ${ok} ok, ${fail} failed, total cached ${Object.keys(done).length}`);
