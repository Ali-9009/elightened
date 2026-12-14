"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ResearchCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(sectionRef);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from(select(".research-cta-heading"), {
            y: 25,
            autoAlpha: 0,
            duration: 0.8,
          })
          .from(
            select(".research-cta-button"),
            { y: 20, autoAlpha: 0, duration: 0.6 },
            "-=0.4"
          )
          .from(
            select(".research-vial-left"),
            { x: -60, autoAlpha: 0, duration: 1 },
            "-=0.4"
          )
          .from(
            select(".research-vial-right"),
            { x: 60, autoAlpha: 0, duration: 1 },
            "<"
          )
          .from(
            select(".research-newsletter"),
            { y: 30, autoAlpha: 0, duration: 0.7 },
            "-=0.4"
          );

        gsap.to(select(".research-vial-inner"), {
          y: -9,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.5,
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "Elightened Amino Research Newsletter Subscription";
    const body = `Please subscribe ${email.trim()} to Elightened Amino Research email updates.`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="research-cta-heading"
      className="relative w-full overflow-hidden px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Banner */}
        <div className="relative isolate overflow-hidden rounded-3xl border border-secondary/20 bg-[linear-gradient(115deg,#f3e5be_0%,#fdfaf2_28%,#ffffff_50%,#fdfaf2_72%,#f3e5be_100%)]">
          {/* Soft Background Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.95),transparent_65%),radial-gradient(ellipse_at_bottom,rgba(221,165,32,0.12),transparent_60%)]"
          />

          {/* Original Product Composition */}
          <figure
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none"
          >
            {/* Top Left Vial */}
            <div className="research-vial-left absolute top-14 -left-8 h-[145px] w-[105px] sm:top-3 sm:left-0 sm:h-[190px] sm:w-[140px] lg:top-[10%] lg:left-[3%] lg:h-[70%] lg:w-[17%]">
              <div className="research-vial-inner relative size-full">
                <Image
                  src="/prod-pngs/glow.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 105px, (max-width: 1023px) 140px, 220px"
                  className="rotate-[25deg] object-contain drop-shadow-[0_12px_18px_rgba(2,28,48,0.15)] lg:-rotate-[15deg]"
                />
              </div>
            </div>

            {/* Bottom Right Vial */}
            <div className="research-vial-right absolute -right-3 bottom-8 h-[150px] w-[110px] sm:right-0 sm:bottom-5 sm:h-[195px] sm:w-[145px] lg:top-[10%] lg:right-[3%] lg:bottom-auto lg:h-[70%] lg:w-[17%]">
              <div className="research-vial-inner relative size-full">
                <Image
                  src="/prod-pngs/ghk.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 110px, (max-width: 1023px) 145px, 220px"
                  className="rotate-[25deg] object-contain drop-shadow-[0_12px_18px_rgba(2,28,48,0.15)] lg:rotate-[15deg]"
                />
              </div>
            </div>
          </figure>

          {/* Mobile Content Readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(253,250,242,0.98)_10%,rgba(253,250,242,0.85)_35%,transparent_75%)] lg:hidden"
          />

          {/* Main Content */}
          <div className="relative z-20 mx-auto flex max-w-[780px] flex-col items-center px-8 pt-8 pb-12 text-center sm:px-16 sm:pt-24 sm:pb-28 lg:px-6 lg:pt-16 lg:pb-30">
            <h2
              id="research-cta-heading"
              className="research-cta-heading section-heading"
            >
              Your Next Discovery.
              <span className="block bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                Starts Here.
              </span>
            </h2>

            {/* CTA Button */}
            <div className="research-cta-button mt-5 sm:mt-7">
              <Link href="/shop" className="btn-primary group">
                Explore Collection
                <ArrowRight
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Overlapping Newsletter */}
        <div className="research-newsletter relative isolate z-30 mx-auto -mt-8 w-[92%] max-w-5xl overflow-hidden rounded-2xl border border-secondary/25 bg-[linear-gradient(120deg,#011321_0%,#10364e_45%,#021c30_100%)] p-4 shadow-[0_12px_35px_rgba(2,28,48,0.12)] sm:-mt-12 sm:p-6 lg:px-8 lg:py-6">
          {/* Golden Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(248,223,121,0.13),transparent_55%)]"
          />

          {/* Top Metallic Edge */}
          <span
            aria-hidden="true"
            className="absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-secondary-light/70 to-transparent"
          />

          <div className="grid items-center gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
            {/* Newsletter Content */}
            <div className="text-center lg:text-left">
              <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                Stay Ahead of Discovery.
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                New arrivals, research updates and exclusive offers.
              </p>
            </div>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe}>
              <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 p-1.5 pl-3 transition-all duration-300 focus-within:border-secondary/70 focus-within:bg-white/15 sm:gap-3 sm:pl-4">
                <Mail
                  size={19}
                  strokeWidth={1.5}
                  className="hidden shrink-0 text-secondary-light sm:block"
                  aria-hidden="true"
                />

                <label htmlFor="cta-newsletter-email" className="sr-only">
                  Email address
                </label>

                <input
                  id="cta-newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent py-2 font-sans text-xs text-white outline-none placeholder:text-white/50 sm:text-sm"
                />

                <button
                  type="submit"
                  className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-secondary via-secondary-light to-secondary px-3 font-heading text-xs font-bold text-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(248,223,121,0.2)] active:scale-[0.98] sm:h-11 sm:px-5 sm:text-sm"
                >
                  Subscribe
                  <ArrowRight
                    size={16}
                    strokeWidth={1.7}
                    className="hidden transition-transform duration-300 group-hover:translate-x-0.5 sm:block"
                  />
                </button>
              </div>

              <p className="mt-2 text-center text-[10px] text-white/50 lg:text-left">
                Email updates only. Unsubscribe anytime.
              </p>

              {notice && (
                <p role="status" className="mt-2 text-xs text-secondary-light">
                  {notice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
