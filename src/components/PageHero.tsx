import Image from "next/image";
import Link from "next/link";

const particles = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  left: (index * 37.7) % 100,
  size: 3 + (index % 5),
  duration: 6 + (index % 7),
  delay: -((index * 2.3) % 13),
}));

export default function PageHero({
  title,
  highlight,
  description,
  breadcrumb,
  isPolicy = false,
}: {
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: string;
  isPolicy?: boolean;
}) {
  return (
    <header className="relative isolate w-full overflow-hidden border-b border-secondary/40 bg-linear-to-br from-primary-dark via-primary to-primary-light">
      {/* Animated Gradient */}
      <div
        aria-hidden="true"
        className="page-hero-gradient pointer-events-none absolute -inset-[30%] -z-20"
      />

      {/* Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_100%,var(--color-secondary)_0%,transparent_55%)] opacity-[0.12]"
      />

      {/* Glowing Golden Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="page-hero-particle absolute -top-3 rounded-full bg-secondary-light"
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

      {/* Brand Icon Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-16 -z-10 aspect-square w-[240px] -translate-y-1/2 -rotate-12 opacity-[0.07] sm:right-0 sm:w-[320px] lg:right-[6%] lg:w-[420px] lg:opacity-[0.10]"
      >
        <Image
          src="/assets-e/logo-overlay.png"
          alt=""
          fill
          sizes="(max-width: 640px) 240px, 420px"
          className="object-contain brightness-0 invert"
        />
      </div>

      {/* Page Content */}
      <div
        className={`relative z-10 mx-auto w-full py-9 sm:py-11 lg:py-14 ${
          isPolicy
            ? "max-w-[76rem] px-4 sm:px-6 lg:px-8"
            : "max-w-7xl px-5 sm:px-6 lg:px-0"
        }`}
      >
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 font-sans text-xs font-medium text-white/70 sm:text-sm"
          >
            <Link
              href="/"
              className="transition-colors duration-300 hover:text-secondary-light"
            >
              Home
            </Link>

            <span aria-hidden="true" className="text-secondary">
              /
            </span>

            <span
              aria-current="page"
              className="font-semibold text-secondary-light"
            >
              {breadcrumb}
            </span>
          </nav>
        )}

        {/* Heading */}
        <h1 className="max-w-[850px] font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
          {title}{" "}
          {highlight && (
            <span className="bg-linear-to-r from-secondary-light via-secondary to-secondary-light bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </h1>

        {/* Description */}
        {description && (
          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
            {description}
          </p>
        )}
      </div>

      <style>{`
  /* Animated Background Gradient */

  .page-hero-gradient {
    background:
      radial-gradient(
        ellipse at 75% 40%,
        var(--color-primary-light) 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse at 15% 80%,
        var(--color-primary) 0%,
        transparent 60%
      );

    opacity: 0.65;
    animation: page-hero-gradient-flow 12s ease-in-out infinite alternate;
  }

  @keyframes page-hero-gradient-flow {
    0% {
      transform: translate3d(-5%, -3%, 0);
      opacity: 0.45;
    }

    100% {
      transform: translate3d(5%, 3%, 0);
      opacity: 0.85;
    }
  }

  /* Golden Glowing Particles */

  .page-hero-particle {
    opacity: 0;

    background: var(--color-secondary-light);

    box-shadow:
      0 0 5px var(--color-secondary-light),
      0 0 12px var(--color-secondary),
      0 0 20px var(--color-secondary);

    animation-name: page-hero-particle-fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }

  @keyframes page-hero-particle-fall {
    0% {
      transform: translate3d(-20px, -15px, 0) scale(0.6);
      opacity: 0;
    }

    15% {
      opacity: 0.8;
    }

    50% {
      opacity: 1;
    }

    85% {
      opacity: 0.7;
    }

    100% {
      transform: translate3d(65px, 450px, 0) scale(0.8);
      opacity: 0;
    }
  }

  /* Mobile Optimization */

  @media (max-width: 640px) {
    .page-hero-particle:nth-child(n + 25) {
      display: none;
    }
  }

  /* Reduced Motion */

  @media (prefers-reduced-motion: reduce) {
    .page-hero-gradient {
      animation: none;
    }

    .page-hero-particle {
      display: none;
    }
  }
`}</style>
    </header>
  );
}
