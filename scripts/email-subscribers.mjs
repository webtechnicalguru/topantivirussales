// Sends the launch/deals email to all discount_signups subscribers.
// Reads DATABASE_URL, RESEND_API_KEY, EMAIL_FROM from .env.
// Usage: node scripts/email-subscribers.mjs [--dry-run]
import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const env = Object.fromEntries(
  readFileSync('.env', 'utf8').split(/\r?\n/)
    .filter(l => l.includes('=') && !l.startsWith('#'))
    .map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
);

const dryRun = process.argv.includes('--dry-run');
const sql = neon(env.DATABASE_URL);
const business = JSON.parse(readFileSync('src/data/business.json', 'utf8'));
const FROM = env.EMAIL_FROM || 'Top Antivirus Sales <contact@topantivirussales.com>';
const SITE = 'https://www.topantivirussales.com';

const SKIP = new Set(['test@example.com', 'example@example.com']);
const rows = (await sql`SELECT DISTINCT lower(email) AS email FROM discount_signups WHERE email IS NOT NULL AND email <> ''`)
  .filter(r => !SKIP.has(r.email));
console.log(`${rows.length} unique subscriber(s)`);
if (dryRun) { rows.forEach(r => console.log(' -', r.email)); process.exit(0); }
if (!env.RESEND_API_KEY) { console.error('RESEND_API_KEY missing in .env'); process.exit(1); }

const html = `<p>Hi there,</p>
<p>Thanks for grabbing your <strong>SAVE5</strong> discount code — here's a quick welcome from Top Antivirus Sales.</p>
<p>Top Antivirus Sales is an independent software license reseller operated by ${business.legalName}, registered in India. Licenses are sourced through commercial supply channels, delivered by email after payment verification, with secure PayPal checkout and customer support.</p>
<p><strong>Your code again:</strong> <span style="font-size:20px;letter-spacing:2px;background:#f3f4f6;padding:6px 14px;border-radius:8px">SAVE5</span> — take 5% off any order at checkout.</p>
<p><strong>Popular right now:</strong></p>
<ul>
  <li><a href="${SITE}/product-category/eset/">ESET Home Security</a> — lightweight, top detection scores</li>
  <li><a href="${SITE}/product-category/nordvpn/">NordVPN</a> — 3,700+ servers, Threat Protection</li>
  <li><a href="${SITE}/product-category/malwarebytes/">Malwarebytes Premium</a> — specialist anti-malware layer</li>
  <li><a href="${SITE}/shop/">Browse all products →</a></li>
</ul>
<p>Buying guides &amp; comparisons: <a href="${SITE}/guides/">${SITE}/guides/</a></p>
<p>Questions? Email <a href="mailto:contact@topantivirussales.com">contact@topantivirussales.com</a> or call <a href="tel:+18449667866">+1 (844) 966-7866</a>.</p>
<p>— Top Antivirus Sales<br/>Operated by ${business.legalName} · ${business.registeredOfficeInline}</p>`;

let sent = 0, failed = 0;
for (const r of rows) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [r.email],
      subject: 'Your SAVE5 code + welcome to Top Antivirus Sales',
      html,
    }),
  });
  if (res.ok) { sent++; console.log('sent →', r.email); }
  else { failed++; console.log('FAILED →', r.email, res.status, await res.text()); }
}
console.log(`Done: ${sent} sent, ${failed} failed`);
