import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = false;

const PAYPAL_API = import.meta.env.PAYPAL_ENV === 'live'
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com';

async function getAccessToken() {
  const id = import.meta.env.PAYPAL_CLIENT_ID;
  const secret = import.meta.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error('PayPal credentials not configured');
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error('PayPal auth failed: ' + res.status);
  const data = await res.json();
  return data.access_token as string;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const { slug } = await request.json();
    const entries = await getCollection('products');
    const entry = entries.find(e => e.id === slug);
    if (!entry) return new Response(JSON.stringify({ error: 'Product not found' }), { status: 404 });
    const p = entry.data;
    if (!p.inStock) return new Response(JSON.stringify({ error: 'Out of stock' }), { status: 400 });

    const token = await getAccessToken();
    const res = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          custom_id: p.sku || slug,
          description: p.name.slice(0, 127),
          amount: {
            currency_code: p.currency || 'USD',
            value: p.price,
            breakdown: {
              item_total: { currency_code: p.currency || 'USD', value: p.price },
            },
          },
          items: [{
            name: p.name.slice(0, 127),
            quantity: '1',
            unit_amount: { currency_code: p.currency || 'USD', value: p.price },
          }],
        }],
      }),
    });
    const order = await res.json();
    if (!res.ok) return new Response(JSON.stringify({ error: order }), { status: 502 });
    return new Response(JSON.stringify({ id: order.id }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
};
