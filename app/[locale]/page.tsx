import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Pipeline } from "@/components/Pipeline";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { contact, siteUrl } from "@/lib/site";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  // Structured data so search engines understand who this page is about.
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mostafa Jawash",
    jobTitle: "Software Engineer | Full-Stack Developer | DevOps",
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/images/profile.jpg`,
    email: `mailto:${contact.email}`,
    address: { "@type": "PostalAddress", addressCountry: "SY" },
    worksFor: { "@type": "Organization", name: "Cellusys" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Damascus University" },
      { "@type": "CollegeOrUniversity", name: "University of the People" },
    ],
    sameAs: [contact.linkedin, contact.github],
    knowsAbout: ["Python", "FastAPI", "React", "Next.js", "Flutter", "Docker", "Kubernetes", "MySQL", "PostgreSQL", "MongoDB", "Zabbix", "Grafana", "CI/CD"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar locale={locale} dict={{ nav: dict.nav, theme: dict.theme, language: dict.language }} />
      <main id="main">
        <Hero dict={dict.hero} />
        <Projects locale={locale} dict={dict.projects} />
        <Pipeline dict={dict.pipeline} />
        <Experience locale={locale} dict={dict.experience} about={dict.about} />
        <Skills locale={locale} dict={dict.skills} />
        <Contact dict={dict.contact} />
      </main>
      <Footer dict={dict.footer} contactDict={dict.contact} />
    </>
  );
}
