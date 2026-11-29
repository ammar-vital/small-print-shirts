import Image from "next/image";
import Link from "next/link";
import FacebookIcon from "@/components/FacebookIcon";
import { about } from "@/lib/about";
import { site } from "@/lib/site";

export const metadata = { title: "About us", description: about.lead };

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero__img">
          <Image src="/images/banner-characters.webp" alt="The caveman in three of the shirts: Me At 3 AM, I Said One Bite and This Is Fine" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 20%" }} />
        </div>
        <div className="wrap">
          <h1>{about.title}</h1>
        </div>
      </section>

      <div className="wrap about">
        <p className="about__lead" data-reveal>{about.lead}</p>
        <div className="about__body" data-reveal>
          {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <div className="about__social">
            <a className="btn" href={site.social.facebook} target="_blank" rel="noopener noreferrer">
              <FacebookIcon /> Follow on Facebook
            </a>
            <Link href="/shop" className="btn btn--ghost">Shop the tees</Link>
          </div>
        </div>
      </div>
    </>
  );
}
