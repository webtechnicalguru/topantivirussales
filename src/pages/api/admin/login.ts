import type { APIRoute } from 'astro';
import { checkPassword, createSession, sessionCookie, env, isAuthed } from '../../../lib/admin';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!env('DATABASE_URL')) return json({ error: 'Admin database not configured' }, { status: 500 });
    if (!env('ADMIN_PASSWORD')) return json({ error: 'Admin password not configured' }, { status: 500 });
    const { password } = await request.json();
    if (!checkPassword(String(password || ''))) {
      return json({ error: 'Invalid password' }, { status: 401 });
    }
    const token = await createSession();
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json', 'Set-Cookie': sessionCookie(token) },
    });
  } catch (e) {
    return json({ error: String(e) }, { status: 500 });
  }
};

export const GET: APIRoute = async ({ request }) => {
  const ok = await isAuthed(request).catch(() => false);
  return json({ authed: ok });
};
