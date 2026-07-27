"use client";

import { useEffect, useRef, useState } from "react";

const scents = [
  {
    code: "77/01",
    hebrew: "בראשית",
    english: "BERESHIT",
    image: "/images/scents/bereshit.png",
    headline: "התחלה שקטה. נוכחות נקייה.",
    story:
      "חתימת ריח שנועדה לפתוח את החלל בתחושה מאוזנת, נקייה ומדויקת — מהרגע הראשון שנכנסים.",
    character: ["נקי", "רגוע", "אלגנטי"],
    spaces: "לובי, משרדים וחללי אירוח",
  },
  {
    code: "77/02",
    hebrew: "כרמים",
    english: "KERAMIM",
    image: "/images/scents/keramim.png",
    headline: "עומק טבעי. חמימות מאופקת.",
    story:
      "ניחוח עם אופי עוטף ובוגר, שמעניק לחלל תחושת עומק ואירוח בלי להפוך לכבד.",
    character: ["חם", "עמוק", "מזמין"],
    spaces: "חדרי ישיבות, מלונות ומשרדי הנהלה",
  },
  {
    code: "77/03",
    hebrew: "בלאק יסמין",
    english: "BLACK JASMINE",
    image: "/images/scents/black-jasmine.png",
    headline: "פרחוני כהה. ביטחון שקט.",
    story:
      "חתימה דרמטית ומדויקת שיוצרת נוכחות ברורה, עם אלגנטיות שנשארת בזיכרון.",
    character: ["פרחוני", "חושני", "יוקרתי"],
    spaces: "לובי יוקרתי, בוטיקים וחללי אירועים",
  },
  {
    code: "77/04",
    hebrew: "רויאל ביץ׳",
    english: "ROYAL BEACH",
    image: "/images/scents/royal-beach.png",
    headline: "אור פתוח. רעננות יוקרתית.",
    story:
      "תחושה אוורירית ובהירה שמכניסה לחלל רוגע, מרחב ורעננות ברמה של מלון.",
    character: ["רענן", "אוורירי", "בהיר"],
    spaces: "מלונות, מתחמי ספא ומשרדים פתוחים",
  },
  {
    code: "77/05",
    hebrew: "אורבן פולס",
    english: "URBAN PULSE",
    image: "/images/scents/urban-pulse.png",
    headline: "קצב עירוני. אנרגיה מדויקת.",
    story:
      "ניחוח מודרני ובטוח שמוסיף לחלל אנרגיה נקייה, קצב ותחושת תנועה.",
    character: ["מודרני", "אנרגטי", "חד"],
    spaces: "חללי עבודה, מועדוני כושר ומתחמים מסחריים",
  },
];

export default function ScentExperience() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousIndexRef = useRef<number | null>(null);

  const close = () => {
    const previousIndex = previousIndexRef.current;
    setActiveIndex(null);
    window.setTimeout(() => {
      if (previousIndex !== null) triggerRefs.current[previousIndex]?.focus();
    }, 0);
  };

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

  return (
    <>
      <div className="scent-grid">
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
              <img src={scent.image} alt="" />
              <span className="scent-discover">
                לגלות את הריח
                <span
                  className="diagonal-arrow diagonal-arrow-small"
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="scent-meta">
              <span>{scent.code}</span>
              <span>
                <strong>{scent.hebrew}</strong>
                <small>{scent.english}</small>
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
            <span className="scent-modal-number" aria-hidden="true">
              {activeScent.code}
            </span>
          </div>

          <div className="scent-modal-content">
            <div className="scent-modal-topline">
              <span>77sense · scent signature</span>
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
              <p className="scent-modal-code">{activeScent.code}</p>
              <h2 id="scent-dialog-title">{activeScent.hebrew}</h2>
              <p className="scent-modal-english">{activeScent.english}</p>
              <h3>{activeScent.headline}</h3>
              <p className="scent-modal-story">{activeScent.story}</p>

              <div className="scent-facts">
                <div>
                  <span>אופי</span>
                  <p>{activeScent.character.join(" · ")}</p>
                </div>
                <div>
                  <span>מתאים במיוחד</span>
                  <p>{activeScent.spaces}</p>
                </div>
              </div>

              <a href="#contact" className="scent-modal-cta" onClick={close}>
                אני רוצה להריח את {activeScent.hebrew}
                <span aria-hidden="true">←</span>
              </a>
            </div>

            <div className="scent-modal-navigation">
              <button type="button" onClick={() => move(-1)}>
                <span aria-hidden="true">→</span>
                הקודם
              </button>
              <span>{String(activeIndex + 1).padStart(2, "0")} / 05</span>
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
