import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const PRODUCTS_DIR = 'src/content/products';
const OUT_DIR = 'public/uploads/merchant';
const MANIFEST = 'src/data/merchant-images.json';
const SIZE = 1200;
const hiddenBrandSlugs = new Set(['bitdefender']);

fs.mkdirSync(OUT_DIR, { recursive: true });

function isHiddenProduct(slug, data) {
  const lowerSlug = slug.toLowerCase();
  const lowerName = String(data.name || '').toLowerCase();
  return (data.brands || []).some((brand) => hiddenBrandSlugs.has(brand))
    || (data.categories || []).some((category) => hiddenBrandSlugs.has(category))
    || [...hiddenBrandSlugs].some((brand) => lowerSlug.startsWith(`${brand}-`) || lowerName.startsWith(`${brand} `));
}

const sources = new Map();
for (const file of fs.readdirSync(PRODUCTS_DIR)) {
  if (!file.endsWith('.json')) continue;
  const slug = file.replace(/\.json$/, '');
  const product = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, file), 'utf8'));
  if (isHiddenProduct(slug, product)) continue;
  const src = product.images?.[0]?.src;
  if (!src?.startsWith('/uploads/')) continue;
  const input = path.join('public', src);
  if (fs.existsSync(input)) sources.set(src, input);
}

const manifest = {};
let generated = 0;
let reused = 0;
const failures = [];

for (const [src, input] of [...sources].sort()) {
  try {
    const inputBuffer = fs.readFileSync(input);
    const hash = crypto.createHash('sha256').update(inputBuffer).digest('hex').slice(0, 12);
    const base = path.basename(src).replace(/\.[^.]+$/, '').replace(/[^a-z0-9-]+/gi, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').toLowerCase();
    const out = `/uploads/merchant/${base}-${hash}.jpg`;
    const output = path.join('public', out);
    if (!fs.existsSync(output)) {
      await sharp(inputBuffer)
        .flatten({ background: '#ffffff' })
        .resize(SIZE, SIZE, { fit: 'contain', background: '#ffffff', kernel: 'lanczos3' })
        .jpeg({ quality: 88, mozjpeg: true })
        .toFile(output);
      generated++;
    } else {
      reused++;
    }
    manifest[src] = out;
  } catch (error) {
    failures.push({ src, error: error.message });
  }
}

fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify({ sources: sources.size, generated, reused, failures }, null, 2));
if (failures.length) process.exitCode = 1;
