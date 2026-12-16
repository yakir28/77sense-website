"use client";

import { useEffect, useRef, useState } from "react";

export type InstallShot = { src: string; alt: string; shape: "wide" | "tall" | "base" };

const imageUrl = (src: string) => `/images/web/installs/${src}.webp?v=4`;

export default function InstallsGallery({ shots }: { shots: InstallShot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef<number | null>(null);
  const touchX = useRef<number | null>(null);

  const show = (index: number) => {
    lastOpened.current = index;
    setOpen(index);
  };
  const close = () => {
    const index = lastOpened.current;
    setOpen(null);
    window.setTimeout(() => {
      if (index !== null) tileRefs.current[index]?.focus();
    }, 0);
  };
  // the page is right-to-left: "next" sits on the left
  const step = (direction: 1 | -1) => {
    setOpen((current) => {
      if (current === null) return current;
      const next = (current + direction + shots.length) % shots.length;
      lastOpened.current = next;
      return next;
    });
  };

  useEffect(() => {
    if (open === null) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(1);
      if (event.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null]);

  const active = open === null ? null : shots[open];

  return (
    <>
      <div className="installs-grid" data-reveal-group>
        {shots.map((shot, index) => (
          <figure className={`install-tile install-${shot.shape}`} key={shot.src} data-reveal>
            <button
              type="button"
              className="install-open"
              ref={(element) => {
                tileRefs.current[index] = element;
              }}
              onClick={() => show(index)}
              aria-label={`הגדלת התמונה: ${shot.alt}`}
            >
              <img src={imageUrl(shot.src)} alt={shot.alt} loading="lazy" />
            </button>
          </figure>
        ))}
      </div>

      {active && open !== null && (
        <div
          className="install-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const delta = event.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(delta) > 50) step(delta > 0 ? 1 : -1);
          }}
        >
          <button type="button" className="lightbox-close" ref={closeRef} onClick={close} aria-label="סגירה">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <button type="button" className="lightbox-nav lightbox-prev" onClick={() => step(-1)} aria-label="התמונה הקודמת">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <img className="lightbox-image" key={active.src} src={imageUrl(active.src)} alt={active.alt} />
          <button type="button" className="lightbox-nav lightbox-next" onClick={() => step(1)} aria-label="התמונה הבאה">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
