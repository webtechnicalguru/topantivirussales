import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(request.url);
  const status = url.searchParams.get('status') || '';
  const q = (url.searchParams.get('q') || '').trim();
  const limit = Math.min(parseInt(url.searchParams.get('limit') || '100', 10) || 100, 500);

  const rows = await sql()`
    SELECT id, paypal_order_id, customer_name, customer_email, item_count,
           amount, currency, status, license_sent_at, created_at, updated_at
    FROM orders
    WHERE (${status} = '' OR status = ${status})
      AND (${q} = '' OR customer_email ILIKE ${'%' + q + '%'}
           OR customer_name ILIKE ${'%' + q + '%'}
           OR paypal_order_id ILIKE ${'%' + q + '%'}
           OR id ILIKE ${'%' + q + '%'})
    ORDER BY created_at DESC
    LIMIT ${limit}`;
  return json({ orders: rows });
};
