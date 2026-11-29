import { PRINTFUL_VARIANTS } from "./printful-variants";

const API = "https://api.printful.com";

export function printfulConfigured() {
  return Boolean(process.env.PRINTFUL_API_KEY);
}

// Creates an order in Printful. By default the order is created as a DRAFT so you can
// review it in the Printful dashboard before it is charged and printed.
// Set PRINTFUL_AUTO_CONFIRM=true to submit orders for fulfillment automatically.
export async function createPrintfulOrder({ externalId, recipient, items }) {
  const missing = items.filter((i) => !PRINTFUL_VARIANTS[i.slug]?.[i.size]);
  if (missing.length) {
    throw new Error(
      `No Printful variant mapped for: ${missing.map((i) => `${i.slug} ${i.size}`).join(", ")}`
    );
  }

  const confirm = process.env.PRINTFUL_AUTO_CONFIRM === "true";
  const headers = {
    Authorization: `Bearer ${process.env.PRINTFUL_API_KEY}`,
    "Content-Type": "application/json",
  };
  if (process.env.PRINTFUL_STORE_ID) headers["X-PF-Store-Id"] = process.env.PRINTFUL_STORE_ID;

  const res = await fetch(`${API}/orders${confirm ? "?confirm=true" : ""}`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      external_id: externalId,
      recipient,
      items: items.map((i) => ({
        sync_variant_id: PRINTFUL_VARIANTS[i.slug][i.size],
        quantity: i.quantity,
      })),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.error?.message || data?.result || `HTTP ${res.status}`;
    // Printful rejects a repeated external_id; treat that as "already created".
    if (/external.?id/i.test(String(message)) && /exist|already|duplicate/i.test(String(message))) {
      return { duplicate: true };
    }
    throw new Error(`Printful order failed: ${message}`);
  }
  return data.result;
}
