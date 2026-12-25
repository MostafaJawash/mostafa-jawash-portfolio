"use client";

import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { Clock, ExternalLink, Images, Lock } from "lucide-react";
import { useMemo, useState } from "react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { Lightbox } from "@/components/Lightbox";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn, floatStyle, format, plural } from "@/lib/utils";

const ALL = "__all__";

/** Every tag used by any project, most-used first (ties keep first-seen order). */
function collectTags(list: Project[]) {
  const counts = new Map<string, number>();
  for (const project of list) {
    for (const tag of project.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
}

export function Projects({ locale, dict }: { locale: Locale; dict: Dictionary["projects"] }) {
  const [active, setActive] = useState(ALL);
  const [gallery, setGallery] = useState<{ project: Project; index: number } | null>(null);
  const tags = useMemo(() => collectTags(projects), []);
  const visible = active === ALL ? projects : projects.filter((p) => p.tags.includes(active));
  const tagLabels = dict.tagLabels as Record<string, string>;
  const label = (tag: string) => tagLabels[tag] ?? tag;

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="projects-title" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle}>
          <p className="glass shrink-0 self-start rounded-full px-4 py-1.5 text-sm font-semibold text-fg md:self-auto" aria-live="polite">
            <span className="text-accent">●</span> {plural(dict.count, visible.length, locale)}
          </p>
        </SectionHeading>

        {/* One scrollable row on phones, wrapping chips from sm up */}
        <div
          role="group"
          aria-label={dict.filterLabel}
          className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {[ALL, ...tags].map((tag) => {
            const selected = active === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActive(tag)}
                aria-pressed={selected}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium whitespace-nowrap transition",
                  selected
                    ? "border-accent bg-accent text-accent-fg shadow-[0_6px_20px_-6px_var(--glow)]"
                    : "border-line bg-card text-muted hover:border-accent/60 hover:text-fg",
                )}
              >
                {tag === ALL ? dict.all : label(tag)}
              </button>
            );
          })}
        </div>

        <m.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <m.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <div className="animate-float-soft h-full" style={floatStyle(i * 2.1, 8)}>
                  <ProjectCard
                    project={project}
                    locale={locale}
                    dict={dict}
                    label={label}
                    onOpenGallery={(index) => setGallery({ project, index })}
                  />
                </div>
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>

        {visible.length === 0 && <p className="mt-6 text-center text-muted">{dict.empty}</p>}
      </div>

      {gallery && (
        <Lightbox
          title={gallery.project.title[locale]}
          images={gallery.project.images}
          startIndex={gallery.index}
          illustrative={gallery.project.illustrative}
          locale={locale}
          dict={dict}
          onClose={() => setGallery(null)}
        />
      )}
    </section>
  );
}

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  dict: Dictionary["projects"];
  label: (tag: string) => string;
  onOpenGallery: (index: number) => void;
};

function ProjectCard({ project, locale, dict, label, onOpenGallery }: ProjectCardProps) {
  const title = project.title[locale];
  const { demo, github } = project.links ?? {};
  const cover = project.images[0];
  const count = project.images.length;

  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_24px_50px_-20px_var(--glow)]">
      <button
        type="button"
        onClick={() => onOpenGallery(0)}
        aria-label={format(dict.openGallery, { title })}
        className="relative block aspect-video w-full overflow-hidden"
      >
        {cover && (
          <Image
            src={cover.src}
            alt={cover.alt[locale]}
            fill
            sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent" />
        <span className="absolute end-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          <Images size={14} aria-hidden="true" />
          {plural(dict.photos, count, locale)}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg shadow-lg">{dict.gallery}</span>
        </span>
      </button>

      {/* Thumbnail strip: jump straight to any image */}
      {count > 1 && (
        <div className="flex gap-1.5 px-6 pt-4" dir="ltr">
          {project.images.slice(1, 5).map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => onOpenGallery(i + 1)}
              aria-label={img.alt[locale]}
              className="relative aspect-video flex-1 overflow-hidden rounded-md opacity-70 ring-1 ring-line transition hover:opacity-100 hover:ring-accent"
            >
              <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
              {i === 3 && count > 5 && (
                <span className="absolute inset-0 grid place-items-center bg-black/60 text-xs font-bold text-white">+{count - 5}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 pt-4">
        <h3 className="text-lg font-bold text-fg">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description[locale]}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent ring-1 ring-accent/20"
            >
              {label(tag)}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition hover:bg-accent-strong"
            >
              <ExternalLink size={15} aria-hidden="true" />
              {dict.liveDemo}
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
            >
              <GitHubIcon width={15} height={15} />
              {dict.github}
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpenGallery(0)}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
          >
            <Images size={15} aria-hidden="true" />
            {dict.gallery}
          </button>
          {!demo && !github && (
            <span className="ms-auto inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-3.5 py-1.5 text-xs font-semibold text-muted">
              {project.status === "coming-soon" ? (
                <>
                  <Clock size={13} aria-hidden="true" />
                  {dict.comingSoon}
                </>
              ) : (
                <>
                  <Lock size={13} aria-hidden="true" />
                  {dict.private}
                </>
              )}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
