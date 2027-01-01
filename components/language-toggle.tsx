"use client";

export function LanguageToggle() {
  function toggleLanguage() {
    const root = document.documentElement;
    const language = root.lang === "ar" ? "en" : "ar";
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem("language", language);
    } catch {
      // The language toggle still works for this visit if storage is blocked.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Switch language / تبديل اللغة"
      className="rounded-full border border-line bg-surface/60 px-3 py-2 text-xs font-medium text-muted transition hover:border-accent/60 hover:text-ink"
    >
      <span className="locale-ar">English</span>
      <span className="locale-en">العربية</span>
    </button>
  );
}
