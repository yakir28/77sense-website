"use client";

import { useEffect } from "react";

// Page motion:
// - the header turns solid once the page scrolls past the top
// - [data-reveal] blocks rise and fade in once, the first time they come on screen;
//   [data-reveal="image"] opens with a soft curtain; children of [data-reveal-group] follow each other
// - [data-autoplay] videos play only while on screen
// Under prefers-reduced-motion everything is shown at once and videos stay on their poster.
export default function SiteMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const cleanups: Array<() => void> = [];

    const header = document.querySelector<HTMLElement>(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // back-to-top button: shows once the page has scrolled a little
    const backToTop = document.querySelector<HTMLElement>("[data-back-to-top]");
    if (backToTop) {
      const onScrollTop = () => backToTop.classList.toggle("is-shown", window.scrollY > 500);
      onScrollTop();
      window.addEventListener("scroll", onScrollTop, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScrollTop));
    }

    // phone gallery: the first photos show, the button opens the rest
    const more = document.querySelector<HTMLButtonElement>("[data-installs-more]");
    const grid = document.querySelector<HTMLElement>(".installs-grid");
    if (more && grid) {
      const onMore = () => {
        grid.classList.add("is-expanded");
        more.setAttribute("aria-expanded", "true");
        more.hidden = true;
      };
      more.addEventListener("click", onMore);
      cleanups.push(() => more.removeEventListener("click", onMore));
    }

    // phone hero bottle row: opens on the middle bottle, not at the edge
    const arc = document.querySelector<HTMLElement>(".bottle-arc");
    if (arc && window.matchMedia("(max-width: 900px)").matches) {
      const cards = Array.from(arc.querySelectorAll<HTMLElement>(".arc-card")).filter((c) => c.offsetParent !== null);
      const middle = cards[Math.floor(cards.length / 2)];
      if (middle) {
        const a = arc.getBoundingClientRect();
        const m = middle.getBoundingClientRect();
        arc.scrollLeft += m.left + m.width / 2 - (a.left + a.width / 2);
      }
    }

    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      group.querySelectorAll<HTMLElement>(":scope > [data-reveal]").forEach((child, i) => {
        child.style.setProperty("--reveal-delay", `${i * 110}ms`);
      });
    });

    if (reduced || !("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("is-in"));
    } else {
      root.classList.add("motion-ready");
      // a block inside a sideways slider is revealed together with its slider, so swiping never shows empty cards
      const sliderOf = (el: HTMLElement) => {
        let p = el.parentElement;
        while (p && p !== document.body) {
          const ox = getComputedStyle(p).overflowX;
          if (ox === "auto" || ox === "scroll") return p;
          p = p.parentElement;
        }
        return null;
      };
      const targets = new Map<Element, HTMLElement[]>();
      blocks.forEach((b) => {
        const key = sliderOf(b) ?? b;
        const list = targets.get(key);
        if (list) list.push(b);
        else targets.set(key, [b]);
      });
      const reveal = (key: Element) => {
        targets.get(key)?.forEach((b) => b.classList.add("is-in"));
        targets.delete(key);
      };
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            reveal(e.target);
            io.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      targets.forEach((_, key) => io.observe(key));
      // a fast flick can carry a block past the screen between two frames: anything already scrolled to is shown
      let ticking = false;
      const sweep = () => {
        ticking = false;
        const limit = window.innerHeight * 0.92;
        targets.forEach((_, key) => {
          if (key.getBoundingClientRect().top < limit) {
            reveal(key);
            io.unobserve(key);
          }
        });
      };
      const onSweep = () => {
        if (!ticking) {
          ticking = true;
          window.setTimeout(sweep, 60);
        }
      };
      window.addEventListener("scroll", onSweep, { passive: true });
      window.addEventListener("resize", onSweep);
      const safety = window.setTimeout(sweep, 1800);
      cleanups.push(() => {
        io.disconnect();
        window.clearTimeout(safety);
        window.removeEventListener("scroll", onSweep);
        window.removeEventListener("resize", onSweep);
      });
    }

    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
    if (!reduced && videos.length && "IntersectionObserver" in window) {
      const vio = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          }
        },
        { threshold: 0.25 },
      );
      videos.forEach((v) => vio.observe(v));
      cleanups.push(() => vio.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
