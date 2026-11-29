import Stripe from "stripe";
import { fulfillCheckoutSession } from "@/lib/fulfillment";

export const runtime = "nodejs";

// Stripe calls this after a payment. Add the endpoint in the Stripe dashboard:
//   https://<your-domain>/api/webhooks/stripe
// Events: checkout.session.completed, checkout.session.async_payment_succeeded
export async function POST(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) {
    return Response.json({ error: "Webhook not configured" }, { status: 503 });
  }

  const stripe = new Stripe(key);
  const payload = await req.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, req.headers.get("stripe-signature"), secret);
  } catch (err) {
    return Response.json({ error: `Invalid signature: ${err.message}` }, { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      try {
        await fulfillCheckoutSession(stripe, session);
      } catch (err) {
        console.error("[webhook] fulfillment failed", session.id, err.message);
        // A non-2xx response makes Stripe retry the event later.
        return Response.json({ error: "Fulfillment failed" }, { status: 500 });
      }
    }
  }

  return Response.json({ received: true });
}
