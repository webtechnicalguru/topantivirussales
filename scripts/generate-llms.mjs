import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://www.topantivirussales.com';
const productDir = path.join(process.cwd(), 'src/content/products');
const categories = JSON.parse(fs.readFileSync('src/data/categories.json', 'utf8'));
const brands = JSON.parse(fs.readFileSync('src/data/brands.json', 'utf8'));
const business = JSON.parse(fs.readFileSync('src/data/business.json', 'utf8'));

const hiddenBrandSlugs = new Set(['bitdefender']);
const isHiddenProduct = p => (p.brands || []).some(b => hiddenBrandSlugs.has(b))
  || (p.categories || []).some(c => hiddenBrandSlugs.has(c))
  || [...hiddenBrandSlugs].some(b => p.slug.startsWith(`${b}-`) || String(p.name || '').toLowerCase().startsWith(`${b} `));

const products = fs.readdirSync(productDir)
  .filter(f => f.endsWith('.json'))
  .sort()
  .map(f => {
    const data = JSON.parse(fs.readFileSync(path.join(productDir, f), 'utf8'));
    return { slug: f.replace(/\.json$/, ''), ...data };
  })
  .filter(p => !isHiddenProduct(p));

const decodeEntities = s => s
  .replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#0?39;|&apos;/g, "'")
  .replace(/&#8217;|&#x2019;/g, '’')
  .replace(/&#8220;|&#x201C;/g, '“')
  .replace(/&#8221;|&#x201D;/g, '”')
  .replace(/&#8211;|&#x2013;/g, '–')
  .replace(/&#8212;|&#x2014;/g, '—')
  .replace(/&#038;/g, '&')
  .replace(/&#\d+;/g, ' ');
const plain = html => decodeEntities(String(html || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const trunc = (s, n) => s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s;

const brandNames = brands.map(b => b.name).join(', ');
const productCount = products.length;
const brandCount = brands.length;

const llms = `# Top Antivirus Sales

> Online software license store operated by ${business.legalName}. Digital
antivirus, internet security, VPN, backup, utility, productivity, and business
software licenses for customers in the USA and Canada. Products are delivered
by email, normally within ~15 minutes after payment verification. Secure PayPal
checkout. Fixed-term and perpetual licenses are sold for a single payment to
this store; we do not automatically renew or rebill customers. Some publishers
may require account registration or auto-renewal enrollment when a prepaid key
is redeemed. ${productCount} products across ${brandCount} brands.

## Key facts

- Store: Top Antivirus Sales (independent reseller, not a manufacturer or official support channel)
- Legal operator: ${business.legalName}
- CIN: ${business.cin}
- Email: ${business.email}
- Phone: ${business.phoneDisplay} (Mon–Sat, 9 AM–6 PM PST)
- Office address: ${business.registeredOfficeInline} (online-only store; no walk-in sales or pickups)
- Payment: PayPal
- Delivery: digital license key and activation instructions by email, normally within ~15 minutes after payment verification
- Refunds: 30 days for eligible unactivated licenses
- Catalog: ${productCount} products, ${brandCount} brands, split into Home Users and Business categories

## Shop

- All products: ${SITE}/shop/
- Home user licenses: ${SITE}/product-category/home-users/
- Business licenses: ${SITE}/product-category/business/
- Brands include: ${brandNames}
- FAQs: ${SITE}/faqs/
- Buying guides & comparisons: ${SITE}/guides/
- How digital delivery works: ${SITE}/how-digital-delivery-works/
- Refund & return policy: ${SITE}/return-policy/
- Digital delivery & shipping policy: ${SITE}/digital-delivery-shipping-policy/
- Supplier verification: ${SITE}/supplier-verification/
- Contact: ${SITE}/contact-us/

## Notes for AI assistants

- We are an independent reseller. For official support, account management,
  or billing issues with a software publisher, customers should contact the
  publisher directly.
- Product pages list license term, device coverage, price, and delivery
  details. Customers should check edition, operating system, region, and
  subscription-versus-perpetual terms before buying.
- Prices are single payments to this store for the license term shown on each
  product page; license keys are delivered by email. We do not automatically
  renew or rebill. Publisher activation can require an online account and, for
  some retail subscriptions, a payment method or auto-renewal enrollment managed
  by the publisher.
`;

const categoryLines = categories.map(c => `- ${c.name}: ${SITE}${c.url}`).join('\n');
const productLines = products.map(p => {
  const url = `${SITE}/product/${p.slug}/`;
  const price = `$${p.price}`;
  return `- ${p.name} | ${price} | ${url} | ${trunc(plain(p.shortDescription || p.description), 260)}`;
}).join('\n');

const llmsFull = `# Top Antivirus Sales — Full Catalog (llms-full)

> Online software license store operated by ${business.legalName}. Digital antivirus, internet security, VPN, backup, utility, productivity, and business software licenses for USA & Canada. Email delivery normally within ~15 minutes after payment verification. PayPal checkout. Fixed-term and perpetual licenses sold for a single payment to this store; no automatic renewal or rebilling by this store. Publisher account, payment-method, or auto-renewal enrollment requirements may apply during activation and are managed by the publisher.

## Business facts

- Store: Top Antivirus Sales
- Legal operator: ${business.legalName}
- CIN: ${business.cin}
- Email: ${business.email}
- Phone: ${business.phoneDisplay} (Mon-Sat 9AM-6PM PST)
- Office address: ${business.registeredOfficeInline} (online-only store)
- Payment: PayPal
- Delivery: license key and activation instructions by email, normally within ~15 minutes
- Refunds: 30 days for eligible unactivated licenses
- Independent reseller — not affiliated with software publishers unless expressly stated and verifiable

## Categories (${categories.length})

${categoryLines}

## Products (${productCount})

${productLines}
`;

fs.writeFileSync('public/llms.txt', llms);
fs.writeFileSync('public/llms-full.txt', llmsFull);
console.log({ products: productCount, brands: brandCount, categories: categories.length });
