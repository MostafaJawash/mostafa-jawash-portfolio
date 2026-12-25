import { Fragment } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Terminal } from "@/components/Terminal";
import type { Dictionary } from "@/lib/i18n";
import { skillIcon } from "@/lib/site";
import { floatStyle } from "@/lib/utils";

const stepIcons: Record<string, string> = {
  code: "git",
  ci: "gitlab",
  build: "docker",
  deploy: "kubernetes",
  monitor: "grafana",
};

export function Pipeline({ dict }: { dict: Dictionary["pipeline"] }) {
  return (
    <section id="pipeline" aria-labelledby="pipeline-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="pipeline-title" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />

        <ol className="flex flex-col items-stretch lg:flex-row">
          {dict.steps.map((step, i) => (
            <Fragment key={step.id}>
              {i > 0 && (
                <li aria-hidden="true" className="flow-y mx-auto h-8 w-0.5 shrink-0 lg:flow-x lg:mx-0 lg:my-auto lg:h-0.5 lg:w-8" />
              )}
              <Reveal as="li" delay={i * 0.08} className="lg:flex-1">
                <div className="animate-float-soft h-full" style={floatStyle(i * 1.9, 7)}>
                  <div className="glass group relative flex h-full items-start gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_-18px_var(--glow)] lg:flex-col">
                    <span className="absolute end-4 top-4 font-mono text-xs font-semibold text-muted/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skillIcon(stepIcons[step.id])}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="size-11 shrink-0 rounded-xl transition-transform duration-700 ease-out group-hover:scale-115 group-hover:rotate-[360deg]"
                    />
                    <div>
                      <h3 className="font-bold text-fg">
                        {step.title} <span className="font-medium text-accent">· {step.tool}</span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Fragment>
          ))}
        </ol>

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div className="animate-float-soft" style={floatStyle(3, 9)}>
            <Terminal title={dict.terminalTitle} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
