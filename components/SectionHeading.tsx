import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export function SectionHeading({ id, eyebrow, title, subtitle, children }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-accent uppercase">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={id} className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
      </div>
      {children}
    </Reveal>
  );
}
