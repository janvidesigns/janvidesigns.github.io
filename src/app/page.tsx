import { HomeCta } from "@/components/HomeCta";
import { Hero } from "@/components/Hero";
import { PageShell } from "@/components/PageShell";
import { site } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: `${site.name} — UI/UX Product Designer`,
  description: site.tagline,
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <HomeCta />
    </PageShell>
  );
}
