"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;
const NEXT_WORD_MS = 300;
const STATIC_SWAP_MS = 2600;

/**
 * Shows the first word fully (so server HTML is meaningful), then cycles:
 * hold → delete → type the next word.
 */
export function Typewriter({ words }: { words: string[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Reduced motion: no typing, just swap whole words slowly.
    if (reduceMotion) {
      const id = setTimeout(() => {
        const next = (index + 1) % words.length;
        setIndex(next);
        setText(words[next]);
        setDeleting(false);
      }, STATIC_SWAP_MS);
      return () => clearTimeout(id);
    }

    const word = words[index];
    let id: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      id = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && text === "") {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      }, NEXT_WORD_MS);
    } else {
      id = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? DELETE_MS : TYPE_MS,
      );
    }

    return () => clearTimeout(id);
  }, [text, deleting, index, words, reduceMotion]);

  return (
    <>
      {/* Screen readers get the full list once instead of every keystroke. */}
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="text-accent">
        {text}
        <span className="animate-blink ms-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] rounded-sm bg-accent" />
      </span>
    </>
  );
}
