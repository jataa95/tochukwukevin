"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "#works", label: "Works" },
  { href: "#process", label: "Process" },
  { href: "#commissions", label: "Commissions" },
  { href: "#about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__bar wrap">
        <a href="#top" className="nav__mark" onClick={() => setOpen(false)} aria-label={`${site.name}, back to top`}>
          <span className="nav__initials" aria-hidden>
            TK
          </span>
          <span className="nav__name">{site.name}</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#commissions" className="btn btn--light nav__cta">
          <span>Commission a portrait</span>
          <i className="btn__arrow" aria-hidden>→</i>
        </a>
        <button className="nav__toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden />
          <span aria-hidden />
        </button>
      </div>
      <div id="mobile-menu" className="nav__sheet" inert={!open} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${80 + i * 50}ms` }}>
              <span className="nav__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={site.instagram} target="_blank" rel="noreferrer" className="nav__ig">
          {site.handle} ↗
        </a>
      </div>
    </header>
  );
}
