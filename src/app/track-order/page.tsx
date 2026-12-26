"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Check,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import PageHero from "@/components/PageHero";

interface DemoOrder {
  id: string;
  email: string;
  status: keyof typeof statusLabels;
  carrier: string;
  eta: string;
  items: { name: string; qty: number }[];
}

const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "ORD-1042",
    email: "demo@yourshop.com",
    status: "out_for_delivery",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "BPC-157", qty: 1 }],
  },
  {
    id: "ORD-1033",
    email: "sara@example.com",
    status: "shipped",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "TB-500", qty: 1 }],
  },
  {
    id: "ORD-1001",
    email: "ali@example.com",
    status: "delivered",
    carrier: "Demo carrier",
    eta: "Delivered (demo)",
    items: [{ name: "GHK-Cu", qty: 1 }],
  },
];

const STEPS = [
  {
    key: "placed",
    label: "Order Placed",
    description: "Your order has been received.",
    icon: Package,
  },
  {
    key: "packed",
    label: "Packed",
    description: "Your order is prepared for shipping.",
    icon: PackageCheck,
  },
  {
    key: "shipped",
    label: "Shipped",
    description: "Your package is on its way.",
    icon: Truck,
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    description: "Your package is with the delivery carrier.",
    icon: MapPin,
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Your package has arrived.",
    icon: Check,
  },
];

const statusLabels = {
  placed: "Order Placed",
  packed: "Order Packed",
  shipped: "On Its Way",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      {/* Silent Button */}
      <span className="absolute top-[85px] -left-[3px] h-7 w-1 rounded-l-md bg-[#454b4d]" />

      {/* Volume Buttons */}
      <span className="absolute top-[130px] -left-[3px] h-12 w-1 rounded-l-md bg-[#454b4d]" />
      <span className="absolute top-[190px] -left-[3px] h-12 w-1 rounded-l-md bg-[#454b4d]" />

      {/* Power Button */}
      <span className="absolute top-[155px] -right-[3px] h-16 w-1 rounded-r-md bg-[#454b4d]" />

      {/* Metallic Frame */}
      <div className="relative rounded-[48px] border-2 border-[#737b7d] bg-linear-to-br from-[#555d60] via-[#181d20] to-[#40484b] p-[5px] shadow-[0_30px_65px_rgba(8,13,16,0.18),0_5px_12px_rgba(8,13,16,0.12)]">
        {/* Black Bezel */}
        <div className="rounded-[43px] bg-[#080d10] p-[7px]">
          {/* Phone Screen */}
          <div className="relative flex h-[500px] flex-col overflow-hidden rounded-[36px] bg-white sm:h-[560px]">
            {/* Status Bar */}
            <div className="relative z-30 flex h-12 shrink-0 items-center justify-between bg-white px-5">
              <span className="text-xs font-bold text-dark">9:41</span>

              {/* Dynamic Island */}
              <div className="absolute top-2.5 left-1/2 flex h-[25px] w-[90px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
                <span className="size-2.5 rounded-full border border-[#252d3a] bg-[#101725]" />
              </div>

              {/* Signal, Wi-Fi & Battery */}
              <div className="flex items-center gap-1">
                <svg
                  width="15"
                  height="12"
                  viewBox="0 0 15 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="0" y="8" width="2.5" height="4" rx="0.7" />
                  <rect x="4" y="5" width="2.5" height="7" rx="0.7" />
                  <rect x="8" y="2.5" width="2.5" height="9.5" rx="0.7" />
                  <rect x="12" y="0" width="2.5" height="12" rx="0.7" />
                </svg>

                <svg
                  width="14"
                  height="12"
                  viewBox="0 0 14 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 3.5C4.5 0 9.5 0 13 3.5" />
                  <path d="M3.5 6C5.5 4 8.5 4 10.5 6" />
                  <path d="M6 8.5C6.5 8 7.5 8 8 8.5" />
                  <circle cx="7" cy="10.5" r=".5" />
                </svg>

                <div className="relative h-[10px] w-[20px] rounded-[3px] border border-dark/70 p-px">
                  <div className="h-full w-[85%] rounded-[1px] bg-dark" />
                  <span className="absolute top-[2px] -right-[3px] h-1 w-[2px] rounded-r bg-dark/60" />
                </div>
              </div>
            </div>

            {/* Screen Content */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>

            {/* Home Indicator */}
            <div className="flex h-6 shrink-0 items-center justify-center border-t border-primary/5 bg-white">
              <span className="h-[4px] w-[105px] rounded-full bg-dark" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackingPhone({
  phase,
  order,
  currentStep,
  progress,
}: {
  phase: string;
  order: DemoOrder | null;
  currentStep: number;
  progress: number;
}) {
  return (
    <aside
      aria-label="Order tracking preview"
      className="relative mx-auto w-full min-w-0"
    >
      <PhoneFrame>
        {/* =====================================
            APP HEADER
        ===================================== */}

        <header className="hero-glass relative isolate border-b border-primary/15 px-5  py-5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" aria-label="Pursuit Biolabs homepage">
              <Image
                src="/assets-e/elightened.png"
                alt="Pursuit Biolabs"
                width={130}
                height={80}
                className="h-auto w-20 object-contain"
              />
            </Link>

            <span className="flex size-9 items-center justify-center rounded-full border border-primary/15 bg-white/80 text-primary-dark">
              <Package size={18} strokeWidth={1.6} />
            </span>
          </div>
        </header>

        <div aria-live="polite" aria-busy={phase === "loading"}>
          {/* =====================================
              IDLE STATE
          ===================================== */}

          {phase === "idle" && (
            <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-7 text-center">
              <div className="relative flex size-24 items-center justify-center rounded-full border border-primary/15 bg-linear-to-br from-white to-primary/15">
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full border border-dashed border-primary/30 motion-safe:animate-[spin_20s_linear_infinite]"
                />

                <PackageSearch
                  size={40}
                  strokeWidth={1.3}
                  className="text-primary-dark"
                />
              </div>

              <h3 className="font-heading mt-7 text-2xl font-semibold tracking-tight text-dark">
                Ready to Track.
              </h3>

              <p className="mt-3 max-w-[230px] text-xs leading-6 text-muted">
                Enter your order details to view shipment progress.
              </p>
            </div>
          )}

          {/* =====================================
              LOADING STATE
          ===================================== */}

          {phase === "loading" && (
            <div className="flex min-h-[350px] flex-col items-center justify-center px-5 text-center">
              <div className="flex size-20 items-center justify-center rounded-full border border-primary/15 bg-primary/2">
                <span className="size-10 animate-spin rounded-full border-[3px] border-primary/15 border-t-primary-dark motion-reduce:animate-none" />
              </div>

              <h3 className="font-heading mt-6 text-xl font-semibold text-dark">
                Finding Your Order.
              </h3>

              <p className="mt-3 text-xs text-muted">
                Checking your order details...
              </p>
            </div>
          )}

          {/* =====================================
              NOT FOUND STATE
          ===================================== */}

          {phase === "missing" && (
            <div className="flex min-h-[350px] flex-col items-center justify-center px-5 text-center">
              <span className="flex size-20 items-center justify-center rounded-full border border-primary/15 bg-primary/2 text-primary-dark">
                <Search size={34} strokeWidth={1.5} />
              </span>

              <h3 className="font-heading mt-6 text-xl font-semibold text-dark">
                Order Not Found.
              </h3>

              <p className="mt-3 max-w-[240px] text-xs leading-6 text-muted">
                Check your order number and billing email, then try again.
              </p>
            </div>
          )}

          {/* =====================================
              ORDER FOUND
          ===================================== */}

          {phase === "found" && order && (
            <div className="px-4 py-5">
              {/* Current Status */}

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-[9px] font-bold tracking-wider text-primary-dark uppercase">
                  <span className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
                  Demo Shipment
                </span>

                <h3 className="font-heading mt-3 text-[25px] leading-tight font-bold tracking-tight text-dark">
                  {statusLabels[order.status]}
                </h3>

                <p className="mt-1.5 text-xs text-muted">{order.id}</p>
              </div>

              {/* Delivery Progress */}

              <div className="mt-5 rounded-2xl border border-primary/15 bg-linear-to-br from-white to-primary/10 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold text-dark">
                    Shipment Progress
                  </span>

                  <span className="text-xs font-bold text-primary-dark">
                    {Math.round(progress)}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Shipment progress"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-2 overflow-hidden rounded-full bg-primary/15"
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-primary-dark to-primary-light transition-[width] duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 divide-x divide-primary/15 border-t border-primary/10 pt-3">
                  <div>
                    <p className="text-[10px] text-muted">Carrier</p>

                    <p className="mt-1 text-xs font-semibold text-dark">
                      {order.carrier}
                    </p>
                  </div>

                  <div className="pl-3">
                    <p className="text-[10px] text-muted">Delivery</p>

                    <p className="mt-1 text-xs font-semibold text-dark">
                      {order.eta}
                    </p>
                  </div>
                </div>
              </div>

              {/* Shipment Timeline */}

              <section className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="font-heading text-sm font-bold text-dark">
                    Shipment Journey
                  </h4>

                  <span className="text-[10px] font-semibold text-primary-dark">
                    {currentStep + 1}/{STEPS.length}
                  </span>
                </div>

                <ol>
                  {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const completed = index < currentStep;
                    const current = index === currentStep;
                    const reached = index <= currentStep;
                    const last = index === STEPS.length - 1;

                    return (
                      <li
                        key={step.key}
                        aria-current={current ? "step" : undefined}
                        className="flex gap-3"
                      >
                        {/* Timeline Icons */}

                        <div className="flex flex-col items-center">
                          <span
                            className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border ${
                              reached
                                ? "border-primary/30 bg-primary/15 text-primary-dark"
                                : "border-border bg-surface text-muted"
                            }`}
                          >
                            {current && !last && (
                              <span className="absolute -inset-1 rounded-full border border-primary/40 motion-safe:animate-pulse" />
                            )}

                            {completed ? (
                              <Check size={16} strokeWidth={2} />
                            ) : (
                              <Icon size={16} strokeWidth={1.7} />
                            )}
                          </span>

                          {!last && (
                            <span
                              className={`h-9 w-[2px] ${
                                completed ? "bg-primary" : "bg-primary/10"
                              }`}
                            />
                          )}
                        </div>

                        {/* Timeline Text */}

                        <div className="min-w-0 flex-1 pt-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p
                              className={`text-xs font-semibold ${
                                reached ? "text-dark" : "text-muted"
                              }`}
                            >
                              {step.label}
                            </p>

                            {current && (
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-bold text-primary-dark">
                                {last ? "Completed" : "Current"}
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-[10px] leading-relaxed text-muted">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Order Items */}

              <section className="mt-5 rounded-xl border border-primary/10 bg-primary/2 p-3.5">
                <div className="mb-3 flex items-center gap-2">
                  <Package size={16} className="text-primary-dark" />

                  <h4 className="text-xs font-bold text-dark">Order Items</h4>
                </div>

                <ul className="space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-[11px] text-dark">{item.name}</span>

                      <span className="text-[11px] font-semibold text-primary-dark">
                        ×{item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="mt-4 text-center text-[10px] leading-relaxed text-muted">
                Sample tracking record. Not live carrier information.
              </p>
            </div>
          )}
        </div>
      </PhoneFrame>
    </aside>
  );
}

export default function OrderTracker() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [phase, setPhase] = useState("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!orderNumber.trim() || !email.trim()) return;

    setPhase("loading");
    setOrder(null);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const number = orderNumber.trim().replace(/^#/, "").toLowerCase();
    const billingEmail = email.trim().toLowerCase();

    const found = DEMO_ORDERS.find(
      (item) =>
        (item.id.toLowerCase() === number ||
          item.id.toLowerCase().replace("ord-", "") === number) &&
        item.email.toLowerCase() === billingEmail
    );

    setOrder(found || null);
    setPhase(found ? "found" : "missing");
  }

  const currentStep = order
    ? STEPS.findIndex((step) => step.key === order.status)
    : -1;

  const progress =
    currentStep >= 0 ? (currentStep / (STEPS.length - 1)) * 100 : 0;

  return (
    <main className=" bg-white">
      <section className="relative isolate overflow-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Soft Background Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white via-accent-light/60 to-white"
        />

        <div className="mx-auto grid max-w-[1100px] items-end gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-6">
          {/* Tracking Form */}
          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="relative overflow-hidden rounded-3xl border border-primary/10 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_10px_45px_rgba(2,28,48,0.06)] sm:p-8 lg:px-10 lg:py-9">
              {/* Top Accent */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-primary-dark via-primary-light to-secondary"
              />

              {/* Form Heading */}
              <header className="mb-7">
                <h2 className="font-heading text-[26px] leading-tight font-extrabold tracking-[-0.04em] text-primary sm:text-[34px]">
                  Track Your{" "}
                  <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                    Order.
                  </span>
                </h2>

                <p className="mt-2.5 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                  Enter your order number and billing email to check your
                  shipment status.
                </p>
              </header>

              {/* Tracking Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Order Number */}
                <div>
                  <label
                    htmlFor="order-number"
                    className="mb-2 block font-heading text-sm font-bold text-primary"
                  >
                    Order Number
                  </label>

                  <div className="group relative">
                    <Package
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary/60 transition-colors duration-300 group-focus-within:text-primary"
                    />

                    <input
                      id="order-number"
                      type="text"
                      required
                      autoComplete="off"
                      value={orderNumber}
                      onChange={(event) => setOrderNumber(event.target.value)}
                      placeholder="Enter your order number"
                      className="h-12 w-full rounded-xl border border-primary/15 bg-surface/70 pr-4 pl-12 font-sans text-sm font-medium text-primary outline-none transition-all duration-300 placeholder:text-muted/80 hover:border-primary/30 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary/5 sm:h-13"
                    />
                  </div>
                </div>

                {/* Billing Email */}
                <div>
                  <label
                    htmlFor="billing-email"
                    className="mb-2 block font-heading text-sm font-bold text-primary"
                  >
                    Billing Email
                  </label>

                  <div className="group relative">
                    <Mail
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary/60 transition-colors duration-300 group-focus-within:text-primary"
                    />

                    <input
                      id="billing-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email used at checkout"
                      className="h-12 w-full rounded-xl border border-primary/15 bg-surface/70 pr-4 pl-12 font-sans text-sm font-medium text-primary outline-none transition-all duration-300 placeholder:text-muted/80 hover:border-primary/30 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary/5 sm:h-13"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={phase === "loading"}
                  className="btn-primary mt-2 w-full"
                >
                  {phase === "loading" ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                      />
                      Locating Order...
                    </>
                  ) : (
                    "Track Shipment"
                  )}
                </button>

                {/* Error Message */}
                {phase === "missing" && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-600"
                  >
                    No matching demo order found. Please check your order
                    details.
                  </p>
                )}

                {/* Privacy Note */}
                <div className="flex items-center justify-center gap-2 border-t border-primary/10 pt-4">
                  <LockKeyhole
                    size={14}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-primary/70"
                  />

                  <p className="text-center text-xs leading-relaxed text-muted">
                    Your details are not stored by this demo.
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Tracking Phone */}
          <div className="relative isolate flex min-w-0 items-center justify-center py-3 lg:py-4">
            {/* Soft Champagne Gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 bg-[radial-gradient(ellipse_at_center,var(--color-secondary-light)_0%,var(--color-accent)_38%,transparent_72%)] opacity-50"
            />

            {/* Ground Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 -z-10 h-7 w-[65%] -translate-x-1/2 rounded-full bg-primary/15 blur-2xl"
            />

            {/* Phone Preview */}
            <div className="relative max-w-full ">
              <TrackingPhone
                phase={phase}
                order={order}
                currentStep={currentStep}
                progress={progress}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
