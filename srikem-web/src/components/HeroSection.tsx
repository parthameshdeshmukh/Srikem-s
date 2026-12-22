"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { companyInfo } from "@/data/company";
import { Counter } from "@/components/Counter";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-between bg-[#011f3b] text-white overflow-hidden"
    >
      {/* Optimized Parallax Background Image (instant LCP paint!) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-lab.jpg"
          alt="Modern pharmaceutical API synthesis facility with brushed stainless steel equipment"
          fill
          priority
          fetchPriority="high"
          quality={72}
          sizes="100vw"
          className="object-cover object-center contrast-[1.06] saturate-[1.08] brightness-[0.88]"
        />
        {/* Split-tone cinematic vignette: deep sapphire shadows + cobalt midtone + subtle amber rim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 86% 24%, rgba(245,172,32,0.14) 0%, transparent 55%), linear-gradient(105deg, rgba(1,29,56,0.95) 0%, rgba(2,51,94,0.82) 48%, rgba(4,95,169,0.38) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#011d38] via-transparent to-[#011d38]/55" />
      </motion.div>

      {/* Pure CSS GPU-composited orbital accent (zero JS main-thread cost) */}
      <div
        className="pointer-events-none hidden lg:block absolute right-[-8%] top-[12%] w-[520px] h-[520px] opacity-35"
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full animate-slow-spin">
          <ellipse
            cx="200"
            cy="200"
            rx="170"
            ry="72"
            fill="none"
            stroke="#F5AC20"
            strokeWidth="0.9"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="170"
            ry="72"
            transform="rotate(60 200 200)"
            fill="none"
            stroke="#045FA9"
            strokeWidth="1"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="170"
            ry="72"
            transform="rotate(120 200 200)"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.8"
          />
          <circle cx="370" cy="200" r="4" fill="#F5AC20" />
          <circle cx="115" cy="53" r="3.5" fill="#60A5FA" />
        </svg>
      </div>

      {/* Main Hero Copy — Immediately visible at opacity: 1 for fast FCP/LCP! */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10 pt-36 pb-14 lg:pt-44 lg:pb-16 my-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-7 animate-hero-settle">
            <span className="h-[1.5px] w-10 bg-srikem-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-srikem-gold">
              Established {companyInfo.founded} · Mumbai, India
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-semibold leading-[1.04] tracking-tight text-white animate-hero-settle">
            <span className="block">
              Precision{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                Active
              </span>
            </span>{" "}
            <span className="block">
              <span className="font-editorial italic font-normal text-srikem-gold">
                Pharmaceutical
              </span>{" "}
              Ingredients
            </span>{" "}
            <span className="block text-white/95">for a Global Market.</span>
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-relaxed text-slate-200/95 max-w-2xl animate-hero-settle-delay">
            Trusted Indian manufacturer of cGMP &amp; ICH Q7 aligned Active
            Pharmaceutical Ingredients—combining multi-purpose organic synthesis
            at MIDC Taloja with DSIR-approved R&amp;D.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-hero-settle-delay">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-full bg-srikem-gold text-srikem-navy px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-white shadow-[0_8px_24px_rgba(245,172,32,0.2)]"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.08] text-white px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-white hover:text-srikem-navy"
            >
              <span>Discover Srikem</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Crisp Stats Dock */}
      <div className="relative z-10 border-t border-white/15 bg-[#011b33]/88">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {companyInfo.stats.map((stat) => (
            <div key={stat.label} className="py-6 px-4 sm:px-6 first:pl-0 group">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-srikem-gold transition-colors">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  isYear={stat.isYear}
                />
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
