"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { companyInfo } from "@/data/company";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-srikem-deep text-white overflow-hidden">
      {/* Top Editorial CTA Band (removed expensive blur layers for crisp Lighthouse perf) */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-srikem-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-srikem-gold">
                Partner With Srikem
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08]">
              Ready to source{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                high-quality APIs
              </span>{" "}
              with dependable timelines?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-3 rounded-full bg-srikem-gold text-srikem-navy px-7 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-white"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-4 text-sm font-medium text-white hover:border-srikem-gold hover:text-srikem-gold transition-colors"
            >
              <span>Browse Catalogue</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/srikem-logo-light.png"
                alt="Srikem Laboratories Pvt. Ltd."
                width={190}
                height={62}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              Trusted manufacturer and global supplier of Active Pharmaceutical
              Ingredients (APIs) since {companyInfo.founded}, serving leading
              pharmaceutical companies across India and{" "}
              {companyInfo.globalCountries}+ countries.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["cGMP", "ICH Q7", "DSIR R&D", "Est. 1994"].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 border border-white/15 bg-white/[0.03] text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-srikem-gold">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {companyInfo.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span className="h-[1px] w-0 bg-srikem-gold transition-all duration-300 group-hover:w-3" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-srikem-gold">
              Offices &amp; Plant
            </h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-srikem-gold shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium text-xs uppercase tracking-[0.12em]">
                    {companyInfo.addresses.headOffice.label}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {companyInfo.addresses.headOffice.line1},{" "}
                    {companyInfo.addresses.headOffice.line2},{" "}
                    {companyInfo.addresses.headOffice.city}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-srikem-gold shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium text-xs uppercase tracking-[0.12em]">
                    {companyInfo.addresses.factory.label}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {companyInfo.addresses.factory.line1},{" "}
                    {companyInfo.addresses.factory.line2},{" "}
                    {companyInfo.addresses.factory.city}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-srikem-gold">
              Direct Desk
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {companyInfo.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-srikem-gold shrink-0" />
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5 pt-1">
                <Mail className="w-3.5 h-3.5 text-srikem-gold shrink-0" />
                <a
                  href={`mailto:${companyInfo.emails.info}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.emails.info}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-srikem-gold shrink-0" />
                <a
                  href={`mailto:${companyInfo.emails.sales}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.emails.sales}
                </a>
              </li>
              <li className="flex items-center gap-2.5 pt-2">
                <Linkedin className="w-3.5 h-3.5 text-srikem-gold shrink-0" />
                <a
                  href={companyInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Meta Bar + Back to Top */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {companyInfo.name} All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden md:inline tracking-wide">
              Registered Office: Chunabhatti, Mumbai – 400022
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-slate-200 hover:text-srikem-gold transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span className="uppercase tracking-[0.16em] text-[10px] font-semibold">
                Back to Top
              </span>
              <span className="w-8 h-8 border border-white/20 flex items-center justify-center group-hover:border-srikem-gold transition-colors">
                <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Signature Oversized Architectural Watermark */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="select-none pointer-events-none pt-10 -mb-6 sm:-mb-10 text-center overflow-hidden"
          aria-hidden="true"
        >
          <span className="font-display font-bold tracking-[0.18em] leading-none text-[18vw] lg:text-[13.5rem] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent bg-clip-text text-transparent">
            SRIKEM
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
