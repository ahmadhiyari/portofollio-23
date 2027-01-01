import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { BilingualText } from "@/components/bilingual-text";
import { CopyEmail } from "@/components/copy-email";
import { ArrowUpRight, Mail } from "@/components/icons";

export const metadata: Metadata = { title: "Contact · تواصل" };

export default function ContactPage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="Contact"
        eyebrowAr="تواصل"
        title="Let's build something worth using."
        titleAr="لنبنِ شيئًا يستحق الاستخدام."
        description="Tell me what you're working on and I'll get back to you within a day or two."
        descriptionAr="أخبرني عن مشروعك، وسأرد عليك خلال يوم أو يومين."
      />
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:brightness-110"
        >
          <Mail className="size-4" />
          <BilingualText en="Say hello" ar="راسلني" />
        </a>
        <CopyEmail email={profile.email} />
      </div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {profile.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink"
          >
            {social.label}
            <ArrowUpRight className="size-3.5" />
          </a>
        ))}
      </div>
    </PageShell>
  );
}
