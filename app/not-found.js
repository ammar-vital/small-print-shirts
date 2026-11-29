import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="empty">
        <h1 className="page-title" style={{ paddingBottom: 0 }}>This cave is empty.</h1>
        <p className="hint">The page you were looking for doesn&apos;t exist.</p>
        <Link href="/shop" className="btn">Go to the shop</Link>
      </div>
    </div>
  );
}
