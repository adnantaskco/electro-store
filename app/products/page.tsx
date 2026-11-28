import type { Metadata } from "next";
import { Suspense } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductsCatalogView from "@/components/ProductsCatalogView";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "All Products & Filters | Electro-Mart",
  description:
    "Explore and filter Electro-Mart Smart TVs, Inverter ACs, Refrigerators, Washing Machines, and Portable Equipment.",
};

function ProductsCatalogFallback() {
  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 lg:px-8">
      <div className="h-28 animate-pulse rounded-3xl bg-zinc-100" />
      <div className="mt-8 flex flex-col gap-6 lg:flex-row">
        <div className="hidden h-96 w-[270px] shrink-0 animate-pulse rounded-2xl bg-zinc-100 lg:block" />
        <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-72 animate-pulse rounded-2xl bg-zinc-100 sm:rounded-3xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<ProductsCatalogFallback />}>
          <ProductsCatalogView />
        </Suspense>
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
