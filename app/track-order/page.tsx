import type { Metadata } from "next";
import { Suspense } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TrackOrderView from "@/components/TrackOrderView";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Track Order | Electro-Mart",
  description:
    "Track your Electro-Mart appliance order status, live dispatch updates, courier hub movements, and delivery ETA.",
};

function TrackOrderFallback() {
  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="h-12 w-56 animate-pulse rounded-xl bg-zinc-100" />
      <div className="mt-6 h-44 animate-pulse rounded-3xl bg-zinc-100" />
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="h-36 animate-pulse rounded-3xl bg-zinc-100" />
        <div className="h-36 animate-pulse rounded-3xl bg-zinc-100" />
        <div className="h-36 animate-pulse rounded-3xl bg-zinc-100" />
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<TrackOrderFallback />}>
          <TrackOrderView />
        </Suspense>
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
