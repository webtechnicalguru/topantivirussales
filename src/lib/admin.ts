import { neon } from '@neondatabase/serverless';
import { createHash, randomBytes, timingSafeEqual } from 'crypto';

export const env = (k: string) =>
  ((process.env[k] || (import.meta.env as any)[k] || '') as string);

let _sql: ReturnType<typeof neon> | null = null;
export function sql() {
  if (!_sql) {
    const url = env('DATABASE_URL');
    if (!url) throw new Error('DATABASE_URL not configured');
    _sql = neon(url);
  }
  return _sql;
}

export const COOKIE = 'tas_admin';
const SESSION_DAYS = 7;

function hashToken(t: string) {
  return createHash('sha256').update(t).digest('hex');
}

export async function createSession(): Promise<string> {
  const token = randomBytes(32).toString('hex');
  await sql()`INSERT INTO admin_sessions (token, expires_at)
    VALUES (${hashToken(token)}, now() + make_interval(days => ${SESSION_DAYS}))`;
  return token;
}

export async function destroySession(token: string) {
  await sql()`DELETE FROM admin_sessions WHERE token = ${hashToken(token)}`;
}

export async function isAuthed(request: Request): Promise<boolean> {
  const cookie = request.headers.get('cookie') || '';
  const m = cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([a-f0-9]+)'));
  if (!m) return false;
  const rows = await sql()`SELECT 1 FROM admin_sessions
    WHERE token = ${hashToken(m[1])} AND expires_at > now() LIMIT 1`;
  return rows.length > 0;
}

export function checkPassword(pw: string): boolean {
  const expected = env('ADMIN_PASSWORD');
  if (!expected || !pw) return false;
  const a = Buffer.from(pw);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function sessionCookie(token: string, maxAge = SESSION_DAYS * 86400) {
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
export const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
