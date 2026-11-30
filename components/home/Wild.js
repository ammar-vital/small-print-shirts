import Image from "next/image";
import { site } from "@/lib/site";

const ITEMS = [
  { src: "/stories/me-at-3-am.webp", alt: "Me At 3 AM tee worn at night", label: "Me At 3 AM", kind: "tall" },
  { src: "/images/lifestyle-02.jpg", alt: "Monday Again? tee being worn", label: "Monday Again?", kind: "photo" },
  { src: "/stories/i-said-one-bite.webp", alt: "I Said One Bite tee being worn", label: "I Said One Bite", kind: "tall" },
  { src: "/images/lifestyle-05.jpg", alt: "Do Not Disturb tee being worn", label: "Do Not Disturb", kind: "photo" },
  { src: "/stories/this-is-fine.webp", alt: "This Is Fine tee being worn", label: "This Is Fine", kind: "tall" },
];

export default function Wild() {
  return (
    <section className="wild">
      <div className="wrap">
        <div className="wild__head" data-reveal>
          <h2>Seen in the wild</h2>
          <p>
            The caveman, wearing his own shirts. New drops land on{" "}
            <a className="link" href={site.social.facebook} target="_blank" rel="noopener noreferrer">our Facebook page</a> first.
          </p>
        </div>
        <div className="wild__row" data-reveal>
          {ITEMS.map((it) => (
            <figure key={it.src} className={`wild__item wild__item--${it.kind}`} style={{ margin: 0 }}>
              <Image src={it.src} alt={it.alt} fill sizes="(max-width: 52rem) 60vw, 20vw" style={{ objectFit: "cover" }} />
              <figcaption>{it.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
