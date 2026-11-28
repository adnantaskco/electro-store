import {
  GREE_AC_SPOTLIGHT,
  KONKA_FRIDGE_SPOTLIGHT,
  KONKA_TV_SPOTLIGHT,
} from "@/lib/brand-spotlight-data";
import {
  FEATURED_PRODUCTS,
  PORTABLE_EQUIPMENT_PRODUCTS,
  type ApiProduct,
} from "@/lib/products-data";

export type CatalogCategorySlug =
  | "air-conditioner"
  | "smart-tv"
  | "refrigerator-freezer"
  | "washing-machine"
  | "portable-equipment"
  | "kitchen-appliances"
  | "small-appliances"
  | "fan-cooler"
  | "dehumidifier";

export type CatalogBrand = "GREE" | "KONKA" | "Haiko" | "Electro-Mart";

export type CatalogProductType =
  | "Inverter"
  | "Non Inverter"
  | "4K QLED & OLED"
  | "Google & Android TV"
  | "Portable";

export type CatalogClimate = "Cool" | "Hot & Cool";

export type CatalogSortOption =
  | "latest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

export interface CatalogProduct extends ApiProduct {
  category: CatalogCategorySlug;
  brand: CatalogBrand;
  capacity?: string;
  productType?: CatalogProductType;
  climate?: CatalogClimate;
}

export const CATEGORY_FILTER_OPTIONS: {
  slug: CatalogCategorySlug;
  label: string;
}[] = [
  { slug: "air-conditioner", label: "Air Conditioner" },
  { slug: "smart-tv", label: "Smart TV" },
  { slug: "refrigerator-freezer", label: "Refrigerator & Freezer" },
  { slug: "washing-machine", label: "Washing Machine" },
  { slug: "portable-equipment", label: "Portable Equipment" },
  { slug: "kitchen-appliances", label: "Kitchen Appliances" },
  { slug: "small-appliances", label: "Small Appliances" },
  { slug: "fan-cooler", label: "Fan & Cooler" },
  { slug: "dehumidifier", label: "Dehumidifier" },
];

export const AC_CAPACITY_OPTIONS = [
  "1.0 TON",
  "1.5 TON",
  "2.0 TON",
  "2.5 TON",
  "3.0 TON",
] as const;

export const BRAND_OPTIONS: CatalogBrand[] = [
  "GREE",
  "KONKA",
  "Haiko",
  "Electro-Mart",
];

export const TYPE_OPTIONS: CatalogProductType[] = [
  "Inverter",
  "Non Inverter",
  "4K QLED & OLED",
  "Google & Android TV",
  "Portable",
];

export const CLIMATE_OPTIONS: CatalogClimate[] = ["Cool", "Hot & Cool"];

export const SORT_OPTIONS: { value: CatalogSortOption; label: string }[] = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "name-asc", label: "A to Z" },
  { value: "name-desc", label: "Z to A" },
];

const EXTRA_CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 961,
    name: "GREE Floor Standing Air Conditioner (2.5 TON) - Inverter Pro",
    has_variants: false,
    slug: "gree-floor-standing-ac-2-5-ton",
    sku: "GF-30XTS410",
    image: "/products/ac-silver.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-silver.jpg",
      thumbnail: "/products/ac-silver.jpg",
    },
    sold_amount: 14,
    review: { rating: 4.9, count: 8 },
    retail_price: "152000.00",
    discount_price: "৳ 8,000.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "144000.00",
    stock_qty: 5,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 54,
    category: "air-conditioner",
    brand: "GREE",
    capacity: "2.5 TON",
    productType: "Inverter",
    climate: "Hot & Cool",
  },
  {
    id: 962,
    name: "GREE Ceiling Type Air Conditioner (3.0 TON) - Commercial Inverter",
    has_variants: false,
    slug: "gree-ceiling-ac-3-0-ton",
    sku: "GS-36XFCAV32",
    image: "/products/ac-front.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-front.jpg",
      thumbnail: "/products/ac-front.jpg",
    },
    sold_amount: 9,
    review: { rating: 4.8, count: 5 },
    retail_price: "178000.00",
    discount_price: "৳ 10,000.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "168000.00",
    stock_qty: 4,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 62,
    category: "air-conditioner",
    brand: "GREE",
    capacity: "3.0 TON",
    productType: "Inverter",
    climate: "Cool",
  },
  {
    id: 963,
    name: "Haiko Non-Inverter Split Air Conditioner (1.5 TON) - Turbo Cool",
    has_variants: false,
    slug: "haiko-non-inverter-ac-1-5-ton",
    sku: "HK-18NVC-TC",
    image: "/products/ac-front.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-front.jpg",
      thumbnail: "/products/ac-front.jpg",
    },
    sold_amount: 33,
    review: { rating: 4.6, count: 15 },
    retail_price: "56000.00",
    discount_price: "৳ 4,100.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "51900.00",
    stock_qty: 16,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 35,
    category: "air-conditioner",
    brand: "Haiko",
    capacity: "1.5 TON",
    productType: "Non Inverter",
    climate: "Cool",
  },
  {
    id: 964,
    name: "KONKA Double Door No-Frost Glass Refrigerator (340L)",
    has_variants: true,
    slug: "konka-double-door-fridge-340l",
    sku: "KN-KRT-340G",
    image: "/products/fridge-hover.jpg",
    image_variants: {
      large: "/products/fridge-front.jpg",
      medium: "/products/fridge-hover.jpg",
      thumbnail: "/products/fridge-hover.jpg",
    },
    sold_amount: 28,
    review: { rating: 4.8, count: 14 },
    retail_price: "61000.00",
    discount_price: "৳ 5,100.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "55900.00",
    stock_qty: 9,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 64,
    category: "refrigerator-freezer",
    brand: "KONKA",
    productType: "Inverter",
  },
  {
    id: 965,
    name: "KONKA Happy 8 KG Front Load Inverter Washing Machine",
    has_variants: false,
    slug: "konka-happy-8kg-front-load-washer",
    sku: "KN-WM80-HP",
    image: "/products/washer-hover.jpg",
    image_variants: {
      large: "/products/washer-front.jpg",
      medium: "/products/washer-hover.jpg",
      thumbnail: "/products/washer-hover.jpg",
    },
    sold_amount: 39,
    review: { rating: 4.9, count: 21 },
    retail_price: "54500.00",
    discount_price: "৳ 4,600.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "49900.00",
    stock_qty: 12,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 61,
    category: "washing-machine",
    brand: "KONKA",
    productType: "Inverter",
  },
  {
    id: 966,
    name: "KONKA 28L Convection Microwave & Digital Kitchen Combo",
    has_variants: false,
    slug: "konka-28l-convection-microwave-combo",
    sku: "KN-MW28-CV",
    image: "/products/portable-blender.jpg",
    image_variants: {
      large: "/products/portable-blender.jpg",
      medium: "/products/portable-blender.jpg",
      thumbnail: "/products/portable-blender.jpg",
    },
    sold_amount: 44,
    review: { rating: 4.7, count: 17 },
    retail_price: "22500.00",
    discount_price: "৳ 2,600.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "19900.00",
    stock_qty: 15,
    in_stock: true,
    is_combo: true,
    combo_items_count: 2,
    combo_items_total: "23500.00",
    stock_availability: true,
    weight: 13,
    category: "kitchen-appliances",
    brand: "KONKA",
  },
  {
    id: 967,
    name: "Electro-Mart Smart HEPA Air Purifier & Room Dehumidifier (20L/Day)",
    has_variants: false,
    slug: "electromart-hepa-dehumidifier-20l",
    sku: "EM-DH20-HEPA",
    image: "/products/portable-cooler.jpg",
    image_variants: {
      large: "/products/portable-cooler.jpg",
      medium: "/products/portable-cooler.jpg",
      thumbnail: "/products/portable-cooler.jpg",
    },
    sold_amount: 21,
    review: { rating: 4.8, count: 11 },
    retail_price: "28900.00",
    discount_price: "৳ 3,000.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "25900.00",
    stock_qty: 10,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 11,
    category: "dehumidifier",
    brand: "Electro-Mart",
    productType: "Portable",
  },
  {
    id: 968,
    name: "GREE Tower Evaporative Air Cooler & Bladeless Room Fan",
    has_variants: false,
    slug: "gree-tower-air-cooler-fan",
    sku: "GR-TAC-45",
    image: "/products/portable-fan.jpg",
    image_variants: {
      large: "/products/portable-fan.jpg",
      medium: "/products/portable-fan.jpg",
      thumbnail: "/products/portable-fan.jpg",
    },
    sold_amount: 55,
    review: { rating: 4.7, count: 26 },
    retail_price: "15500.00",
    discount_price: "৳ 1,600.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "13900.00",
    stock_qty: 19,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 7.5,
    category: "fan-cooler",
    brand: "GREE",
    productType: "Portable",
  },
  {
    id: 969,
    name: "Electro-Mart Cordless Steam Iron & Cyclone Small Appliance Care Pack",
    has_variants: false,
    slug: "electromart-cordless-steam-iron-pack",
    sku: "EM-SA-IRON2",
    image: "/products/portable-vacuum.jpg",
    image_variants: {
      large: "/products/portable-vacuum.jpg",
      medium: "/products/portable-vacuum.jpg",
      thumbnail: "/products/portable-vacuum.jpg",
    },
    sold_amount: 48,
    review: { rating: 4.6, count: 18 },
    retail_price: "6800.00",
    discount_price: "৳ 900.00",
    has_discount: true,
    is_bogo: true,
    bogo_buy_quantity: 1,
    bogo_get_quantity: 1,
    sale_price: "5900.00",
    stock_qty: 23,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 2.1,
    category: "small-appliances",
    brand: "Electro-Mart",
    productType: "Portable",
  },
  {
    id: 970,
    name: "Haiko Eco Inverter Split Air Conditioner (1.0 TON) - Fast Chill",
    has_variants: false,
    slug: "haiko-eco-inverter-ac-1-0-ton",
    sku: "HK-12INV-FC",
    image: "/products/ac-silver.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-silver.jpg",
      thumbnail: "/products/ac-silver.jpg",
    },
    sold_amount: 24,
    review: { rating: 4.7, count: 12 },
    retail_price: "52500.00",
    discount_price: "৳ 3,600.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "48900.00",
    stock_qty: 14,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 30,
    category: "air-conditioner",
    brand: "Haiko",
    capacity: "1.0 TON",
    productType: "Inverter",
    climate: "Cool",
  },
  {
    id: 971,
    name: "Haiko Heavy Duty Split Air Conditioner (2.0 TON) - Hot & Cool",
    has_variants: false,
    slug: "haiko-heavy-duty-ac-2-0-ton",
    sku: "HK-24HC-HD",
    image: "/products/ac-navy.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-navy.jpg",
      thumbnail: "/products/ac-navy.jpg",
    },
    sold_amount: 15,
    review: { rating: 4.8, count: 9 },
    retail_price: "76000.00",
    discount_price: "৳ 5,100.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "70900.00",
    stock_qty: 8,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 43,
    category: "air-conditioner",
    brand: "Haiko",
    capacity: "2.0 TON",
    productType: "Inverter",
    climate: "Hot & Cool",
  },
];

function mapFeaturedProducts(): CatalogProduct[] {
  const metadataById: Record<
    number,
    Pick<
      CatalogProduct,
      "category" | "brand" | "capacity" | "productType" | "climate"
    >
  > = {
    787: {
      category: "refrigerator-freezer",
      brand: "KONKA",
      productType: "Inverter",
    },
    788: {
      category: "smart-tv",
      brand: "Electro-Mart",
      productType: "4K QLED & OLED",
    },
    789: {
      category: "air-conditioner",
      brand: "Electro-Mart",
      capacity: "1.5 TON",
      productType: "Inverter",
      climate: "Hot & Cool",
    },
    790: {
      category: "washing-machine",
      brand: "Electro-Mart",
      productType: "Inverter",
    },
  };

  return FEATURED_PRODUCTS.map((product) => ({
    ...product,
    ...(metadataById[product.id] ?? {
      category: "small-appliances",
      brand: "Electro-Mart",
    }),
  }));
}

function mapGreeProducts(): CatalogProduct[] {
  return GREE_AC_SPOTLIGHT.products.map((product) => {
    const capMatch = product.name.match(/\((\d\.\d TON)\)/i);
    const isInverter = product.name.toLowerCase().includes("inverter");
    return {
      ...product,
      category: "air-conditioner",
      brand: "GREE",
      capacity: capMatch ? capMatch[1].toUpperCase() : "1.5 TON",
      productType: isInverter ? "Inverter" : "Non Inverter",
      climate: product.id === 902 || product.id === 904 ? "Hot & Cool" : "Cool",
    };
  });
}

function mapKonkaTvProducts(): CatalogProduct[] {
  return KONKA_TV_SPOTLIGHT.products.map((product) => {
    const isQled = product.name.toLowerCase().includes("qled");
    return {
      ...product,
      category: "smart-tv",
      brand: "KONKA",
      productType: isQled ? "4K QLED & OLED" : "Google & Android TV",
    };
  });
}

function mapKonkaFridgeProducts(): CatalogProduct[] {
  return KONKA_FRIDGE_SPOTLIGHT.products.map((product) => ({
    ...product,
    category: "refrigerator-freezer",
    brand: "KONKA",
    productType: "Inverter",
  }));
}

function mapPortableProducts(): CatalogProduct[] {
  return PORTABLE_EQUIPMENT_PRODUCTS.map((product) => ({
    ...product,
    category: "portable-equipment",
    brand: product.name.toUpperCase().includes("KONKA")
      ? "KONKA"
      : "Electro-Mart",
    productType: "Portable",
  }));
}

export const ALL_CATALOG_PRODUCTS: CatalogProduct[] = [
  ...mapGreeProducts(),
  ...mapKonkaFridgeProducts(),
  ...mapKonkaTvProducts(),
  ...mapFeaturedProducts(),
  ...mapPortableProducts(),
  ...EXTRA_CATALOG_PRODUCTS,
];

export function getCatalogPrice(product: ApiProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  const sale = Number.parseFloat(product.sale_price);
  const useSale =
    product.has_discount &&
    !Number.isNaN(sale) &&
    !Number.isNaN(retail) &&
    sale < retail;

  const value = useSale ? sale : retail;
  return Number.isNaN(value) ? 0 : value;
}

export const CATALOG_PRICE_BOUNDS = ALL_CATALOG_PRODUCTS.reduce(
  (acc, item) => {
    const price = getCatalogPrice(item);
    return {
      min: Math.min(acc.min, price),
      max: Math.max(acc.max, price),
    };
  },
  { min: Number.POSITIVE_INFINITY, max: 0 }
);
