"use client";
import { useState } from "react";

/**
 * Lazy, layout-stable image with a blur-up reveal.
 * - loading="lazy" + decoding="async": offscreen images never block first paint,
 *   so the page stays fast no matter how many are on it.
 * - width/height (via aspect ratio) reserve space -> zero layout shift.
 * - fades in once decoded over a cheap blurred placeholder.
 */
export default function SmartImage({ src, alt = "", ratio = "4/3", priority = false, className = "", sizes }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={`simg ${loaded ? "is-loaded" : "is-loading"} ${className}`}
      style={{ aspectRatio: ratio, backgroundImage: "url(/img/blur.svg)", backgroundSize: "cover" }}
    >
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
