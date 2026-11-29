import CartView from "@/components/CartView";

export const metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="wrap">
      <h1 className="page-title">Your cart</h1>
      <CartView />
    </div>
  );
}
