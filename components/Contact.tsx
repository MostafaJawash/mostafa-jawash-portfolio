import { Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { socials } from "@/components/socials";
import type { Dictionary } from "@/lib/i18n";
import { contact } from "@/lib/site";
import { cn, floatStyle } from "@/lib/utils";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="glass relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
          />
          <div className="relative">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-accent uppercase">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {dict.eyebrow}
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
            </p>
            <h2 id="contact-title" className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl">
              {dict.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">{dict.subtitle}</p>

            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {socials.map(({ id, href, Icon, hover, external }, i) => (
                <li key={id} className="animate-float-soft" style={floatStyle(i * 1.6, 6)}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "group inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-fg transition duration-200 hover:-translate-y-0.5 hover:shadow-lg",
                      hover,
                    )}
                  >
                    <Icon width={18} height={18} className="transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[360deg]" />
                    {dict[id]}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-muted">
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-2 transition hover:text-accent"
                aria-label={`${dict.phone}: ${contact.phone}`}
              >
                <Phone size={15} aria-hidden="true" />
                <span dir="ltr">{contact.phone}</span>
              </a>
              <span className="mx-3 text-line" aria-hidden="true">|</span>
              <a href={`mailto:${contact.email}`} className="transition hover:text-accent">
                {contact.email}
              </a>
            </p>

            <p className="mt-10 text-2xl font-bold text-gradient sm:text-3xl">{dict.letsConnect} 👋</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
