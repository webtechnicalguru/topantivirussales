import type { APIRoute } from 'astro';

export const prerender = false;

const PAYPAL_API = import.meta.env.PAYPAL_ENV === 'live'
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com';

async function getAccessToken() {
  const id = import.meta.env.PAYPAL_CLIENT_ID;
  const secret = import.meta.env.PAYPAL_CLIENT_SECRET;
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  const data = await res.json();
  return data.access_token as string;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const { orderID } = await request.json();
    if (!orderID) return new Response(JSON.stringify({ error: 'Missing orderID' }), { status: 400 });

    const token = await getAccessToken();
    const res = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderID}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    });
    const order = await res.json();
    if (!res.ok) return new Response(JSON.stringify({ error: order }), { status: 502 });

    const capture = order.purchase_units?.[0]?.payments?.captures?.[0];
    const status = order.status === 'COMPLETED' ? 'completed' : order.status;

    // TODO: fulfill order — send license key / notify admin by email.
    // Order details available in `order` (payer email, amount, custom_id = SKU).

    return new Response(JSON.stringify({
      status,
      orderID,
      captureId: capture?.id,
      amount: capture?.amount?.value,
      currency: capture?.amount?.currency_code,
      payerEmail: order.payer?.email_address,
    }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
};
