"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HOME_SECTIONS, SITE_NAME } from "@/lib/site";
import { POCS, pocHref } from "@/lib/pocs";

export default function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onPoc = pathname.startsWith("/poc");

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pocOpen, setPocOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const ddRef = useRef<HTMLLIElement>(null);

  // Border under the nav once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the home section currently in view.
  useEffect(() => {
    if (!isHome || !("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...HOME_SECTIONS.map((s) => s.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, [isHome]);

  // Close the POC dropdown on outside click or Escape.
  useEffect(() => {
    if (!pocOpen) return;
    const onDown = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setPocOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPocOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pocOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setPocOpen(false);
  };
  const hoverable = () => window.matchMedia("(hover: hover) and (min-width: 861px)").matches;

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`} aria-label="Main">
      <div className="wrap">
        <Link href="/" className="brand" onClick={closeAll}><i>PM</i>{SITE_NAME}</Link>
        <button
          className="menu-btn"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <ul id="menu" className={menuOpen ? "open" : undefined}>
          {HOME_SECTIONS.map((s) => (
            <li key={s.id}>
              <Link href={`/#${s.id}`} className={isHome && active === s.id ? "active" : undefined} onClick={closeAll}>
                {s.label}
              </Link>
            </li>
          ))}
          <li
            className={`dd${pocOpen ? " open" : ""}`}
            ref={ddRef}
            onMouseEnter={() => hoverable() && setPocOpen(true)}
            onMouseLeave={() => hoverable() && setPocOpen(false)}
          >
            <button
              type="button"
              className={`dd-btn${onPoc ? " active" : ""}`}
              aria-expanded={pocOpen}
              aria-controls="poc-menu"
              // On hover devices the menu is already open by the time the click lands, so keep it open.
              onClick={() => (hoverable() ? setPocOpen(true) : setPocOpen((o) => !o))}
            >
              POC
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            <div className="dd-menu" id="poc-menu" hidden={!pocOpen}>
              <div className="dd-head">Proof of concepts</div>
              {POCS.map((p) => (
                <Link
                  key={p.slug}
                  href={pocHref(p.slug)}
                  className={`dd-item${pathname === pocHref(p.slug) ? " current" : ""}`}
                  onClick={closeAll}
                >
                  <span className="dd-ico"><svg><use href={`#i-${p.icon}`} /></svg></span>
                  <span className="dd-text"><b>{p.name}</b><small>{p.tagline}</small></span>
                  <em className="dd-status">{p.status}</em>
                </Link>
              ))}
              <Link href="/poc" className="dd-all" onClick={closeAll}>View all POCs &rarr;</Link>
            </div>
          </li>
          <li><Link href="/#contact" className="nav-cta" onClick={closeAll}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
