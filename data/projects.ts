// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to add, remove or change your projects.
//  Each project automatically gets its own page at
//  /projects/<slug>
// ─────────────────────────────────────────────────────────────

export type ProjectCategory = "Web" | "Mobile" | "AI" | "Open source";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** Long description shown on the project page. */
  description: string;
  year: string;
  role: string;
  category: ProjectCategory;
  stack: string[];
  /** Short, scannable results or things you built. */
  highlights: string[];
  links?: { label: string; href: string }[];
  arabic: {
    tagline: string;
    description: string;
    role: string;
    category: string;
    highlights: string[];
    linkLabels: string[];
  };
  /** Tailwind gradient used for the project cover. */
  gradient: string;
  emoji: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "swap-skill",
    title: "Swap Skill",
    tagline: "A place to swap skills with other people.",
    description:
      "Swap Skill is a project I built. More details about it are coming soon.",
    year: "2027",
    role: "Developer",
    category: "Web",
    stack: [],
    highlights: [],
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
    emoji: "🔄",
    featured: true,
    arabic: {
      tagline: "مكان لتبادل المهارات مع الآخرين.",
      description: "Swap Skill مشروع قمت ببنائه. المزيد من التفاصيل قريبًا.",
      role: "مطوّر",
      category: "ويب",
      highlights: [],
      linkLabels: [],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "Open source",
];
