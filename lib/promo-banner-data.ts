export type PromoBannerFeatureIconKey =
  | "inverter"
  | "led"
  | "eco"
  | "lock"
  | "steam"
  | "clean";

export interface PromoBannerFeature {
  label: string;
  icon: PromoBannerFeatureIconKey;
}

export interface PromoBannerData {
  id: string;
  href: string;
  ariaLabel: string;
  sceneImageUrl: string;
  sceneAlt: string;
  brandName: string;
  brandSubtext: string;
  brandCategoryLines: string[];
  headlineTop: string;
  headlineBottom: string;
  warrantyValue: string;
  warrantyUnit: string;
  warrantyLabel: string;
  features: PromoBannerFeature[];
}

/**
 * Default Konka Happy Washing Machine horizontal promo banner.
 * Pass dynamic CMS/API banner data into <PromoBannerSection data={...} /> when ready.
 */
export const KONKA_WASHER_BANNER: PromoBannerData = {
  id: "konka-happy-washing-machine",
  href: "/products?category=washing-machine&brand=KONKA",
  ariaLabel: "Konka Happy Washing Machine — 10 Years Warranty",
  sceneImageUrl: "/banners/konka-washer-scene.jpg",
  sceneAlt: "Konka front-load and top-load washing machines with folded laundry",
  brandName: "KONKA",
  brandSubtext: "happy থাকুন",
  brandCategoryLines: ["ওয়াশিং", "মেশিন"],
  headlineTop: "কনকা হ্যাপি ওয়াশিং মেশিন",
  headlineBottom: "কাপড় থাকে আনন্দে",
  warrantyValue: "10",
  warrantyUnit: "YEARS",
  warrantyLabel: "WARRANTY",
  features: [
    { label: "High-Speed Inverter", icon: "inverter" },
    { label: "Smart LED Display", icon: "led" },
    { label: "Eco Water Saver", icon: "eco" },
    { label: "Child Safety Lock", icon: "lock" },
    { label: "Hygienic Steam Wash", icon: "steam" },
    { label: "Auto Drum Clean", icon: "clean" },
  ],
};
