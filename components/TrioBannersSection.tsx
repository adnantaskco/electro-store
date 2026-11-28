import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export interface TrioBannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  tone: "light" | "dark";
  ctaColorClass: string;
}

export const DEFAULT_TRIO_BANNERS: TrioBannerItem[] = [
  {
    id: "ac-mega-sale",
    title: "AC Mega Sale",
    subtitle: "Up to 25% Off on Air Conditioners",
    ctaLabel: "Shop Now",
    href: "/products?category=air-conditioner&offer=discount",
    // Paste any Google / external image URL (https://...) or local /banners/... path
    // Paste any Google / external image URL (https://...) or local /banners/... path
    imageUrl: "https://aws-obg-image-lb-5.tcl.com/content/dam/brandsite/global/images-for-blog/history-of-air-conditioner-pc.jpg",
    imageAlt: "Split Air Conditioner Mega Sale",
    tone: "light",
    ctaColorClass: "text-sky-700",
  },
  {
    id: "refrigerator-deals",
    title: "Refrigerator Deals",
    subtitle: "Up to 20% Off on Fridges",
    ctaLabel: "Shop Now",
    href: "/products?category=refrigerator-freezer&offer=discount",
    imageUrl: "https://images.samsung.com/is/image/samsung/assets/bd/home-appliances/faq-refrigerator/2025-faq-refrigerator-n01-kv-mo.jpg?$720_N_JPG$",
    imageAlt: "Modern Double Door Refrigerator Deals",
    tone: "dark",
    ctaColorClass: "text-emerald-700",
  },
  {
    id: "kitchen-electronics",
    title: "Kitchen Electronics",
    subtitle: "Up to 30% Off Limited Offer",
    ctaLabel: "Shop Now",
    href: "/products?category=kitchen-appliances,small-appliances",
    imageUrl: "https://www.butterflygroupbd.com/media/wysiwyg/Kitchen_Appliances_1.jpg",
    imageAlt: "Modern Kitchen Electronics Deals",
    tone: "dark",
    ctaColorClass: "text-amber-700",
  },
];

function normalizeImageUrl(url: string): string {
  const trimmed = url.trim().replace(/ /g, "%20");
  if (trimmed.startsWith("/http://") || trimmed.startsWith("/https://")) {
    return trimmed.slice(1);
  }
  return trimmed;
}

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

interface TrioBannersSectionProps {
  items?: TrioBannerItem[];
}

export default function TrioBannersSection({
  items = DEFAULT_TRIO_BANNERS,
}: TrioBannersSectionProps) {
  return (
    <section
      aria-label="Category Promotional Deals"
      className="container mx-auto bg-white px-3 py-5 sm:px-6 sm:py-7 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {items.map((item) => {
          const isLight = item.tone === "light";
          const imgSrc = normalizeImageUrl(item.imageUrl);
          return (
            <Link
              key={item.id}
              href={item.href}
              className="group relative flex h-44 flex-col justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:h-48 sm:p-6 lg:h-[196px]"
            >
              <Image
                src={imgSrc}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                unoptimized={isRemoteImage(imgSrc)}
                className=" transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle gradient scrim so text stays legible over any Google/external photo */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 z-[1]",
                  isLight
                    ? "bg-gradient-to-r from-white/85 via-white/45 to-transparent"
                    : "bg-gradient-to-r from-zinc-950/75 via-zinc-950/35 to-transparent"
                )}
              />

              <div className="relative z-10 max-w-[75%]">
                <h3
                  className={cn(
                    "text-lg font-extrabold tracking-tight sm:text-xl",
                    isLight ? "text-zinc-950" : "text-white drop-shadow-xs"
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-xs font-semibold sm:text-[13px]",
                    isLight ? "text-zinc-800" : "text-white/95 drop-shadow-xs"
                  )}
                >
                  {item.subtitle}
                </p>
                <span
                  className={cn(
                    "mt-3.5 inline-flex h-8 items-center justify-center rounded-lg bg-white px-4 text-xs font-bold shadow-sm transition-transform duration-200 group-hover:scale-[1.03]",
                    item.ctaColorClass
                  )}
                >
                  {item.ctaLabel}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
