# Half Minute Cinema: caveman tee store

Next.js storefront for five print-on-demand shirts. Customers pay through Stripe Checkout. Paid orders can then be sent to Printful for printing and shipping.

## How an order flows

1. The customer adds shirts to the cart. The cart is saved in their browser.
2. **Check out** calls `/api/checkout`. The server looks up prices in `lib/products.js` and opens a Stripe Checkout page, which collects the card, shipping address and phone number.
3. When the payment succeeds, Stripe calls `/api/webhooks/stripe`.
4. The webhook creates the order in Printful (`lib/fulfillment.js`). Until Printful is set up, it only logs the order.

## Where things live

- `brand-assets/01 Print Files - Printful ready/`: **upload these to Printful.** They're the original print files with the near-invisible haze pixels removed and the artwork made fully solid, so dark shirts don't print a faint box. The colors, size and position are unchanged.
- `brand-assets/`: full-resolution source files (print files, original artwork, product photos, lifestyle photos, Facebook stories, banners and the printer README). These are **not** deployed (see `.vercelignore`).
- `public/`: web-sized copies the site uses. To rebuild them from `brand-assets/`, run `node scripts/prepare-assets.mjs`.
- `lib/products.js`: shirts, prices and images. `lib/site.js`: brand name, Facebook link, shipping. `lib/about.js`: About page text.
- Animations use GSAP (`lib/gsap.js`, `components/home/*`). Every animation is switched off for visitors who have reduced motion turned on.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev
```

## Go-live checklist

- [ ] **Prices:** set `priceCents` and `SIZE_SURCHARGE` in `lib/products.js` after checking Printful's cost for each size.
- [ ] **Shipping:** check the flat rate, free-shipping threshold and countries in `lib/site.js`.
- [ ] **Stripe keys:** add `STRIPE_SECRET_KEY` in Vercel (test key first).
- [ ] **Stripe webhook:** in the Stripe dashboard, add an endpoint at `https://<domain>/api/webhooks/stripe` for the `checkout.session.completed` and `checkout.session.async_payment_succeeded` events. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
- [ ] **Printful:** create a "Manual order platform / API" store and add the five shirts using the files in `01 Print Files`. Paste each size's sync variant id into `lib/printful-variants.js`, then add `PRINTFUL_API_KEY`.
- [ ] **Test order:** place a test order with Stripe test card `4242 4242 4242 4242` and confirm a draft order appears in Printful.
- [ ] **Auto-confirm:** set `PRINTFUL_AUTO_CONFIRM=true` only once you trust the flow. Until then, orders arrive in Printful as drafts.
- [x] **Domain:** halfminutecinema.com is connected (Cloudflare DNS → Vercel, records set to "DNS only"). The contact email defaults to hello@halfminutecinema.com, which forwards via Cloudflare Email Routing.
- [ ] **Policies:** review the policy pages (`/faq`, `/privacy`, `/terms`). They are drafts.
- [ ] **Vercel access:** turn off Deployment Protection so the public can see the site.
