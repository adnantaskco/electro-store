import type { Metadata } from "next";
import { Suspense } from "react";

import CheckoutView from "@/components/CheckoutView";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Checkout | Electro-Mart",
  description:
    "Complete your Electro-Mart order with Cash on Delivery, bKash/Nagad, Card, or 0% EMI.",
};

function CheckoutFallback() {
  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 lg:px-8">
      <div className="h-10 w-48 animate-pulse rounded-xl bg-zinc-100" />
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-3xl bg-zinc-100 lg:col-span-7" />
        <div className="h-80 animate-pulse rounded-3xl bg-zinc-100 lg:col-span-5" />
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<CheckoutFallback />}>
          <CheckoutView />
        </Suspense>
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
