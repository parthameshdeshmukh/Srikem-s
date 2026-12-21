"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageSquareText, Phone, X } from "lucide-react";
import { companyInfo } from "@/data/company";

export function FloatingEnquiry() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  // Hide on /contact (full form visible) and /products/[slug] (sticky enquiry sidebar visible)
  const isProductDetail =
    pathname.startsWith("/products/") && pathname !== "/products/";
  const hiddenByRoute = pathname === "/contact" || isProductDetail;

  useEffect(() => {
    if (hiddenByRoute) {
      setVisible(false);
      setOpen(false);
      return;
    }

    const onScroll = () => {
      // Only show after scrolling past the hero / top search bar area
      setVisible(window.scrollY > 520);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hiddenByRoute]);

  if (hiddenByRoute) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="w-[300px] rounded-2xl bg-white border border-border-hairline shadow-[0_26px_65px_rgba(6,22,38,0.22)] overflow-hidden"
                role="dialog"
                aria-label="Quick Business Enquiry"
              >
                <div className="bg-srikem-navy text-white px-5 py-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-srikem-gold">
                      Srikem Sales Desk
                    </p>
                    <p className="font-display text-sm font-semibold mt-0.5">
                      How can we help you?
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close enquiry menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3 space-y-1.5">
                  <Link
                    href="/contact#enquiry"
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 bg-srikem-blue-soft/70 hover:bg-srikem-blue text-srikem-navy hover:text-white transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquareText className="w-4 h-4 text-srikem-blue group-hover:text-srikem-gold shrink-0" />
                      <div>
                        <p className="text-xs font-semibold">Request a Quote</p>
                        <p className="text-[11px] opacity-75">
                          Product specs &amp; custom APIs
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <a
                    href={`tel:${companyInfo.phones[0].replace(/[^+\d]/g, "")}`}
                    className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-canvas text-ink transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-srikem-blue shrink-0" />
                      <div>
                        <p className="text-xs font-semibold">Call Sales</p>
                        <p className="text-[11px] text-muted tabular-nums">
                          {companyInfo.phones[0]}
                        </p>
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${companyInfo.emails.sales}?subject=API%20Enquiry%20-%20Srikem%20Laboratories`}
                    className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-canvas text-ink transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-srikem-blue shrink-0" />
                      <div>
                        <p className="text-xs font-semibold">Email Sales</p>
                        <p className="text-[11px] text-muted">
                          {companyInfo.emails.sales}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* High-Contrast Luxury Trigger — appears only after scrolling past hero */}
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close quick enquiry" : "Enquire Now — open quick enquiry"}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className={`relative group inline-flex items-center gap-2.5 rounded-full pl-4 pr-5 py-3 font-display text-xs sm:text-sm font-semibold tracking-wide cursor-pointer transition-colors duration-300 shadow-[0_14px_38px_rgba(6,22,38,0.28)] ring-2 ${
              open
                ? "bg-srikem-navy text-white ring-srikem-gold/70"
                : "bg-srikem-gold text-srikem-navy ring-srikem-navy/15 hover:bg-srikem-navy hover:text-white hover:ring-srikem-gold/60"
            }`}
          >
            {open ? (
              <X className="w-4 h-4 shrink-0" />
            ) : (
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-subtle-beacon absolute inline-flex h-full w-full rounded-full bg-srikem-navy opacity-45" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-srikem-navy group-hover:bg-srikem-gold transition-colors" />
              </span>
            )}
            <MessageSquareText
              className={`w-4 h-4 shrink-0 ${open ? "hidden" : "block"}`}
            />
            <span>{open ? "Close" : "Enquire Now"}</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
