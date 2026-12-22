import type { Metadata } from "next";
import { Suspense } from "react";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { companyInfo } from "@/data/company";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LocationMap } from "@/components/LocationMap";

export const metadata: Metadata = {
  title: "Contact Us | Mumbai Office & MIDC Taloja Plant",
  description:
    "Contact Srikem Laboratories Pvt. Ltd. — Head Office in Chembur, Registered Office in Chunabhatti, and Manufacturing Plant in MIDC Taloja, Navi Mumbai.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-srikem-primary text-white py-20 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-45" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-srikem-gold rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-srikem-gold">
              Contact Srikem
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight max-w-3xl">
            Let’s discuss your{" "}
            <span className="font-editorial italic font-normal text-srikem-gold">
              API requirements.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Connect directly with our sales and corporate offices in Mumbai and
            our manufacturing facility in MIDC Taloja, Navi Mumbai.
          </p>
        </div>
      </section>

      <section id="enquiry" className="bg-canvas py-16 lg:py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            {Object.values(companyInfo.addresses).map((addr) => {
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${addr.line1}, ${addr.line2}, ${addr.city}`
              )}`;
              return (
                <div
                  key={addr.label}
                  className="rounded-2xl bg-white border border-border-hairline p-7 flex gap-4"
                >
                  <MapPin className="w-5 h-5 text-srikem-blue shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h2 className="font-display text-base font-semibold text-srikem-navy">
                      {addr.label}
                    </h2>
                    <p className="text-sm text-muted leading-relaxed">
                      {addr.line1}
                      <br />
                      {addr.line2}
                      <br />
                      {addr.city}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl bg-srikem-navy text-white p-7 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-srikem-gold shrink-0 mt-1" />
                <div className="text-sm space-y-1 tabular-nums">
                  {companyInfo.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="block hover:text-srikem-gold transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-srikem-gold shrink-0 mt-1" />
                <div className="text-sm space-y-1">
                  <a
                    href={`mailto:${companyInfo.emails.info}`}
                    className="block hover:text-srikem-gold transition-colors"
                  >
                    General: {companyInfo.emails.info}
                  </a>
                  <a
                    href={`mailto:${companyInfo.emails.sales}`}
                    className="block hover:text-srikem-gold transition-colors"
                  >
                    Sales: {companyInfo.emails.sales}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl bg-white border border-border-hairline p-10 text-sm text-muted">
                  Loading enquiry form…
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
        </div>

        {/* Interactive Tab-Switched Location Map (Lazy-loaded facade for speed) */}
        <div className="mx-auto max-w-7xl px-6 lg:px-10 mt-14">
          <LocationMap />
        </div>
      </section>
    </div>
  );
}
