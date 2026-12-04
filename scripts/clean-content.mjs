// Clean migrated product content and auto-generate product variations
// by grouping products that share the same base name.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = fileURLToPath(new URL('../src/content/products/', import.meta.url));
const files = readdirSync(DIR).filter(f => f.endsWith('.json'));

const decode = (s) => (s || '')
  .replace(/&#8211;/g, '–').replace(/&#8212;/g, '—').replace(/&#8220;|&#8221;/g, '"')
  .replace(/&#8216;|&#8217;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#36;/g, '$').replace(/&nbsp;/g, ' ');

const cleanHtml = (html) => (html || '')
  .replace(/\s(data-start|data-end|data-placeholder-tok|data-token-[a-z]+)="[^"]*"/g, '')
  .replace(/<div>\s*<\/div>/g, '')
  .replace(/<span[^>]*>\s*<\/span>/g, '')
  .replace(/<p>\s*<\/p>/g, '')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

const phraseFixes = (html) => (html || '')
  .replace(/customer support resources/gi, 'setup guides and resources')
  .replace(/technical support team/gi, 'customer service team')
  .replace(/24\/7 technical support/gi, 'customer service')
  .replace(/remote technical support/gi, 'customer service');

// ---- variation grouping ----
// Strip decorative parts to find the "base" product family name.
function baseName(name) {
  let n = decode(name)
    .replace(/\s*\((digital license|download|license|subscription)\)\s*/gi, ' ')
    .replace(/\s*[-–—]\s*(USA|Canada|US|CA|Worldwide|Global)\s*$/i, '')
    .replace(/\s+(USA|Canada|US|CA|Worldwide)\s*$/i, '')
    .replace(/\s*[-–—]\s*$/,'')
    .trim();
  // remove trailing duration + device/license terms repeatedly
  const tail = /[\s\-–—\/]*(\d+\s*[- ]?\s*(years?|yrs?)|\d+\s*[- ]?\s*(devices?|pcs?|macs?|android|ios|mobile|tablet|smartphone|computer|laptop)s?)\s*$/i;
  let prev;
  do { prev = n; n = n.replace(tail, '').replace(/[\s\-–—\/]+$/,'').trim(); } while (n !== prev);
  return n;
}

function variantLabel(name, base) {
  let n = decode(name).replace(/\s*\((digital license|download|license|subscription)\)\s*/gi, '');
  // remove base prefix
  const bi = n.toLowerCase().indexOf(base.toLowerCase());
  if (bi >= 0) n = n.slice(bi + base.length);
  n = n.replace(/[-–—\s\/]+/g, ' ').replace(/\b(usa|canada|us|ca)\b/gi, ' $1 ')
       .replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
  // reorder: keep region at end
  const region = n.match(/\b(USA|Canada|US|CA)\b/i);
  let core = n.replace(/\b(USA|Canada|US|CA)\b/gi, '').replace(/\s{2,}/g,' ').trim();
  core = core.replace(/\s*\/\s*/g, ' / ').replace(/-/g, ' ').replace(/\s{2,}/g,' ').trim();
  if (!core) return decode(name);
  return region ? `${core} – ${region[0].toUpperCase()}` : core;
}

const products = files.map(f => {
  const p = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  return { file: f, slug: f.replace(/\.json$/, ''), p };
});

// compute bases
for (const it of products) {
  it.base = baseName(it.p.name);
  it.label = variantLabel(it.p.name, it.base);
}

const groups = new Map();
for (const it of products) {
  if (!groups.has(it.base)) groups.set(it.base, []);
  groups.get(it.base).push(it);
}

let variantCount = 0;
for (const it of products) {
  const g = groups.get(it.base).filter(m => m.slug !== it.slug);
  it.p.name = decode(it.p.name).replace(/\s{2,}/g, ' ').trim();
  it.p.shortDescription = phraseFixes(cleanHtml(it.p.shortDescription));
  it.p.description = phraseFixes(cleanHtml(it.p.description));
  it.p.variants = g.map(m => ({
    label: m.label,
    url: `/product/${m.slug}/`,
    price: m.p.price,
  }));
  variantCount += it.p.variants.length;
  writeFileSync(join(DIR, it.file), JSON.stringify(it.p, null, 1));
}

const multi = [...groups.values()].filter(g => g.length > 1).length;
console.log(`products: ${products.length}, families with variations: ${multi}, variant links written: ${variantCount}`);
// sample
for (const [b, g] of groups) if (g.length > 1) console.log(' ', b, '→', g.map(x => x.label).join(' | '));
