import type { Metadata } from "next";
import { Suspense } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StoreLocatorView from "@/components/StoreLocatorView";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Visit Showroom & Store Locator | Electro-Mart",
  description:
    "Find official Electro-Mart showrooms, authorized dealers, and service centers across Bangladesh.",
};

function StoreLocatorFallback() {
  return (
    <div className="container mx-auto px-3 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto h-[540px] max-w-4xl animate-pulse rounded-2xl bg-zinc-100" />
    </div>
  );
}

export default function ShowroomsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<StoreLocatorFallback />}>
          <StoreLocatorView />
        </Suspense>
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
