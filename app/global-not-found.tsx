import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "404 | Mostafa Jawash",
  description: "This page could not be found.",
};

// Shown for any URL that matches no route. It bypasses the [locale] layout,
// so it carries its own <html>, styles and (dark) theme.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${jakarta.variable}`}>
      <body className="grid min-h-dvh place-items-center px-4 antialiased">
        <div className="page-bg" aria-hidden="true" />
        <main className="text-center">
          <p className="font-mono text-7xl font-extrabold text-accent">404</p>
          <h1 className="mt-4 text-2xl font-bold text-fg">Page not found</h1>
          <p className="mt-2 text-muted" lang="ar" dir="rtl">
            الصفحة غير موجودة
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/en" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg">
              Back home
            </Link>
            <Link href="/ar" lang="ar" className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-fg">
              الرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
