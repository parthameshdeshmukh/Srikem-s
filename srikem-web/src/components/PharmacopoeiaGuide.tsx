"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Globe2 } from "lucide-react";
import { pharmacopoeiaGuides } from "@/data/knowledge";
import { products } from "@/data/products";

export function PharmacopoeiaGuide() {
  const [activeCode, setActiveCode] = useState(pharmacopoeiaGuides[0].code);

  const activeGuide =
    pharmacopoeiaGuides.find((g) => g.code === activeCode) ??
    pharmacopoeiaGuides[0];

  const matchingProducts = useMemo(
    () => products.filter((p) => p.grades.includes(activeCode)),
    [activeCode]
  );

  return (
    <div className="space-y-8">
      {/* Grade Code Tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        {pharmacopoeiaGuides.map((guide) => {
          const active = guide.code === activeCode;
          return (
            <button
              key={guide.code}
              type="button"
              onClick={() => setActiveCode(guide.code)}
              className={`relative px-5 py-3 rounded-full text-sm font-mono font-semibold transition-colors cursor-pointer border ${
                active
                  ? "text-white border-srikem-navy"
                  : "bg-white text-srikem-navy border-border-hairline hover:border-srikem-blue hover:text-srikem-blue"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="grade-guide-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-srikem-navy"
                />
              )}
              <span className="relative z-10">{guide.code}</span>
            </button>
          );
        })}
      </div>

      {/* Explainer Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGuide.code}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-white border border-border-hairline overflow-hidden shadow-[0_24px_60px_rgba(6,22,38,0.06)] grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-srikem-blue-soft px-3.5 py-1 text-xs font-semibold text-srikem-blue">
                <BookOpen className="w-3.5 h-3.5" />
                {activeGuide.code} Standard
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Globe2 className="w-3.5 h-3.5" />
                {activeGuide.region}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-srikem-navy">
              {activeGuide.fullName}
            </h3>

            <p className="text-base leading-relaxed text-ink">
              {activeGuide.summary}
            </p>
            <p className="text-sm leading-relaxed text-muted border-l-2 border-srikem-gold pl-4">
              <strong className="text-srikem-navy">Why it matters:</strong>{" "}
              {activeGuide.whyItMatters}
            </p>
          </div>

          <div className="lg:col-span-5 bg-canvas p-8 sm:p-10 border-t lg:border-t-0 lg:border-l border-border-hairline flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-srikem-blue mb-4">
                Srikem APIs in {activeGuide.code} Grade ({matchingProducts.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {matchingProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="rounded-lg bg-white border border-border-hairline px-3 py-1.5 text-xs font-medium text-srikem-navy hover:border-srikem-blue hover:text-srikem-blue transition-colors"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={`/products?grade=${encodeURIComponent(activeGuide.code)}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
            >
              <span>View all {activeGuide.code} products in catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
