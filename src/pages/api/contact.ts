import type { APIRoute } from 'astro';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;

const esc = (s: string) =>
  String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const POST: APIRoute = async ({ request }) => {
  try {
    const { name, email, phone, company, message } = await request.json();
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Name, email and message are required' }), { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email address' }), { status: 400 });
    }
    const key = env('RESEND_API_KEY');
    if (!key) return new Response(JSON.stringify({ error: 'Email service not configured' }), { status: 500 });

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>',
        to: [env('ORDER_NOTIFY_EMAIL') || 'contact@topantivirussales.com'],
        reply_to: email,
        subject: `Contact form: ${esc(name).slice(0, 80)}`,
        html: `<h2>New contact form message</h2>
          <p><strong>Name:</strong> ${esc(name)}<br/>
          <strong>Email:</strong> ${esc(email)}<br/>
          <strong>Phone:</strong> ${esc(phone || '—')}<br/>
          <strong>Company:</strong> ${esc(company || '—')}</p>
          <p><strong>Message:</strong></p><p>${esc(message).replace(/\n/g, '<br/>')}</p>`,
      }),
    });
    if (!res.ok) {
      console.error('Resend contact failed:', res.status, await res.text());
      return new Response(JSON.stringify({ error: 'Failed to send message' }), { status: 502 });
    }
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
};
