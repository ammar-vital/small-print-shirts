import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import { getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} Tee`,
    description: `${product.name}: ${product.line} ${product.blurb}`,
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const others = products.filter((p) => p.slug !== product.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} Tee`,
    image: product.images.map((i) => `${site.url}${i}`),
    description: product.blurb,
    color: product.color,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.priceCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${site.url}/shop/${product.slug}`,
    },
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="crumbs"><Link href="/shop">Shop</Link> / {product.name}</p>
      <div className="pdp">
        <Gallery images={product.images} model={product.model} name={`${product.name} tee`} />
        <div className="pdp__info">
          <div>
            <h1 className="pdp__title">{product.name}</h1>
            <p className="pdp__line">{product.line}</p>
          </div>
          <AddToCart product={product} />
          <p className="pdp__blurb">{product.blurb}</p>
          <ul className="pdp__details">
            <li>{product.color} tee, unisex fit</li>
            <li>Chest print, about 7.7 × 10.3 in</li>
            <li>Printed when you order, then shipped</li>
            <li>Free shipping over ${site.shipping.freeOverCents / 100} · <Link href="/faq" className="link">Shipping &amp; returns</Link></li>
          </ul>
        </div>
      </div>

      <section className="more" aria-label="More shirts">
        <h2>More from the cave</h2>
        <div className="more__grid">
          {others.map((p) => <ProductCard key={p.slug} product={p} sizes="(max-width: 52rem) 50vw, 25vw" />)}
        </div>
      </section>
    </div>
  );
}
