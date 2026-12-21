"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { companyInfo } from "@/data/company";

const enquiryTopics = [
  { id: "product", label: "Product Quote", recipient: companyInfo.emails.sales },
  {
    id: "custom",
    label: "Custom / Toll Mfg",
    recipient: companyInfo.emails.sales,
  },
  { id: "quality", label: "Quality & Docs", recipient: companyInfo.emails.info },
  { id: "general", label: "General / Careers", recipient: companyInfo.emails.info },
];

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";

  const [topic, setTopic] = useState(enquiryTopics[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic.label}]${product ? ` ${product} —` : ""} ${company || name}`
    );
    const body = encodeURIComponent(
      [
        `Topic: ${topic.label}`,
        `Name: ${name}`,
        `Company: ${company || "—"}`,
        `Email: ${email}`,
        `Phone: ${phone || "—"}`,
        `Product / Interest: ${product || "General Enquiry"}`,
        "",
        "Message:",
        message,
      ].join("\n")
    );
    setSubmitted(true);
    window.location.href = `mailto:${topic.recipient}?subject=${subject}&body=${body}`;
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white border border-border-hairline p-10 space-y-4 shadow-sm">
        <div className="flex items-center gap-2.5 text-srikem-blue">
          <CheckCircle2 className="w-6 h-6" />
          <h3 className="font-display text-xl font-semibold text-srikem-navy">
            Enquiry Ready to Send
          </h3>
        </div>
        <p className="text-sm text-muted leading-relaxed">
          Your email client should open addressed to{" "}
          <strong className="text-ink">{topic.recipient}</strong>. If it did not
          open automatically, please email us directly or call{" "}
          <span className="tabular-nums">{companyInfo.phones[0]}</span>.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-srikem-blue hover:text-srikem-navy cursor-pointer"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-border-hairline p-8 lg:p-10 space-y-6 shadow-[0_18px_50px_rgba(6,22,38,0.05)]"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold text-srikem-navy">
          Business Enquiry Form
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Select a topic so your message routes directly to{" "}
          <strong className="text-srikem-blue">{topic.recipient}</strong>.
        </p>
      </div>

      {/* Topic Selector */}
      <div className="flex flex-wrap gap-2">
        {enquiryTopics.map((item) => {
          const active = item.id === topic.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTopic(item)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? "bg-srikem-navy text-white border-srikem-navy"
                  : "bg-canvas text-ink border-border-hairline hover:border-srikem-blue"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="product"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
        >
          Product / Area of Interest
        </label>
        <input
          id="product"
          name="product"
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="e.g. Clotrimazole BP/EP/USP, Custom Manufacturing..."
          className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-2"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify grade, estimated volume, target market, or questions..."
          className="w-full px-4 py-3 rounded-xl bg-canvas border border-border-hairline text-sm text-ink focus:outline-none focus:border-srikem-blue focus:bg-white transition-colors resize-y"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-srikem-blue text-white px-8 py-3.5 text-sm font-semibold tracking-wide hover:bg-srikem-navy transition-colors cursor-pointer"
      >
        <span>Submit Enquiry</span>
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
