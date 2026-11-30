import Image from "next/image";
import Link from "next/link";
import { formatMoney, products } from "@/lib/products";

// One row per T-shirt, showing the actual shirt photo. Rows fade in via data-reveal.
export default function Lineup() {
  return (
    <section className="lineup" aria-label="The lineup">
      <div className="wrap lineup__head" data-reveal>
        <h2>The lineup</h2>
        <p>Five T-shirts, one caveman. Each design is printed on the front of a soft unisex tee.</p>
      </div>
      <div className="lineup__list">
        {products.map((p, i) => (
          <article key={p.slug} className="panel" data-tint={p.tint}>
            <div className="wrap panel__inner" data-reveal>
              <Link href={`/shop/${p.slug}`} className="panel__photo" aria-label={`${p.name} T-shirt`}>
                <Image src={p.images[0]} alt={`${p.name} T-shirt in ${p.color.toLowerCase()}`} fill sizes="(max-width: 52rem) 100vw, 45vw" style={{ objectFit: "cover" }} />
              </Link>
              <div>
                <span className="panel__num">{String(i + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
                <h3 className="panel__name">{p.name}</h3>
                <p className="panel__line">{p.line}</p>
                <p className="panel__blurb">{p.blurb}</p>
                <div className="panel__buy">
                  <Link href={`/shop/${p.slug}`} className="btn">Get this tee</Link>
                  <span className="panel__price">{formatMoney(p.priceCents)}</span>
                  <span className="panel__chip"><i style={{ background: p.swatch }} />{p.color} T-shirt</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
