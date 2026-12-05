import type { APIRoute } from 'astro';
import { isAuthed, env } from '../../../lib/admin';
import { listProductFiles } from '../../../lib/github';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  if (!env('GITHUB_TOKEN')) return json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 });
  try {
    const files = await listProductFiles();
    return json({ products: files });
  } catch (e) {
    return json({ error: String(e) }, { status: 502 });
  }
};
