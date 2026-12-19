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

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[94vh] flex flex-col justify-between bg-[#05121F] text-white overflow-hidden"
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-lab.jpg"
          alt="Modern pharmaceutical API synthesis facility with brushed stainless steel equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05121F]/94 via-[#071A2C]/76 to-[#071A2C]/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05121F] via-transparent to-[#05121F]/45" />
      </motion.div>

      {/* Architectural Molecular Orbit Accent (Echoes Srikem Logo) */}
      <div
        className="pointer-events-none hidden lg:block absolute right-[-8%] top-[12%] w-[560px] h-[560px] opacity-40"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 400 400"
          className="w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <ellipse
            cx="200"
            cy="200"
            rx="170"
            ry="72"
            fill="none"
            stroke="#F6AD21"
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
            stroke="#0460A9"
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
          <circle cx="370" cy="200" r="4" fill="#F6AD21" />
          <circle cx="115" cy="53" r="3.5" fill="#60A5FA" />
        </motion.svg>
      </div>

      {/* Main Hero Copy */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10 pt-36 pb-14 lg:pt-44 lg:pb-16 my-auto"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="h-[1.5px] w-10 bg-srikem-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-srikem-gold">
              Established {companyInfo.founded} · Mumbai, India
            </span>
          </motion.div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-semibold leading-[1.04] tracking-tight text-white">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Precision{" "}
              <span className="font-editorial italic font-normal text-srikem-gold">
                Active
              </span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              <span className="font-editorial italic font-normal text-srikem-gold">
                Pharmaceutical
              </span>{" "}
              Ingredients
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="block text-white/95"
            >
              for a Global Market.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-base sm:text-lg leading-relaxed text-slate-200/95 max-w-2xl"
          >
            Trusted Indian manufacturer of cGMP &amp; ICH Q7 aligned Active
            Pharmaceutical Ingredients—combining multi-purpose organic synthesis
            at MIDC Taloja with DSIR-approved R&amp;D.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 bg-srikem-gold text-srikem-navy px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-white shadow-[0_8px_30px_rgba(246,173,33,0.22)]"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 border border-white/30 bg-white/[0.06] backdrop-blur-md text-white px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-white hover:text-srikem-navy"
            >
              <span>Discover Srikem</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Glass Stats Dock */}
      <div className="relative z-10 border-t border-white/15 bg-[#05121F]/70 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {companyInfo.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52 + idx * 0.08 }}
              className="py-6 px-4 sm:px-6 first:pl-0 group"
            >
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
