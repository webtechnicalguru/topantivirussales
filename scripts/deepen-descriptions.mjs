// Appends a unique, attribute-driven "Good to know" section to product
// descriptions that lack supplier-enriched Overview content.
// Idempotent — skips products already containing the marker.
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'src/content/products';
const MARKER = 'Good to know';

const misses = new Set(JSON.parse(fs.readFileSync('scripts/enrich-misses.json', 'utf8')));

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function attrs(name) {
  const n = ' ' + name + ' ';
  let term = '';
  const y = n.match(/(\d+)\s*-?\s*years?/i);
  const m = n.match(/(\d+)\s*-?\s*months?/i);
  if (/lifetime|perpetual/i.test(n)) term = 'lifetime';
  else if (y) term = y[1] + '-year';
  else if (m) term = m[1] + '-month';
  else term = 'subscription';

  let devices = '';
  if (/unlimited/i.test(n)) devices = 'unlimited';
  else {
    const d = n.match(/(\d+)\s*-?\s*(devices?|pcs?|macs?|users?|adults?|children?|seats?)/i);
    if (d) devices = d[1];
  }

  let platform = 'Windows';
  if (/android|ios/i.test(n)) platform = 'Android/iOS';
  else if (/mac/i.test(n) && !/pc\/mac/i.test(n)) platform = 'Mac';
  else if (/pc\/mac|windows.*mac|multi.?device/i.test(n)) platform = 'Windows/Mac';

  let region = 'USA & Canada';
  if (/global|worldwide/i.test(n)) region = 'global';
  else if (/usa\b/i.test(n) && !/canada/i.test(n)) region = 'USA';
  else if (/canada/i.test(n) && !/usa/i.test(n)) region = 'Canada';

  const brand = name.split(/\s+/)[0];
  return { term, devices, platform, region, brand };
}

const pick = (arr, h, salt) => arr[(h + salt * 7919) % arr.length];

function buildSection(a, h) {
  // P1 — who it's for (varies by devices + platform)
  let p1;
  if (a.devices === 'unlimited') {
    p1 = pick([
      `This ${a.brand} license covers unlimited devices, making it a strong fit for large households, home offices, or anyone protecting every phone, tablet and computer they own.`,
      `With unlimited device coverage, this plan protects every device in your household — PCs, Macs, phones and tablets — under a single ${a.term === 'lifetime' ? 'lifetime' : a.term} license.`,
      `Unlimited device coverage means you never have to choose which family member gets protected — every device is covered under one ${a.term === 'lifetime' ? 'perpetual' : a.term} plan.`,
    ], h, 1);
  } else if (a.devices) {
    const d = a.devices;
    p1 = pick([
      `This license covers up to ${d} device${d === '1' ? '' : 's'} on ${a.platform} — sized for ${d === '1' ? 'a single user who only needs protection on one machine' : d === '3' ? 'a small household or a user with a laptop, desktop and phone' : 'a family or small office that needs coverage across multiple machines'}.`,
      `Coverage for up to ${d} device${d === '1' ? '' : 's'} means ${d === '1' ? 'one PC or Mac stays fully protected' : `up to ${d} devices across your household stay protected`} without paying for seats you won't use.`,
      `Designed for ${d === '1' ? 'individual users' : `up to ${d} devices`}, this plan fits ${d === '1' ? 'a single computer or Mac' : 'households and small teams that need flexible multi-device protection'}.`,
    ], h, 1);
  } else {
    p1 = pick([
      `This ${a.brand} plan is built for ${a.platform} users who want straightforward protection without managing complicated security settings.`,
      `A practical choice for ${a.platform} users — the license covers the essentials: real-time threat protection, automatic updates and email delivery of your key.`,
    ], h, 1);
  }

  // P2 — term advice (varies by term length)
  let p2;
  if (a.term === 'lifetime' || /year/.test(a.term) && parseInt(a.term) >= 3) {
    p2 = pick([
      `The ${a.term === 'lifetime' ? 'lifetime' : a.term} term offers the best long-term value — you lock in today's price and never deal with annual renewal increases.`,
      `Opting for the ${a.term === 'lifetime' ? 'lifetime' : a.term} license means paying once (or once per term) instead of facing higher renewal prices every year — the per-year cost drops significantly on longer terms.`,
    ], h, 2);
  } else if (a.term === '1-year' || a.term === '12-month') {
    p2 = pick([
      `The 1-year term is the lowest-risk option — try the product for a full year, then renew or switch if it isn't the right fit.`,
      `A 1-year license keeps things simple: full protection for 12 months with the option to extend or change plans at renewal.`,
    ], h, 2);
  } else {
    p2 = pick([
      `The ${a.term} term strikes a balance between upfront cost and coverage length — a middle-ground option for buyers who want more than a year without a long commitment.`,
      `Choosing the ${a.term} plan gives you extended coverage at a lower per-period cost than shorter terms.`,
    ], h, 2);
  }

  // P3 — region note (varies by region)
  let p3;
  if (a.region === 'global') {
    p3 = `This is a global license with no regional restrictions — it activates anywhere in the world, including the USA and Canada.`;
  } else if (a.region === 'USA') {
    p3 = `This license is intended for use in the USA region — it activates on accounts registered in the United States.`;
  } else if (a.region === 'Canada') {
    p3 = `This license is intended for use in Canada — it activates on accounts registered in Canada.`;
  } else {
    p3 = `The license is valid for customers in the ${a.region} region — it activates through the official ${a.brand} account portal after purchase.`;
  }

  return `<h3>${MARKER}</h3>
<p>${p1}</p>
<p>${p2}</p>
<p>${p3} Your license key and activation instructions are delivered by email within ~15 minutes of payment.</p>`;
}

let updated = 0, skipped = 0;
for (const file of fs.readdirSync(DIR).filter(f => f.endsWith('.json'))) {
  const slug = file.replace(/\.json$/, '');
  const fp = path.join(DIR, file);
  const j = JSON.parse(fs.readFileSync(fp, 'utf8'));
  const desc = j.description || '';
  if (desc.includes(MARKER) || !misses.has(slug)) { skipped++; continue; }

  const a = attrs(j.name || slug);
  j.description = desc + '\n' + buildSection(a, hash(slug));
  fs.writeFileSync(fp, JSON.stringify(j, null, 1) + '\n');
  updated++;
}
console.log(`Updated ${updated} descriptions, skipped ${skipped}`);
