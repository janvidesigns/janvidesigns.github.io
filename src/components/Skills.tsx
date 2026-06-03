import { certificates, education, skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section className="border-t border-line bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10 lg:px-14">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Skills & tools
            </h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <p className="label-caps text-muted">{group.title}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.chips.map((chip) => (
                      <span
                        key={chip.label}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                          chip.solid
                            ? "bg-ink text-paper"
                            : "border border-line bg-white text-ink"
                        }`}
                      >
                        {chip.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Education
              </h3>
              {education.map((item) => (
                <div key={item.degree} className="mt-4">
                  <p className="font-semibold text-ink">{item.degree}</p>
                  <p className="text-sm text-ink-soft">{item.org}</p>
                  <p className="mt-1 text-xs font-semibold text-accent">
                    {item.year}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Certificates
              </h3>
              <ul className="mt-4 space-y-4">
                {certificates.map((cert) => (
                  <li key={cert.num} className="flex gap-3">
                    <span className="font-display text-sm font-semibold text-accent">
                      {cert.num}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {cert.title}
                      </p>
                      <p className="text-xs text-muted">{cert.source}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
