import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${bricolage.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full font-[family-name:var(--font-hanken)]">
        {children}
      </body>
    </html>
  );
}
