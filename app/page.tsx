import BrandSpotlightSection from "@/components/BrandSpotlightSection";
import CategorySection from "@/components/CategorySection";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import {
  GREE_AC_SPOTLIGHT,
  KONKA_TV_SPOTLIGHT,
} from "@/lib/brand-spotlight-data";
import { CATEGORY_ITEMS } from "@/lib/category-data";
import { FOOTER_DATA } from "@/lib/footer-data";
import { FEATURED_PRODUCTS } from "@/lib/products-data";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CategorySection items={CATEGORY_ITEMS} />
        <FeaturedProductsSection products={FEATURED_PRODUCTS} />
        <BrandSpotlightSection data={GREE_AC_SPOTLIGHT} />
        <BrandSpotlightSection data={KONKA_TV_SPOTLIGHT} bannerPosition="right" />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
