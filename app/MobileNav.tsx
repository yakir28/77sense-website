"use client";

import { useEffect, useRef, useState } from "react";

// Phone menu: a button in the header that opens a full-screen panel with the page links.
// Hidden above 900px, where the regular header links show.
const links = [
  { href: "#service", label: "השירות" },
  { href: "#product", label: "המכשיר" },
  { href: "#solutions", label: "למי זה מתאים" },
  { href: "#installs", label: "איך זה נראה" },
  { href: "#scents", label: "הריחות" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("menu-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => {
      document.body.style.overflow = original;
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      buttonRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`menu-button${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label="תפריט">
          {links.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${80 + i * 50}ms` }}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="mobile-menu-cta" href="#contact" onClick={() => setOpen(false)}>
          קבלו הצעת מחיר
          <span className="cta-chip" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7" /></svg>
          </span>
        </a>
      </div>
    </>
  );
}
