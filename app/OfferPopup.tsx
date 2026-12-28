"use client";

import { useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";
import { trackMeta } from "./MetaPixel";
import { TRIAL_COMMITMENT } from "./contact";
import { offerAllowed, rememberOfferShown, silenceOffer } from "./offer";

// When the popup opens (whichever comes first). Seconds count only while the page is on screen.
const READ_SECONDS = 30; // stayed this long and scrolled past READ_DEPTH
const READ_DEPTH = 0.25;
const DEEP_SECONDS = 15; // or: scrolled this deep, a bit sooner
const DEEP_DEPTH = 0.55;
const LEAVE_SECONDS = 10; // or: mouse heads for the tab bar / comes back from another tab, after at least this long

// Never on top of something the visitor is already doing.
function busy() {
  if (document.querySelector("html.menu-open, .scent-modal, .install-lightbox, dialog[open], .thanks")) return true;
  if (document.activeElement?.matches("input, select, textarea")) return true;
  const contact = document.getElementById("contact")?.getBoundingClientRect();
  return !!contact && contact.top < window.innerHeight * 0.85 && contact.bottom > 0;
}

// "Leave details, get a free trial month". Add ?offer=1 to the address to see it right away.
export default function OfferPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  useEffect(() => {
    const forced = new URLSearchParams(location.search).get("offer") === "1";
    if (!forced && !offerAllowed()) return;

    let seconds = 0;
    let leaving = false;
    const show = () => {
      stop();
      if (!forced) rememberOfferShown();
      trackMeta("ViewContent", { content_name: "free-trial-month" });
      setOpen(true);
    };
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      // a lead or a WhatsApp click since the page loaded
      if (!forced && !offerAllowed()) return stop();
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const depth = room > 0 ? window.scrollY / room : 1;
      const ready =
        forced ||
        (seconds >= READ_SECONDS && depth >= READ_DEPTH) ||
        (seconds >= DEEP_SECONDS && depth >= DEEP_DEPTH) ||
        leaving;
      if (ready && !busy()) show();
      leaving = false;
    };
    const onMouseOut = (event: MouseEvent) => {
      if (event.relatedTarget || event.clientY > 0 || seconds < LEAVE_SECONDS) return;
      if (offerAllowed() && !busy()) show();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible" && seconds >= LEAVE_SECONDS) leaving = true;
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.('a[href*="wa.link"]')) silenceOffer(7);
    };
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onClick, { capture: true });
    function stop() {
      window.clearInterval(timer);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClick, { capture: true });
    }
    return stop;
  }, []);

  useEffect(() => {
    if (!open) return;
    const el = dialog.current;
    if (el && !el.open) {
      el.showModal();
      el.focus(); // the dialog itself, so no button opens with a focus ring
    }
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);

  useEffect(() => {
    if (sentName !== null) thanks.current?.focus();
  }, [sentName]);

  if (!open) return null;
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="offer"
      tabIndex={-1}
      aria-labelledby="offer-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="offer-card">
        <button type="button" className="offer-close" onClick={close} aria-label="סגירה">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="offer-visual" aria-hidden="true">
          <div className="thanks-device-inner">
            <div className="thanks-mist"><i /><i /><i /><i /></div>
            <img src="/images/product/device-cutout.png" alt="" width={1400} height={1123} />
          </div>
        </div>
        {sentName === null ? (
          <div className="offer-body">
            <h2 id="offer-title">חודש ניסיון חינם.</h2>
            <p>השאירו פרטים, ונחזור אליכם לתאם חודש ניסיון של ריח טוב במקום שלכם.</p>
            <p className="offer-terms">
              <strong>ההטבה כרוכה בהתחייבות{TRIAL_COMMITMENT ? ` ל-${TRIAL_COMMITMENT}` : " לתקופה"}.</strong>{" "}
              אחרי חודש הניסיון השירות בתשלום. <a href="/terms#trial" target="_blank">לתנאים</a>
            </p>
            <LeadForm offer="trial" submitLabel="אני רוצה חודש חינם" onSent={setSentName} />
            <button type="button" className="offer-later" onClick={close}>לא עכשיו</button>
          </div>
        ) : (
          <div className="offer-body offer-done">
            <h2 id="offer-title" ref={thanks} tabIndex={-1}>
              {sentName ? <>תודה, <bdi>{sentName}</bdi>.</> : "תודה רבה."}
            </h2>
            <p>קיבלנו את הפרטים. נחזור אליכם בהקדם לתאם את חודש הניסיון.</p>
            <button type="button" className="offer-back" onClick={close}>חזרה לאתר</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
