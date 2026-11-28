import type { Metadata } from "next";

import CartView from "@/components/CartView";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "Shopping Cart | Electro-Mart",
  description:
    "Review items in your Electro-Mart cart, apply promo codes, calculate EMI, and proceed to checkout.",
};

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <CartView />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
