import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, FlaskConical, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[78vh] pt-28 pb-20 bg-srikem-primary text-white relative overflow-hidden flex items-center">
      <div
        className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-4xl w-full px-6 lg:px-10 text-center space-y-8">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-srikem-gold" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-srikem-gold">
            Error 404 · Page Not Found
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.04]">
            This page isn’t in our{" "}
            <span className="font-editorial italic font-normal text-srikem-gold">
              formulation.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            The link you followed may have moved or no longer exists. Jump back
            to our API catalogue, knowledge hub, or get in touch directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-srikem-gold text-srikem-navy px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] text-white px-7 py-3.5 text-sm font-medium hover:bg-white hover:text-srikem-navy transition-colors"
          >
            <span>Explore API Products</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="pt-8 border-t border-white/10 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <Link
            href="/products"
            className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:border-srikem-gold/50 transition-colors group"
          >
            <FlaskConical className="w-4 h-4 text-srikem-gold mb-2.5" />
            <p className="font-display text-sm font-semibold text-white group-hover:text-srikem-gold transition-colors">
              Product Catalogue
            </p>
            <p className="text-xs text-slate-400 mt-1">
              25 APIs across BP, EP, IP, USP, JP &amp; INH
            </p>
          </Link>
          <Link
            href="/learn"
            className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:border-srikem-gold/50 transition-colors group"
          >
            <BookOpen className="w-4 h-4 text-srikem-gold mb-2.5" />
            <p className="font-display text-sm font-semibold text-white group-hover:text-srikem-gold transition-colors">
              Knowledge Hub
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Standards, glossary &amp; FAQs
            </p>
          </Link>
          <Link
            href="/contact#enquiry"
            className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:border-srikem-gold/50 transition-colors group"
          >
            <Mail className="w-4 h-4 text-srikem-gold mb-2.5" />
            <p className="font-display text-sm font-semibold text-white group-hover:text-srikem-gold transition-colors">
              Business Enquiry
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Speak directly with our sales desk
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
