import type { Localized } from "@/lib/i18n";

export type Role = {
  title: Localized;
  /** Display strings; `null` end means "Present". */
  start: string;
  end: string | null;
  bullets?: Localized<string[]>;
};

export type Experience = {
  id: string;
  company: Localized;
  location?: Localized;
  kind: "work" | "volunteer" | "training";
  /** Short monogram and brand-ish color for the avatar and story theme. */
  initials: string;
  color: string;
  /** Newest role first. Several roles = career progression inside one company. */
  roles: Role[];
};

export const experience: Experience[] = [
  {
    id: "cellusys",
    company: { en: "Cellusys", ar: "Cellusys" },
    kind: "work",
    initials: "CS",
    color: "#22d3ee",
    roles: [
      {
        title: { en: "NOC Engineer", ar: "مهندس NOC" },
        start: "09/2026",
        end: null,
        bullets: {
          en: [
            "Monitor systems and services in detail, making sure every component is healthy and working as expected.",
            "Provide technical support, troubleshooting issues and following them through to resolution.",
          ],
          ar: [
            "مراقبة الأنظمة والخدمات بكل تفاصيلها، والتأكد من سلامتها ومن أن كل مكوّن يعمل كما يجب.",
            "تقديم الدعم الفني ومعالجة المشكلات التقنية ومتابعتها حتى الحل.",
          ],
        },
      },
      {
        title: { en: "Software Engineer — DCH Operations", ar: "مهندس برمجيات — عمليات DCH" },
        start: "2025",
        end: "09/2026",
        bullets: {
          en: [
            "Supported day-to-day DCH (Data Clearing House) operations, handling roaming data files and ensuring accurate, on-time processing for operator partners.",
            "Monitored system health and processing jobs, investigating and resolving issues before client impact.",
            "Built and maintained internal tools to automate operational tasks and reduce manual effort.",
            "Developed and improved the DCH system, working hands-on with it to keep it running at a high standard.",
          ],
          ar: [
            "دعم العمليات اليومية لغرفة مقاصّة البيانات (DCH)، ومعالجة ملفات بيانات التجوال وضمان معالجتها بدقة وفي الوقت المحدد لشركاء المشغّلين.",
            "مراقبة صحة الأنظمة ومهام المعالجة، وتحليل المشكلات وحلّها قبل أن تؤثر على العملاء.",
            "بناء أدوات داخلية وصيانتها لأتمتة المهام التشغيلية وتقليل الجهد اليدوي.",
            "تطوير نظام DCH وتحسينه والعمل عليه بشكل مباشر للحفاظ على أدائه بأعلى مستوى.",
          ],
        },
      },
    ],
  },
  {
    id: "phoenician",
    company: { en: "Phoenician Company", ar: "شركة Phoenician" },
    location: { en: "Tartus, Syria", ar: "طرطوس، سوريا" },
    kind: "work",
    initials: "PH",
    color: "#a78bfa",
    roles: [
      {
        title: { en: "Front-End Developer (Flutter)", ar: "مطوّر واجهات أمامية (Flutter)" },
        start: "02/2025",
        end: "06/2025",
        bullets: {
          en: [
            "Built and optimized front-end features for mobile applications using Flutter.",
            "Enhanced user experience by fixing UI/UX issues and improving app performance.",
            "Worked within Agile/Scrum, collaborating closely with the development team.",
          ],
          ar: [
            "بناء ميزات الواجهة الأمامية لتطبيقات الموبايل باستخدام Flutter وتحسين أدائها.",
            "تحسين تجربة المستخدم عبر إصلاح مشكلات الواجهة وتجربة الاستخدام ورفع أداء التطبيق.",
            "العمل وفق منهجية Agile/Scrum بالتعاون الوثيق مع فريق التطوير.",
          ],
        },
      },
    ],
  },
  {
    id: "adasat",
    company: { en: "Adasat Taleb Handasa", ar: "عدسة طالب هندسة" },
    kind: "volunteer",
    initials: "AT",
    color: "#f472b6",
    roles: [{ title: { en: "Volunteer", ar: "متطوّع" }, start: "2025", end: null }],
  },
  {
    id: "flutter-training",
    company: { en: "Training Program", ar: "برنامج تدريبي" },
    kind: "training",
    initials: "FT",
    color: "#38bdf8",
    roles: [
      {
        title: { en: "Flutter Developer — Training Program", ar: "مطوّر Flutter — برنامج تدريبي" },
        start: "09/2024",
        end: "09/2024",
        bullets: {
          en: ["Built a Flutter project during an intensive training period and learned teamwork within Scrum."],
          ar: ["تطوير مشروع بـ Flutter خلال فترة تدريب مكثّفة، واكتساب مهارات العمل الجماعي وفق منهجية Scrum."],
        },
      },
    ],
  },
];

export type Education = {
  id: string;
  degree: Localized;
  school: Localized;
  /** Short name for the story circles. */
  short: Localized;
  details?: Localized<string[]>;
  start: string;
  end: string | null;
  initials: string;
  color: string;
};

export const education: Education[] = [
  {
    id: "damascus",
    degree: { en: "IT Engineering — Software Engineering", ar: "هندسة المعلوماتية — اختصاص هندسة البرمجيات" },
    school: {
      en: "Damascus University — Faculty of Information Technology Engineering",
      ar: "جامعة دمشق — كلية الهندسة المعلوماتية",
    },
    short: { en: "Damascus University", ar: "جامعة دمشق" },
    details: {
      en: ["Major: Software Engineering", "Department of Software Engineering and Information Systems"],
      ar: ["الاختصاص: هندسة البرمجيات", "قسم هندسة البرمجيات ونظم المعلومات"],
    },
    start: "2022",
    end: null,
    initials: "DU",
    color: "#34d399",
  },
  {
    id: "uopeople",
    degree: { en: "Business Administration", ar: "إدارة الأعمال" },
    school: {
      en: "University of the People — California, USA",
      ar: "جامعة الشعب (University of the People) — كاليفورنيا، الولايات المتحدة",
    },
    short: { en: "University of the People", ar: "جامعة الشعب" },
    start: "2024",
    end: null,
    initials: "UP",
    color: "#fbbf24",
  },
];

export function period(start: string, end: string | null, present: string) {
  if (end === start) return start;
  return `${start} – ${end ?? present}`;
}
