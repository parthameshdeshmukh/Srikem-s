import type { Metadata } from "next";
import { Mail, ArrowUpRight, Factory, FlaskConical, ShieldCheck, Globe2 } from "lucide-react";
import { companyInfo } from "@/data/company";
import { careerDepartments } from "@/data/knowledge";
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

      {/* Simple Resume Submission */}
      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-3xl bg-white border border-border-hairline p-10 lg:p-14 text-center space-y-7 shadow-[0_20px_60px_rgba(6,22,38,0.05)]">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-srikem-blue-soft text-srikem-blue mx-auto">
              <Mail className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-srikem-navy">
                Submit Your Resume Directly
              </h2>
              <p className="text-base text-muted leading-relaxed max-w-xl mx-auto">
                Srikem Laboratories welcomes resumes and work profiles from
                qualified professionals across manufacturing, R&amp;D, quality,
                and corporate functions. Email your CV directly with your area
                of specialization in the subject line.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs bg-canvas rounded-2xl p-6 max-w-2xl mx-auto">
              <div>
                <p className="font-mono font-bold text-srikem-blue">01</p>
                <p className="font-semibold text-srikem-navy mt-1">Email Your CV</p>
                <p className="text-muted mt-0.5">Send PDF resume to info@srikem.com</p>
              </div>
              <div>
                <p className="font-mono font-bold text-srikem-blue">02</p>
                <p className="font-semibold text-srikem-navy mt-1">Team Review</p>
                <p className="text-muted mt-0.5">Shared with the relevant department head</p>
              </div>
              <div>
                <p className="font-mono font-bold text-srikem-blue">03</p>
                <p className="font-semibold text-srikem-navy mt-1">Direct Outreach</p>
                <p className="text-muted mt-0.5">Shortlisted profiles are contacted directly</p>
              </div>
            </div>
            <div>
              <a
                href={`mailto:${companyInfo.emails.info}?subject=Career%20Application%20-%20Srikem%20Laboratories`}
                className="group inline-flex items-center gap-2 rounded-full bg-srikem-blue text-white px-8 py-4 text-sm font-semibold hover:bg-srikem-navy transition-colors"
              >
                <span>Email {companyInfo.emails.info}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
