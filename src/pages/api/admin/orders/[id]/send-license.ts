import type { APIRoute } from 'astro';
import { isAuthed, sql, env } from '../../../../../lib/admin';
import business from '../../../../../data/business.json';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

const esc = (s: string) =>
  String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const POST: APIRoute = async ({ request, params }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const licenseKey = String(body.license_key || '').trim();
  const instructions = String(body.instructions || '').trim();
  if (!licenseKey) return json({ error: 'License key is required' }, { status: 400 });

  const rows = await sql()`SELECT * FROM orders WHERE id = ${params.id} LIMIT 1`;
  const order = rows[0];
  if (!order) return json({ error: 'Order not found' }, { status: 404 });
  if (!order.customer_email) return json({ error: 'Order has no customer email' }, { status: 400 });

  const resendKey = env('RESEND_API_KEY');
  if (!resendKey) return json({ error: 'Email service not configured' }, { status: 500 });

  const itemsHtml = (order.items || [])
    .map((i: any) => `<li>${esc(i.quantity || 1)}× ${esc(i.name)}</li>`).join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>',
      to: [order.customer_email],
      subject: `Your license key — Order ${order.id}`,
      html: `<p>Hi ${esc(order.customer_name || 'there')},</p>
        <p>Thank you for your purchase. Here is your license key for <strong>${esc(order.id)}</strong>:</p>
        ${itemsHtml ? `<ul>${itemsHtml}</ul>` : ''}
        <p style="font-size:17px"><strong>License key:</strong> <code style="font-size:16px;background:#f3f4f6;padding:4px 10px;border-radius:6px">${esc(licenseKey)}</code></p>
        ${instructions ? `<p><strong>Activation instructions:</strong></p><p>${esc(instructions).replace(/\n/g, '<br/>')}</p>` : ''}
        <p>Please check your <strong>spam/junk folder</strong> if you don't see this email, and add <strong>contact@topantivirussales.com</strong> to your contacts.</p>
        <p>Questions? Email <a href="mailto:contact@topantivirussales.com">contact@topantivirussales.com</a> or call <a href="tel:+18449667866">+1 (844) 966-7866</a>.</p>
        <p>— Top Antivirus Sales</p>
        <p style="font-size:12px;color:#777">Top Antivirus Sales is operated by ${business.legalName}, ${business.registeredOfficeInline}. CIN: ${business.cin}.</p>`,
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    console.error('Resend license failed:', res.status, t);
    return json({ error: 'Email send failed' }, { status: 502 });
  }

  await sql()`UPDATE orders SET license_key = ${licenseKey}, license_sent_at = now(),
    status = CASE WHEN status IN ('paid','processing') THEN 'delivered' ELSE status END,
    updated_at = now() WHERE id = ${params.id}`;
  await sql()`INSERT INTO order_events (order_id, event, detail) VALUES (${params.id}, 'license_sent', ${licenseKey.slice(0, 40)})`;

  return json({ ok: true });
};
