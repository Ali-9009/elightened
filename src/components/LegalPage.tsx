import PageHero from "@/components/PageHero";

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
      <PageHero breadcrumb={title} title={title} />

      <article className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Last Updated */}
        {lastUpdated && (
          <p className="mb-8 border-b border-border pb-4 text-sm text-muted">
            Last updated:{" "}
            <time className="font-semibold text-primary">{lastUpdated}</time>
          </p>
        )}

        {/* Policy Sections */}
        <div className="space-y-8 sm:space-y-10">
          {sections.map((section, index) => (
            <section
              key={index}
              aria-labelledby={`policy-heading-${index}`}
              className="scroll-mt-[calc(var(--header-offset,96px)+24px)]"
            >
              {/* Heading */}
              <h2
                id={`policy-heading-${index}`}
                className="font-heading text-xl font-bold leading-tight tracking-[-0.025em] text-primary sm:text-2xl"
              >
                {section.title}
              </h2>

              {/* Content */}
              <div className="mt-4 space-y-4">
                {section.paragraphs?.map((paragraph, i) => (
                  <p
                    key={i}
                    className="wrap-break-word font-sans text-[15px] leading-[1.85] text-text/80 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {Boolean(section.items?.length) && (
                  <ul className="list-disc space-y-2.5 pl-5 marker:text-secondary-dark">
                    {section.items?.map((item, i) => (
                      <li
                        key={i}
                        className="wrap-break-word pl-1 font-sans text-[15px] leading-[1.85] text-text/80 sm:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
