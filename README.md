# Mostafa Jawash — Portfolio

Bilingual (English / العربية) personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion (Framer Motion) and lucide-react.

- `/en` and `/ar` routes (`/` redirects to `/en`), full RTL layout for Arabic
- Dark theme by default with a light-mode toggle (remembered per browser)
- Sections: Hero · Selected Work (filterable) · How I Ship (DevOps pipeline + terminal) · Experience & Education · Skills · Contact · Footer
- SEO: per-language metadata, hreflang alternates, generated Open Graph image, sitemap, robots, JSON-LD, favicon

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000  → redirects to /en
```

Production check:

```bash
npm run build
npm start
```

## Where things live

```
app/
  [locale]/layout.tsx         <html lang/dir>, fonts, theme script, metadata
  [locale]/page.tsx           the single page (composes all sections)
  [locale]/opengraph-image.tsx  social share image (uses your photo)
  global-not-found.tsx        404 page
  sitemap.ts · robots.ts · icon.svg · apple-icon.png · globals.css
components/                   one file per section + small UI pieces
data/
  projects.ts                 ← your projects (EN + AR)
  experience.ts               ← work timeline + education
  skills.ts                   ← skill categories and icons
messages/
  en.json · ar.json           ← all interface text
lib/
  i18n.ts                     locales and dictionary loading
  site.ts                     ← contact links, site URL, CV path
proxy.ts                      redirects paths without a locale to /en
public/
  cv.pdf                      ← your CV (the "Download CV" button)
  images/profile.jpg          ← your photo (square works best)
  images/projects/<slug>/     ← project galleries: 01.webp, 02.webp … (first = cover)
```

## Replacing files

- **Photo:** overwrite `public/images/profile.jpg` (square, at least 720×720).
- **CV:** overwrite `public/cv.pdf`. It downloads as `Mostafa-Jawash-CV.pdf`.
- **Project images:** each project has a folder `public/images/projects/<slug>/` with `01.webp`, `02.webp`, … The first image is the card cover; all of them appear in the gallery. 16:9 images around 2000×1125 work best. Saydaliyati and E-Commerce currently use illustrative mockups (the gallery labels them as such) — replace them with real screenshots when you have them and remove `illustrative: true` in `data/projects.ts`.

## Add a new project

1. Put its images in `public/images/projects/my-project/` as `01.webp`, `02.webp`, …
2. Add an entry to `data/projects.ts` (one caption per image, in order):

```ts
{
  slug: "my-project",
  title: { en: "My Project", ar: "مشروعي" },
  description: { en: "What it does…", ar: "ماذا يفعل…" },
  tags: ["Next.js", "FastAPI", "Docker"],
  images: gallery("my-project", [
    { en: "Home page", ar: "الصفحة الرئيسية" },
    { en: "Dashboard", ar: "لوحة التحكم" },
  ]),
  links: { demo: "https://…", github: "https://github.com/MostafaJawash/…" },
},
```

Filter chips and the project counter update automatically. Without `links`, the card shows a **Private** badge; set `status: "coming-soon"` to show **Coming soon** instead. To translate a tag in Arabic, add it to `projects.tagLabels` in `messages/ar.json`.

## Edit text

All interface text is in `messages/en.json` and `messages/ar.json` (same keys in both; TypeScript will complain if Arabic is missing a key). Experience, education and skills are in the `data/` files.

The **My Work Experience** section is generated from `data/experience.ts`: each company becomes a timeline card *and* a story (the circles at the top). A company with several `roles` (newest first) shows them as a career progression. Education entries become stories too.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repository.
3. Keep the defaults (framework is detected as Next.js) and click **Deploy**.

No environment variables are required: the site URL used in the sitemap and social tags is taken from Vercel automatically. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in the project's Environment Variables and redeploy.
