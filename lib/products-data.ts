export interface ProductImageVariants {
  large?: string;
  medium?: string;
  thumbnail?: string;
}

export interface ProductReviewSummary {
  rating?: number;
  count?: number;
}

/**
 * Matches the backend product API payload 1:1.
 */
export interface ApiProduct {
  id: number;
  name: string;
  has_variants: boolean;
  slug: string;
  sku: string;
  image: string;
  image_variants?: ProductImageVariants | null;
  sold_amount: number | null;
  review: number | ProductReviewSummary | null;
  retail_price: string;
  discount_price: string | null;
  has_discount: boolean;
  is_bogo: boolean;
  bogo_buy_quantity: number | null;
  bogo_get_quantity: number | null;
  sale_price: string;
  stock_qty: number | null;
  in_stock: boolean;
  is_combo: boolean;
  combo_items_count: number | null;
  combo_items_total: number | string | null;
  stock_availability: boolean;
  weight: number;
}

/**
 * Default featured products matching the exact API schema.
 * Swap with API fetch response directly: <FeaturedProductsSection products={apiProducts} />
 */
export const FEATURED_PRODUCTS: ApiProduct[] = [
  {
    id: 787,
    name: "KONKA KRT-282GB-282L Upper Freezer Refrigerator - MIRROR PASTEL ROSE",
    has_variants: false,
    slug: "konka-krt-282gb-282l-upper-freezer-refrigerator",
    sku: "KRT-282GB-01",
    image: "/products/fridge-front.jpg",
    image_variants: {
      large: "/products/fridge-hover.jpg",
      medium: "/products/fridge-front.jpg",
      thumbnail: "/products/fridge-front.jpg",
    },
    sold_amount: 42,
    review: { rating: 4.9, count: 18 },
    retail_price: "51900.00",
    discount_price: "৳ 4,315.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "47585.00",
    stock_qty: 14,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 58,
  },
  {
    id: 788,
    name: '65" 4K OLED Evo Cinema Smart TV - Ultra Slim Titanium Frame',
    has_variants: true,
    slug: "oled-evo-65-cinema-smart-tv",
    sku: "EM-OLED-065",
    image: "/products/tv-front.jpg",
    image_variants: {
      large: "/products/tv-hover.jpg",
      medium: "/products/tv-front.jpg",
      thumbnail: "/products/tv-front.jpg",
    },
    sold_amount: 19,
    review: { rating: 5.0, count: 11 },
    retail_price: "240000.00",
    discount_price: "৳ 25,000.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "215000.00",
    stock_qty: 6,
    in_stock: true,
    is_combo: true,
    combo_items_count: 2,
    combo_items_total: "225000.00",
    stock_availability: true,
    weight: 24,
  },
  {
    id: 789,
    name: "1.5 Ton Dual Inverter Split Air Conditioner - Frost Clean Pro",
    has_variants: false,
    slug: "dual-inverter-split-ac-1-5-ton",
    sku: "EM-AC18-INV",
    image: "/products/ac-front.jpg",
    image_variants: {
      large: "/products/ac-hover.jpg",
      medium: "/products/ac-front.jpg",
      thumbnail: "/products/ac-front.jpg",
    },
    sold_amount: 65,
    review: null,
    retail_price: "71500.00",
    discount_price: "৳ 6,600.00",
    has_discount: true,
    is_bogo: true,
    bogo_buy_quantity: 1,
    bogo_get_quantity: 1,
    sale_price: "64900.00",
    stock_qty: 9,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 39,
  },
  {
    id: 790,
    name: "9 KG AI Direct Drive Front Load Washing Machine - Steam Care",
    has_variants: true,
    slug: "ai-direct-drive-front-load-washer-9kg",
    sku: "EM-WM90-DD",
    image: "/products/washer-front.jpg",
    image_variants: {
      large: "/products/washer-hover.jpg",
      medium: "/products/washer-front.jpg",
      thumbnail: "/products/washer-front.jpg",
    },
    sold_amount: null,
    review: { rating: 4.8, count: 9 },
    retail_price: "63000.00",
    discount_price: "৳ 4,600.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "58400.00",
    stock_qty: 5,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 66,
  },
];

/**
 * Portable equipment showcase products matching the exact API schema.
 */
export const PORTABLE_EQUIPMENT_PRODUCTS: ApiProduct[] = [
  {
    id: 821,
    name: "Electro-Mart 600W Portable Power Station - LiFePO4 Fast Solar Backup",
    has_variants: false,
    slug: "portable-power-station-600w-lifepo4",
    sku: "EM-PPS-600W",
    image: "/products/portable-power.jpg",
    image_variants: {
      large: "/products/portable-power.jpg",
      medium: "/products/portable-power.jpg",
      thumbnail: "/products/portable-power.jpg",
    },
    sold_amount: 38,
    review: { rating: 4.9, count: 24 },
    retail_price: "42000.00",
    discount_price: "৳ 4,500.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "37500.00",
    stock_qty: 11,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 5.8,
  },
  {
    id: 822,
    name: "KONKA Mini Evaporative Portable Air Cooler - Ice Mist USB-C & AC",
    has_variants: true,
    slug: "konka-mini-portable-air-cooler",
    sku: "KN-PAC-12L",
    image: "/products/portable-cooler.jpg",
    image_variants: {
      large: "/products/portable-cooler.jpg",
      medium: "/products/portable-cooler.jpg",
      thumbnail: "/products/portable-cooler.jpg",
    },
    sold_amount: 74,
    review: { rating: 4.8, count: 33 },
    retail_price: "9800.00",
    discount_price: "৳ 1,300.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "8500.00",
    stock_qty: 22,
    in_stock: true,
    is_combo: true,
    combo_items_count: 2,
    combo_items_total: "10200.00",
    stock_availability: true,
    weight: 3.2,
  },
  {
    id: 823,
    name: "Cordless Brushless Handheld Vacuum Cleaner - 16000Pa Car & Home",
    has_variants: false,
    slug: "cordless-handheld-vacuum-16000pa",
    sku: "EM-HV-16K",
    image: "/products/portable-vacuum.jpg",
    image_variants: {
      large: "/products/portable-vacuum.jpg",
      medium: "/products/portable-vacuum.jpg",
      thumbnail: "/products/portable-vacuum.jpg",
    },
    sold_amount: 59,
    review: { rating: 4.7, count: 19 },
    retail_price: "7500.00",
    discount_price: "৳ 900.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "6600.00",
    stock_qty: 16,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 1.1,
  },
  {
    id: 824,
    name: "Rechargeable Telescopic Folding Travel Fan - 7200mAh Silent Breeze",
    has_variants: true,
    slug: "rechargeable-folding-travel-fan-7200mah",
    sku: "EM-PF-7200",
    image: "/products/portable-fan.jpg",
    image_variants: {
      large: "/products/portable-fan.jpg",
      medium: "/products/portable-fan.jpg",
      thumbnail: "/products/portable-fan.jpg",
    },
    sold_amount: 91,
    review: { rating: 4.9, count: 41 },
    retail_price: "4200.00",
    discount_price: "৳ 500.00",
    has_discount: true,
    is_bogo: true,
    bogo_buy_quantity: 1,
    bogo_get_quantity: 1,
    sale_price: "3700.00",
    stock_qty: 28,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 1.4,
  },
  {
    id: 825,
    name: "USB-C Portable Smoothie & Juice Blender - 6-Blade Borosilicate Cup",
    has_variants: false,
    slug: "usbc-portable-smoothie-blender",
    sku: "EM-PB-450",
    image: "/products/portable-blender.jpg",
    image_variants: {
      large: "/products/portable-blender.jpg",
      medium: "/products/portable-blender.jpg",
      thumbnail: "/products/portable-blender.jpg",
    },
    sold_amount: 112,
    review: { rating: 4.8, count: 47 },
    retail_price: "3600.00",
    discount_price: "৳ 450.00",
    has_discount: true,
    is_bogo: false,
    bogo_buy_quantity: null,
    bogo_get_quantity: null,
    sale_price: "3150.00",
    stock_qty: 30,
    in_stock: true,
    is_combo: false,
    combo_items_count: null,
    combo_items_total: null,
    stock_availability: true,
    weight: 0.7,
  },
];
