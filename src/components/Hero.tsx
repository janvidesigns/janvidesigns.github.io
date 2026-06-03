import { nameMeaning, site } from "@/lib/content";
import { RiverScene } from "./RiverScene";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col bg-ink text-paper"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-5 pb-8 pt-28 md:px-10 md:pb-12 md:pt-36 lg:px-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="label-caps text-accent">{site.role}</p>

            <h1 className="font-display mt-5 text-[clamp(2.25rem,6.5vw,4.75rem)] font-semibold leading-[0.95] tracking-tight">
              {site.headline}
            </h1>

            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-paper/70 md:text-lg">
              {site.subheadline}
            </p>
          </div>

        </div>
      </div>

      <div className="relative z-0 mt-auto w-full shrink-0">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-full h-32 bg-gradient-to-b from-ink via-ink/80 to-transparent md:h-40"
          aria-hidden
        />
        <RiverScene className="h-[140px] sm:h-[180px] md:h-[220px] lg:h-[260px]" />
      </div>
    </section>
  );
}
