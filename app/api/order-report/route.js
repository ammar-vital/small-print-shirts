import Stripe from "stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Private order summary for the nightly order check.
// Call with header "Authorization: Bearer <ORDER_REPORT_TOKEN>". Optional ?hours=24 (max 168).
// Returns no customer names, emails or street addresses.
export async function GET(req) {
  const token = process.env.ORDER_REPORT_TOKEN;
  if (!token || req.headers.get("authorization") !== `Bearer ${token}`) {
    return new Response("Not found", { status: 404 });
  }
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: "Stripe not configured" }, { status: 503 });

  const hours = Math.min(Math.max(Number(new URL(req.url).searchParams.get("hours")) || 24, 1), 168);
  const since = Math.floor(Date.now() / 1000) - hours * 3600;
  const stripe = new Stripe(key);

  // Paid Stripe checkouts in the window.
  const sessions = [];
  for await (const s of stripe.checkout.sessions.list({ created: { gte: since }, limit: 100 })) {
    if (s.payment_status === "paid") sessions.push(s);
  }

  // Recent Printful orders, matched by external_id (the Stripe PaymentIntent id).
  const pfHeaders = { Authorization: `Bearer ${process.env.PRINTFUL_API_KEY}` };
  if (process.env.PRINTFUL_STORE_ID) pfHeaders["X-PF-Store-Id"] = process.env.PRINTFUL_STORE_ID;
  let printfulOrders = [];
  let printfulError = null;
  try {
    const r = await fetch("https://api.printful.com/orders?limit=100", { headers: pfHeaders, cache: "no-store" });
    const d = await r.json();
    if (!r.ok) throw new Error(d?.error?.message || `HTTP ${r.status}`);
    printfulOrders = d.result || [];
  } catch (err) {
    printfulError = err.message;
  }
  const byExternal = new Map(printfulOrders.map((o) => [o.external_id, o]));

  const orders = [];
  for (const s of sessions) {
    const li = await stripe.checkout.sessions.listLineItems(s.id, { limit: 100, expand: ["data.price.product"] });
    const items = li.data.map((l) => ({
      shirt: l.price?.product?.metadata?.slug || l.description,
      size: l.price?.product?.metadata?.size || null,
      qty: l.quantity,
    }));
    const pi = typeof s.payment_intent === "string" ? s.payment_intent : null;
    const pf = pi ? byExternal.get(pi) : null;
    const paid = (s.amount_total || 0) / 100;
    const stripeFee = Math.round((paid * 0.029 + 0.3) * 100) / 100; // estimate; international cards cost a bit more
    const printfulCost = pf?.costs?.total ? Number(pf.costs.total) : null;
    orders.push({
      paidAt: new Date(s.created * 1000).toISOString(),
      mode: s.livemode ? "live" : "test",
      country: (s.collected_information?.shipping_details || s.shipping_details)?.address?.country || null,
      shirts: items.reduce((n, i) => n + i.qty, 0),
      items,
      paid,
      stripeFeeEstimate: stripeFee,
      printful: pf ? { id: pf.id, status: pf.status, cost: printfulCost } : null,
      profitEstimate: printfulCost != null ? Math.round((paid - stripeFee - printfulCost) * 100) / 100 : null,
    });
  }

  const sum = (f) => Math.round(orders.reduce((n, o) => n + (f(o) || 0), 0) * 100) / 100;
  const problems = [];
  for (const o of orders) {
    if (!o.printful) problems.push(`Paid order at ${o.paidAt} (${o.shirts} shirt(s), ${o.country}) has NO Printful order.`);
    else if (["failed", "onhold", "canceled"].includes(o.printful.status))
      problems.push(`Printful order ${o.printful.id} is "${o.printful.status}".`);
  }
  const waiting = printfulOrders
    .filter((o) => o.status === "draft" || o.status === "failed" || o.status === "onhold")
    .map((o) => ({ id: o.id, status: o.status, created: new Date(o.created * 1000).toISOString() }));

  return Response.json({
    window: { hours, since: new Date(since * 1000).toISOString() },
    stripeMode: key.startsWith("sk_live_") ? "live" : "test",
    totals: {
      orders: orders.length,
      shirts: sum((o) => o.shirts),
      revenue: sum((o) => o.paid),
      printfulCost: sum((o) => o.printful?.cost),
      profitEstimate: sum((o) => o.profitEstimate),
    },
    orders,
    problems,
    printfulNeedsAttention: waiting,
    printfulError,
  });
}
