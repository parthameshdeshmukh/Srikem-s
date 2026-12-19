"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { moleculeJourney } from "@/data/knowledge";

export function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const progressPercent = ((activeStep + 1) / moleculeJourney.length) * 100;

  return (
    <div className="space-y-10">
      {/* Animated Connecting Track */}
      <div className="hidden lg:block relative px-2">
        <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-srikem-blue via-srikem-gold to-srikem-gold"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Interactive 4-Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {moleculeJourney.map((stage, idx) => {
          const active = idx === activeStep;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              onMouseEnter={() => setActiveStep(idx)}
              className={`text-left rounded-2xl p-7 transition-all duration-300 border cursor-pointer flex flex-col justify-between ${
                active
                  ? "bg-white/[0.09] border-srikem-gold/60 shadow-[0_20px_50px_rgba(0,0,0,0.28)] -translate-y-1"
                  : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${
                      active
                        ? "bg-srikem-gold text-srikem-navy"
                        : "bg-white/10 text-srikem-gold"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    {stage.phase}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {stage.summary}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-white/10 space-y-2">
                {stage.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-xs text-slate-200/90"
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        active ? "text-srikem-gold" : "text-srikem-blue"
                      }`}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </div>
  );
}
