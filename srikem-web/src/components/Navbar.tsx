"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { companyInfo } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [underline, setUnderline] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solid = scrolled || !isHome || mobileOpen;

  const isNavItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const base = href.split("#")[0];
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  const activeHref =
    companyInfo.navigation.find((item) => isNavItemActive(item.href))?.href ?? "";

  useEffect(() => {
    let rafId = 0;
    const updateIndicator = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const container = navRef.current;
        const activeEl = itemRefs.current[activeHref];
        if (!container || !activeEl) {
          setUnderline((prev) => ({ ...prev, ready: false }));
          return;
        }
        setUnderline({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          ready: true,
        });
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeHref, pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/95 backdrop-blur-xl border-b border-border-hairline shadow-[0_4px_24px_rgba(4,95,169,0.08)]"
          : "bg-gradient-to-b from-[#023663]/68 to-transparent border-b border-white/15"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none group"
          aria-label="Srikem Laboratories Home"
        >
          <Image
            src={
              solid
                ? "/images/srikem-logo.png"
                : "/images/srikem-logo-light.png"
            }
            alt="Srikem Laboratories Pvt. Ltd."
            width={176}
            height={58}
            priority
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Desktop Nav with Strictly Horizontal Bottom Underline */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-7 relative"
          aria-label="Primary Navigation"
        >
          {companyInfo.navigation.map((item) => {
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.href] = el;
                }}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors py-2 ${
                  solid
                    ? active
                      ? "text-srikem-blue"
                      : "text-ink/85 hover:text-srikem-blue"
                    : active
                    ? "text-srikem-gold"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${underline.left}px)`,
              width: `${underline.width}px`,
              opacity: underline.ready ? 1 : 0,
            }}
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-srikem-gold transition-[transform,width,opacity] duration-300 ease-out"
          />
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href="/contact#enquiry"
            className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 ${
              solid
                ? "bg-srikem-blue text-white hover:bg-srikem-gold hover:text-srikem-navy"
                : "bg-srikem-gold text-srikem-navy hover:bg-white"
            }`}
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden p-2 transition-colors ${
            solid ? "text-srikem-navy" : "text-white"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-border-hairline shadow-xl"
          >
            <nav
              className="flex flex-col px-6 py-5 space-y-1"
              aria-label="Mobile Navigation"
            >
              {companyInfo.navigation.map((item) => {
                const active = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 border-b border-border-hairline/70 text-base font-medium transition-colors flex items-center justify-between ${
                      active ? "text-srikem-blue" : "text-ink hover:text-srikem-blue"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-2 w-2 bg-srikem-gold rounded-full" />}
                  </Link>
                );
              })}
              <Link
                href="/contact#enquiry"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-srikem-blue text-white px-5 py-3 text-sm font-semibold tracking-wide hover:bg-srikem-navy transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
