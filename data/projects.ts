import type { Localized } from "@/lib/i18n";

export type ProjectImage = {
  src: string;
  alt: Localized;
};

export type Project = {
  /** Used as the React key and the image folder: public/images/projects/<slug>/ */
  slug: string;
  title: Localized;
  description: Localized;
  /** Tech/feature tags. Filter chips are generated automatically from these. */
  tags: string[];
  /** Gallery images, in order. The first one is the card cover. */
  images: ProjectImage[];
  /** True when the gallery shows illustrative mockups rather than real screenshots. */
  illustrative?: boolean;
  /** Optional links. When none are set, the `status` badge is shown instead. */
  links?: { demo?: string; github?: string };
  status?: "private" | "coming-soon";
};

/** Builds `/images/projects/<slug>/01.webp, 02.webp …` with one caption per image. */
const gallery = (slug: string, captions: Localized[]): ProjectImage[] =>
  captions.map((alt, i) => ({ src: `/images/projects/${slug}/${String(i + 1).padStart(2, "0")}.webp`, alt }));

/**
 * To add a project: copy one of the objects below, give it a new `slug`,
 * put its images in public/images/projects/<slug>/ as 01.webp, 02.webp … (16:9 works best),
 * and fill in the English + Arabic text. Order here is the order on the page.
 */
export const projects: Project[] = [
  {
    slug: "solar-hub",
    title: {
      en: "Solar Hub — Renewable Energy Marketplace",
      ar: "Solar Hub — سوق الطاقة المتجددة",
    },
    description: {
      en: "A marketplace connecting consumers, vendors and technicians in Syria's solar energy market. Includes a Flutter mobile app plus Next.js vendor and admin portals, powered by a FastAPI backend with role-based access control across 4 user types, an analytics dashboard, and an AI chatbot that recommends suitable solar systems. Containerized with Docker.",
      ar: "منصة تجمع المستهلكين والبائعين والفنيين في سوق الطاقة الشمسية في سوريا. تضم تطبيق موبايل بـ Flutter، وبوابتين للبائعين والإدارة بـ Next.js، وتعمل على نظام خلفي بـ FastAPI مع صلاحيات وصول حسب الدور لأربعة أنواع من المستخدمين، ولوحة تحليلات، ومساعد ذكي (Chatbot) يقترح أنظمة الطاقة الشمسية المناسبة. المشروع مُغلّف بالكامل باستخدام Docker.",
    },
    tags: ["Flutter", "Next.js", "FastAPI", "MySQL", "Docker", "AI", "Dashboard", "RBAC"],
    images: gallery("solar-hub", [
      { en: "Mobile app home: shortcuts, offers, best sellers and blog", ar: "الصفحة الرئيسية للتطبيق: اختصارات وعروض والأكثر مبيعاً والمدونة" },
      { en: "Stores and products: browse stores, compare products, discounts", ar: "المتاجر والمنتجات: تصفّح المتاجر وقارن المنتجات والعروض" },
      { en: "Placing a product order: cart, shipping and order tracking", ar: "إنشاء طلب منتج: السلة والشحن وتتبّع الطلب" },
      { en: "Booking a technical service: compare workshops, pick a date and time", ar: "طلب خدمة فنية: قارن الورش واختر التاريخ والوقت" },
      { en: "In-app AI assistant that suggests a system within your budget", ar: "المساعد الذكي داخل التطبيق يقترح المنظومة الأنسب ضمن ميزانيتك" },
      { en: "Used solar systems marketplace: sell or buy used equipment", ar: "سوق الأنظمة الشمسية المستعملة: بيع واشترِ المعدات المستعملة" },
      { en: "Complaints and support: submit a complaint and follow it to resolution", ar: "الشكاوى والدعم: قدّم شكواك وتابعها حتى الحل" },
      { en: "Merchant web dashboard: products, orders, promotions and complaints", ar: "لوحة التاجر على الويب: المنتجات والطلبات والعروض والشكاوى" },
      { en: "Technician platform: requests, services, pricing and campaigns", ar: "منصة الفني: الطلبات والخدمات والأسعار والحملات" },
      { en: "Technician platform: schedule, reviews and professional profile", ar: "منصة الفني: الجدولة والتقييمات والملف المهني" },
      { en: "Admin console: platform overview, homepage content and stores", ar: "لوحة المشرف: نظرة عامة ومحتوى الصفحة الرئيسية والمتاجر" },
      { en: "Admin console: service requests, technicians, experts and blog", ar: "لوحة المشرف: طلبات الخدمات والفنيون والخبراء والمدونة" },
    ]),
    status: "private",
  },
  {
    slug: "saydaliyati",
    title: {
      en: "Saydaliyati — Pharmacy Management System",
      ar: "صيدليتي — نظام إدارة الصيدليات",
    },
    description: {
      en: "A complete pharmacy management system covering stock in/out, invoicing, inventory audits and point-of-sale. Features batch and expiry-date tracking with low-stock alerts, replacing manual stock checks.",
      ar: "نظام متكامل لإدارة الصيدليات يغطي حركة المخزون دخولًا وخروجًا، والفوترة، وجرد المخزون، ونقاط البيع. يتتبّع الدفعات وتواريخ انتهاء الصلاحية مع تنبيهات عند انخفاض المخزون، ليحلّ محلّ الجرد اليدوي.",
    },
    tags: ["FastAPI", "MySQL", "Flutter", "React", "REST API", "Dashboard"],
    images: gallery("saydaliyati", [
      { en: "Dashboard and mobile app with daily alerts", ar: "لوحة التحكم وتطبيق الموبايل مع تنبيهات اليوم" },
      { en: "Batches, expiry dates and barcode stock audit", ar: "الدفعات وتواريخ الصلاحية وجرد المخزون بالباركود" },
      { en: "Point of sale and printable invoices", ar: "نقطة البيع والفواتير القابلة للطباعة" },
    ]),
    illustrative: true,
    status: "private",
  },
  {
    slug: "e-commerce",
    title: {
      en: "E-Commerce Platform",
      ar: "منصة تجارة إلكترونية",
    },
    description: {
      en: "A full online store with product search, cart, checkout and order tracking, plus an admin panel for managing products and orders, with web (Next.js) and mobile (Flutter) clients.",
      ar: "متجر إلكتروني متكامل يتيح البحث عن المنتجات وسلة التسوق وإتمام الشراء وتتبّع الطلبات، مع لوحة إدارة للمنتجات والطلبات، وواجهتين للويب (Next.js) والموبايل (Flutter).",
    },
    tags: ["Next.js", "Flutter", "FastAPI", "MySQL", "REST API"],
    images: gallery("e-commerce", [
      { en: "Web storefront (Next.js) and mobile app (Flutter)", ar: "واجهة المتجر على الويب (Next.js) وتطبيق الموبايل (Flutter)" },
      { en: "Cart, checkout and live order tracking", ar: "السلة وإتمام الشراء وتتبّع الطلب" },
      { en: "Store admin panel: orders and products", ar: "لوحة إدارة المتجر: الطلبات والمنتجات" },
    ]),
    illustrative: true,
    status: "private",
  },
  {
    slug: "mataabe-alamal",
    title: {
      en: "Al-Amal Modern Printing — Company Website",
      ar: "شركة مطابع الأمل الحديثة — موقع الشركة",
    },
    description: {
      en: "A fully Arabic, responsive website for a printing company in Saudi Arabia: a services catalogue (stickers, banners, boxes, stamps, brochures, business cards), a coverage map linked to Google Maps, WhatsApp contact, and dedicated landing pages built for local search.",
      ar: "موقع عربي متجاوب بالكامل لشركة طباعة في السعودية: كتالوج للخدمات (ستكرات، بنرات، بوكسات، أختام، بروشورات، كروت شخصية)، وخريطة تغطية مرتبطة بخرائط Google، وتواصل مباشر عبر واتساب، وصفحات مخصّصة لتحسين الظهور في البحث المحلي.",
    },
    tags: ["Next.js", "React", "SEO", "Responsive", "RTL"],
    images: gallery("mataabe-alamal", [
      { en: "Home page on desktop and mobile", ar: "الصفحة الرئيسية على الكمبيوتر والموبايل" },
      { en: "Printing services and products section", ar: "قسم خدمات ومنتجات الطباعة" },
    ]),
    links: { demo: "https://mataabe-alamal.vercel.app/" },
  },
  {
    slug: "lara-printing",
    title: {
      en: "Lara Advertising & Printing — Company Website",
      ar: "شركة لارا للطباعة والإعلان — موقع الشركة",
    },
    description: {
      en: "An Arabic RTL website for an advertising and printing company in Riyadh: services catalogue, about section, Google Maps location, WhatsApp and phone contact, with local SEO and LocalBusiness structured data.",
      ar: "موقع عربي لشركة دعاية وطباعة في الرياض: كتالوج للخدمات، وقسم تعريفي، وموقع الشركة على خرائط Google، وتواصل عبر واتساب والهاتف، مع تحسين للبحث المحلي وبيانات منظّمة (LocalBusiness).",
    },
    tags: ["React", "Vite", "SEO", "Responsive", "RTL"],
    images: gallery("lara-printing", [
      { en: "Home page on desktop and mobile", ar: "الصفحة الرئيسية على الكمبيوتر والموبايل" },
      { en: "About section, map location and services", ar: "قسم من نحن والموقع على الخريطة والخدمات" },
    ]),
    links: { demo: "https://lara-advertising-printing.vercel.app/" },
  },
];
