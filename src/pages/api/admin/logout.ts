import type { APIRoute } from 'astro';
import { destroySession, clearCookie } from '../../../lib/admin';

export const prerender = false;

function tokenFrom(request: Request) {
  const cookie = request.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)tas_admin=([a-f0-9]+)/);
  return m ? m[1] : '';
}

export const POST: APIRoute = async ({ request }) => {
  const t = tokenFrom(request);
  if (t) await destroySession(t).catch(() => {});
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json', 'Set-Cookie': clearCookie },
  });
};
