import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/MotionPrimitives';
import { legalPagesData, type LegalPageData } from '../data/legal';

interface LegalPageProps {
  pageId: LegalPageData['id'];
}

export function LegalPage({ pageId }: LegalPageProps) {
  const data = legalPagesData[pageId];

  return (
    <>
      <PageHero
        title={data.title}
        breadcrumb={data.title}
        subtitle={`Effective Date: ${data.effectiveDate}`}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="aivera-card space-y-8 rounded-2xl p-6 sm:p-10">
            {data.intro && (
              <div className="space-y-3 border-b border-white/[0.06] pb-6">
                {data.intro.map((paragraph) => (
                  <p key={paragraph} className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {data.sections.map((section, idx) => (
              <div key={section.heading ?? idx} className="space-y-3">
                {section.heading && (
                  <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {p}
                  </p>
                ))}
                {section.listItems && (
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-xs text-zinc-400 sm:text-sm">
                    {section.listItems.map((item) => (
                      <li key={item.text}>
                        <span>{item.text}</span>
                        {item.subItems && (
                          <ul className="mt-1.5 list-circle space-y-1 pl-5 text-zinc-500">
                            {item.subItems.map((sub) => (
                              <li key={sub}>{sub}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
