import type { APIRoute } from 'astro';
import { sql } from '../../lib/admin';

export const prerender = false;

let tableReady = false;
async function ensureTable() {
  if (tableReady) return;
  await sql()`CREATE TABLE IF NOT EXISTS search_logs (
    id BIGSERIAL PRIMARY KEY,
    term TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  tableReady = true;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const { term } = await request.json();
    const t = String(term || '').trim().slice(0, 100);
    if (t.length < 2) return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
    await ensureTable();
    await sql()`INSERT INTO search_logs (term) VALUES (${t.toLowerCase()})`;
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
};
