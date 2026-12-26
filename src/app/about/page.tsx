import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Microscope,
  FlaskConical,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";

const purpose = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Make research compounds and relevant documentation accessible to the scientific community.",
  },
  {
    icon: Microscope,
    title: "Our Vision",
    description:
      "Support responsible scientific exploration through clarity and consistency.",
  },
];

const values = [
  {
    icon: FlaskConical,
    title: "Scientific Focus",
    description: "Compounds intended for laboratory research.",
  },
  {
    icon: FileCheck2,
    title: "Transparency",
    description: "Clear product information and research documentation.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Practices",
    description: "Research use at the center of our approach.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* About Hero */}
      <section
        aria-labelledby="about-heading"
        className="px-4 pt-5 sm:px-6 lg:px-8 lg:pt-7"
      >
        <div className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-2xl border border-primary/10 bg-accent-light">
          {/* Desktop Banner */}
          <Image
            src="/assets-e/about-banner-1.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1280px, 1px"
            className="hidden object-cover object-center lg:block"
          />

          {/* Mobile Banner */}
          <Image
            src="/assets-e/about-banner-mobile-1.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-center lg:hidden"
          />

          {/* White Mobile Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white via-white/60 to-transparent lg:hidden"
          />

          {/* White Desktop Left Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[60%] bg-linear-to-r from-white via-white/70 to-transparent lg:block"
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col px-6 pt-8 pb-70 sm:px-10 lg:min-h-[360px] lg:max-w-[52%] lg:justify-center lg:px-12 lg:py-10 xl:min-h-[400px] xl:px-14">
            <h1
              id="about-heading"
              data-aos="fade-up"
              className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.04em] text-primary"
            >
              Science Begins
              <span className="block bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                with Curiosity.
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-4 max-w-[380px] text-sm leading-relaxed text-primary/85 sm:text-base"
            >
              Elightened supports scientific exploration through research
              compounds and transparent product information.
            </p>

            <div data-aos="fade-up" data-aos-delay="200" className="mt-6">
              <Link href="/shop" className="btn-primary group">
                Explore Collection
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section
        aria-labelledby="our-purpose-heading"
        className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="mx-auto grid max-w-7xl items-stretch gap-4 lg:grid-cols-[1.05fr_1fr_1fr]">
          {/* Introduction */}
          <div
            data-aos="fade-up"
            className="flex flex-col justify-center py-3 lg:pr-6"
          >
            <h2
              id="our-purpose-heading"
              className="font-heading text-2xl font-bold leading-tight tracking-[-0.035em] text-primary sm:text-[28px] lg:text-[32px]"
            >
              A Purpose Beyond Products.
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-[1.75] text-muted">
              Supporting researchers with clarity, consistency, and scientific
              responsibility.
            </p>
          </div>

          {/* Mission & Vision */}
          {purpose.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={`group relative isolate overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:border-secondary sm:p-6 ${
                index === 0
                  ? "border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light"
                  : "border-primary/15 bg-linear-to-br from-white to-secondary/10"
              }`}
            >
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_70%)] opacity-20"
                />
              )}

              {/* Icon & Heading */}
              <div className="flex items-center gap-3">
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-300 motion-safe:group-hover:scale-110 ${
                    index === 0 ? "text-secondary-light" : "text-secondary-dark"
                  }`}
                />

                <h3
                  className={`font-heading text-lg font-bold tracking-tight sm:text-xl ${
                    index === 0 ? "text-white" : "text-primary"
                  }`}
                >
                  {title}
                </h3>
              </div>

              <p
                className={`mt-3 text-sm leading-[1.75] ${
                  index === 0 ? "text-white/80" : "text-muted"
                }`}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Research Values */}
      <section
        aria-labelledby="research-values-heading"
        className="px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10"
      >
        <div className="mx-auto max-w-7xl">
          {/* Compact Section Heading */}
          <div data-aos="fade-up" className="mb-5 flex items-center gap-5">
            <h2
              id="research-values-heading"
              className="shrink-0 font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl"
            >
              What Defines Us
            </h2>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-linear-to-r from-secondary/50 to-transparent"
            />
          </div>

          {/* Compact Horizontal Cards */}
          <div className="grid gap-3 md:grid-cols-3 lg:gap-4">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="group relative flex min-w-0 items-start gap-4 overflow-hidden rounded-xl border border-primary/15 bg-white p-4 transition-all duration-300 hover:border-secondary hover:shadow-[0_5px_20px_rgba(221,165,32,0.10)] sm:p-5"
              >
                {/* Hover Accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 bg-linear-to-b from-secondary-light via-secondary to-secondary-dark transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Icon */}
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary-dark to-primary-light text-secondary-light transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5">
                  <Icon size={23} strokeWidth={1.5} />
                </span>

                {/* Card Content */}
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold leading-tight tracking-tight text-primary">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Brand */}
      <section
        aria-labelledby="brand-heading"
        className="px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10"
      >
        <div
          data-aos="fade-up"
          className="mx-auto grid max-w-7xl items-center gap-5 rounded-2xl border border-primary/15 bg-linear-to-br from-white via-accent-light/40 to-secondary/10 p-5 sm:p-7 lg:grid-cols-[220px_minmax(0,1fr)_auto] lg:gap-8"
        >
          {/* Brand Logo */}
          <div className="flex min-h-36 items-center justify-center rounded-xl border border-secondary/25 bg-white px-6 py-5 shadow-sm">
            <Image
              src="/assets-e/elightened.png"
              alt="Elightened Amino Research"
              width={200}
              height={100}
              className="h-auto w-[150px] object-contain sm:w-[170px]"
            />
          </div>

          {/* Brand Content */}
          <div className="min-w-0">
            <h2
              id="brand-heading"
              className="font-heading text-2xl font-bold tracking-[-0.035em] text-primary sm:text-[28px]"
            >
              More Than a Name.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-[1.8] text-muted sm:text-base">
              Elightened represents a belief in knowledge, curiosity, and
              responsible scientific exploration. Our focus is on supporting
              research through accessible compounds and clear information.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
              <ShieldCheck
                size={19}
                strokeWidth={1.7}
                className="shrink-0 text-secondary-dark"
              />
              Exclusively for laboratory research.
            </div>
          </div>

          {/* Contact Link */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 self-start text-sm font-bold text-primary transition-colors duration-300 hover:text-secondary-dark lg:self-center"
          >
            Connect With Us
            <ArrowUpRight
              size={18}
              strokeWidth={1.7}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>

      {/* Laboratory Documentation Banner */}
      <section
        aria-labelledby="standards-heading"
        className="px-4 pb-12 sm:px-6 lg:px-8 lg:pb-14"
      >
        <div
          data-aos="fade-up"
          className="relative isolate mx-auto flex max-w-7xl flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light px-6 py-7 sm:px-8 lg:flex-row lg:items-center lg:px-10 lg:py-8"
        >
          {/* Gold Ambient Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_100%,var(--color-secondary)_0%,transparent_55%)] opacity-25"
          />

          {/* Content */}
          <div className="max-w-xl">
            <h2
              id="standards-heading"
              className="font-heading text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl"
            >
              Research with{" "}
              <span className="text-secondary-light">Confidence.</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
              Explore available product documentation and laboratory reports.
            </p>
          </div>

          {/* CTA */}
          <Link
            href="/coa"
            className="btn-primary group self-start ring-1 ring-secondary/60 lg:self-auto"
          >
            Explore Lab Reports
            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
