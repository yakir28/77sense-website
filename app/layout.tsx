import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = `${protocol}://${host}`;
  const title = "77sense | מערכות בישום וקולקציית ריחות";
  const description =
    "מערכות בישום יוקרתיות למשרדים, בניינים ובתים, עם מגוון חתימות ריח ושירות חודשי מלא בכל הארץ.";

  return {
    title,
    description,
    icons: {
      icon: "/images/brand/77sense-mark-selected-transparent-trimmed.png",
      apple: "/images/brand/77sense-mark-selected.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "he_IL",
      url: origin,
      images: [
        {
          url: `${origin}/og.png`,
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
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
