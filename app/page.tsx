const audiences = [
  {
    number: "01",
    title: "בנייני משרדים ולובי",
    text: "רושם ראשון מדויק ועקבי בכל כניסה לבניין.",
  },
  {
    number: "02",
    title: "חברות ומשרדים",
    text: "סביבת עבודה נעימה שמשדרת איכות לעובדים ולאורחים.",
  },
  {
    number: "03",
    title: "חברות ניהול",
    text: "פתרון אחיד, מתופעל ושקט למספר נכסים בפריסה ארצית.",
  },
];

const steps = [
  ["אפיון החלל", "מבינים את גודל החלל, התנועה בו והאווירה שתרצו ליצור."],
  ["התאמת ניחוח", "בוחרים יחד את משפחת הריח שמתאימה לזהות המקום."],
  ["התקנה מקצועית", "מתקינים ומכוונים את המערכת לפיזור מדויק ואחיד."],
  ["שירות חודשי", "אנחנו מגיעים, ממלאים, מתחזקים ודואגים שהכול יעבוד."],
];

const scents = [
  {
    code: "77/01",
    hebrew: "בראשית",
    english: "BERESHIT",
    image: "/images/scents/bereshit.png",
  },
  {
    code: "77/02",
    hebrew: "כרמים",
    english: "KERAMIM",
    image: "/images/scents/keramim.png",
  },
  {
    code: "77/03",
    hebrew: "בלאק יסמין",
    english: "BLACK JASMINE",
    image: "/images/scents/black-jasmine.png",
  },
  {
    code: "77/04",
    hebrew: "רויאל ביץ׳",
    english: "ROYAL BEACH",
    image: "/images/scents/royal-beach.png",
  },
  {
    code: "77/05",
    hebrew: "אורבן פולס",
    english: "URBAN PULSE",
    image: "/images/scents/urban-pulse.png",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="77sense עמוד הבית">
          <span className="brand-number">77</span>
          <span className="brand-word">SENSE</span>
        </a>
        <nav aria-label="ניווט ראשי">
          <a href="#service">השירות</a>
          <a href="#product">המכשיר</a>
          <a href="#scents">הריחות</a>
          <a href="#solutions">פתרונות</a>
        </nav>
        <a className="header-cta" href="#contact">
          לתיאום ייעוץ
          <span aria-hidden="true">↙</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p className="eyebrow">פתרונות בישום מקצועיים לעסקים</p>
          <h1>
            נכנסים.
            <br />
            מרגישים.
            <br />
            <em>זוכרים.</em>
          </h1>
          <p className="hero-description">
            חוויית ריח יוקרתית למשרדים, בניינים וחללים מסחריים.
            מערכת מתקדמת ושירות חודשי מלא בכל הארץ.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#contact">
              הזמינו התאמה לחלל
              <span aria-hidden="true">←</span>
            </a>
            <a className="text-link" href="#service">
              גלו את השירות
            </a>
          </div>
        </div>
        <div className="hero-index">
          <span>SCENT AS A SERVICE</span>
          <span>ISRAEL · 2026</span>
        </div>
      </section>

      <section className="statement">
        <p className="section-label">החוויה מתחילה לפני המילים</p>
        <h2>
          לחלל שלכם כבר יש עיצוב.
          <br />
          <span>אנחנו נותנים לו תחושה.</span>
        </h2>
        <p className="statement-copy">
          ריח הוא אחד הדברים הראשונים שמרגישים והאחרונים ששוכחים.
          77sense יוצרת עבור העסק שלכם חתימת ריח מדויקת — ומנהלת אותה
          עבורכם לאורך כל הדרך.
        </p>
      </section>

      <section className="service" id="service">
        <div className="service-visual">
          <img
            src="/images/product/device-operating.png"
            alt="מפיץ הריח 77sense בפעולה"
          />
          <span className="visual-caption">77sense · מערכת בישום מקצועית</span>
        </div>
        <div className="service-content">
          <p className="section-label">שירות מלא. אפס התעסקות.</p>
          <h2>ריח מדויק, חודש אחרי חודש.</h2>
          <p>
            אנחנו מתאימים את המערכת לחלל, מתקינים אותה ומגיעים באופן קבוע
            למילוי ולתחזוקה. אתם נהנים מחוויה עקבית; אנחנו דואגים לכל השאר.
          </p>
          <ul>
            <li><span>01</span> מערכת בישום מקצועית בהשכרה</li>
            <li><span>02</span> התאמת ניחוח ועוצמת פיזור</li>
            <li><span>03</span> מילוי ותחזוקה חודשית</li>
            <li><span>04</span> שירות בפריסה ארצית</li>
          </ul>
        </div>
      </section>

      <section className="product-gallery" id="product">
        <div className="section-heading gallery-heading">
          <div>
            <p className="section-label">המערכת</p>
            <h2>עיצוב נקי.<br />נוכחות שקטה.</h2>
          </div>
          <p>
            מערכת בישום שמתחברת לחלל בלי להתחרות בו. גוף לבן מדויק,
            פרטים שחורים ופיזור ניחוח שנשאר באוויר — לא בעין.
          </p>
        </div>
        <div className="product-mosaic">
          <figure className="product-shot product-shot-wide">
            <img src="/images/product/black-studio.png" alt="מפיץ 77sense על רקע שחור" />
            <figcaption><span>01</span> חתימת העיצוב של 77sense</figcaption>
          </figure>
          <figure className="product-shot product-shot-tall">
            <img src="/images/product/white-architectural.png" alt="מפיץ 77sense בסטודיו לבן" />
            <figcaption><span>02</span> לבן. שחור. מדויק.</figcaption>
          </figure>
          <figure className="product-shot">
            <img src="/images/product/outlet-detail.png" alt="תקריב פיית הפיזור של 77sense" />
            <figcaption><span>03</span> פיזור עדין ואחיד</figcaption>
          </figure>
          <figure className="product-shot">
            <img src="/images/product/black-white-signature.png" alt="מפיץ 77sense בשפת שחור לבן" />
            <figcaption><span>04</span> נוצר להשתלב בכל חלל</figcaption>
          </figure>
        </div>
      </section>

      <section className="solutions" id="solutions">
        <div className="section-heading">
          <div>
            <p className="section-label">מותאם למקום שלכם</p>
            <h2>פתרונות לחללים<br />שחושבים בגדול.</h2>
          </div>
          <p>
            מתאימים את סוג המכשיר, מיקום ההתקנה, עוצמת הפיזור והניחוח
            לאופי החלל ולכמות האנשים שעוברים בו.
          </p>
        </div>
        <div className="audience-grid">
          {audiences.map((audience) => (
            <article key={audience.number}>
              <span>{audience.number}</span>
              <div>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
              </div>
              <span className="card-arrow" aria-hidden="true">↙</span>
            </article>
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="process-title">
          <p className="section-label">פשוט להתחיל</p>
          <h2>אנחנו מטפלים<br />בכל פרט.</h2>
        </div>
        <div className="steps">
          {steps.map(([title, text], index) => (
            <article key={title}>
              <span className="step-number">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="scent-collection" id="scents">
        <div className="collection-hero">
          <img
            src="/images/scents/full-collection.png"
            alt="קולקציית חמשת שמני הריח של 77sense"
          />
          <div className="collection-overlay">
            <p className="section-label">THE 77 COLLECTION</p>
            <h2>חמש חתימות ריח.<br />תחושה אחת מדויקת.</h2>
            <p>
              שמני ריח מקצועיים בבקבוקי 500 מ״ל, שנבחרו כדי להתאים
              לחללים, זמנים ואופי שונים.
            </p>
          </div>
        </div>
        <div className="scent-grid">
          {scents.map((scent) => (
            <article className="scent-card" key={scent.code}>
              <div className="scent-image">
                <img src={scent.image} alt={`שמן ריח ${scent.hebrew} של 77sense`} />
              </div>
              <div className="scent-meta">
                <span>{scent.code}</span>
                <div>
                  <h3>{scent.hebrew}</h3>
                  <p>{scent.english}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="collection-cta">
          <p>לא בטוחים איזה ריח מתאים לחלל שלכם?</p>
          <a href="#contact" className="primary-button dark-button">
            בואו נמצא את החתימה שלכם
            <span aria-hidden="true">←</span>
          </a>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-intro">
          <p className="section-label">בואו נתחיל</p>
          <h2>איזו תחושה אתם רוצים ליצור?</h2>
          <p>
            השאירו פרטים ונחזור אליכם להתאמה ראשונית של המערכת והניחוח לחלל.
          </p>
        </div>
        <form>
          <label>
            <span>שם מלא</span>
            <input type="text" name="name" autoComplete="name" placeholder="הקלידו שם" required />
          </label>
          <label>
            <span>שם החברה</span>
            <input type="text" name="company" autoComplete="organization" placeholder="שם החברה או הבניין" required />
          </label>
          <label>
            <span>טלפון</span>
            <input type="tel" name="phone" autoComplete="tel" placeholder="050-0000000" required />
          </label>
          <label>
            <span>סוג החלל</span>
            <select name="space" defaultValue="">
              <option value="" disabled>בחרו סוג חלל</option>
              <option>משרד או חברה</option>
              <option>בניין ולובי</option>
              <option>מספר נכסים</option>
              <option>חלל מסחרי</option>
              <option>אחר</option>
            </select>
          </label>
          <button type="submit">
            תיאום ייעוץ ראשוני
            <span aria-hidden="true">←</span>
          </button>
          <small>שליחת הטופס אינה פעילה עדיין — נחבר אותה לפרטי העסק לפני ההשקה.</small>
        </form>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-number">77</span>
          <span className="brand-word">SENSE</span>
        </a>
        <p>פתרונות בישום מקצועיים לעסקים · שירות בפריסה ארצית</p>
        <a href="#top">חזרה למעלה ↑</a>
      </footer>
    </main>
  );
}
