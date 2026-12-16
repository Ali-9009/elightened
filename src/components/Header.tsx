"use client";

import { type CSSProperties, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  UserRound,
  FlaskConical,
  ChevronRight,
  ShoppingBasket,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";

const navLinks = [
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

function AnnouncementBar() {
  const discounts = [
    { quantity: "Buy 2–4 Vials", discount: "5%" },
    { quantity: "Buy 5–9 Vials", discount: "9%" },
    { quantity: "Buy 10+ Vials", discount: "15%" },
  ];

  const particles = Array.from({ length: 42 }, (_, index) => ({
    id: index,
    left: (index * 37.7) % 100,
    size: 2 + (index % 3),
    duration: 4 + (index % 5),
    delay: -((index * 1.7) % 9),
  }));

  function AnnouncementContent({ duplicate = false }: { duplicate?: boolean }) {
    return (
      <div
        aria-hidden={duplicate || undefined}
        className="flex shrink-0 items-center justify-center gap-5 whitespace-nowrap px-4 lg:gap-7"
      >
        {/* Main Heading */}
        <div className="flex shrink-0 items-center gap-3">
          <span className="h-px w-7 bg-linear-to-r from-transparent to-secondary-light" />

          <span className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-secondary-light sm:text-[13px]">
            Bundle & Save
          </span>

          <span className="h-px w-7 bg-linear-to-r from-secondary-light to-transparent" />
        </div>

        {/* Discount Offers */}
        <div className="flex shrink-0 items-center gap-5 lg:gap-7">
          {discounts.map((item, index) => (
            <div
              key={item.quantity}
              className="flex shrink-0 items-center gap-2.5 sm:gap-3"
            >
              {/* Quantity */}
              <span className="font-sans text-sm font-semibold text-white">
                {item.quantity}
              </span>

              {/* Discount Label */}
              <span className="relative isolate inline-flex h-[25px] min-w-[70px] shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[5px] border border-secondary-light/70 bg-linear-to-br from-[#FFF9DF] via-[#F8DF79] to-[#E9BB46] px-2.5 text-primary-dark shadow-[0_2px_10px_rgba(221,165,32,0.2)] sm:h-[27px] sm:min-w-[78px]">
                {/* Subtle Shine */}
                <span
                  aria-hidden="true"
                  className="announcement-offer-shine pointer-events-none absolute inset-y-0 left-0 -z-10 w-8 bg-linear-to-r from-transparent via-white/65 to-transparent"
                  style={{
                    animationDelay: `${index * 1.2}s`,
                  }}
                />

                <strong className="font-heading text-[15px] font-extrabold leading-none tracking-tight sm:text-base">
                  {item.discount}
                </strong>

                <span className="font-heading text-[10px] font-extrabold leading-none tracking-wide">
                  OFF
                </span>
              </span>

              {/* Divider */}
              {index !== discounts.length - 1 && (
                <span
                  aria-hidden="true"
                  className="ml-2.5 h-5 w-px bg-linear-to-b from-transparent via-white/40 to-transparent lg:ml-4"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label="Volume discount promotion"
      className="relative isolate w-full overflow-hidden border-b border-secondary/30 bg-linear-to-r from-primary-dark via-primary-light to-primary-dark py-2"
    >
      {/* Golden Glowing Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="announcement-gold-particle absolute -top-2 rounded-full bg-secondary-light"
            style={{
              left: `${particle.left}%`,
              width: particle.size,
              height: particle.size,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Desktop — Static */}
      <div className="relative mx-auto hidden max-w-7xl items-center justify-center lg:flex">
        <AnnouncementContent />
      </div>

      {/* Mobile & Tablet — Marquee */}
      <div className="announcement-viewport relative overflow-hidden lg:hidden">
        <div className="announcement-track flex w-max items-center">
          <AnnouncementContent />
          <AnnouncementContent duplicate />
          <AnnouncementContent duplicate />
        </div>
      </div>

      <style jsx global>{`
        /* Animated Background Gradient */

        .announcement-gradient {
          background:
            radial-gradient(
              ellipse at 30% 50%,
              var(--color-primary-light) 0%,
              transparent 55%
            ),
            radial-gradient(
              ellipse at 70% 50%,
              var(--color-secondary) 0%,
              transparent 65%
            );

          animation: announcement-gradient-flow 10s ease-in-out infinite
            alternate;
        }

        @keyframes announcement-gradient-flow {
          0% {
            transform: translate3d(-10%, 0, 0);
            opacity: 0.15;
          }

          100% {
            transform: translate3d(10%, 0, 0);
            opacity: 0.35;
          }
        }

        /* Golden Glowing Particles */

        .announcement-gold-particle {
          opacity: 0;

          box-shadow:
            0 0 4px var(--color-secondary-light),
            0 0 8px var(--color-secondary),
            0 0 14px var(--color-secondary);

          animation-name: announcement-gold-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes announcement-gold-fall {
          0% {
            transform: translate3d(-15px, -10px, 0) scale(0.6);
            opacity: 0;
          }

          20% {
            opacity: 0.65;
          }

          50% {
            opacity: 0.9;
          }

          80% {
            opacity: 0.5;
          }

          100% {
            transform: translate3d(25px, 60px, 0) scale(0.8);
            opacity: 0;
          }
        }

        /* Sequential Discount Shine */

        .announcement-offer-shine {
          opacity: 0;
          animation: announcement-offer-shine 6s ease-in-out infinite;
        }

        @keyframes announcement-offer-shine {
          0% {
            transform: translateX(-150%) skewX(-20deg);
            opacity: 0;
          }

          5% {
            opacity: 1;
          }

          20% {
            transform: translateX(350%) skewX(-20deg);
            opacity: 0;
          }

          100% {
            transform: translateX(350%) skewX(-20deg);
            opacity: 0;
          }
        }

        /* Mobile Marquee */

        .announcement-track {
          will-change: transform;
          animation: announcement-scroll 25s linear infinite;
        }

        @keyframes announcement-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-33.333333%, 0, 0);
          }
        }

        @media (hover: hover) {
          .announcement-viewport:hover .announcement-track {
            animation-play-state: paused;
          }
        }

        .announcement-viewport:active .announcement-track {
          animation-play-state: paused;
        }

        /* Mobile Optimization */

        @media (max-width: 640px) {
          .announcement-gold-particle:nth-child(n + 21) {
            display: none;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .announcement-gradient,
          .announcement-track,
          .announcement-offer-shine {
            animation: none;
            will-change: auto;
          }

          .announcement-gold-particle,
          .announcement-offer-shine {
            display: none;
          }

          .announcement-viewport {
            overflow-x: auto;
          }

          .announcement-track > [aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </aside>
  );
}

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

function MobileSidebar({ open, onClose, pathname }: MobileSidebarProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] transition-[visibility] duration-300 lg:hidden ${
        open ? "visible" : "invisible delay-300"
      }`}
      aria-hidden={!open}
    >
      {/* Background Overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-primary-dark/60 backdrop-blur-[4px] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-[min(350px,90vw)] flex-col overflow-hidden border-l border-secondary/25 bg-white shadow-[-15px_0_60px_rgba(2,28,48,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="relative isolate flex shrink-0 items-center justify-between overflow-hidden border-b border-secondary/25 bg-linear-to-br from-white via-accent-light to-accent/60 px-5 py-4">
          {/* Golden Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--color-secondary-light)_0%,transparent_70%)] opacity-40"
          />

          {/* Logo */}
          <Link
            href="/"
            onClick={onClose}
            aria-label="Elightened Amino Research home"
            className="inline-flex items-center"
          >
            <Image
              src="/assets-e/elightened.png"
              alt="Elightened Amino Research"
              width={180}
              height={65}
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="group flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-primary/15 bg-white text-primary shadow-sm transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white active:scale-95"
          >
            <X
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-300 motion-safe:group-hover:rotate-90"
            />
          </button>

          {/* Bottom Gold Accent */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-secondary/70 to-transparent"
          />
        </div>

        {/* Navigation */}
        <nav
          aria-label="Sidebar navigation"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6"
        >
          {/* Navigation Heading */}
          <div className="mb-4 flex items-center gap-3 px-2">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary/65">
              Navigation
            </span>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-linear-to-r from-secondary/50 to-transparent"
            />
          </div>

          {/* Navigation Links */}
          <div className="space-y-2">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`group relative isolate flex min-h-[50px] items-center justify-between overflow-hidden rounded-xl border px-4 py-3 font-heading text-[15px] font-bold tracking-tight transition-all duration-300 active:scale-[0.98] ${
                    active
                      ? "border-secondary/60 bg-linear-to-br from-primary-light via-primary to-primary-dark text-white shadow-[0_4px_16px_rgba(2,28,48,0.15)]"
                      : "border-transparent bg-white text-primary hover:border-secondary/30 hover:bg-accent-light"
                  }`}
                >
                  {/* Active Golden Glow */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right,var(--color-secondary)_0%,transparent_65%)] opacity-20"
                    />
                  )}

                  {/* Active Indicator */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-linear-to-b from-secondary-light via-secondary to-secondary-dark"
                    />
                  )}

                  <span>{link.name}</span>

                  <ChevronRight
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={`shrink-0 transition-all duration-300 motion-safe:group-hover:translate-x-1 ${
                      active
                        ? "text-secondary-light"
                        : "text-primary/40 group-hover:text-secondary-dark"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Account Section */}
          <div className="mt-7">
            <div className="mb-4 flex items-center gap-3 px-2">
              <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary/65">
                Account
              </span>

              <span
                aria-hidden="true"
                className="h-px flex-1 bg-linear-to-r from-secondary/50 to-transparent"
              />
            </div>

            <Link
              href="/account"
              onClick={onClose}
              className="group flex items-center gap-3 rounded-xl border border-secondary/30 bg-linear-to-br from-accent-light via-white to-accent/70 p-3 font-heading text-[15px] font-bold tracking-tight text-primary transition-all duration-300 hover:border-secondary hover:shadow-[0_4px_18px_rgba(221,165,32,0.12)] active:scale-[0.98]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-secondary/30 bg-linear-to-br from-secondary-light via-secondary to-secondary-dark text-primary-dark shadow-[0_3px_10px_rgba(221,165,32,0.15)]">
                <UserRound size={20} strokeWidth={1.7} aria-hidden="true" />
              </span>
              My Account
              <ChevronRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="ml-auto text-primary/50 transition-all duration-300 group-hover:text-secondary-dark motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="relative isolate shrink-0 overflow-hidden border-t border-secondary/40 bg-linear-to-br from-primary-light via-primary to-primary-dark px-5 pt-4 pb-[calc(16px+env(safe-area-inset-bottom))]">
          {/* Golden Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,var(--color-secondary)_0%,transparent_75%)] opacity-15"
          />

          <p className="flex items-center justify-center gap-2.5 font-sans text-xs font-medium text-white/90">
            <FlaskConical
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
              className="shrink-0 text-secondary-light"
            />
            For laboratory research use only
          </p>
        </div>
      </aside>
    </div>
  );
}

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frameId: number | null = null;

    function updateHeader() {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(difference) >= 10) {
        setHidden(difference > 0);
        lastY = currentY;
      }

      frameId = null;
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(updateHeader);
    }

    updateHeader();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);
  }, [pathname]);

  const isHidden = hidden && !menuOpen && !searchOpen;

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--gallery-sticky-top",
      isHidden ? "24px" : "90px"
    );

    return () => {
      document.documentElement.style.removeProperty("--gallery-sticky-top");
    };
  }, [isHidden]);

  return (
    <>
      <AnnouncementBar />

      <header
        className={`smart-header sticky top-0 z-50 w-full border-b ${
          isHidden ? "smart-header-hidden" : ""
        } ${
          scrolled
            ? "border-white/40 bg-white/25 shadow-[0_10px_40px_rgba(7,59,104,0.10)] backdrop-blur-[24px] backdrop-saturate-150"
            : "border-[#E2EDF2] bg-white shadow-none backdrop-blur-none"
        }`}
      >
        <div
          className={`mx-auto grid max-w-[1360px] grid-cols-[1fr_auto] items-center gap-4 px-4 transition-[padding] duration-300 ease-in-out sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10 ${scrolled ? "py-1" : "py-2"} `}
        >
          <Link
            href="/"
            aria-label="Elightened Amino Research home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/assets-e/elightened.png"
              alt="Elightened Amino Research"
              width={200}
              height={65}
              priority
              className="h-16 w-auto origin-left object-contain transition-[height] duration-300 ease-in-out sm:h-18"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-7 lg:flex xl:gap-10"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group text-md relative font-sans font-semibold whitespace-nowrap transition-colors duration-300 ${
                    active
                      ? "text-primary"
                      : "hover:text-primary text-[#514654]"
                  }`}
                >
                  {link.name}

                  <span
                    className={`bg-secondary absolute -bottom-2 left-0 h-[2px] rounded-full transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end">
            <button
              type="button"
              data-header-search-trigger
              onClick={() => {
                setSearchOpen((current) => !current);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="header-search"
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            <Link
              href="/account"
              aria-label="My account"
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <UserRound size={21} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <ShoppingBasket size={21} strokeWidth={1.8} />

              {cartCount > 0 && (
                <span className="bg-secondary absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-sans text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(true);
                setSearchOpen(false);
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="text-primary-dark flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:bg-[#E3F2FF] sm:h-11 sm:w-11 lg:hidden"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />

      <style jsx global>{`
        @keyframes spectrum-announcement-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .announcement-track {
          animation: spectrum-announcement-scroll 45s linear infinite;
          will-change: transform;
        }

        @media (max-width: 640px) {
          .announcement-track {
            animation-duration: 35s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
        .smart-header {
          transform: translate3d(0, 0, 0);

          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s ease,
            backdrop-filter 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .smart-header-hidden {
          transform: translate3d(0, -110%, 0);
          pointer-events: none;
        }

        .smart-header:has(:focus-visible) {
          transform: translate3d(0, 0, 0);
          pointer-events: auto;
        }

        @media (prefers-reduced-motion: reduce) {
          .smart-header {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
