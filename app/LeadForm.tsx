"use client";

import { useEffect, useState, type FormEvent } from "react";
import { trackMeta } from "./MetaPixel";
import { silenceOffer } from "./offer";
import { getConsent, setConsent } from "./consent";
import { WHATSAPP_URL } from "./contact";

type Status = "idle" | "sending" | "error";

// "דנה כהן" → "דנה". Longer entries are usually a business name, so they get the plain greeting.
function firstNameOf(value: unknown) {
  const words = String(value ?? "").trim().split(/\s+/).filter(Boolean);
  return words.length >= 1 && words.length <= 2 && words[0].length <= 14 ? words[0] : "";
}

type Props = {
  /** Called once the lead was received, with the visitor's first name ("" when unclear). */
  onSent: (firstName: string) => void;
  /** Marks the lead as coming from the free-trial popup. */
  offer?: "trial";
  submitLabel?: string;
};

// The lead form: sends to /api/lead, which saves the lead in the CRM and the Google Sheet.
export default function LeadForm({ onSent, offer, submitLabel = "שלחו" }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  // Ad-measurement consent asked in the form itself, for visitors who skipped the cookie banner.
  // Hidden once they already agreed; unticked when they chose "essential only" in the banner.
  const [askMeasure, setAskMeasure] = useState(false);
  const [measureDefault, setMeasureDefault] = useState(true);
  useEffect(() => {
    const c = getConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the choice is only known in the browser
    setAskMeasure(c !== "all");
    setMeasureDefault(c !== "essential");
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const { measure, ...fields } = Object.fromEntries(new FormData(form));
    const data = { ...fields, offer };
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !result?.ok) throw new Error("failed");
      if (measure === "on" && getConsent() !== "all") setConsent("all"); // loads the pixel before the Lead event
      trackMeta("Lead", offer ? { content_name: "free-trial-month" } : undefined);
      silenceOffer(365);
      onSent(firstNameOf(new FormData(form).get("name")));
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="lead-form lead-form-min" data-reveal={offer ? undefined : ""} onSubmit={onSubmit}>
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
      <p className="lead-notice">
        מסירת הפרטים היא מרצונכם, והם ישמשו כדי לחזור אליכם. איך אנחנו שומרים עליהם ומי מקבל
        אותם: <a href="/privacy" target="_blank">מדיניות הפרטיות</a>.
      </p>
      {askMeasure && (
        <label className="lead-measure">
          <input type="checkbox" name="measure" defaultChecked={measureDefault} key={String(measureDefault)} />
          <span>אני מאשר/ת מדידת מודעות (הפיקסל של Meta, בלי שם וטלפון)</span>
        </label>
      )}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "שולחים…" : submitLabel}
        <span aria-hidden="true">←</span>
      </button>
      {status === "error" && (
        <p className="lead-error" role="alert">
          משהו לא עבד. נסו שוב, או <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">כתבו לנו בוואטסאפ</a>.
        </p>
      )}
    </form>
  );
}
