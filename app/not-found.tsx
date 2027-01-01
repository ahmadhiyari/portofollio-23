import Link from "next/link";
import { BilingualText } from "@/components/bilingual-text";
import { ArrowLeft } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        <BilingualText en="This page went missing." ar="هذه الصفحة غير موجودة." />
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        <BilingualText
          en="The project or page you're looking for doesn't exist — or it moved somewhere better."
          ar="الصفحة أو المشروع الذي تبحث عنه غير موجود، أو ربما انتقل إلى مكان آخر."
        />
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:brightness-110"
      >
        <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" />
        <BilingualText en="Back home" ar="العودة إلى الصفحة الرئيسية" />
      </Link>
    </main>
  );
}
