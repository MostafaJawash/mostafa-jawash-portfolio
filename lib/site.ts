// Production URL: set NEXT_PUBLIC_SITE_URL to your custom domain if you have one.
// On Vercel, VERCEL_PROJECT_PRODUCTION_URL is provided automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const contact = {
  email: "mostafajawash1@gmail.com",
  phone: "+963954345865",
  whatsapp: "https://wa.me/963954345865",
  telegram: "https://t.me/+963954345865",
  linkedin: "https://www.linkedin.com/in/mostafa-jawash-566046339",
  github: "https://github.com/MostafaJawash",
} as const;

export const cvPath = "/cv.pdf";
export const profileImage = "/images/profile.jpg";

export const skillIcon = (id: string) => `https://skillicons.dev/icons?i=${id}`;
