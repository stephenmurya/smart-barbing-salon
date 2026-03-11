"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { allServices, buildWhatsAppHref, slotOptions } from "@/lib/site-data";

export function ReserveForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState(allServices[0] ?? "");
  const [windowSlot, setWindowSlot] = useState(slotOptions[0] ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Hello Smart Barbing Salon,",
      "",
      `My name is ${name.trim()}.`,
      `Desired service: ${service}.`,
      `Preferred 30-minute window: ${windowSlot}.`,
      "",
      "I want to confirm my priority booking slot.",
    ].join("\n");

    window.open(buildWhatsAppHref(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="panel-strong space-y-6 p-6 sm:p-8">
      <div className="space-y-3">
        <p className="eyebrow">Priority Booking</p>
        <div className="space-y-3">
          <h2 className="text-3xl leading-tight text-white">
            Confirm your slot in under a minute.
          </h2>
          <p className="text-sm leading-7 text-[var(--color-muted)]">
            No cart. No payment gateway. Just the details needed to lock your
            preferred time and move the conversation straight to WhatsApp.
          </p>
        </div>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-[var(--color-accent-soft)]">
          Name
        </span>
        <input
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your full name"
          className="h-14 rounded-2xl border border-white/12 bg-white/6 px-4 text-base text-white outline-none placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent-soft)] focus:bg-white/10"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-[var(--color-accent-soft)]">
          Desired Service
        </span>
        <select
          value={service}
          onChange={(event) => setService(event.target.value)}
          className="h-14 rounded-2xl border border-white/12 bg-white/6 px-4 text-base text-white outline-none focus:border-[var(--color-accent-soft)] focus:bg-white/10"
        >
          {allServices.map((serviceName) => (
            <option key={serviceName} value={serviceName} className="text-black">
              {serviceName}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-[var(--color-accent-soft)]">
          Preferred 30-min Window
        </span>
        <select
          value={windowSlot}
          onChange={(event) => setWindowSlot(event.target.value)}
          className="h-14 rounded-2xl border border-white/12 bg-white/6 px-4 text-base text-white outline-none focus:border-[var(--color-accent-soft)] focus:bg-white/10"
        >
          {slotOptions.map((slot) => (
            <option key={slot} value={slot} className="text-black">
              {slot}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="button-primary h-16 w-full text-base">
        <MessageSquare className="h-5 w-5" />
        Confirm Slot via WhatsApp
        <ArrowRight className="h-5 w-5" />
      </button>

      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
        Priority scheduling for professionals booking on the move.
      </p>
    </form>
  );
}
