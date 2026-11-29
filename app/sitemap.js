import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap() {
  const pages = ["", "/shop", "/about", "/faq", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}` })),
  ];
}
