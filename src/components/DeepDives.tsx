import { caseStudies } from "@/lib/content";
import Link from "next/link";

export function DeepDives() {
  return (
    <section id="work" className="scroll-mt-20">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 md:px-10 md:pt-28 lg:px-14">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Deep dives
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft md:text-lg">
          Read through case studies for recent work — process, decisions, and
          results across product, web, and mobile.
        </p>
      </div>

      <div className="mt-12 md:mt-16">
        {caseStudies.map((study, index) => (
          <article
            key={study.slug}
            id={study.slug}
            className={`scroll-mt-24 border-t border-line py-16 md:py-24 ${
              index % 2 === 0 ? "bg-paper" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-[90rem] px-5 md:px-10 lg:px-14">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
                <div>
                  <p className="font-display text-2xl font-semibold text-accent md:text-3xl">
                    # {study.title.toLowerCase()}
                  </p>
                  <h3 className="headline-editorial mt-6 text-ink">
                    {study.headline}
                  </h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted">
                    {study.subtitle} · {study.period}
                  </p>
                </div>

                <div>
                  <p className="text-pretty text-base leading-relaxed text-ink-soft md:text-lg">
                    {study.summary}
                  </p>

                  <div className="mt-8">
                    <p className="label-caps text-muted">Highlights</p>
                    <ul className="mt-4 space-y-3">
                      {study.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-pretty text-sm leading-relaxed text-ink-soft md:text-base"
                        >
                          <span className="shrink-0 text-accent" aria-hidden>
                            ★
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                    >
                      Read the case study
                      <span aria-hidden>→</span>
                    </Link>
                    {study.href && (
                      <a
                        href={study.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-muted transition-colors hover:text-accent"
                      >
                        Behance
                      </a>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Placeholder visual block — swap for project images */}
              <div
                className="mt-12 flex aspect-[16/7] items-center justify-center rounded-2xl border border-dashed border-line bg-bg/60"
                aria-hidden
              >
                <p className="text-sm text-muted">
                  Add project visuals · {study.title}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
