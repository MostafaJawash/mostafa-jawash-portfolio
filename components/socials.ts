import type { ComponentType, SVGProps } from "react";
import { contact } from "@/lib/site";
import { GitHubIcon, GmailIcon, LinkedInIcon, TelegramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";

export type Social = {
  id: "gmail" | "whatsapp" | "telegram" | "linkedin" | "github";
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Hover classes using the brand's official color. */
  hover: string;
  external: boolean;
};

export const socials: Social[] = [
  {
    id: "gmail",
    href: `mailto:${contact.email}`,
    Icon: GmailIcon,
    hover: "hover:bg-gmail hover:border-gmail hover:text-white focus-visible:bg-gmail focus-visible:text-white",
    external: false,
  },
  {
    id: "whatsapp",
    href: contact.whatsapp,
    Icon: WhatsAppIcon,
    hover: "hover:bg-whatsapp hover:border-whatsapp hover:text-white focus-visible:bg-whatsapp focus-visible:text-white",
    external: true,
  },
  {
    id: "telegram",
    href: contact.telegram,
    Icon: TelegramIcon,
    hover: "hover:bg-telegram hover:border-telegram hover:text-white focus-visible:bg-telegram focus-visible:text-white",
    external: true,
  },
  {
    id: "linkedin",
    href: contact.linkedin,
    Icon: LinkedInIcon,
    hover: "hover:bg-linkedin hover:border-linkedin hover:text-white focus-visible:bg-linkedin focus-visible:text-white",
    external: true,
  },
  {
    id: "github",
    href: contact.github,
    Icon: GitHubIcon,
    hover: "hover:bg-fg hover:border-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg",
    external: true,
  },
];
