"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  const labels = ["Product photo", "Worn"];
  return (
    <div>
      <div className="gallery__main">
        <Image
          src={images[active]}
          alt={`${name}: ${labels[active] || "photo"}`}
          fill
          priority
          sizes="(max-width: 52rem) 100vw, 55vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="gallery__thumbs">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className="gallery__thumb"
            aria-pressed={i === active}
            aria-label={`Show ${labels[i] || `photo ${i + 1}`}`}
            onClick={() => setActive(i)}
          >
            <Image src={src} alt="" fill sizes="80px" style={{ objectFit: "cover" }} />
          </button>
        ))}
      </div>
    </div>
  );
}
