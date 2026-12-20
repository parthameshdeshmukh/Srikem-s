import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Globe2,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import { getFeaturedProducts, products } from "@/data/products";
import { homeFaqs } from "@/data/knowledge";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { TherapeuticExplorer } from "@/components/TherapeuticExplorer";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CapabilitiesShowcase } from "@/components/CapabilitiesShowcase";
import { PharmacopoeiaGuide } from "@/components/PharmacopoeiaGuide";
import { DeferredGlobalNetwork } from "@/components/DeferredGlobalNetwork";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1. PARALLAX CINEMATIC HERO */}
      <HeroSection />

      {/* 2. INFINITE VERIFIED HIGHLIGHTS MARQUEE */}
      <MarqueeStrip />

      {/* 3. LEADERSHIP & PURPOSE — Non-repeating editorial story */}
      <section className="relative bg-surface overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-blue">
                  Our Heritage &amp; Promise
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold leading-[1.08] tracking-tight text-srikem-navy">
                Built by experience, trusted for{" "}
                <span className="font-editorial italic font-normal text-srikem-blue">
                  consistent quality.
                </span>
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                Founded by <strong className="text-ink">{companyInfo.founder}</strong>{" "}
                with over {companyInfo.founderExperienceYears} years of
                pharmaceutical industry insight, Srikem Laboratories operates as
                an approved vendor to leading formulation companies—prioritizing
                purity, reliable packaging, and committed delivery timelines.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="rounded-2xl bg-canvas p-5 border border-border-hairline">
                  <p className="font-display text-sm font-semibold text-srikem-navy">
                    Commercial &amp; Custom Focus
                  </p>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Approved APIs plus custom and toll manufacturing tailored to
                    partner requirements.
                  </p>
                </div>
                <div className="rounded-2xl bg-canvas p-5 border border-border-hairline">
                  <p className="font-display text-sm font-semibold text-srikem-navy">
                    Statutory &amp; Safety Alignment
                  </p>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Compliant with local FDA, Pollution Control Board, and
                    Health &amp; Safety guidelines.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
                >
                  <span>Read our full story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/learn"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-srikem-navy transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-srikem-gold" />
                  <span>New to APIs? Start here</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} direction="right" className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(6,22,38,0.12)] group">
                <Image
                  src="/images/quality-lab.jpg"
                  alt="Precision glass vials and analytical weighing instruments representing Srikem pharmaceutical quality"
                  fill
                  quality={72}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-6 rounded-2xl bg-white border border-border-hairline px-6 py-4 shadow-[0_18px_45px_rgba(6,22,38,0.12)]">
                <ShieldCheck className="w-5 h-5 text-srikem-blue shrink-0" />
                <div>
                  <p className="font-display text-sm font-semibold text-srikem-navy">
                    Approved Vendor Status
                  </p>
                  <p className="text-xs text-muted">
                    Serving leading pharma brands since 1994
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE BY THERAPEUTIC CATEGORY — Easy & Informative */}
      <section className="relative bg-canvas py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 bg-lab-dots opacity-50" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-blue">
                  Portfolio at a Glance
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-tight text-srikem-navy">
                Explore {products.length} APIs by{" "}
                <span className="font-editorial italic font-normal text-srikem-blue">
                  therapeutic segment.
                </span>
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Select any category to understand what it serves and jump
                directly to matching Active Pharmaceutical Ingredients.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-srikem-navy text-white px-7 py-3.5 text-sm font-semibold hover:bg-srikem-blue transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Full Searchable Catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <TherapeuticExplorer />
        </div>
      </section>

      {/* 5. HOW AN API IS MADE — 4-Stage Learning Process Band */}
      <section className="relative bg-srikem-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
                Molecule to Supply
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08]">
              How we take chemistry from{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                R&amp;D to reliable supply.
              </span>
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Hover or click each stage to follow how Srikem Laboratories develops,
              manufactures, verifies, and delivers pharmaceutical ingredients.
            </p>
          </Reveal>

          <ProcessTimeline />
        </div>
      </section>

      {/* 6. INTERACTIVE CAPABILITIES SHOWCASE (4 Unique Photos!) */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-14 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-blue">
                Integrated Capabilities
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-tight text-srikem-navy">
              Infrastructure built for{" "}
              <span className="font-editorial italic font-normal text-srikem-blue">
                precision &amp; scale.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <CapabilitiesShowcase />
          </Reveal>
        </div>
      </section>

      {/* 7. PHARMACOPOEIA LEARNING MATRIX (Interactive!) */}
      <section className="bg-canvas py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-2.5 text-srikem-blue">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                  Learning Corner · Standards Guide
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-tight text-srikem-navy">
                What do{" "}
                <span className="font-editorial italic font-normal text-srikem-blue">
                  BP, EP, USP &amp; IP
                </span>{" "}
                grades mean?
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Click any pharmacopoeia standard to learn where it applies in
                plain English—and see which Srikem APIs match that grade.
              </p>
            </div>
            <Link
              href="/learn"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors shrink-0"
            >
              <span>Open Full Knowledge Hub</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <PharmacopoeiaGuide />
        </div>
      </section>

      {/* 8. FLAGSHIP API SHOWCASE */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-blue">
                  Featured Molecules
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-tight text-srikem-navy">
                Flagship Active Pharmaceutical Ingredients.
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
            >
              <span>View all {products.length} products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 55}>
                <article className="group relative h-full rounded-2xl bg-canvas p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_24px_50px_rgba(6,22,38,0.09)] border border-transparent hover:border-border-hairline">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-srikem-blue">
                        {product.category}
                      </span>
                      <span className="text-[10px] font-mono text-srikem-navy px-2.5 py-1 rounded-full bg-white shadow-sm">
                        {product.grades.join(" · ")}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-srikem-navy tracking-tight group-hover:text-srikem-blue transition-colors">
                      <Link href={`/products/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-border-hairline/70 flex items-center justify-between">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-srikem-navy hover:text-srikem-blue transition-colors"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/contact?product=${encodeURIComponent(
                        product.name
                      )}#enquiry`}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-srikem-blue hover:text-srikem-navy transition-colors"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE GLOBAL PRESENCE WORLD MAP */}
      <section className="relative bg-srikem-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2.5 text-srikem-gold">
                <Globe2 className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Global Presence
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08]">
                Supplying pharmaceutical leaders across{" "}
                <span className="text-srikem-gold font-editorial italic font-normal">
                  {companyInfo.globalCountries}+ countries.
                </span>
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                From our hub in Mumbai and MIDC Taloja, hover or select any
                region on the map to explore Srikem’s international supply reach.
              </p>
            </div>
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-2 rounded-full bg-srikem-gold text-srikem-navy px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <Reveal direction="scale" delay={100}>
            <DeferredGlobalNetwork />
          </Reveal>
        </div>
      </section>

      {/* 10. QUICK ANSWERS FAQ */}
      <section className="bg-canvas py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5 text-srikem-blue">
              <HelpCircle className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                FAQ
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy leading-tight">
              Clear answers before you even ask.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Essential details about APIs, pharmacopoeia specifications, custom
              manufacturing, quality compliance, and careers.
            </p>
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
            >
              <span>Still have a question? Contact us</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <FaqAccordion items={homeFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
