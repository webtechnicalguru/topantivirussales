// Re-fetches antivirussales.com product pages, caches raw HTML, parses robustly.
// Price strategy: first itemprop="price" content (product's own Offer schema),
// fallback price-new block. Also records every price seen for audit.
import fs from 'fs';
import path from 'path';

const slugs = JSON.parse(fs.readFileSync('supplier-slugs.json', 'utf8'));
const OUT = 'supplier-products.json';
const DIR = 'scripts/supplier-cache';
fs.mkdirSync(DIR, { recursive: true });
const FORCE = process.argv.includes('--force');
const done = (!FORCE && fs.existsSync(OUT)) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
if (FORCE) console.log('FORCE mode — refetching all');
const todo = slugs.filter(s => !done[s]);
console.log(`total ${slugs.length}, cached ${Object.keys(done).length}, fetching ${todo.length}`);

const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; catalog-sync)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

function parse(html, slug) {
  const get = (re) => (html.match(re) || [])[1] || '';
  const name = get(/<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
  const mpn = get(/itemprop="mpn"\s+content="([^"]+)"/i);
  // all itemprop prices in doc order — first should be the main product offer
  const schemaPrices = [...html.matchAll(/itemprop="price"\s+content="([0-9.]+)"/gi)].map(m => parseFloat(m[1]));
  const blockNew = parseFloat(get(/price-new[^>]*>\$?([0-9]+\.?[0-9]*)/i));
  const blockOld = parseFloat(get(/price-old[^>]*>\$?([0-9]+\.?[0-9]*)/i));
  // prefer schema price that is close to visible block price; else first schema price; else block
  let priceNew = schemaPrices[0] || blockNew || 0;
  if (blockNew && schemaPrices.length && Math.abs(blockNew - schemaPrices[0]) > 0.01 && schemaPrices.length > 1) {
    // ambiguous — pick schema price matching block if any
    const match = schemaPrices.find(p => Math.abs(p - blockNew) < 0.01);
    if (match) priceNew = match;
  }
  const priceOld = blockOld || priceNew;
  const imgs = [...html.matchAll(/src="([^"]*\/image\/(?:cache\/)?data\/[^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/gi)].map(m => m[1]);
  const img = imgs.find(u => !u.includes('/cache/')) || imgs.find(u => u.includes('500x500')) || imgs[0] || '';
  const dm = html.match(/itemprop="description"[^>]*>([\s\S]*?)<\/div>/i) || html.match(/class="product-description"[^>]*>([\s\S]*?)<\/div>/i);
  const desc = dm ? dm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  return { slug, name, sku: mpn, priceNew, priceOld, image: img, description: desc.slice(0, 3000), pricesSeen: [...new Set(schemaPrices)] };
}

async function fetchOne(slug) {
  const url = `https://www.antivirussales.com/store/${slug}`;
  const cacheFile = path.join(DIR, slug + '.html');
  for (let a = 0; a < 3; a++) {
    try {
      let html;
      const r = await fetch(url, { headers: UA });
      if (r.status === 404) return { slug, error: '404' };
      html = await r.text();
      fs.writeFileSync(cacheFile, html);
      return parse(html, slug);
    } catch (e) {
      if (a === 2) return { slug, error: String(e) };
      await sleep(800 * (a + 1));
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
    await sleep(120);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
fs.writeFileSync(OUT, JSON.stringify(done, null, 1));
console.log(`done: ${ok} ok, ${fail} failed, total cached ${Object.keys(done).length}`);
