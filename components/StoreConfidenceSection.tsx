import Link from "next/link";
import { Check, Mail, Phone } from "lucide-react";

import { FOOTER_DATA } from "@/lib/footer-data";

const OFFERINGS: { label: string; href: string }[] = [
  { label: "Kitchen Appliances", href: "/products?category=kitchen-appliances" },
  { label: "Smart TVs", href: "/products?category=smart-tv" },
  { label: "Refrigerators", href: "/products?category=refrigerator-freezer" },
  { label: "Air Conditioners", href: "/products?category=air-conditioner" },
  { label: "Washing Machines", href: "/products?category=washing-machine" },
  { label: "Portable Equipment", href: "/products?category=portable-equipment" },
  { label: "Fans & Air Care", href: "/products?category=fan-cooler,dehumidifier" },
  { label: "0% EMI Facilities", href: "/products?offer=discount" },
];

const GLOBAL_BRAND_PILLS: { name: string; href: string }[] = [
  { name: "GREE", href: "/products?brand=GREE" },
  { name: "KONKA", href: "/products?brand=KONKA" },
  { name: "HAIKO", href: "/products?brand=Haiko" },
  { name: "Philips", href: "/products?q=Philips" },
  { name: "ROWA", href: "/products?q=ROWA" },
  { name: "Symphony", href: "/products?q=Symphony" },
  { name: "Transtec", href: "/products?q=Transtec" },
  { name: "Sanford", href: "/products?q=Sanford" },
  { name: "Pureit", href: "/products?q=Pureit" },
  { name: "Black+Decker", href: "/products?q=Black" },
  { name: "Dell", href: "/products?q=Dell" },
];

export default function StoreConfidenceSection() {
  const helplinePrimary =
    FOOTER_DATA.contact.helpline.split(",")[0]?.replace(/[^\d+]/g, "") ||
    "16649";

  return (
    <section
      aria-label="About Electro Store"
      className="w-full bg-zinc-50/60"
    >
      <div className="container mx-auto px-3 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-14 lg:px-8">
        {/* Top 2 Info Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {/* Why Shop With Us? */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_6px_20px_-12px_rgba(15,23,42,0.1)] sm:p-7">
            <h3 className="text-sm font-bold text-sky-600 sm:text-base">
              Why Shop With Us?
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600 sm:text-[13.5px]">
              Shopping for electronics should be simple and reliable. Founded in
              1980, Electro Mart Ltd. (Electro Store) brings you a wide range of
              refrigerators, air conditioners, smart TVs, washing machines,
              kitchen appliances, and portable equipment from trusted brands like
              GREE, KONKA, and HAIKO.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600 sm:text-[13.5px]">
              We focus on 100% authenticity, competitive pricing, nationwide
              delivery, flexible 0% EMI facilities, and dedicated after-sales
              support to ensure the best customer experience.
            </p>
          </div>

          {/* What We Offer */}
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_6px_20px_-12px_rgba(15,23,42,0.1)] sm:p-7">
            <h3 className="text-sm font-bold text-sky-600 sm:text-base">
              What We Offer
            </h3>
            <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
              {OFFERINGS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg border border-zinc-200/70 bg-zinc-50/90 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-sky-200 hover:bg-sky-50/50 hover:text-zinc-950"
                >
                  <Check className="size-3.5 shrink-0 text-zinc-600" />
                  <span className="truncate">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Trusted Global Brands Pill Strip */}
        <div className="mt-8 text-center sm:mt-10">
          <h3 className="text-sm font-extrabold tracking-tight text-zinc-950 sm:text-base">
            Trusted Global Brands
          </h3>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {GLOBAL_BRAND_PILLS.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="rounded-full border border-zinc-200/90 bg-white px-3.5 py-1 text-[11px] font-medium text-zinc-700 shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50/60 hover:text-sky-700 sm:text-xs"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Confidence Banner */}
        <div className="mt-8 rounded-2xl bg-sky-600 px-5 py-7 text-center text-white shadow-sm sm:mt-10 sm:px-8 sm:py-9">
          <h3 className="text-lg font-extrabold tracking-tight sm:text-xl lg:text-2xl">
            Shop Electronics With Confidence
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/90 sm:text-[13px]">
            Authentic products, secure payments, 0% EMI facilities, nationwide
            delivery, and dedicated customer support — everything you need in
            one place.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold sm:text-sm">
            <a
              href={`mailto:${FOOTER_DATA.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Mail className="size-3.5 shrink-0" />
              {FOOTER_DATA.contact.email}
            </a>
            <span aria-hidden="true" className="hidden text-white/60 sm:inline">
              |
            </span>
            <a
              href={`tel:${helplinePrimary}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Phone className="size-3.5 shrink-0" />
              {FOOTER_DATA.contact.helpline.replace(/\.$/, "")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
