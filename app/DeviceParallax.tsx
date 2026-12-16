"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

// The device on scroll: the section pins for a moment while the device grows into place,
// turns to face you and starts to give off scent; three short notes appear beside it one by one.
const notes = [
  "מתקינים אותו בשבילכם",
  "ממלאים אותו כל חודש",
  "נראה טוב בכל מקום",
];

export default function DeviceParallax() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 1;
      stage.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="device-stage" ref={stageRef}>
      <div className="device-sticky">
        <figure className="device-figure">
          <div className="device-mist" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
          <img src="/images/product/device-cutout.png" alt="מכשיר הריח של 77sense, לבן עם מכסה שחור" />
          <span className="device-shadow" aria-hidden="true" />
        </figure>
        <ul className="device-notes">
          {notes.map((note, i) => (
            <li key={note} style={{ "--n": i } as CSSProperties}>
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
