import type { APIRoute } from 'astro';
import { isAuthed, sql, env } from '../../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

async function logEvent(orderId: string, event: string, detail = '') {
  await sql()`INSERT INTO order_events (order_id, event, detail) VALUES (${orderId}, ${event}, ${detail})`;
}

export const GET: APIRoute = async ({ request, params }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const rows = await sql()`SELECT * FROM orders WHERE id = ${params.id} LIMIT 1`;
  if (!rows.length) return json({ error: 'Not found' }, { status: 404 });
  const events = await sql()`SELECT event, detail, created_at FROM order_events WHERE order_id = ${params.id} ORDER BY created_at DESC LIMIT 100`;
  return json({ order: rows[0], events });
};

const VALID = ['paid', 'processing', 'delivered', 'refunded', 'cancelled', 'failed'];

export const PATCH: APIRoute = async ({ request, params }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const sets: string[] = [];
  const vals: any[] = [];
  // build dynamic update via sql.query-style tagged template is awkward; use explicit branches
  if (body.status && VALID.includes(body.status)) {
    await sql()`UPDATE orders SET status = ${body.status}, updated_at = now() WHERE id = ${params.id}`;
    await logEvent(params.id!, `status:${body.status}`);
  }
  if (typeof body.notes === 'string') {
    await sql()`UPDATE orders SET notes = ${body.notes}, updated_at = now() WHERE id = ${params.id}`;
    await logEvent(params.id!, 'notes_updated');
  }
  if (typeof body.license_key === 'string') {
    await sql()`UPDATE orders SET license_key = ${body.license_key}, updated_at = now() WHERE id = ${params.id}`;
    await logEvent(params.id!, 'license_key_saved');
  }
  const rows = await sql()`SELECT * FROM orders WHERE id = ${params.id} LIMIT 1`;
  return json({ order: rows[0] });
};
