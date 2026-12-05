import type { APIRoute } from 'astro';
import { isAuthed, sql } from '../../../../lib/admin';

export const prerender = false;

const csv = (v: any) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};

export const GET: APIRoute = async ({ request }) => {
  if (!(await isAuthed(request).catch(() => false)))
    return new Response('Unauthorized', { status: 401 });

  const rows: any[] = await sql()`
    SELECT id, payment_method, paypal_order_id, customer_name, customer_email, customer_phone,
           items, item_count, amount, currency, status, license_key, license_sent_at,
           notes, created_at, updated_at
    FROM orders ORDER BY created_at DESC LIMIT 5000`;

  const header = ['Order ID', 'Date', 'Payment Method', 'PayPal Order', 'Customer Name',
    'Email', 'Phone', 'Status', 'Items', 'Qty', 'Amount', 'Currency',
    'License Key', 'License Sent', 'Notes'];
  const lines = [header.join(',')];
  for (const o of rows) {
    const items = (o.items || []).map((i: any) => `${i.quantity || 1}x ${i.name}`).join('; ');
    lines.push([
      o.id, o.created_at, o.payment_method || 'paypal', o.paypal_order_id || '',
      o.customer_name || '', o.customer_email || '', o.customer_phone || '',
      o.status, items, o.item_count, o.amount, o.currency,
      o.license_key || '', o.license_sent_at || '', (o.notes || '').replace(/\n/g, ' '),
    ].map(csv).join(','));
  }

  const day = new Date().toISOString().slice(0, 10);
  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="orders-${day}.csv"`,
    },
  });
};
