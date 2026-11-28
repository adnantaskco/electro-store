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
    href: "/products?category=smart-tv",
    icon: "tv",
    subcategories: [
      {
        name: "4K OLED & QLED TV",
        href: "/products?category=smart-tv&type=4K+QLED+%26+OLED",
      },
      {
        name: "Google & Android TV",
        href: "/products?category=smart-tv&type=Google+%26+Android+TV",
      },
      { name: "8K Cinema Displays", href: "/products?category=smart-tv&sort=price-desc" },
      { name: "All Konka TVs", href: "/products?category=smart-tv&brand=KONKA" },
    ],
  },
  {
    id: "air-conditioner",
    name: "Air Conditioner",
    href: "/products?category=air-conditioner",
    icon: "ac",
    subcategories: [
      {
        name: "Inverter Split AC",
        href: "/products?category=air-conditioner&type=Inverter",
      },
      {
        name: "Non-Inverter AC",
        href: "/products?category=air-conditioner&type=Non+Inverter",
      },
      {
        name: "1.5 Ton & 2 Ton AC",
        href: "/products?category=air-conditioner&capacity=1.5+TON,2.0+TON",
      },
      {
        name: "Commercial & Cassette",
        href: "/products?category=air-conditioner&capacity=2.5+TON,3.0+TON",
      },
    ],
  },
  {
    id: "refrigerator-freezer",
    name: "Refrigerator & Freezer",
    href: "/products?category=refrigerator-freezer",
    icon: "fridge",
    subcategories: [
      {
        name: "Inverter Refrigerators",
        href: "/products?category=refrigerator-freezer&type=Inverter",
      },
      {
        name: "KONKA Refrigerators",
        href: "/products?category=refrigerator-freezer&brand=KONKA",
      },
      {
        name: "No-Frost Models",
        href: "/products?category=refrigerator-freezer&q=No-Frost",
      },
      {
        name: "All Fridges & Freezers",
        href: "/products?category=refrigerator-freezer",
      },
    ],
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    href: "/products?category=washing-machine",
    icon: "washer",
    subcategories: [
      {
        name: "Front Load Inverter",
        href: "/products?category=washing-machine&type=Inverter",
      },
      {
        name: "KONKA Happy Washers",
        href: "/products?category=washing-machine&brand=KONKA",
      },
      {
        name: "Steam Care Series",
        href: "/products?category=washing-machine&q=Steam",
      },
      {
        name: "All Washing Machines",
        href: "/products?category=washing-machine",
      },
    ],
  },
  {
    id: "kitchen-appliances",
    name: "Kitchen Appliances",
    href: "/products?category=kitchen-appliances",
    icon: "kitchen",
    subcategories: [
      {
        name: "Microwave & Convection",
        href: "/products?category=kitchen-appliances&q=Microwave",
      },
      {
        name: "Portable Blenders",
        href: "/products?category=portable-equipment&q=Blender",
      },
      {
        name: "Kitchen Combo Deals",
        href: "/products?category=kitchen-appliances&offer=combo",
      },
      {
        name: "All Kitchen Gear",
        href: "/products?category=kitchen-appliances",
      },
    ],
  },
  {
    id: "small-appliances",
    name: "Small Appliances",
    href: "/products?category=small-appliances",
    icon: "small",
    subcategories: [
      {
        name: "Steam & Care Packs",
        href: "/products?category=small-appliances&q=Steam",
      },
      {
        name: "Handheld Vacuums",
        href: "/products?category=portable-equipment&q=Vacuum",
      },
      {
        name: "Portable Power Stations",
        href: "/products?category=portable-equipment&q=Power",
      },
      {
        name: "All Portable Gear",
        href: "/products?category=portable-equipment",
      },
    ],
  },
  {
    id: "fan-cooler",
    name: "Fan & Cooler",
    href: "/products?category=fan-cooler",
    icon: "fan",
    subcategories: [
      {
        name: "Tower & Bladeless Fan",
        href: "/products?category=fan-cooler&q=Tower",
      },
      {
        name: "Portable Air Coolers",
        href: "/products?category=portable-equipment&q=Cooler",
      },
      {
        name: "Rechargeable Stand Fan",
        href: "/products?category=portable-equipment&q=Fan",
      },
      {
        name: "All Fans & Coolers",
        href: "/products?category=fan-cooler,portable-equipment",
      },
    ],
  },
  {
    id: "dehumidifier",
    name: "Dehumidifier",
    href: "/products?category=dehumidifier",
    icon: "dehumidifier",
    subcategories: [
      {
        name: "Home Dehumidifier",
        href: "/products?category=dehumidifier",
      },
      {
        name: "HEPA Air Purifier",
        href: "/products?category=dehumidifier&q=HEPA",
      },
      {
        name: "Portable Climate Gear",
        href: "/products?category=dehumidifier,portable-equipment",
      },
      {
        name: "All Air Care",
        href: "/products?category=dehumidifier",
      },
    ],
  },
];
