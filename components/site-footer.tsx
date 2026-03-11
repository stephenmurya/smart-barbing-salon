import Link from "next/link";
import { Clock3, MapPin, MessageSquare } from "lucide-react";
import { businessInfo, navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-[rgba(4,9,19,0.94)]">
      <div className="site-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-5">
          <p className="eyebrow">Smart Barbing Salon</p>
          <div className="space-y-3">
            <h2 className="text-2xl text-white">Executive grooming without wasted time.</h2>
            <p className="max-w-md text-sm leading-7 text-[var(--color-muted)]">
              Designed for professionals around Oluyole who want sharp cuts,
              strict hygiene, and a direct route to reserve their slot through
              WhatsApp.
            </p>
          </div>
          <Link href="/reserve" className="button-primary">
            Skip the Wait - Book Now
          </Link>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
            Visit
          </h3>
          <div className="space-y-4 text-sm text-[var(--color-muted)]">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              <span>{businessInfo.address}</span>
            </p>
            <div className="space-y-2">
              {businessInfo.hours.map((hour) => (
                <p key={hour.label} className="flex items-center gap-3">
                  <Clock3 className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>
                    {hour.label}: {hour.value}
                  </span>
                </p>
              ))}
            </div>
            <a
              href={`https://wa.me/${businessInfo.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white hover:text-[var(--color-accent)]"
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>{businessInfo.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
            Navigate
          </h3>
          <div className="grid gap-3 text-sm text-[var(--color-muted)]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
