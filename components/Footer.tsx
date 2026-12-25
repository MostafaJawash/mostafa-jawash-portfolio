import { ArrowUp } from "lucide-react";
import { socials } from "@/components/socials";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Footer({ dict, contactDict }: { dict: Dictionary["footer"]; contactDict: Dictionary["contact"] }) {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted">{dict.rights}</p>

        <ul aria-label={dict.social} className="flex items-center gap-2">
          {socials.map(({ id, href, Icon, hover, external }) => (
            <li key={id}>
              <a
                href={href}
                aria-label={contactDict[id]}
                title={contactDict[id]}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "grid size-10 place-items-center rounded-full border border-line text-muted transition duration-200 hover:-translate-y-0.5",
                  hover,
                )}
              >
                <Icon width={17} height={17} />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#home"
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
        >
          {dict.backToTop}
          <ArrowUp size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
