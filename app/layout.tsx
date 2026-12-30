import type { Metadata } from "next";
import "./globals.css";
import { SITE_ORIGIN } from "./site";
import MetaPixel from "./MetaPixel";
import SiteVisit from "./SiteVisit";
import AccessibilityMenu from "./AccessibilityMenu";
import CookieBanner from "./CookieBanner";

const title = "77sense | מערכות בישום וקולקציית ריחות";
const description =
  "מערכות בישום יוקרתיות למשרדים, בניינים ובתים, עם מגוון חתימות ריח ושירות חודשי מלא בכל הארץ.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  // Google Search Console ownership. Removing it drops the verification.
  verification: { google: "T1e7vRGdH99EoUImt63Fng6cf9GJ867EI5DFF2MQ8oE" },
  icons: {
    icon: "/images/brand/77sense-mark-selected-transparent-trimmed.png",
    apple: "/images/brand/77sense-mark-selected.png",
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "he_IL",
    siteName: "77sense",
    images: [
      {
        url: `${SITE_ORIGIN}/og.png`,
        width: 1704,
        height: 908,
        alt: "77sense — נכנסים. מרגישים. זוכרים.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_ORIGIN}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip-link" href="#main">דילוג לתוכן</a>
        {children}
        <AccessibilityMenu />
        <CookieBanner />
        <MetaPixel />
        <SiteVisit />
      </body>
    </html>
  );
}
