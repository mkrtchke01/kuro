"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, studio } from "@/lib/data";
import FeedbackButton from "./FeedbackButton";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand" aria-label={`${studio.name} — на главную`}>
          <span className="brand__mark">{studio.name}</span>
          <span className="brand__sub">{studio.tagline}</span>
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__cta">
          <FeedbackButton className="btn">Обсудить проект</FeedbackButton>
          <button
            className={`burger ${open ? "open" : ""}`}
            aria-label="Меню"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>

      <div className={`mobile-nav ${open ? "open" : ""}`}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""}>
            {item.label}
          </Link>
        ))}
        <div className="mt-4">
          <FeedbackButton className="btn btn--clay" style={{ width: "100%" }}>Обсудить проект</FeedbackButton>
        </div>
      </div>
    </>
  );
}
