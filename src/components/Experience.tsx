import { jobs } from "@/lib/content";

function highlightMetrics(text: string) {
  const parts = text.split(/(\d+[kK]?\+?%?|\d+%)/g);
  return parts.map((part, i) =>
    /^\d+[kK]?\+?%?$|^\d+%$/.test(part) ? (
      <strong key={i} className="font-bold text-paper">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function Experience() {
  return (
    <section className="bg-ink py-16 text-paper md:py-24">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10 lg:px-14">
        <div className="space-y-12">
          {jobs.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="grid gap-4 border-t border-line-on-dark pt-10 md:grid-cols-[220px_1fr] md:gap-12"
            >
              <div>
                <p className="text-sm font-semibold text-paper/50">
                  {job.period}
                </p>
                <h2 className="font-display mt-2 text-xl font-light">
                  {job.company}
                </h2>
                {job.context && (
                  <p className="mt-1 text-sm text-paper/50">/ {job.context}</p>
                )}
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-accent">
                  {job.role}
                </p>
              </div>
              <ul className="space-y-3">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-pretty text-sm leading-relaxed text-paper/75 md:text-base"
                  >
                    {highlightMetrics(bullet)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
