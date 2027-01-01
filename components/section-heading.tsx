import { BilingualText } from "@/components/bilingual-text";

export function SectionHeading({
  eyebrow,
  eyebrowAr,
  title,
  titleAr,
  description,
  descriptionAr,
}: {
  eyebrow: string;
  eyebrowAr?: string;
  title: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        <span className="inline-block size-1.5 rounded-full bg-accent" />
        <BilingualText en={eyebrow} ar={eyebrowAr ?? eyebrow} />
      </p>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        <BilingualText en={title} ar={titleAr ?? title} />
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          <BilingualText en={description} ar={descriptionAr ?? description} />
        </p>
      ) : null}
    </div>
  );
}
