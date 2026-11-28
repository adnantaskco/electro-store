import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SpecialOffersView from "@/components/SpecialOffersView";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Special Offers & BOGO Bundles | Electro-Mart",
  description:
    "Explore Buy-1-Get-1 deals, combo packages, promo coupon codes, and instant showroom discounts at Electro-Mart.",
};

export default function SpecialOffersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <SpecialOffersView />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
