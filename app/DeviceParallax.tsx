"use client";

import { useEffect, useRef } from "react";

export default function DeviceParallax() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stage.classList.add("is-visible");
          revealObserver.disconnect();
        }
      },
      { threshold: 0.24 },
    );
    revealObserver.observe(stage);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.classList.add("is-visible");
      return () => revealObserver.disconnect();
    }

    let animationFrame = 0;

    const update = () => {
      const rect = stage.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const centerDistance =
        (rect.top + rect.height / 2 - viewportHeight / 2) /
        ((viewportHeight + rect.height) / 2);
      const progress = Math.max(-1, Math.min(1, centerDistance));

      stage.style.setProperty("--device-y", `${progress * -125}px`);
      stage.style.setProperty("--device-tilt-x", `${progress * 6.5}deg`);
      stage.style.setProperty("--device-tilt-y", `${progress * -3}deg`);
      stage.style.setProperty("--halo-y", `${progress * 145}px`);
      stage.style.setProperty("--orbit-y", `${progress * -68}px`);
      stage.style.setProperty("--mark-y", `${progress * 190}px`);
      stage.style.setProperty(
        "--progress-width",
        `${Math.max(0, Math.min(100, (1 - progress) * 50))}%`,
      );
      animationFrame = 0;
    };

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      revealObserver.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <figure className="product-parallax" ref={stageRef}>
      <div className="product-parallax-atmosphere" aria-hidden="true">
        <span className="product-parallax-mark">77</span>
        <span className="product-parallax-orbit" />
      </div>
      <div className="product-device-layer">
        <div className="product-device-reveal">
          <img
            src="/images/product/device-cutout.png"
            alt="מפיץ הריח 77sense בצבעי לבן ושחור"
          />
        </div>
      </div>
      <figcaption>
        <span>77sense · scent system</span>
        <span>scroll to discover</span>
      </figcaption>
    </figure>
  );
}
