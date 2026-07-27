"use client";

import { useEffect, useRef } from "react";

export default function DeviceParallax() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame = 0;

    const update = () => {
      const rect = stage.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const centerDistance =
        (rect.top + rect.height / 2 - viewportHeight / 2) /
        ((viewportHeight + rect.height) / 2);
      const progress = Math.max(-1, Math.min(1, centerDistance));

      stage.style.setProperty("--device-y", `${progress * -58}px`);
      stage.style.setProperty("--device-tilt-x", `${progress * 3.2}deg`);
      stage.style.setProperty("--device-tilt-y", `${progress * -1.4}deg`);
      stage.style.setProperty("--halo-y", `${progress * 82}px`);
      stage.style.setProperty("--orbit-y", `${progress * -37}px`);
      stage.style.setProperty("--mark-y", `${progress * 115}px`);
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
        <img
          src="/images/product/device-cutout.png"
          alt="מפיץ הריח 77sense בצבעי לבן ושחור"
        />
      </div>
      <figcaption>
        <span>77sense · scent system</span>
        <span>scroll to discover</span>
      </figcaption>
    </figure>
  );
}
