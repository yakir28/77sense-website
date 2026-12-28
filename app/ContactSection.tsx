"use client";

import { useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";
import { WHATSAPP_URL } from "./contact";

const nextSteps = [
  { title: "מתקשרים אליכם", text: "מכירים את המקום ונותנים הצעת מחיר." },
  { title: "בוחרים ריח", text: "עוזרים לכם למצוא ריח שמתאים למקום." },
  { title: "מתקינים ומטפלים", text: "מביאים את המכשיר, וממלאים אותו כל חודש." },
];

// Takes the place of the whole contact section once a lead was received.
function ThankYou({ name }: { name: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // the form that had focus is gone: bring the panel into view and hand focus to its heading
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toPanel = () => panel.current?.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    toPanel();
    // the closing phone keyboard or a scroll still under way can throw the first one off: check once it settled
    const settle = window.setTimeout(() => {
      const el = panel.current;
      if (el && Math.abs(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop)) > 24) toPanel();
    }, 900);
    return () => window.clearTimeout(settle);
  }, []);

  return (
    <div className="thanks" ref={panel}>
      <div className="thanks-device" aria-hidden="true">
        <div className="thanks-device-inner">
          <div className="thanks-mist"><i /><i /><i /><i /></div>
          <img src="/images/product/device-cutout.png" alt="" width={1400} height={1123} />
        </div>
      </div>
      <div className="thanks-content">
        <p className="thanks-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} /></svg>
          הפרטים התקבלו
        </p>
        <h2 ref={heading} tabIndex={-1}>
          {name ? <>תודה, <bdi>{name}</bdi>.</> : "תודה רבה."}
          <br />
          <span>ריח טוב בדרך אליכם.</span>
        </h2>
        <p className="thanks-lead">נחזור אליכם בהקדם עם הצעת מחיר.</p>
        <ol className="thanks-steps">
          {nextSteps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">{i + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="thanks-actions">
          <a className="thanks-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            דברו איתנו בוואטסאפ
            <span aria-hidden="true">←</span>
          </a>
          <a className="thanks-secondary" href="#scents">בינתיים, הציצו בריחות</a>
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  // null = not sent yet; otherwise the first name for the thank-you
  const [sentName, setSentName] = useState<string | null>(null);

  if (sentName !== null) {
    return (
      <section className="contact contact-sent" id="contact">
        <ThankYou name={sentName} />
      </section>
    );
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-intro">
        <h2 data-reveal>רוצים שהמקום שלכם יריח טוב?</h2>
        <p data-reveal>השאירו שם וטלפון, ונחזור אליכם עם הצעת מחיר.</p>
      </div>
      <LeadForm onSent={setSentName} />
    </section>
  );
}
