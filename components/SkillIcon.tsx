import {
  Activity,
  Anchor,
  AppWindow,
  Boxes,
  Database,
  Headset,
  Infinity as InfinityIcon,
  Languages,
  Layers,
  Repeat,
  Shapes,
  ShieldCheck,
  Ticket,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ZabbixIcon } from "@/components/icons/BrandIcons";
import type { LucideSkillIcon, Skill } from "@/data/skills";
import { skillIcon } from "@/lib/site";
import { cn } from "@/lib/utils";

const lucideSkillIcons: Record<LucideSkillIcon, LucideIcon> = {
  api: Webhook,
  shield: ShieldCheck,
  hooks: Anchor,
  bloc: Boxes,
  getx: Zap,
  sql: Database,
  cicd: InfinityIcon,
  architecture: Layers,
  patterns: Shapes,
  agile: Repeat,
  i18n: Languages,
  monitoring: Activity,
  ticket: Ticket,
  portal: AppWindow,
  support: Headset,
};

type SkillIconProps = {
  icon: Skill["icon"];
  size?: number;
  className?: string;
  /** Load eagerly (above-the-fold icons). */
  eager?: boolean;
};

export function SkillIcon({ icon, size = 36, className, eager }: SkillIconProps) {
  if (icon.type === "brand") {
    return <ZabbixIcon width={size} height={size} className={cn("shrink-0", className)} />;
  }

  if (icon.type === "skillicons") {
    return (
      // skillicons.dev serves SVGs; a plain <img> avoids running them through the image optimizer.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={skillIcon(icon.id)}
        alt=""
        width={size}
        height={size}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn("shrink-0 rounded-lg", className)}
      />
    );
  }

  const Icon = lucideSkillIcons[icon.id];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-lg bg-accent/12 text-accent ring-1 ring-accent/25",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Icon size={Math.round(size * 0.55)} strokeWidth={2} />
    </span>
  );
}
