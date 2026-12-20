import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Layers, Pill } from "lucide-react";
import { PharmacopoeiaGuide } from "@/components/PharmacopoeiaGuide";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Reveal } from "@/components/Reveal";
import { homeFaqs, pharmaGlossary } from "@/data/knowledge";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "API & Pharmacopoeia Guide | BP, EP, IP, USP, JP & INH Explained",
  description:
    "Easy-to-understand guide to Active Pharmaceutical Ingredients (APIs), BP/EP/IP/USP/JP/INH pharmacopoeia grades, cGMP, ICH Q7, and how medicines begin at Srikem Laboratories.",
  alternates: {
    canonical: "/learn",
  },
};

export default function LearnPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative bg-srikem-navy text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full bg-srikem-blue/25 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
                Knowledge &amp; Standards Hub
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight">
              Pharmaceutical APIs, explained{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                simply.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Whether you are evaluating a supplier, studying pharmaceutical
              manufacturing, or exploring our product grades—this plain-English
              guide breaks down how APIs work and what global quality standards
              mean.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Explainer: How an API Becomes a Medicine */}
      <section className="bg-surface py-20 lg:py-24 border-b border-border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              API Fundamentals
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              How everyday medicines begin with an API.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <Reveal className="rounded-3xl bg-canvas p-8 border border-border-hairline space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-srikem-blue text-white">
                <FlaskConical className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-srikem-blue">
                Step 01 · Active Ingredient
              </p>
              <h3 className="font-display text-xl font-semibold text-srikem-navy">
                API (Srikem’s Core Focus)
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                The active chemical molecule that produces the actual medical
                benefit—for example, Clotrimazole for antifungal therapy or
                Tretinoin for dermatology.
              </p>
            </Reveal>

            <Reveal delay={80} className="rounded-3xl bg-canvas p-8 border border-border-hairline space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-srikem-gold text-srikem-navy">
                <Layers className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-srikem-blue">
                Step 02 · Functional Carrier
              </p>
              <h3 className="font-display text-xl font-semibold text-srikem-navy">
                Excipient
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Supporting non-active ingredients (such as Sodium Stearyl
                Fumarate lubricant) that keep medicines stable, easy to
                manufacture, and consistently dosed.
              </p>
            </Reveal>

            <Reveal delay={160} className="rounded-3xl bg-srikem-navy text-white p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-srikem-gold">
                <Pill className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-srikem-gold">
                Step 03 · Formulation Partner
              </p>
              <h3 className="font-display text-xl font-semibold">
                Finished Medicine
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Pharmaceutical companies combine verified APIs and excipients
                into patient-ready tablets, capsules, creams, gels, and
                solutions distributed globally.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Pharmacopoeia Guide */}
      <section id="pharmacopoeia" className="bg-canvas py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-srikem-blue">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Standards Explorer
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Understand every Pharmacopoeia grade we supply.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Select a standard below to see what it stands for, where it is
              used, and which Srikem APIs are manufactured to that specification.
            </p>
          </Reveal>

          <PharmacopoeiaGuide />
        </div>
      </section>

      {/* Molecule-to-Supply Process */}
      <section className="relative bg-srikem-navy text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-gold">
              How It Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              From lab concept to global API supply.
            </h2>
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      {/* Plain-English Pharma Glossary */}
      <section id="glossary" className="bg-surface py-20 lg:py-28 border-b border-border-hairline scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              Industry Glossary
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Key pharmaceutical terms in plain English.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pharmaGlossary.map((entry, idx) => (
              <Reveal key={entry.term} delay={idx * 50}>
                <article className="h-full rounded-2xl bg-canvas border border-border-hairline p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <span className="inline-block font-mono text-xs font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-srikem-navy text-srikem-gold">
                      {entry.term}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-srikem-navy">
                      {entry.fullForm}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {entry.plainExplanation}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-ink pt-4 border-t border-border-hairline">
                    <strong className="text-srikem-blue">At Srikem:</strong>{" "}
                    {entry.srikemContext}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-10">
          <Reveal className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Quick answers for buyers, partners &amp; visitors.
            </h2>
          </Reveal>

          <FaqAccordion items={homeFaqs} />

          <div className="pt-4 text-center">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-srikem-blue text-white px-7 py-3.5 text-sm font-semibold hover:bg-srikem-navy transition-colors"
            >
              <span>Browse All {products.length} API Products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
