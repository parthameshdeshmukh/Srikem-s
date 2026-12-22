const highlights = [
  "Est. 1994 · Mumbai, India",
  "cGMP Compliant Operations",
  "ICH Q7 Guidelines",
  "DSIR-Approved R&D Facility",
  "40+ Countries Served Globally",
  "MIDC Taloja Multi-Purpose Plant",
  "Custom & Toll Manufacturing",
  "BP · EP · IP · USP · JP · INH Grades",
];

export function MarqueeStrip() {
  const repeated = [...highlights, ...highlights];

  return (
    <div
      className="relative bg-gradient-to-r from-[#011d38] via-[#02335e] to-[#011d38] text-white overflow-hidden border-y border-srikem-gold/25 py-3.5"
      aria-label="Key Srikem Laboratories highlights"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-srikem-gold shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
