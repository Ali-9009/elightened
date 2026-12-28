import PageHero from "@/components/PageHero";
import { CalendarDays } from "lucide-react";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export default function LegalPage({
  title,
  sections,
  lastUpdated,
}: {
  title: string;
  sections: LegalSection[];
  lastUpdated?: string;
}) {
  return (
    <main className="min-h-screen bg-white">
      <PageHero breadcrumb={title} title={title} isPolicy />

      {/* Legal Content */}
      <div className="bg-linear-to-b from-accent-light/70 via-surface to-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <article className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-[0_8px_40px_rgba(2,28,48,0.05)] sm:rounded-3xl">
          {/* Top Brand Accent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-primary-dark via-primary-light to-secondary"
          />

          {/* Last Updated */}
          {lastUpdated && (
            <div className="flex items-center gap-2.5 border-b border-primary/10 bg-linear-to-r from-accent-light via-white to-accent-light/50 px-5 py-4 sm:px-8 sm:py-5 lg:px-12">
              <CalendarDays
                size={18}
                strokeWidth={1.7}
                className="shrink-0 text-secondary-dark"
                aria-hidden="true"
              />

              <p className="font-sans text-xs font-medium text-muted sm:text-sm">
                Last updated:{" "}
                <time className="font-semibold text-primary">
                  {lastUpdated}
                </time>
              </p>
            </div>
          )}

          {/* Policy Sections */}
          <div className="divide-y divide-primary/10 px-5 sm:px-8 lg:px-12">
            {sections.map((section, index) => (
              <section
                key={index}
                aria-labelledby={`policy-heading-${index}`}
                className="scroll-mt-[calc(var(--header-offset,96px)+24px)] py-6 sm:py-8 lg:py-9"
              >
                {/* Section Heading */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 h-6 w-[3px] shrink-0 rounded-full bg-linear-to-b from-secondary-light via-secondary to-secondary-dark sm:h-7 sm:w-1"
                  />

                  <h2
                    id={`policy-heading-${index}`}
                    className="font-heading text-xl leading-snug font-extrabold tracking-[-0.035em] text-primary sm:text-2xl lg:text-[26px]"
                  >
                    {section.title}
                  </h2>
                </div>

                {/* Section Content */}
                <div className="mt-4 space-y-4 sm:mt-5 sm:pl-5">
                  {/* Paragraphs */}
                  {section.paragraphs?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="wrap-break-word font-sans text-[15px] leading-[1.85] text-primary/80 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Policy List */}
                  {Boolean(section.items?.length) && (
                    <ul className="space-y-3 py-1">
                      {section.items?.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[11px] size-1.5 shrink-0 rounded-full bg-secondary"
                          />

                          <span className="min-w-0 wrap-break-word font-sans text-[15px] leading-[1.85] text-primary/80 sm:text-base">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
