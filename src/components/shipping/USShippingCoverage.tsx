"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Clock3, MapPin, Navigation, RotateCcw } from "lucide-react";
import usa from "@/data/us-map-data.json";

const hub = { x: 115.5, y: 314.8 };

const destinations = [
  { name: "Seattle", x: 124.3, y: 51.6 },
  { name: "Denver", x: 328.9, y: 240.9 },
  { name: "Minneapolis", x: 546, y: 163 },
  { name: "Chicago", x: 575.2, y: 201.2 },
  { name: "Nashville", x: 614, y: 321 },
  { name: "New York", x: 768.3, y: 192.4 },
];

const stateNames: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
  DC: "District of Columbia",
};

export default function USShippingCoverage() {
  const [activeState, setActiveState] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const selectedState = hoveredState || activeState;
  const selectedCity = hoveredCity || activeCity;
  const location =
    hoveredCity ||
    (hoveredState
      ? stateNames[hoveredState]
      : activeCity || (activeState ? stateNames[activeState] : undefined));
  const stateCount = new Set(
    usa.states
      .filter((state) => stateNames[state.id] && state.id !== "DC")
      .map((state) => state.id)
  ).size;

  const reset = () => {
    setActiveState(null);
    setHoveredState(null);
    setActiveCity(null);
    setHoveredCity(null);
  };

  const selectState = (id: string) => {
    setActiveState(id);
    setActiveCity(null);
  };

  const selectCity = (name: string) => {
    setActiveCity(name);
    setActiveState(null);
  };

  const handleKey = (event: KeyboardEvent<SVGElement>, action: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

  return (
    <section
      aria-labelledby="shipping-coverage-title"
      className="w-full px-4 py-12 md:py-16 sm:px-6 lg:px-8"
    >
      <div
        data-aos="fade-up"
        className="mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]"
      >
        {/* Map Panel */}
        <div className="flex min-w-0 flex-col rounded-3xl border border-border bg-white p-4 sm:p-6">
          <header className="mb-4 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-primary">
                <Navigation size={19} strokeWidth={1.7} />
              </span>
              <div>
                <h2
                  id="shipping-coverage-title"
                  className="font-heading text-base font-bold text-secondary sm:text-lg"
                >
                  Shipping Coverage
                </h2>
                <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
                  United States · Interactive map
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-accent-light px-3 py-2 text-xs font-semibold text-secondary transition-colors hover:border-primary/30 hover:text-primary"
            >
              <RotateCcw size={14} strokeWidth={1.7} /> Reset
            </button>
          </header>

          {/* Interactive Map */}
          <div className="relative isolate flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-accent-light via-white to-accent p-2 sm:p-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(100,82,161,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,82,161,0.07)_1px,transparent_1px)] bg-size-[24px_24px]"
            />
            <svg
              viewBox="0 0 900 540"
              role="group"
              aria-label="Illustrative United States shipping map"
              className="block h-auto w-full"
            >
              <path d={usa.outline} fill="var(--color-accent)" />
              {usa.states.map((state) => {
                const isHub = state.id === "CA";
                const selected = selectedState === state.id && !selectedCity;
                const name =
                  stateNames[state.id] ||
                  (state as { name?: string }).name ||
                  state.id;
                return (
                  <path
                    key={state.id}
                    d={state.d}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${name}`}
                    aria-pressed={activeState === state.id}
                    fill={
                      isHub || selected
                        ? "var(--color-primary)"
                        : "color-mix(in srgb, var(--color-primary) 19%, white)"
                    }
                    stroke="white"
                    strokeWidth={1.4}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-colors duration-200 outline-none focus-visible:stroke-primary-dark"
                    onMouseEnter={() => setHoveredState(state.id)}
                    onMouseLeave={() => setHoveredState(null)}
                    onFocus={() => setHoveredState(state.id)}
                    onBlur={() => setHoveredState(null)}
                    onClick={() => selectState(state.id)}
                    onKeyDown={(event) =>
                      handleKey(event, () => selectState(state.id))
                    }
                  >
                    <title>{name}</title>
                  </path>
                );
              })}

              {destinations.map((city) => {
                const active = selectedCity === city.name;
                return (
                  <g key={city.name}>
                    <path
                      d={`M ${hub.x} ${hub.y} L ${city.x} ${city.y}`}
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth={active ? 2.4 : 1.2}
                      strokeDasharray="4 6"
                      opacity={active ? 0.95 : selectedCity ? 0.15 : 0.4}
                      className="pointer-events-none"
                    />
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`Highlight route to ${city.name}`}
                      aria-pressed={activeCity === city.name}
                      className="group cursor-pointer outline-none"
                      onMouseEnter={() => setHoveredCity(city.name)}
                      onMouseLeave={() => setHoveredCity(null)}
                      onFocus={() => setHoveredCity(city.name)}
                      onBlur={() => setHoveredCity(null)}
                      onClick={() => selectCity(city.name)}
                      onKeyDown={(event) =>
                        handleKey(event, () => selectCity(city.name))
                      }
                    >
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r="15"
                        fill="transparent"
                      />
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 6 : 4}
                        fill="var(--color-primary)"
                        stroke="white"
                        strokeWidth="2"
                        className="group-focus-visible:stroke-secondary"
                      />
                      <text
                        x={city.x}
                        y={city.y - 12}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="600"
                        fill="var(--color-secondary)"
                        stroke="white"
                        strokeWidth="3"
                        paintOrder="stroke"
                        className="pointer-events-none font-sans"
                      >
                        {city.name}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Dallas Hub */}
              <g className="pointer-events-none">
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="12"
                  fill="var(--color-primary)"
                  opacity="0.15"
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="6"
                  fill="var(--color-secondary)"
                  stroke="white"
                  strokeWidth="2.5"
                />
                <rect
                  x={hub.x - 62}
                  y={hub.y + 13}
                  width="124"
                  height="38"
                  rx="9"
                  fill="var(--color-secondary)"
                />
                <text
                  x={hub.x}
                  y={hub.y + 29}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="white"
                >
                  Los Angeles, CA
                </text>
                <text
                  x={hub.x}
                  y={hub.y + 41}
                  textAnchor="middle"
                  fontSize="9"
                  fill="white"
                  opacity="0.75"
                >
                  Dispatch Origin
                </text>
              </g>
            </svg>
          </div>

          <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-primary/20" /> Coverage
                area
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-primary" /> Selected
                state
              </span>
            </div>
            <span>Click a state to explore</span>
          </footer>
        </div>

        {/* Shipping Details Panel */}
        <aside
          aria-label="Shipping information"
          className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-linear-to-bl from-accent-light via-white to-white p-5 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-primary via-primary-light to-transparent"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold tracking-widest text-primary uppercase">
              <MapPin size={13} /> Nationwide
            </span>
            <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-white/70 text-primary">
              <Navigation size={19} strokeWidth={1.7} />
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-heading text-5xl font-bold leading-none tracking-tighter text-secondary">
              {stateCount}
            </span>
            <span className="text-sm text-muted">states</span>
          </div>
          <p className="mt-3 text-[10px] font-bold tracking-widest text-primary uppercase">
            Illustrated shipping coverage
          </p>

          <div className="mt-6 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-primary">
                <MapPin size={21} strokeWidth={1.7} />
              </span>
              <div aria-live="polite">
                <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                  {location ? "Selected destination" : "Dispatch origin"}
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-secondary">
                  {location || "Los Angeles, California"}
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {location
                ? `Shipping information for ${location}. Actual routes and availability depend on the carrier.`
                : "Select a state or city on the map to explore our domestic shipping network."}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-primary/10 bg-linear-to-br from-accent-light to-accent p-4 sm:p-5">
            <p className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-primary uppercase">
              <Clock3 size={15} strokeWidth={1.7} /> Estimated delivery
            </p>
            <p className="mt-3 font-heading text-2xl font-bold tracking-tight text-secondary">
              At checkout
            </p>
            <p className="mt-1 text-xs text-muted">
              Carrier-based delivery estimates
            </p>
            <div aria-hidden="true" className="mt-5 grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4].map((index) => (
                <span
                  key={index}
                  className={`h-1 rounded-full ${index < 3 ? "bg-primary" : "bg-primary/20"}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-auto pt-5 text-[11px] leading-relaxed text-muted">
            Illustrative routes only, not live tracking. Carrier availability
            and delivery times may vary.
          </p>
        </aside>
      </div>
    </section>
  );
}
