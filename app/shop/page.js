import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = { title: "Shop", description: "All five caveman tees, sizes S to 3XL." };

export default function ShopPage() {
  return (
    <div className="wrap">
      <h1 className="page-title">Shop</h1>
      <div className="cat-head" style={{ marginTop: 0 }}>
        <h2>All shirts</h2>
        <p>{products.length} designs · Unisex fit · S–3XL</p>
      </div>
      <section className="grid" aria-label="All shirts">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </section>
    </div>
  );
}
