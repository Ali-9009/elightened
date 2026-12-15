"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  FileCheck2,
  Headphones,
  CheckCircle2,
  Info,
} from "lucide-react";

import CustomSelect from "@/components/CustomSelect";
import PageHero from "@/components/PageHero";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
const contactLocation = process.env.NEXT_PUBLIC_CONTACT_LOCATION || "";
const whatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "";

const subjects = [
  "Product Information",
  "Order Assistance",
  "Certificate & Lab Reports",
  "Partnership Inquiry",
  "General Questions",
];

const inputClass =
  "h-13 w-full rounded-xl border border-primary/20 bg-surface px-4 font-sans text-sm font-medium text-primary-dark outline-none transition-all duration-300 placeholder:text-muted focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/15";

const labelClass = "mb-2 block font-sans text-sm font-semibold text-primary";

function ContactMethod({
  icon: Icon,
  title,
  description,
  href,
  external,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary/25 bg-secondary/10 text-secondary-light transition-colors duration-300 group-hover:border-secondary/60 group-hover:bg-secondary/20 sm:size-12">
        <Icon size={22} strokeWidth={1.7} />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-sm font-bold text-white sm:text-base">
          {title}
        </h3>

        <p className="mt-1 wrap-break-word text-xs leading-relaxed text-white/65 sm:text-sm">
          {description}
        </p>
      </div>

      {href && (
        <ArrowUpRight
          size={18}
          strokeWidth={1.7}
          className="shrink-0 text-secondary-light transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  const className =
    "group flex min-w-0 items-center gap-3 rounded-xl border border-white/12 bg-white/5 p-3.5 transition-all duration-300 hover:border-secondary/40 hover:bg-white/10 sm:p-4";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const [notice, setNotice] = useState("");
  const [hasError, setHasError] = useState(false);

  const update = (event: { target: { name: string; value: string } }) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
    setHasError(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    if (!contactEmail) {
      setHasError(true);
      setNotice("Contact email is currently unavailable.");
      return;
    }

    const subject = `[Elightened] ${form.subject}`;

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setHasError(false);
    setNotice("Your email draft is ready. Send it to complete your inquiry.");
  };

  const mapLocation = contactLocation || "Los Angeles, California, USA";

  return (
    <main className="min-h-screen bg-surface">
      <PageHero
        breadcrumb="Contact"
        title="Get in"
        highlight="Touch."
        description="We're here to help with your inquiries."
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Main Contact Panel */}
        <div className="relative mx-auto grid max-w-7xl items-stretch rounded-3xl border border-primary/15 bg-white shadow-[0_10px_45px_rgba(2,28,48,0.07)] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Form — First on Mobile */}
          <section
            aria-labelledby="contact-form-heading"
            className="order-1 min-w-0 px-5 py-7 sm:p-8 lg:order-2 lg:p-10 xl:p-12"
          >
            {/* Form Header */}
            <header className="mb-7">
              <h2
                id="contact-form-heading"
                className="font-heading text-2xl font-bold tracking-[-0.035em] text-primary sm:text-3xl"
              >
                Send Us a{" "}
                <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                  Message.
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Tell us how we can assist you.
              </p>
            </header>

            <form onSubmit={submit} className="space-y-5">
              {/* Name & Email */}
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full Name <span className="text-secondary-dark">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address <span className="text-secondary-dark">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  Subject
                </label>

                <CustomSelect
                  id="contact-subject"
                  value={form.subject}
                  onChange={(event) =>
                    update({
                      target: {
                        name: "subject",
                        value: event.target.value,
                      },
                    })
                  }
                  placeholder="Choose your subject"
                  className="w-full"
                  options={subjects.map((subject) => ({
                    value: subject,
                    label: subject,
                  }))}
                  triggerClassName="h-13! rounded-xl! bg-surface! font-medium! text-primary-dark!"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your Message <span className="text-secondary-dark">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="How can we help you?"
                  className="min-h-40 w-full resize-y rounded-xl border border-primary/20 bg-surface px-4 py-4 font-sans text-sm leading-relaxed text-primary-dark outline-none transition-all duration-300 placeholder:text-muted focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/15"
                />
              </div>

              {/* Submit */}
              <div>
                <button type="submit" className="btn-primary group w-full">
                  Prepare Message
                  <Send
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </button>

                {notice && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                      hasError
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-primary/15 bg-accent-light text-primary-dark"
                    }`}
                  >
                    {hasError ? (
                      <Info size={17} className="shrink-0" />
                    ) : (
                      <CheckCircle2 size={17} className="shrink-0" />
                    )}

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                  Opens your email application to complete your inquiry.
                </p>
              </div>
            </form>
          </section>

          {/* Contact Information — Second on Mobile */}
          <aside className="relative isolate order-2 flex min-w-0 flex-col overflow-hidden rounded-b-3xl bg-linear-to-br from-primary-dark via-primary to-primary-light p-5 sm:p-8 lg:order-1 lg:rounded-s-3xl lg:rounded-br-none lg:p-10">
            {/* Golden Ambient Gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_65%)] opacity-20"
            />

            {/* Soft Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08)_0%,transparent_60%)]"
            />

            <h2 className="font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.04em] text-white">
              Let's Start a{" "}
              <span className="bg-linear-to-r from-secondary-light via-secondary to-secondary-light bg-clip-text text-transparent">
                Conversation.
              </span>
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:text-base">
              Product questions, order assistance, and research documentation.
            </p>

            {/* Contact Methods */}
            <div className="mt-7 space-y-3">
              <ContactMethod
                icon={Mail}
                title="Email Our Team"
                description={contactEmail || "Email details coming soon."}
                href={contactEmail ? `mailto:${contactEmail}` : undefined}
              />

              <ContactMethod
                icon={Headphones}
                title="Order Support"
                description="Assistance with your orders and delivery."
                href="/track-order"
              />

              <ContactMethod
                icon={FileCheck2}
                title="Laboratory Documentation"
                description="Explore available batch certificates."
                href="/coa"
              />

              {whatsapp && (
                <ContactMethod
                  icon={MessageCircle}
                  title="WhatsApp Support"
                  description="Connect with our support team."
                  href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                  external
                />
              )}
            </div>

            {/* Location */}
            <div className="mt-auto pt-7">
              <div className="flex items-center gap-3 border-t border-secondary/25 pt-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary-light">
                  <MapPin size={22} strokeWidth={1.7} />
                </span>

                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold text-white">
                    {contactLocation ? "Our Location" : "Shipping Coverage"}
                  </h3>

                  <p className="mt-1 text-sm text-white/70">
                    {contactLocation || "United States"}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
