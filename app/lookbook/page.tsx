import type { Metadata } from "next";
import { ExecutiveGalleryImage } from "@/components/executive-gallery-image";
import { galleryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Explore a precision-focused portfolio of sharp low cuts, skin fades, beard work, and immaculate studio presentation.",
};

export default function LookbookPage() {
  return (
    <div className="section-space">
      <div className="site-shell space-y-12">
        <section className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div className="space-y-5">
            <p className="eyebrow">The Portfolio</p>
            <h1 className="section-heading">
              Precision, symmetry, and polished executive finishing.
            </h1>
            <p className="section-copy">
              The lookbook is intentionally dense. It pushes the visual proof
              that matters most to professionals: hairlines that hold, fades
              that stay balanced, and beard work that reads clean from every
              angle.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                Focus
              </p>
              <p className="mt-3 text-sm leading-6 text-white">
                Corporate cuts and disciplined beard symmetry
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                Tone
              </p>
              <p className="mt-3 text-sm leading-6 text-white">
                Clean, premium, bright, and hygiene-forward
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                Audience
              </p>
              <p className="mt-3 text-sm leading-6 text-white">
                Doctors, executives, and quality-conscious residents
              </p>
            </div>
          </div>
        </section>

        <section className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {galleryImages.map((image) => (
            <ExecutiveGalleryImage key={image.title} image={image} />
          ))}
        </section>
      </div>
    </div>
  );
}
