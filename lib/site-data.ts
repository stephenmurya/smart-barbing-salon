import type { LucideIcon } from "lucide-react";
import {
  Clock3,
  MapPin,
  MessageSquare,
  Scissors,
  ShieldCheck,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Service = {
  name: string;
  description: string;
  duration: string;
  startingPrice: string;
};

export type ServiceGroup = {
  title: string;
  summary: string;
  imageLabel: string;
  imageDirection: string;
  icon: LucideIcon;
  services: Service[];
};

export type GalleryImage = {
  title: string;
  direction: string;
  tags: string[];
  heightClass: string;
  accent: string;
};

export const businessInfo = {
  name: "Smart Barbing Salon",
  tagline: "Executive grooming with strict hygiene and WhatsApp-first booking.",
  address: "New Adeoyo State Hospital Rd, Oluyole, Ibadan",
  whatsappDisplay: "+234 812 345 6789",
  whatsappNumber: "2348123456789",
  hours: [
    { label: "Mon - Sat", value: "8:00 AM - 8:00 PM" },
    { label: "Sunday", value: "11:00 AM - 5:00 PM" },
  ],
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/reserve", label: "Reserve" },
];

export const featurePillars: Feature[] = [
  {
    title: "Master Barbers",
    description:
      "Low cuts, skin fades, razor lines, and beard detailing handled by barbers trained for symmetry, speed, and boardroom-ready finishing.",
    icon: Scissors,
  },
  {
    title: "Clinical Hygiene Standards",
    description:
      "Disinfected tools, fresh capes, and a clean station flow shaped for clients who care about hygiene as much as appearance.",
    icon: ShieldCheck,
  },
  {
    title: "Priority Time Slots",
    description:
      "Busy doctors, executives, and Oluyole residents can reserve exact 30-minute windows through WhatsApp instead of waiting in line.",
    icon: Clock3,
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    title: "The Executive Cut",
    summary:
      "Structured cuts for men who need a sharp finish, clean neckline, and a predictable turnaround before clinic rounds, meetings, or evening events.",
    imageLabel: "Black executive client with a razor-sharp low cut and precise temple blend",
    imageDirection:
      "Image direction: pressed white shirt, chrome clippers, mirror-lit station, polished charcoal walls.",
    icon: Scissors,
    services: [
      {
        name: "The Oluyole Executive Fade",
        description:
          "A crisp low fade with disciplined line work, soft top texture, and a clean corporate finish.",
        duration: "45 mins",
        startingPrice: "₦8,000",
      },
      {
        name: "Boardroom Skin Fade",
        description:
          "Close skin taper built for immaculate side profiles and a sharp finish under office lighting.",
        duration: "50 mins",
        startingPrice: "₦10,000",
      },
      {
        name: "Zero-Wait Signature Low Cut",
        description:
          "Classic even crop with deep edge refinement for men who want speed without losing precision.",
        duration: "30 mins",
        startingPrice: "₦6,500",
      },
    ],
  },
  {
    title: "Beard Sculpting",
    summary:
      "For executives who want a disciplined beard line, smoother cheeks, and a balanced jaw frame with no rough finish.",
    imageLabel: "Black professional with a perfectly lined beard, low cut, and tailored navy jacket",
    imageDirection:
      "Image direction: close crop portrait, rich beard oils, high contrast shadows, immaculate cheek line.",
    icon: ShieldCheck,
    services: [
      {
        name: "Precision Beard Sculpt",
        description:
          "Detailed cheek, chin, and neckline definition finished with soothing post-shave care.",
        duration: "30 mins",
        startingPrice: "₦5,500",
      },
      {
        name: "Hot Towel Razor Shave",
        description:
          "Warm towel prep, razor glide, and cool compression for a smooth professional finish.",
        duration: "35 mins",
        startingPrice: "₦7,000",
      },
      {
        name: "Beard Tint & Edge Control",
        description:
          "Subtle beard enhancement for fuller density, tighter lines, and sharper camera-ready contrast.",
        duration: "40 mins",
        startingPrice: "₦8,500",
      },
    ],
  },
  {
    title: "Grooming & Facials",
    summary:
      "Scalp and skin care built for men who deal with razor bumps, fatigue, dry scalp, or need a cleaner overall presentation.",
    imageLabel: "Black man receiving a scalp treatment in a spotless premium grooming studio",
    imageDirection:
      "Image direction: stainless tools, fresh towels, neat workstation, bright clinical accent lighting.",
    icon: MapPin,
    services: [
      {
        name: "Anti-Bump Treatment",
        description:
          "Targeted care for post-shave irritation, ingrown hairs, and uneven texture around the neckline.",
        duration: "25 mins",
        startingPrice: "₦4,500",
      },
      {
        name: "Express Detox Facial",
        description:
          "A quick cleanse and refresh built for tired skin before meetings, Sundays, or special occasions.",
        duration: "30 mins",
        startingPrice: "₦6,000",
      },
      {
        name: "Scalp Recovery Therapy",
        description:
          "Hydrating scalp work to calm dryness, lift residue, and restore a clean polished look.",
        duration: "30 mins",
        startingPrice: "₦5,000",
      },
    ],
  },
];

export const galleryImages: GalleryImage[] = [
  {
    title: "Corporate Low Fade",
    direction:
      "Black executive in a crisp shirt with a razor-sharp low fade, balanced temple work, and clean morning light.",
    tags: ["Low Cut", "Symmetry", "Executive"],
    heightClass: "min-h-[320px]",
    accent: "from-sky-200/28 via-slate-200/10 to-transparent",
  },
  {
    title: "Beard Line Precision",
    direction:
      "Well-oiled beard with a clinical cheek line, polished jaw frame, and charcoal grooming backdrop.",
    tags: ["Beard Care", "Defined Jaw", "Premium Finish"],
    heightClass: "min-h-[420px]",
    accent: "from-cyan-200/24 via-white/10 to-transparent",
  },
  {
    title: "Smooth Bald Fade",
    direction:
      "Close bald fade transition with reflective scalp care and bright clean edges built for office confidence.",
    tags: ["Bald Fade", "Scalp Finish", "Clean Edge"],
    heightClass: "min-h-[360px]",
    accent: "from-slate-200/18 via-sky-100/8 to-transparent",
  },
  {
    title: "Clinical Chair Setup",
    direction:
      "Black client under fresh cape, sanitized tools ready, chrome workstation, and bright ice-blue hygiene accents.",
    tags: ["Hygiene", "Studio", "Trust"],
    heightClass: "min-h-[470px]",
    accent: "from-sky-100/24 via-cyan-200/10 to-transparent",
  },
  {
    title: "Temple Blend Detail",
    direction:
      "Close-up of a dense hairline reset with smooth temple blend and a disciplined executive silhouette.",
    tags: ["Temple Blend", "Line-Up", "Precision"],
    heightClass: "min-h-[340px]",
    accent: "from-white/18 via-sky-100/10 to-transparent",
  },
  {
    title: "Oluyole Sunday Finish",
    direction:
      "Relaxed but polished cut for residents heading to service, brunch, or family visits around Oluyole.",
    tags: ["Weekend Ready", "Sharp", "Local"],
    heightClass: "min-h-[410px]",
    accent: "from-cyan-100/26 via-slate-100/8 to-transparent",
  },
  {
    title: "Consultant Round Ready",
    direction:
      "Black doctor with a disciplined crop, refined beard contour, and no-friction professional finish.",
    tags: ["Doctor Ready", "30-Min Slot", "Neat"],
    heightClass: "min-h-[380px]",
    accent: "from-sky-100/28 via-white/8 to-transparent",
  },
  {
    title: "Silver Tool Detail",
    direction:
      "Brushed metal clippers, lined combs, and pristine towels arranged with clinical order beside the chair.",
    tags: ["Tools", "Order", "Premium Care"],
    heightClass: "min-h-[300px]",
    accent: "from-slate-100/22 via-cyan-100/12 to-transparent",
  },
  {
    title: "Boardroom Side Profile",
    direction:
      "Sharp side profile showing skin fade compression, straight beard line, and strong collar presentation.",
    tags: ["Side Profile", "Skin Fade", "Confident"],
    heightClass: "min-h-[450px]",
    accent: "from-cyan-200/20 via-sky-100/10 to-transparent",
  },
];

export const slotOptions = [
  "8:00 AM - 8:30 AM",
  "9:00 AM - 9:30 AM",
  "11:30 AM - 12:00 PM",
  "1:00 PM - 1:30 PM",
  "3:00 PM - 3:30 PM",
  "5:30 PM - 6:00 PM",
  "6:30 PM - 7:00 PM",
];

export const contactCards = [
  {
    title: "WhatsApp Priority Line",
    value: businessInfo.whatsappDisplay,
    icon: MessageSquare,
  },
  {
    title: "Oluyole Address",
    value: businessInfo.address,
    icon: MapPin,
  },
  {
    title: "Fast Appointment Window",
    value: "Most priority bookings are planned in 30-minute slots.",
    icon: Clock3,
  },
];

export const allServices = serviceGroups.flatMap((group) =>
  group.services.map((service) => service.name),
);

export function buildWhatsAppHref(message: string) {
  return `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
