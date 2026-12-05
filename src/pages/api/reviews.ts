import type { APIRoute } from 'astro';
import { sql } from '../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async () => {
  try {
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
    const rows = await sql()`
      SELECT author, rating, title, body, created_at
      FROM reviews
      WHERE status = 'approved' AND body IS NOT NULL AND length(body) >= 10
      ORDER BY created_at DESC
      LIMIT 12`;
    return json({
      reviews: rows.map((r: any) => ({
        author: r.author || 'Customer',
        rating: r.rating,
        title: r.title || '',
        body: r.body,
        date: r.created_at,
      })),
      average: rows.length ? (rows.reduce((s: number, r: any) => s + r.rating, 0) / rows.length).toFixed(1) : null,
      count: rows.length,
    });
  } catch (e) {
    return json({ reviews: [], average: null, count: 0 });
  }
};
