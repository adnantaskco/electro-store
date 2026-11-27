export interface HeroBannerSlide {
  id: string;
  imageUrl: string;
  alt: string;
  href: string;
}

/**
 * Default hero carousel slides.
 * Pass dynamic slides from a Server Component / API / CMS into <HeroSection slides={...} />.
 */
export const HERO_SLIDES: HeroBannerSlide[] = [
  {
    id: "oled-cinema-showroom",
    imageUrl: "https://i.pinimg.com/1200x/f0/f9/e4/f0f9e45724771f16745ad3f6f640d3ce.jpg",
    alt: "Flagship 4K OLED Cinema TV in Electro-Mart showroom",
    href: "#televisions",
  },
  {
    id: "flagship-phone-audio",
    imageUrl: "https://i.pinimg.com/736x/03/db/96/03db96fc48e249af2a98d2909886075b.jpg",
    alt: "Flagship Titanium Smartphone and Spatial ANC Headphones",
    href: "#smartphones",
  },
  {
    id: "creator-studio-laptop",
    imageUrl: "https://i.pinimg.com/1200x/14/20/d0/1420d06ae8f125bc064f96f19d3795ed.jpg",
    alt: "Creator Pro Ultrabook and Smart Studio Speaker",
    href: "#laptops",
  },
];
