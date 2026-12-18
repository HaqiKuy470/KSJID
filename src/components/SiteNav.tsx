"use client";

import { usePathname } from "next/navigation";
import { MAIL, MAIN_ACTION, PAGES } from "./site-shared";

/* Plain links (full page loads): each page loads only its own heavy parts, and the kit scripts mount fresh. */
export function SiteNav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#isi">
          Lewati ke isi
        </a>
        <a className="nav__logo" href="/" aria-current={path === "/" ? "page" : undefined}>
          KSJID
        </a>
        <nav className="nav__links" aria-label="Utama">
          {PAGES.map((p) => (
            <div className="nav__item" key={p.href}>
              <a className="nav__link" href={p.href} aria-current={path === p.href ? "page" : undefined}>
                {p.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={MAIL}>
            {MAIN_ACTION}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

