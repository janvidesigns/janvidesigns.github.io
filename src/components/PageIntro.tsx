type PageIntroProps = {
  label?: string;
  title: string;
  description?: string;
  dark?: boolean;
};

export function PageIntro({
  label,
  title,
  description,
  dark = false,
}: PageIntroProps) {
  return (
    <header
      className={`border-b border-line px-5 pb-16 pt-24 md:px-10 md:pb-20 md:pt-28 lg:px-14 ${
        dark ? "bg-ink text-paper" : "bg-paper text-ink"
      }`}
    >
      <div className="mx-auto max-w-[90rem]">
        {label && (
          <p
            className={`label-caps ${dark ? "text-accent" : "text-accent"}`}
          >
            {label}
          </p>
        )}
        <h1
          className={`font-display mt-4 max-w-4xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight tracking-tight ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h1>
        {description && (
          <p
            className={`mt-5 max-w-2xl text-pretty text-base leading-relaxed md:text-lg ${
              dark ? "text-paper/70" : "text-ink-soft"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
