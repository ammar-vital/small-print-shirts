import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const display = Unbounded({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-unbounded" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-manrope" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Caveman humor tees`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} | Caveman humor tees`,
    description: site.description,
    images: ["/images/banner-shirts.jpg"],
    type: "website",
  },
};

export const viewport = { themeColor: "#0b0e14" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
        </CartProvider>
      </body>
    </html>
  );
}
