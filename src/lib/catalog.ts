import { getCollection, type CollectionEntry } from 'astro:content';

const hiddenBrandSlugs = new Set(['bitdefender']);

type ProductEntry = CollectionEntry<'products'>;

export function isHiddenProduct(entry: ProductEntry) {
  const slug = entry.id.toLowerCase();
  const name = entry.data.name.toLowerCase();
  return entry.data.brands.some(b => hiddenBrandSlugs.has(b))
    || entry.data.categories.some(c => hiddenBrandSlugs.has(c))
    || [...hiddenBrandSlugs].some(b => slug.startsWith(`${b}-`) || name.startsWith(`${b} `));
}

export async function getVisibleProducts() {
  return (await getCollection('products')).filter(e => !isHiddenProduct(e));
}
