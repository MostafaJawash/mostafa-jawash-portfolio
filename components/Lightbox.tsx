"use client";

import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/data/projects";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn, format } from "@/lib/utils";

type LightboxProps = {
  title: string;
  images: ProjectImage[];
  startIndex: number;
  illustrative?: boolean;
  locale: Locale;
  dict: Dictionary["projects"];
  onClose: () => void;
};

/**
 * Full-screen image gallery in a native <dialog> (focus trap + Esc for free).
 * Arrow keys, swipe and the side buttons move between images; "next" follows
 * the reading direction, so it points left in Arabic.
 */
export function Lightbox({ title, images, startIndex, illustrative, locale, dict, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const [[index, direction], setState] = useState<[number, number]>([startIndex, 0]);
  const rtl = locale === "ar";
  const total = images.length;

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + total) % total, step]),
    [total],
  );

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

  // Keep the active thumbnail in view.
  useEffect(() => {
    thumbs.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") go(rtl ? -1 : 1);
    else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
  }

  // Swipe: dragging toward the reading direction's start shows the next image.
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  function onPointerDown(e: React.PointerEvent) {
    startX.current = e.clientX;
    swiped.current = false;
  }
  function onPointerUp(e: React.PointerEvent) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < 50) return;
    swiped.current = true;
    const towardStart = rtl ? dx > 0 : dx < 0;
    go(towardStart ? 1 : -1);
  }
  // A click on the empty area around the image closes the gallery (but not the click ending a swipe).
  function onStageClick(e: React.MouseEvent) {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    if (e.target === e.currentTarget) ref.current?.close();
  }

  const image = images[index];
  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const slideOffset = (rtl ? -1 : 1) * 60;

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-[#03060c]/95 p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <header className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold sm:text-base">{title}</p>
            <p className="font-mono text-xs text-white/60" dir="ltr">
              {format(dict.imageOf, { current: index + 1, total })}
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={dict.close}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {/* Stage */}
        <div
          className="relative flex-1 touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onClick={onStageClick}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <m.div
              key={image.src}
              custom={direction}
              initial={{ opacity: 0, x: direction * slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * slideOffset }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-2 sm:inset-x-20 sm:inset-y-2"
            >
              <Image
                src={image.src}
                alt={image.alt[locale]}
                fill
                sizes="100vw"
                className="object-contain"
                draggable={false}
                preload
              />
            </m.div>
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={dict.prev}
                className="absolute start-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-accent hover:text-accent-fg sm:start-5 sm:size-12"
              >
                <PrevIcon size={24} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={dict.next}
                className="absolute end-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-accent hover:text-accent-fg sm:end-5 sm:size-12"
              >
                <NextIcon size={24} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption + thumbnails */}
        <footer className="px-4 pt-3 pb-4 sm:px-6">
          <p className="mx-auto max-w-3xl text-center text-sm text-white/85" aria-live="polite">
            {image.alt[locale]}
          </p>
          {illustrative && (
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-white/50">
              <Info size={13} aria-hidden="true" />
              {dict.illustrative}
            </p>
          )}
          {total > 1 && (
            <div ref={thumbs} className="mx-auto mt-3 flex max-w-4xl gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  data-index={i}
                  onClick={() => setState(([cur]) => [i, i > cur ? 1 : -1])}
                  aria-label={img.alt[locale]}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition sm:w-28",
                    i === index ? "opacity-100 ring-accent" : "opacity-50 ring-transparent hover:opacity-90",
                  )}
                >
                  <Image src={img.src} alt="" fill sizes="112px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </footer>
      </div>
    </dialog>
  );
}
