import type { APIRoute } from 'astro';
import { sql } from '../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

const esc = (s: string, n: number) => String(s || '').slice(0, n);

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    // Honeypot — bots fill this, humans never see it.
    if (body?.website) return json({ ok: true });

    const rating = parseInt(body?.rating, 10);
    if (!rating || rating < 1 || rating > 5) return json({ error: 'Please choose a star rating' }, { status: 400 });
    const orderId = esc(body?.orderID, 64);
    if (!orderId) return json({ error: 'Missing order reference' }, { status: 400 });
    const author = esc(body?.author, 80).trim();
    const title = esc(body?.title, 120).trim();
    const text = esc(body?.body, 2000).trim();
    if (!author) return json({ error: 'Please enter your name' }, { status: 400 });
    if (text.length < 10) return json({ error: 'Please write a few words about your experience (min 10 characters)' }, { status: 400 });

    // The order ID must match a real captured order — prevents posting
    // fake reviews with invented order numbers.
    const found = await sql()`SELECT 1 FROM orders WHERE id = ${orderId} LIMIT 1`.catch(() => []);
    if (!found || !found.length) {
      return json({ error: 'Order not found — please contact us if you already paid.' }, { status: 403 });
    }
    await sql()`CREATE TABLE IF NOT EXISTS reviews (
      id serial PRIMARY KEY,
      order_id text,
      rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
      title text,
      body text,
      author text,
      status text NOT NULL DEFAULT 'approved',
      created_at timestamptz NOT NULL DEFAULT now()
    )`;
    // One review per order — replace if they submit again.
    if (orderId) await sql()`DELETE FROM reviews WHERE order_id = ${orderId}`;
    await sql()`INSERT INTO reviews (order_id, rating, title, body, author)
      VALUES (${orderId || null}, ${rating}, ${title || null}, ${text}, ${author})`;
    return json({ ok: true });
  } catch (e) {
    return json({ error: String(e) }, { status: 500 });
  }
};
