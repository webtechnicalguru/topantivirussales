import type { APIRoute } from 'astro';
import business from '../../data/business.json';

export const prerender = false;

const env = (k: string) => (process.env[k] || (import.meta.env as any)[k] || '') as string;

const PAYPAL_APIS = ['https://api-m.paypal.com', 'https://api-m.sandbox.paypal.com'];
const PREFERRED = env('PAYPAL_ENV') === 'sandbox'
  ? PAYPAL_APIS[1]
  : PAYPAL_APIS[0];

async function paypalToken(api: string) {
  const id = env('PAYPAL_CLIENT_ID');
  const secret = env('PAYPAL_CLIENT_SECRET');
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch(`${api}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error('PayPal auth failed: ' + res.status);
  const data = await res.json();
  return data.access_token as string;
}

async function getAccessToken() {
  const others = PAYPAL_APIS.filter(a => a !== PREFERRED);
  try {
    return { token: await paypalToken(PREFERRED), api: PREFERRED };
  } catch (e) {
    return { token: await paypalToken(others[0]), api: others[0] };
  }
}

async function sendEmail(to: string | string[], subject: string, html: string) {
  const key = env('RESEND_API_KEY');
  if (!key) return;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env('EMAIL_FROM') || 'Top Antivirus Sales <contact@topantivirussales.com>',
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
    }),
  });
  if (!res.ok) console.error('Resend failed:', res.status, await res.text());
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const POST: APIRoute = async ({ request }) => {
  try {
    const { orderID, customer } = await request.json();
    if (!orderID) return new Response(JSON.stringify({ error: 'Missing orderID' }), { status: 400 });

    const { token, api } = await getAccessToken();
    let res = await fetch(`${api}/v2/checkout/orders/${orderID}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    });
    let order = await res.json();

    // Idempotent: if the order was already captured (e.g. SDK onApprove +
    // success-page re-check, or a page refresh), fetch it and report success.
    // Side effects (events, emails) only run on the FIRST capture.
    let alreadyCaptured = false;
    if (!res.ok && /ORDER_ALREADY_CAPTURED|CAPTURE/i.test(JSON.stringify(order))) {
      const get = await fetch(`${api}/v2/checkout/orders/${orderID}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (get.ok) {
        order = await get.json();
        res = new Response(null, { status: 200 });
        alreadyCaptured = true;
      }
    }
    if (!res.ok) return new Response(JSON.stringify({ error: order }), { status: 502 });

    const unit = order.purchase_units?.[0];
    const capture = unit?.payments?.captures?.[0];
    const status = order.status === 'COMPLETED' ? 'completed' : order.status;

    const orderItems: { name: string; quantity?: string }[] = unit?.items || [];
    const productName = orderItems.length
      ? orderItems.map(i => `${i.quantity}× ${i.name}`).join(', ').slice(0, 300)
      : (unit?.description || unit?.custom_id || 'Digital product');
    const amount = `${capture?.amount?.value || unit?.amount?.value} ${capture?.amount?.currency_code || unit?.amount?.currency_code || 'USD'}`;
    const payerEmail = customer?.email || order.payer?.email_address || '';
    const payerName = customer?.name || [order.payer?.name?.given_name, order.payer?.name?.surname].filter(Boolean).join(' ');
    const payerPhone = customer?.phone || order.payer?.phone?.phone_number?.national_number || '';
    const custAddr = customer?.address
      ? [customer.address, customer.city, customer.state, customer.zip, customer.country === 'CA' ? 'Canada' : 'USA'].filter(Boolean).join(', ')
      : '';
    // Persist checkout-form details alongside the PayPal order for admin records.
    if (customer && (customer.name || customer.email || custAddr)) {
      try {
        const { sql } = await import('../../lib/admin');
        await sql()`INSERT INTO order_events (order_id, event, detail)
          VALUES (${orderID}, 'checkout_details', ${JSON.stringify(customer)})
          ON CONFLICT DO NOTHING`.catch(() => {});
      } catch (e) { /* non-fatal */ }
    }

    if (status === 'completed') {
      // Persist the order to the admin database (non-blocking).
      try {
        const { sql } = await import('../../lib/admin');
        const dbItems = (orderItems as any[]).map(i => ({
          name: i.name, quantity: i.quantity, unit_amount: (i as any).unit_amount?.value,
        }));
        const itemCount = dbItems.reduce((s, i) => s + (parseInt(i.quantity, 10) || 1), 0);
        await sql()`INSERT INTO orders
          (id, paypal_order_id, paypal_capture_id, customer_name, customer_email,
           customer_phone, items, item_count, amount, currency, status, raw)
          VALUES (${orderID}, ${orderID}, ${capture?.id || null},
                  ${payerName || null}, ${payerEmail || null},
                  ${payerPhone || null},
                  ${JSON.stringify(dbItems)}::jsonb, ${itemCount},
                  ${capture?.amount?.value || unit?.amount?.value || null},
                  ${capture?.amount?.currency_code || unit?.amount?.currency_code || 'USD'},
                  'paid', ${JSON.stringify(order)}::jsonb)
          ON CONFLICT (paypal_order_id) DO NOTHING`;
        if (!alreadyCaptured) {
          await sql()`INSERT INTO order_events (order_id, event, detail)
            VALUES (${orderID}, 'order_captured', ${amount})`;
        }
        // Mark any abandoned-cart record for this order as recovered.
        await sql()`UPDATE abandoned_carts SET recovered = TRUE
          WHERE paypal_order_id = ${orderID}`.catch(() => {});
      } catch (e) {
        console.error('Order DB insert failed:', e);
      }

      if (!alreadyCaptured) {
        // Alert the store owner so the license can be fulfilled manually.
        const notifyTo = [...new Set([
          env('ORDER_NOTIFY_EMAIL') || '',
          'contact@topantivirussales.com',
          'vijay0262@gmail.com',
        ].filter(Boolean))];
        sendEmail(
          notifyTo,
          `New order ${orderID} — ${productName}`,
          `<h2>New PayPal order received</h2>
           <p><strong>Product:</strong> ${esc(productName)}<br/>
           <strong>Amount:</strong> ${esc(amount)}<br/>
           <strong>Order ID:</strong> ${esc(orderID)}<br/>
           <strong>Capture ID:</strong> ${esc(capture?.id || '')}<br/>
           <strong>Customer:</strong> ${esc(payerName)} &lt;${esc(payerEmail)}&gt;${payerPhone ? '<br/><strong>Phone:</strong> ' + esc(payerPhone) : ''}${custAddr ? '<br/><strong>Address:</strong> ' + esc(custAddr) : ''}</p>
           <p>Please send the license key to the customer — delivery is expected within ~15 minutes.</p>`
        ).catch(() => {});

        // Confirmation to the customer.
        if (payerEmail) {
          sendEmail(
            payerEmail,
            'Order confirmed — Top Antivirus Sales',
            `<p>Hi ${esc(payerName || 'there')},</p>
             <p>Thank you for your purchase of <strong>${esc(productName)}</strong> (${esc(amount)}).</p>
             <p>Your license key and activation instructions will arrive in a separate email within approximately <strong>15 minutes</strong>.</p>
             <p>Please check your <strong>spam, junk, and promotions folders</strong> if you don't see it. Add <strong>contact@topantivirussales.com</strong> to your contacts to ensure delivery.</p>
             <p>Questions? Contact our support team at <a href="mailto:contact@topantivirussales.com">contact@topantivirussales.com</a> or <a href="tel:+18449667866">+1 (844) 966-7866</a>.</p>
             <p>— Top Antivirus Sales</p>
             <p style="font-size:12px;color:#777">Top Antivirus Sales is operated by ${business.legalName}, ${business.registeredOfficeInline}. CIN: ${business.cin}.</p>`
          ).catch(() => {});
        }
      }
    }

    const responseItems = orderItems.map(i => ({
      name: i.name,
      quantity: i.quantity || '1',
      unit_amount: (i as any).unit_amount?.value || null,
    }));

    return new Response(JSON.stringify({
      status,
      orderID,
      captureId: capture?.id,
      amount: capture?.amount?.value,
      currency: capture?.amount?.currency_code,
      payerEmail,
      payerName,
      items: responseItems,
    }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
};
