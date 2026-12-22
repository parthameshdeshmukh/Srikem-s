"use client";

import { useState } from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { companyInfo } from "@/data/company";

const locations = [
  {
    id: "head-office",
    shortLabel: "Head Office (Chembur)",
    ...companyInfo.addresses.headOffice,
  },
  {
    id: "factory",
    shortLabel: "Manufacturing Plant (Taloja)",
    ...companyInfo.addresses.factory,
  },
  {
    id: "registered",
    shortLabel: "Registered Office (Chunabhatti)",
    ...companyInfo.addresses.registeredOffice,
  },
];

export function LocationMap() {
  const [selectedId, setSelectedId] = useState(locations[0].id);
  const [mapLoaded, setMapLoaded] = useState<Record<string, boolean>>({});

  const active =
    locations.find((loc) => loc.id === selectedId) ?? locations[0];
  const query = `${active.line1}, ${active.line2}, ${active.city}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query
  )}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const isLoaded = Boolean(mapLoaded[active.id]);

  return (
    <div className="rounded-3xl bg-white border border-border-hairline overflow-hidden shadow-[0_18px_50px_rgba(3,51,94,0.06)]">
      {/* Location Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-canvas border-b border-border-hairline">
        <div className="flex flex-wrap gap-2">
          {locations.map((loc) => {
            const isActive = loc.id === active.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedId(loc.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-srikem-blue text-white border-srikem-blue shadow-sm"
                    : "bg-white text-ink border-border-hairline hover:border-srikem-blue hover:text-srikem-blue"
                }`}
              >
                {loc.shortLabel}
              </button>
            );
          })}
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-srikem-blue hover:text-srikem-navy transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Zero-JS-Cost Click-to-Load Map Facade (protects Lighthouse score!) */}
      <div className="relative h-[320px] sm:h-[360px] bg-srikem-primary">
        {isLoaded ? (
          <iframe
            key={active.id}
            src={embedUrl}
            title={`Google Map — ${active.label}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center text-center px-6 text-white">
            <div
              className="pointer-events-none absolute inset-0 bg-navy-dots opacity-50"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-md space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-srikem-gold/20 border border-srikem-gold/40 text-srikem-gold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-srikem-gold">
                  {active.label}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold leading-snug">
                  {active.line1}, {active.line2}
                </p>
                <p className="text-sm text-slate-300 mt-0.5">{active.city}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setMapLoaded((prev) => ({ ...prev, [active.id]: true }))
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-srikem-gold text-srikem-navy px-6 py-2.5 text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Load Interactive Map</span>
                </button>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white hover:border-srikem-gold hover:text-srikem-gold transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
