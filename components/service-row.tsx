import { Clock3, Scissors } from "lucide-react";
import type { Service } from "@/lib/site-data";

type ServiceRowProps = {
  service: Service;
};

export function ServiceRow({ service }: ServiceRowProps) {
  return (
    <div className="grid gap-4 rounded-[24px] border border-white/10 bg-white/[0.04] p-5 md:grid-cols-[minmax(0,1fr)_110px_110px] md:items-center">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Scissors className="h-4 w-4 text-[var(--color-accent)]" />
          <h3 className="text-lg text-white">{service.name}</h3>
        </div>
        <p className="text-sm leading-6 text-[var(--color-muted)]">
          {service.description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm text-[var(--color-accent-soft)] md:justify-center">
        <Clock3 className="h-4 w-4" />
        <span>{service.duration}</span>
      </div>

      <p className="text-base font-semibold text-white md:text-right">
        Starting at {service.startingPrice}
      </p>
    </div>
  );
}
