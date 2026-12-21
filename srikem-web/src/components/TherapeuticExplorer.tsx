"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Layers,
  Pill,
  ShieldAlert,
  ShieldPlus,
  Sparkles,
} from "lucide-react";
import { products, productCategories } from "@/data/products";
import { categoryDescriptions } from "@/data/knowledge";

const categories = productCategories.filter((c) => c !== "All");

const categoryIcons: Record<string, typeof Layers> = {
  Antifungal: ShieldPlus,
  Antihistamine: Pill,
  Antiviral: ShieldAlert,
  Dermatology: Sparkles,
  Analgesic: Activity,
  Excipient: Layers,
  "Specialty API": FlaskConical,
};

export function TherapeuticExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof products> = {};
    for (const c of categories) {
      map[c] = products.filter((p) => p.category === c);
    }
    return map;
  }, []);

  const currentItems = grouped[activeCategory] ?? [];
  const currentMeta = categoryDescriptions[activeCategory];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Clean Category Selector Grid (last odd card spans full row for symmetry) */}
      <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
        {categories.map((cat, idx) => {
          const active = cat === activeCategory;
          const Icon = categoryIcons[cat] ?? Layers;
          const isOrphanLast =
            categories.length % 2 === 1 && idx === categories.length - 1;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              onMouseEnter={() => setActiveCategory(cat)}
              className={`relative text-left p-5 rounded-2xl transition-all duration-300 cursor-pointer border ${
                isOrphanLast ? "col-span-2 flex items-center gap-4" : ""
              } ${
                active
                  ? "bg-srikem-navy text-white border-srikem-navy shadow-[0_18px_40px_rgba(6,22,38,0.18)] -translate-y-0.5"
                  : "bg-white text-ink border-border-hairline hover:border-srikem-blue/40 hover:shadow-md"
              }`}
            >
              <div
                className={`${
                  isOrphanLast ? "shrink-0" : "mb-4"
                } inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-srikem-gold/20 text-srikem-gold"
                    : "bg-srikem-blue-soft text-srikem-blue"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-sm sm:text-base font-semibold leading-snug">
                  {cat}
                </p>
                <p
                  className={`text-[11px] mt-1 transition-colors ${
                    active ? "text-slate-300" : "text-muted"
                  }`}
                >
                  Explore segment
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Category Detail Panel */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-white border border-border-hairline p-8 sm:p-10 shadow-[0_24px_60px_rgba(6,22,38,0.06)] space-y-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border-hairline">
              <div className="space-y-2 max-w-lg">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-srikem-blue">
                  Therapeutic Segment
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-srikem-navy">
                  {activeCategory}
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {currentMeta?.shortDesc}{" "}
                  <span className="text-ink/80">{currentMeta?.plainExample}</span>
                </p>
              </div>
              <Link
                href={`/products?category=${encodeURIComponent(activeCategory)}`}
                className="group inline-flex items-center gap-1.5 rounded-full bg-srikem-blue-soft text-srikem-blue px-4 py-2 text-xs font-semibold hover:bg-srikem-blue hover:text-white transition-colors shrink-0 self-start"
              >
                <span>Filter in Catalogue</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentItems.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl bg-canvas px-4 py-3.5 transition-all hover:bg-srikem-blue-soft/70"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-srikem-navy truncate group-hover:text-srikem-blue transition-colors">
                      {item.name}
                    </p>
                    <p className="font-mono text-[11px] text-muted mt-0.5 truncate">
                      {item.grades.join(" · ")}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-srikem-blue group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
