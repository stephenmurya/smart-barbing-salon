"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageSquare, X } from "lucide-react";
import { businessInfo, navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(4,9,19,0.88)] backdrop-blur-xl">
      <div className="site-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/16 bg-white/6 text-sm font-semibold tracking-[0.2em] text-[var(--color-accent)]">
            SB
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
              {businessInfo.name}
            </p>
            <p className="truncate text-xs text-[var(--color-muted)]">
              Executive Precision
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-white/10 text-[var(--color-accent)]"
                    : "text-[var(--color-muted)] hover:bg-white/6 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`https://wa.me/${businessInfo.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="button-secondary"
          >
            <MessageSquare className="h-4 w-4" />
            WhatsApp
          </a>
          <Link href="/reserve" className="button-primary">
            Skip the Wait - Book Now
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/reserve" className="button-primary px-4 py-2 text-xs">
            Book Now
          </Link>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/14 bg-white/5 text-white"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="border-t border-white/8 bg-[rgba(5,11,20,0.96)] md:hidden">
          <div className="site-shell flex flex-col gap-3 py-4">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                    isActive
                      ? "border-white/16 bg-white/10 text-[var(--color-accent)]"
                      : "border-white/10 bg-white/4 text-[var(--color-muted)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`https://wa.me/${businessInfo.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="button-secondary"
            >
              <MessageSquare className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
