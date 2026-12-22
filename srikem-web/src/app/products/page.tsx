import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { allGrades, products } from "@/data/products";

export const metadata: Metadata = {
  title: "API Products | BP, EP, IP, USP, JP & INH",
  description: `Explore Srikem Laboratories' portfolio of ${products.length} Active Pharmaceutical Ingredients (APIs) manufactured in Mumbai, India in BP, EP, IP, USP, JP, and INH specifications.`,
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-srikem-primary text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-20 right-[-5%] h-[360px] w-[360px] rounded-full bg-srikem-blue/25 blur-[110px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
                  API Product Catalogue
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight">
                Precision{" "}
                <span className="font-editorial italic font-normal text-srikem-gold">
                  pharmaceutical
                </span>{" "}
                ingredients &amp; specifications.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Search and filter our complete portfolio by therapeutic category
                or pharmacopoeia grade. Click any product to view full
                specifications, learn what each grade means, or request a quote.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
              <div className="flex flex-wrap gap-2">
                {allGrades.map((grade) => (
                  <span
                    key={grade}
                    className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-slate-200"
                  >
                    {grade}
                  </span>
                ))}
              </div>
              <a
                href="/downloads/srikem-api-product-list.pdf"
                download="Srikem-Laboratories-API-Product-List.pdf"
                className="group inline-flex items-center gap-2 rounded-full bg-srikem-gold text-srikem-navy px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-white transition-colors shadow-[0_8px_24px_rgba(245,172,32,0.2)]"
              >
                <Download className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
                <span>Download Product List (PDF)</span>
              </a>
              <Link
                href="/learn#pharmacopoeia"
                className="text-xs text-slate-300 hover:text-srikem-gold underline underline-offset-4 transition-colors"
              >
                New to BP / EP / USP grades? Read the guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white border border-border-hairline p-10 text-sm text-muted">
                Loading product catalogue…
              </div>
            }
          >
            <ProductCatalog />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
