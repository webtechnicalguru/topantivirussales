import type { APIRoute } from 'astro';
import { env } from '../../lib/admin';
import business from '../../data/business.json';

export const prerender = false;

const json = (o: any, init?: ResponseInit) =>
  new Response(JSON.stringify(o), { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) } });

export const COUPON_CODE = 'SAVE5';
export const COUPON_PERCENT = 5;

const esc = (s: string) =>
  String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();

    // Honeypot — bots fill the hidden "website" field; pretend success, do nothing.
    if (body.website && String(body.website).trim()) return json({ ok: true, code: COUPON_CODE });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';

    // Rate limit: max 5 discount emails per IP per hour, 1 per email per day.
    try {
      const { sql } = await import('../../lib/admin');
      await sql()`CREATE TABLE IF NOT EXISTS discount_signups (
        id serial PRIMARY KEY,
        email text NOT NULL,
        code text NOT NULL,
        ip text,
        created_at timestamptz NOT NULL DEFAULT now()
      )`;
      await sql()`ALTER TABLE discount_signups ADD COLUMN IF NOT EXISTS ip text`;
      const [{ ipCount }] = await sql()`SELECT COUNT(*)::int AS "ipCount" FROM discount_signups WHERE ip = ${ip} AND created_at > NOW() - INTERVAL '1 hour'`;
      const [{ emailCount }] = await sql()`SELECT COUNT(*)::int AS "emailCount" FROM discount_signups WHERE email = ${email} AND created_at > NOW() - INTERVAL '24 hours'`;
      if ((ipCount || 0) >= 5 || (emailCount || 0) >= 1) {
        return json({ ok: true, code: COUPON_CODE }); // pretend success, skip email
      }
      await sql()`INSERT INTO discount_signups (email, code, ip) VALUES (${email}, ${COUPON_CODE}, ${ip})`;
    } catch (e) {
      console.error('discount_signups insert failed:', e);
    }

    // Email the code.
    const resendKey = env('RESEND_API_KEY');
    if (resendKey) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>',
          to: [email],
          subject: `Your ${COUPON_PERCENT}% off code — Top Antivirus Sales`,
          html: `<p>Hi there,</p>
            <p>Here's your exclusive discount code:</p>
            <p style="font-size:22px;margin:18px 0"><strong style="letter-spacing:2px;background:#f3f4f6;padding:8px 16px;border-radius:8px">${COUPON_CODE}</strong></p>
            <p>Enter it at checkout for <strong>${COUPON_PERCENT}% off</strong> any order. It's already applied if you're seeing this on our site — just keep this email for your records.</p>
            <p>Shop now: <a href="https://www.topantivirussales.com/shop/">topantivirussales.com/shop</a></p>
            <p>Questions? <a href="mailto:contact@topantivirussales.com">contact@topantivirussales.com</a> · <a href="tel:+18449667866">+1 (844) 966-7866</a></p>
            <p>— Top Antivirus Sales</p>
            <p style="font-size:12px;color:#777">Top Antivirus Sales is operated by ${business.legalName}, ${business.registeredOfficeInline}. CIN: ${business.cin}.</p>`,
        }),
      }).catch(e => console.error('Resend discount failed:', e));
    }

    return json({ ok: true, code: COUPON_CODE });
  } catch (e) {
    return json({ error: String(e) }, { status: 500 });
  }
};
