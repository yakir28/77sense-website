// The visitor's choice about the Meta pixel and the visit counter, kept in this browser.
export type Consent = "all" | "essential";

const KEY = "77s_consent";
const CHANGED = "77s:consent";
const OPEN = "77s:cookie-settings";
let current: Consent | null = null; // also holds the choice when the browser blocks storage

export function getConsent(): Consent | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "all" || saved === "essential") return saved;
  } catch {
    /* storage blocked */
  }
  return current;
}

export function setConsent(choice: Consent) {
  current = choice;
  try {
    localStorage.setItem(KEY, choice);
    if (choice === "essential") localStorage.removeItem("77s_vid");
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new Event(CHANGED));
}

function listen(name: string, fn: () => void) {
  window.addEventListener(name, fn);
  return () => window.removeEventListener(name, fn);
}
export const onConsentChange = (fn: () => void) => listen(CHANGED, fn);
export const onOpenCookieSettings = (fn: () => void) => listen(OPEN, fn);
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN));
