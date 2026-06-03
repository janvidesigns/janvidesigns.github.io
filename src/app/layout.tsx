import { site } from "@/lib/content";
import { siteUrl } from "@/lib/metadata";
import type { Metadata } from "next";
import { Gilda_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const gildaDisplay = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: ["400"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — UI/UX Product Designer`,
    template: `%s · ${site.name}`,
  },
  description:
    "UI/UX designer in Mumbai. Case studies, experience, and contact for product, web, and mobile design.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${gildaDisplay.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full font-light font-[family-name:var(--font-hanken)]">
        {children}
      </body>
    </html>
  );
}
