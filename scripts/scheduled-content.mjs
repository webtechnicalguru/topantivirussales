// Generates 52 scheduled articles (2/week for ~6 months) into src/data/guides.json.
// Articles have future `date` values; guide pages are SSR + date-gated so they
// go live automatically on their publish date with no redeploy.
// Run: node scripts/scheduled-content.mjs
import fs from 'node:fs';
import path from 'node:path';
import topicsA from './topics-a.mjs';
import topicsB from './topics-b.mjs';

const TOPICS = [...topicsA, ...topicsB];
const GUIDES_FP = 'src/data/guides.json';
const PRODUCTS_DIR = 'src/content/products';

// ---------- product helpers ----------
const products = {};
for (const f of fs.readdirSync(PRODUCTS_DIR).filter(f => f.endsWith('.json'))) {
  const slug = f.replace(/\.json$/, '');
  const p = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, f), 'utf8'));
  const term = (slug.match(/(\d+)-year/) || [])[1];
  const dev = (slug.match(/(\d+)-?(devices|device|pc|pcs|android|ios)/) || [])[1];
  products[slug] = {
    slug,
    name: p.name || slug,
    price: parseFloat(p.price || p.salePrice || p.regularPrice || 0) || 0,
    term: term ? `${term}-Year` : 'License',
    devices: dev ? `${dev} device${dev === '1' ? '' : 's'}` : '—',
  };
}
const allSlugs = Object.keys(products);
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const VPN_BRANDS = ['nordvpn', 'hide-my-ass', 'f-secure', 'heimdal'];
const CORE_AV = /antivirus|internet-security|360|total-security|home-security|nod32|premium-security|dome|maximum-security|mobile-security/;
const JUNK = /vpn|cleanup|driver|partition|backup|recover|myrecover|true-image|office|nero|parallels|skylum|kofax|aomei|easeus|utilities|business/;

function isVpnTopic(t) {
  return t.b.some(b => VPN_BRANDS.includes(norm(b))) || /vpn/i.test(t.k);
}
function brandSlugs(brand) {
  const n = norm(brand);
  const aliases = {
    'hide-my-ass': ['hide-my-ass', 'hma', 'hideass'],
    'f-secure': ['f-secure', 'fsecure'],
    iolo: ['iolo'], ccleaner: ['ccleaner'], watchdog: ['watchdog'],
    lifelock: ['lifelock'], heimdal: ['heimdal'], nordvpn: ['nordvpn'],
  };
  const keys = aliases[n] || [n];
  return allSlugs.filter(s => keys.some(k => s.includes(k)));
}
function pickProducts(topic, perBrand = 2, cap = 4) {
  const vpn = isVpnTopic(topic);
  const queues = topic.b.map(b =>
    brandSlugs(b).map(s => products[s])
      .filter(Boolean)
      .map(p => ({ ...p, score: scoreProduct(p.slug, vpn) }))
      .sort((a, b2) => b2.score - a.score || a.price - b2.price)
  );
  const picked = [], seen = new Set();
  let progressed = true;
  while (picked.length < cap && progressed) {
    progressed = false;
    for (const q of queues) {
      if (picked.length >= cap) break;
      const next = q.find(p => !seen.has(p.slug));
      if (next) { seen.add(next.slug); picked.push(next); progressed = true; }
    }
  }
  return picked;
}
function scoreProduct(slug, vpnTopic) {
  let s = 0;
  if (vpnTopic) {
    if (/vpn|nordvpn|secureline|hide|f-secure|heimdal/.test(slug)) s += 4;
    if (/antivirus|total-security|internet-security|nod32/.test(slug) && !/vpn/.test(slug)) s -= 3;
  } else {
    if (CORE_AV.test(slug)) s += 4;
    if (JUNK.test(slug)) s -= 3;
    if (/mobile-security|for-android|for-ios|for-mac/.test(slug)) s -= 2;
  }
  return s;
}

const BRAND_NAME = {
  eset: 'ESET', norton: 'Norton', bitdefender: 'Bitdefender', avast: 'Avast',
  avg: 'AVG', malwarebytes: 'Malwarebytes', mcafee: 'McAfee', nordvpn: 'NordVPN',
  'f-secure': 'F-Secure', heimdal: 'Heimdal', lifelock: 'LifeLock',
  watchdog: 'WatchDog', iolo: 'Iolo', ccleaner: 'CCleaner',
  'hide-my-ass': 'HideMyAss', microsoft: 'Microsoft', trend: 'Trend Micro',
};
const bname = b => BRAND_NAME[norm(b)] || b.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const money = p => p && p.price ? `$${p.price.toFixed(2)}` : '';
const shortName = n => n
  .replace(/\s*(Digital License|License|Subscription|Key).*$/i, '')
  .replace(/\s*[-–]\s*$/,'')
  .replace(/\s{2,}/g, ' ').trim();

// ---------- content builders ----------
function table(headers, rows) {
  return `<table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function prodTable(picks) {
  return table(['Product', 'Term', 'Devices', 'Price'],
    picks.map(p => [`<a href="/product/${p.slug}/"><strong>${shortName(p.name)}</strong></a>`, p.term, p.devices, money(p)]));
}
function faqBlock(fq) {
  return (fq || []).map(f => `<h3>${f[0]}</h3><p>${f[1]}</p>`).join('');
}
function groupByBrand(t, picks) {
  return t.b.map(b => {
    const keys = new Set(brandSlugs(b));
    return { brand: b, name: bname(b), items: picks.filter(p => keys.has(p.slug)) };
  });
}

function buildVs(t, picks) {
  const [b1, b2] = t.b.map(bname);
  const groups = groupByBrand(t, picks);
  const pts = t.p.map(x => `<li>${x}</li>`).join('');
  const faqs = faqBlock(t.fq);
  const sitRows = (t.sit || [[`Best overall choice`, `${b1}`]]);
  const blurb = (g, fallbackName) => {
    if (!g) return `<p>${fallbackName} is a well-known name in consumer security. Its licensing terms and bundles change frequently — compare the current official specs and our store pricing before deciding.</p>`;
    if (!g.items.length) return `<p>${g.name} is a well-known name in consumer security. Its licensing terms and bundles change frequently — compare the current official specs and our store pricing before deciding.</p>`;
    const list = g.items.map(p => `<strong>${shortName(p.name)}</strong> (${money(p)})`).join(', ');
    return `<p>We carry ${g.items.length > 1 ? `${g.items.length} genuine ${g.name} licenses` : `a genuine ${g.name} license`}: ${list}. Every license includes instant email delivery (keys arrive within ~15 minutes of payment), secure PayPal checkout and a 30-day money-back guarantee. ${g.name} keys activate on the official platform — no grey-market risk.</p>`;
  };
  return `<p>${t.i}</p>
<h2>The Short Answer</h2>
<p>${t.v}</p>
<h2>How ${b1} and ${b2} Compare</h2>
<ul>${pts}</ul>
<h2>Available Licenses and Pricing</h2>
${prodTable(picks)}
<h2>${b1} — The Details</h2>
${blurb(groups[0])}
<h2>${b2} — The Details</h2>
${blurb(groups[1], b2)}
<h2>Which Should You Buy?</h2>
${table(['Your situation', 'Better choice'], sitRows)}
<h2>The Bottom Line</h2>
<p>Both ${b1} and ${b2} are legitimate, well-supported options — this is not a case of safe vs unsafe. The decision comes down to priorities: if protection depth and system lightness matter most, lean toward the engine with the stronger detection scores; if convenience extras like a bundled VPN or backup matter more, lean toward the suite that includes them. Whatever you choose, buy a genuine license from an authorized reseller — a real ${b1} or ${b2} key at a fair price beats a "cheap" grey-market key every time, because pirated keys get revoked and fake installers often carry malware.</p>
<h2>Buying Safely</h2>
<p>Only buy licenses from authorized resellers or the official store — grey-market keys are often revoked or bundled with malware. Every product on this page is genuine, region-appropriate for the USA and Canada, and backed by our 30-day money-back guarantee. If you are unsure which tier fits, start with the entry-level license — you can usually upgrade later without losing time on your subscription.</p>
<h2>Frequently Asked Questions</h2>
${faqs}`;
}

function buildBest(t, picks) {
  const pts = t.p.map(x => `<li>${x}</li>`).join('');
  const faqs = faqBlock(t.fq);
  const ranked = picks.slice(0, 5);
  const details = ranked.map((p, i) => `<h3>${i + 1}. ${shortName(p.name)} — ${money(p)}</h3><p>This is a genuine digital license: your key arrives by email within ~15 minutes of payment, activates on the official ${bname(t.b.find(b => brandSlugs(b).includes(p.slug)) || t.b[0])} platform, and is covered by a 30-day money-back guarantee. It suits buyers who want straightforward, legitimate protection without subscription surprises — check the device count and term above to confirm it fits your setup.</p>`).join('');
  return `<p>${t.i}</p>
<h2>Our Top Picks at a Glance</h2>
${prodTable(ranked)}
<h2>How We Compared</h2>
<ul>${pts}</ul>
<h2>The Details on Each Pick</h2>
${details}
<h2>How to Choose Between Them</h2>
<p>Start with your device count — that eliminates half the options immediately. Then decide whether you need extras like a VPN, password manager or cloud backup, because that is where the bigger price gaps appear. Finally, check the license term: a 1-year plan keeps your options open, while 2–3 year terms cost less per year but lock you in. If you are still torn between two picks, the cheaper genuine license is almost always the smarter first move — you can upgrade later if you outgrow it.</p>
<h2>Buying Tips</h2>
<ul>
<li>Buy only from authorized resellers — genuine keys include updates, support and warranty</li>
<li>Multi-year licenses cost less per year but reduce flexibility — a 1-year term is safer if you might switch brands</li>
<li>Count every device before choosing — phones, tablets, consoles and smart TVs all need coverage</li>
<li>Keep your license key email safe — it is your proof of purchase and needed for renewals</li>
<li>All purchases here include instant email delivery and a 30-day money-back guarantee</li>
</ul>
<h2>Frequently Asked Questions</h2>
${faqs}`;
}

function buildHow(t, picks) {
  const ptsHtml = t.p.map(x => `<li>${x}</li>`).join('');
  const faqs = faqBlock(t.fq);
  const steps = t.p.map((x, i) => `<li><strong>Action ${i + 1}:</strong> ${x.replace(/^./, c => c.toUpperCase())}</li>`).join('');
  const extraSteps = `<li><strong>Stay consistent:</strong> run weekly quick scans and a monthly full scan — infections caught early are far easier to remove</li>
<li><strong>Re-check quarterly:</strong> review installed programs, browser extensions and startup items for anything you do not recognize</li>`;
  return `<p>${t.i}</p>
<h2>Step-by-Step Action Plan</h2>
<ol>${steps}${extraSteps}</ol>
<h2>What Actually Works (And Why)</h2>
<ul>${ptsHtml}</ul>
<h2>Common Mistakes to Avoid</h2>
<ul>
<li>Relying on free tools alone — free tiers lack real-time behavioral layers</li>
<li>Ignoring the first warning sign — pop-ups, slowdowns and odd behavior are early infection indicators</li>
<li>Postponing software updates — unpatched vulnerabilities are the main entry point for attacks</li>
<li>Reusing passwords across accounts — one breached site compromises everything</li>
<li>Clicking email attachments or links from unknown senders — the #1 malware delivery method</li>
</ul>
<h2>Setting Expectations</h2>
<p>None of these steps are difficult, but consistency matters more than intensity. A ten-minute monthly review of your security setup prevents far more problems than a frantic cleanup after infection. The users who stay safe are not necessarily the most technical — they are the ones who built the habit of checking, updating and backing up regularly.</p>
<h2>When You Need a Paid License</h2>
<p>Free tools cover the basics, but a paid license adds the layers that matter — real-time behavioral detection, anti-phishing filters and dedicated support. These are the best-value genuine licenses for this topic:</p>
<ul>${picks.map(p => `<li><a href="/product/${p.slug}/"><strong>${shortName(p.name)}</strong></a> — ${money(p)}</li>`).join('')}</ul>
<h2>Frequently Asked Questions</h2>
${faqs}`;
}

function buildBuy(t, picks) {
  const pts = t.p.map(x => `<li>${x}</li>`).join('');
  const faqs = faqBlock(t.fq);
  return `<p>${t.i}</p>
<h2>What to Look For</h2>
<ul>${pts}</ul>
<h2>Your Options Compared</h2>
${prodTable(picks)}
<h2>How to Decide</h2>
<p>The right choice depends on three things: how many devices you need to cover, which extras matter to you (VPN, backup, parental controls), and your budget. A single-device entry license is enough for one PC; households should look at multi-device tiers; and if you would buy a VPN or backup separately anyway, a bundle often costs less than the sum of its parts.</p>
<h2>Common Buying Mistakes</h2>
<ul>
<li>Buying the biggest tier "just in case" — most users never touch the premium extras</li>
<li>Choosing a lifetime license — security software needs ongoing updates to stay effective</li>
<li>Ignoring the device limit — a 1-device license will not cover a household</li>
<li>Buying from marketplaces or auction sites — grey-market keys get revoked</li>
<li>Forgetting to check the region — some licenses are locked to specific countries</li>
</ul>
<h2>Our Recommendation</h2>
<p>For most buyers in this category, the sweet spot is a genuine license from a top-tier vendor — real protection without paying for features you will not use. Every option below includes instant email delivery, secure PayPal checkout and a 30-day money-back guarantee, so you can test before committing.</p>
<ul>${picks.map(p => `<li><a href="/product/${p.slug}/"><strong>${shortName(p.name)}</strong></a> — ${money(p)}</li>`).join('')}</ul>
<h2>Frequently Asked Questions</h2>
${faqs}`;
}

// ---------- dates: Mon + Thu starting 2026-12-21 ----------
function publishDate(i) {
  const start = Date.UTC(2026, 11, 21); // Dec 21 2026 (Monday)
  const week = Math.floor(i / 2);
  const offset = (i % 2) * 3; // Mon + Thu
  return new Date(start + (week * 7 + offset) * 86400000).toISOString().slice(0, 10);
}

// ---------- generate ----------
const guides = JSON.parse(fs.readFileSync(GUIDES_FP, 'utf8'));
const existing = new Set(guides.map(g => g.slug));
let added = 0; const skipped = [];

// wipe previously generated scheduled articles so reruns are clean
for (let i = guides.length - 1; i >= 0; i--) {
  if (TOPICS.some(t => t.s === guides[i].slug)) guides.splice(i, 1);
}

TOPICS.forEach((t, i) => {
  if (existing.has(t.s) && guides.some(g => g.slug === t.s)) { skipped.push(t.s); return; }
  const picks = pickProducts(t, 2, t.y === 'best' ? 5 : 4);
  const content = { vs: buildVs, best: buildBest, how: buildHow, buy: buildBuy }[t.y](t, picks);
  const words = content.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
  guides.push({
    slug: t.s, title: t.t, description: t.d,
    date: publishDate(i),
    readTime: `${Math.max(6, Math.round(words / 200))} min read`,
    products: picks.map(p => p.slug),
    content,
  });
  added++;
});

fs.writeFileSync(GUIDES_FP, JSON.stringify(guides, null, 1) + '\n');
console.log(`added ${added} articles — total guides: ${guides.length}`);
if (skipped.length) console.log('skipped:', skipped.join(', '));
const news = guides.filter(g => g.date >= '2026-12-21').sort((a, b) => a.date.localeCompare(b.date));
console.log('schedule:', news[0]?.date, '→', news[news.length - 1]?.date, `(${news.length} articles)`);
