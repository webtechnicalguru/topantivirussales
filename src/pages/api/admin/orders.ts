import type { APIRoute } from 'astro';
import { randomBytes } from 'crypto';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(request.url);
  const status = url.searchParams.get('status') || '';
  const method = url.searchParams.get('method') || '';
  const delivery = url.searchParams.get('delivery') || '';
  const q = (url.searchParams.get('q') || '').trim();
  const limit = Math.min(parseInt(url.searchParams.get('limit') || '100', 10) || 100, 500);

  const rows = await sql()`
    SELECT id, paypal_order_id, payment_method, customer_name, customer_email, customer_phone, item_count,
           amount, currency, status, license_key, license_sent_at, created_at, updated_at
    FROM orders
    WHERE (${status} = '' OR status = ${status})
      AND (${method} = '' OR COALESCE(payment_method, 'paypal') = ${method})
      AND (${delivery} != 'pending' OR (license_sent_at IS NULL AND status IN ('paid','processing')))
      AND (${delivery} != 'sent' OR license_sent_at IS NOT NULL)
      AND (${q} = '' OR customer_email ILIKE ${'%' + q + '%'}
           OR customer_name ILIKE ${'%' + q + '%'}
           OR customer_phone ILIKE ${'%' + q + '%'}
           OR paypal_order_id ILIKE ${'%' + q + '%'}
           OR id ILIKE ${'%' + q + '%'})
    ORDER BY created_at DESC
    LIMIT ${limit}`;
  return json({ orders: rows });
};

const VALID_STATUS = ['paid', 'processing', 'delivered', 'refunded', 'cancelled', 'failed'];
const VALID_METHOD = ['paypal', 'bank_transfer', 'cash', 'other'];

export const POST: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body) return json({ error: 'Invalid body' }, { status: 400 });

  const name = String(body.customer_name || '').trim();
  const email = String(body.customer_email || '').trim();
  const phone = String(body.customer_phone || '').trim();
  if (!name && !email) return json({ error: 'Customer name or email is required' }, { status: 400 });

  const rawItems = Array.isArray(body.items) ? body.items : [];
  const items = rawItems
    .map((i: any) => ({
      name: String(i?.name || '').trim(),
      quantity: Math.max(1, parseInt(i?.quantity, 10) || 1),
      unit_amount: i?.unit_amount != null && i.unit_amount !== '' ? parseFloat(i.unit_amount) : null,
    }))
    .filter((i: any) => i.name);
  if (!items.length) return json({ error: 'At least one item is required' }, { status: 400 });

  const amount = body.amount != null && body.amount !== ''
    ? parseFloat(body.amount)
    : rawItems.reduce((s: number, i: any) => s + (parseFloat(i?.unit_amount) || 0) * (parseInt(i?.quantity, 10) || 1), 0) || null;
  const currency = String(body.currency || 'USD').toUpperCase().slice(0, 3);
  const status = VALID_STATUS.includes(body.status) ? body.status : 'paid';
  const method = VALID_METHOD.includes(body.payment_method) ? body.payment_method : 'other';
  const notes = String(body.notes || '').trim();
  const itemCount = items.reduce((s: number, i: any) => s + i.quantity, 0);
  const id = 'MAN-' + randomBytes(4).toString('hex').toUpperCase();

  const rows = await sql()`
    INSERT INTO orders (id, payment_method, customer_name, customer_email, customer_phone,
      items, item_count, amount, currency, status, notes, raw)
    VALUES (${id}, ${method}, ${name || null}, ${email || null}, ${phone || null},
      ${JSON.stringify(items)}::jsonb, ${itemCount}, ${amount}, ${currency}, ${status},
      ${notes || null}, ${JSON.stringify({ source: 'manual_entry' })}::jsonb)
    RETURNING *`;
  await sql()`INSERT INTO order_events (order_id, event, detail) VALUES (${id}, 'order_created', ${'Manual entry — ' + method})`;
  return json({ order: rows[0] }, { status: 201 });
};
