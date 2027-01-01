import type { APIRoute } from 'astro';
import { getVisibleProducts } from '../../lib/catalog';

export const prerender = false;

// Minimal public product info for the checkout "Buy Now" flow.
export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('slug') || '';
  const entries = await getVisibleProducts();
  const e = entries.find(x => x.id === slug);
  if (!e) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  const p = e.data;
  return new Response(JSON.stringify({
    slug: e.id,
    name: p.name,
    price: p.price,
    regularPrice: p.regularPrice,
    onSale: p.onSale,
    inStock: p.inStock,
    img: p.images?.[0]?.src || '',
    url: `/product/${e.id}/`,
  }), { headers: { 'Content-Type': 'application/json' } });
};
