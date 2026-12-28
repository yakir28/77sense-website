import type { Metadata } from "next";
import { SITE_ORIGIN } from "../site";
import OfferPopup from "../OfferPopup";

const path = "/bisum-lemisradim";
const title = "בישום למשרדים – מכשיר ריח ושירות חודשי | 77sense";
const description =
  "בישום למשרדים: מכשיר ריח מקצועי בהשכרה, עזרה בבחירת ריח ועוצמה, מילוי ובדיקה כל חודש. לקבלה, לחדרי ישיבות ולאופן ספייס, בכל הארץ.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "he_IL",
    siteName: "77sense",
    url: `${SITE_ORIGIN}${path}`,
    images: [
      {
        url: `${SITE_ORIGIN}/images/seo/office-herzliya.webp`,
        width: 800,
        height: 540,
        alt: "מכשיר ריח של 77sense על קיר במשרד הייטק",
      },
    ],
  },
};

const faqs = [
  {
    q: "הריח לא יפריע לעובדים?",
    a: "המטרה היא ריח עדין שמרגישים כשנכנסים, לא ריח שעומד באוויר כל היום. בוחרים יחד את העוצמה ואת מיקום המכשיר, ואם מישהו בצוות רגיש לריחות, מרחיקים את המכשיר מעמדות העבודה ומורידים עוצמה.",
  },
  {
    q: "צריך לקנות את המכשיר?",
    a: "לא. המכשיר מגיע בהשכרה, ואנחנו מתקינים אותו ומטפלים בו לאורך כל התקופה.",
  },
  {
    q: "מי ממלא את המכשיר ומטפל בו?",
    a: "אנחנו. מגיעים כל חודש, ממלאים את הריח, בודקים שהמכשיר עובד ומנקים את המסננים. אתם לא צריכים לזכור כלום.",
  },
  {
    q: "כמה מכשירים צריך למשרד?",
    a: "זה תלוי בגודל ובחלוקה של החלל. משרד קטן מסתפק לרוב במכשיר אחד ליד הכניסה, ובמשרד גדול כדאי לחשוב גם על חדרי הישיבות ועל המסדרונות. נעזור לכם לתכנן לפי המקום.",
  },
  {
    q: "אתם מגיעים גם מחוץ לתל אביב?",
    a: "כן. מתקינים ונותנים שירות בכל הארץ.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "77sense", item: `${SITE_ORIGIN}/` },
    { "@type": "ListItem", position: 2, name: "בישום למשרדים", item: `${SITE_ORIGIN}${path}` },
  ],
};

export default function OfficeScentingPage() {
  return (
    <div className="seo-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqJsonLd, breadcrumbJsonLd]) }}
      />
      <header className="seo-header">
        <a href="/" aria-label="77sense עמוד הבית">
          <img
            className="seo-logo"
            src="/images/brand/77sense-logo-selected-transparent-trimmed.png"
            alt="77sense"
            width={1405}
            height={273}
          />
        </a>
        <a className="seo-header-cta" href="/#contact">
          הצעת מחיר
        </a>
      </header>

      <main className="seo-article">
        <nav className="seo-breadcrumb" aria-label="מיקום באתר">
          <a href="/">עמוד הבית</a>
          <span aria-hidden="true">/</span>
          <span>בישום למשרדים</span>
        </nav>

        <h1>בישום למשרדים: ריח נעים וקבוע, בלי לחשוב עליו</h1>
        <p className="seo-lead">
          משרד מסודר ומעוצב הוא רק חצי מהרושם. החצי השני מגיע באוויר: מה מרגישים
          כשנכנסים לקבלה, בחדר הישיבות לפני פגישה חשובה, או במסדרון ליד המטבחון.
          בעמוד הזה ריכזנו את מה שכדאי לדעת לפני שמבשמים משרד, ואיך זה עובד אצלנו.
        </p>

        <figure className="seo-figure">
          <img
            src="/images/seo/office-herzliya.webp"
            alt="מכשיר ריח של 77sense מותקן על קיר במשרד הייטק בהרצליה פיתוח"
            width={800}
            height={540}
          />
        </figure>

        <h2>למה לבשם משרד?</h2>
        <p>
          ריח הוא הדבר הראשון שאנשים קולטים כשהם נכנסים לחלל, עוד לפני שהם שמים לב
          לרהיטים או לתאורה. ריח קשור באופן ישיר לזיכרון ולרגש, ולכן לקוח שנכנס
          למשרד שמריח נקי ונעים זוכר את המקום אחרת. גם לעובדים זה משנה: משרד שמריח
          טוב מרגיש מטופל, וזה מורגש לאורך כל היום.
        </p>
        <p>
          בנוסף, ריח קבוע ומוכר הופך עם הזמן לחלק מהזהות של העסק, בדיוק כמו הלוגו
          או צבעי המשרד. אנשים מתחילים לקשר אותו אליכם.
        </p>

        <h2>איפה במשרד ממקמים מכשיר ריח?</h2>
        <p>לא צריך לבשם כל פינה. ברוב המשרדים שלושה אזורים עושים את רוב העבודה:</p>
        <ul>
          <li>
            <strong>הכניסה ודלפק הקבלה.</strong> כאן נוצר הרושם הראשון, ולכן זה המקום
            הראשון שכדאי לטפל בו.
          </li>
          <li>
            <strong>חדרי ישיבות.</strong> חדר סגור שאנשים יושבים בו זמן ארוך, ולפעמים
            עם לקוחות. ריח עדין עושה אותו נעים יותר.
          </li>
          <li>
            <strong>מסדרונות, מטבחון ושירותים.</strong> האזורים המשותפים שבהם ריחות לא
            רצויים מצטברים במהלך היום.
          </li>
        </ul>
        <p>
          המכשיר יכול לעמוד על הרצפה, להיתלות על הקיר או לעמוד על דלפק, לפי מה שמתאים
          לחלל ולעיצוב שלו.
        </p>

        <figure className="seo-figure seo-figure-pair">
          <img
            src="/images/seo/office-reception.webp"
            alt="מכשיר ריח על דלפק הקבלה של משרד"
            width={1100}
            height={829}
            loading="lazy"
          />
          <img
            src="/images/seo/office-meeting-room.webp"
            alt="מכשיר ריח עומד בפינת חדר ישיבות"
            width={830}
            height={1100}
            loading="lazy"
          />
        </figure>

        <h2>איזה ריח מתאים למשרד?</h2>
        <p>
          ריח למשרד צריך להיות נוכח אבל לא דומיננטי. כדאי להתחיל מהשאלה איך אתם רוצים
          שאנשים ירגישו כשהם נכנסים: רגועים, ערניים, או מתקבלים בחום. כמה כיוונים
          מתוך הקולקציה שלנו:
        </p>
        <ul>
          <li>
            <strong>77/01 בראשית</strong> – נקי, רגוע ואלגנטי. מתאים במיוחד לקבלה
            וללובי של המשרד.
          </li>
          <li>
            <strong>77/02 כרמים</strong> – חם, עמוק ומזמין. מתאים לחדרי ישיבות
            ולקומת הנהלה.
          </li>
          <li>
            <strong>77/04 רויאל ביץ׳</strong> – רענן, אוורירי ובהיר. מתאים לאופן ספייס.
          </li>
          <li>
            <strong>77/05 אורבן פולס</strong> – מודרני, אנרגטי וחד. מתאים לחללי עבודה
            עם הרבה תנועה.
          </li>
        </ul>
        <p>
          בדרך כלל עדיף לבחור ריח אחד שמלווה את כל המשרד, כדי שיהפוך לחתימה מוכרת.
          את כל הריחות אפשר לראות ב<a href="/#scents">קולקציית הריחות</a>, ואם קשה
          להחליט, נעזור לכם לבחור.
        </p>

        <h2>כמה חזק צריך להיות הריח?</h2>
        <p>
          פחות ממה שנדמה. ריח טוב במשרד מורגש כשנכנסים לחדר, ואחרי כמה דקות כמעט לא
          שמים לב אליו. ריח חזק מדי מעייף, במיוחד בחלל שאנשים יושבים בו שעות. לכן
          את העוצמה מתאימים לגודל החדר, לגובה התקרה ולכמות האנשים. אם יש בצוות מישהו
          שרגיש לריחות, מרחיקים את המכשיר מעמדות העבודה ומורידים עוצמה.
        </p>

        <h2>מכשיר מקצועי, ספריי או מפיץ ביתי?</h2>
        <p>
          ספריי נותן ריח חזק לכמה דקות ואז נעלם, ומישהו צריך לזכור להשתמש בו כל יום.
          מפיץ ביתי בנוי לחדר קטן ומתקשה למלא קבלה או אופן ספייס, וגם אותו צריך
          למלא ולנקות. מכשיר מקצועי מפזר את הריח באופן אחיד בחלל גדול, וכשהוא מגיע
          עם שירות חודשי, אף אחד במשרד לא צריך לטפל בו.
        </p>

        <h2>איך זה עובד עם 77sense</h2>
        <ol>
          <li>מדברים איתנו על המשרד: גודל, חלוקה ומה חשוב לכם.</li>
          <li>בוחרים יחד ריח וכמה חזק הוא יהיה.</li>
          <li>מביאים את המכשיר ומתקינים אותו. המכשיר בהשכרה.</li>
          <li>מגיעים כל חודש: ממלאים, בודקים שהכול עובד ומנקים את המסננים.</li>
        </ol>
        <p>
          אנחנו עובדים עם משרדים, לובאים, מלונות וחנויות בכל הארץ. אפשר לראות{" "}
          <a href="/#installs">איך המכשיר נראה בחללים שונים</a> בעמוד הבית.
        </p>

        <section className="seo-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">שאלות נפוצות</h2>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <section className="seo-cta">
          <h2>רוצים שהמשרד שלכם יריח טוב?</h2>
          <p>השאירו שם וטלפון, ונחזור אליכם עם הצעת מחיר.</p>
          <a className="seo-cta-button" href="/#contact">
            לקבלת הצעת מחיר
            <span aria-hidden="true">←</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} 77sense. כל הזכויות שמורות.</p>
        <a href="/">עמוד הבית</a>
        <a href="/privacy">מדיניות פרטיות</a>
      </footer>
      <OfferPopup />
    </div>
  );
}
