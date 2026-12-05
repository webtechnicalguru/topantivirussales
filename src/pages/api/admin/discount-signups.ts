import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await sql()`CREATE TABLE IF NOT EXISTS discount_signups (
      id serial PRIMARY KEY,
      email text NOT NULL,
      code text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )`;
    const rows = await sql()`
      SELECT email, code, created_at
      FROM discount_signups
      ORDER BY created_at DESC
      LIMIT 200`;
    const [{ n }] = await sql()`SELECT COUNT(*)::int AS n FROM discount_signups`;
    return json({ leads: rows, total: n });
  } catch (e) {
    return json({ leads: [], total: 0, error: String(e) });
  }
};
