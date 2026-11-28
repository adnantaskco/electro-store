import Image from "next/image";
import Link from "next/link";
import {
  Gauge,
  Leaf,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  KONKA_WASHER_BANNER,
  type PromoBannerData,
  type PromoBannerFeatureIconKey,
} from "@/lib/promo-banner-data";

interface PromoBannerSectionProps {
  /** Pass dynamic promo banner data from a Server Component / API / CMS when ready */
  data?: PromoBannerData;
}

function FeatureIcon({ type }: { type: PromoBannerFeatureIconKey }) {
  const cls = "size-3.5 text-slate-700 sm:size-4";

  switch (type) {
    case "inverter":
      return <Gauge className={cls} aria-hidden="true" />;
    case "led":
      return <Monitor className={cls} aria-hidden="true" />;
    case "eco":
      return <Leaf className={cls} aria-hidden="true" />;
    case "lock":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "steam":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "clean":
      return <RefreshCw className={cls} aria-hidden="true" />;
  }
}

export default function PromoBannerSection({
  data = KONKA_WASHER_BANNER,
}: PromoBannerSectionProps) {
  const isRemoteScene =
    data.sceneImageUrl.startsWith("http://") ||
    data.sceneImageUrl.startsWith("https://");

  return (
    <section
      aria-label={data.ariaLabel}
      className="container mx-auto bg-white px-3 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      <Link
        href={data.href}
        aria-label={data.ariaLabel}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-sky-200/80 bg-[#e2f2f7] shadow-[0_14px_36px_-18px_rgba(14,116,144,0.28)] transition-shadow duration-300 hover:shadow-[0_20px_48px_-18px_rgba(14,116,144,0.36)] sm:rounded-3xl lg:h-[156px] lg:flex-row lg:items-stretch xl:h-[172px]"
      >
        {/* Left Studio Product Scene */}
        <div className="relative h-36 w-full shrink-0 overflow-hidden bg-[#0c4a54] sm:h-44 lg:h-full lg:w-[37%] xl:w-[38%]">
          <Image
            src={data.sceneImageUrl}
            alt={data.sceneAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 38vw"
            unoptimized={isRemoteScene}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          {/* Smooth edge blend into right content panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#e2f2f7] to-transparent lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-20 lg:bg-gradient-to-l"
          />
        </div>

        {/* Center + Right Promo Content */}
        <div className="relative flex flex-1 flex-col items-center justify-between gap-4 bg-gradient-to-r from-[#e2f2f7] via-[#edf6fa] to-[#f7fbfd] px-4 py-4 text-center sm:px-6 sm:py-5 lg:flex-row lg:gap-5 lg:px-6 lg:py-3 lg:text-left xl:gap-7 xl:px-8">
          {/* Red Brand Pill */}
          <div className="inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#e51b1e] px-3.5 py-2 text-white shadow-sm sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-2.5">
            <div className="flex flex-col items-start leading-none">
              <span className="text-base font-black tracking-wide sm:text-lg xl:text-xl">
                {data.brandName}
              </span>
              <span className="mt-0.5 text-[11px] font-semibold tracking-tight text-white/95 sm:text-xs">
                {data.brandSubtext}
              </span>
              <svg
                viewBox="0 0 46 8"
                className="mt-0.5 h-1.5 w-9 text-white/90"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2.5C13 7.5 33 7.5 44 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <span className="h-8 w-px shrink-0 bg-white/80 sm:h-9" />

            <div className="flex flex-col text-left text-[11px] font-bold leading-tight text-white sm:text-xs xl:text-[13px]">
              {data.brandCategoryLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </div>

          {/* Headline Copy */}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-tight text-[#1b5a69] sm:text-base xl:text-[18px]">
              {data.headlineTop}
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-[#124854] sm:text-2xl xl:text-[26px]">
              {data.headlineBottom}
            </h2>
          </div>

          {/* Right Warranty Shield + 3x2 Feature Badges */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-3.5">
            {/* Shield Warranty Badge */}
            <div className="relative flex h-16 w-14 flex-col items-center justify-center rounded-t-lg rounded-b-[28px] border-2 border-slate-700/80 bg-white px-1.5 text-center shadow-xs sm:h-[72px] sm:w-[62px]">
              <span className="text-lg font-black leading-none text-slate-900 tabular-nums sm:text-xl">
                {data.warrantyValue}
              </span>
              <span className="mt-0.5 text-[7.5px] font-extrabold tracking-wider text-slate-800 uppercase sm:text-[8px]">
                {data.warrantyUnit}
              </span>
              <span className="mt-0.5 border-t border-slate-200 pt-0.5 text-[6.5px] font-bold tracking-wider text-slate-600 uppercase sm:text-[7px]">
                {data.warrantyLabel}
              </span>
            </div>

            {/* 3x2 Feature Icon Grid */}
            <div className="grid grid-cols-3 gap-1.5">
              {data.features.map((feature) => (
                <div
                  key={feature.label}
                  title={feature.label}
                  aria-label={feature.label}
                  className="flex size-7 items-center justify-center rounded-md border border-slate-300/80 bg-white/95 shadow-2xs transition-colors group-hover:border-sky-300 sm:size-8"
                >
                  <FeatureIcon type={feature.icon} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
