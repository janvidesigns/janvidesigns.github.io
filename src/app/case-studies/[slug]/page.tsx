import { caseStudies, site } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return { title: "Case study" };
  return {
    title: `${study.title} — ${site.name}`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-ink text-paper">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-5 py-5 md:px-10 lg:px-14">
          <Link
            href="/#work"
            className="text-sm font-semibold text-paper/80 transition-colors hover:text-accent"
          >
            ← Back to work
          </Link>
          {study.href && (
            <a
              href={study.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent"
            >
              Behance →
            </a>
          )}
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="font-display text-2xl font-semibold text-accent">
          # {study.title.toLowerCase()}
        </p>
        <h1 className="headline-editorial mt-6 text-ink">{study.headline}</h1>
        <p className="mt-4 text-lg text-muted">
          {study.subtitle} · {study.role} · {study.period}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-3 py-1 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-12 aspect-video rounded-2xl border border-dashed border-line bg-bg flex items-center justify-center">
          <p className="text-sm text-muted">Add case study visuals here</p>
        </div>

        <section className="mt-12">
          <p className="label-caps text-muted">Overview</p>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">
            {study.summary}
          </p>
        </section>

        <section className="mt-12">
          <p className="label-caps text-muted">Highlights</p>
          <ul className="mt-6 space-y-4">
            {study.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-pretty text-base leading-relaxed text-ink-soft"
              >
                <span className="text-accent" aria-hidden>
                  ★
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/#work"
            className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper"
          >
            All deep dives
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </article>
    </div>
  );
}
