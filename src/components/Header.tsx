"use client";

import { nav, site } from "@/lib/content";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = onHome && !scrolled;
  const linkClass = transparent
    ? "text-paper/80 hover:text-paper"
    : "text-ink-soft hover:text-ink";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent"
          : "border-b border-line bg-paper/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between px-5 md:h-16 md:px-10 lg:px-14">
        <Link
          href="/"
          className={`font-display text-lg font-light tracking-tight ${linkClass}`}
        >
          {site.shortName}
          <span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-light transition-colors ${linkClass} ${
                isActive(item.href) ? "!text-accent" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.behance}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-light transition-colors ${linkClass}`}
          >
            Behance
          </a>
        </nav>

        <button
          type="button"
          className={`flex size-9 items-center justify-center md:hidden ${linkClass}`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden>
              <path
                d="M0 1h20M0 6h20M0 11h20"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-paper px-5 py-6 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`font-display text-2xl font-light ${
                    isActive(item.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-2xl font-light text-ink"
              >
                Behance
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
