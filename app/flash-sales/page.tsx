import type { Metadata } from "next";

import FlashSalesView from "@/components/FlashSalesView";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Flash Sales | Electro-Mart",
  description:
    "Shop time-limited Flash Sales on GREE Inverter ACs, KONKA 4K QLED TVs, refrigerators, and kitchen appliances at Electro-Mart.",
};

export default function FlashSalesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <FlashSalesView />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
