"use client";

import { useEffect } from "react";
import { META_PIXEL_ID } from "./site";
import { getConsent, onConsentChange } from "./consent";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

// Send a Meta pixel event; does nothing before the pixel has loaded or without the visitor's consent.
export function trackMeta(event: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && window.fbq && getConsent() === "all") window.fbq("track", event, params);
}

function loadPixel() {
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

// Meta pixel, only after the visitor agreed: loads fbevents.js once, sends PageView, and a Contact event on every WhatsApp link click.
export default function MetaPixel() {
  useEffect(() => {
    if (!META_PIXEL_ID) return;
    const start = () => {
      const agreed = getConsent() === "all";
      if (window.fbq) window.fbq("consent", agreed ? "grant" : "revoke");
      else if (agreed) loadPixel();
    };
    start();
    const unlisten = onConsentChange(start);

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (/wa\.link|wa\.me|whatsapp\.com/.test(href)) trackMeta("Contact", { method: "whatsapp" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      unlisten();
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  return null;
}
