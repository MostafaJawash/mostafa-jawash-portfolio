import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillIcon } from "@/components/SkillIcon";
import { skillCategories } from "@/data/skills";
import type { Dictionary, Locale } from "@/lib/i18n";
import { floatStyle, pick } from "@/lib/utils";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary["skills"] }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="skills-title" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 2) * 0.08}>
              <div className="animate-float-soft h-full" style={floatStyle(i * 2.3, 8)}>
                <div className="glass h-full rounded-2xl p-6">
                  <h3 className="mb-5 flex items-center gap-3 font-bold text-fg">
                    <span aria-hidden="true" className="h-5 w-1 rounded-full bg-accent" />
                    {dict.categories[category.id]}
                  </h3>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {category.skills.map((skill, j) => {
                      const name = pick(skill.name, locale);
                      return (
                        <li
                          key={name}
                          className="group flex items-center gap-3 rounded-xl border border-line bg-card-strong/40 p-3 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-accent/5 hover:shadow-[0_10px_30px_-12px_var(--glow)]"
                        >
                          <span className="animate-float inline-flex" style={floatStyle(i * 7 + j)}>
                            {/* On hover the icon does a full spin and pops */}
                            <span className="inline-flex transition-transform duration-700 ease-out group-hover:scale-115 group-hover:rotate-[360deg]">
                              <SkillIcon icon={skill.icon} size={32} />
                            </span>
                          </span>
                          <span className="min-w-0 text-sm leading-tight font-medium [overflow-wrap:anywhere] text-fg transition-colors group-hover:text-accent">
                            {name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <p className="glass animate-float-soft inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-muted">
            <Sparkles size={16} className="text-accent" aria-hidden="true" />
            {dict.footer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
