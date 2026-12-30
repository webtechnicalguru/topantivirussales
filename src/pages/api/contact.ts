import type { APIRoute } from 'astro';
import business from '../../data/business.json';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;

const esc = (s: string) =>
  String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const json = (body: any, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// Heuristic spam filters — cheap, no external service needed.
const SPAM_URL_RE = /(https?:\/\/|www\.)/gi;
const SPAM_WORDS = /\b(crypto|bitcoin|btc\b|forex|casino|viagra|cialis|pharma|seo\s*(service|expert|specialist)|backlink|guest\s*post|link\s*exchange|make\s*money|work\s*from\s*home|weight\s*loss|loan\s*offer|bank\s*account|inheritance|nigerian|prince)\b/i;
const MAX_URLS = 2;
const MAX_MSG_LEN = 4000;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, phone, company, message, website, ts } = body || {};

    // 1) Honeypot — bots fill hidden "website" field. Pretend success, send nothing.
    if (website && String(website).trim()) return json({ ok: true });

    // 2) Time-trap — humans take >3s to fill the form; bots submit instantly.
    const elapsed = Date.now() - Number(ts || 0);
    if (!ts || !isFinite(elapsed) || elapsed < 3000 || elapsed > 2 * 3600 * 1000) {
      return json({ ok: true }); // silently drop
    }

    // 3) Basic validation.
    if (!name || !email || !message) {
      return json({ error: 'Name, email and message are required' }, 400);
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return json({ error: 'Invalid email address' }, 400);
    }
    const msg = String(message).slice(0, MAX_MSG_LEN);

    // 4) Content heuristics.
    const urlCount = (msg.match(SPAM_URL_RE) || []).length;
    if (urlCount > MAX_URLS || SPAM_WORDS.test(msg) || SPAM_WORDS.test(String(name))) {
      return json({ ok: true }); // silently drop likely spam
    }

    // 5) Rate limit via DB — max 3 per IP per hour, 3 per email per day.
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
    try {
      const { sql } = await import('../../lib/admin');
      await sql()`CREATE TABLE IF NOT EXISTS contact_submissions (
        id SERIAL PRIMARY KEY,
        ip TEXT NOT NULL,
        email TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )`;
      const [{ ipCount }] = await sql()`SELECT COUNT(*)::int AS "ipCount" FROM contact_submissions WHERE ip = ${ip} AND created_at > NOW() - INTERVAL '1 hour'`;
      const [{ emailCount }] = await sql()`SELECT COUNT(*)::int AS "emailCount" FROM contact_submissions WHERE email = ${String(email).toLowerCase()} AND created_at > NOW() - INTERVAL '24 hours'`;
      if ((ipCount || 0) >= 3 || (emailCount || 0) >= 3) {
        return json({ error: 'Too many messages — please try again later or email us directly.' }, 429);
      }
      await sql()`INSERT INTO contact_submissions (ip, email) VALUES (${ip}, ${String(email).toLowerCase()})`;
    } catch (e) {
      console.error('contact rate-limit check failed:', e); // fail open — don't block real customers
    }

    const key = env('RESEND_API_KEY');
    if (!key) return json({ error: 'Email service not configured' }, 500);

    const FROM = env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>';
    const OWNER = env('ORDER_NOTIFY_EMAIL') || 'contact@topantivirussales.com';
    const CC = 'vijay0262@gmail.com';
    const toList = [...new Set([OWNER, 'contact@topantivirussales.com'].filter(Boolean))];

    // 1) Notify the store (to contact@ + cc vijay).
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: toList,
        cc: [CC],
        reply_to: email,
        subject: `Contact form: ${esc(name).slice(0, 80)}`,
        html: `<h2>New contact form message</h2>
          <p><strong>Name:</strong> ${esc(name)}<br/>
          <strong>Email:</strong> ${esc(email)}<br/>
          <strong>Phone:</strong> ${esc(phone || '—')}<br/>
          <strong>Company:</strong> ${esc(company || '—')}</p>
          <p><strong>Message:</strong></p><p>${esc(msg).replace(/\n/g, '<br/>')}</p>`,
      }),
    });
    if (!res.ok) {
      console.error('Resend contact failed:', res.status, await res.text());
      return json({ error: 'Failed to send message' }, 502);
    }

    // 2) Confirmation to the customer.
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [email],
        subject: 'We received your message — Top Antivirus Sales',
        html: `<p>Hi ${esc(name)},</p>
          <p>Thanks for reaching out! We've received your message and will get back to you within <strong>24–48 business hours</strong>.</p>
          <blockquote style="border-left:3px solid #83b735;padding-left:12px;color:#555">${esc(msg).replace(/\n/g, '<br/>')}</blockquote>
          <p>For urgent order questions, call <a href="tel:+18449667866">+1 (844) 966-7866</a> or email <a href="mailto:contact@topantivirussales.com">contact@topantivirussales.com</a>.</p>
          <p>— Top Antivirus Sales</p>
          <p style="font-size:12px;color:#777">Top Antivirus Sales is operated by ${business.legalName}, ${business.registeredOfficeInline}. CIN: ${business.cin}.</p>`,
      }),
    }).catch(e => console.error('Resend contact confirm failed:', e));

    return json({ ok: true });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
};
