import type { APIRoute } from 'astro';
import { isAuthed, env } from '../../../../lib/admin';
import { getProductFile, updateProductFile } from '../../../../lib/github';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const GET: APIRoute = async ({ request, params }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  if (!env('GITHUB_TOKEN')) return json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 });
  try {
    const file = await getProductFile(params.slug!);
    if (!file) return json({ error: 'Not found' }, { status: 404 });
    return json({ product: file.content });
  } catch (e) {
    return json({ error: String(e) }, { status: 502 });
  }
};

export const PUT: APIRoute = async ({ request, params }) => {
  if (!(await isAuthed(request).catch(() => false))) return json({ error: 'Unauthorized' }, { status: 401 });
  if (!env('GITHUB_TOKEN')) return json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 });
  try {
    const body = await request.json();
    const fields = body.fields || body;
    const merged = await updateProductFile(
      params.slug!,
      fields,
      `Update product ${params.slug} via admin panel`
    );
    return json({ ok: true, product: merged });
  } catch (e) {
    return json({ error: String(e) }, { status: 502 });
  }
};
