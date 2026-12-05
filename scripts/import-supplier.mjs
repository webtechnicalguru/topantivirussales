// Imports new products from supplier-products.json (antivirussales.com catalog)
// into src/content/products/ at supplier price −10%, downloads images,
// updates categories/brands/tags, links variant families.
import fs from 'fs';
import path from 'path';

const SUP = JSON.parse(fs.readFileSync('supplier-products.json', 'utf8'));
const PROD_DIR = 'src/content/products';
const UP_DIR = 'public/uploads';
fs.mkdirSync(UP_DIR, { recursive: true });

// ---------- helpers ----------
const slugify = s => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const norm = s => (s || '').toLowerCase()
  .replace(/digital license|license|new|\/|\(|\)|-/g, '')
  .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();

const REGION_RE = /\s*[-–]\s*(united states & canada|usa\s*\/\s*canada|usa-canada|u\.?s\.?a\.?\s*&?\s*canada|global|worldwide|americas?|canada|c\.?a\.?(?:ec)?|u\.?s\.?(?:a\.?)?x?|europe\s*\/\s*uk|uk\s*\/\s*europe|europe|uk|tss|mar|eu)\s*$/i;
const TERM_RE = /(\d+\s*[- ]?\s*(?:year|month|yr)s?|perpetual|lifetime|lifetime license)/i;
const COV_RE = /(\d+(?:\s*[-–]\s*\d+)?\s*[- ]?\s*(?:pcs|pc|devices|device|seats|seat|users|user|macs|mac|adults|adult|android|iphones?|phones?|mobile)|unlimited\s*[- ]?\s*(?:devices|device|pcs|pc)|\d+\s*[- ]?\s*users?)/i;

function parseName(raw) {
  let name = (raw || '').replace(/\s*-\s*/g, ' - ').trim();
  let region = '';
  const rm = name.match(REGION_RE);
  if (rm) { region = rm[1].toLowerCase().replace(/\s+/g, ' ').trim(); name = name.slice(0, rm.index).trim(); }
  let term = '', coverage = '';
  const tm = name.match(TERM_RE);
  if (tm) { term = tm[1].toLowerCase().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').trim(); }
  const cm = name.match(COV_RE);
  if (cm) { coverage = cm[1].toLowerCase().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-').trim(); }
  // line = name minus term and coverage fragments
  let line = name;
  if (tm) line = line.replace(tm[0], ' ');
  if (cm) line = line.replace(cm[0], ' ');
  line = line.replace(/[-–—/]/g, ' ').replace(/\s+/g, ' ').trim();
  return { name, line, term, coverage, region };
}

const BRAND_RE = /^(avast|avg|eset|norton|lifelock|mcafee|bitdefender|malwarebytes|trend\s*micro|panda(?:\s*dome)?|webroot|watchdog|iolo|vipre|trustport|hma!?|hidemyass|microsoft|windows|acronis|aomei|ccleaner|easeus|f-secure|heimdal|hitmanpro|kofax|nero|nordvpn|parallels|skylum)/i;
function brandOf(name) {
  const m = (name || '').match(BRAND_RE);
  if (!m) return '';
  let b = m[1].toLowerCase().replace(/\s+/g, '-');
  if (b === 'hidemyass' || b === 'hma') b = 'hma-vpn';
  if (b === 'panda') b = 'panda-dom';
  if (b === 'windows') b = 'microsoft';
  return b;
}
const BRAND_NAMES = {
  avast: 'Avast', avg: 'AVG', eset: 'ESET', norton: 'Norton', lifelock: 'LifeLock',
  mcafee: 'McAfee', bitdefender: 'Bitdefender', malwarebytes: 'Malwarebytes',
  'trend-micro': 'Trend Micro', 'panda-dom': 'Panda Dome', webroot: 'Webroot',
  watchdog: 'Watchdog', iolo: 'iolo', vipre: 'Vipre', trustport: 'TrustPort',
  'hma-vpn': 'HMA!', microsoft: 'Microsoft', acronis: 'Acronis', aomei: 'AOMEI',
  ccleaner: 'CCleaner', easeus: 'EaseUS', 'f-secure': 'F-Secure', heimdal: 'Heimdal',
  hitmanpro: 'HitmanPro', kofax: 'Kofax', nero: 'Nero', nordvpn: 'NordVPN',
  parallels: 'Parallels', skylum: 'Skylum',
};

// region preference: broader/primary first
const REGION_PREF = ['global', 'worldwide', '', 'united states & canada', 'usa / canada', 'usa-canada', 'usa', 'u.s.a', 'us', 'americas', 'canada', 'c.a', 'europe / uk', 'uk / europe', 'europe', 'uk', 'eu', 'tss', 'mar'];
function regionRank(r) {
  const normR = (r || '').replace(/[^a-z]/g, '');
  if (!normR) return 1; // no region stated → treat as global
  for (let i = 0; i < REGION_PREF.length; i++) {
    const normP = REGION_PREF[i].replace(/[^a-z]/g, '');
    if (!normP) continue;
    if (normR === normP || normR.startsWith(normP)) return i;
  }
  return 99;
}

// deterministic per-slug discount in [5.0, 10.0) so prices look organic, not uniform
function discountFor(slug) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) { h ^= slug.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 5 + ((h >>> 0) % 1000) / 1000 * 5;
}
const ourPrice = s => Math.round(s.raw.priceNew * (1 - discountFor(s.slug) / 100) * 100) / 100;

function isBusiness(name) {
  const n = (name || '').toLowerCase();
  if (/home\s*&\s*business|home and business/.test(n)) return false;
  return /business|protect\b|small office|office 365 business|windows.*professional|server|endpoint|company/.test(n);
}

// ---------- load existing ----------
const existingFiles = fs.readdirSync(PROD_DIR).filter(f => f.endsWith('.json'));
const existing = existingFiles.map(f => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(PROD_DIR, f), 'utf8')) }));
const existingKeys = new Set();
const ourParsed = [];
for (const e of existing) {
  const pp = parseName(e.data.name);
  const b = brandOf(e.data.name) || (e.data.brands && e.data.brands[0]) || '';
  const key = `${b}|${norm(pp.line)}|${norm(pp.term)}|${norm(pp.coverage)}`;
  existingKeys.add(key);
  existingKeys.add('N:' + norm(e.data.name));
  ourParsed.push({ file: e.file, data: e.data, parsed: pp, brand: b, key });
}

// ---------- parse + dedupe supplier ----------
const supParsed = [];
for (const [slug, p] of Object.entries(SUP)) {
  if (!p.name || !p.priceNew) continue;
  const pp = parseName(p.name);
  const brand = brandOf(p.name);
  if (!brand) { console.log('NO BRAND:', p.name); continue; }
  supParsed.push({ slug, raw: p, parsed: pp, brand });
}

// region-dedupe within supplier: same brand|line|term|coverage → keep preferred region
const famMap = new Map();
for (const s of supParsed) {
  const key = `${s.brand}|${norm(s.parsed.line)}|${norm(s.parsed.term)}|${norm(s.parsed.coverage)}`;
  s.key = key;
  if (!famMap.has(key)) famMap.set(key, []);
  famMap.get(key).push(s);
}
const chosen = [];
for (const [key, arr] of famMap) {
  arr.sort((a, b) => regionRank(a.parsed.region) - regionRank(b.parsed.region));
  chosen.push(arr[0]);
  if (arr.length > 1) console.log(`region-dedupe [${key}]: kept ${arr[0].slug} (${arr[0].parsed.region || 'none'}), skipped ${arr.slice(1).map(x => x.slug).join(', ')}`);
}

const toImport = chosen.filter(s => !existingKeys.has(s.key) && !existingKeys.has('N:' + norm(s.parsed.name + ' (digital license)')) && !existingKeys.has('N:' + norm(s.raw.name)));
console.log(`supplier parsed: ${supParsed.length}, after region dedupe: ${chosen.length}, already owned: ${chosen.length - toImport.length}, TO IMPORT: ${toImport.length}`);

// ---------- variant families ----------
// family key: brand|line (no term/coverage)
const famKey = s => `${s.brand}|${norm(s.parsed.line)}`;
const famGroups = new Map();
for (const s of toImport) {
  const k = famKey(s);
  if (!famGroups.has(k)) famGroups.set(k, []);
  famGroups.get(k).push(s);
}
// also map existing products into families for cross-linking
const existFam = new Map();
for (const o of ourParsed) {
  const k = famKey({ brand: o.brand, parsed: o.parsed });
  if (!existFam.has(k)) existFam.set(k, []);
  existFam.get(k).push(o);
}

function variantLabel(term, coverage) {
  const t = (term || '').replace(/(\d+)\s*-?\s*(year|yr)/i, '$1 Year').replace(/(\d+)\s*-?\s*month/i, '$1 Month')
    .replace(/perpetual/i, 'Perpetual').replace(/lifetime/i, 'Lifetime');
  const c = (coverage || '').replace(/(\d+(?:\s*[-–]\s*\d+)?)\s*-?\s*(pcs|pc|devices|device|seats|seat|users|user|macs|mac|adults|adult)/i,
    (m, n, u) => `${n} ${u.toUpperCase() === 'PC' ? 'PC' : u[0].toUpperCase() + u.slice(1).replace(/s$/, '') + 's'}`)
    .replace(/unlimited\s*-?\s*(device|devices|pc|pcs)/i, 'Unlimited Devices');
  return [t, c].filter(Boolean).join(' ') || 'Default';
}

// ---------- descriptions ----------
function bulletsFor(s) {
  const n = s.raw.name.toLowerCase();
  if (/vpn|secureline|freedome|hidemyass|nordvpn/.test(n)) return [
    'Encrypts your internet connection on public Wi-Fi and private networks',
    'Hides your IP address and browsing activity from trackers and advertisers',
    'Access region-locked content and browse with reduced throttling',
    'Apps for Windows, Mac, Android, iOS and routers — one account covers all devices',
  ];
  if (/backup|true image|todo backup|myrecover|partition assistant/.test(n)) return [
    'Full disk image and file-level backup with flexible scheduling',
    'Restore your system or files quickly after crashes, ransomware or hardware failure',
    'Disk cloning, partition management and migration tools included',
    'Local and cloud backup destinations with version history',
  ];
  if (/ccleaner|driver updater|tuneup|cleanup|boost|antitrack|breachguard|securepass|password manager|reimage|advanced systemcare/.test(n)) return [
    'Optimizes and cleans your PC for better speed and free disk space',
    'Removes junk files, browser leftovers and invalid registry entries safely',
    'Real-time protection against malicious downloads and suspicious programs',
    'Lightweight background operation with scheduled automatic maintenance',
  ];
  if (/office|windows|parallels|skylum|kofax|nero|luminar/.test(n)) return [
    'Genuine digital license for the full published feature set',
    'Download and activate directly from the publisher\'s official platform',
    'Includes all updates released during the licensed term',
    'License key and step-by-step activation guide delivered by email',
  ];
  if (isBusiness(s.raw.name)) return [
    'Centralized license management for every device in your organization',
    'Advanced threat protection with behavioral analysis and exploit blocking',
    'Email security, web protection and device control for endpoints',
    'Deployment and reporting tools built for IT administrators',
  ];
  if (/android|for mac|mobile/.test(n)) return [
    'Protects your smartphone or tablet against malware, spyware and phishing',
    'Blocks malicious apps, unsafe websites and intrusive ads',
    'Anti-theft features help locate or lock a lost device',
    'Lightweight app with minimal battery impact',
  ];
  return [
    'Award-winning antivirus engine blocks viruses, ransomware, spyware and phishing',
    'Real-time protection scans files, downloads, emails and removable media',
    'Safe browsing and anti-fraud tools warn about malicious websites',
    'Automatic updates keep protection current against the latest threats',
  ];
}

function regionLabel(r) {
  if (!r) return 'USA & Canada';
  if (/global|worldwide/.test(r)) return 'Worldwide';
  if (/united states|usa|u\.s\./.test(r) && /canada|c\.a\./.test(r)) return 'USA & Canada';
  if (/usa|u\.s\.|united states/.test(r)) return 'USA';
  if (/canada|c\.a\./.test(r)) return 'Canada';
  if (/americas/.test(r)) return 'Americas';
  if (/europe|uk/.test(r)) return 'Europe / UK';
  if (/eu/.test(r)) return 'Europe';
  return 'USA & Canada';
}

function buildJson(s, imgLocal, price) {
  const p = s.parsed, raw = s.raw;
  const brandName = BRAND_NAMES[s.brand] || s.brand;
  const displayName = raw.name.replace(REGION_RE, '').replace(/\s+-\s+(?=\d|perpetual|lifetime)/i, ' ').replace(/\s{2,}/g, ' ').trim();
  const fullName = `${displayName} (Digital License)`;
  const lineCore = p.line.toLowerCase().startsWith(brandName.toLowerCase()) ? p.line : `${brandName} ${p.line}`;
  const termTxt = p.term ? p.term.replace(/(\d+)-?\s*(year|yr)/i, '$1 Year').replace(/(\d+)-?\s*month/i, '$1 Month')
    .replace(/perpetual/i, 'Perpetual').replace(/lifetime/i, 'Lifetime') : 'Licensed term';
  const covTxt = p.coverage ? p.coverage.replace(/(\d+(?:\s*[-–]\s*\d+)?)\s*-?\s*(\w+)/, (m, n, u) => `${n} ${u[0].toUpperCase()}${u.slice(1)}`) : '';
  const segTxt = [termTxt, covTxt].filter(Boolean).join(' / ');
  const feats = bulletsFor(s);
  const desc = `<h2>${fullName}</h2>
<p><strong>${lineCore}</strong> — genuine digital license with instant email delivery.</p>
<h3>Key features</h3>
<ul>
${feats.map(f => `  <li>${f}</li>`).join('\n')}
</ul>
<h3>License &amp; delivery</h3>
<ul>
  <li><strong>License term:</strong> ${termTxt}</li>
  ${covTxt ? `<li><strong>Coverage:</strong> ${covTxt}</li>` : ''}
  <li><strong>Delivery:</strong> Digital license key by email, ~15 minutes after payment</li>
  <li><strong>Payment:</strong> Secure PayPal checkout</li>
  <li><strong>Region:</strong> ${regionLabel(p.region)}</li>
</ul>`;
  const shortDesc = `<p><strong>${displayName}</strong> — ${lineCore} digital license${segTxt ? ` for ${segTxt}` : ''}.</p>
<p>License key and activation instructions are emailed within ~15 minutes of payment — one-time purchase for customers in the ${regionLabel(p.region)} region.</p>`;
  return {
    name: fullName,
    sku: (raw.sku || '').replace(/^[*,\s]+/, '') || s.slug,
    type: 'simple',
    description: desc,
    shortDescription: shortDesc,
    price: price.toFixed(2),
    regularPrice: raw.priceNew.toFixed(2),
    salePrice: null,
    onSale: true,
    currency: 'USD',
    stockText: 'In stock',
    inStock: true,
    images: [{ src: imgLocal, alt: `${fullName} — genuine software box`, width: 500, height: 500 }],
    categories: [s.brand, isBusiness(s.raw.name) ? 'business' : 'home-users'],
    tags: [slugify(p.line)],
    brands: [s.brand],
    variants: [],
  };
}

// ---------- download images ----------
async function downloadImage(url, slug) {
  const u = encodeURI(url);
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    if (fs.existsSync(path.join(UP_DIR, `${slug}.${ext}`))) return `/uploads/${slug}.${ext}`;
  }
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      const ct = r.headers.get('content-type') || '';
      const ext = ct.includes('jpeg') || ct.includes('jpg') ? 'jpg' : ct.includes('webp') ? 'webp' : 'png';
      const fn = `${slug}.${ext}`;
      fs.writeFileSync(path.join(UP_DIR, fn), buf);
      return `/uploads/${fn}`;
    } catch (e) {
      if (a === 2) return null;
      await new Promise(r => setTimeout(r, 600 * (a + 1)));
    }
  }
}

// ---------- main ----------
const CONC = 6;
const imgMap = new Map();
{
  let i = 0;
  async function worker() {
    while (i < toImport.length) {
      const s = toImport[i++];
      const local = await downloadImage(s.raw.image, s.slug);
      imgMap.set(s.slug, local);
      if (!local) console.log('IMG FAIL:', s.slug, s.raw.image);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
}
console.log('images downloaded:', [...imgMap.values()].filter(Boolean).length, '/', toImport.length);

// write product files
const written = [];
for (const s of toImport) {
  const imgLocal = imgMap.get(s.slug) || '/uploads/placeholder.png';
  const price = ourPrice(s);
  const data = buildJson(s, imgLocal, price);
  // variants within same family (new products only)
  const sibs = (famGroups.get(famKey(s)) || []).filter(x => x.slug !== s.slug);
  const existSibs = existFam.get(famKey(s)) || [];
  data.variants = [
    ...sibs.map(x => ({
      label: variantLabel(x.parsed.term, x.parsed.coverage),
      url: `/product/${x.slug}/`,
      price: ourPrice(x).toFixed(2),
    })),
    ...existSibs.slice(0, 4).map(o => ({
      label: variantLabel(o.parsed.term, o.parsed.coverage),
      url: `/product/${o.file.replace(/\.json$/, '')}/`,
      price: o.data.price,
    })),
  ];
  fs.writeFileSync(path.join(PROD_DIR, s.slug + '.json'), JSON.stringify(data, null, 1));
  written.push({ slug: s.slug, data, s });
}
console.log('product files written:', written.length);

// patch existing products: add home-users/business segment + new siblings to variants
let patched = 0;
for (const o of ourParsed) {
  const seg = isBusiness(o.data.name) ? 'business' : 'home-users';
  let changed = false;
  if (!o.data.categories.includes(seg)) { o.data.categories = [seg, ...o.data.categories]; changed = true; }
  // add new siblings as variants
  const newSibs = toImport.filter(s => famKey(s) === famKey({ brand: o.brand, parsed: o.parsed }));
  if (newSibs.length) {
    const have = new Set((o.data.variants || []).map(v => v.url));
    for (const s of newSibs) {
      const url = `/product/${s.slug}/`;
      if (!have.has(url)) {
        o.data.variants = o.data.variants || [];
        o.data.variants.push({
          label: variantLabel(s.parsed.term, s.parsed.coverage),
          url,
          price: ourPrice(s).toFixed(2),
        });
        changed = true;
      }
    }
  }
  if (changed) { fs.writeFileSync(path.join(PROD_DIR, o.file), JSON.stringify(o.data, null, 1)); patched++; }
}
console.log('existing products patched:', patched);

// ---------- update categories.json ----------
const categories = JSON.parse(fs.readFileSync('src/data/categories.json', 'utf8'));
const allProducts = [...existing.map(e => e.data), ...written.map(w => w.data)];
// ensure segment + new brand categories exist
const ensureCat = (slug, name) => {
  if (!categories.find(c => c.slug === slug)) categories.unshift({ id: 90000 + categories.length, name, slug, url: `/product-category/${slug}/`, count: 0, description: '' });
};
ensureCat('home-users', 'Home Users');
ensureCat('business', 'Business');
for (const b of new Set(allProducts.flatMap(p => p.categories))) {
  const brandSlug = p0 => p0;
}
const catSet = new Map(categories.map(c => [c.slug, c]));
for (const p of allProducts) for (const c of p.categories) {
  if (!catSet.has(c)) {
    const isBrand = p.brands && p.brands.includes(c);
    catSet.set(c, { id: 90000 + catSet.size, name: isBrand ? (BRAND_NAMES[c] || c) : c, slug: c, url: `/product-category/${c}/`, count: 0, description: '' });
  }
}
for (const c of catSet.values()) c.count = allProducts.filter(p => p.categories.includes(c.slug)).length;
// order: segments first, then brands by count desc
const segs = ['home-users', 'business'];
const rest = [...catSet.values()].filter(c => !segs.includes(c.slug)).sort((a, b) => b.count - a.count);
categories.length = 0;
categories.push(...segs.map(s => catSet.get(s)), ...rest);
fs.writeFileSync('src/data/categories.json', JSON.stringify(categories, null, 1));
console.log('categories:', categories.length, categories.slice(0, 8).map(c => `${c.slug}(${c.count})`).join(' '));

// ---------- update brands.json ----------
const brands = JSON.parse(fs.readFileSync('src/data/brands.json', 'utf8'));
const brandMap = new Map(brands.map(b => [b.slug, b]));
for (const p of allProducts) for (const b of (p.brands || [])) {
  if (!brandMap.has(b)) brandMap.set(b, { slug: b, name: BRAND_NAMES[b] || b, count: 0 });
  brandMap.get(b).count = allProducts.filter(x => (x.brands || []).includes(b)).length;
}
for (const b of brandMap.values()) b.count = allProducts.filter(x => (x.brands || []).includes(b.slug)).length;
const brandsArr = [...brandMap.values()].sort((a, b) => b.count - a.count);
fs.writeFileSync('src/data/brands.json', JSON.stringify(brandsArr, null, 1));
console.log('brands:', brandsArr.length);

// ---------- update tags.json (add family tags with >=2 products only) ----------
const tags = JSON.parse(fs.readFileSync('src/data/tags.json', 'utf8'));
const tagCounts = {};
for (const p of allProducts) for (const t of (p.tags || [])) tagCounts[t] = (tagCounts[t] || 0) + 1;
const tagMap = new Map(tags.map(t => [t.slug, t]));
let nextId = Math.max(...tags.map(t => t.id || 0), 1000);
for (const [slug, count] of Object.entries(tagCounts)) {
  if (count < 2) continue; // skip thin single-product tag pages
  if (!tagMap.has(slug)) {
    tagMap.set(slug, { id: ++nextId, name: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), slug, count });
  }
}
const tagsArr = [...tagMap.values()]
  .map(t => ({ ...t, count: tagCounts[t.slug] || 0 }))
  .filter(t => t.count > 0)
  .sort((a, b) => b.count - a.count);
fs.writeFileSync('src/data/tags.json', JSON.stringify(tagsArr, null, 1));
console.log('tags:', tagsArr.length);

console.log('IMPORT COMPLETE');
