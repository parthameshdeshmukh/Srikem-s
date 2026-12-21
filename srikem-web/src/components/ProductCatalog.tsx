"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Layers,
  Pill,
  Search,
  ShieldAlert,
  ShieldPlus,
  Sparkles,
} from "lucide-react";
import {
  products,
  productCategories,
  allGrades,
  type PharmacopoeiaGrade,
} from "@/data/products";
import { pharmacopoeiaGuides } from "@/data/knowledge";

const categoryMeta: Record<
  string,
  { accent: string; softBg: string; text: string; icon: typeof Layers }
> = {
  Antifungal: {
    accent: "bg-sky-600",
    softBg: "bg-sky-50",
    text: "text-sky-700",
    icon: ShieldPlus,
  },
  Antihistamine: {
    accent: "bg-srikem-blue",
    softBg: "bg-srikem-blue-soft",
    text: "text-srikem-blue",
    icon: Pill,
  },
  Antiviral: {
    accent: "bg-rose-600",
    softBg: "bg-rose-50",
    text: "text-rose-700",
    icon: ShieldAlert,
  },
  Dermatology: {
    accent: "bg-amber-500",
    softBg: "bg-amber-50",
    text: "text-amber-700",
    icon: Sparkles,
  },
  Analgesic: {
    accent: "bg-indigo-600",
    softBg: "bg-indigo-50",
    text: "text-indigo-700",
    icon: Activity,
  },
  Excipient: {
    accent: "bg-teal-600",
    softBg: "bg-teal-50",
    text: "text-teal-700",
    icon: Layers,
  },
  "Specialty API": {
    accent: "bg-slate-700",
    softBg: "bg-slate-100",
    text: "text-slate-700",
    icon: FlaskConical,
  },
};

interface ProductCatalogProps {
  limit?: number;
}

export function ProductCatalog({ limit }: ProductCatalogProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";
  const initialGrade =
    (searchParams.get("grade") as PharmacopoeiaGrade | "All") ?? "All";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    productCategories.includes(initialCategory as (typeof productCategories)[number])
      ? initialCategory
      : "All"
  );
  const [selectedGrade, setSelectedGrade] = useState<PharmacopoeiaGrade | "All">(
    initialGrade === "All" || allGrades.includes(initialGrade as PharmacopoeiaGrade)
      ? initialGrade
      : "All"
  );

  useEffect(() => {
    const catParam = searchParams.get("category");
    const gradeParam = searchParams.get("grade");
    if (
      catParam &&
      productCategories.includes(catParam as (typeof productCategories)[number])
    ) {
      setSelectedCategory(catParam);
    }
    if (gradeParam && allGrades.includes(gradeParam as PharmacopoeiaGrade)) {
      setSelectedGrade(gradeParam as PharmacopoeiaGrade);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.gradeLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesGrade =
        selectedGrade === "All" || p.grades.includes(selectedGrade);
      return matchesQuery && matchesCategory && matchesGrade;
    });
    return limit ? list.slice(0, limit) : list;
  }, [query, selectedCategory, selectedGrade, limit]);

  const activeGradeInfo =
    selectedGrade !== "All"
      ? pharmacopoeiaGuides.find((g) => g.code === selectedGrade)
      : null;

  return (
    <div className="space-y-8">
      {/* Clean Filter Toolbar */}
      <div className="rounded-3xl bg-white border border-border-hairline p-5 sm:p-6 shadow-[0_14px_45px_rgba(6,22,38,0.04)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="product-search"
              name="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search API name, grade (BP, EP, USP) or use..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-canvas border border-border-hairline text-sm text-ink placeholder:text-muted/80 focus:outline-none focus:border-srikem-blue focus:bg-white transition-all"
              aria-label="Search API products"
            />
          </div>

          <span className="text-xs text-muted tabular-nums shrink-0">
            Showing{" "}
            <strong className="text-srikem-navy">{filtered.length}</strong> of{" "}
            {products.length} APIs
          </span>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-hairline">
          {productCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  active
                    ? "bg-srikem-navy text-white shadow-sm"
                    : "bg-canvas text-ink hover:bg-srikem-blue-soft hover:text-srikem-blue"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Pharmacopoeia Filter Row */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted uppercase tracking-[0.14em] font-semibold mr-1">
              Grade:
            </span>
            {(["All", ...allGrades] as const).map((grade) => {
              const active = selectedGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-3.5 py-1.5 rounded-full font-mono border transition-all cursor-pointer ${
                    active
                      ? "bg-srikem-blue text-white border-srikem-blue"
                      : "bg-white text-ink border-border-hairline hover:border-srikem-blue"
                  }`}
                >
                  {grade}
                </button>
              );
            })}
            <Link
              href="/learn#pharmacopoeia"
              className="ml-auto text-[11px] font-semibold text-srikem-blue hover:text-srikem-navy underline underline-offset-4"
            >
              Learn what grades mean →
            </Link>
          </div>

          <AnimatePresence>
            {activeGradeInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="rounded-2xl bg-srikem-blue-soft/65 border border-srikem-blue/15 px-4 py-3 text-xs text-ink flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p>
                    <strong className="text-srikem-blue">
                      {activeGradeInfo.code} — {activeGradeInfo.fullName}:
                    </strong>{" "}
                    {activeGradeInfo.summary}
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-srikem-navy shrink-0">
                    {activeGradeInfo.region}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Monograph Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-border-hairline p-14 text-center space-y-3">
          <p className="font-display text-xl text-srikem-navy font-semibold">
            No matching API products found.
          </p>
          <p className="text-sm text-muted max-w-md mx-auto">
            Try clearing your filters or reach out to our sales team for custom
            molecule manufacturing enquiries.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
              setSelectedGrade("All");
            }}
            className="mt-3 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] bg-srikem-blue text-white hover:bg-srikem-navy transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, idx) => {
              const meta =
                categoryMeta[product.category] ?? categoryMeta["Specialty API"];
              const Icon = meta.icon;

              return (
                <motion.article
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.025, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative rounded-3xl bg-white border border-border-hairline overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-srikem-blue/30 hover:shadow-[0_26px_55px_rgba(6,22,38,0.1)]"
                >
                  {/* Animated gold top bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-srikem-blue via-srikem-gold to-srikem-gold origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 z-10"
                  />

                  {/* Subtle Blueprint Header */}
                  <div className="bg-canvas bg-lab-dots px-7 pt-6 pb-5 border-b border-border-hairline/70 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ${meta.softBg} ${meta.text}`}
                    >
                      <Icon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-6" />
                      {product.category}
                    </span>
                    <span className={`h-2 w-2 rounded-full ${meta.accent}`} />
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-srikem-navy tracking-tight group-hover:text-srikem-blue transition-colors">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted line-clamp-3">
                        {product.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {product.grades.map((g) => (
                          <span
                            key={g}
                            className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-srikem-blue-soft/80 text-srikem-blue"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border-hairline flex items-center justify-between gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-srikem-navy hover:text-srikem-blue transition-colors"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                      <Link
                        href={`/contact?product=${encodeURIComponent(
                          product.name
                        )}#enquiry`}
                        className="inline-flex items-center gap-1 rounded-full bg-srikem-navy text-white px-4 py-1.5 text-[11px] font-semibold hover:bg-srikem-blue transition-colors"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
