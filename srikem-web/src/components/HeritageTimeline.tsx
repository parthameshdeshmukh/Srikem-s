import { Building2, Factory, FlaskConical, Globe2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const milestones = [
  {
    marker: "1994",
    phase: "Foundation",
    title: "Established in Mumbai",
    description:
      "Founded by Mr. S. Srinivasan, bringing over 42 years of pharmaceutical industry experience to build a dependable source of Active Pharmaceutical Ingredients.",
    icon: Building2,
  },
  {
    marker: "Plant",
    phase: "Manufacturing",
    title: "MIDC Taloja Multi-Purpose Facility",
    description:
      "Multi-purpose synthesis plant equipped for complex organic chemistry and custom/toll manufacturing in compliance with the State Licensing Authority (SLA), Maharashtra Pollution Control Board (MPCB), and Health & Safety guidelines.",
    icon: Factory,
  },
  {
    marker: "R&D",
    phase: "Innovation",
    title: "DSIR-Approved Research Center",
    description:
      "Dedicated R&D facility recognized by the Department of Scientific and Industrial Research, advancing commercial APIs, novel excipients, and custom molecules.",
    icon: FlaskConical,
  },
  {
    marker: "40+",
    phase: "Global Reach",
    title: "Countries Served Worldwide",
    description:
      "Approved vendor to top pharmaceutical companies in India and trusted partner supplying pharmacopoeia-grade APIs across more than 40 countries.",
    icon: Globe2,
  },
];

export function HeritageTimeline() {
  return (
    <div className="relative">
      {/* Horizontal connecting line (desktop) */}
      <div
        className="hidden lg:block absolute left-8 right-8 top-7 h-[1.5px] bg-gradient-to-r from-srikem-blue via-srikem-gold to-srikem-blue/40"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {milestones.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={idx * 70} className="relative flex flex-col">
              {/* Node */}
              <div className="relative z-10 flex items-center gap-3 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-border-hairline shadow-[0_10px_28px_rgba(3,51,94,0.08)] text-srikem-blue">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-srikem-gold bg-srikem-navy px-3 py-1 rounded-full">
                  {item.marker}
                </span>
              </div>

              {/* Card */}
              <div className="flex-1 rounded-2xl bg-white border border-border-hairline p-6 shadow-[0_10px_30px_rgba(3,51,94,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-srikem-blue/30 hover:shadow-[0_18px_42px_rgba(3,51,94,0.08)] space-y-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-srikem-blue">
                  {item.phase}
                </p>
                <h3 className="font-display text-lg font-semibold text-srikem-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
