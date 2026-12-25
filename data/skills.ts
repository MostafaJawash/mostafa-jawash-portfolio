import type { Localized } from "@/lib/i18n";

/**
 * `icon` is either a skillicons.dev id (rendered as an image) or a key of
 * `lucideSkillIcons` in components/SkillIcon.tsx for skills skillicons doesn't cover.
 */
export type Skill = {
  name: string | Localized;
  icon:
    | { type: "skillicons"; id: string }
    | { type: "lucide"; id: LucideSkillIcon }
    | { type: "brand"; id: "zabbix" };
};

export type LucideSkillIcon =
  | "api"
  | "shield"
  | "hooks"
  | "bloc"
  | "getx"
  | "sql"
  | "cicd"
  | "architecture"
  | "patterns"
  | "agile"
  | "i18n"
  | "monitoring"
  | "ticket"
  | "portal"
  | "support";

export type SkillCategory = {
  id: "backend" | "frontend" | "databases" | "devops" | "noc" | "practices" | "languages";
  skills: Skill[];
};

const si = (id: string) => ({ type: "skillicons", id }) as const;
const lu = (id: LucideSkillIcon) => ({ type: "lucide", id }) as const;
const zabbix = { type: "brand", id: "zabbix" } as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    skills: [
      { name: "Python", icon: si("python") },
      { name: "FastAPI", icon: si("fastapi") },
      { name: { en: "REST API Design", ar: "تصميم REST API" }, icon: lu("api") },
      { name: { en: "Authentication & Input Validation", ar: "المصادقة والتحقق من المدخلات" }, icon: lu("shield") },
    ],
  },
  {
    id: "frontend",
    skills: [
      { name: "React", icon: si("react") },
      { name: "Next.js", icon: si("nextjs") },
      { name: "Flutter", icon: si("flutter") },
      { name: "JavaScript", icon: si("js") },
      { name: "HTML", icon: si("html") },
      { name: "CSS", icon: si("css") },
      { name: "Redux", icon: si("redux") },
      { name: "Custom Hooks", icon: lu("hooks") },
      { name: "BLoC", icon: lu("bloc") },
      { name: "GetX", icon: lu("getx") },
    ],
  },
  {
    id: "databases",
    skills: [
      { name: "MySQL", icon: si("mysql") },
      { name: "PostgreSQL", icon: si("postgres") },
      { name: "MongoDB", icon: si("mongodb") },
      { name: "SQL", icon: lu("sql") },
      { name: "Firebase", icon: si("firebase") },
    ],
  },
  {
    id: "devops",
    skills: [
      { name: "Docker", icon: si("docker") },
      { name: "Kubernetes", icon: si("kubernetes") },
      { name: "CI/CD (GitLab CI)", icon: lu("cicd") },
      { name: "Grafana", icon: si("grafana") },
    ],
  },
  {
    id: "noc",
    skills: [
      { name: "Zabbix", icon: zabbix },
      { name: "Grafana", icon: si("grafana") },
      { name: { en: "Monitoring & Alerting", ar: "المراقبة والتنبيهات" }, icon: lu("monitoring") },
      { name: "osTicket", icon: lu("ticket") },
      { name: { en: "Portal", ar: "البورتل (Portal)" }, icon: lu("portal") },
      { name: { en: "Technical Support", ar: "الدعم الفني" }, icon: lu("support") },
    ],
  },
  {
    id: "practices",
    skills: [
      { name: "Clean Architecture", icon: lu("architecture") },
      { name: "Design Patterns", icon: lu("patterns") },
      { name: "Agile / Scrum", icon: lu("agile") },
      { name: "Git", icon: si("git") },
      { name: "GitHub", icon: si("github") },
      { name: "GitLab", icon: si("gitlab") },
      { name: "Postman", icon: si("postman") },
      { name: { en: "Localization (i18n)", ar: "تعدد اللغات (i18n)" }, icon: lu("i18n") },
    ],
  },
  {
    id: "languages",
    skills: [
      { name: "Dart", icon: si("dart") },
      { name: "Python", icon: si("python") },
      { name: "JavaScript", icon: si("js") },
      { name: "Java", icon: si("java") },
      { name: "C", icon: si("c") },
      { name: "C++", icon: si("cpp") },
    ],
  },
];

export type OrbitIcon = { id: string; name: string };

/** Icons orbiting the hero photo: an outer and an inner ring spinning in opposite directions. */
export const heroOrbits: { outer: OrbitIcon[]; inner: OrbitIcon[] } = {
  outer: [
    { id: "python", name: "Python" },
    { id: "fastapi", name: "FastAPI" },
    { id: "react", name: "React" },
    { id: "nextjs", name: "Next.js" },
    { id: "flutter", name: "Flutter" },
    { id: "dart", name: "Dart" },
    { id: "postgres", name: "PostgreSQL" },
    { id: "mongodb", name: "MongoDB" },
  ],
  inner: [
    { id: "docker", name: "Docker" },
    { id: "kubernetes", name: "Kubernetes" },
    { id: "mysql", name: "MySQL" },
    { id: "grafana", name: "Grafana" },
    { id: "gitlab", name: "GitLab" },
    { id: "zabbix", name: "Zabbix" },
  ],
};
