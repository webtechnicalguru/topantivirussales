import { env } from './admin';

const REPO = 'webtechnicalguru/topantivirussales';
const BRANCH = 'main';
const API = 'https://api.github.com';

function token() {
  const t = env('GITHUB_TOKEN');
  if (!t) throw new Error('GITHUB_TOKEN not configured');
  return t;
}

async function gh(path: string, init?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token()}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'tas-admin',
      ...(init?.headers || {}),
    },
  });
  return res;
}

export async function listProductFiles(): Promise<{ name: string; slug: string }[]> {
  const res = await gh(`/repos/${REPO}/contents/src/content/products?ref=${BRANCH}`);
  if (!res.ok) throw new Error(`GitHub list failed: ${res.status}`);
  const files = await res.json();
  return files
    .filter((f: any) => f.name.endsWith('.json'))
    .map((f: any) => ({ name: f.name, slug: f.name.replace(/\.json$/, '') }));
}

export async function getProductFile(slug: string) {
  const path = `src/content/products/${slug}.json`;
  const res = await gh(`/repos/${REPO}/contents/${path}?ref=${BRANCH}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub get failed: ${res.status}`);
  const data = await res.json();
  return {
    sha: data.sha,
    content: JSON.parse(Buffer.from(data.content, 'base64').toString('utf8')),
  };
}

const EDITABLE = new Set([
  'name', 'sku', 'price', 'regularPrice', 'onSale', 'inStock',
  'stockText', 'currency', 'shortDescription', 'description',
  'categories', 'brands', 'tags', 'images', 'variants',
]);

function cleanImages(v: any) {
  if (!Array.isArray(v)) return [];
  return v
    .map((i: any) => ({
      src: String(i?.src || '').trim(),
      alt: String(i?.alt || i?.src || '').trim(),
    }))
    .filter((i: any) => i.src);
}

function cleanVariants(v: any) {
  if (!Array.isArray(v)) return [];
  return v
    .map((i: any) => ({
      label: String(i?.label || '').trim(),
      url: String(i?.url || '').trim(),
      price: i?.price != null && i.price !== '' ? String(i.price) : null,
    }))
    .filter((i: any) => i.label || i.url);
}

export async function updateProductFile(slug: string, fields: Record<string, any>, message: string) {
  const file = await getProductFile(slug);
  if (!file) throw new Error('Product not found');
  const merged = { ...file.content };
  for (const k of Object.keys(fields)) {
    if (!EDITABLE.has(k)) continue;
    let v = fields[k];
    if (k === 'onSale' || k === 'inStock') v = !!v;
    if (['categories', 'brands', 'tags'].includes(k)) {
      v = String(v || '').split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (k === 'images') v = cleanImages(v);
    if (k === 'variants') v = cleanVariants(v);
    merged[k] = v;
  }
  const body = JSON.stringify(merged, null, 2) + '\n';
  const res = await gh(`/repos/${REPO}/contents/src/content/products/${slug}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: Buffer.from(body).toString('base64'),
      sha: file.sha,
      branch: BRANCH,
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`GitHub commit failed: ${res.status} ${t.slice(0, 200)}`);
  }
  return merged;
}
