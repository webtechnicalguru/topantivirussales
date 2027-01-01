import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const GUIDES_PATH = path.join(ROOT, 'src/data/guides.json');
const PRODUCTS_DIR = path.join(ROOT, 'src/content/products');
const WRITE = process.argv.includes('--write');
const hiddenBrandSlugs = new Set(['bitdefender']);

const slugReplacements = new Map([
  ['norton-360-deluxe-2026', 'norton-360-deluxe-1-year-5-device'],
  ['norton-360-deluxe-2026-1-year-5-device', 'norton-360-deluxe-1-year-5-device'],
  ['avast-secureline-vpn-1-year-10-device', 'avast-premium-vpn-1-year-10-device'],
  ['iolo-system-shield-antivirus-antispyware-1-year-10-pc', 'iolo-system-shield-antivirus-and-antispyware-1-year-10-pc'],
  ['iolo-system-mechanic-professional-3-year-1-device', 'iolo-system-mechanic-pro-1-year-10-pc'],
  ['mcafee-total-protection-1-year-5-devices', 'mcafee-total-protection-1-year-10-devices'],
]);

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function baseProductName(name) {
  return String(name || '')
    .replace(/\(.*?\)/g, '')
    .replace(/\s+[–—-]\s+/g, ' ')
    .replace(/\s*[–—-]?\s*\d+[-\s]?years?\b.*$/i, '')
    .replace(/\s*\/.*$/g, '')
    .replace(/\s+20\d{2}\b/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function isHiddenProduct(slug, data) {
  const lowerSlug = slug.toLowerCase();
  const lowerName = String(data.name || '').toLowerCase();
  return (data.brands || []).some((brand) => hiddenBrandSlugs.has(brand))
    || (data.categories || []).some((category) => hiddenBrandSlugs.has(category))
    || [...hiddenBrandSlugs].some((brand) => lowerSlug.startsWith(`${brand}-`) || lowerName.startsWith(`${brand} `));
}

function loadProducts() {
  const products = new Map();
  for (const file of fs.readdirSync(PRODUCTS_DIR)) {
    if (!file.endsWith('.json')) continue;
    const slug = file.replace(/\.json$/, '');
    const data = readJson(path.join(PRODUCTS_DIR, file));
    if (!isHiddenProduct(slug, data)) products.set(slug, data);
  }
  return products;
}

function normalizeProducts(guide) {
  if (!Array.isArray(guide.products)) return 0;
  let changed = 0;
  guide.products = guide.products.map((slug) => {
    const replacement = slugReplacements.get(slug);
    if (replacement) changed++;
    return replacement || slug;
  });
  guide.products = [...new Set(guide.products)];
  return changed;
}

function brandAliases(brandKey) {
  const aliases = [brandKey.replace(/-/g, ' ')];
  if (brandKey === 'hma-vpn') aliases.push('hma', 'hide my ass', 'hidemyass');
  if (brandKey === 'f-secure') aliases.push('f secure');
  return aliases;
}

function brandAppearsInGuide(guide, brandKey) {
  const context = `${guide.slug} ${guide.title || ''}`.toLowerCase().replace(/-/g, ' ');
  return brandAliases(brandKey).some((alias) => alias && context.includes(alias));
}

function platformMismatch(guide, slug, product) {
  const context = `${guide.slug} ${guide.title || ''}`.toLowerCase();
  const target = `${slug} ${product.name || ''}`.toLowerCase();
  if (/iphone|ios/.test(context) && /android/.test(target) && !/ios|iphone/.test(target)) return true;
  if (/android/.test(context) && /iphone|ios/.test(target) && !/android/.test(target)) return true;
  if (/windows/.test(context) && /mobile|android|iphone|ios|for mac/.test(target)) return true;
  return false;
}

function chooseProducts(guide, products) {
  const chosen = [];
  const seenBrands = new Set();
  const seenLines = new Set();
  for (const slug of guide.products || []) {
    if (chosen.length >= 4) break;
    const product = products.get(slug);
    if (!product || product.inStock === false || platformMismatch(guide, slug, product)) continue;
    const vpnTopic = /vpn/.test(guide.slug);
    const vpnProduct = /vpn/i.test(product.name);
    if (vpnTopic && !/antivirus-vs-vpn/.test(guide.slug) && !vpnProduct) continue;
    if (!vpnTopic && /-vs-/.test(guide.slug) && vpnProduct) continue;
    const brandKey = String((product.brands || [])[0] || baseProductName(product.name).split(' ')[0] || '').toLowerCase();
    const lineKey = baseProductName(product.name).toLowerCase().replace(/\s+home$/i, '').replace(/\s{2,}/g, ' ').trim();
    if ((brandKey && seenBrands.has(brandKey)) || seenLines.has(lineKey)) continue;
    chosen.push({ slug, product, brandKey });
    if (brandKey) seenBrands.add(brandKey);
    seenLines.add(lineKey);
  }
  if (/\bvs\b|versus/i.test(`${guide.slug} ${guide.title || ''}`)) {
    const mentioned = chosen.filter((item) => item.brandKey && brandAppearsInGuide(guide, item.brandKey));
    if (mentioned.length) return mentioned.slice(0, 2);
  }
  return chosen.slice(0, 2);
}

function hash(value) {
  let out = 0;
  for (const char of value) out = ((out << 5) - out + char.charCodeAt(0)) | 0;
  return Math.abs(out);
}

function productLink(item) {
  return `<a href="/product/${item.slug}/" class="product-link">${escapeHtml(baseProductName(item.product.name))}</a>`;
}

function isCommercialGuide(guide) {
  return /(?:^|-)vs(?:-|$)|versus|best-|price|deals|comparison|plans-explained|license-types/.test(guide.slug)
    || /\bvs\b|best|price|deals|comparison/i.test(guide.title || '');
}

function noteParagraph(guide, items) {
  const commercial = isCommercialGuide(guide);
  const links = items.map(productLink);
  const variant = hash(guide.slug) % 3;
  let sentence;
  if (links.length === 2) {
    const twoCommercial = [
      `If you want to check current availability while comparing, you can compare the current ${links[0]} and ${links[1]} licenses before deciding.`,
      `For a quick price check, compare the current ${links[0]} license with the ${links[1]} license before choosing either one.`,
      `If you are already leaning one way, you can check ${links[0]} or ${links[1]} directly and compare the device count, term, and activation region.`,
    ];
    const twoEditorial = [
      `If you need a genuine license after narrowing down the options, you can compare the current ${links[0]} license with the ${links[1]} license before buying.`,
      `Before choosing a replacement, you can check ${links[0]} or ${links[1]} for the current device count, term, and activation details.`,
      `When you are ready to compare prices, the current ${links[0]} and ${links[1]} licenses are the relevant places to start.`,
    ];
    sentence = (commercial ? twoCommercial : twoEditorial)[variant];
  } else {
    const oneCommercial = [
      `If you want to check current availability while reading, you can view the current ${links[0]} license before deciding.`,
      `For a quick price check, you can view the current ${links[0]} license before choosing.`,
      `If this option fits your devices, you can check the current ${links[0]} license directly before buying.`,
    ];
    const oneEditorial = [
      `If you need a genuine replacement or new license after following this guide, you can check the current ${links[0]} license before buying.`,
      `Before choosing a replacement license, you can check the current ${links[0]} listing for device count, term, and region.`,
      `If this guide leaves you ready to replace or upgrade your protection, ${links[0]} is the relevant license to compare first.`,
    ];
    sentence = (commercial ? oneCommercial : oneEditorial)[variant];
  }
  return `<p data-product-note="true">${sentence}</p>`;
}

function insertionIndex(html, commercial) {
  if (commercial) {
    const firstHeading = html.search(/<h2[\s>]/i);
    if (firstHeading > 500 && firstHeading < html.length * 0.48) return firstHeading;
  }
  const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gis)];
  const faq = headings.find((match) => /faq|frequently asked/i.test(match[1].replace(/<[^>]+>/g, '')));
  if (faq) return faq.index;
  const finalHeading = headings.at(-1);
  if (finalHeading && finalHeading.index > html.length * 0.45) return finalHeading.index;
  return html.length;
}

function insertNote(html, note, commercial) {
  const index = insertionIndex(html, commercial);
  return `${html.slice(0, index)}\n\n${note}\n\n${html.slice(index)}`;
}

function repairExampleProductLinks(guide) {
  let repaired = 0;
  guide.content = guide.content.replace(/<a\s+href=["']https:\/\/example\.com\/products\/([^"']+)["'][^>]*>/g, (match, slug) => {
    repaired++;
    return `<a href="/product/${slug}/" class="product-link">`;
  });
  return repaired;
}

function processGuide(guide, products) {
  const normalized = normalizeProducts(guide);
  const repaired = repairExampleProductLinks(guide);
  if (!Array.isArray(guide.products) || !guide.products.length) {
    return { status: 'no-products', content: guide.content, links: [], normalized, repaired };
  }
  const existingNote = guide.content.match(/<p data-product-note="true">.*?<\/p>/s);
  if (existingNote) {
    const items = chooseProducts(guide, products);
    const note = items.length ? noteParagraph(guide, items) : '';
    if (note !== existingNote[0]) {
      return {
        status: 'linked', content: guide.content.replace(existingNote[0], note),
        links: items.map((item) => ({ slug: item.slug, phrase: baseProductName(item.product.name) })),
        normalized, repaired,
      };
    }
  }
  if ((guide.content.match(/href=["']\/product\//g) || []).length > 0) {
    return { status: 'already-linked', content: guide.content, links: [], normalized, repaired };
  }

  const items = chooseProducts(guide, products);
  if (!items.length) {
    return { status: 'no-valid-products', content: guide.content, links: [], normalized, repaired };
  }
  const note = noteParagraph(guide, items);
  return {
    status: 'linked',
    content: insertNote(guide.content, note, isCommercialGuide(guide)),
    links: items.map((item) => ({ slug: item.slug, phrase: baseProductName(item.product.name) })),
    normalized,
    repaired,
  };
}

const guides = readJson(GUIDES_PATH);
const products = loadProducts();
const summary = { linked: 0, alreadyLinked: 0, noValidProducts: 0, noProducts: 0, insertions: 0, normalizedSlugs: 0, repairedLinks: 0 };
const details = [];

for (const guide of guides) {
  const result = processGuide(guide, products);
  summary.normalizedSlugs += result.normalized;
  summary.repairedLinks += result.repaired || 0;
  if (result.status === 'linked') {
    summary.linked++;
    summary.insertions += result.links.length;
    details.push(`${guide.slug}: ${result.links.map((link) => `${link.phrase} -> ${link.slug}`).join(' | ')}`);
    guide.content = result.content;
  } else if (result.status === 'already-linked') {
    summary.alreadyLinked++;
  } else if (result.status === 'no-products') {
    summary.noProducts++;
  } else {
    summary.noValidProducts++;
    details.push(`${guide.slug}: no valid visible product`);
  }
}

if (WRITE) {
  fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(guides, null, 1)}\n`);
}

console.log(JSON.stringify({ mode: WRITE ? 'write' : 'dry-run', ...summary }, null, 2));
console.log(details.slice(0, 90).join('\n'));
