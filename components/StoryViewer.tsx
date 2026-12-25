"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { format } from "@/lib/utils";

export type StorySlide =
  | { kind: "intro"; eyebrow: string; heading: string; sub?: string; meta: string[]; roles?: { title: string; period: string; current: boolean }[] }
  | { kind: "point"; label: string; text: string; n: number; of: number };

export type Story = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  initials: string;
  color: string;
  current: boolean;
  slides: StorySlide[];
};

const SLIDE_MS = 5500;

type StoryViewerProps = {
  stories: Story[];
  startStory: number;
  locale: Locale;
  dict: Dictionary["experience"];
  onClose: () => void;
};

/**
 * Instagram-style story player in a native <dialog>.
 * Each slide auto-advances (a CSS animation on the progress bar drives the timer),
 * tapping the sides moves back/forward, holding pauses, arrow keys and Space work too.
 */
export function StoryViewer({ stories, startStory, locale, dict, onClose }: StoryViewerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ story: startStory, slide: 0, dir: 1 });
  const [paused, setPaused] = useState(false);
  const rtl = locale === "ar";
  const story = stories[pos.story];
  const slide = story.slides[pos.slide];

  const close = useCallback(() => ref.current?.close(), []);

  const next = useCallback(() => {
    if (pos.slide < story.slides.length - 1) setPos({ ...pos, slide: pos.slide + 1, dir: 1 });
    else if (pos.story < stories.length - 1) setPos({ story: pos.story + 1, slide: 0, dir: 1 });
    else close();
  }, [pos, story, stories.length, close]);

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.slide > 0) return { ...p, slide: p.slide - 1, dir: -1 };
      if (p.story > 0) return { story: p.story - 1, slide: stories[p.story - 1].slides.length - 1, dir: -1 };
      return { ...p, dir: -1 };
    });
  }, [stories]);

  const jumpStory = (step: number) =>
    setPos((p) => {
      const target = Math.min(Math.max(p.story + step, 0), stories.length - 1);
      return { story: target, slide: 0, dir: step };
    });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // No dialog.close() in cleanup: in dev, React runs effects twice and that close
    // event would fire onClose and unmount the dialog right after opening it.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") (rtl ? prev : next)();
    else if (e.key === "ArrowLeft") (rtl ? next : prev)();
    else if (e.key === " ") {
      e.preventDefault();
      setPaused((v) => !v);
    }
  }

  // Press and hold anywhere on the slide to pause; a quick tap navigates.
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const held = useRef(false);
  function onPressStart() {
    held.current = false;
    holdTimer.current = setTimeout(() => {
      held.current = true;
      setPaused(true);
    }, 220);
  }
  function onPressEnd(action: () => void) {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    if (held.current) {
      held.current = false;
      setPaused(false);
      return;
    }
    action();
  }

  const autoPlay = !reduceMotion;
  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <dialog
      ref={ref}
      aria-label={format(dict.story.dialog, { title: story.title })}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-black/85 p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-md"
    >
      <div className="flex h-full items-center justify-center gap-6">
        {/* Previous story (desktop) */}
        <button
          type="button"
          onClick={() => jumpStory(-1)}
          disabled={pos.story === 0}
          aria-label={dict.story.prev}
          className="hidden size-12 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-30 sm:grid"
        >
          <PrevIcon size={24} aria-hidden="true" />
        </button>

        <div
          className="relative isolate flex h-full w-full flex-col overflow-hidden sm:h-[min(800px,92dvh)] sm:w-[min(440px,92vw)] sm:rounded-3xl sm:shadow-2xl"
          style={{ ["--story" as string]: story.color }}
        >
          {/* Animated backdrop in the story's color */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#070b14]" />
          <m.div
            aria-hidden="true"
            className="absolute -top-24 -left-24 -z-10 size-80 rounded-full blur-3xl"
            style={{ background: "color-mix(in srgb, var(--story) 55%, transparent)" }}
            animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <m.div
            aria-hidden="true"
            className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full blur-3xl"
            style={{ background: "color-mix(in srgb, var(--story) 35%, #6366f1 20%)" }}
            animate={{ x: [0, -50, 0], y: [0, -60, 0], scale: [1.1, 0.95, 1.1] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-40"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,.35) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
              maskImage: "linear-gradient(180deg, #000, transparent 70%)",
            }}
          />

          {/* Progress */}
          <div className="flex gap-1 px-3 pt-3">
            {story.slides.map((_, i) => (
              <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                {i < pos.slide && <div className="h-full w-full bg-white" />}
                {i === pos.slide &&
                  (autoPlay ? (
                    <div
                      key={`${pos.story}-${pos.slide}`}
                      className="h-full origin-left bg-white rtl:origin-right"
                      style={{
                        animation: `story-progress ${SLIDE_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={next}
                    />
                  ) : (
                    <div className="h-full w-full bg-white" />
                  ))}
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="flex items-center gap-3 px-4 pt-3">
            <span
              className="grid size-10 shrink-0 place-items-center rounded-full font-mono text-sm font-bold text-[#04121a] ring-2 ring-white/70"
              style={{ background: story.color }}
            >
              {story.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{story.title}</p>
              <p className="truncate font-mono text-xs text-white/70">
                {story.period}
              </p>
            </div>
            {autoPlay && (
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? dict.story.play : dict.story.pause}
                className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            )}
            <button
              type="button"
              onClick={close}
              aria-label={dict.story.close}
              className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Slide */}
          <div className="relative flex-1">
            <AnimatePresence mode="wait" custom={pos.dir}>
              <m.div
                key={`${pos.story}-${pos.slide}`}
                className="absolute inset-0 flex flex-col justify-center px-7 pb-16"
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <SlideBody slide={slide} story={story} dict={dict} />
              </m.div>
            </AnimatePresence>

            {/* Tap zones: start side = back, end side = forward */}
            <button
              type="button"
              aria-label={dict.story.prev}
              className="absolute inset-y-0 start-0 w-1/3 cursor-pointer focus-visible:bg-white/5"
              onPointerDown={onPressStart}
              onPointerUp={() => onPressEnd(prev)}
              onPointerLeave={() => holdTimer.current && clearTimeout(holdTimer.current)}
              onKeyDown={(e) => e.key === "Enter" && prev()}
            />
            <button
              type="button"
              aria-label={dict.story.next}
              className="absolute inset-y-0 end-0 w-2/3 cursor-pointer focus-visible:bg-white/5"
              onPointerDown={onPressStart}
              onPointerUp={() => onPressEnd(next)}
              onPointerLeave={() => holdTimer.current && clearTimeout(holdTimer.current)}
              onKeyDown={(e) => e.key === "Enter" && next()}
            />
          </div>

          <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[11px] text-white/50">
            {dict.story.tapHint}
          </p>
          <p className="sr-only" aria-live="polite">
            {format(dict.story.progress, { current: pos.slide + 1, total: story.slides.length })}
          </p>
        </div>

        {/* Next story (desktop) */}
        <button
          type="button"
          onClick={() => jumpStory(1)}
          disabled={pos.story === stories.length - 1}
          aria-label={dict.story.next}
          className="hidden size-12 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-30 sm:grid"
        >
          <NextIcon size={24} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}

function SlideBody({ slide, story, dict }: { slide: StorySlide; story: Story; dict: Dictionary["experience"] }) {
  if (slide.kind === "intro") {
    return (
      <div>
        <m.span
          className="mb-6 grid size-20 place-items-center rounded-3xl font-mono text-2xl font-extrabold text-[#04121a] shadow-[0_0_60px_-10px_var(--story)]"
          style={{ background: story.color }}
          initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        >
          {story.initials}
        </m.span>
        <m.p
          className="text-sm font-semibold tracking-wider uppercase"
          style={{ color: story.color }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {slide.eyebrow}
          {story.current && (
            <span className="ms-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] text-emerald-300 normal-case">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
              {dict.current}
            </span>
          )}
        </m.p>
        <m.h3
          className="mt-2 text-3xl leading-tight font-extrabold sm:text-4xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          {slide.heading}
        </m.h3>
        {slide.sub && (
          <m.p className="mt-3 text-lg text-white/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }}>
            {slide.sub}
          </m.p>
        )}
        {slide.roles && (
          <ol className="mt-6 space-y-3 border-s-2 border-white/20 ps-4">
            {slide.roles.map((role, i) => (
              <m.li
                key={role.title}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.12 }}
                className="relative"
              >
                <span
                  className="absolute -start-[23px] top-1.5 size-3 rounded-full ring-4 ring-[#070b14]"
                  style={{ background: role.current ? story.color : "rgba(255,255,255,.5)" }}
                />
                <p className="font-bold">{role.title}</p>
                <p className="font-mono text-xs text-white/60">
                  {role.period}
                </p>
              </m.li>
            ))}
          </ol>
        )}
        <m.ul
          className="mt-6 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {slide.meta.map((item) => (
            <li key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur">
              {item}
            </li>
          ))}
        </m.ul>
      </div>
    );
  }

  return (
    <div>
      <m.p
        className="text-xs font-semibold tracking-wider uppercase"
        style={{ color: story.color }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {slide.label}
      </m.p>
      <m.p
        className="mt-1 font-mono text-7xl font-extrabold text-white/10"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
      >
        <span dir="ltr">
          {String(slide.n).padStart(2, "0")}
          <span className="text-3xl">/{String(slide.of).padStart(2, "0")}</span>
        </span>
      </m.p>
      <m.p
        className="mt-2 text-2xl leading-snug font-bold sm:text-[1.7rem]"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        {slide.text}
      </m.p>
      <m.span
        aria-hidden="true"
        className="mt-6 block h-1 rounded-full"
        style={{ background: story.color, originX: 0 }}
        initial={{ scaleX: 0, width: "40%" }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <p className="mt-4 text-sm text-white/60">{dict.story.highlight}</p>
    </div>
  );
}
