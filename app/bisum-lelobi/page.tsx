import type { Metadata } from "next";
import { SITE_ORIGIN } from "../site";
import SiteFooter from "../SiteFooter";

const path = "/bisum-lelobi";
const title = "בישום לובי ובנייני מגורים – מכשיר ריח ושירות | 77sense";
const description =
  "בישום לובי בבניין מגורים או משרדים: איפה למקם את מכשיר הריח, איך בוחרים ריח שמתאים לדיירים ומה כדאי לוועד הבית לבדוק. התקנה ומילוי חודשי בכל הארץ.";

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
        url: `${SITE_ORIGIN}/images/seo/lobby-residential.webp`,
        width: 800,
        height: 540,
        alt: "מכשיר ריח של 77sense על קיר בלובי של בניין מגורים",
      },
    ],
  },
};

const faqs = [
  {
    q: "מה עושים אם יש דייר שרגיש לריחות?",
    a: "מספרים לנו לפני ההתקנה. ריחות יכולים להפריע לאנשים עם אלרגיה, אסתמה או רגישות לריח, ולכן כדאי לשאול את הדיירים מראש. לפי התשובות מחליטים יחד על מיקום רחוק יותר, על עוצמה נמוכה, או שלא לבשם את האזור הזה.",
  },
  {
    q: "הריח ייכנס לדירות?",
    a: "המטרה היא שהריח יישאר בלובי. ממקמים את המכשיר רחוק מדלתות של דירות, מתחילים בעוצמה נמוכה, ואם דיירים בקומת הכניסה מרגישים אותו בבית, מורידים עוצמה או מזיזים את המכשיר.",
  },
  {
    q: "מי בוועד הבית צריך לטפל במכשיר?",
    a: "אף אחד. אנחנו מגיעים כל חודש, ממלאים את הריח, בודקים שהמכשיר עובד ומנקים את המסננים. מספיק איש קשר אחד שיתאם איתנו כניסה לבניין.",
  },
  {
    q: "הבניין צריך לקנות את המכשיר?",
    a: "לא. המכשיר בהשכרה, ואנחנו מתקינים אותו ומטפלים בו לאורך כל התקופה.",
  },
  {
    q: "אנחנו חברת ניהול עם כמה בניינים. אפשר לטפל בכולם יחד?",
    a: "כן. אפשר לבחור אותו ריח לכל הבניינים או ריח אחר לכל אחד, ואנחנו מגיעים לכל בניין פעם בחודש, בכל הארץ.",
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
    { "@type": "ListItem", position: 2, name: "בישום לובי", item: `${SITE_ORIGIN}${path}` },
  ],
};

export default function LobbyScentingPage() {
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

      <main className="seo-article" id="main">
        <nav className="seo-breadcrumb" aria-label="מיקום באתר">
          <a href="/">עמוד הבית</a>
          <span aria-hidden="true">/</span>
          <span>בישום לובי</span>
        </nav>

        <h1>בישום לובי: בניין שנעים להיכנס אליו</h1>
        <p className="seo-lead">
          הלובי הוא המקום היחיד בבניין שכולם עוברים בו: דיירים, אורחים, שליחים ומי
          שבא לראות דירה. בעמוד הזה ריכזנו מה חשוב לדעת לפני שמכניסים ריח ללובי
          משותף, ובמיוחד איך עושים את זה בלי להפריע לאף אחד.
        </p>

        <figure className="seo-figure">
          <img
            src="/images/seo/lobby-residential.webp"
            alt="מכשיר ריח של 77sense על קיר אבן בלובי של בניין מגורים"
            width={800}
            height={540}
          />
          <figcaption>התמונות בעמוד להמחשה.</figcaption>
        </figure>

        <h2>למה קשה לשמור על ריח טוב בלובי?</h2>
        <p>
          לובי הוא חלל לא פשוט. הדלת נפתחת ונסגרת כל היום, התקרה לרוב גבוהה, והאוויר
          זז בין הכניסה, המעליות וחדר המדרגות. לכן ריח שמרססים בבוקר נעלם מהר,
          וריחות אחרים נכנסים במקומו: בישול, חניון, או חדר האשפה.
        </p>
        <p>
          בגלל זה כדאי להתחיל דווקא מהמקור. אם יש ריח קבוע של ביוב, רטיבות או אשפה,
          קודם מטפלים בו עם איש המקצוע המתאים. בישום לא מחליף ניקיון, אוורור או תיקון.
          הוא השלב שבא אחריהם, ונותן ללובי נקי ריח קבוע ונעים.
        </p>

        <h2>איפה בלובי ממקמים את מכשיר הריח?</h2>
        <p>המיקום משפיע לפחות כמו הריח עצמו. אלה הכללים שמתאימים לרוב הבניינים:</p>
        <ul>
          <li>
            <strong>קרוב למסלול ההליכה.</strong> בין דלת הכניסה למעליות, כדי שמרגישים את
            הריח בזמן שעוברים.
          </li>
          <li>
            <strong>לא צמוד לדלת הראשית.</strong> ליד דלת שנפתחת כל הזמן, חלק גדול מהריח
            יוצא החוצה.
          </li>
          <li>
            <strong>רחוק מדלתות של דירות.</strong> בבניינים עם דירות בקומת הכניסה זה
            הדבר הראשון שבודקים.
          </li>
          <li>
            <strong>לא ליד פינת ישיבה או עמדת שומר.</strong> מי שיושב שעות במקום אחד
            צריך פחות ריח ממי שרק עובר.
          </li>
        </ul>
        <p>
          בלובי של בניין מגורים נוח לתלות את המכשיר על הקיר, כך שהוא לא תופס מקום
          ולא מפריע לעגלות ולמשלוחים. אפשר גם להעמיד אותו על הרצפה או על דלפק הקבלה.
        </p>

        <figure className="seo-figure seo-figure-pair">
          <img
            src="/images/seo/lobby-elevator-mailboxes.webp"
            alt="מכשיר ריח על הקיר בין תיבות הדואר למעלית בבניין מגורים"
            width={830}
            height={1100}
            loading="lazy"
          />
          <img
            src="/images/seo/building-hallway.webp"
            alt="מכשיר ריח לבן במסדרון של בניין מגורים ליד עציץ סחלבים"
            width={830}
            height={1100}
            loading="lazy"
          />
        </figure>

        <h2>איך בוחרים ריח שמתאים לכל הדיירים?</h2>
        <p>
          לובי הוא חלל משותף, ולכן לא מחפשים את הריח שאדם אחד הכי אוהב, אלא ריח
          שנעים לרוב האנשים ולא מפריע לאחרים. בדרך כלל ריח נקי ועדין מתאים יותר
          מריח מתוק או כבד. שלושה כיוונים מתוך הקולקציה שלנו:
        </p>
        <ul>
          <li>
            <strong>77/01 בראשית</strong> – נקי, רגוע ואלגנטי. נקודת התחלה טובה לרוב
            בנייני המגורים.
          </li>
          <li>
            <strong>77/04 רויאל ביץ׳</strong> – רענן, אוורירי ובהיר. מתאים ללובי
            מואר עם הרבה זכוכית.
          </li>
          <li>
            <strong>77/03 בלאק יסמין</strong> – פרחוני ויוקרתי, עם יותר נוכחות. מתאים
            ללובי גדול ומעוצב, בעוצמה נמוכה.
          </li>
        </ul>
        <p>
          את כל הריחות אפשר לראות ב<a href="/#scents">קולקציית הריחות</a>.
        </p>

        <h2>מה כדאי לוועד הבית לעשות לפני שמתחילים?</h2>
        <ol>
          <li>
            <strong>לשאול את הדיירים.</strong> הודעה קצרה בקבוצת הבניין: מתכננים להוסיף
            ריח עדין ללובי, האם מישהו רגיש לריחות?
          </li>
          <li>
            <strong>לצמצם את הבחירה.</strong> עדיף להציע שני ריחות ולא שמונה. קל יותר
            להגיע להחלטה.
          </li>
          <li>
            <strong>להתחיל חלש.</strong> קל להוסיף עוצמה אחרי שבועיים, וקשה לתקן רושם
            ראשון של ריח חזק מדי.
          </li>
          <li>
            <strong>לבחור איש קשר אחד.</strong> הוא אוסף את התגובות מהדיירים ומתאם
            איתנו את הביקורים.
          </li>
        </ol>

        <h2>לובי של מגורים מול לובי של משרדים</h2>
        <p>
          בבניין מגורים אנשים חוזרים הביתה, ולכן הריח צריך להיות שקט ומוכר. בבניין
          משרדים יש יותר תנועה ויותר מבקרים, והלובי הוא גם כרטיס הביקור של החברות
          שבבניין, אז אפשר לבחור ריח עם קצת יותר אופי. אם אתם מחפשים פתרון למשרד
          עצמו, לקבלה ולחדרי הישיבות, כתבנו על זה בעמוד{" "}
          <a href="/bisum-lemisradim">בישום למשרדים</a>.
        </p>

        <h2>איך זה עובד עם 77sense</h2>
        <p>
          מדברים על הבניין ועל גודל הלובי, בוחרים יחד ריח ועוצמה, ואנחנו מביאים את
          המכשיר ומתקינים אותו. מאותו רגע אנחנו מגיעים כל חודש: ממלאים, בודקים
          ומנקים את המסננים. חברות ניהול יכולות לרכז אצלנו כמה בניינים, גם בערים
          שונות.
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
          <h2>רוצים לובי שנעים להיכנס אליו?</h2>
          <p>השאירו שם וטלפון, ונחזור אליכם עם הצעה לבניין שלכם.</p>
          <a className="seo-cta-button" href="/#contact">
            לקבלת הצעת מחיר
            <span aria-hidden="true">←</span>
          </a>
        </section>
      </main>

      <SiteFooter>
        <a href="/">עמוד הבית</a>
        <a href="/bisum-lemisradim">בישום למשרדים</a>
      </SiteFooter>
    </div>
  );
}
