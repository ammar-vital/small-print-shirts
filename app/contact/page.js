import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1 className="page-title">Contact</h1>
        <p>Questions about an order, a misprint, or sizing? Send us a note and include your order number if you have one.</p>
        <p style={{ marginTop: "var(--space-lg)" }}>
          {site.contactEmail ? (
            <a className="link" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          ) : (
            <span className="hint">Our contact email will be listed here soon.</span>
          )}
        </p>
      </div>
    </div>
  );
}
