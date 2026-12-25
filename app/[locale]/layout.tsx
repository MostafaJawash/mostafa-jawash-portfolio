import type { Metadata, Viewport } from "next";
import { Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Providers } from "@/components/Providers";
import { Starfield } from "@/components/Starfield";
import { getDictionary, getDirection, isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

// Applies the saved theme before first paint. Dark is the default.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: "Mostafa Jawash Portfolio",
    authors: [{ name: "Mostafa Jawash", url: siteUrl }],
    creator: "Mostafa Jawash",
    keywords: [
      "Mostafa Jawash",
      "مصطفى جواش",
      "Full-Stack Developer",
      "DevOps Engineer",
      "Software Engineer",
      "FastAPI",
      "Python",
      "Next.js",
      "React",
      "Flutter",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "MongoDB",
      "Zabbix",
      "Grafana",
      "Syria",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "profile",
      firstName: "Mostafa",
      lastName: "Jawash",
      title: meta.title,
      description: meta.description,
      url: `/${locale}`,
      siteName: "Mostafa Jawash",
      locale: meta.ogLocale,
      alternateLocale: locale === "en" ? "ar_SY" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060a13" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
  ],
  colorScheme: "dark light",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`dark ${jakarta.variable} ${cairo.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <div className="page-bg" aria-hidden="true" />
        <Starfield />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
