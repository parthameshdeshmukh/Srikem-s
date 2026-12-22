"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Factory, FlaskConical, Layers, ShieldCheck } from "lucide-react";
import { companyInfo } from "@/data/company";

const tabMeta = [
  {
    id: "01",
    icon: Layers,
    image: "/images/quality-lab.jpg",
    tag: "Core Portfolio",
    headline: "Multi-pharmacopoeia consistency across every therapeutic segment.",
    detail:
      "Supplied to leading formulation partners in India and 40+ countries with full batch traceability and documentation.",
    href: "/products",
    cta: "Explore API Catalogue",
  },
  {
    id: "02",
    icon: Factory,
    image: "/images/manufacturing-taloja.jpg",
    tag: "MIDC Taloja Plant",
    headline: "Flexible reactor trains built for complex organic chemistry.",
    detail:
      "Dedicated unit at Plot No. 17/24–17/13, MIDC Taloja designed for scalable commercial batches as well as custom & toll campaigns.",
    href: "/manufacturing",
    cta: "View Plant Capabilities",
  },
  {
    id: "03",
    icon: FlaskConical,
    image: "/images/rd-facility.jpg",
    tag: "DSIR-Approved",
    headline: "From early feasibility to patent-expiry product launches.",
    detail:
      "Focused on process optimization, analytical method development, novel excipients, and confidential custom synthesis requests.",
    href: "/manufacturing#rnd",
    cta: "Discover R&D",
  },
  {
    id: "04",
    icon: ShieldCheck,
    image: "/images/quality-lab.jpg",
    tag: "cGMP & ICH Q7",
    headline: "Disciplined quality assurance governing every stage.",
    detail:
      "Independent testing and statutory compliance across State Licensing Authority (SLA), Maharashtra Pollution Control Board (MPCB), and Health & Safety requirements.",
    href: "/manufacturing#quality",
    cta: "Quality & Compliance",
  },
];

export function CapabilitiesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCap = companyInfo.capabilities[activeIndex];
  const activeMeta = tabMeta[activeIndex];
  const ActiveIcon = activeMeta.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Left Open Editorial Selector */}
      <div className="lg:col-span-5 flex flex-col divide-y divide-border-hairline/80">
        {companyInfo.capabilities.map((cap, idx) => {
          const active = idx === activeIndex;
          const Icon = tabMeta[idx].icon;
          return (
            <button
              key={cap.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative text-left py-6 px-4 transition-colors cursor-pointer group"
            >
              {active && (
                <motion.span
                  layoutId="cap-active-bar"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-srikem-gold"
                />
              )}
              <div className="flex items-start gap-4 pl-2">
                <span
                  className={`font-mono text-xs font-semibold pt-1 transition-colors ${
                    active ? "text-srikem-gold" : "text-muted"
                  }`}
                >
                  {cap.number}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-lg sm:text-xl font-semibold transition-colors ${
                        active
                          ? "text-srikem-navy"
                          : "text-ink/70 group-hover:text-srikem-blue"
                      }`}
                    >
                      {cap.title}
                    </h3>
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        active ? "text-srikem-blue" : "text-muted/50"
                      }`}
                    />
                  </div>
                  {active && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                      className="mt-2.5 text-sm leading-relaxed text-muted"
                    >
                      {cap.description}
                    </motion.p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Feature Panel — Distinct Copy, Non-Hero Image & Stronger Contrast Overlay */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCap.number}
            initial={{ opacity: 1, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full min-h-[400px] lg:min-h-[480px] rounded-3xl overflow-hidden bg-srikem-navy shadow-[0_28px_70px_rgba(7,26,44,0.16)] group"
          >
            <Image
              src={activeMeta.image}
              alt={activeMeta.headline}
              fill
              quality={72}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover contrast-[1.06] saturate-[1.05] brightness-[0.92] transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 88% 12%, rgba(245,172,32,0.14) 0%, transparent 55%), linear-gradient(to top, rgba(1,29,56,0.96) 0%, rgba(3,63,115,0.68) 52%, rgba(2,47,88,0.22) 100%)",
              }}
            />

            <div className="relative z-10 h-full flex flex-col justify-between p-8 lg:p-11 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-[#061626]/70 border border-white/25 text-srikem-gold">
                  <ActiveIcon className="w-3.5 h-3.5" />
                  {activeMeta.tag}
                </span>
                <span className="font-mono text-xs text-white/80">
                  {activeCap.number} / 04
                </span>
              </div>

              <div className="max-w-lg space-y-4">
                <h4 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  {activeMeta.headline}
                </h4>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {activeMeta.detail}
                </p>
                <Link
                  href={activeMeta.href}
                  className="group/link inline-flex items-center gap-2 text-sm font-semibold text-srikem-gold hover:text-white transition-colors pt-1"
                >
                  <span>{activeMeta.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
