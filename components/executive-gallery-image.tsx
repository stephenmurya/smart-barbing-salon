import { ShieldCheck } from "lucide-react";
import type { GalleryImage } from "@/lib/site-data";

type ExecutiveGalleryImageProps = {
  image: GalleryImage;
};

export function ExecutiveGalleryImage({
  image,
}: ExecutiveGalleryImageProps) {
  return (
    <article
      className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-[28px] border border-white/12 bg-[rgba(8,17,31,0.9)] ${image.heightClass}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${image.accent}`}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.08) 100%)",
        }}
      />
      <div
        className="absolute inset-5 rounded-[22px] border border-white/12"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col justify-between p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow border-white/16 bg-black/16 !px-3 !py-2 !tracking-[0.24em]">
            Image Direction
          </span>
          <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {image.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[var(--color-accent-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl leading-tight text-white">{image.title}</h3>
            <p className="max-w-md text-sm leading-7 text-[rgba(245,249,255,0.76)]">
              {image.direction}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
