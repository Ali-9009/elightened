"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, X, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const GATE_KEY = "pursuit-researcher-verified-v1";
const POPUP_KEY = "pursuit-newsletter-dismissed";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState("");

  const timerRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const schedulePopup = () => {
      if (timerRef.current !== null) return;

      try {
        if (sessionStorage.getItem(POPUP_KEY) === "true") return;
      } catch {}

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setIsOpen(true);
      }, 3000);
    };

    try {
      if (localStorage.getItem(GATE_KEY) === "accepted") {
        schedulePopup();
      }
    } catch {}

    window.addEventListener("researcher-gate:accepted", schedulePopup);

    return () => {
      window.removeEventListener("researcher-gate:accepted", schedulePopup);
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      timerRef.current = null;
    };
  }, []);

  const closePopup = () => {
    setIsOpen(false);

    try {
      sessionStorage.setItem(POPUP_KEY, "true");
    } catch {}
  };

  const openPopup = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = null;

    setNotice("");
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !agreed) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "Elightened Amino Research - Newsletter Subscription";
    const body = `Email: ${email.trim()}\n\nI agree to receive research updates and offers from Elightened Amino Research.`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <>
      {/* Floating Newsletter Button */}
      <button
        type="button"
        onClick={openPopup}
        aria-label="Open newsletter"
        className="fixed bottom-5 left-5 z-50 flex size-13 items-center justify-center rounded-full border border-secondary/50 bg-linear-to-br from-primary-light via-primary to-primary-dark text-white shadow-[0_5px_22px_rgba(2,28,48,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_8px_28px_rgba(221,165,32,0.2)] sm:bottom-7 sm:left-7 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
      >
        <Mail size={22} strokeWidth={1.7} />
        <span className="absolute right-0 top-0 size-3 rounded-full border-2 border-white bg-secondary" />
      </button>

      {isOpen && (
        <div
          className="newsletter-overlay fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#011321]/65 p-3 backdrop-blur-md sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePopup();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-heading"
            aria-describedby="newsletter-description"
            className="newsletter-popup relative my-auto w-full max-w-[460px] overflow-hidden rounded-[24px] border border-secondary/25 bg-white shadow-[0_25px_90px_rgba(0,0,0,0.3)] sm:rounded-[28px]"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closePopup}
              aria-label="Close newsletter"
              className="absolute top-3 right-3 z-40 flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-white/20 sm:top-4 sm:right-4"
            >
              <X size={19} strokeWidth={1.7} />
            </button>

            {/* Product Showcase */}
            <div className="newsletter-hero relative isolate h-[190px] overflow-hidden sm:h-[215px]">
              {/* Dark Gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[linear-gradient(125deg,#011321_0%,#0B3047_48%,#163B52_100%)]"
              />

              {/* Gold Ambient Lighting */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_85%,rgba(221,165,32,0.22),transparent_55%),radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.07),transparent_55%)]"
              />

              {/* Brand Logo */}
              <Image
                src="/assets-e/elightened.png"
                alt="Elightened Amino Research"
                width={200}
                height={65}
                className="absolute top-5 left-5 z-20 h-9 w-auto object-contain brightness-0 invert sm:top-6 sm:left-6 sm:h-11"
              />

              {/* Vials — Original Composition */}
              <div className="absolute bottom-0 left-1/2 h-[155px] w-[235px] -translate-x-1/2 sm:h-[175px] sm:w-[260px]">
                {/* Left Vial */}
                <div className="newsletter-vial-left absolute bottom-1 left-[15%] h-[85%] w-[48%] -rotate-[18deg]">
                  <Image
                    src="/prod-pngs/glp-1.png"
                    alt=""
                    fill
                    sizes="125px"
                    className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)]"
                  />
                </div>

                {/* Right Vial */}
                <div className="newsletter-vial-right absolute right-[10%] bottom-0 h-[95%] w-[52%] rotate-[12deg]">
                  <Image
                    src="/prod-pngs/epita.png"
                    alt=""
                    fill
                    sizes="135px"
                    className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)]"
                  />
                </div>
              </div>

              {/* Bottom Gold Line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[12%] bottom-0 h-px bg-linear-to-r from-transparent via-secondary-light to-transparent"
              />
            </div>

            {/* Newsletter Content */}
            <div className="relative px-5 pt-6 pb-6 text-center sm:px-8 sm:pt-7 sm:pb-8">
              {/* Heading */}
              <h2
                id="newsletter-heading"
                className="font-heading text-[28px] font-extrabold leading-[1.12] tracking-[-0.04em] text-primary sm:text-[34px]"
              >
                Stay Ahead of
                <span className="block bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                  Discovery.
                </span>
              </h2>

              <p
                id="newsletter-description"
                className="mx-auto mt-3 max-w-[320px] text-[13px] leading-[1.8] text-muted sm:text-sm"
              >
                Research updates, new arrivals and exclusive offers, delivered
                straight to your inbox.
              </p>

              {/* Subscription Form */}
              <form onSubmit={handleSubscribe} className="mt-6 text-left">
                {/* Email Input */}
                <div className="group relative">
                  <Mail
                    size={18}
                    strokeWidth={1.6}
                    className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary/60 transition-colors group-focus-within:text-secondary-dark"
                  />

                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>

                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email address"
                    className="h-[52px] w-full rounded-xl border border-primary/15 bg-surface pr-4 pl-11 text-sm text-primary outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-secondary focus:bg-white focus:shadow-[0_0_0_3px_rgba(221,165,32,0.08)]"
                  />
                </div>

                {/* Consent */}
                <div className="mt-4 flex items-start gap-2.5">
                  <input
                    id="newsletter-consent"
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(event) => setAgreed(event.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
                  />

                  <label
                    htmlFor="newsletter-consent"
                    className="cursor-pointer text-[11px] leading-[1.7] text-muted"
                  >
                    I agree to receive email updates and offers. Unsubscribe
                    anytime. See our{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={closePopup}
                      className="font-semibold text-primary underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                {/* Subscribe Button */}
                <button
                  type="submit"
                  disabled={!agreed || !email.trim()}
                  className="btn-primary mt-5 w-full gap-2 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Subscribe Now
                  <ArrowRight
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                {/* Privacy Note */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  <ShieldCheck
                    size={13}
                    strokeWidth={1.6}
                    className="text-secondary-dark"
                  />
                  <span className="text-[10px] text-muted">
                    Your inbox. Your choice.
                  </span>
                </div>

                {notice && (
                  <p
                    role="status"
                    className="mt-3 text-center text-xs leading-relaxed text-primary"
                  >
                    {notice}
                  </p>
                )}
              </form>
            </div>
          </section>
        </div>
      )}

      <style jsx>{`
        .newsletter-popup {
          animation: newsletterEntrance 0.45s cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .newsletter-vial-left {
          animation: newsletterFloatLeft 4s ease-in-out infinite;
        }

        .newsletter-vial-right {
          animation: newsletterFloatRight 4.5s ease-in-out infinite;
        }

        @keyframes newsletterEntrance {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes newsletterFloatLeft {
          0%,
          100% {
            translate: 0 0;
          }

          50% {
            translate: 0 -5px;
          }
        }

        @keyframes newsletterFloatRight {
          0%,
          100% {
            translate: 0 0;
          }

          50% {
            translate: 0 -7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-popup,
          .newsletter-vial-left,
          .newsletter-vial-right {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
