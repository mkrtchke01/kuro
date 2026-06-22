"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";

/**
 * Accessible scroll-snap carousel. Renders pre-built children as slides.
 * No external library -> tiny JS footprint. Keyboard + drag + arrows + dots.
 */
export default function Carousel({ title, eyebrow, cta, children, slideWidth = "min(440px, 82vw)" }) {
  const viewport = useRef(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const count = Array.isArray(children) ? children.length : 1;

  const update = useCallback(() => {
    const el = viewport.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setAtStart(scrollLeft <= 2);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 2);
    const slide = el.firstElementChild;
    const step = slide ? slide.getBoundingClientRect().width + 20 : clientWidth;
    setActive(Math.round(scrollLeft / step));
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByDir = (dir) => {
    const el = viewport.current;
    if (!el) return;
    const slide = el.firstElementChild;
    const step = slide ? slide.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const goTo = (i) => {
    const el = viewport.current;
    if (!el) return;
    const slide = el.firstElementChild;
    const step = slide ? slide.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollTo({ left: i * step, behavior: "smooth" });
  };

  return (
    <div className="carousel">
      {(title || cta) && (
        <div className="carousel__head">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="mb-0">{title}</h2>}
          </div>
          <div className="carousel__controls">
            {cta && (
              <Link href={cta.href} className="link-arrow" style={{ marginRight: 8 }}>
                {cta.label} <Icon name="arrow" width={16} height={16} />
              </Link>
            )}
            <button className="carousel__arrow" onClick={() => scrollByDir(-1)} disabled={atStart} aria-label="Назад">
              <Icon name="arrowLeft" />
            </button>
            <button className="carousel__arrow" onClick={() => scrollByDir(1)} disabled={atEnd} aria-label="Вперёд">
              <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      <div
        className="carousel__viewport"
        ref={viewport}
        role="region"
        aria-label={title || "Карусель"}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollByDir(1);
          if (e.key === "ArrowLeft") scrollByDir(-1);
        }}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div className="carousel__slide" style={{ width: slideWidth }} key={i}>
                {child}
              </div>
            ))
          : <div className="carousel__slide" style={{ width: slideWidth }}>{children}</div>}
      </div>

      {count > 1 && (
        <div className="carousel__dots" role="tablist" aria-label="Слайды">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              className={`carousel__dot ${i === active ? "active" : ""}`}
              aria-label={`Слайд ${i + 1}`}
              aria-selected={i === active}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
