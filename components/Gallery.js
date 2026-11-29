"use client";

import Image from "next/image";
import { useState } from "react";
import ModelView from "@/components/ModelView";

export default function Gallery({ images, model, name }) {
  const labels = ["Product photo", "Worn", "Worn at night"];
  const views = [...images.map((src, i) => ({ type: "image", src, label: labels[i] || `Photo ${i + 1}` })), ...(model ? [{ type: "3d", src: model, label: "3D view" }] : [])];
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <div>
      <div className="gallery__main">
        {view.type === "image" ? (
          <Image src={view.src} alt={`${name}: ${view.label}`} fill priority sizes="(max-width: 52rem) 100vw, 55vw" style={{ objectFit: "cover" }} />
        ) : (
          <ModelView src={view.src} alt={`3D view of the ${name}`} eager />
        )}
      </div>
      <div className="gallery__thumbs">
        {views.map((v, i) => (
          <button key={v.src} type="button" className="gallery__thumb" aria-pressed={i === active} aria-label={`Show ${v.label}`} onClick={() => setActive(i)}>
            {v.type === "image" ? <Image src={v.src} alt="" fill sizes="72px" style={{ objectFit: "cover" }} /> : "3D"}
          </button>
        ))}
      </div>
    </div>
  );
}
