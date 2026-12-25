"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

const script: Line[] = [
  { kind: "cmd", text: "git push origin main" },
  { kind: "out", text: "→ GitLab CI pipeline triggered: build · test · deploy" },
  { kind: "cmd", text: "docker build -t api:latest ." },
  { kind: "ok", text: "✔ Successfully built api:latest" },
  { kind: "cmd", text: "kubectl apply -f deployment.yaml" },
  { kind: "out", text: "deployment.apps/api configured" },
  { kind: "cmd", text: "kubectl get pods" },
  { kind: "out", text: "NAME                  READY   STATUS    RESTARTS" },
  { kind: "ok", text: "api-6f9c7d8b5-x2k4p   1/1     Running   0" },
];

const TYPE_MS = 45;
const OUTPUT_MS = 350;
const RESTART_MS = 4000;

/**
 * A decorative terminal: commands are typed character by character,
 * their output appears right after. Loops while visible.
 */
export function Terminal({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  // `line` = index of the line being written, `chars` = characters typed on it.
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let id: ReturnType<typeof setTimeout>;

    if (line >= script.length) {
      id = setTimeout(() => {
        setLine(0);
        setChars(0);
      }, RESTART_MS);
    } else if (script[line].kind === "cmd" && chars < script[line].text.length) {
      id = setTimeout(() => setChars((c) => c + 1), TYPE_MS);
    } else {
      id = setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, OUTPUT_MS);
    }
    return () => clearTimeout(id);
  }, [inView, reduceMotion, line, chars]);

  const shownLines = reduceMotion ? script.length : line;

  return (
    <div
      ref={ref}
      dir="ltr"
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-line bg-[#0a0f1a] text-start shadow-soft"
    >
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ms-3 font-mono text-xs text-slate-400">{title}</span>
      </div>
      <pre className="min-h-[19rem] overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300">
        {script.slice(0, shownLines).map((l, i) => (
          <TerminalLine key={i} line={l} text={l.text} />
        ))}
        {!reduceMotion && line < script.length && (
          <TerminalLine line={script[line]} text={script[line].kind === "cmd" ? script[line].text.slice(0, chars) : ""} cursor />
        )}
        {!reduceMotion && line >= script.length && <TerminalLine line={{ kind: "cmd", text: "" }} text="" cursor />}
      </pre>
    </div>
  );
}

function TerminalLine({ line, text, cursor }: { line: Line; text: string; cursor?: boolean }) {
  if (line.kind !== "cmd" && !cursor) {
    return <div className={line.kind === "ok" ? "text-emerald-400" : "text-slate-400"}>{text}</div>;
  }
  if (line.kind !== "cmd") return null;
  return (
    <div>
      <span className="text-emerald-400">mostafa@prod</span>
      <span className="text-slate-500">:</span>
      <span className="text-cyan-400">~</span>
      <span className="text-slate-500">$ </span>
      <span className="text-slate-100">{text}</span>
      {cursor && <span className="animate-blink ms-0.5 inline-block h-4 w-2 translate-y-0.5 bg-cyan-400" />}
    </div>
  );
}
