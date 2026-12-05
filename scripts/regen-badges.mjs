// Regenerates the 24 variant badge images with the new compact badge style.
// Sources the ORIGINAL base image from the commit before badges were added,
// composites the smaller badge, and overwrites public/uploads/generated/*.png.
// Product JSONs already point at these paths — no JSON changes needed.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import sharp from 'sharp';

const DIR = 'src/content/products';
const OUT = 'public/uploads/generated';
const BASE_COMMIT = '5620ab3451eb40400976dba33cb9686d9a46bd00'; // before badge commit

function specParts(name) {
  const d = name.match(/(\d+)\s*[-\s/]?(years?|yrs?|months?)/i);
  const dur = d ? `${d[1]} ${/^y/i.test(d[2]) ? 'YEAR' : 'MONTH'}${d[1] === '1' ? '' : 'S'}` : '';
  const v = name.match(/(\d+)\s*[-\s/]?(devices?|pcs?|macs?|computers?)/i);
  let dev = '';
  if (v) {
    const n = parseInt(v[1], 10);
    const unit = /^p/i.test(v[2]) ? 'PC' : /^mac/i.test(v[2]) ? 'MAC' : 'DEVICE';
    dev = `${v[1]} ${unit}${n > 1 ? 'S' : ''}`;
  }
  return [dur, dev].filter(Boolean).join(' • ') || 'DIGITAL LICENSE';
}

let done = 0, failed = 0;
for (const f of fs.readdirSync(OUT).filter(f => f.endsWith('.png'))) {
  const slug = f.replace(/\.png$/, '');
  const jsonPath = path.join(DIR, slug + '.json');
  if (!fs.existsSync(jsonPath)) { console.log('no json for', slug); failed++; continue; }

  // Original image src from git history.
  let origSrc = '';
  try {
    const old = JSON.parse(execSync(`git show ${BASE_COMMIT}:src/content/products/${slug}.json`, { encoding: 'utf8' }));
    origSrc = old.images?.[0]?.src || '';
  } catch (e) { console.log('git show failed', slug, e.message); failed++; continue; }
  const basePath = path.join('public', origSrc);
  if (!origSrc || !fs.existsSync(basePath)) { console.log('missing base', slug, origSrc); failed++; continue; }

  const p = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const badge = specParts(p.name || '');
  const meta = await sharp(basePath).metadata();
  const W = meta.width, H = meta.height;

  const fontSize = Math.max(15, Math.min(34, Math.round(H * 0.075)));
  const padX = Math.round(fontSize * 0.8);
  const estW = badge.length * fontSize * 0.54 + padX * 2;
  const badgeW = Math.min(Math.round(W * 0.42), Math.round(estW));
  const badgeH = Math.round(fontSize * 1.7);
  const x = Math.round(W * 0.025), y = H - badgeH - Math.round(H * 0.03);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9ccc58"/><stop offset="1" stop-color="#4e8a1e"/>
      </linearGradient>
      <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.3"/>
      </filter>
    </defs>
    <g filter="url(#s)">
      <rect x="${x}" y="${y}" width="${badgeW}" height="${badgeH}" rx="${Math.round(badgeH / 4)}" fill="url(#g)"/>
      <rect x="${x}" y="${y}" width="${badgeW}" height="${badgeH}" rx="${Math.round(badgeH / 4)}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5"/>
    </g>
    <text x="${x + badgeW / 2}" y="${y + badgeH / 2}" dy="0.36em" text-anchor="middle"
      font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="${fontSize}"
      fill="#ffffff" letter-spacing="0.5">${badge}</text>
  </svg>`;

  await sharp(basePath)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, f));
  done++;
}
console.log(`regenerated: ${done}, failed: ${failed}`);
