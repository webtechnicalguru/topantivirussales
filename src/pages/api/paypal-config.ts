import type { APIRoute } from 'astro';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;

// PayPal client-id is public by design (it ships in the JS SDK URL).
export const GET: APIRoute = async () => {
  const clientId = env('PAYPAL_CLIENT_ID');
  if (!clientId) return new Response(JSON.stringify({ error: 'PayPal not configured' }), { status: 500 });
  return new Response(JSON.stringify({ clientId }), { headers: { 'Content-Type': 'application/json' } });
};
