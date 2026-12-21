import type { ReactNode } from "react";

import { PageHero } from "@/components/site/PageHero";

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Información legal" title={title} />
      <div className="container-site py-16 md:py-20">
        <div className="max-w-3xl space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl">{section.title}</h2>
              <div className="mt-3 space-y-3 text-lg text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
