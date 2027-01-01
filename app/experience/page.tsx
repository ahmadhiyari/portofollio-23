import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { BilingualText } from "@/components/bilingual-text";

export const metadata: Metadata = { title: "Experience · الخبرة" };

export default function ExperiencePage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="Experience"
        eyebrowAr="الخبرة"
        title="Where I've been"
        titleAr="محطات من مسيرتي"
      />
      <div className="mt-10 border-l border-line">
        {profile.experience.map((job, index) => (
          <div
            key={`${job.company}-${job.period}`}
            className="relative grid gap-3 pb-10 pl-6 last:pb-0 sm:grid-cols-[170px_1fr] sm:gap-8 sm:pl-8"
          >
            <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-bg bg-accent" />
            <p className="font-mono text-xs text-muted">{job.period}</p>
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight">
                <BilingualText en={job.role} ar={profile.arabic.experience[index].role} />
              </h3>
              <p className="mt-0.5 text-sm text-accent">{job.company}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                <BilingualText en={job.description} ar={profile.arabic.experience[index].description} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
