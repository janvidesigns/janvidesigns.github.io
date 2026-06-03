import { site } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line bg-bg py-20 md:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 md:px-10 lg:px-14">
        <p className="label-caps text-muted">Open to work</p>
        <h2 className="font-display mt-4 text-[clamp(2rem,6vw,4rem)] font-semibold leading-tight tracking-tight text-ink">
          Need help with a product, flow, or design system?
        </h2>
        <h3 className="font-display mt-2 text-[clamp(2rem,6vw,4rem)] font-semibold leading-tight tracking-tight text-accent">
          Let&apos;s talk.
        </h3>

        <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft md:text-lg">
          Open to UI/UX roles, freelance projects, and collaborations on product,
          web, and mobile. Reach out via email or connect on Behance.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
          >
            {site.email}
          </a>
          <a
            href={site.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-line bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Behance portfolio
          </a>
        </div>

        <dl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="label-caps text-muted">Phone</dt>
            <dd className="mt-2 text-sm text-ink">{site.phone}</dd>
          </div>
          <div>
            <dt className="label-caps text-muted">Based</dt>
            <dd className="mt-2 text-sm text-ink">{site.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
