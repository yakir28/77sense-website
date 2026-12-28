"use client";

import { useEffect, useRef, useState } from "react";

// The site's own accessibility menu (no third-party code). Choices are classes on <html>, kept in this browser.
type Settings = { text: 0 | 1 | 2; contrast: boolean; links: boolean; font: boolean; still: boolean };
type Toggle = Exclude<keyof Settings, "text">;

const KEY = "77s_a11y";
const none: Settings = { text: 0, contrast: false, links: false, font: false, still: false };
const toggles: { key: Toggle; label: string }[] = [
  { key: "contrast", label: "ניגודיות גבוהה" },
  { key: "links", label: "הדגשת קישורים" },
  { key: "font", label: "גופן קריא" },
  { key: "still", label: "עצירת אנימציות וסרטונים" },
];
const sizes = [
  { value: 0, label: "רגיל" },
  { value: 1, label: "גדול" },
  { value: 2, label: "גדול מאוד" },
] as const;

function apply(s: Settings) {
  const c = document.documentElement.classList;
  c.toggle("a11y-text-1", s.text === 1);
  c.toggle("a11y-text-2", s.text === 2);
  toggles.forEach(({ key }) => c.toggle(`a11y-${key}`, s[key]));
}

function load(): Settings {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "{}") as Partial<Settings>;
    return {
      text: s.text === 1 || s.text === 2 ? s.text : 0,
      contrast: s.contrast === true,
      links: s.links === true,
      font: s.font === true,
      still: s.still === true,
    };
  } catch {
    return none;
  }
}

export default function AccessibilityMenu() {
  const [settings, setSettings] = useState<Settings>(none);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = load();
    apply(saved);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the choice is only known in the browser
    setSettings(saved);
  }, []);

  const change = (next: Settings) => {
    setSettings(next);
    apply(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage blocked: applies to this page only */
    }
  };

  // "stop animations" also stops videos, including ones the page tries to start later
  const { still } = settings;
  useEffect(() => {
    if (!still) return;
    const stop = (event: Event) => (event.target as HTMLMediaElement).pause();
    const playing = Array.from(document.querySelectorAll("video")).filter((v) => !v.paused);
    playing.forEach((v) => v.pause());
    document.addEventListener("play", stop, { capture: true });
    return () => {
      document.removeEventListener("play", stop, { capture: true });
      playing.forEach((v) => v.play().catch(() => {}));
    };
  }, [still]);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // keyboard focus stays inside whichever full-screen window is open (scents, solutions, gallery)
  useEffect(() => {
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const modal = document.querySelector<HTMLElement>('div[aria-modal="true"]');
      if (!modal) return;
      const items = Array.from(modal.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!modal.contains(active) || (event.shiftKey ? active === first : active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, []);

  return (
    <div className="a11y">
      <button
        ref={button}
        type="button"
        className="a11y-button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="תפריט נגישות"
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
          <path d="M4.5 8.5l5 1.3h5l5-1.3M9.5 9.8v4.4L7.5 21M14.5 9.8v4.4l2 6.8M9.5 14.2h5" />
        </svg>
      </button>
      <div id="a11y-panel" className="a11y-panel" ref={panel} role="group" aria-label="הגדרות נגישות" tabIndex={-1} hidden={!open}>
        <p className="a11y-title">נגישות</p>
        <div className="a11y-sizes" role="group" aria-label="גודל התצוגה">
          {sizes.map((size) => (
            <button key={size.value} type="button" aria-pressed={settings.text === size.value} onClick={() => change({ ...settings, text: size.value })}>
              {size.label}
            </button>
          ))}
        </div>
        {toggles.map(({ key, label }) => (
          <button key={key} type="button" className="a11y-toggle" aria-pressed={settings[key]} onClick={() => change({ ...settings, [key]: !settings[key] })}>
            {label}
            <span aria-hidden="true">{settings[key] ? "✓" : ""}</span>
          </button>
        ))}
        <div className="a11y-foot">
          <button type="button" onClick={() => change(none)}>איפוס</button>
          <a href="/accessibility">הצהרת נגישות</a>
        </div>
      </div>
    </div>
  );
}
