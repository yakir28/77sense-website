import type { Metadata } from "next";
import { Heebo, Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = `${protocol}://${host}`;
  const title = "77sense | פתרונות בישום מקצועיים לעסקים";
  const description =
    "מערכות בישום יוקרתיות למשרדים, בניינים וחללים מסחריים, כולל התקנה, מילוי ותחזוקה חודשית בכל הארץ.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "he_IL",
      url: origin,
      images: [
        {
          url: `${origin}/og.png`,
          width: 1832,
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
      <body className={`${heebo.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
