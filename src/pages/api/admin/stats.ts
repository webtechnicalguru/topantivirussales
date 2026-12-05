import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const [totals] = await sql()`
    SELECT COUNT(*)::int AS total_orders,
           COALESCE(SUM(amount) FILTER (WHERE status <> 'refunded'), 0)::float AS revenue,
           COUNT(*) FILTER (WHERE status = 'paid')::int AS paid,
           COUNT(*) FILTER (WHERE status = 'processing')::int AS processing,
           COUNT(*) FILTER (WHERE status = 'delivered')::int AS delivered,
           COUNT(*) FILTER (WHERE status = 'refunded')::int AS refunded,
           COUNT(*) FILTER (WHERE created_at > now() - interval '7 days')::int AS last_7d,
           COUNT(*) FILTER (WHERE created_at > now() - interval '30 days')::int AS last_30d
    FROM orders`;
  const recent = await sql()`
    SELECT id, customer_name, customer_email, amount, currency, status, created_at
    FROM orders ORDER BY created_at DESC LIMIT 8`;
  const daily = await sql()`
    SELECT to_char(date_trunc('day', created_at), 'YYYY-MM-DD') AS day,
           COUNT(*)::int AS orders,
           COALESCE(SUM(amount), 0)::float AS revenue
    FROM orders
    WHERE created_at > now() - interval '30 days'
    GROUP BY 1 ORDER BY 1`;
  let topSearches: any[] = [];
  try {
    topSearches = await sql()`SELECT term, COUNT(*)::int AS n FROM search_logs GROUP BY term ORDER BY n DESC LIMIT 10`;
  } catch (e) { /* table may not exist yet */ }
  return json({ totals, recent, daily, topSearches });
};
