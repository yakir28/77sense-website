"use client";

import { useEffect, useRef, useState } from "react";

const scents = [
  {
    code: "77/01",
    hebrew: "בראשית",
    english: "BERESHIT",
    image: "/images/scents/bereshit.png",
    headline: "נקי ורגוע.",
    story:
      "ריח נקי ונעים שמרגישים מהרגע שנכנסים. מתאים כמעט לכל מקום.",
    character: ["נקי", "רגוע", "אלגנטי"],
    spaces: "לובי ומשרדים",
  },
  {
    code: "77/02",
    hebrew: "כרמים",
    english: "KERAMIM",
    image: "/images/scents/keramim.png",
    headline: "חם ונעים.",
    story:
      "ריח חמים ועוטף שנותן הרגשה של אירוח, בלי להיות כבד.",
    character: ["חם", "עמוק", "מזמין"],
    spaces: "חדרי ישיבות ומלונות",
  },
  {
    code: "77/03",
    hebrew: "בלאק יסמין",
    english: "BLACK JASMINE",
    image: "/images/scents/black-jasmine.png",
    headline: "פרחוני ויוקרתי.",
    story:
      "ריח פרחוני עם נוכחות. אנשים שמים לב אליו וזוכרים אותו.",
    character: ["פרחוני", "חושני", "יוקרתי"],
    spaces: "בוטיקים ואולמות אירועים",
  },
  {
    code: "77/04",
    hebrew: "רויאל ביץ׳",
    english: "ROYAL BEACH",
    image: "/images/scents/royal-beach.png",
    headline: "רענן וקליל.",
    story:
      "ריח רענן ואוורירי, כמו בלובי של מלון טוב.",
    character: ["רענן", "אוורירי", "בהיר"],
    spaces: "מלונות, ספא ומשרדים פתוחים",
  },
  {
    code: "77/05",
    hebrew: "ויקטוריה סיקרט",
    english: "VICTORIA'S SECRET",
    image: "/images/scents/victorias-secret.png",
    // Draft copy: confirm the scent's character and best-fit spaces with the business.
    headline: "מתוק ונשי.",
    story:
      "ריח רך ומפנק שמרגיש כמו בוטיק יוקרתי.",
    character: ["מתוק", "נשי", "מפנק"],
    spaces: "חנויות, סלונים וקליניקות",
  },
  {
    code: "77/06",
    hebrew: "Factory 54",
    english: "FACTORY 54",
    image: "/images/scents/factory-54.png",
    // Draft copy: confirm the scent's character and best-fit spaces with the business.
    headline: "אופנתי ויוקרתי.",
    story:
      "ריח עם סטייל, כמו בכניסה לחנות אופנה יוקרתית.",
    character: ["אופנתי", "נקי", "יוקרתי"],
    spaces: "חנויות אופנה, בוטיקים ולובאים",
  },
  {
    code: "77/07",
    hebrew: "אדידס",
    english: "ADIDAS",
    image: "/images/scents/adidas.png",
    // Draft copy: confirm the scent's character and best-fit spaces with the business.
    headline: "ספורטיבי ורענן.",
    story:
      "ריח נקי ומלא אנרגיה, שמרגיש כמו חנות ספורט חדשה.",
    character: ["ספורטיבי", "רענן", "אנרגטי"],
    spaces: "חדרי כושר, חנויות ומשרדים",
  },
  {
    code: "77/08",
    hebrew: "מלון פאטל",
    english: "HOTEL PATEL",
    image: "/images/scents/hotel-patel.png",
    // Draft copy: confirm the scent's character and best-fit spaces with the business.
    headline: "אירוח של מלון בוטיק.",
    story:
      "ריח מלון חמים ומזמין, שגורם לאורחים להרגיש שהגיעו למקום טוב.",
    character: ["מזמין", "חמים", "אלגנטי"],
    spaces: "מלונות, לובאים וחדרי המתנה",
  },
];

export default function ScentExperience() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousIndexRef = useRef<number | null>(null);

  const externalTriggerRef = useRef<HTMLElement | null>(null);

  const close = () => {
    const previousIndex = previousIndexRef.current;
    const external = externalTriggerRef.current;
    externalTriggerRef.current = null;
    setActiveIndex(null);
    window.setTimeout(() => {
      if (external) external.focus({ preventScroll: true });
      else if (previousIndex !== null) triggerRefs.current[previousIndex]?.focus();
    }, 0);
  };

  // bottles elsewhere on the page (the hero) open the same popup: <button data-open-scent="royal-beach">
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>("[data-open-scent]");
      if (!trigger) return;
      const index = scents.findIndex((scent) => scent.image.endsWith(`/${trigger.dataset.openScent}.png`));
      if (index < 0) return;
      event.preventDefault();
      externalTriggerRef.current = trigger;
      previousIndexRef.current = index;
      setActiveIndex(index);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const show = (index: number) => {
    previousIndexRef.current = index;
    setActiveIndex(index);
  };

  const move = (direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + scents.length) % scents.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(1);
      if (event.key === "ArrowRight") move(-1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const activeScent = activeIndex === null ? null : scents[activeIndex];

  // the scent row is a slider: the arrows move it one card at a time (RTL: "next" goes left)
  const gridRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const slideTargetRef = useRef<number | null>(null);
  const slideTimerRef = useRef<number | undefined>(undefined);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const update = () => {
      const max = grid.scrollWidth - grid.clientWidth;
      const pos = Math.abs(grid.scrollLeft);
      setEdges({ start: pos < 4, end: pos > max - 4 });
    };
    update();
    grid.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      grid.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const slide = (direction: 1 | -1) => {
    const grid = gridRef.current;
    const card = grid?.querySelector<HTMLElement>(".scent-card");
    if (!grid || !card) return;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const stepWidth = card.offsetWidth + gap;
    const max = grid.scrollWidth - grid.clientWidth;
    // count from the card the row is on (or heading to), so quick clicks add up instead of cutting each other off
    const from = Math.round((slideTargetRef.current ?? Math.abs(grid.scrollLeft)) / stepWidth);
    const target = Math.min(max, Math.max(0, (from + direction) * stepWidth));
    slideTargetRef.current = target;
    window.clearTimeout(slideTimerRef.current);
    slideTimerRef.current = window.setTimeout(() => (slideTargetRef.current = null), 700);
    grid.scrollTo({ left: -target, behavior: "smooth" });
  };

  return (
    <>
      <div className="scent-slider-nav">
        <button type="button" className="scent-slider-btn" onClick={() => slide(-1)} disabled={edges.start} aria-label="הריחות הקודמים">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <button type="button" className="scent-slider-btn" onClick={() => slide(1)} disabled={edges.end} aria-label="הריחות הבאים">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
      </div>
      <div className="scent-grid" ref={gridRef}>
        {scents.map((scent, index) => (
          <button
            className="scent-card"
            key={scent.code}
            type="button"
            ref={(element) => {
              triggerRefs.current[index] = element;
            }}
            onClick={() => show(index)}
            aria-label={`לגלות את הריח ${scent.hebrew}`}
          >
            <span className="scent-image">
              <img src={scent.image} alt={`בקבוק שמן ריח ${scent.hebrew} של 77sense`} loading="lazy" />
              <span className="scent-overlay">
                <strong>{scent.hebrew}</strong>
                <small>{scent.character.join(" · ")}</small>
              </span>
              <span className="scent-open" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M17 7 7 17M7 8v9h9" /></svg>
              </span>
            </span>
          </button>
        ))}
      </div>

      {activeScent && activeIndex !== null && (
        <div
          className="scent-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scent-dialog-title"
        >
          <div className="scent-modal-image">
            <img src={activeScent.image} alt={`שמן ריח ${activeScent.hebrew} של 77sense`} />
          </div>

          <div className="scent-modal-content">
            <div className="scent-modal-topline">
              <button
                ref={closeButtonRef}
                className="scent-modal-close"
                type="button"
                onClick={close}
                aria-label="סגירת חלון הריח"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="scent-modal-copy">
              <h2 id="scent-dialog-title">{activeScent.hebrew}</h2>
              <h3>{activeScent.headline}</h3>
              <p className="scent-modal-story">{activeScent.story}</p>

              <div className="scent-facts">
                <div>
                  <span>אופי</span>
                  <p>{activeScent.character.join(" · ")}</p>
                </div>
                <div>
                  <span>מתאים ל</span>
                  <p>{activeScent.spaces}</p>
                </div>
              </div>

              <a href="#contact" className="scent-modal-cta" onClick={close}>
                אני רוצה את {activeScent.hebrew}
                <span aria-hidden="true">←</span>
              </a>
            </div>

            <div className="scent-modal-navigation">
              <button type="button" onClick={() => move(-1)}>
                <span aria-hidden="true">→</span>
                הקודם
              </button>
              <button type="button" onClick={() => move(1)}>
                הבא
                <span aria-hidden="true">←</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
