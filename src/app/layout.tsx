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
  title: "Janvi Bahira — UI/UX Product Designer",
  description:
    "UI/UX designer in Mumbai. Deep dives on POS, mobile booking, and design systems — product, web, and mobile.",
  openGraph: {
    title: "Janvi Bahira — UI/UX Product Designer",
    description:
      "Helping teams ship thoughtful product, web, and mobile experiences.",
    type: "website",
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
