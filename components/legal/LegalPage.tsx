import { PageBanner } from "@/components/ui/PageBanner";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main>
      <PageBanner
        title={title}
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted">Last updated: {updated}</p>
          <p className="mt-4 text-lg leading-relaxed text-body">{intro}</p>
          <div className="mt-10 space-y-8">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="font-display text-2xl font-bold text-ink">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-body">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
