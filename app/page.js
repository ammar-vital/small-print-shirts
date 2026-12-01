import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import Lineup from "@/components/home/Lineup";
import Marquee from "@/components/home/Marquee";
import Wild from "@/components/home/Wild";
import ProductCard from "@/components/ProductCard";
import { formatMoney, products } from "@/lib/products";
import { SHIPPING_FROM_CENTS } from "@/lib/shipping";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Lineup />
      <Wild />

      <div className="wrap">
        <section className="teaser" data-reveal>
          <div className="teaser__img">
            <Image src="/images/banner-characters.webp" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 25%" }} />
          </div>
          <div className="teaser__copy">
            <h2>Who is this guy?</h2>
            <p>A caveman with modern problems. He can&apos;t sleep, hates Mondays and never shares food.</p>
            <Link href="/about" className="btn btn--ghost">Read his story</Link>
          </div>
        </section>

        <div className="cat-head" data-reveal>
          <h2>Grab one</h2>
          <p>{products.length} designs · Unisex · S–3XL · Shipping from {formatMoney(SHIPPING_FROM_CENTS)}</p>
        </div>
        <section className="grid" aria-label="All shirts">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </section>
      </div>
    </>
  );
}
