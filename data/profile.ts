// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to make the site yours.
//  Everything on the homepage comes from the values below.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "أحمد",
  initials: "أ",
  role: "مطوّر ويب شامل",
  headline: "أطوّر منتجات ويب سريعة ومدروسة.",
  location: "عن بُعد · متاح للعمل من أي مكان",
  email: "ahmed@example.com",
  availability: "متاح لفرص جديدة",
  resumeUrl: "/resume.pdf",

  intro:
    "أنا مطوّر ويب شامل أحوّل الأفكار المعقدة إلى منتجات واضحة وموثوقة. أهتم بالتفاصيل، من تصميم قاعدة البيانات حتى آخر بكسل، وأحب إطلاق منتجات يستمتع الناس باستخدامها.",

  about: [
    "على مدى السنوات الماضية، طوّرت لوحات تحكم وأسواقًا إلكترونية وتطبيقات جوّال وأدوات للذكاء الاصطناعي. أعمل على دورة التطوير كاملةً: من البحث والتصميم إلى الواجهات وواجهات API والنشر، وما بينها.",
    "حين لا أكتب الشيفرات، أقرأ غالبًا عن تصميم المنتجات، أو أجرّب أدوات جديدة، أو أختبر مشاريعي الجانبية بدافع التعلّم.",
  ],

  stats: [
    { value: "5+", label: "سنوات من التطوير" },
    { value: "24", label: "مشروعًا أُنجز" },
    { value: "14", label: "عميلًا سعيدًا" },
    { value: "3", label: "قارات وصل إليها عملي" },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
    { label: "X / Twitter", href: "https://x.com/your-username" },
  ],

  skillGroups: [
    {
      title: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Accessibility",
      ],
    },
    {
      title: "Backend",
      items: [
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "Authentication",
        "Redis",
      ],
    },
    {
      title: "الأدوات ومهارات العمل",
      items: ["Git", "Docker", "Vercel", "Figma", "Testing", "CI/CD"],
    },
  ],

  experience: [
    {
      period: "2023 — Present",
      role: "مطوّر ويب شامل أول",
      company: "Freelance",
      description:
        "أتعاون مع الشركات الناشئة والاستوديوهات لتصميم تطبيقات ويب جاهزة للإنتاج وتطويرها. أقود المشاريع من أول فكرة حتى الإطلاق، مع التركيز على الأداء وسهولة الصيانة.",
    },
    {
      period: "2021 — 2023",
      role: "مطوّر واجهات أمامية",
      company: "Studio North",
      description:
        "طوّرت أنظمة تصميم ولوحات تحكم يستخدمها آلاف الأشخاص يوميًا. خفّضت زمن تحميل الصفحات إلى النصف وساهمت في توسيع فريق الواجهات الأمامية.",
    },
    {
      period: "2019 — 2021",
      role: "مطوّر مبتدئ",
      company: "Local Agency",
      description:
        "بدأت بتطوير صفحات الهبوط والأدوات الداخلية، ثم انتقلت إلى بناء المنتجات كاملةً. تعلّمت إنجاز العمل بسرعة دون التفريط بالجودة.",
    },
  ],
};

export type Profile = typeof profile;
