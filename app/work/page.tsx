import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = { title: "Work · الأعمال" };

export default function WorkPage() {
  return (
    <PageShell>
      <SectionHeading
        eyebrow="Selected work"
        eyebrowAr="أعمال مختارة"
        title="All projects"
        titleAr="جميع المشاريع"
        description="Every project has a dedicated page with the story behind it."
        descriptionAr="لكل مشروع صفحة خاصة تحكي قصته."
      />
      <div className="mt-10">
        <ProjectGrid />
      </div>
    </PageShell>
  );
}
