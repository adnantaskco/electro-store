import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WishlistView from "@/components/WishlistView";
import { FOOTER_DATA } from "@/lib/footer-data";

export const metadata: Metadata = {
  title: "My Wishlist | Electro-Mart",
  description:
    "View and manage your saved Electro-Mart electronics, Smart TVs, ACs, and portable equipment.",
};

export default function WishlistPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <WishlistView />
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
