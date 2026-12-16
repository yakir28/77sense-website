"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

const solutions = [
  {
    number: "01",
    title: "בניינים ולובאים",
    english: "BUILDINGS & LOBBIES",
    text: "ריח טוב שמקבל את כולם בכניסה לבניין.",
    headline: "הבניין מריח טוב כבר מהכניסה.",
    description:
      "אנחנו שמים בלובי מכשיר ריח, כך שכל מי שנכנס, דיירים, עובדים ואורחים, מרגיש שהבניין מטופל ואיכותי.",
    points: [
      "בוחרים ריח שמתאים לבניין",
      "מגיע לכל הלובי, גם כשהוא גדול",
      "ממלאים ובודקים כל חודש, אתם לא עושים כלום",
    ],
    accent: "#dce8df",
    image: "tlv-lobby",
    alt: "לובי משרדים בתל אביב עם יחידת קיר של 77sense",
  },
  {
    number: "02",
    title: "משרדים",
    english: "COMPANIES & OFFICES",
    text: "משרד נעים יותר לעובדים וללקוחות.",
    headline: "משרד שנעים להיכנס אליו.",
    description:
      "ריח טוב במשרד הופך את היום לנעים יותר, ונותן ללקוחות הרגשה טובה כבר מהרגע שהם נכנסים.",
    points: [
      "ריח שמתאים לסגנון של החברה",
      "לא חזק מדי, נעים גם אחרי יום שלם",
      "אותו ריח טוב בכל יום",
    ],
    accent: "#dce6ec",
    image: "herzliya-office",
    alt: "משרד הייטק בהרצליה עם יחידת קיר של 77sense",
  },
  {
    number: "03",
    title: "חברות ניהול נכסים",
    english: "PROPERTY MANAGEMENT",
    text: "ריח טוב בכל הבניינים שלכם, בלי להתעסק.",
    headline: "כל הבניינים שלכם מריחים טוב.",
    description:
      "יש לכם כמה בניינים? אנחנו מטפלים בכולם: מתקינים, ממלאים ובודקים, בכל מקום בארץ.",
    points: [
      "מתאים לכמה בניינים בכמה ערים",
      "אותו ריח בכולם, או ריח אחר לכל אחד",
      "ביקור קבוע בכל בניין, כל חודש",
    ],
    accent: "#eadfce",
    image: "ramat-gan-lobby",
    alt: "לובי בניין מגורים ברמת גן עם יחידת קיר של 77sense",
  },
];

export default function SolutionsExperience() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousIndexRef = useRef<number | null>(null);

  const open = (index: number) => {
    previousIndexRef.current = index;
    setActiveIndex(index);
  };

  const close = () => {
    const previousIndex = previousIndexRef.current;
    setActiveIndex(null);
    window.setTimeout(() => {
      if (previousIndex !== null) triggerRefs.current[previousIndex]?.focus();
    }, 0);
  };

  const move = (direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + solutions.length) % solutions.length;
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

  const activeSolution =
    activeIndex === null ? null : solutions[activeIndex];

  return (
    <>
      <div className="audience-grid">
        {solutions.map((solution, index) => (
          <button
            className="audience-card"
            data-reveal
            key={solution.number}
            type="button"
            ref={(element) => {
              triggerRefs.current[index] = element;
            }}
            onClick={() => open(index)}
            style={{ "--card-accent": solution.accent } as CSSProperties}
            aria-label={`לפרטים על פתרון עבור ${solution.title}`}
          >
            <span className="audience-card-photo" aria-hidden="true">
              <img
                src={`/images/web/${solution.image}-800.webp`}
                alt=""
                loading="lazy"
              />
            </span>
            <span className="audience-card-copy">
              <strong>{solution.title}</strong>
              <small>{solution.text}</small>
            </span>
            <span className="card-arrow" aria-hidden="true" />
          </button>
        ))}
      </div>

      {activeSolution && activeIndex !== null && (
        <div
          className="solution-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-dialog-title"
          style={
            { "--solution-accent": activeSolution.accent } as CSSProperties
          }
        >
          <div className="solution-modal-art" aria-hidden="true">
            <img
              className="solution-modal-photo"
              src={`/images/web/${activeSolution.image}.webp`}
              alt=""
            />
          </div>

          <div className="solution-modal-content">
            <div className="solution-modal-topline">
              <button
                ref={closeButtonRef}
                type="button"
                className="solution-modal-close"
                onClick={close}
                aria-label="סגירת חלון הפתרון"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="solution-modal-copy">
              <h2 id="solution-dialog-title">{activeSolution.headline}</h2>
              <p className="solution-modal-description">
                {activeSolution.description}
              </p>

              <ol className="solution-benefits">
                {activeSolution.points.map((point, index) => (
                  <li key={point}>
                    {point}
                  </li>
                ))}
              </ol>

              <a href="#contact" className="solution-modal-cta" onClick={close}>
                קבלו הצעת מחיר
                <span aria-hidden="true">←</span>
              </a>
            </div>

            <div className="solution-modal-navigation">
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
