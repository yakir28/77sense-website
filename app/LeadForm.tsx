"use client";

import { useState, type FormEvent } from "react";
import { trackMeta } from "./MetaPixel";

type Status = "idle" | "sending" | "sent" | "error";

// The contact form: sends to /api/lead, which saves the lead in the Google Sheet and emails the business.
export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !result?.ok) throw new Error("failed");
      form.reset();
      trackMeta("Lead");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="lead-form lead-form-min lead-sent" role="status">
        <strong>תודה! קיבלנו את הפרטים.</strong>
        <p>נחזור אליכם בהקדם עם הצעת מחיר.</p>
      </div>
    );
  }

  return (
    <form className="lead-form lead-form-min" data-reveal onSubmit={onSubmit}>
      <label className="line-field">
        <span>שם</span>
        <input type="text" name="name" autoComplete="name" minLength={2} maxLength={80} required />
      </label>
      <label className="line-field">
        <span>טלפון</span>
        <input type="tel" name="phone" autoComplete="tel" inputMode="tel" dir="ltr" pattern="[0-9+\-\s()]{9,20}" required />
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
      <input className="lead-honeypot" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "שולחים…" : "שלחו"}
        <span aria-hidden="true">←</span>
      </button>
      {status === "error" && (
        <p className="lead-error" role="alert">
          משהו לא עבד. נסו שוב, או <a href="https://wa.link/2zedof" target="_blank" rel="noopener noreferrer">כתבו לנו בוואטסאפ</a>.
        </p>
      )}
    </form>
  );
}
