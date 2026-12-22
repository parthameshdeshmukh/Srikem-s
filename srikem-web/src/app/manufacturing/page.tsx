import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Factory, FlaskConical, ShieldCheck } from "lucide-react";
import { companyInfo } from "@/data/company";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "API Manufacturing & DSIR R&D | MIDC Taloja",
  description:
    "Multi-purpose API manufacturing plant in MIDC Taloja, Navi Mumbai, custom & toll synthesis, DSIR-approved R&D facility, and cGMP & ICH Q7 aligned quality systems.",
  alternates: {
    canonical: "/manufacturing",
  },
};

export default function ManufacturingPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-srikem-primary text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
              Capabilities &amp; Infrastructure
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight max-w-3xl">
            Manufacturing,{" "}
            <span className="font-editorial italic font-normal text-srikem-gold">
              Research &amp; Quality
            </span>{" "}
            under one disciplined system.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore how our MIDC Taloja plant, DSIR-approved R&amp;D facility,
            and cGMP/ICH Q7 aligned quality controls deliver consistent APIs.
          </p>
        </div>
      </section>

      {/* Manufacturing */}
      <section
        id="manufacturing"
        className="bg-surface py-20 lg:py-28 border-b border-border-hairline scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(6,22,38,0.12)]">
              <Image
                src="/images/manufacturing-taloja.jpg"
                alt="MIDC Taloja API Manufacturing Facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right" delay={100} className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2 text-srikem-blue">
              <Factory className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                MIDC Taloja Facility
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Multi-purpose plant for complex organic synthesis.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Located at {companyInfo.addresses.factory.line1},{" "}
              {companyInfo.addresses.factory.line2},{" "}
              {companyInfo.addresses.factory.city}, our manufacturing plant is
              equipped for complex organic synthesis operations and custom or
              toll manufacturing services tailored to client needs.
            </p>
            <ul className="space-y-2.5 text-sm text-ink pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-srikem-blue shrink-0 mt-0.5" />
                <span>Custom &amp; toll manufacturing partnerships</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-srikem-blue shrink-0 mt-0.5" />
                <span>Compliance with State Licensing Authority (SLA) &amp; Maharashtra Pollution Control Board (MPCB)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-srikem-blue shrink-0 mt-0.5" />
                <span>Strict adherence to Health &amp; Safety Authorities</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Process Journey */}
      <section className="relative bg-srikem-primary text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-gold">
              Operational Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Four stages from concept to commercial delivery.
            </h2>
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      {/* R&D */}
      <section
        id="rnd"
        className="bg-canvas py-20 lg:py-28 border-b border-border-hairline scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal direction="left" className="lg:col-span-6 order-2 lg:order-1 space-y-5">
            <div className="flex items-center gap-2 text-srikem-blue">
              <FlaskConical className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                DSIR-Approved R&amp;D
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Innovation aligned with evolving market needs.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Our dedicated R&amp;D facility is approved by the Department of
              Scientific and Industrial Research (DSIR). Beyond supporting
              existing commercial molecules, our R&amp;D team works on novel
              APIs, pharmaceutical excipients, expiring patents, and custom
              molecule development requested by customers.
            </p>
            <Link
              href="/learn#glossary"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
            >
              <span>Learn what DSIR recognition means →</span>
            </Link>
          </Reveal>
          <Reveal direction="right" delay={100} className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(6,22,38,0.12)]">
              <Image
                src="/images/rd-facility.jpg"
                alt="DSIR-Approved R&D Laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quality */}
      <section id="quality" className="bg-surface py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-srikem-blue">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Quality &amp; Compliance
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Standards that underpin every batch.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyInfo.complianceItems.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-canvas border border-border-hairline p-8 space-y-4"
              >
                <span className="font-mono text-xs font-semibold text-srikem-gold">
                  0{idx + 1}
                </span>
                <div className="h-[2px] w-8 bg-srikem-gold rounded-full" />
                <h3 className="font-display text-lg font-semibold text-srikem-navy">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-2 rounded-full bg-srikem-gold text-srikem-navy px-7 py-3.5 text-sm font-semibold hover:bg-srikem-navy hover:text-white transition-colors"
            >
              <span>Discuss Custom or Toll Manufacturing</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
