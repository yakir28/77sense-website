"use client";

import { useEffect, useState } from "react";
import { getConsent, onOpenCookieSettings, setConsent, type Consent } from "./consent";

// Asks before the Meta pixel loads. Both answers are equally easy; the footer button opens it again.
export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the choice is only known in the browser
    if (getConsent() === null) setOpen(true);
    return onOpenCookieSettings(() => setOpen(true));
  }, []);

  if (!open) return null;
  const choose = (choice: Consent) => {
    setConsent(choice);
    setOpen(false);
  };

  return (
    <section className="cookie-banner" aria-label="עוגיות באתר">
      <p>
        באישור שלכם נפעיל את הפיקסל של Meta, שמודד אם המודעות שלנו עובדות.{" "}
        <a href="/privacy#cookies">פרטים</a>
      </p>
      <div>
        <button type="button" onClick={() => choose("all")}>אישור</button>
        <button type="button" onClick={() => choose("essential")}>רק הכרחי</button>
      </div>
    </section>
  );
}
