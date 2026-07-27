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
    let emissionTimer = 0;
    let lastScrollY = window.scrollY;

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

    const handleScroll = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);

      const rect = stage.getBoundingClientRect();
      const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;
      const scrollDelta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;

      if (isVisible && scrollDelta > 0) {
        stage.classList.add("is-emitting");
        stage.style.setProperty(
          "--air-strength",
          `${Math.min(1, .58 + scrollDelta / 42)}`,
        );
        window.clearTimeout(emissionTimer);
        emissionTimer = window.setTimeout(() => {
          stage.classList.remove("is-emitting");
        }, 260);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", update);
      revealObserver.disconnect();
      window.clearTimeout(emissionTimer);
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
          <div className="product-device-float">
            <img
              src="/images/product/device-cutout.png"
              alt="מפיץ הריח 77sense בצבעי לבן ושחור"
            />
            <div className="product-airflow" aria-hidden="true">
              <div className="product-airflow-core" />
              {Array.from({ length: 9 }, (_, index) => (
                <span key={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        <span>77sense · scent system</span>
        <span className="airflow-caption">
          <span>scroll to activate</span>
          <span>airflow active</span>
        </span>
      </figcaption>
    </figure>
  );
}
