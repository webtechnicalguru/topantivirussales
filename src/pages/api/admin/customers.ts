import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const rows = await sql()`
    SELECT customer_name, customer_email, customer_phone,
           COUNT(*)::int AS order_count,
           COALESCE(SUM(amount) FILTER (WHERE status NOT IN ('refunded','cancelled','failed')), 0) AS total_spent,
           MAX(created_at) AS last_order_at
    FROM orders
    GROUP BY customer_name, customer_email, customer_phone
    ORDER BY last_order_at DESC
    LIMIT 500`;
  return json({ customers: rows });
};
