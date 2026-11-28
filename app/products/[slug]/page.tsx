import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductDetailView from "@/components/ProductDetailView";
import { ALL_CATALOG_PRODUCTS } from "@/lib/catalog-data";
import { FOOTER_DATA } from "@/lib/footer-data";
import {
  buildProductDetailData,
  getCatalogProductBySlug,
  getRelatedCatalogProducts,
} from "@/lib/product-detail-data";

export function generateStaticParams() {
  return ALL_CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Electro-Mart",
    };
  }

  return {
    title: `${product.name} | Electro-Mart`,
    description: `Shop ${product.name} (${product.sku}) with official Electro-Mart warranty and 0% EMI.`,
  };
}

function ProductDetailFallback() {
  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 lg:px-8">
      <div className="h-6 w-64 animate-pulse rounded-full bg-zinc-100" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="aspect-square animate-pulse rounded-3xl bg-zinc-100 lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <div className="h-8 w-3/4 animate-pulse rounded-xl bg-zinc-100" />
          <div className="h-28 animate-pulse rounded-2xl bg-zinc-100" />
          <div className="h-12 w-72 animate-pulse rounded-full bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const detail = buildProductDetailData(product);
  const relatedProducts = getRelatedCatalogProducts(product, 4);

  return (
    <ProductDetailView
      product={product}
      detail={detail}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<ProductDetailFallback />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </main>
      <Footer data={FOOTER_DATA} />
    </div>
  );
}
