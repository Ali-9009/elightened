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

  const selectedCity = hoveredCity ?? (hoveredState ? null : activeCity);
  const selectedState = selectedCity ? null : (hoveredState ?? activeState);
  const location =
    selectedCity ||
    (selectedState ? stateNames[selectedState] || selectedState : null);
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
      className="bg-background px-4 py-10 font-sans text-primary sm:px-6 md:py-14 lg:px-8"
    >
      <div
        data-aos="fade-up"
        className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-[minmax(340px,0.85fr)_minmax(0,1.65fr)]"
      >
        <div className="flex min-w-0 flex-col justify-center bg-linear-to-br from-primary-light via-primary to-primary-dark px-5 py-6 text-background sm:px-8 sm:py-8 xl:px-10">
          <header>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-background/80 uppercase">
              <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
              US shipping
            </div>
            <h2
              id="shipping-coverage-title"
              className="mt-3 font-heading text-[28px] font-bold leading-tight tracking-[-0.04em] text-background xl:text-[34px]"
            >
              Shipping coverage
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-background/75">
              Select a state or city to explore the map.
            </p>
          </header>

          <div className="relative my-5 grid grid-cols-[32px_minmax(0,1fr)] items-center gap-x-3 gap-y-5 border-y border-background/15 py-5 lg:my-7 lg:gap-y-7 lg:py-7">
            <span
              aria-hidden="true"
              className="absolute inset-y-10 left-[15px] border-l border-dashed border-silver lg:inset-y-12"
            />
            <span
              aria-hidden="true"
              className="relative grid size-8 place-items-center rounded-full border border-background/40 bg-dark-surface"
            >
              <span className="size-2.5 rounded-sm bg-background" />
            </span>
            <div>
              <p className="text-xs font-medium text-background/70">
                Ships from
              </p>
              <p className="mt-0.5 font-heading text-base font-bold">
                Los Angeles, CA
              </p>
            </div>

            <span className="relative grid size-8 place-items-center rounded-full bg-background text-primary">
              <MapPin size={17} strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-background/70">
                Destination
              </p>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="mt-0.5 font-heading text-base font-bold"
              >
                {location || "Select on the map"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-sm leading-relaxed text-background/80">
            <Clock3
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <p>Delivery estimates appear at checkout.</p>
          </div>
        </div>

        <div className="relative isolate flex min-w-0 flex-col justify-center bg-linear-to-b from-background to-surface">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--color-silver)_0.8px,transparent_1px)] bg-size-[20px_20px] opacity-25"
          />
          <div className="flex items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5">
            <div className="flex items-baseline gap-2">
              <strong className="font-heading text-2xl font-extrabold tracking-tight text-primary tabular-nums">
                {stateCount}
              </strong>
              <span className="text-sm font-medium text-primary-light">
                states shown
              </span>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" />
              Reset map
            </button>
          </div>

          <div className="mx-auto w-full max-w-[760px] px-1 py-3 sm:px-5">
            <svg
              viewBox="0 0 900 540"
              role="group"
              aria-label="Illustrative United States shipping map"
              className="block h-auto w-full"
            >
              <path d={usa.outline} fill="var(--color-border)" />
              {usa.states.map((state) => {
                const selected = selectedState === state.id;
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
                      selected
                        ? "var(--color-primary-light)"
                        : "var(--color-border)"
                    }
                    stroke="var(--color-background)"
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                    className="cursor-pointer outline-none transition-colors duration-200 focus-visible:stroke-primary-dark focus-visible:stroke-[4]"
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

              {/* Draw the routes below all city markers and labels. */}
              {destinations.map((city) => {
                const active = selectedCity === city.name;
                const midX = (hub.x + city.x) / 2;
                const midY = (hub.y + city.y) / 2;
                const lift = Math.min(
                  104,
                  Math.abs(city.x - hub.x) * 0.22,
                  midY * 0.8
                );

                return (
                  <path
                    key={city.name}
                    d={`M ${hub.x} ${hub.y} Q ${midX} ${midY - lift} ${city.x} ${city.y}`}
                    fill="none"
                    stroke={
                      active
                        ? "var(--color-primary-dark)"
                        : "var(--color-primary-light)"
                    }
                    strokeWidth={active ? 3.4 : 1.65}
                    strokeDasharray={active ? undefined : "4 6"}
                    strokeLinecap="round"
                    opacity={active ? 0.95 : selectedCity ? 0.18 : 0.65}
                    className="pointer-events-none"
                  />
                );
              })}

              {destinations.map((city) => {
                const active = selectedCity === city.name;
                return (
                  <g
                    key={city.name}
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
                    <circle cx={city.x} cy={city.y} r="19" fill="transparent" />
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={active ? 8 : 5}
                      fill="var(--color-primary)"
                      stroke="var(--color-background)"
                      strokeWidth="2"
                      className="group-focus-visible:stroke-primary-dark group-focus-visible:stroke-[4]"
                    />
                    <text
                      x={city.x}
                      y={city.y - 14}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight="600"
                      fill="var(--color-primary-dark)"
                      stroke="var(--color-background)"
                      strokeWidth="3"
                      paintOrder="stroke"
                      className="pointer-events-none font-sans"
                    >
                      {city.name}
                    </text>
                  </g>
                );
              })}

              {/* Los Angeles hub */}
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
                  fill="var(--color-primary-dark)"
                  stroke="var(--color-background)"
                  strokeWidth="2.5"
                />
                <rect
                  x={hub.x - 62}
                  y={hub.y + 13}
                  width="124"
                  height="38"
                  rx="9"
                  fill="var(--color-primary-dark)"
                />
                <text
                  x={hub.x}
                  y={hub.y + 29}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--color-background)"
                >
                  Los Angeles, CA
                </text>
                <text
                  x={hub.x}
                  y={hub.y + 41}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--color-background)"
                  opacity="0.75"
                >
                  Dispatch Origin
                </text>
              </g>
            </svg>
          </div>
          <p className="px-4 pb-4 text-center text-[11px] leading-relaxed text-primary-light sm:px-6 sm:pb-5 sm:text-xs">
            Routes are illustrative. Actual routes and availability vary by
            carrier.
          </p>
        </div>
      </div>
    </section>
  );
}
