// Audit the live WordPress site via public REST APIs.
// Writes raw JSON into src/data/raw/ for inspection.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = 'https://topantivirussales.com';
const OUT = new URL('../src/data/raw/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
mkdirSync(OUT, { recursive: true });

async function getJSON(path) {
  const res = await fetch(BASE + path, { headers: { 'User-Agent': 'site-migration/1.0' } });
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}

async function getAll(path) {
  const all = [];
  let page = 1;
  for (;;) {
    const sep = path.includes('?') ? '&' : '?';
    const batch = await getJSON(`${path}${sep}per_page=100&page=${page}`);
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < 100) break;
    page++;
    if (page > 20) break;
  }
  return all;
}

const products = await getAll('/wp-json/wc/store/v1/products');
writeFileSync(join(OUT, 'products.json'), JSON.stringify(products));
console.log('products:', products.length);

const cats = await getJSON('/wp-json/wc/store/v1/products/categories?per_page=100');
writeFileSync(join(OUT, 'categories.json'), JSON.stringify(cats));
console.log('categories:', cats.length);
cats.forEach(c => console.log('  cat', c.id, c.slug, 'count=' + c.count, c.name));

const pages = await getAll('/wp-json/wp/v2/pages?_fields=id,slug,link,title,status,content,parent');
writeFileSync(join(OUT, 'pages.json'), JSON.stringify(pages));
console.log('pages:', pages.length);
pages.forEach(p => console.log('  page', p.id, p.slug, '->', p.link));

const posts = await getAll('/wp-json/wp/v2/posts?_fields=id,slug,link,title,status,date,excerpt,content');
writeFileSync(join(OUT, 'posts.json'), JSON.stringify(posts));
console.log('posts:', posts.length);

// product tags
const tags = await getJSON('/wp-json/wc/store/v1/products/tags?per_page=100');
writeFileSync(join(OUT, 'tags.json'), JSON.stringify(tags));
console.log('tags:', tags.length);

// brands (if plugin exposes via store api? try wp/v2)
try {
  const brands = await getAll('/wp-json/wp/v2/brands?_fields=id,slug,name,count');
  writeFileSync(join(OUT, 'brands.json'), JSON.stringify(brands));
  console.log('brands:', brands.length);
} catch (e) {
  console.log('brands: not available via REST');
}
