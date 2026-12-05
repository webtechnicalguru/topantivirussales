// Enrich product descriptions with the supplier's official marketing copy.
// Matches our products to scripts/supplier-cache/*.html via normalized name,
// extracts itemprop="description", and appends it as an "Overview" section.
import fs from 'fs';
import path from 'path';

const PROD = 'src/content/products/';
const CACHE = 'scripts/supplier-cache/';
const APPLY = process.argv.includes('--apply');

const REGION_RE = /\s*[-–]\s*(united states & canada|usa\s*\/\s*canada|usa-canada|u\.?s\.?a\.?\s*&?\s*canada|global|worldwide|americas?|canada|c\.?a\.?(?:ec)?|u\.?s\.?(?:a\.?)?x?|europe\s*\/\s*uk|uk\s*\/\s*europe|europe|uk|tss|mar|eu)\s*$/i;
const TERM_RE = /(\d+\s*[- ]?\s*(?:year|month|yr)s?|perpetual|lifetime|lifetime license)/i;
const COV_RE = /(\d+(?:\s*[-–]\s*\d+)?\s*[- ]?\s*(?:pcs|pc|devices|device|seats|seat|users|user|macs|mac|adults|adult|android|iphones?|phones?|mobile)|unlimited\s*[- ]?\s*(?:devices|device|pcs|pc)|\d+\s*[- ]?\s*users?)/i;

const norm = s => (s || '').toLowerCase()
  .replace(/\s*[-–—]\s*/g, ' ')
  .replace(/\b(\d+)\s*[- ]?\s*(years?|yrs?|months?)\b/g, '$1yr')
  .replace(/(\d+(?:\s*[-–]\s*\d+)?)\s*[- ]?\s*(pcs?|devices?|seats?|users?|macs?|phones?|android|iphones?|mobile|adults?)\b/g, '$1dev')
  .replace(/digital license|license|new|\/|\(|\)|–/g, ' ')
  .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();

function parseName(raw) {
  let name = (raw || '').replace(/\s*[-–—]\s*/g, ' - ').trim();
  const rm = name.match(REGION_RE);
  if (rm) name = name.slice(0, rm.index).trim();
  let term = '', coverage = '';
  const tm = name.match(TERM_RE); if (tm) term = tm[1];
  const cm = name.match(COV_RE); if (cm) coverage = cm[1];
  return norm(`${name} ${term} ${coverage}`) || norm(name);
}

// ---- extract supplier descriptions from cache ----
const supDescs = new Map(); // normKey -> text
const cacheFiles = fs.readdirSync(CACHE).filter(f => f.endsWith('.html'));
let extracted = 0;
for (const f of cacheFiles) {
  const html = fs.readFileSync(CACHE + f, 'utf8');
  const dm = html.match(/itemprop="description"[^>]*>([\s\S]*?)<\/div>/i)
    || html.match(/<div[^>]*class="[^"]*product-description[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  if (!dm) continue;
  let txt = dm[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
  if (txt.length < 120) continue;
  // title: prefer itemprop name / og:title
  const tm = html.match(/property="og:title"[^>]*content="([^"]+)"/i)
    || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    || html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = tm ? tm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const key = parseName(title || f.replace(/\.html$/, '').replace(/-new$/, '').replace(/-(usa|canada|caec|global|united-states.*)$/i, ''));
  if (!key) continue;
  if (supDescs.has(key)) {
    // keep the longer description
    if (txt.length <= supDescs.get(key).length) continue;
  }
  supDescs.set(key, txt);
  extracted++;
}
console.log(`supplier descriptions extracted: ${extracted} (unique keys: ${supDescs.size})`);

// ---- match our products ----
const files = fs.readdirSync(PROD).filter(f => f.endsWith('.json'));
let matched = 0, updated = 0, skipped = 0;
const misses = [];
for (const f of files) {
  const fp = PROD + f;
  const j = JSON.parse(fs.readFileSync(fp, 'utf8'));
  const key = parseName(j.name);
  const official = supDescs.get(key);
  if (!official) { misses.push(f.replace('.json', '')); continue; }
  matched++;
  if ((j.description || '').includes('<h3>Overview</h3>')) { skipped++; continue; }
  // split official text into <=2 sentences chunks for readability; keep whole as paragraphs of ~400 chars
  const sentences = official.match(/[^.!?]+[.!?]+["']?\s*/g) || [official];
  let paras = [], cur = '';
  for (const s of sentences) {
    if ((cur + s).length > 420 && cur) { paras.push(cur.trim()); cur = ''; }
    cur += s;
  }
  if (cur.trim()) paras.push(cur.trim());
  const overviewHtml = `<h3>Overview</h3>\n` + paras.map(p => `<p>${p}</p>`).join('\n');
  // insert before "License & delivery" section if present, else append
  const marker = '<h3>License &amp; delivery</h3>';
  const idx = j.description.indexOf(marker);
  const next = idx > -1
    ? j.description.slice(0, idx) + overviewHtml + '\n' + j.description.slice(idx)
    : j.description + '\n' + overviewHtml;
  if (APPLY) { j.description = next; fs.writeFileSync(fp, JSON.stringify(j, null, 1)); updated++; }
}
console.log(`products matched: ${matched}/${files.length}, ${APPLY ? 'updated: ' + updated : '(dry run — pass --apply)'}, already done: ${skipped}`);
console.log(`unmatched (legacy/no supplier page): ${misses.length}`);
fs.writeFileSync('scripts/enrich-misses.json', JSON.stringify(misses, null, 1));
