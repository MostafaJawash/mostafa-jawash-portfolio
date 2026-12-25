"use client";

import { AnimatePresence, m } from "motion/react";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const sections = ["home", "projects", "experience", "skills", "contact"] as const;
type SectionId = (typeof sections)[number];

type NavbarProps = {
  locale: Locale;
  dict: Pick<Dictionary, "nav" | "theme" | "language">;
};

export function Navbar({ locale, dict }: NavbarProps) {
  const [active, setActive] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const otherLocale: Locale = locale === "en" ? "ar" : "en";

  // Highlight the link of the section currently in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = sections.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "true" : undefined}
      className={cn(
        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
        active === id ? "text-accent" : "text-muted hover:text-fg",
      )}
    >
      {active === id && (
        <m.span
          layoutId="nav-pill"
          className="absolute inset-0 -z-10 rounded-full bg-accent/10 ring-1 ring-accent/20"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      {dict.nav[id]}
    </a>
  ));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-line bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        {dict.nav.skipToContent}
      </a>

      <nav aria-label={dict.nav.mainNav} className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-2.5" aria-label={dict.nav.home}>
          <span className="grid size-9 place-items-center rounded-xl bg-accent font-mono text-sm font-bold text-accent-fg shadow-[0_0_20px_var(--glow)] transition-transform group-hover:-rotate-6">
            MJ
          </span>
          <span className="text-lg font-bold tracking-tight text-fg">
            Mostafa<span className="text-accent">.</span>
          </span>
        </a>

        <div className="isolate hidden items-center gap-1 md:flex">{links}</div>

        <div className="flex items-center gap-2">
          <a
            href={`/${otherLocale}`}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={dict.language.label}
            className="flex h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
          >
            <Languages size={16} aria-hidden="true" />
            <span>{dict.language.switchTo}</span>
          </a>
          <ThemeToggle dict={dict.theme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            className="grid size-10 place-items-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="container-x isolate flex flex-col gap-1 py-4">{links}</div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
