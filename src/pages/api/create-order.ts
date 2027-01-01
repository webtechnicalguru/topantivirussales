import type { APIRoute } from 'astro';
import { getVisibleProducts } from '../../lib/catalog';
import { COUPON_CODE, COUPON_PERCENT } from './discount';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;

const PAYPAL_APIS = ['https://api-m.paypal.com', 'https://api-m.sandbox.paypal.com'];
const PREFERRED = env('PAYPAL_ENV') === 'sandbox'
  ? PAYPAL_APIS[1]
  : PAYPAL_APIS[0];

const SITE = 'https://www.topantivirussales.com';

async function paypalToken(api: string) {
  const id = env('PAYPAL_CLIENT_ID');
  const secret = env('PAYPAL_CLIENT_SECRET');
  if (!id || !secret) throw new Error('PayPal credentials not configured');
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch(`${api}/v1/oauth2/token`, {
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

async function getAccessToken() {
  const others = PAYPAL_APIS.filter(a => a !== PREFERRED);
  try {
    return { token: await paypalToken(PREFERRED), api: PREFERRED };
  } catch (e) {
    // Fall back to the other PayPal environment if credentials were
    // issued for it (covers PAYPAL_ENV being unset or misconfigured).
    return { token: await paypalToken(others[0]), api: others[0] };
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    // Accept { slug } for single-product checkout or { items: [{slug, qty}] } for cart
    let requested: { slug: string; qty: number }[] = [];
    if (body?.slug) requested = [{ slug: body.slug, qty: 1 }];
    else if (Array.isArray(body?.items)) {
      requested = body.items
        .filter((i: any) => i?.slug)
        .map((i: any) => ({ slug: String(i.slug), qty: Math.min(Math.max(parseInt(i.qty, 10) || 1, 1), 10) }));
    }
    if (!requested.length) return new Response(JSON.stringify({ error: 'No items' }), { status: 400 });

    const entries = await getVisibleProducts();
    const lines: { name: string; sku: string; price: string; qty: number; slug: string }[] = [];
    for (const r of requested) {
      const entry = entries.find(e => e.id === r.slug);
      if (!entry) return new Response(JSON.stringify({ error: `Product not found: ${r.slug}` }), { status: 404 });
      const p = entry.data;
      if (!p.inStock) return new Response(JSON.stringify({ error: `Out of stock: ${p.name}` }), { status: 400 });
      lines.push({ name: p.name, sku: p.sku || r.slug, price: String(p.price), qty: r.qty, slug: r.slug });
    }

    const currency = 'USD';
    const total = lines.reduce((s, l) => s + parseFloat(l.price) * l.qty, 0);
    const totalStr = total.toFixed(2);

    // Coupon support (SAVE5 = 5% off, issued by the exit-intent offer).
    const coupon = String(body?.coupon || '').trim().toUpperCase();
    const discount = coupon === COUPON_CODE
      ? Math.round(total * COUPON_PERCENT) / 100
      : 0;
    const payTotal = Math.max(0, total - discount);
    const discountStr = discount.toFixed(2);
    const summary = (lines.length === 1
      ? lines[0].name.slice(0, 127)
      : `${lines.length} items: ${lines.map(l => l.name).join(', ').slice(0, 100)}`)
      + (discount > 0 ? ` · coupon ${coupon} -${COUPON_PERCENT}%` : '');

    const { token, api } = await getAccessToken();
    const origin = request.headers.get('origin') || SITE;
    const res = await fetch(`${api}/v2/checkout/orders`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          custom_id: lines.map(l => l.slug).join(',').slice(0, 127),
          description: summary,
          amount: {
            currency_code: currency,
            value: payTotal.toFixed(2),
            breakdown: {
              item_total: { currency_code: currency, value: totalStr },
              ...(discount > 0 ? { discount: { currency_code: currency, value: discountStr } } : {}),
            },
          },
          items: lines.map(l => ({
            name: l.name.slice(0, 127),
            quantity: String(l.qty),
            unit_amount: { currency_code: currency, value: l.price },
            sku: l.sku.slice(0, 127),
          })),
        }],
        application_context: {
          brand_name: 'Top Antivirus Sales',
          return_url: `${origin}/order-success/`,
          cancel_url: `${origin}/cart/`,
          user_action: 'PAY_NOW',
        },
      }),
    });
    const order = await res.json();
    if (!res.ok) return new Response(JSON.stringify({ error: order }), { status: 502 });

    // Record the checkout attempt so we can send an abandoned-cart reminder
    // if the customer never completes PayPal capture.
    try {
      const { sql } = await import('../../lib/admin');
      const cust = body?.customer || {};
      await sql()`CREATE TABLE IF NOT EXISTS abandoned_carts (
        id SERIAL PRIMARY KEY,
        paypal_order_id TEXT UNIQUE,
        email TEXT,
        name TEXT,
        items JSONB,
        total NUMERIC,
        coupon TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        recovered BOOLEAN NOT NULL DEFAULT FALSE,
        reminded_at TIMESTAMPTZ
      )`;
      await sql()`INSERT INTO abandoned_carts (paypal_order_id, email, name, items, total, coupon)
        VALUES (${order.id}, ${String(cust.email || '').slice(0, 200) || null},
                ${String(cust.name || '').slice(0, 100) || null},
                ${JSON.stringify(lines.map(l => ({ name: l.name, qty: l.qty, price: l.price, slug: l.slug })))}::jsonb,
                ${payTotal}, ${coupon || null})
        ON CONFLICT (paypal_order_id) DO NOTHING`;
    } catch (e) {
      console.error('abandoned_carts insert failed:', e); // non-fatal
    }

    return new Response(JSON.stringify({ id: order.id, approveUrl: `https://www.paypal.com/checkoutnow?token=${order.id}` }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
};
