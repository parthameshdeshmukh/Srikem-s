import type { Metadata } from "next";
import { Factory, FlaskConical, ShieldCheck, Globe2 } from "lucide-react";
import { companyInfo } from "@/data/company";
import { careerDepartments } from "@/data/knowledge";
import { CareerApplicationForm } from "@/components/CareerApplicationForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers | Pharma Jobs in Mumbai & MIDC Taloja",
  description:
    "Explore career paths in API manufacturing, R&D, quality, and regulatory functions at Srikem Laboratories Pvt. Ltd. Submit your resume to info@srikem.com.",
  alternates: {
    canonical: "/careers",
  },
};

const deptIcons = [Factory, FlaskConical, ShieldCheck, Globe2];

export default function CareersPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-srikem-primary text-white py-20 lg:py-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
              Careers at Srikem
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight max-w-3xl">
            Build your career in{" "}
            <span className="font-editorial italic font-normal text-srikem-gold">
              pharmaceutical excellence.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Since {companyInfo.founded}, Srikem Laboratories has grown through
            scientific rigor, disciplined operations, and people who take pride
            in quality.
          </p>
        </div>
      </section>

      {/* Departments */}
      <section className="bg-surface py-20 lg:py-24 border-b border-border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-srikem-blue">
              Teams &amp; Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-srikem-navy">
              Where your expertise makes an impact.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerDepartments.map((dept, idx) => {
              const Icon = deptIcons[idx] ?? Factory;
              return (
                <Reveal key={dept.title} delay={idx * 60}>
                  <div className="h-full rounded-2xl bg-canvas border border-border-hairline p-7 space-y-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-srikem-blue-soft text-srikem-blue">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-srikem-navy">
                      {dept.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {dept.summary}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <CareerApplicationForm />
        </div>
      </section>
    </div>
  );
}
