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
  LayoutGrid,
  List,
  Pill,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  X,
} from "lucide-react";
import {
  products,
  productCategories,
  allGrades,
  type PharmacopoeiaGrade,
  type Product,
} from "@/data/products";
import { categoryDescriptions, pharmacopoeiaGuides } from "@/data/knowledge";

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
  compact?: boolean;
  limit?: number;
}

export function ProductCatalog({ compact = false, limit }: ProductCatalogProps) {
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
  const [view, setView] = useState<"studio" | "grid">(compact ? "grid" : "studio");
  const [activeProduct, setActiveProduct] = useState<Product>(products[0]);
  const [mobileDrawer, setMobileDrawer] = useState<Product | null>(null);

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
        p.category.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesGrade =
        selectedGrade === "All" || p.grades.includes(selectedGrade);
      return matchesQuery && matchesCategory && matchesGrade;
    });
    return limit ? list.slice(0, limit) : list;
  }, [query, selectedCategory, selectedGrade, limit]);

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((p) => p.slug === activeProduct.slug)) {
      setActiveProduct(filtered[0]);
    }
  }, [filtered, activeProduct.slug]);

  const activeGradeInfo =
    selectedGrade !== "All"
      ? pharmacopoeiaGuides.find((g) => g.code === selectedGrade)
      : null;

  const renderDossierContent = (product: Product) => {
    const meta = categoryMeta[product.category] ?? categoryMeta["Specialty API"];
    const Icon = meta.icon;
    const catInfo = categoryDescriptions[product.category];

    return (
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-2xl ${meta.softBg} ${meta.text}`}
            >
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                API Dossier
              </span>
              <p className={`text-xs font-semibold ${meta.text}`}>
                {product.category}
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-srikem-navy text-srikem-gold">
            cGMP · ICH Q7
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-srikem-navy tracking-tight leading-tight">
            {product.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
          {catInfo && (
            <p className="mt-3 text-xs leading-relaxed text-ink/80 bg-canvas rounded-2xl p-4">
              <strong className="text-srikem-blue">Therapeutic Role:</strong>{" "}
              {catInfo.shortDesc} {catInfo.plainExample}
            </p>
          )}
        </div>

        {/* Pharmacopoeia Grade Badges */}
        <div className="space-y-2.5 pt-2 border-t border-border-hairline">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Available Specifications
          </p>
          <div className="space-y-2">
            {product.grades.map((code) => {
              const guide = pharmacopoeiaGuides.find((g) => g.code === code);
              return (
                <div
                  key={code}
                  className="flex items-center justify-between gap-3 rounded-xl bg-canvas px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-srikem-blue bg-white px-2 py-0.5 rounded-md border border-border-hairline">
                      {code}
                    </span>
                    <span className="text-xs font-medium text-ink truncate">
                      {guide?.fullName}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted shrink-0 hidden sm:inline">
                    {guide?.region.split(" &")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Origin & Quality */}
        <div className="flex items-center gap-3 rounded-2xl bg-srikem-blue-soft/60 px-4 py-3 text-xs text-srikem-navy">
          <ShieldCheck className="w-4 h-4 text-srikem-blue shrink-0" />
          <span>Manufactured at MIDC Taloja, Navi Mumbai · India</span>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-2">
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}#enquiry`}
            className="group inline-flex items-center justify-center gap-2 w-full rounded-full bg-srikem-blue text-white px-5 py-3.5 text-sm font-semibold hover:bg-srikem-navy transition-colors"
          >
            <span>Request Quote / Docs</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className="group inline-flex items-center justify-center gap-2 w-full rounded-full border border-border-hairline text-srikem-navy px-5 py-3 text-sm font-medium hover:border-srikem-navy transition-colors"
          >
            <span>Open Full Specification Page</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-7">
      {/* Floating Filter Toolbar */}
      <div className="rounded-3xl bg-white border border-border-hairline p-5 sm:p-6 shadow-[0_14px_45px_rgba(6,22,38,0.04)] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search API name, grade (BP, EP, USP) or category..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-canvas border border-border-hairline text-sm text-ink placeholder:text-muted/80 focus:outline-none focus:border-srikem-blue focus:bg-white transition-all"
              aria-label="Search API products"
            />
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="text-xs text-muted tabular-nums">
              <strong className="text-srikem-navy">{filtered.length}</strong>{" "}
              matching APIs
            </span>

            {!compact && (
              <div className="flex items-center rounded-full border border-border-hairline bg-canvas p-1">
                <button
                  type="button"
                  onClick={() => setView("studio")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    view === "studio"
                      ? "bg-srikem-navy text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Explorer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    view === "grid"
                      ? "bg-srikem-navy text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
              </div>
            )}
          </div>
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
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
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
        {!compact && (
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
        )}
      </div>

      {/* Results */}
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
        <AnimatePresence mode="wait">
          {view === "studio" ? (
            /* SIGNATURE MASTER-DETAIL API EXPLORER */
            <motion.div
              key="studio-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
            >
              {/* Left Selectable Product List */}
              <div className="lg:col-span-7 space-y-2.5">
                {filtered.map((product) => {
                  const selected = product.slug === activeProduct.slug;
                  const meta =
                    categoryMeta[product.category] ?? categoryMeta["Specialty API"];
                  const Icon = meta.icon;

                  return (
                    <button
                      key={product.slug}
                      type="button"
                      onClick={() => {
                        setActiveProduct(product);
                        if (window.innerWidth < 1024) {
                          setMobileDrawer(product);
                        }
                      }}
                      onMouseEnter={() => setActiveProduct(product)}
                      className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                        selected
                          ? "bg-srikem-navy text-white border-srikem-navy shadow-[0_14px_34px_rgba(6,22,38,0.16)]"
                          : "bg-white text-ink border-border-hairline hover:border-srikem-blue/40 hover:bg-srikem-blue-soft/25"
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            selected
                              ? "bg-srikem-gold/20 text-srikem-gold"
                              : `${meta.softBg} ${meta.text}`
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`font-display text-base sm:text-lg font-semibold truncate ${
                              selected ? "text-white" : "text-srikem-navy"
                            }`}
                          >
                            {product.name}
                          </p>
                          <p
                            className={`text-xs truncate mt-0.5 ${
                              selected ? "text-slate-300" : "text-muted"
                            }`}
                          >
                            {product.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="hidden sm:flex flex-wrap gap-1 justify-end">
                          {product.grades.map((g) => (
                            <span
                              key={g}
                              className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                selected
                                  ? "bg-white/12 text-srikem-gold"
                                  : "bg-canvas text-srikem-navy"
                              }`}
                            >
                              {g}
                            </span>
                          ))}
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform ${
                            selected
                              ? "text-srikem-gold translate-x-0.5"
                              : "text-muted/60"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Sticky Live Spec Dossier (Desktop) */}
              <div className="hidden lg:block lg:col-span-5 sticky top-28">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-3xl bg-white border border-border-hairline p-8 shadow-[0_24px_65px_rgba(6,22,38,0.08)]"
                  >
                    {renderDossierContent(activeProduct)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            /* ELEVATED MONOGRAPH CARDS VIEW */
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((product) => {
                const meta =
                  categoryMeta[product.category] ?? categoryMeta["Specialty API"];
                const Icon = meta.icon;

                return (
                  <article
                    key={product.slug}
                    className="group rounded-3xl bg-white border border-border-hairline overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_rgba(6,22,38,0.09)]"
                  >
                    {/* Subtle Accent Top Header */}
                    <div className="bg-canvas bg-lab-dots px-7 pt-6 pb-5 border-b border-border-hairline/70 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ${meta.softBg} ${meta.text}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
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
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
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

                      <div className="pt-4 border-t border-border-hairline flex items-center justify-between">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-srikem-navy hover:text-srikem-blue transition-colors"
                        >
                          <span>Full Dossier</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                          href={`/contact?product=${encodeURIComponent(
                            product.name
                          )}#enquiry`}
                          className="inline-flex items-center gap-1 rounded-full bg-srikem-navy text-white px-3.5 py-1.5 text-[11px] font-semibold hover:bg-srikem-blue transition-colors"
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Mobile Slide-Over Dossier */}
      <AnimatePresence>
        {mobileDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawer(null)}
              className="fixed inset-0 bg-[#05121F]/65 backdrop-blur-sm z-[80] lg:hidden"
            />
            <motion.aside
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl bg-white z-[90] p-6 overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => setMobileDrawer(null)}
                  className="p-2 rounded-full bg-canvas text-srikem-navy cursor-pointer"
                  aria-label="Close product dossier"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderDossierContent(mobileDrawer)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
