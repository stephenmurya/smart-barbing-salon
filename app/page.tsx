import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, MessageSquare } from "lucide-react";
import { featurePillars } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Executive Grooming & Priority Booking",
  description:
    "Smart Barbing Salon delivers sharp executive cuts, clinical hygiene standards, and priority WhatsApp booking in Oluyole, Ibadan.",
};

const heroStats = [
  "30-minute priority appointment windows",
  "WhatsApp-first booking for zero queue friction",
  "Easy access from Adeoyo Hospital and wider Oluyole",
];

export default function HomePage() {
  return (
    <div>
      <section className="section-space">
        <div className="site-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <p className="eyebrow">Executive Precision Grooming</p>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl leading-none sm:text-6xl lg:text-7xl">
                Executive Grooming in Oluyole. Zero Wait Times.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
                Smart Barbing Salon is built for doctors, consultants,
                entrepreneurs, and residents who need a sharp cut without
                losing an hour in queue. Reserve by WhatsApp, arrive on time,
                and leave polished.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/reserve" className="button-primary">
                Skip the Wait - Book Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/lookbook" className="button-secondary">
                View the Lookbook
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div
                  key={stat}
                  className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-[var(--color-accent-soft)]"
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>

          <div className="panel-strong relative overflow-hidden p-5 sm:p-7">
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,200,255,0.24),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.08),transparent_40%)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-6 rounded-[28px] border border-white/12"
              aria-hidden="true"
            />
            <div className="relative flex min-h-[480px] flex-col justify-between rounded-[28px] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 sm:min-h-[560px] sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="eyebrow border-white/16 bg-black/16 !px-3 !py-2 !tracking-[0.24em]">
                  High-Res Placeholder
                </span>
                <span className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                  Black Professional
                </span>
              </div>

              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/12 bg-black/10 p-4">
                    <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent-soft)]">
                      Visual Direction
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/78">
                      Black executive client receiving a razor-sharp line-up,
                      fresh cape, chrome tools, immaculate station, and
                      controlled overhead lighting.
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/12 bg-black/10 p-4">
                    <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent-soft)]">
                      Tone
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/78">
                      Crisp navy backdrop, brushed silver highlights, and
                      clinical ice-blue accents to reinforce hygiene and speed.
                    </p>
                  </div>
                </div>
                <div className="rounded-[28px] border border-white/12 bg-[rgba(220,236,255,0.06)] p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent-soft)]">
                    Why it converts
                  </p>
                  <p className="mt-3 text-base leading-8 text-white">
                    The hero immediately signals premium grooming, strict
                    cleanliness, and time discipline, which matters to
                    hospital-adjacent professionals booking from their phones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="site-shell">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <p className="eyebrow">Built for Busy Professionals</p>
              <h2 className="section-heading">
                Three reasons Oluyole clients keep their appointments tight and
                their finish cleaner.
              </h2>
            </div>
            <p className="section-copy">
              Every part of the experience is structured to reduce uncertainty:
              clear service standards, a spotless environment, and booking that
              starts directly on WhatsApp.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featurePillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article key={pillar.title} className="panel h-full p-6 sm:p-7">
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/6">
                    <Icon className="h-6 w-6 text-[var(--color-accent)]" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl text-white">{pillar.title}</h3>
                    <p className="text-sm leading-7 text-[var(--color-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="site-shell">
          <div className="panel grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="space-y-4">
              <p className="eyebrow">Route + Response</p>
              <h2 className="text-3xl leading-tight text-white sm:text-4xl">
                Located for fast access, designed for fast decisions.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                New Adeoyo State Hospital Rd gives the brand a useful operating
                advantage: close enough for quick detours before work, after
                rounds, or on the way home through Oluyole.
              </p>
            </div>
            <div className="grid gap-3 text-sm text-[var(--color-accent-soft)]">
              <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  New Adeoyo State Hospital Rd, Oluyole, Ibadan
                </p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                <p className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  Built around predictable 30-minute time slots
                </p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                <p className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Booking moves straight to WhatsApp confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
