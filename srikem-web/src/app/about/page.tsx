import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, ShieldCheck, Globe2, Award, FlaskConical } from "lucide-react";
import { companyInfo } from "@/data/company";
import { HeritageTimeline } from "@/components/HeritageTimeline";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | API Manufacturer in Mumbai, India",
  description:
    "Founded in 1994 by Mr. S. Srinivasan, Srikem Laboratories Pvt. Ltd. manufactures Active Pharmaceutical Ingredients (APIs) in Mumbai & MIDC Taloja for 40+ countries worldwide.",
  alternates: {
    canonical: "/about",
  },
};

const pillars = [
  {
    icon: ShieldCheck,
    title: "Consistent Quality",
    text: "Every batch is guided by cGMP discipline and international ICH Q7 standards, never compromising consistency for speed.",
  },
  {
    icon: Award,
    title: "Schedule Reliability",
    text: "We treat committed supply timelines as a core promise to formulation partners relying on uninterrupted production.",
  },
  {
    icon: FlaskConical,
    title: "Scientific Advancement",
    text: "Our DSIR-approved R&D facility keeps processes efficient while advancing novel APIs, excipients, and custom molecules.",
  },
  {
    icon: Globe2,
    title: "Global Partnership",
    text: "Serving leading Indian pharma houses and international customers across more than 40 countries with transparent documentation.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative bg-srikem-primary text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
                About Srikem Laboratories
              </p>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight">
              A trusted source of{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                pharmaceutical ingredients
              </span>{" "}
              since 1994.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {companyInfo.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Founder & Story */}
      <section className="bg-surface py-20 lg:py-28 border-b border-border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              Leadership &amp; Heritage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy leading-tight">
              Built on our founder’s {companyInfo.founderExperienceYears}+ years
              in the pharmaceutical industry.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Srikem Laboratories was founded in{" "}
              <strong className="text-ink">{companyInfo.founded}</strong> by{" "}
              <strong className="text-ink">{companyInfo.founder}</strong>, who
              brings more than {companyInfo.founderExperienceYears} years of
              experience in the pharmaceutical industry. We manufacture Active
              Pharmaceutical Ingredients (APIs) for pharmaceutical companies
              across India and in more than {companyInfo.globalCountries}{" "}
              countries.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Our range is strongest in antihistamines, alongside antifungal,
              dermatology and other specialty APIs. Depending on the product, we
              supply to BP, EP, IP, USP and JP specifications, or to in-house
              specifications where a customer needs them.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Everything is made at our multi-purpose plant at MIDC Taloja,
              Navi Mumbai. Our DSIR-approved R&amp;D facility develops and
              refines our processes, and we also take on custom and toll
              manufacturing.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Our quality systems follow cGMP and are aligned with ICH Q7. Every
              batch is traceable and tested against its specification before
              release.
            </p>
            <p className="text-base leading-relaxed font-semibold text-srikem-navy pt-1">
              Looking for an API, or a partner to make one?{" "}
              <Link
                href="/contact#enquiry"
                className="text-srikem-blue hover:text-srikem-navy underline underline-offset-4 transition-colors"
              >
                Talk to our team.
              </Link>
            </p>
          </Reveal>

          <Reveal direction="right" delay={100} className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(6,22,38,0.12)]">
              <Image
                src="/images/quality-lab.jpg"
                alt="Pharmaceutical precision glassware and instruments"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Heritage Timeline */}
      <section className="bg-canvas py-20 lg:py-24 border-b border-border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              Our Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Built steadily on capability, compliance &amp; trust.
            </h2>
          </Reveal>
          <HeritageTimeline />
        </div>
      </section>

      {/* Operating Principles */}
      <section className="bg-surface py-20 lg:py-24 border-b border-border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              How We Operate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Four principles guiding every batch.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 60}>
                  <div className="h-full rounded-2xl bg-canvas border border-border-hairline p-7 space-y-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-srikem-blue-soft text-srikem-blue">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-srikem-navy">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="bg-canvas py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-10">
          <h2 className="font-display text-3xl font-semibold text-srikem-navy">
            Our Footprint in Mumbai &amp; Navi Mumbai
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(companyInfo.addresses).map((addr) => {
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${addr.line1}, ${addr.line2}, ${addr.city}`
              )}`;
              return (
                <div
                  key={addr.label}
                  className="rounded-2xl bg-white border border-border-hairline p-8 flex flex-col justify-between space-y-5 shadow-[0_8px_28px_rgba(3,51,94,0.04)]"
                >
                  <div className="space-y-3">
                    <MapPin className="w-5 h-5 text-srikem-blue" />
                    <h3 className="font-display text-lg font-semibold text-srikem-navy">
                      {addr.label}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {addr.line1}
                      <br />
                      {addr.line2}
                      <br />
                      {addr.city}
                    </p>
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
          <div className="pt-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-srikem-blue text-white px-7 py-3.5 text-sm font-semibold hover:bg-srikem-navy transition-colors"
            >
              <span>Explore Our API Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
