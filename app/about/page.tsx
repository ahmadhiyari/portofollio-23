import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { BilingualText } from "@/components/bilingual-text";

export const metadata: Metadata = { title: "About · نبذة عني" };

export default function AboutPage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="About me"
        eyebrowAr="نبذة عني"
        title="Curious by default, careful by habit."
        titleAr="فضولي بطبعي، ودقيق في عملي."
      />
      <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        {profile.about.map((paragraph, index) => (
          <p key={paragraph}>
            <BilingualText en={paragraph} ar={profile.arabic.about[index]} />
          </p>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <div key={stat.label} className="rounded-2xl border border-line bg-surface/60 p-5">
            <dd className="font-display text-2xl font-semibold">{stat.value}</dd>
            <dt className="mt-1 text-xs text-muted">
              <BilingualText en={stat.label} ar={profile.arabic.statsLabels[index]} />
            </dt>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {profile.skillGroups.map((group, index) => (
          <div
            key={group.title}
            className={`rounded-2xl border border-line bg-surface/60 p-5 ${index === 2 ? "sm:col-span-2" : ""}`}
          >
            <h3 className="text-sm font-semibold">
              <BilingualText en={group.title} ar={profile.arabic.skillGroupTitles[index]} />
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="rounded-lg border border-line bg-bg/50 px-2.5 py-1.5 text-xs text-muted">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
