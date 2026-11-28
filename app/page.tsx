import BrandLogosSection from "@/components/BrandLogosSection";
import BrandSpotlightSection from "@/components/BrandSpotlightSection";
import CategorySection from "@/components/CategorySection";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PromoBannerSection from "@/components/PromoBannerSection";
import ShopByBrandSection from "@/components/ShopByBrandSection";
import StoreConfidenceSection from "@/components/StoreConfidenceSection";
import TrioBannersSection from "@/components/TrioBannersSection";
import TrustHighlightsSection from "@/components/TrustHighlightsSection";
import {
  GREE_AC_SPOTLIGHT,
  KONKA_FRIDGE_SPOTLIGHT,
  KONKA_TV_SPOTLIGHT,
} from "@/lib/brand-spotlight-data";
import { CATEGORY_ITEMS } from "@/lib/category-data";
import { FOOTER_DATA } from "@/lib/footer-data";
import {
  FEATURED_PRODUCTS,
  PORTABLE_EQUIPMENT_PRODUCTS,
} from "@/lib/products-data";
import { KONKA_WASHER_BANNER } from "@/lib/promo-banner-data";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CategorySection items={CATEGORY_ITEMS} />
        <BrandLogosSection />
        <FeaturedProductsSection products={FEATURED_PRODUCTS} />
        <TrioBannersSection />
        <BrandSpotlightSection data={GREE_AC_SPOTLIGHT} />
        <BrandSpotlightSection data={KONKA_FRIDGE_SPOTLIGHT} />
        <PromoBannerSection data={KONKA_WASHER_BANNER} />
        <BrandSpotlightSection data={KONKA_TV_SPOTLIGHT} bannerPosition="right" />
        <FeaturedProductsSection
          id="portable-equipment"
          eyebrow="Compact & Travel-Ready"
          title="Portable Equipment"
          subtitle="Rechargeable coolers, handheld vacuums, power stations, and everyday carry appliances."
          viewAllHref="/products?category=portable-equipment"
          products={PORTABLE_EQUIPMENT_PRODUCTS}
        />
        <ShopByBrandSection />
        <TrustHighlightsSection />
        <StoreConfidenceSection />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
