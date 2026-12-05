// Generates per-variant product images for families where every option
// shares the same base image. Composites a spec badge (e.g. "1 YEAR • 3 PCs")
// onto a copy of the base image and points each product's images[0] at it.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import sharp from 'sharp';

const DIR = 'src/content/products';
// v2 dir: /uploads/* is served with a 1-year immutable cache, so each
// regeneration needs a fresh URL or browsers keep the old badge image.
const OUT = 'public/uploads/generated/v2';
fs.mkdirSync(OUT, { recursive: true });

const slugOf = (url) => (String(url).match(/\/product\/([^/?#]+)/) || [])[1] || '';

function specParts(name) {
  const d = name.match(/(\d+)\s*[-\s/]?(years?|yrs?|months?)/i);
  const dur = d
    ? `${d[1]} ${/^y/i.test(d[2]) ? 'YEAR' : 'MONTH'}${d[1] === '1' ? '' : 'S'}`
    : '';
  const v = name.match(/(\d+)\s*[-\s/]?(devices?|pcs?|macs?|computers?)/i);
  let dev = '';
  if (v) {
    const n = parseInt(v[1], 10);
    const unit = /^p/i.test(v[2]) ? 'PC' : /^mac/i.test(v[2]) ? 'MAC' : 'DEVICE';
    dev = `${v[1]} ${unit}${n > 1 ? 'S' : ''}`;
  }
  return [dur, dev].filter(Boolean).join(' • ') || 'DIGITAL LICENSE';
}

const prods = {};
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  prods[j.slug || f.replace(/\.json$/, '')] = { file: f, ...j };
}

// Group into variant families (self + variant targets).
const families = new Map();
for (const [slug, p] of Object.entries(prods)) {
  const members = [slug, ...(p.variants || []).map(v => slugOf(v.url)).filter(Boolean)].sort();
  if (members.length < 2) continue;
  const key = members.join('|');
  if (!families.has(key)) families.set(key, new Set(members));
}

let generated = 0, skipped = 0;
for (const members of families.values()) {
  const list = [...members].filter(s => prods[s]);
  const imgs = list.map(s => (prods[s].images?.[0]?.src || ''));
  // Skip families with genuinely distinct supplier imagery. Generated
  // badge images count as "same family" so they can be regenerated.
  const nonGen = imgs.filter(i => i && !i.includes('/generated/'));
  const allGenerated = imgs.length > 0 && imgs.every(i => i.includes('/generated/'));
  if (new Set(imgs).size > 1 && nonGen.length > 1 && !allGenerated) { skipped++; continue; }
  // Recover the ORIGINAL shared base image: current images[0] may already
  // point at a generated badge file, so read the pre-badge JSON from git.
  let base = nonGen[0] || '';
  const p0file = prods[list[0]]?.file || `${list[0]}.json`;
  if (!base) {
    try {
      const old = execSync(`git show 15f1e24~1:src/content/products/${p0file}`, { encoding: 'utf8' });
      const oldImgs = (JSON.parse(old).images || []).map(i => i.src || '');
      base = oldImgs.find(i => i && i.startsWith('/uploads/') && !i.includes('/generated/')) || oldImgs[0] || '';
    } catch { /* fall through */ }
  }
  if (!base || !base.startsWith('/uploads/')) { skipped++; continue; }
  const basePath = path.join('public', base);
  if (!fs.existsSync(basePath)) { skipped++; continue; }

  const meta = await sharp(basePath).metadata();
  const W = meta.width, H = meta.height;
  if (!W || !H) { skipped++; continue; }

  for (const s of list) {
    const p = prods[s];
    const badge = specParts(p.name || '');
    const out = `/uploads/generated/v2/${s}.png`;

    // Small badge: ~3.2% of image height. Width is measured from the text
    // and the font shrinks until the whole label fits inside the chip —
    // no clipped edges.
    let fontSize = Math.max(10, Math.min(15, Math.round(H * 0.032)));
    let padX, estW, badgeW, badgeH;
    for (let guard = 0; guard < 8; guard++) {
      padX = Math.round(fontSize * 0.6);
      estW = badge.length * fontSize * 0.68 + padX * 2 + 10;
      badgeW = Math.min(Math.round(W * 0.46), Math.ceil(estW));
      if (estW <= W * 0.46 || fontSize <= 10) break;
      fontSize -= 1;
    }
    badgeH = Math.round(fontSize * 1.55);
    // Top-right corner chip.
    const x = W - badgeW - Math.round(W * 0.02), y = Math.round(H * 0.025);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#9ccc58"/><stop offset="1" stop-color="#4e8a1e"/>
        </linearGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.28"/>
        </filter>
      </defs>
      <g filter="url(#s)">
        <rect x="${x}" y="${y}" width="${badgeW}" height="${badgeH}" rx="${Math.round(badgeH / 4)}" fill="url(#g)"/>
        <rect x="${x}" y="${y}" width="${badgeW}" height="${badgeH}" rx="${Math.round(badgeH / 4)}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
      </g>
      <text x="${x + badgeW / 2}" y="${y + badgeH / 2}" dy="0.36em" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="${fontSize}"
        fill="#ffffff" letter-spacing="1">${badge}</text>
    </svg>`;

    await sharp(basePath)
      .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
      .png({ compressionLevel: 9 })
      .toFile(path.join('public', out));

    p.images = p.images?.length ? p.images : [{}];
    p.images[0] = { src: out, alt: `${p.name} — ${badge}`, width: W, height: H };
    fs.writeFileSync(path.join(DIR, p.file || `${s}.json`), JSON.stringify(p, null, 2) + '\n');
    generated++;
  }
}
console.log(`families skipped (already varied): ${skipped}`);
console.log(`variant images generated: ${generated}`);
