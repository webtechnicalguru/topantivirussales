import type { APIRoute } from 'astro';
import business from '../../../data/business.json';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;
const SITE = 'https://www.topantivirussales.com';

const esc = (s: string) =>
  String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Vercel Cron calls this on schedule. Also callable manually with
// ?key=<ADMIN_PASSWORD> or Authorization: Bearer <CRON_SECRET>.
export const GET: APIRoute = async ({ request }) => {
  const secret = env('CRON_SECRET') || env('ADMIN_PASSWORD');
  const auth = request.headers.get('authorization') || '';
  const key = new URL(request.url).searchParams.get('key') || '';
  const ok = (secret && auth === `Bearer ${secret}`) || (secret && key === secret);
  if (!ok) return new Response('unauthorized', { status: 401 });

  const key_resend = env('RESEND_API_KEY');
  if (!key_resend) return new Response('email not configured', { status: 503 });

  const { sql } = await import('../../../lib/admin');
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

  // Carts older than 1h, younger than 7 days, with an email, not recovered, not yet reminded.
  const carts = await sql()`SELECT id, paypal_order_id, email, name, items, total, coupon, created_at
    FROM abandoned_carts
    WHERE email IS NOT NULL AND email <> ''
      AND recovered = FALSE
      AND reminded_at IS NULL
      AND created_at < NOW() - INTERVAL '1 hour'
      AND created_at > NOW() - INTERVAL '7 days'
    ORDER BY created_at ASC
    LIMIT 50`;

  let sent = 0, failed = 0;
  for (const c of carts as any[]) {
    const items: { name: string; qty: number; price: string; slug?: string }[] = c.items || [];
    const rows = items.map(i =>
      `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(i.name)}</td>
       <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:center">${i.qty}</td>
       <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right">$${esc(String(i.price))}</td></tr>`
    ).join('');
    const first = esc((c.name || 'there').split(' ')[0]);
    const couponLine = c.coupon
      ? `<p>Your <strong>${esc(c.coupon)}</strong> code is still valid at checkout.</p>` : '';

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key_resend}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>',
        to: [c.email],
        subject: 'You left something behind — complete your order',
        html: `<p>Hi ${first},</p>
          <p>You started an order at Top Antivirus Sales but didn't finish checkout. No worries — your cart is saved:</p>
          <table style="border-collapse:collapse;width:100%;max-width:520px;margin:16px 0">
            <tr style="background:#f3f4f6"><th style="padding:8px 12px;text-align:left">Item</th><th style="padding:8px 12px">Qty</th><th style="padding:8px 12px;text-align:right">Price</th></tr>
            ${rows}
          </table>
          <p><strong>Total: $${esc(String(c.total ?? ''))}</strong></p>
          <p style="margin:24px 0"><a href="${SITE}/cart/" style="background:#83b735;color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700">Complete Your Order</a></p>
          <p>Licenses are normally delivered by email within ~15 minutes after payment verification via secure PayPal checkout.</p>
          ${couponLine}
          <p>Questions? Reply to this email or call <a href="tel:+18449667866">+1 (844) 966-7866</a>.</p>
          <p>— Top Antivirus Sales</p>
          <p style="font-size:12px;color:#777">Top Antivirus Sales is operated by ${business.legalName}, ${business.registeredOfficeInline}. CIN: ${business.cin}.</p>`,
      }),
    });
    if (res.ok) {
      await sql()`UPDATE abandoned_carts SET reminded_at = NOW() WHERE id = ${c.id}`;
      sent++;
    } else {
      console.error('abandoned-cart email failed for', c.email, res.status);
      failed++;
    }
  }

  return new Response(JSON.stringify({ checked: carts.length, sent, failed }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
