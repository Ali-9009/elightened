"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ShieldCheck, LockKeyhole, Check } from "lucide-react";
import Image from "next/image";

const STORAGE_KEY = "elightened-researcher-verified-v1";

type ResearcherGateProps = {
  children: ReactNode;
};

type GatePhase = "checking" | "prompt" | "accepted";

export default function ResearcherGate({ children }: ResearcherGateProps) {
  const [phase, setPhase] = useState<GatePhase>("checking");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [researchConfirmed, setResearchConfirmed] = useState(false);

  const firstCheckboxRef = useRef<HTMLInputElement>(null);

  const canContinue = ageConfirmed && researchConfirmed;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") {
        setPhase("accepted");
        return;
      }
    } catch {}

    setPhase("prompt");
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstCheckboxRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  const acceptedNowRef = useRef(false);

  const handleContinue = () => {
    if (!canContinue) return;

    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}

    acceptedNowRef.current = true;

    setPhase("accepted");
  };

  useEffect(() => {
    if (phase !== "accepted" || !acceptedNowRef.current) return;

    acceptedNowRef.current = false;

    window.dispatchEvent(new Event("researcher-gate:accepted"));
  }, [phase]);

  if (phase === "checking") {
    return (
      <div aria-hidden="true" className="fixed inset-0 z-[99999] bg-white" />
    );
  }

  if (phase === "accepted") {
    return <>{children}</>;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-title"
      aria-describedby="verification-description"
      className="fixed inset-0 z-[99999] overflow-hidden bg-white"
    >
      <div className="relative isolate grid h-full grid-cols-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-2">
        {/* LEFT — BRAND SHOWCASE */}
        <section
          aria-label="Elightened Amino Research welcome"
          className="pointer-events-none absolute inset-0 min-h-0 overflow-hidden bg-accent-light lg:pointer-events-auto lg:relative lg:h-full"
        >
          <Image
            src="/assets-e/home-img.png"
            alt="Elightened Amino Research products"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />

          {/* Limit desktop shading to the caption area. */}
          <div className="absolute inset-x-0 bottom-0 z-10 hidden bg-linear-to-t from-accent-light/95 via-accent-light/70 via-45% to-transparent px-8 pt-16 pb-8 lg:block xl:px-12 xl:pb-12">
            <h2 className="max-w-xl font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.035em] text-primary">
              Inspired by Science.
              <span className="block text-secondary-dark">
                Driven by Discovery.
              </span>
            </h2>

            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-muted">
              Supporting scientific exploration through quality research
              compounds.
            </p>
          </div>
        </section>

        {/* RIGHT — VERIFICATION */}
        <section className="relative flex min-h-0 min-w-0 flex-col overflow-y-auto overscroll-contain px-3 py-6 sm:px-10 sm:py-12 lg:bg-white xl:px-16">
          <div className="relative z-10 mx-auto my-auto w-full max-w-[510px] shrink-0 max-lg:rounded-[26px] max-lg:border max-lg:border-white/80 max-lg:bg-white/55 max-lg:p-[clamp(1rem,4.7vw,2rem)] max-lg:shadow-[inset_0_1px_2px_#ffffffcc,0_16px_48px_#021c301a] max-lg:backdrop-blur-[10px] max-lg:backdrop-saturate-125 max-lg:not-supports-[backdrop-filter:blur(1px)]:bg-white/90">
            {/* Heading */}
            <h1
              id="verification-title"
              className="font-heading text-[clamp(1.25rem,6.6vw,2rem)] leading-[1.08] font-bold tracking-[-0.045em] text-primary sm:text-[34px] lg:text-[40px] xl:text-[44px]"
            >
              Researcher{" "}
              <span className="lg:text-secondary-dark">Verification.</span>
            </h1>

            <p
              id="verification-description"
              className="mt-3 max-w-md text-[13px] font-medium leading-relaxed text-primary lg:mt-4 lg:text-sm lg:leading-[1.85] lg:text-muted"
            >
              Welcome to Elightened Amino Research. Please confirm the following
              requirements to continue.
            </p>

            {/* VERIFICATION CHECKBOXES */}
            <fieldset className="mt-5 min-w-0 space-y-2.5 lg:mt-7 lg:space-y-3">
              <legend className="sr-only">
                Researcher eligibility requirements
              </legend>

              {/* Age Confirmation */}
              <label
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors duration-300 max-lg:shadow-[0_2px_10px_#021c300a] sm:p-4 lg:gap-3.5 lg:p-5 ${
                  ageConfirmed
                    ? "border-secondary bg-accent-light/85 lg:bg-accent-light"
                    : "border-white/85 bg-white/60 hover:border-secondary/60 lg:border-border lg:bg-white"
                }`}
              >
                <input
                  ref={firstCheckboxRef}
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => setAgeConfirmed(event.target.checked)}
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
                    ageConfirmed
                      ? "border-primary bg-primary text-white"
                      : "border-primary/35 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-[13px] leading-[1.6] text-primary-light lg:text-sm lg:leading-6 lg:text-muted">
                  I confirm that I am at least{" "}
                  <strong className="font-semibold text-primary">
                    21 years of age.
                  </strong>
                </span>
              </label>

              {/* Research Confirmation */}
              <label
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors duration-300 max-lg:shadow-[0_2px_10px_#021c300a] sm:p-4 lg:gap-3.5 lg:p-5 ${
                  researchConfirmed
                    ? "border-secondary bg-accent-light/85 lg:bg-accent-light"
                    : "border-white/85 bg-white/60 hover:border-secondary/60 lg:border-border lg:bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={researchConfirmed}
                  onChange={(event) =>
                    setResearchConfirmed(event.target.checked)
                  }
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
                    researchConfirmed
                      ? "border-primary bg-primary text-white"
                      : "border-primary/35 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-[13px] leading-[1.6] text-primary-light lg:text-sm lg:leading-6 lg:text-muted">
                  I confirm that I am a{" "}
                  <strong className="font-semibold text-primary">
                    qualified researcher
                  </strong>{" "}
                  purchasing exclusively for{" "}
                  <strong className="font-semibold text-primary">
                    laboratory or in-vitro research
                  </strong>
                  , not for human or veterinary use.
                </span>
              </label>
            </fieldset>

            {/* CONTINUE BUTTON */}
            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className="btn-primary mt-4 h-13 w-full rounded-xl! disabled:cursor-not-allowed max-lg:h-12! max-lg:px-2! max-lg:text-[13px]! max-lg:whitespace-normal! max-lg:disabled:opacity-70! lg:mt-6 lg:disabled:opacity-40"
            >
              Enter Elightened Amino Research
            </button>

            {/* RESEARCH DISCLAIMER */}
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/80 bg-white/50 p-3 lg:mt-5 lg:border-primary/10 lg:bg-accent-light/60 lg:p-3.5">
              <ShieldCheck
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-[13px] leading-[1.6] text-primary-light lg:text-sm lg:leading-6 lg:text-muted">
                All products are designated for research use only and are not
                intended for human consumption, veterinary use, diagnostic,
                therapeutic, or medical applications.
              </p>
            </div>

            {/* BOTTOM LINKS */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-primary/10 pt-4 lg:mt-6 lg:gap-3 lg:pt-5">
              <a
                href="https://www.google.com/"
                className="text-[11px] font-semibold text-primary transition-colors lg:text-xs duration-300 hover:text-secondary-dark hover:underline hover:underline-offset-4"
              >
                Not a researcher? Exit website
              </a>

              <span className="flex items-center gap-1.5 text-[10px] text-primary-light lg:text-[11px] lg:text-muted">
                <LockKeyhole size={13} />
                Researcher Confirmation
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
