// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to add, remove or change your projects.
//  Each project automatically gets its own page at
//  /projects/<slug>
// ─────────────────────────────────────────────────────────────

export type ProjectCategory = "ويب" | "تطبيقات جوّال" | "ذكاء اصطناعي" | "مفتوح المصدر";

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
  /** Tailwind gradient used for the project cover. */
  gradient: string;
  emoji: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nimbus-analytics",
    title: "Nimbus Analytics",
    tagline: "لوحة تحليلات فورية لفرق البرمجيات كخدمة النامية.",
    description:
      "تحوّل Nimbus بيانات استخدام المنتج إلى إجابات واضحة. صمّمت المنتج وطوّرته بالكامل: واجهة API سريعة لاستقبال الأحداث، وطبقة تقارير مرنة، ولوحة تحكم سهلة القراءة حتى مع ملايين السجلات. أصبح الفريق يطلق تحديثات أسبوعية بدلًا من شهرية.",
    year: "2025",
    role: "مطوّر ويب شامل وقائد الفريق",
    category: "ويب",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Tailwind CSS"],
    highlights: [
      "طوّرت لوحة تحكم تتحدّث مباشرةً دون إعادة تحميل الصفحة.",
      "صمّمت مسارًا لمعالجة أكثر من مليوني حدث يوميًا.",
      "قلّصت زمن استعلام لوحة التحكم الرئيسية من 1.8 ثانية إلى 240 مللي ثانية.",
      "أنجزت نظامًا قابلًا لإعادة الاستخدام للرسوم البيانية والتصفية عبر 12 شاشة.",
    ],
    links: [
      { label: "عرض مباشر", href: "https://example.com" },
      { label: "دراسة الحالة", href: "https://example.com" },
    ],
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
    emoji: "📊",
    featured: true,
  },
  {
    slug: "souq-marketplace",
    title: "Souq Marketplace",
    tagline: "سوق إلكتروني متعدد البائعين صُمّم للحرفيين المحليين.",
    description:
      "يساعد Souq الحرفيين المستقلين على البيع عبر الإنترنت بسهولة. يحصل البائعون على متجر خاص وأدوات لإدارة المخزون والمدفوعات، بينما يستمتع المشترون بتجربة تصفح سريعة وبحث فعّال وعملية شراء سلسة.",
    year: "2024",
    role: "مطوّر ويب شامل",
    category: "ويب",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS"],
    highlights: [
      "طوّرت تسجيل البائعين والمتاجر وإدارة الطلبات.",
      "دمجت Stripe Connect لتقسيم المدفوعات وإجراء المبالغ المستردة.",
      "أضفت بحثًا نصيًا كاملًا مع عوامل تصفية ونتائج فورية.",
      "أُطلق السوق مع 40 بائعًا و1,200 منتج في يومه الأول.",
    ],
    links: [{ label: "زيارة الموقع", href: "https://example.com" }],
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    emoji: "🛍️",
    featured: true,
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness",
    tagline: "متتبع لياقة يركّز على بناء العادات ويستمر الناس في استخدامه.",
    description:
      "تُغرق معظم تطبيقات اللياقة المستخدم بالبيانات، لكن Pulse يركّز على شيء واحد: المواظبة. ينشئ التطبيق خططًا أسبوعية مرنة، ويتتبع سلاسل الالتزام، ويحتفي بالإنجازات الصغيرة، مع إمكانية الاستخدام دون اتصال بالإنترنت.",
    year: "2024",
    role: "مطوّر ومصمّم تطبيقات جوّال",
    category: "تطبيقات جوّال",
    stack: ["React Native", "Expo", "SQLite", "Reanimated", "TypeScript"],
    highlights: [
      "صمّمت تجربة تمارين تعمل دون اتصال مع مزامنة في الخلفية.",
      "طوّرت أكثر من 30 حركة مخصصة وتفاعلات لمسية.",
      "حقق التطبيق تقييم 4.8★ من أكثر من 600 مراجعة خلال الأشهر الستة الأولى.",
      "قلّصت زمن بدء التشغيل إلى أقل من 1.2 ثانية.",
    ],
    links: [{ label: "متجر التطبيقات", href: "https://example.com" }],
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    emoji: "⚡",
    featured: true,
  },
  {
    slug: "atlas-ai",
    title: "Atlas AI",
    tagline: "مساعد ذكاء اصطناعي يقرأ مستنداتك ويجيب عن أسئلتك.",
    description:
      "يتيح Atlas للفرق الصغيرة البحث في قاعدة معارفها دون الحاجة إلى فريق بيانات. ارفع ملفات PDF أو العقود أو الملاحظات، ثم اطرح أسئلتك بلغة واضحة. تستشهد الإجابات دائمًا بالفقرة المصدر لتكون موثوقة.",
    year: "2025",
    role: "مهندس ويب شامل وذكاء اصطناعي",
    category: "ذكاء اصطناعي",
    stack: ["Next.js", "Python", "FastAPI", "pgvector", "OpenAI"],
    highlights: [
      "طوّرت مسارات لاستيراد المستندات وتقسيمها وتحويلها إلى تضمينات.",
      "نفّذت استرجاع المعلومات مع الاستشهاد بالمصادر داخل الإجابات.",
      "أضفت صلاحيات وصول حسب الدور لحماية المستندات الخاصة.",
      "عالجت أكثر من 10,000 مستند مع استرجاع في أقل من ثانية.",
    ],
    links: [{ label: "جرّب العرض", href: "https://example.com" }],
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    emoji: "🤖",
    featured: true,
  },
  {
    slug: "devfolio",
    title: "DevFolio",
    tagline: "منشئ ملفات أعمال للمطوّرين الذين لا يرغبون في بنائها بأنفسهم.",
    description:
      "يحوّل DevFolio ملف Markdown بسيطًا إلى موقع أنيق لعرض الأعمال. اختر سمة، واربط نطاقك، ثم انشر موقعك. بدأ المشروع مفتوح المصدر، ويشغّل الآن بضع مئات من المواقع الشخصية.",
    year: "2023",
    role: "المؤسس والمشرف",
    category: "مفتوح المصدر",
    stack: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    highlights: [
      "صمّمت نظام سمات ونشرًا لا يتطلب إعدادات.",
      "كتبت التوثيق وتجربة بدء الاستخدام للمستخدمين غير التقنيين.",
      "وصل المشروع إلى أكثر من 800 نجمة على GitHub و30 مساهمًا.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/your-username" },
      { label: "عرض مباشر", href: "https://example.com" },
    ],
    gradient: "from-zinc-500 via-slate-600 to-zinc-800",
    emoji: "🧩",
  },
  {
    slug: "ledger-lite",
    title: "Ledger Lite",
    tagline: "إدارة مالية شخصية بلا عناء جداول البيانات.",
    description:
      "Ledger Lite تطبيق هادئ لإدارة ميزانية المستقلين ذوي الدخل المتفاوت. يتوقع الأشهر الجيدة والصعبة، ويتتبع المصروفات المتكررة، ويساعدك على تحديد ما يمكنك إنفاقه بأمان هذا الأسبوع.",
    year: "2023",
    role: "مصمّم منتجات ومطوّر",
    category: "تطبيقات جوّال",
    stack: ["React Native", "Expo", "SQLite", "Victory Native"],
    highlights: [
      "طوّرت نموذجًا للتنبؤ بالدخل غير المنتظم.",
      "صمّمت تسجيلًا للمصروفات بثلاث نقرات.",
      "نفّذت تخزينًا محليًا مع خيار النسخ الاحتياطي المشفّر.",
    ],
    links: [{ label: "اعرف المزيد", href: "https://example.com" }],
    gradient: "from-lime-300 via-green-500 to-emerald-600",
    emoji: "💸",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const projectCategories: ("الكل" | ProjectCategory)[] = [
  "الكل",
  "ويب",
  "تطبيقات جوّال",
  "ذكاء اصطناعي",
  "مفتوح المصدر",
];
