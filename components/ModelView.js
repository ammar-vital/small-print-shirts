"use client";

import { useEffect, useRef, useState } from "react";

// Loads Google's <model-viewer> only when the viewer scrolls into view,
// so the ~4.5 MB 3D files are never downloaded unless someone gets here.
export default function ModelView({ src, alt, eager = false }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(eager);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (visible) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    import("@google/model-viewer").then(() => !cancelled && setReady(true));
    return () => { cancelled = true; };
  }, [visible]);

  useEffect(() => setLoaded(false), [src]);

  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div ref={box} style={{ position: "absolute", inset: 0 }}>
      {!loaded && <div className="spin__loading">Loading 3D…</div>}
      {ready && (
        <model-viewer
          key={src}
          src={src}
          alt={alt}
          camera-controls=""
          touch-action="pan-y"
          {...(reduce ? {} : { "auto-rotate": "", "auto-rotate-delay": "0", "rotation-per-second": "24deg" })}
          interaction-prompt="none"
          shadow-intensity="1"
          exposure="1.05"
          environment-image="neutral"
          camera-orbit="90deg 82deg auto"
          onLoad={() => setLoaded(true)}
          ref={(el) => {
            if (el && !el.__spLoad) {
              el.__spLoad = true;
              el.addEventListener("load", () => setLoaded(true));
            }
          }}
        />
      )}
    </div>
  );
}
