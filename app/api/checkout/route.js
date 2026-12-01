import Stripe from "stripe";
import { SIZES, getProduct, unitPriceCents } from "@/lib/products";
import { site } from "@/lib/site";
import { deliveryDays, getCountry, shippingCents as shippingFor } from "@/lib/shipping";

export const runtime = "nodejs";

// Creates a Stripe Checkout Session from the cart. Prices are always looked up on the
// server from lib/products.js; the browser only sends slug, size and quantity.
export async function POST(req) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return Response.json(
      { error: "Checkout isn't switched on yet. Please check back soon." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const raw = Array.isArray(body?.items) ? body.items.slice(0, 50) : [];
  const lines = [];
  for (const item of raw) {
    const product = getProduct(item?.slug);
    const qty = Math.floor(Number(item?.qty));
    if (!product || !SIZES.includes(item?.size) || !(qty >= 1 && qty <= site.maxQtyPerLine)) {
      return Response.json({ error: "Your cart has an item we couldn't read. Please refresh and try again." }, { status: 400 });
    }
    lines.push({ product, size: item.size, qty, unit: unitPriceCents(product, item.size) });
  }
  if (!lines.length) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const country = getCountry(body?.country);
  if (!country) {
    return Response.json({ error: "Please choose a shipping country we deliver to." }, { status: 400 });
  }

  const origin = (process.env.NEXT_PUBLIC_SITE_URL || req.headers.get("origin") || new URL(req.url).origin).replace(/\/$/, "");
  const shirts = lines.reduce((n, l) => n + l.qty, 0);
  const shippingCents = shippingFor(country.code, shirts);
  const days = deliveryDays(country.code);

  const stripe = new Stripe(key);
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lines.map((l) => ({
        quantity: l.qty,
        price_data: {
          currency: site.currency,
          unit_amount: l.unit,
          product_data: {
            name: `${l.product.name} Tee (${l.product.color}, ${l.size})`,
            ...(origin.startsWith("https://") ? { images: [`${origin}${l.product.images[0]}`] } : {}),
            metadata: { slug: l.product.slug, size: l.size },
          },
        },
      })),
      // Locked to the country picked in the cart, so the shipping price always matches the address.
      shipping_address_collection: { allowed_countries: [country.code] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: `${site.shipping.label} to ${country.name}`,
            fixed_amount: { amount: shippingCents, currency: site.currency },
            delivery_estimate: {
              minimum: { unit: "business_day", value: days.min },
              maximum: { unit: "business_day", value: days.max },
            },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error", err?.message);
    return Response.json({ error: "We couldn't start checkout. Please try again in a minute." }, { status: 502 });
  }
}
