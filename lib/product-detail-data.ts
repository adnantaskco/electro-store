import {
  ALL_CATALOG_PRODUCTS,
  CATEGORY_FILTER_OPTIONS,
  getCatalogPrice,
  type CatalogCategorySlug,
  type CatalogProduct,
} from "@/lib/catalog-data";

export type DetailTabId =
  | "details"
  | "functionalities"
  | "specification"
  | "delivery"
  | "warranty"
  | "installation";

export interface DetailSectionBlock {
  title: string;
  tone: "primary" | "features" | "durable" | "quiet" | "highlights";
  description?: string;
  bullets?: string[];
}

export interface FunctionalityItem {
  title: string;
  badge: string;
  description: string;
}

export interface SpecGroup {
  group: string;
  rows: { label: string; value: string }[];
}

export interface DeliveryZone {
  area: string;
  eta: string;
  fee: string;
  notes: string;
}

export interface WarrantyCoverageRow {
  component: string;
  duration: string;
  details: string;
}

export interface ProductDetailData {
  categoryLabel: string;
  shortSpecs: { label: string; value: string }[];
  galleryImages: string[];
  details: {
    overview: string;
    seriesTitle: string;
    sections: DetailSectionBlock[];
  };
  functionalities: FunctionalityItem[];
  specifications: SpecGroup[];
  delivery: {
    highlights: { title: string; subtitle: string }[];
    zones: DeliveryZone[];
    pickupShowrooms: { name: string; address: string; hours: string }[];
  };
  warranty: {
    headline: string;
    badge: string;
    helpline: string;
    email: string;
    coverage: WarrantyCoverageRow[];
    terms: string[];
  };
  installation: {
    badge: string;
    summary: string;
    steps: { step: string; title: string; description: string }[];
    checklist: string[];
  };
}

export const DETAIL_TABS: { id: DetailTabId; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "functionalities", label: "Functionalities" },
  { id: "specification", label: "Specification" },
  { id: "delivery", label: "Delivery" },
  { id: "warranty", label: "Warranty" },
  { id: "installation", label: "Installation" },
];

export function getCatalogProductBySlug(slug: string): CatalogProduct | null {
  return ALL_CATALOG_PRODUCTS.find((item) => item.slug === slug) ?? null;
}

export function getRelatedCatalogProducts(
  product: CatalogProduct,
  limit = 4
): CatalogProduct[] {
  const sameCategory = ALL_CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const sameBrand = ALL_CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      item.brand === product.brand
  );
  const fallback = ALL_CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      item.brand !== product.brand
  );

  return [...sameCategory, ...sameBrand, ...fallback].slice(0, limit);
}

function getCategoryLabel(slug: CatalogCategorySlug): string {
  return (
    CATEGORY_FILTER_OPTIONS.find((item) => item.slug === slug)?.label ??
    "Appliances"
  );
}

function buildGallery(product: CatalogProduct): string[] {
  const candidates = [
    product.image,
    product.image_variants?.large,
    product.image_variants?.medium,
    product.image_variants?.thumbnail,
  ].filter((src): src is string => Boolean(src && src.trim()));

  if (product.category === "air-conditioner") {
    candidates.push("/products/ac-hover.jpg", "/products/ac-front.jpg");
  } else if (product.category === "smart-tv") {
    candidates.push("/products/tv-hover.jpg", "/products/tv-front.jpg");
  } else if (product.category === "washing-machine") {
    candidates.push("/products/washer-hover.jpg", "/products/washer-front.jpg");
  } else if (product.category === "refrigerator-freezer") {
    candidates.push("/products/fridge-hover.jpg", "/products/fridge-front.jpg");
  }

  return Array.from(new Set(candidates)).slice(0, 4);
}

export function buildProductDetailData(
  product: CatalogProduct
): ProductDetailData {
  const categoryLabel = getCategoryLabel(product.category);
  const price = getCatalogPrice(product);
  const galleryImages = buildGallery(product);

  const shortSpecs: { label: string; value: string }[] = [
    { label: "Brand", value: product.brand },
    { label: "Model", value: product.sku },
    { label: "Category", value: categoryLabel },
  ];
  if (product.capacity) {
    shortSpecs.push({ label: "Capacity", value: product.capacity });
  }
  if (product.productType) {
    shortSpecs.push({ label: "Technology", value: product.productType });
  }
  if (product.climate) {
    shortSpecs.push({ label: "Climate Mode", value: product.climate });
  }

  const isAc = product.category === "air-conditioner";
  const isTv = product.category === "smart-tv";
  const isFridge = product.category === "refrigerator-freezer";
  const isWasher = product.category === "washing-machine";
  const isPortable = product.category === "portable-equipment";

  const details: ProductDetailData["details"] = isAc
    ? {
        overview: `${product.name} is engineered with modern cooling technology, high energy efficiency, and healthy indoor air purification. Distributed officially by Electro Mart Ltd., it is built for Bangladesh's warm, humid climate with reliable low-voltage startup and smart comfort controls.`,
        seriesTitle: `${product.brand} ${product.productType ?? "Split"} AC Description`,
        sections: [
          {
            title: "Smart & Powerful Cooling",
            tone: "primary",
            description: `${product.brand} ${product.capacity ?? ""} delivers rapid, stable cooling performance with intelligent temperature regulation, lowering room heat quickly while reducing monthly electricity consumption.`,
          },
          {
            title: "Smart Features",
            tone: "features",
            bullets: [
              "Turbo Cooling for instant room chill",
              "I-Feel Temperature Sensor at remote location",
              "Auto Swing (Vertical & Horizontal 4-way airflow)",
              "Cold Plasma / Active Air Purification filter",
              "Normal & Quiet Sleep Mode Curve",
              "Self-Diagnosis & Auto Error Protection",
              "Low-Voltage Startup for unstable grids",
              "Auto Restart after power outage",
              "Energy-saving Eco / Inverter modulation",
            ],
          },
          {
            title: "Durable & Reliable Design",
            tone: "durable",
            description: `${product.brand} air conditioners are built with:`,
            bullets: [
              "100% copper condenser with anti-corrosion Golden/Blue Fin coating",
              "Wide voltage operating range tailored for local grid fluctuations",
              "Outdoor self-cleaning dust-shedding cycle",
            ],
          },
          {
            title: "Quiet Operation",
            tone: "quiet",
            description:
              "Precision balanced indoor blower operates with whisper-quiet acoustics (as low as 28–36 dB in sleep mode) for undisturbed rest and office focus.",
          },
          {
            title: "Key Features",
            tone: "highlights",
            bullets: [
              `Official ${product.brand} ${product.capacity ?? "Split"} unit (Model: ${product.sku})`,
              `${product.productType ?? "Inverter"} compressor performance`,
              `${product.climate ?? "Cool"} climate operation`,
              "R32 eco-friendly refrigerant with zero ozone depletion",
              "0% EMI available up to 24 months across 30+ partner banks",
            ],
          },
        ],
      }
    : isTv
      ? {
          overview: `${product.name} brings theater-grade contrast, vibrant color volume, and fluid motion directly to your living room. Powered by ${product.productType ?? "Smart OS"} with official Electro-Mart warranty coverage.`,
          seriesTitle: `${product.brand} Smart Cinema Display Overview`,
          sections: [
            {
              title: "Cinema-Grade Picture & Contrast",
              tone: "primary",
              description:
                "Engineered with ultra-narrow bezels, high-dynamic-range tone mapping, and wide viewing angles so movies, live sports, and console gaming stay crisp from every seat.",
            },
            {
              title: "Smart Entertainment Features",
              tone: "features",
              bullets: [
                "Official Google TV / Android Smart OS with Play Store",
                "Hands-free Voice Assistant remote control",
                "Dolby Vision / HDR10+ dynamic brightness optimization",
                "Dolby Audio multi-channel virtual surround sound",
                "Dual-band Wi-Fi (2.4GHz / 5GHz) & Bluetooth 5.1",
                "Built-in Chromecast & Apple AirPlay screen casting",
                "Low-latency HDMI eARC & Gaming Mode",
              ],
            },
            {
              title: "Durable Frame & Eye-Care Panel",
              tone: "durable",
              bullets: [
                "Frameless brushed titanium metal bezel construction",
                "Flicker-free low-blue-light eye comfort certification",
                "Surge-protected power board for reliable home operation",
              ],
            },
            {
              title: "Acoustic Clarity",
              tone: "quiet",
              description:
                "Down-firing high-efficiency acoustic chambers deliver clear dialogue and balanced bass without external clutter.",
            },
            {
              title: "Key Features",
              tone: "highlights",
              bullets: [
                `Model: ${product.sku} (${product.brand})`,
                `${product.productType ?? "4K Smart TV"} display architecture`,
                "Multiple HDMI & USB media ports",
                "Wall-mount & tabletop stand hardware included",
              ],
            },
          ],
        }
      : {
          overview: `${product.name} combines modern home engineering, durable materials, and energy-conscious operation for everyday reliability. Backed by Electro-Mart's official service network and flexible 12-month 0% EMI.`,
          seriesTitle: `${product.brand} ${categoryLabel} Overview`,
          sections: [
            {
              title: "Efficient Everyday Performance",
              tone: "primary",
              description: `Designed to deliver consistent, dependable results with minimal power draw, helping households stay comfortable and productive year-round.`,
            },
            {
              title: "Smart & User-Friendly Features",
              tone: "features",
              bullets: [
                "Intuitive digital control interface with status indicators",
                "Energy-optimized motor / power management system",
                "Overload, thermal, and voltage surge protection",
                isWasher
                  ? "Steam Care & Auto Drum Clean hygiene cycles"
                  : isFridge
                    ? "Multi-airflow uniform cooling & humidity crisper zone"
                    : isPortable
                      ? "Compact travel-ready build with fast USB-C / AC charging"
                      : "Multi-mode operation for customized home comfort",
              ],
            },
            {
              title: "Built to Last",
              tone: "durable",
              bullets: [
                "Heavy-duty corrosion-resistant body finish",
                "Quality-tested components engineered for tropical humidity",
                "Easy-clean removable filters and accessible maintenance parts",
              ],
            },
            {
              title: "Low-Noise Engineering",
              tone: "quiet",
              description:
                "Balanced internal assembly minimizes vibration and acoustic output during continuous daily use.",
            },
          ],
        };

  const functionalities: FunctionalityItem[] = isAc
    ? [
        {
          title: "Turbo Rapid Cooling",
          badge: "Speed",
          description:
            "Boosts compressor frequency immediately at startup to drop room temperature quickly during peak summer heat.",
        },
        {
          title: "I-Feel Smart Sensor",
          badge: "Precision",
          description:
            "Reads ambient temperature directly from the handheld remote to maintain exact comfort right where you sit.",
        },
        {
          title: "Cold Plasma Air Care",
          badge: "Hygiene",
          description:
            "Neutralizes airborne dust, odors, and common bacteria for fresher indoor breathing.",
        },
        {
          title: "Low-Voltage Startup",
          badge: "Grid Safe",
          description:
            "Starts smoothly even during voltage drops without requiring heavy external voltage boosters in typical conditions.",
        },
        {
          title: "4-Way Auto Air Swing",
          badge: "Airflow",
          description:
            "Motorized horizontal and vertical louvers distribute cool air evenly to every corner of the room.",
        },
        {
          title: "Self-Diagnosis & Clean",
          badge: "Care",
          description:
            "Automatically dries internal evaporator coils to prevent mold buildup and displays clear diagnostic codes.",
        },
      ]
    : isTv
      ? [
          {
            title: "4K HDR Tone Mapping",
            badge: "Display",
            description:
              "Enhances shadow detail and peak highlights frame-by-frame across streaming apps and live broadcasts.",
          },
          {
            title: "Google Assistant Voice",
            badge: "Smart OS",
            description:
              "Search YouTube, Netflix, Prime Video, or live channels instantly using the built-in microphone remote.",
          },
          {
            title: "Dolby Audio Surround",
            badge: "Sound",
            description:
              "Delivers spacious multi-dimensional soundscapes and crisp vocal clarity for movies and news.",
          },
          {
            title: "MEMC Motion Smoothing",
            badge: "Sports",
            description:
              "Reduces motion blur during fast-paced cricket, football, and action sequences.",
          },
          {
            title: "Wireless Screen Cast",
            badge: "Connect",
            description:
              "Mirror Android phones, iPhones, and laptops wirelessly over dual-band Wi-Fi.",
          },
          {
            title: "ALLM Game Mode",
            badge: "Gaming",
            description:
              "Automatically switches to low-latency input processing when a console is detected via HDMI.",
          },
        ]
      : [
          {
            title: "Energy Saver Architecture",
            badge: "Eco",
            description:
              "Calibrated power draw reduces electricity bills without sacrificing core performance.",
          },
          {
            title: "Smart Safety Protection",
            badge: "Safety",
            description:
              "Built-in thermal cutoff, surge guard, and child-safe controls protect your household.",
          },
          {
            title: "Quiet Acoustic Operation",
            badge: "Comfort",
            description:
              "Dampened motor mounts keep vibration and noise minimal throughout operation.",
          },
          {
            title: "Precision Digital Control",
            badge: "Control",
            description:
              "Clear LED indicators and responsive touch/button presets simplify daily operation.",
          },
          {
            title: "Easy Maintenance Access",
            badge: "Hygiene",
            description:
              "Washable filters and accessible compartments keep performance like new over years of use.",
          },
          {
            title: "Tropical Climate Ready",
            badge: "Durable",
            description:
              "Tested for high ambient temperatures and humid conditions across Bangladesh.",
          },
        ];

  const specifications: SpecGroup[] = [
    {
      group: "General Information",
      rows: [
        { label: "Product Name", value: product.name },
        { label: "Brand", value: product.brand },
        { label: "Model / SKU", value: product.sku },
        { label: "Category", value: categoryLabel },
        {
          label: "Availability",
          value:
            product.in_stock && product.stock_availability
              ? `In Stock (${product.stock_qty ?? "Available"} units)`
              : "Currently Out of Stock",
        },
      ],
    },
    {
      group: "Technical & Performance",
      rows: [
        {
          label: "Technology / Type",
          value: product.productType ?? "Standard Flagship",
        },
        ...(product.capacity
          ? [{ label: "Cooling Capacity", value: product.capacity }]
          : []),
        ...(product.climate
          ? [{ label: "Climate Mode", value: product.climate }]
          : []),
        {
          label: "Power Supply",
          value: isPortable
            ? "Rechargeable Battery / USB-C & 220V AC"
            : "220–240V ~ 50Hz (Single Phase)",
        },
        {
          label: "Customer Rating",
          value:
            product.review && typeof product.review === "object"
              ? `${product.review.rating ?? 4.8} / 5.0 (${product.review.count ?? 0} reviews)`
              : "4.8 / 5.0 Verified Quality",
        },
      ],
    },
    {
      group: "Weight, Pricing & Package",
      rows: [
        { label: "Net Weight", value: `${product.weight} kg` },
        {
          label: "Active Showroom Price",
          value: `৳${Math.round(price).toLocaleString("en-US")}`,
        },
        {
          label: "12-Month 0% EMI",
          value: `৳${Math.round(price / 12).toLocaleString("en-US")} / month`,
        },
        {
          label: "In The Box",
          value:
            "Main Unit, Warranty Card, User Manual, Standard Accessories / Remote",
        },
      ],
    },
  ];

  const delivery: ProductDetailData["delivery"] = {
    highlights: [
      {
        title: "Same-Day Dhaka Delivery",
        subtitle: "Orders confirmed before 2:00 PM arrive within 4–8 hours.",
      },
      {
        title: "64-District Nationwide",
        subtitle: "Safe, insured doorstep delivery within 24–72 hours.",
      },
      {
        title: "Showroom Express Pickup",
        subtitle: "Collect same day from Banani, Dhanmondi, or Uttara.",
      },
    ],
    zones: [
      {
        area: "Dhaka Metro City",
        eta: "Same Day / Within 24 Hours",
        fee: price >= 15000 ? "Free" : "৳150",
        notes: "Dedicated showroom van with open-box physical inspection.",
      },
      {
        area: "Dhaka Suburbs (Gazipur, Savar, Narayanganj)",
        eta: "24 – 48 Hours",
        fee: "৳300",
        notes: "Scheduled doorstep delivery with SMS tracking.",
      },
      {
        area: "Outside Dhaka (All 64 Districts)",
        eta: "48 – 72 Hours",
        fee: "৳500 – ৳1,200 (by weight)",
        notes: "Insured courier hub or home delivery with protective crating.",
      },
    ],
    pickupShowrooms: [
      {
        name: "Banani Flagship Showroom",
        address: "Road 11, Block F, Banani, Dhaka",
        hours: "10:00 AM – 9:30 PM (Open Daily)",
      },
      {
        name: "Dhanmondi Experience Center",
        address: "Satmasjid Road, Dhanmondi, Dhaka",
        hours: "10:00 AM – 9:00 PM (Open Daily)",
      },
      {
        name: "Uttara Center",
        address: "Sector 7, Jashimuddin Avenue, Uttara, Dhaka",
        hours: "10:00 AM – 9:00 PM (Open Daily)",
      },
    ],
  };

  const warranty: ProductDetailData["warranty"] = {
    headline: `Official ${product.brand} Authorized Warranty`,
    badge: isAc
      ? "Up to 10 Years Compressor"
      : isWasher
        ? "10 Years Motor Warranty"
        : isFridge
          ? "12 Years Compressor"
          : isTv
            ? "4 Years Panel Coverage"
            : "Official Brand Warranty",
    helpline: "16649 / 09678-333666",
    email: "ecommerce@electromartltd.com.bd",
    coverage: isAc
      ? [
          {
            component: "Inverter / Rotary Compressor",
            duration: "10 Years (Inverter) / 5 Years (Non-Inverter)",
            details: "Official replacement coverage against manufacturing defects.",
          },
          {
            component: "Spare Parts & PCB Board",
            duration: "5 Years (Inverter) / 2 Years (Non-Inverter)",
            details: "Genuine factory parts stocked across EML service centers.",
          },
          {
            component: "Free Home Service",
            duration: "1 Year",
            details: "Authorized technician inspection at your doorstep.",
          },
        ]
      : isTv
        ? [
            {
              component: "Display Panel",
              duration: "4 Years",
              details: "Official pixel, backlight, and panel circuit warranty.",
            },
            {
              component: "Mainboard & Spare Parts",
              duration: "2 Years",
              details: "Covered for hardware faults under normal usage.",
            },
            {
              component: "Service Support",
              duration: "1 Year Free Service",
              details: "Home inspection within metro areas or nearest EML center.",
            },
          ]
        : isWasher || isFridge
          ? [
              {
                component: isWasher ? "Inverter Motor" : "Compressor Unit",
                duration: isWasher ? "10 Years" : "12 Years",
                details: "Direct official brand warranty by Electro Mart Ltd.",
              },
              {
                component: "Spare Parts & Electronics",
                duration: "2 Years",
                details: "Genuine factory-certified component replacement.",
              },
              {
                component: "Free Home Service",
                duration: "1 Year",
                details: "Certified engineer support via helpline 16649.",
              },
            ]
          : [
              {
                component: "Main Unit & Motor / Battery",
                duration: "1 Year",
                details: "Official Electro-Mart replacement/repair warranty.",
              },
              {
                component: "Service & Diagnostics",
                duration: "1 Year Free Service",
                details: "Drop-off or pickup service via any Electro-Mart showroom.",
              },
            ],
    terms: [
      "Keep your Electro-Mart invoice and serial warranty card safe for instant verification.",
      "Warranty covers manufacturing and electrical component defects under recommended voltage.",
      "Unauthorized third-party repair or physical/liquid damage voids official warranty coverage.",
      "Call 16649 anytime to register a doorstep service ticket anywhere in Bangladesh.",
    ],
  };

  const installation: ProductDetailData["installation"] = isAc
    ? {
        badge: "Free Standard AC Installation (Dhaka Metro)",
        summary:
          "Certified GREE / EML engineers handle indoor & outdoor mounting, vacuuming, nitrogen leak testing, and full cooling calibration.",
        steps: [
          {
            step: "01",
            title: "Schedule On Delivery",
            description:
              "Installation slot is booked automatically upon order confirmation (within 24 hours of delivery).",
          },
          {
            step: "02",
            title: "Site & Power Verification",
            description:
              "Technicians inspect wall strength, outdoor condenser ventilation, and dedicated 16A–20A circuit breaker readiness.",
          },
          {
            step: "03",
            title: "Mounting & Vacuum Test",
            description:
              "10ft standard copper pipe setup, flare tightening, vacuum pump dehydration, and refrigerant pressure check.",
          },
          {
            step: "04",
            title: "Live Demo & Handover",
            description:
              "Complete walkthrough of remote modes, sleep curve, filter cleaning, and warranty registration.",
          },
        ],
        checklist: [
          "Ensure a dedicated power socket/MCB breaker near the indoor unit position.",
          "Standard installation includes up to 10 ft copper pipe; extra piping or angle bracket is billed at published rates if required.",
          "Outdoor unit location must allow unobstructed airflow and safe technician access.",
        ],
      }
    : isTv || isWasher
      ? {
          badge: "Free Authorized Setup & Wall-Mount Demo",
          summary: `Certified Electro-Mart technicians assist with safe unboxing, ${isTv ? "tabletop or wall-bracket mounting, Wi-Fi & Google TV setup" : "inlet/drain plumbing connection, drum leveling, and test spin cycle"}.`,
          steps: [
            {
              step: "01",
              title: "Delivery Inspection",
              description:
                "Open-box check ensures zero transit marks and complete accessories.",
            },
            {
              step: "02",
              title: "Positioning & Mounting",
              description: isTv
                ? "Precision spirit-level wall mounting or stand assembly."
                : "Leveling feet adjustment and water inlet/drain hose sealing.",
            },
            {
              step: "03",
              title: "Connection & Test Run",
              description: isTv
                ? "Picture calibration, Dolby Audio check, and Wi-Fi app login."
                : "Leak-check fill test and vibration-free spin verification.",
            },
            {
              step: "04",
              title: "Care Walkthrough",
              description:
                "Quick demo of daily controls, energy-saving presets, and warranty registration.",
            },
          ],
          checklist: isTv
            ? [
                "Verify wall type (brick/concrete) before requesting wall-mount installation.",
                "Keep your Wi-Fi password ready for Google TV / Smart OS setup.",
              ]
            : [
                "Ensure a standard 3/4-inch threaded cold water tap and floor drain within 1.5 meters.",
                "Always remove rear transit bolts before running the first wash cycle (handled by our technician).",
              ],
        }
      : {
          badge: "Plug & Play — Ready Out of the Box",
          summary:
            "Requires no specialist technician installation. Unbox, connect power or charge via included adapter, and start using immediately.",
          steps: [
            {
              step: "01",
              title: "Unbox & Inspect",
              description:
                "Verify included cables, attachments, and official warranty card.",
            },
            {
              step: "02",
              title: "First Charge / Placement",
              description:
                "Place on a flat, dry surface with proper airflow clearance around vents.",
            },
            {
              step: "03",
              title: "Power On & Select Mode",
              description:
                "Choose your preferred speed, temperature, or eco setting from the control panel.",
            },
            {
              step: "04",
              title: "24/7 Support Available",
              description:
                "Contact showroom helpline 16649 anytime for usage tips or accessory help.",
            },
          ],
          checklist: [
            "Read the quick-start safety leaflet inside the box before first use.",
            "Keep at least 15 cm clearance around cooling vents for optimal airflow.",
          ],
        };

  return {
    categoryLabel,
    shortSpecs,
    galleryImages,
    details,
    functionalities,
    specifications,
    delivery,
    warranty,
    installation,
  };
}
