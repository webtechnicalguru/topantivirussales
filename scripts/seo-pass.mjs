// Prepend a consistent, GMC-safe SEO intro to each product's short description.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = fileURLToPath(new URL('../src/content/products/', import.meta.url));
const cats = JSON.parse(readFileSync(fileURLToPath(new URL('../src/data/categories.json', import.meta.url)), 'utf8'));
const files = readdirSync(DIR).filter(f => f.endsWith('.json'));
const decode = (s) => (s || '').replace(/&#8211;/g, '–').replace(/&amp;/g, '&').replace(/&#8217;/g, "'");

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let n = 0;
for (const f of files) {
  const p = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  const catName = cats.find(c => p.categories?.includes(c.slug))?.name || 'software';
  const name = decode(p.name).replace(/\s*\(Digital License\)\s*/i, '').trim();
  const intro = `<p><strong>${esc(name)}</strong> — genuine ${esc(catName)} digital license. Secure PayPal checkout with instant email delivery of your license key and activation instructions. One-time purchase for customers in the USA and Canada.</p>`;
  const existing = p.shortDescription || '';
  if (!existing.includes('genuine') || !existing.trim().startsWith('<p><strong>')) {
    p.shortDescription = intro + '\n' + existing;
    writeFileSync(join(DIR, f), JSON.stringify(p, null, 1));
    n++;
  }
}
console.log('updated', n, 'of', files.length);
