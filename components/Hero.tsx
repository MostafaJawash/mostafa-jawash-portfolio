import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { Typewriter } from "@/components/Typewriter";
import { heroOrbits, type OrbitIcon } from "@/data/skills";
import { ZabbixIcon } from "@/components/icons/BrandIcons";
import type { Dictionary } from "@/lib/i18n";
import { cvPath, profileImage, skillIcon } from "@/lib/site";

// Entrance animations here are CSS-only so the hero (and its LCP image) shows before hydration.
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="order-2 text-center lg:order-1 lg:text-start">
          <p
            className="animate-fade-up glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm font-medium text-fg"
            style={delay(0)}
          >
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {dict.status}
          </p>

          <h1 id="hero-title" className="animate-fade-up mt-6 text-fg" style={delay(80)}>
            <span className="block text-lg font-medium text-muted sm:text-xl">{dict.greeting}</span>
            <span className="text-gradient mt-1 block text-5xl leading-[1.1] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              {dict.name}
            </span>
          </h1>

          <p
            className="animate-fade-up mt-4 min-h-[1.5em] text-xl font-semibold text-fg sm:text-2xl"
            style={delay(160)}
          >
            <Typewriter words={dict.roles} />
          </p>

          <p
            className="animate-fade-up mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
            style={delay(240)}
          >
            {dict.tagline}
          </p>

          <p
            className="animate-fade-up mt-3 inline-flex items-center gap-1.5 text-sm text-muted"
            style={delay(280)}
          >
            <MapPin size={15} aria-hidden="true" className="text-accent" />
            {dict.location}
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            style={delay(320)}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg shadow-[0_8px_30px_-6px_var(--glow)] transition hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              {dict.viewWork}
              <ArrowDown size={16} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={cvPath}
              download="Mostafa-Jawash-CV.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Download size={16} aria-hidden="true" />
              {dict.downloadCv}
            </a>
          </div>
        </div>

        <div className="animate-fade-up order-1 flex justify-center lg:order-2" style={delay(120)}>
          <PhotoOrbit photoAlt={dict.photoAlt} techLabel={dict.techLabel} />
        </div>
      </div>
    </section>
  );
}

type CSSVars = CSSProperties & Record<`--${string}`, string>;

/**
 * Profile photo with two rings of tech icons orbiting it in opposite directions.
 * The rings' radius "breathes" while they spin, giving a spiral motion.
 * Hovering pauses the orbit and enlarges the icon under the cursor.
 */
function PhotoOrbit({ photoAlt, techLabel }: { photoAlt: string; techLabel: string }) {
  return (
    <div
      className="orbit-wrap animate-float-soft relative [--icon:1.75rem] [--photo:min(11rem,40vw)] sm:[--icon:2.25rem] sm:[--photo:14rem] lg:[--icon:2.5rem] lg:[--photo:16rem]"
      style={{ width: "calc(var(--photo) + var(--icon) * 5.6)", height: "calc(var(--photo) + var(--icon) * 5.6)" } as CSSVars}
    >
      {/* Faint orbit tracks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 m-auto rounded-full border border-dashed border-line"
        style={{ width: "calc(var(--photo) + var(--icon) * 1.6)", height: "calc(var(--photo) + var(--icon) * 1.6)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 m-auto rounded-full border border-dashed border-line"
        style={{ width: "calc(var(--photo) + var(--icon) * 4.2)", height: "calc(var(--photo) + var(--icon) * 4.2)" }}
      />

      {/* Photo */}
      <div className="absolute inset-0 m-auto size-[var(--photo)]">
        <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-accent/25 blur-3xl dark:bg-accent/20" />
        <div
          aria-hidden="true"
          className="animate-spin-slow absolute -inset-1.5 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, var(--accent), transparent 30%, #6366f1 55%, transparent 75%, var(--accent))",
          }}
        />
        <div className="absolute inset-0 rounded-full bg-bg p-1.5">
          <div className="relative size-full overflow-hidden rounded-full ring-1 ring-line">
            <Image
              src={profileImage}
              alt={photoAlt}
              fill
              preload
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 176px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div role="group" aria-label={techLabel}>
        <OrbitRing
          icons={heroOrbits.inner}
          reverse
          style={{
            "--orbit-min": "calc(var(--photo) / 2 + var(--icon) * 0.7)",
            "--orbit-max": "calc(var(--photo) / 2 + var(--icon) * 0.9)",
            "--orbit-duration": "45s",
            "--breathe-duration": "7s",
          }}
        />
        <OrbitRing
          icons={heroOrbits.outer}
          style={{
            "--orbit-min": "calc(var(--photo) / 2 + var(--icon) * 1.9)",
            "--orbit-max": "calc(var(--photo) / 2 + var(--icon) * 2.3)",
            "--orbit-duration": "70s",
            "--breathe-duration": "9s",
          }}
        />
      </div>
    </div>
  );
}

function OrbitRing({ icons, reverse, style }: { icons: OrbitIcon[]; reverse?: boolean; style: CSSVars }) {
  return (
    <ul className="orbit" data-reverse={reverse ? "" : undefined} style={style} dir="ltr">
      {icons.map((icon, i) => (
        <li key={icon.id} className="orbit-item" style={{ "--angle": `${(360 / icons.length) * i}deg` } as CSSVars}>
          <span className="orbit-counter">
            <span className="group/orb relative block size-full transition duration-300 hover:z-10 hover:scale-125 hover:drop-shadow-[0_0_14px_var(--glow)]">
              {icon.id === "zabbix" ? (
                <ZabbixIcon className="size-full" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={skillIcon(icon.id)}
                  alt={icon.name}
                  width={44}
                  height={44}
                  decoding="async"
                  draggable={false}
                  className="size-full rounded-xl"
                />
              )}
              <span className="pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-md bg-card-strong px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-fg opacity-0 shadow-soft ring-1 ring-line transition group-hover/orb:opacity-100">
                {icon.name}
              </span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
