import { createPrintfulOrder, printfulConfigured } from "./printful";

// Turns a paid Stripe Checkout Session into a Printful order.
export async function fulfillCheckoutSession(stripe, session) {
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 100,
    expand: ["data.price.product"],
  });

  const items = lineItems.data
    .map((li) => ({
      slug: li.price?.product?.metadata?.slug,
      size: li.price?.product?.metadata?.size,
      quantity: li.quantity,
    }))
    .filter((i) => i.slug && i.size && i.quantity > 0);

  const shipping = session.collected_information?.shipping_details || session.shipping_details;
  const address = shipping?.address || {};
  const recipient = {
    name: shipping?.name || session.customer_details?.name || "",
    address1: address.line1 || "",
    address2: address.line2 || undefined,
    city: address.city || "",
    state_code: address.state || undefined,
    country_code: address.country || "",
    zip: address.postal_code || "",
    email: session.customer_details?.email || undefined,
    phone: session.customer_details?.phone || undefined,
  };

  // Printful's external_id is short; the PaymentIntent id fits and is unique per order.
  const externalId =
    typeof session.payment_intent === "string" ? session.payment_intent : session.id.slice(-32);

  if (!printfulConfigured()) {
    console.log("[order] paid, Printful not configured yet", {
      session: session.id,
      items,
      country: recipient.country_code,
    });
    return { skipped: true };
  }

  const result = await createPrintfulOrder({ externalId, recipient, items });
  console.log("[order] sent to Printful", { session: session.id, printful: result?.id ?? result });
  return result;
}
