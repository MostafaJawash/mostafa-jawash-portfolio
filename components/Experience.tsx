"use client";

import { m, useScroll, useSpring } from "motion/react";
import { Briefcase, CirclePlay, CircleCheck, GraduationCap, HeartHandshake, Languages, MapPin, Sparkles, UserRound } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StoryViewer, type Story, type StorySlide } from "@/components/StoryViewer";
import { education, experience, period, type Experience as ExperienceItem } from "@/data/experience";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn, floatStyle, plural } from "@/lib/utils";

const kindIcon = { work: Briefcase, volunteer: HeartHandshake, training: Sparkles } as const;

type ExperienceProps = {
  locale: Locale;
  dict: Dictionary["experience"];
  about: Dictionary["about"];
};

/** Turns the experience + education data into story chapters for the viewer. */
function buildStories(locale: Locale, dict: Dictionary["experience"]): Story[] {
  const present = dict.present;

  const work = experience.map((item): Story => {
    const newest = item.roles[0];
    const oldest = item.roles[item.roles.length - 1];
    const span = period(oldest.start, newest.end, present);
    const slides: StorySlide[] = [
      {
        kind: "intro",
        eyebrow: dict.kinds[item.kind],
        heading: item.company[locale],
        sub: item.roles.length === 1 ? newest.title[locale] : undefined,
        meta: [item.location?.[locale], span].filter((v): v is string => Boolean(v)),
        roles:
          item.roles.length > 1
            ? item.roles.map((r) => ({ title: r.title[locale], period: period(r.start, r.end, present), current: r.end === null }))
            : undefined,
      },
    ];
    for (const role of item.roles) {
      const bullets = role.bullets?.[locale] ?? [];
      bullets.forEach((text, i) => slides.push({ kind: "point", label: role.title[locale], text, n: i + 1, of: bullets.length }));
    }
    return {
      id: item.id,
      title: item.company[locale],
      subtitle: newest.title[locale],
      period: span,
      initials: item.initials,
      color: item.color,
      current: newest.end === null && item.kind === "work",
      slides,
    };
  });

  const studies = education.map((edu): Story => {
    const span = period(edu.start, edu.end, present);
    const details = edu.details?.[locale] ?? [];
    return {
      id: edu.id,
      title: edu.short[locale],
      subtitle: edu.degree[locale],
      period: span,
      initials: edu.initials,
      color: edu.color,
      current: false,
      slides: [
        { kind: "intro", eyebrow: dict.kinds.education, heading: edu.degree[locale], sub: edu.school[locale], meta: [span] },
        ...details.map((text, i): StorySlide => ({ kind: "point", label: edu.degree[locale], text, n: i + 1, of: details.length })),
      ],
    };
  });

  return [...work, ...studies];
}

export function Experience({ locale, dict, about }: ExperienceProps) {
  const stories = useMemo(() => buildStories(locale, dict), [locale, dict]);
  const [openStory, setOpenStory] = useState<number | null>(null);
  const storyIndex = (id: string) => stories.findIndex((s) => s.id === id);

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="experience-title" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />

        <StoriesRail stories={stories} dict={dict} onOpen={setOpenStory} />

        <Journey locale={locale} dict={dict} onWatch={(id) => setOpenStory(storyIndex(id))} />

        {/* About · Education · Languages */}
        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="glass animate-float-soft h-full rounded-2xl p-6" style={floatStyle(1, 8)}>
              <h3 className="flex items-center gap-2 font-bold text-fg">
                <UserRound size={18} className="text-accent" aria-hidden="true" />
                {about.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{about.bio}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-4">
            <h3 className="flex items-center gap-2 font-bold text-fg">
              <GraduationCap size={18} className="text-accent" aria-hidden="true" />
              {dict.educationTitle}
            </h3>
            {education.map((edu, i) => (
              <article
                key={edu.id}
                className="glass animate-float-soft group rounded-2xl p-5 transition duration-300 hover:border-accent/40"
                style={floatStyle(i * 3 + 2, 7)}
              >
                <div className="flex items-start gap-3">
                  <Avatar initials={edu.initials} color={edu.color} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-fg">{edu.degree[locale]}</h4>
                    <p className="mt-1 text-sm text-muted">{edu.school[locale]}</p>
                    {edu.details?.[locale].map((d) => (
                      <p key={d} className="mt-1 text-xs text-muted/80">
                        {d}
                      </p>
                    ))}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <time className="rounded-full bg-accent/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent ring-1 ring-accent/25">
                        {period(edu.start, edu.end, dict.present)}
                      </time>
                      <WatchButton label={dict.watchStory} onClick={() => setOpenStory(storyIndex(edu.id))} small />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal delay={0.16}>
            <div className="glass animate-float-soft h-full rounded-2xl p-6" style={floatStyle(5, 9)}>
              <h3 className="flex items-center gap-2 font-bold text-fg">
                <Languages size={18} className="text-accent" aria-hidden="true" />
                {about.languagesTitle}
              </h3>
              <ul className="mt-4 space-y-4">
                {about.languages.map((lang, i) => (
                  <li key={lang.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-fg">{lang.name}</span>
                      <span className="text-xs text-muted">{lang.level}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fg/10">
                      <m.div
                        className="h-full rounded-full bg-linear-to-r from-accent to-accent-strong"
                        initial={{ width: 0 }}
                        whileInView={{ width: ["100%", "60%", "25%"][i] ?? "25%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {openStory !== null && openStory >= 0 && (
        <StoryViewer stories={stories} startStory={openStory} locale={locale} dict={dict} onClose={() => setOpenStory(null)} />
      )}
    </section>
  );
}

/* ---------------------------------- Stories rail ---------------------------------- */

function StoriesRail({ stories, dict, onOpen }: { stories: Story[]; dict: Dictionary["experience"]; onOpen: (i: number) => void }) {
  return (
    <Reveal className="mb-14">
      <p className="mb-4 flex items-center gap-2 text-sm text-muted">
        <CirclePlay size={16} className="text-accent" aria-hidden="true" />
        {dict.storiesHint}
      </p>
      <ul
        aria-label={dict.storiesLabel}
        className="-mx-4 flex gap-4 overflow-x-auto px-4 pt-1 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-6 sm:overflow-visible sm:px-0"
      >
        {stories.map((story, i) => (
          <li key={story.id} className="shrink-0">
            <button
              type="button"
              onClick={() => onOpen(i)}
              className="group flex w-20 flex-col items-center gap-2 text-center sm:w-24"
              aria-label={`${dict.watchStory}: ${story.title} — ${story.subtitle}`}
            >
              <span className="relative grid size-[72px] place-items-center rounded-full sm:size-20">
                {/* Gradient ring; spins for the current role */}
                <span
                  aria-hidden="true"
                  className={cn("absolute inset-0 rounded-full", story.current && "animate-spin-slow")}
                  style={{ background: `conic-gradient(${story.color}, #6366f1, ${story.color}, #f472b6, ${story.color})` }}
                />
                <span className="absolute inset-[3px] rounded-full bg-bg" />
                <span
                  className="relative grid size-[60px] place-items-center rounded-full font-mono text-base font-extrabold text-[#04121a] transition-transform duration-300 group-hover:scale-110 sm:size-[68px]"
                  style={{ background: story.color }}
                >
                  {story.initials}
                </span>
                {story.current && (
                  <span className="absolute -bottom-1 rounded-full bg-emerald-500 px-1.5 py-px text-[9px] font-bold text-white ring-2 ring-bg">
                    {dict.current}
                  </span>
                )}
              </span>
              <span className="line-clamp-2 text-xs leading-tight font-semibold text-fg">{story.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/* --------------------------------- Zig-zag journey --------------------------------- */

function Journey({ locale, dict, onWatch }: { locale: Locale; dict: Dictionary["experience"]; onWatch: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const rtl = locale === "ar";

  return (
    <div ref={ref} className="relative">
      {/* Track + scroll-linked fill (centre line on desktop, start edge on mobile) */}
      <div aria-hidden="true" className="absolute top-0 bottom-0 start-[19px] w-0.5 bg-line lg:start-[calc(50%-1px)]" />
      <m.div
        aria-hidden="true"
        className="absolute top-0 bottom-0 start-[19px] w-0.5 origin-top bg-linear-to-b from-accent via-accent to-[#6366f1] shadow-[0_0_12px_var(--glow)] lg:start-[calc(50%-1px)]"
        style={{ scaleY: progress }}
      />

      <ol className="space-y-12 lg:space-y-20">
        {experience.map((item, i) => (
          <JourneyItem key={item.id} item={item} index={i} locale={locale} rtl={rtl} dict={dict} onWatch={() => onWatch(item.id)} />
        ))}
      </ol>
    </div>
  );
}

function JourneyItem({
  item,
  index,
  locale,
  rtl,
  dict,
  onWatch,
}: {
  item: ExperienceItem;
  index: number;
  locale: Locale;
  rtl: boolean;
  dict: Dictionary["experience"];
  onWatch: () => void;
}) {
  const Icon = kindIcon[item.kind];
  const newest = item.roles[0];
  const oldest = item.roles[item.roles.length - 1];
  const current = newest.end === null;
  const onEndSide = index % 2 === 1; // desktop: alternate sides
  // Slide in from the side the card sits on (physical x, so flip for RTL).
  const fromX = (onEndSide ? 1 : -1) * (rtl ? -1 : 1) * 50;

  return (
    <li className="relative ps-14 lg:grid lg:grid-cols-2 lg:gap-20 lg:ps-0">
      {/* Node on the line */}
      <m.span
        aria-hidden="true"
        className="absolute start-0 top-5 z-10 grid size-10 place-items-center rounded-full border-2 bg-bg lg:start-[calc(50%-20px)]"
        style={{ borderColor: item.color, color: item.color, boxShadow: `0 0 0 6px color-mix(in srgb, ${item.color} 14%, transparent)` }}
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        {current && <span className="animate-pulse-ring absolute inset-0 rounded-full" style={{ background: item.color }} />}
        <Icon size={18} className="relative" />
      </m.span>

      {/* Big year on the empty side (desktop) */}
      <m.div
        aria-hidden="true"
        className={cn(
          "hidden items-start pt-3 lg:flex",
          onEndSide ? "lg:col-start-1 lg:row-start-1 lg:justify-end" : "lg:col-start-2 lg:justify-start",
        )}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className={onEndSide ? "text-end" : "text-start"}>
          <p dir="ltr" className="font-mono text-6xl font-extrabold tracking-tight text-fg/10">
            {oldest.start.slice(-4)}
          </p>
          <p className="mt-1 text-sm font-semibold" style={{ color: item.color }}>
            {dict.kinds[item.kind]}
          </p>
        </div>
      </m.div>

      <m.article
        className={cn(
          "glass group relative rounded-2xl p-5 transition-colors duration-300 hover:border-accent/40 sm:p-6",
          onEndSide ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-1 lg:row-start-1",
        )}
        initial={{ opacity: 0, x: fromX, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Accent edge */}
        <span aria-hidden="true" className="absolute inset-y-6 start-0 w-1 rounded-full" style={{ background: item.color }} />

        <header className="flex flex-wrap items-start gap-3">
          <Avatar initials={item.initials} color={item.color} />
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-fg">{item.company[locale]}</h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="font-semibold" style={{ color: item.color }}>
                {dict.kinds[item.kind]}
              </span>
              {item.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} aria-hidden="true" />
                  {item.location[locale]}
                </span>
              )}
              {item.roles.length > 1 && <span>{plural(dict.rolesCount, item.roles.length, locale)}</span>}
            </p>
          </div>
          <span className="hidden sm:inline-flex">
            <WatchButton label={dict.watchStory} onClick={onWatch} />
          </span>
        </header>

        <ol className={cn("mt-5 space-y-5", item.roles.length > 1 && "border-s-2 border-dashed border-line ps-5")}>
          {item.roles.map((role) => {
            const isCurrent = role.end === null;
            return (
              <li key={role.title.en} className="relative">
                {item.roles.length > 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -start-[27px] top-1.5 size-3 rounded-full ring-4 ring-bg"
                    style={{ background: isCurrent ? item.color : "var(--muted)" }}
                  />
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-fg">{role.title[locale]}</h4>
                  <time
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold",
                      isCurrent ? "bg-accent/12 text-accent ring-1 ring-accent/25" : "bg-fg/5 text-muted ring-1 ring-line",
                    )}
                  >
                    {period(role.start, role.end, dict.present)}
                  </time>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-500">
                      <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                      {dict.current}
                    </span>
                  )}
                </div>
                {role.bullets && (
                  <ul className="mt-3 space-y-2">
                    {role.bullets[locale].map((bullet, b) => (
                      <m.li
                        key={bullet}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted"
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + b * 0.1, duration: 0.45 }}
                      >
                        <CircleCheck size={16} className="mt-0.5 shrink-0" style={{ color: item.color }} aria-hidden="true" />
                        <span>{bullet}</span>
                      </m.li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-5 sm:hidden">
          <WatchButton label={dict.watchStory} onClick={onWatch} />
        </div>
      </m.article>
    </li>
  );
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-11 shrink-0 place-items-center rounded-xl font-mono text-sm font-extrabold text-[#04121a] shadow-[0_8px_20px_-8px_currentColor]"
      style={{ background: color, color }}
    >
      <span className="text-[#04121a]">{initials}</span>
    </span>
  );
}

function WatchButton({ label, onClick, small }: { label: string; onClick: () => void; small?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 font-semibold text-accent transition hover:bg-accent hover:text-accent-fg",
        small ? "px-2.5 py-0.5 text-xs" : "px-3 py-1.5 text-xs",
      )}
    >
      <CirclePlay size={small ? 13 : 15} aria-hidden="true" />
      {label}
    </button>
  );
}
