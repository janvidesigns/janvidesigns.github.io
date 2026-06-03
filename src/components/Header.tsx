"use client";

import { featuredWork, nav, site } from "@/lib/content";
import { useEffect, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-paper/95 backdrop-blur-md"
          : "bg-ink/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-5 py-4 md:px-10 lg:px-14">
        <a
          href="#top"
          className={`font-display text-lg font-semibold tracking-tight transition-colors ${
            scrolled ? "text-ink" : "text-paper"
          }`}
        >
          {site.shortName}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <div className="flex items-center gap-6">
            <span
              className={`label-caps ${scrolled ? "text-muted" : "text-paper/50"}`}
            >
              Work
            </span>
            {featuredWork.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  scrolled
                    ? "text-ink-soft hover:text-accent"
                    : "text-paper/90 hover:text-accent"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <nav className="flex items-center gap-1" aria-label="Main">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-ink-soft hover:text-accent"
                    : "text-paper/70 hover:text-paper"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <a
          href={site.behance}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden text-sm font-semibold transition-colors md:inline-flex ${
            scrolled
              ? "text-accent hover:opacity-80"
              : "text-paper hover:text-accent"
          }`}
        >
          Behance →
        </a>

        <button
          type="button"
          className={`flex size-10 items-center justify-center rounded-md border lg:hidden ${
            scrolled ? "border-line text-ink" : "border-line-on-dark text-paper"
          }`}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
            <path
              d="M0 1h18M0 7h18M0 13h18"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-paper px-5 py-5 lg:hidden"
          aria-label="Mobile"
        >
          <p className="label-caps mb-3 text-muted">Work</p>
          <ul className="mb-4 flex flex-col gap-2">
            {featuredWork.map((item) => (
              <li key={item.slug}>
                <a
                  href={`#${item.slug}`}
                  className="text-base font-semibold text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-1 border-t border-line pt-4">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block py-2 text-sm font-medium text-ink-soft"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
