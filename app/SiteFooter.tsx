import type { ReactNode } from "react";
import CookieSettingsButton from "./CookieSettingsButton";

export default function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} 77sense. כל הזכויות שמורות.</p>
      {children}
      <a href="/terms">תנאי שימוש</a>
      <a href="/privacy">מדיניות פרטיות</a>
      <a href="/accessibility">הצהרת נגישות</a>
      <CookieSettingsButton />
    </footer>
  );
}
