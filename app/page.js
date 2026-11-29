import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="wrap">
      <section className="intro">
        <div>
          <h1>Five shirts. One tired caveman.</h1>
          <p className="intro__lede">
            Late nights, Mondays, one bite too many. {site.tagline} Each tee is printed when you order it.
          </p>
          <div className="intro__actions">
            <Link href="/shop" className="btn">Shop all five</Link>
            <Link href="/faq" className="link">How shipping works</Link>
          </div>
        </div>
        <div className="intro__media">
          <Image
            src="/images/banner-shirts.jpg"
            alt="Three tees: Me At 3 AM in black, I Said One Bite in brown, This Is Fine in white"
            fill
            priority
            sizes="(max-width: 52rem) 100vw, 55vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      <div className="cat-head">
        <h2>The collection</h2>
        <p>{products.length} designs · Black, brown &amp; white · S–3XL</p>
      </div>
      <section className="grid" aria-label="All shirts">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </section>

      <section className="facts" aria-label="How ordering works">
        <div>
          <h3>Printed to order</h3>
          <p>Nothing sits in a warehouse. Your shirt is printed after you buy it, then shipped to you.</p>
        </div>
        <div>
          <h3>Secure checkout</h3>
          <p>Pay by card through Stripe. Free shipping on orders over ${site.shipping.freeOverCents / 100}.</p>
        </div>
        <div>
          <h3>Misprint? We fix it</h3>
          <p>If your shirt arrives damaged or printed wrong, tell us and we&apos;ll replace it.</p>
        </div>
      </section>

      <section className="worn">
        <div className="worn__copy">
          <h2>Looks better on a person than on a cave wall.</h2>
          <Link href="/shop" className="btn btn--ghost">Pick yours</Link>
        </div>
        <div className="worn__img">
          <Image src="/images/lifestyle-02.jpg" alt="Monday Again? tee being worn" fill sizes="(max-width: 52rem) 50vw, 600px" style={{ objectFit: "cover" }} />
        </div>
        <div className="worn__img">
          <Image src="/images/lifestyle-05.jpg" alt="Do Not Disturb tee being worn" fill sizes="(max-width: 52rem) 50vw, 600px" style={{ objectFit: "cover" }} />
        </div>
      </section>
    </div>
  );
}
