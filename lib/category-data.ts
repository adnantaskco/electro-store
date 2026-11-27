export type CategoryIconKey =
  | "tv"
  | "ac"
  | "fridge"
  | "washer"
  | "kitchen"
  | "small"
  | "fan"
  | "dehumidifier";

export interface SubCategoryLink {
  name: string;
  href: string;
}

export interface CategoryStripItem {
  id: string;
  name: string;
  href: string;
  icon: CategoryIconKey;
  subcategories: SubCategoryLink[];
}

/**
 * Default category strip items.
 * Pass dynamic items from a Server Component / API / CMS into <CategorySection items={...} />.
 */
export const CATEGORY_ITEMS: CategoryStripItem[] = [
  {
    id: "smart-tv",
    name: "Smart TV",
    href: "#smart-tv",
    icon: "tv",
    subcategories: [
      { name: "4K OLED & QLED TV", href: "#oled-tv" },
      { name: "Google & Android TV", href: "#google-tv" },
      { name: "8K Cinema Displays", href: "#8k-tv" },
      { name: "TV Soundbars", href: "#soundbars" },
    ],
  },
  {
    id: "air-conditioner",
    name: "Air Conditioner",
    href: "#air-conditioner",
    icon: "ac",
    subcategories: [
      { name: "Inverter Split AC", href: "#inverter-ac" },
      { name: "Non-Inverter AC", href: "#non-inverter-ac" },
      { name: "1.5 Ton & 2 Ton AC", href: "#capacity-ac" },
      { name: "Commercial & Cassette", href: "#commercial-ac" },
    ],
  },
  {
    id: "refrigerator-freezer",
    name: "Refrigerator & Freezer",
    href: "#refrigerator-freezer",
    icon: "fridge",
    subcategories: [
      { name: "Side-by-Side Fridge", href: "#side-by-side" },
      { name: "Top & Bottom Mount", href: "#top-bottom-fridge" },
      { name: "Deep Chest Freezer", href: "#chest-freezer" },
      { name: "Showcase Beverage Cooler", href: "#beverage-cooler" },
    ],
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    href: "#washing-machine",
    icon: "washer",
    subcategories: [
      { name: "Front Load Inverter", href: "#front-load" },
      { name: "Top Load Automatic", href: "#top-load" },
      { name: "Washer Dryer Combo", href: "#washer-dryer" },
      { name: "Twin Tub Semi-Auto", href: "#twin-tub" },
    ],
  },
  {
    id: "kitchen-appliances",
    name: "Kitchen Appliances",
    href: "#kitchen-appliances",
    icon: "kitchen",
    subcategories: [
      { name: "Microwave & Convection", href: "#microwave" },
      { name: "Digital Rice Cooker", href: "#rice-cooker" },
      { name: "Induction & Infrared", href: "#induction" },
      { name: "Air Fryer & Blender", href: "#air-fryer" },
    ],
  },
  {
    id: "small-appliances",
    name: "Small Appliances",
    href: "#small-appliances",
    icon: "small",
    subcategories: [
      { name: "Steam & Dry Iron", href: "#steam-iron" },
      { name: "Electric Kettle", href: "#kettle" },
      { name: "Vacuum Cleaner", href: "#vacuum" },
      { name: "Water Purifier", href: "#purifier" },
    ],
  },
  {
    id: "fan-cooler",
    name: "Fan & Cooler",
    href: "#fan-cooler",
    icon: "fan",
    subcategories: [
      { name: "Tower & Bladeless Fan", href: "#tower-fan" },
      { name: "Evaporative Air Cooler", href: "#air-cooler" },
      { name: "Rechargeable Stand Fan", href: "#rechargeable-fan" },
      { name: "Ceiling Fans", href: "#ceiling-fan" },
    ],
  },
  {
    id: "dehumidifier",
    name: "Dehumidifier",
    href: "#dehumidifier",
    icon: "dehumidifier",
    subcategories: [
      { name: "Home Dehumidifier", href: "#home-dehumidifier" },
      { name: "HEPA Air Purifier", href: "#air-purifier" },
      { name: "Smart Humidity Control", href: "#smart-humidity" },
      { name: "Industrial Units", href: "#industrial-dehumidifier" },
    ],
  },
];
