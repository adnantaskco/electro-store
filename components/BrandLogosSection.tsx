import Link from "next/link";

export interface BrandLogoItem {
  id: "gree" | "konka" | "haiko";
  name: string;
  href: string;
  ariaLabel: string;
}

const BRAND_LOGOS: BrandLogoItem[] = [
  {
    id: "gree",
    name: "GREE",
    href: "/products?brand=GREE",
    ariaLabel: "Shop all GREE products",
  },
  {
    id: "konka",
    name: "KONKA",
    href: "/products?brand=KONKA",
    ariaLabel: "Shop all KONKA products",
  },
  {
    id: "haiko",
    name: "HAIKO",
    href: "/products?brand=Haiko",
    ariaLabel: "Shop all HAIKO products",
  },
];

function BrandSvgMark({ id }: { id: BrandLogoItem["id"] }) {
  switch (id) {
    case "gree":
      return (
        <svg
          viewBox="0 0 210 50"
          className="h-6 w-auto sm:h-8 md:h-9"
          aria-hidden="true"
        >
          {/* GREE swirl circle */}
          <path
            d="M27 7a18 18 0 0 0-17.2 12.8h17.8l-2.6 5.4H9.1A18 18 0 0 0 27 43a18 18 0 0 0 11.7-4.3l-8.4-12.1H23l6.2-5.4h14.4A18 18 0 0 0 27 7Z"
            fill="#0b55a6"
          />
          <path
            d="M11.2 25.2c1.2 8.2 8.3 14.5 16.8 14.5 3.6 0 7-1.1 9.8-3.1l-6.8-9.7-19.8-1.7Z"
            fill="#f25623"
          />
          {/* Bold italic GREE wordmark */}
          <text
            x="54"
            y="36"
            fill="#0b55a6"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="31"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
          >
            GREE
          </text>
        </svg>
      );
    case "konka":
      return (
        <svg
          viewBox="0 0 210 50"
          className="h-6 w-auto sm:h-8 md:h-9"
          aria-hidden="true"
        >
          <text
            x="105"
            y="36"
            textAnchor="middle"
            fill="#e62b25"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="33"
            fontWeight="800"
            letterSpacing="4"
          >
            KONKA
          </text>
        </svg>
      );
    case "haiko":
      return (
        <svg
          viewBox="0 0 210 50"
          className="h-6 w-auto sm:h-8 md:h-9"
          aria-hidden="true"
        >
          <text
            x="16"
            y="36"
            fill="#009e49"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="33"
            fontWeight="900"
            letterSpacing="0.5"
          >
            HAIK
          </text>
          {/* Green O ring with red dot */}
          <circle cx="159" cy="24" r="14.5" fill="#009e49" />
          <circle cx="159" cy="24" r="7.2" fill="#e62b25" />
        </svg>
      );
  }
}

export default function BrandLogosSection() {
  return (
    <section
      aria-label="Official Brands"
      className="container mx-auto bg-white px-3 pt-4 pb-2 sm:px-6 sm:pt-6 sm:pb-4 lg:px-8"
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {BRAND_LOGOS.map((brand) => (
          <Link
            key={brand.id}
            href={brand.href}
            aria-label={brand.ariaLabel}
            className="group flex h-14 items-center justify-center rounded-xl border border-zinc-200/80 bg-white px-3 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md sm:h-20 sm:rounded-2xl sm:px-6"
          >
            <div className="transition-transform duration-200 group-hover:scale-105">
              <BrandSvgMark id={brand.id} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
