import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "מדיניות פרטיות | 77sense",
  description: "איך 77sense משתמשת בפרטים שאתם משאירים באתר.",
};

// DRAFT: a starting point written for the site's one form (name, phone, type of business).
// Have it reviewed by a lawyer and fill in the business details before launch.
export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <a className="legal-back" href="/">
        <span aria-hidden="true">→</span> חזרה לאתר
      </a>
      <h1>מדיניות פרטיות</h1>
      <p className="legal-updated">עודכן לאחרונה: דצמבר 2026</p>

      <h2>אילו פרטים אנחנו אוספים</h2>
      <p>
        כשאתם ממלאים את הטופס באתר, אנחנו מקבלים את השם, מספר הטלפון וסוג העסק
        שבחרתם. אנחנו לא מבקשים פרטים נוספים.
      </p>

      <h2>למה אנחנו משתמשים בהם</h2>
      <p>
        רק כדי לחזור אליכם עם הצעת מחיר ולתאם את השירות. לא נשלח לכם דיוור
        פרסומי בלי הסכמה, ולא נמכור או נעביר את הפרטים לאחרים.
      </p>

      <h2>כמה זמן אנחנו שומרים אותם</h2>
      <p>
        כל עוד זה נחוץ כדי לטפל בפנייה שלכם או לתת לכם שירות, ולפי מה שהחוק
        מחייב.
      </p>

      <h2>הזכויות שלכם</h2>
      <p>
        אתם יכולים לבקש לראות את הפרטים שלכם, לתקן אותם או למחוק אותם. פנו
        אלינו ונטפל בזה.
      </p>

      <h2>יצירת קשר</h2>
      <p>לכל שאלה על הפרטיות שלכם, פנו אלינו דרך הטופס באתר.</p>
    </main>
  );
}
