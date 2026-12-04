import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/api/capture-order.ts
var capture_order_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var PAYPAL_API = "https://api-m.sandbox.paypal.com";
async function getAccessToken() {
	const auth = Buffer.from(`undefined:undefined`).toString("base64");
	return (await (await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
		method: "POST",
		headers: {
			Authorization: `Basic ${auth}`,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body: "grant_type=client_credentials"
	})).json()).access_token;
}
var POST = async ({ request }) => {
	try {
		const { orderID } = await request.json();
		if (!orderID) return new Response(JSON.stringify({ error: "Missing orderID" }), { status: 400 });
		const token = await getAccessToken();
		const res = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderID}/capture`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json"
			}
		});
		const order = await res.json();
		if (!res.ok) return new Response(JSON.stringify({ error: order }), { status: 502 });
		const capture = order.purchase_units?.[0]?.payments?.captures?.[0];
		const status = order.status === "COMPLETED" ? "completed" : order.status;
		return new Response(JSON.stringify({
			status,
			orderID,
			captureId: capture?.id,
			amount: capture?.amount?.value,
			currency: capture?.amount?.currency_code,
			payerEmail: order.payer?.email_address
		}), { headers: { "Content-Type": "application/json" } });
	} catch (e) {
		return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/capture-order@_@ts
var page = () => capture_order_exports;
export { page };
