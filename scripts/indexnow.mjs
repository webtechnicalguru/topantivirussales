// Submits all sitemap URLs to IndexNow (Bing, Yandex, etc.)
// Usage: node scripts/indexnow.mjs
import { readFileSync } from 'node:fs';

const HOST = 'www.topantivirussales.com';
const KEY = 'ebd77f0f921e0c077985fa763ecf4679';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const xml = readFileSync('dist/client/sitemap.xml', 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

if (!urls.length) {
  console.error('No URLs found — run `npm run build` first.');
  process.exit(1);
}

const body = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

console.log(`Submitted ${urls.length} URLs → HTTP ${res.status}`);
if (!res.ok) console.log(await res.text());
