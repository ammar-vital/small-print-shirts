const products = [
  { name: "Me At 3 AM", color: "Black", img: "/images/product-01.jpg", alt: "Black tee: Me At 3 AM, Remembering Everything" },
  { name: "Monday Again", color: "Black", img: "/images/product-02.jpg", alt: "Black tee: Monday Again" },
  { name: "I Said One Bite", color: "Brown", img: "/images/product-03.jpg", alt: "Brown tee: I Said One Bite" },
  { name: "This Is Fine", color: "White", img: "/images/product-04.jpg", alt: "White tee: This Is Fine" },
  { name: "Do Not Disturb", color: "White", img: "/images/product-05.jpg", alt: "White tee: Do Not Disturb" },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <img src="/images/banner-shirts.jpg" alt="Five caveman tees in black, brown and white" />
        <div className="hero-text">
          <h1>Small Print</h1>
          <p>Caveman humor for everyday life. Five tees, one attitude.</p>
        </div>
      </section>

      <section className="grid" aria-label="Shirts">
        {products.map((p) => (
          <article className="card" key={p.name}>
            <img src={p.img} alt={p.alt} loading="lazy" />
            <div className="card-body">
              <h2>{p.name}</h2>
              <span className="meta">{p.color} tee</span>
              <span className="price">Price coming soon</span>
              <span className="btn" aria-disabled="true">Store opening soon</span>
            </div>
          </article>
        ))}
      </section>

      <footer>© {new Date().getFullYear()} Small Print. Shop not yet open.</footer>
    </main>
  );
}
