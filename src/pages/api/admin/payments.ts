import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });

  const byMethod = await sql()`
    SELECT COALESCE(payment_method, 'paypal') AS method,
           COUNT(*)::int AS orders,
           COALESCE(SUM(amount) FILTER (WHERE status NOT IN ('refunded','cancelled','failed')), 0) AS total
    FROM orders GROUP BY 1 ORDER BY total DESC`;

  const byStatus = await sql()`
    SELECT status, COUNT(*)::int AS orders, COALESCE(SUM(amount), 0) AS total
    FROM orders GROUP BY status ORDER BY orders DESC`;

  const rows = await sql()`
    SELECT id, payment_method, customer_name, customer_email, amount, currency,
           status, license_sent_at, created_at
    FROM orders ORDER BY created_at DESC LIMIT 200`;

  return json({ byMethod, byStatus, orders: rows });
};
