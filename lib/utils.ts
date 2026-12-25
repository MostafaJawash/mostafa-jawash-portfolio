import type { CSSProperties } from "react";
import type { Locale, Localized } from "@/lib/i18n";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Pick the right language from a value that is either plain or localized. */
export function pick<T>(value: T | Localized<T>, locale: Locale): T {
  if (value && typeof value === "object" && "en" in value && "ar" in value) {
    return (value as Localized<T>)[locale];
  }
  return value as T;
}

/** Replace `{name}` placeholders in a message. */
export function format(message: string, values: Record<string, string | number>) {
  return message.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}

/**
 * Pluralize using the language's plural rules (Arabic has six forms).
 * `forms` holds the messages keyed by Intl plural category, with `other` as fallback.
 */
export function plural(forms: Record<string, string>, count: number, locale: Locale) {
  const category = new Intl.PluralRules(locale).select(count);
  return format(forms[category] ?? forms.other, { count });
}

/**
 * Style for `.animate-float` / `.animate-float-soft`. A negative delay derived from `seed`
 * starts each element mid-animation, so neighbours float out of sync.
 */
export function floatStyle(seed: number, duration = 6): CSSProperties {
  return {
    "--float-delay": `-${((seed * 1.37) % duration).toFixed(2)}s`,
    "--float-duration": `${duration}s`,
  } as CSSProperties;
}
