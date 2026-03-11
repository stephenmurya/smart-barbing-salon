import type { Metadata } from "next";
import { ServiceRow } from "@/components/service-row";
import { serviceGroups } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services Menu",
  description:
    "View executive haircut, beard sculpting, and grooming services with clear starting prices and durations.",
};

export default function MenuPage() {
  return (
    <div className="section-space">
      <div className="site-shell space-y-14">
        <section className="space-y-5">
          <p className="eyebrow">The Services</p>
          <h1 className="section-heading">
            Cleanly structured services for men who want a fast decision before
            they book.
          </h1>
          <p className="section-copy">
            Pricing starts are shown to pre-qualify serious leads. Every service
            is designed around premium finishing, strict hygiene, and a booking
            flow that ends on WhatsApp instead of a checkout screen.
          </p>
        </section>

        <div className="space-y-8">
          {serviceGroups.map((group) => {
            const Icon = group.icon;

            return (
              <section key={group.title} className="panel-strong p-5 sm:p-7 lg:p-8">
                <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
                  <div className="space-y-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/6">
                      <Icon className="h-6 w-6 text-[var(--color-accent)]" />
                    </div>
                    <div className="space-y-3">
                      <h2 className="text-3xl text-white">{group.title}</h2>
                      <p className="text-sm leading-7 text-[var(--color-muted)]">
                        {group.summary}
                      </p>
                    </div>
                    <div className="overflow-hidden rounded-[28px] border border-white/12 bg-[rgba(220,236,255,0.04)]">
                      <div
                        className="min-h-[260px] bg-[radial-gradient(circle_at_top_left,rgba(122,200,255,0.22),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5"
                        aria-hidden="true"
                      >
                        <div className="flex h-full flex-col justify-between rounded-[24px] border border-white/10 p-5">
                          <span className="eyebrow border-white/16 bg-black/16 !px-3 !py-2 !tracking-[0.24em]">
                            Placeholder Shot
                          </span>
                          <div className="space-y-3">
                            <p className="text-lg leading-8 text-white">
                              {group.imageLabel}
                            </p>
                            <p className="text-sm leading-7 text-white/72">
                              {group.imageDirection}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="hidden grid-cols-[minmax(0,1fr)_110px_110px] gap-4 border-b border-white/10 px-2 pb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)] md:grid">
                      <span>Service</span>
                      <span className="text-center">Duration</span>
                      <span className="text-right">Investment</span>
                    </div>
                    <div className="space-y-4">
                      {group.services.map((service) => (
                        <ServiceRow key={service.name} service={service} />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
