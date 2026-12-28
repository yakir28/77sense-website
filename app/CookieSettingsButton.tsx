"use client";

import { openCookieSettings } from "./consent";

export default function CookieSettingsButton() {
  return <button type="button" onClick={openCookieSettings}>הגדרות עוגיות</button>;
}
