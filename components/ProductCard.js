import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/products";

export default function ProductCard({ product, sizes = "(max-width: 26rem) 100vw, (max-width: 60rem) 50vw, 33vw" }) {
  return (
    <Link href={`/shop/${product.slug}`} className="card" data-reveal>
      <div className="card__media">
        <Image src={product.images[0]} alt={`${product.name} tee in ${product.color.toLowerCase()}`} fill sizes={sizes} style={{ objectFit: "cover" }} />
        <Image className="card__alt" src={product.images[1]} alt="" fill sizes={sizes} style={{ objectFit: "cover" }} />
      </div>
      <div className="card__row">
        <h3 className="card__name">{product.name}</h3>
        <span className="card__price">{formatMoney(product.priceCents)}</span>
      </div>
      <p className="card__meta">{product.color} · {product.line}</p>
    </Link>
  );
}
