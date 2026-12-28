import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import { WHATSAPP_URL } from "./contact";

// The business details the legal pages show. Fill in only true details; an empty one is simply not shown.
export const BUSINESS = {
  legalName: "", // the registered name of the company or licensed dealer
  registrationId: "327559035", // exempt dealer (עוסק פטור)
  address: "ארנסט הוגו 22, חולון",
  phone: "054-487-8467",
  email: "liadsalman77@gmail.com",
};

export const LEGAL_UPDATED = "דצמבר 2026";

export function ContactDetails() {
  const rows: [string, ReactNode][] = [];
  if (BUSINESS.legalName) rows.push(["שם העסק", BUSINESS.legalName]);
  if (BUSINESS.registrationId) rows.push(["עוסק פטור", BUSINESS.registrationId]);
  if (BUSINESS.address) rows.push(["כתובת", BUSINESS.address]);
  if (BUSINESS.phone) rows.push(["טלפון", <a key="p" href={`tel:${BUSINESS.phone.replace(/[^\d+]/g, "")}`} dir="ltr">{BUSINESS.phone}</a>]);
  if (BUSINESS.email) rows.push(["אימייל", <a key="e" href={`mailto:${BUSINESS.email}`} dir="ltr">{BUSINESS.email}</a>]);
  rows.push(["וואטסאפ", <a key="w" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">שליחת הודעה ל-77sense</a>]);
  return (
    <ul>
      {rows.map(([label, value]) => (
        <li key={label}>{label}: {value}</li>
      ))}
    </ul>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <main className="legal-page" id="main">
        <a className="legal-back" href="/">
          <span aria-hidden="true">→</span> חזרה לאתר
        </a>
        <h1>{title}</h1>
        <p className="legal-updated">עודכן לאחרונה: {LEGAL_UPDATED}</p>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
