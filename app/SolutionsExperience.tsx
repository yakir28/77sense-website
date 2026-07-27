"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

const solutions = [
  {
    number: "01",
    title: "בנייני משרדים ולובי",
    english: "BUILDINGS & LOBBIES",
    text: "רושם ראשון מדויק ועקבי בכל כניסה לבניין.",
    headline: "החוויה של הבניין מתחילה כבר בדלת.",
    description:
      "אנחנו יוצרים ללובי חתימת ריח קבועה שמקבלת את פני העובדים, הדיירים והאורחים ומחזקת את תחושת האיכות של הנכס.",
    points: [
      "התאמת ניחוח לאופי הבניין ולקהל המבקרים",
      "פיזור אחיד גם בחללים גדולים ובעלי תנועה",
      "מילוי, תחזוקה ובקרה חודשית ללא התעסקות",
    ],
    accent: "#dce8df",
  },
  {
    number: "02",
    title: "חברות ומשרדים",
    english: "COMPANIES & OFFICES",
    text: "סביבת עבודה נעימה שמשדרת איכות לעובדים ולאורחים.",
    headline: "סביבת עבודה שמרגישים בה את המותג.",
    description:
      "חתימת ריח מדויקת מוסיפה למשרד שכבה שקטה של אופי — כזו שמחברת בין העיצוב, התרבות הארגונית והחוויה היומיומית.",
    points: [
      "ניחוח שמתאים לזהות ולסגנון של החברה",
      "עוצמה מאוזנת לחללי עבודה וחדרי ישיבות",
      "חוויה עקבית לעובדים, ללקוחות ולאורחים",
    ],
    accent: "#dce6ec",
  },
  {
    number: "03",
    title: "חברות ניהול",
    english: "PROPERTY MANAGEMENT",
    text: "פתרון אחיד, מתופעל ושקט למספר נכסים בפריסה ארצית.",
    headline: "סטנדרט אחד של חוויה, בכל הנכסים.",
    description:
      "אנחנו מנהלים עבורכם את מערך הבישום מקצה לקצה — מההתאמה הראשונית ועד השירות השוטף בכל אתר.",
    points: [
      "פתרון מותאם למספר נכסים ומיקומים",
      "שפה אחידה עם התאמות לכל סוג חלל",
      "שירות מתוזמן, בקרה ותחזוקה בפריסה ארצית",
    ],
    accent: "#eadfce",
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
            key={solution.number}
            type="button"
            ref={(element) => {
              triggerRefs.current[index] = element;
            }}
            onClick={() => open(index)}
            style={{ "--card-accent": solution.accent } as CSSProperties}
            aria-label={`לפרטים על פתרון עבור ${solution.title}`}
          >
            <span>{solution.number}</span>
            <span className="audience-card-copy">
              <strong>{solution.title}</strong>
              <small>{solution.text}</small>
            </span>
            <span className="card-arrow" aria-hidden="true">↙</span>
            <span className="audience-card-action">לגלות את הפתרון</span>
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
            <span className="solution-modal-index">
              {activeSolution.number}
            </span>
            <span className="solution-modal-ring solution-modal-ring-one" />
            <span className="solution-modal-ring solution-modal-ring-two" />
            <span className="solution-modal-signature">77sense</span>
          </div>

          <div className="solution-modal-content">
            <div className="solution-modal-topline">
              <span>{activeSolution.english}</span>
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
              <p>{activeSolution.number} · פתרון מותאם</p>
              <h2 id="solution-dialog-title">{activeSolution.headline}</h2>
              <p className="solution-modal-description">
                {activeSolution.description}
              </p>

              <ol className="solution-benefits">
                {activeSolution.points.map((point, index) => (
                  <li key={point}>
                    <span>0{index + 1}</span>
                    {point}
                  </li>
                ))}
              </ol>

              <a href="#contact" className="solution-modal-cta" onClick={close}>
                לתיאום התאמה לחלל
                <span aria-hidden="true">←</span>
              </a>
            </div>

            <div className="solution-modal-navigation">
              <button type="button" onClick={() => move(-1)}>
                <span aria-hidden="true">→</span>
                הקודם
              </button>
              <span>{String(activeIndex + 1).padStart(2, "0")} / 03</span>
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
