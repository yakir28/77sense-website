import ScentExperience from "./ScentExperience";
import DeviceParallax from "./DeviceParallax";
import SolutionsExperience from "./SolutionsExperience";
import type { CSSProperties, ReactNode } from "react";
import SiteMotion from "./SiteMotion";
import MobileNav from "./MobileNav";

type ArcCard =
  | { kind: "bottle"; key: string; name: string; code: string }
  | { kind: "info"; key: string; label: string; value: string; note: string };

const arcCards: ArcCard[] = [
  { kind: "bottle", key: "urban-pulse", name: "אורבן פולס", code: "77/05" },
  { kind: "bottle", key: "royal-beach", name: "רויאל ביץ׳", code: "77/04" },
  { kind: "bottle", key: "black-jasmine", name: "בלאק יסמין", code: "77/03" },
  { kind: "bottle", key: "keramim", name: "כרמים", code: "77/02" },
  { kind: "bottle", key: "bereshit", name: "בראשית", code: "77/01" },
];

// invented placeholder names, not real companies
const clientLogos: { name: string; mark: ReactNode }[] = [
  { name: "Novaro", mark: <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.4" /> },
  { name: "Halden Towers", mark: <path d="M5 20V8l7-4 7 4v12M9 20v-6h6v6" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { name: "Orlo Offices", mark: <path d="M4 12a8 8 0 0 1 16 0M8 12a4 4 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="2.2" /> },
  { name: "Atrium Nine", mark: <path d="M12 3 21 20H3z" fill="none" stroke="currentColor" strokeWidth="2" /> },
  { name: "Kestra Group", mark: <path d="M4 4h7v7H4zM13 13h7v7h-7z" fill="currentColor" /> },
  { name: "Velora Living", mark: <path d="M4 5l8 14 8-14" fill="none" stroke="currentColor" strokeWidth="2.4" /> },
  { name: "Lumea", mark: <path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" /> },
];

// shape sets the tile size in the mosaic: wide = 2x2, tall = 1x2, base = 1x1
const installs: { src: string; alt: string; shape: "wide" | "tall" | "base" }[] = [
  { src: "jaffa-hotel", alt: "מכשיר ריח על דלפק קבלה של מלון בוטיק ביפו", shape: "wide" },
  { src: "hotel-wood-slats", alt: "מכשיר קיר על קיר עץ בלובי של מלון", shape: "tall" },
  { src: "tech-office-black", alt: "מכשיר קיר ליד המטבחון במשרד הייטק", shape: "tall" },
  { src: "building-hallway-orchids", alt: "מכשיר קיר במסדרון של בניין מגורים", shape: "base" },
  { src: "herzliya-office", alt: "מכשיר קיר במשרד הייטק בהרצליה פיתוח", shape: "base" },
  { src: "dizengoff-boutique", alt: "מכשיר ריח על מדף בחנות בגדים בדיזנגוף", shape: "base" },
  { src: "boutique-black", alt: "מכשיר קיר בחנות בגדים ליד המראה", shape: "base" },
  { src: "spa-reception", alt: "מכשיר קיר מאחורי דלפק הקבלה בספא", shape: "tall" },
  { src: "bar-entrance", alt: "מכשיר קיר מעל דלת הכניסה לבר", shape: "base" },
  { src: "restaurant-host-stand", alt: "מכשיר ריח בכניסה למסעדה", shape: "wide" },
  { src: "gym-white", alt: "מכשיר קיר בכניסה לחדר כושר", shape: "base" },
  { src: "office-reception", alt: "מכשיר ריח על דלפק קבלה במשרד", shape: "base" },
  { src: "hotel-lobby-black", alt: "מכשיר קיר בלובי של מלון ליד פינת הישיבה", shape: "base" },
  { src: "restaurant-black", alt: "מכשיר קיר בכניסה למסעדה ליד הקולבים", shape: "tall" },
  { src: "clinic-white", alt: "מכשיר קיר בחדר המתנה של מרפאה", shape: "base" },
  { src: "restaurant-restroom", alt: "מכשיר קיר במסדרון השירותים של מסעדה", shape: "base" },
  { src: "show-apartment", alt: "מכשיר ריח בדירה לדוגמה", shape: "base" },
  { src: "building-lobby-white", alt: "מכשיר קיר בלובי בניין מגורים ליד המעליות", shape: "base" },
  { src: "hotel-reception-floor", alt: "מכשיר רצפה ליד דלפק הקבלה של מלון", shape: "wide" },
  { src: "office-restroom", alt: "מכשיר קיר במבואת השירותים בבניין משרדים", shape: "base" },
  { src: "gym-corridor", alt: "מכשיר קיר במסדרון של סטודיו כושר", shape: "base" },
  { src: "meeting-room-floor", alt: "מכשיר רצפה בפינת חדר ישיבות", shape: "base" },
  { src: "office-entrance", alt: "מכשיר קיר בכניסה למשרד בתל אביב", shape: "base" },
];

const clips = [
  { src: "01-hook-hotel-lobby", label: "לובי" },
  { src: "08-hitech-office-wall", label: "משרד הייטק" },
  { src: "02-wall-unit-marble", label: "יחידת קיר" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="77sense עמוד הבית">
          <img
            className="brand-logo"
            src="/images/brand/77sense-logo-selected-transparent-trimmed.png"
            alt=""
          />
        </a>
        <nav aria-label="ניווט ראשי">
          <a href="#service">השירות</a>
          <a href="#product">המכשיר</a>
          <a href="#scents">הריחות</a>
          <a href="#solutions">למי זה מתאים</a>
        </nav>
        <a className="header-cta" href="#contact">
          הצעת מחיר
          <span className="cta-chip" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7" /></svg>
          </span>
        </a>
        <MobileNav />
      </header>

      <section className="hero hero-center" id="top">
        <div className="hero-frame">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">ריח טוב לעסק, בלי כאב ראש</p>
            <h1>
              נכנסים. מרגישים.
              <br />
              <em>זוכרים.</em>
            </h1>
            <p className="hero-description">
              אנחנו מתקינים אצלכם מכשיר ריח, ממלאים אותו כל חודש
              ודואגים שהמקום יריח טוב. למשרדים, לובאים וחנויות, בכל הארץ.
            </p>
            <div className="hero-actions">
              <a className="hero-pill hero-pill-ghost" href="#service">
                איך זה עובד
              </a>
              <a className="hero-pill hero-pill-gold" href="#contact">
                קבלו הצעת מחיר
                <span className="hero-pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7" /></svg>
                </span>
              </a>
            </div>
          </div>

          <div className="bottle-arc" aria-label="חמשת הניחוחות של 77sense">
            {arcCards.map((card, index) => {
              const offset = index - (arcCards.length - 1) / 2;
              const depth = Math.abs(offset);
              const style = {
                "--o": offset,
                "--o2": depth * depth,
                "--ry": `${offset * -16}deg`,
                "--s": `${1 - depth * 0.09}`,
                "--d": `${index * 90}ms`,
                "--bob": `${(index % 3) * -1.4}s`,
                zIndex: 10 - depth,
              } as CSSProperties;
              return card.kind === "bottle" ? (
                <figure className="arc-card arc-bottle" style={style} key={card.key}>
                  <div className="arc-card-inner">
                    <img src={`/images/web/bottles/${card.key}.webp`} alt={`בקבוק שמן הריח ${card.name}`} />
                    <figcaption>{card.name}</figcaption>
                  </div>
                </figure>
              ) : (
                <div className="arc-card arc-info" style={style} key={card.key}>
                  <div className="arc-card-inner">
                    <span className="arc-info-label">{card.label}</span>
                    <strong>{card.value}</strong>
                    <small>{card.note}</small>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="hero-facts">5 ריחות לבחירה · מילוי כל חודש · בכל הארץ</p>
        </div>
      </section>

      {/* Client logos: invented placeholder names, not real clients. Replace with real client logos (with their permission) before launch. */}
      <section className="logo-strip" aria-label="עסקים שעובדים איתנו">
        <p className="logo-strip-label">עסקים שכבר מריחים טוב</p>
        <div className="logo-marquee">
          <div className="logo-track">
            {[...clientLogos, ...clientLogos].map((logo, index) => (
              <span className="client-logo" key={`${logo.name}-${index}`} aria-hidden={index >= clientLogos.length}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{logo.mark}</svg>
                {logo.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="statement-text">
          <h2 data-reveal>
            המקום שלכם כבר נראה טוב.
            <br />
            <span>עכשיו הוא גם יריח טוב.</span>
          </h2>
          <p className="statement-copy" data-reveal>
            ריח זה הדבר הראשון שאנשים מרגישים כשהם נכנסים, ומה שהם זוכרים
            אחר כך. אנחנו בוחרים איתכם ריח שמתאים למקום, ומטפלים בו כל חודש.
          </p>
        </div>
        <div className="statement-clips" data-reveal-group>
          {clips.map((clip) => (
            <figure className="clip" key={clip.src} data-reveal>
              <video
                muted
                loop
                playsInline
                preload="none"
                poster={`/video/${clip.src}.jpg`}
                data-autoplay
                aria-label={`77sense ב${clip.label}`}
              >
                <source src={`/video/${clip.src}.mp4`} type="video/mp4" />
              </video>
            </figure>
          ))}
        </div>
      </section>

      <section className="service" id="service">
        <div className="service-visual" data-reveal="image">
          <img
            src="/images/product/device-operating.png"
            alt="מפיץ הריח 77sense בפעולה"
          />
                  </div>
        <div className="service-content">
          <h2 data-reveal>ריח טוב, כל חודש מחדש.</h2>
          <p data-reveal>
            אנחנו מביאים את המכשיר, מתקינים אותו ומגיעים כל חודש למלא אותו
            ולבדוק שהכול עובד. אתם רק נהנים מהריח.
          </p>
          <ul data-reveal-group>
            <li data-reveal>מכשיר ריח מקצועי בהשכרה</li>
            <li data-reveal>עוזרים לבחור ריח וכמה חזק הוא יהיה</li>
            <li data-reveal>מילוי ובדיקה כל חודש</li>
            <li data-reveal>מגיעים לכל הארץ</li>
          </ul>
        </div>
      </section>

      <section className="product-gallery" id="product">
        <div className="section-heading gallery-heading" data-reveal>
          <div>
            <h2>מכשיר יפה.<br />משתלב בכל מקום.</h2>
          </div>
        </div>
        <DeviceParallax />
      </section>

      <section className="solutions" id="solutions">
        <div className="section-heading" data-reveal>
          <div>
            <h2>לכל מקום<br />שאנשים נכנסים אליו.</h2>
          </div>
        </div>
        <SolutionsExperience />
      </section>

      {/* AI-generated stand-ins (Higgsfield). Replace with real photos from real installations before launch. */}
      <section className="installs" id="installs">
        <div className="section-heading" data-reveal>
          <div>
            <h2>איפה כבר<br />מריח טוב.</h2>
          </div>
        </div>
        <div className="installs-grid" data-reveal-group>
          {installs.map((shot) => (
            <figure className={`install-tile install-${shot.shape}`} key={shot.src} data-reveal>
              <img src={`/images/web/installs/${shot.src}.webp?v=4`} alt={shot.alt} loading="lazy" />
            </figure>
          ))}
        </div>
        <button type="button" className="installs-more" data-installs-more aria-expanded="false">
          לכל התמונות
        </button>
      </section>

      <section className="scent-collection" id="scents">
        <div className="scent-gallery-intro" data-reveal>
          <h2>חמישה ריחות.<br />בוחרים אחד.</h2>
        </div>
        <ScentExperience />
        <div className="collection-cta" data-reveal>
          <p>לא בטוחים איזה ריח לבחור?</p>
          <a href="#contact" className="primary-button dark-button">
            נעזור לכם לבחור
            <span aria-hidden="true">←</span>
          </a>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-intro">
          <h2 data-reveal>רוצים שהמקום שלכם יריח טוב?</h2>
          <p data-reveal>השאירו שם וטלפון, ונחזור אליכם עם הצעת מחיר.</p>
        </div>
        {/* Form sending is not wired yet: connect it to the business inbox or CRM before launch. */}
        <form className="lead-form lead-form-min" data-reveal>
          <label className="line-field">
            <span>שם</span>
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label className="line-field">
            <span>טלפון</span>
            <input type="tel" name="phone" autoComplete="tel" inputMode="tel" dir="ltr" pattern="[0-9+\-\s]{9,}" required />
          </label>
          <label className="line-field">
            <span>סוג העסק</span>
            <select name="space" defaultValue="" required>
              <option value="" disabled>בחרו</option>
              <option>משרד</option>
              <option>בניין או לובי</option>
              <option>חנות</option>
              <option>אחר</option>
            </select>
          </label>
          <button type="submit">
            שלחו
            <span aria-hidden="true">←</span>
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} 77sense. כל הזכויות שמורות.</p>
        <a href="/privacy">מדיניות פרטיות</a>
      </footer>
      <a className="back-to-top" href="#top" aria-label="חזרה לראש העמוד" data-back-to-top>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>
      <SiteMotion />
    </main>
  );
}
