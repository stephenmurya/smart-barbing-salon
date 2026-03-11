import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, MapPin, MessageSquare } from "lucide-react";
import { ReserveForm } from "@/components/reserve-form";
import { businessInfo, contactCards } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Reserve & Locate Us",
  description:
    "Reserve a priority grooming slot through WhatsApp and find Smart Barbing Salon on New Adeoyo State Hospital Rd, Oluyole, Ibadan.",
};

export default function ReservePage() {
  return (
    <div className="section-space">
      <div className="site-shell space-y-12">
        <section className="space-y-5">
          <p className="eyebrow">Location + Priority WhatsApp Booking</p>
          <h1 className="section-heading">
            Lock your time slot fast, then walk in knowing the chair is planned.
          </h1>
          <p className="section-copy">
            This page is intentionally minimal for mobile use. Enter your name,
            choose the service, pick a 30-minute window, and confirm straight on
            WhatsApp. No checkout, no payment flow, and no waiting for a reply
            buried in direct messages.
          </p>
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <section className="space-y-6">
            <div className="panel-strong overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <iframe
                  title="Smart Barbing Salon location map"
                  src="https://www.google.com/maps?q=New+Adeoyo+State+Hospital+Rd,+Oluyole,+Ibadan&output=embed"
                  className="h-full w-full border-0 grayscale contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="grid gap-4 border-t border-white/10 p-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                    Address
                  </p>
                  <p className="text-sm leading-7 text-white">
                    {businessInfo.address}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                    Best for
                  </p>
                  <p className="text-sm leading-7 text-white">
                    Quick detours from Adeoyo Hospital, Oluyole homes, and busy
                    weekday schedules.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {contactCards.map((card) => {
                const Icon = card.icon;

                return (
                  <article key={card.title} className="panel p-5">
                    <Icon className="mb-4 h-5 w-5 text-[var(--color-accent)]" />
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                      {card.title}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white">
                      {card.value}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="panel p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                    Need a direct jump?
                  </p>
                  <p className="text-sm leading-7 text-[var(--color-muted)]">
                    Go straight to WhatsApp if you already know your service and
                    preferred time.
                  </p>
                </div>
                <a
                  href={`https://wa.me/${businessInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button-secondary"
                >
                  <MessageSquare className="h-4 w-4" />
                  Open WhatsApp
                </a>
              </div>
            </div>
          </section>

          <div className="space-y-6">
            <ReserveForm />

            <section className="grid gap-4 sm:grid-cols-3">
              <article className="panel p-5">
                <Clock3 className="mb-4 h-5 w-5 text-[var(--color-accent)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                  Speed
                </p>
                <p className="mt-3 text-sm leading-7 text-white">
                  Planned appointment windows keep the experience disciplined.
                </p>
              </article>
              <article className="panel p-5">
                <MapPin className="mb-4 h-5 w-5 text-[var(--color-accent)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                  Access
                </p>
                <p className="mt-3 text-sm leading-7 text-white">
                  Hospital-road positioning makes quick visits practical.
                </p>
              </article>
              <article className="panel p-5">
                <MessageSquare className="mb-4 h-5 w-5 text-[var(--color-accent)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                  Confirmation
                </p>
                <p className="mt-3 text-sm leading-7 text-white">
                  Final confirmation happens in WhatsApp, where clients already
                  respond quickly.
                </p>
              </article>
            </section>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-[var(--color-muted)]">
              Looking for pricing before you reserve? Review the full{" "}
              <Link href="/menu" className="text-white underline underline-offset-4">
                services menu
              </Link>{" "}
              or inspect the{" "}
              <Link
                href="/lookbook"
                className="text-white underline underline-offset-4"
              >
                lookbook
              </Link>{" "}
              to see the intended finish.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
