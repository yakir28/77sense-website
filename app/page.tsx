import ScentExperience from "./ScentExperience";
import DeviceParallax from "./DeviceParallax";
import SolutionsExperience from "./SolutionsExperience";
import type { CSSProperties, ReactNode } from "react";
import SiteMotion from "./SiteMotion";
import MobileNav from "./MobileNav";
import InstallsGallery, { type InstallShot } from "./InstallsGallery";
import ContactSection from "./ContactSection";
import OfferPopup from "./OfferPopup";
import SiteFooter from "./SiteFooter";
import Testimonials, { type Testimonial } from "./Testimonials";
import type { Metadata } from "next";
import { SITE_ORIGIN } from "./site";

const homeTitle = "77sense | מערכות בישום וקולקציית ריחות";
const homeDescription =
  "מערכות בישום יוקרתיות למשרדים, בניינים ובתים, עם מגוון חתימות ריח ושירות חודשי מלא בכל הארץ.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    type: "website",
    locale: "he_IL",
    siteName: "77sense",
    url: `${SITE_ORIGIN}/`,
    images: [
      {
        url: `${SITE_ORIGIN}/og.png`,
        width: 1704,
        height: 908,
        alt: "77sense — נכנסים. מרגישים. זוכרים.",
      },
    ],
  },
};

// Only facts that appear on the site itself. No address, phone, ratings or reviews.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "77sense",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/images/brand/77sense-mark-selected.png`,
  description:
    "מערכות בישום לעסקים: מכשיר ריח בהשכרה, התקנה, מילוי ובדיקה כל חודש, למשרדים, לובאים, מלונות וחנויות בכל הארץ.",
  areaServed: { "@type": "Country", name: "Israel" },
};

type ArcCard =
  | { kind: "bottle"; key: string; name: string; code: string; desktopOnly?: boolean }
  | { kind: "info"; key: string; label: string; value: string; note: string };

// desktop shows all five; phones show the middle three
const arcCards: ArcCard[] = [
  { kind: "bottle", key: "bereshit", name: "בראשית", code: "77/01", desktopOnly: true },
  { kind: "bottle", key: "royal-beach", name: "רויאל ביץ׳", code: "77/04" },
  { kind: "bottle", key: "black-jasmine", name: "בלאק יסמין", code: "77/03" },
  { kind: "bottle", key: "victorias-secret", name: "ויקטוריה סיקרט", code: "77/05" },
  { kind: "bottle", key: "factory-54", name: "Factory 54", code: "77/06", desktopOnly: true },
];

// invented placeholder names, not real companies

// shape sets the tile size in the mosaic: wide = 2x2, tall = 1x2, base = 1x1
// Real customer reviews only, with their permission. The section stays hidden while this list is empty.
const testimonials: Testimonial[] = [];

const installs: InstallShot[] = [
  { src: "jaffa-hotel", alt: "מכשיר ריח על דלפק קבלה של מלון בוטיק", shape: "wide" },
  { src: "hotel-wood-slats", alt: "מכשיר קיר על קיר עץ בלובי של מלון", shape: "tall" },
  { src: "tech-office-black", alt: "מכשיר קיר ליד המטבחון במשרד הייטק", shape: "tall" },
  { src: "building-hallway-orchids", alt: "מכשיר קיר במסדרון של בניין מגורים", shape: "base" },
  { src: "herzliya-office", alt: "מכשיר קיר במשרד הייטק", shape: "base" },
  { src: "dizengoff-boutique", alt: "מכשיר ריח על מדף בחנות בגדים", shape: "base" },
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
  { src: "office-entrance", alt: "מכשיר קיר בכניסה למשרד", shape: "base" },
];

const clips = [
  { src: "01-hook-hotel-lobby", label: "לובי" },
  { src: "08-hitech-office-wall", label: "משרד הייטק" },
  { src: "02-wall-unit-marble", label: "יחידת קיר" },
];

export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="77sense עמוד הבית">
          <img
            className="brand-logo"
            src="/images/brand/77sense-logo-selected-transparent-trimmed.png"
            alt="77sense"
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

          <div className="bottle-arc" aria-label="הניחוחות של 77sense">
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
                <figure
                  className={`arc-card arc-bottle${card.desktopOnly ? " arc-desktop-only" : ""}`}
                  style={style}
                  key={card.key}
                >
                  <button
                    type="button"
                    className="arc-card-inner arc-open"
                    data-open-scent={card.key}
                    aria-label={`פרטים על הריח ${card.name}`}
                  >
                    <img src={`/images/web/bottles/${card.key}.webp`} alt="" />
                    <figcaption>{card.name}</figcaption>
                  </button>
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

          <p className="hero-facts">מגוון ריחות לבחירה · מילוי כל חודש · בכל הארץ</p>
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
        <div className="statement-clips" data-reveal-group tabIndex={0} role="group" aria-label="סרטונים של המכשיר">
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
            <li data-reveal>תחזוקה וניקוי מסננים כל חודש</li>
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
            <h2>ככה זה נראה<br />במקום שלכם.</h2>
            <p className="installs-note">התמונות להמחשה.</p>
          </div>
        </div>
        <InstallsGallery shots={installs} />
        <button type="button" className="installs-more" data-installs-more aria-expanded="false">
          לכל התמונות
        </button>
      </section>

      <Testimonials items={testimonials} />

      <section className="scent-collection" id="scents">
        <div className="scent-gallery-intro" data-reveal>
          <h2>מגוון ריחות.<br />בוחרים אחד.</h2>
        </div>
        <ScentExperience />
        <p className="scent-note">שמות של מותגים בשמות הריחות שייכים לבעליהם, ואין בהם כדי לרמוז על חסות או שיתוף פעולה.</p>
        <div className="collection-cta" data-reveal>
          <p>לא בטוחים איזה ריח לבחור?</p>
          <a href="#contact" className="primary-button dark-button">
            נעזור לכם לבחור
            <span aria-hidden="true">←</span>
          </a>
        </div>
      </section>

      <ContactSection />

      <SiteFooter>
        <a href="/bisum-lemisradim">בישום למשרדים</a>
        <a href="/bisum-lelobi">בישום לובי ובניינים</a>
      </SiteFooter>
      <a className="back-to-top" href="#top" aria-label="חזרה לראש העמוד" data-back-to-top>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>
      <a
        className="whatsapp-float"
        href="https://wa.link/2zedof"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="דברו איתנו בוואטסאפ"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.02 3C8.84 3 3 8.83 3 16c0 2.3.6 4.53 1.75 6.5L3 29l6.68-1.74A13 13 0 0 0 16.02 29C23.2 29 29 23.17 29 16S23.2 3 16.02 3Zm0 23.8c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.96 1.03 1.06-3.86-.27-.4A10.77 10.77 0 0 1 5.2 16c0-5.96 4.85-10.8 10.82-10.8 5.96 0 10.8 4.84 10.8 10.8 0 5.96-4.84 10.8-10.8 10.8Zm5.93-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71 0 1.6 1.17 3.15 1.33 3.36.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.37Z" />
        </svg>
        <span>דברו איתנו</span>
      </a>
      <SiteMotion />
      <OfferPopup />
    </main>
  );
}
