"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { Globe2, MapPin } from "lucide-react";
import { companyInfo } from "@/data/company";

interface MapNode {
  id: string;
  label: string;
  role: string;
  coordinates: [number, number];
  description: string;
  isHub?: boolean;
}

const INDIA_HUB: MapNode = {
  id: "india",
  label: "India — Mumbai & Taloja",
  role: "Head Office & Manufacturing Hub",
  coordinates: [72.88, 19.08],
  description:
    "Chembur Head Office, Chunabhatti Registered Office, multi-purpose API plant at MIDC Taloja, and DSIR-approved R&D facility.",
  isHub: true,
};

const GLOBAL_REGIONS: MapNode[] = [
  {
    id: "europe",
    label: "Europe",
    role: "Global Market Region",
    coordinates: [10.45, 51.16],
    description:
      "Supplying Active Pharmaceutical Ingredients across international markets with cGMP & ICH Q7 aligned standards.",
  },
  {
    id: "north-america",
    label: "North America",
    role: "Global Market Region",
    coordinates: [-98.5, 39.8],
    description:
      "Part of Srikem Laboratories’ global footprint spanning more than 40 countries worldwide.",
  },
  {
    id: "latin-america",
    label: "Latin America",
    role: "Global Market Region",
    coordinates: [-55.0, -14.2],
    description:
      "Export reach supported by reliable packaging, documentation, and scheduled API supply.",
  },
  {
    id: "mena",
    label: "Middle East & Africa",
    role: "Global Market Region",
    coordinates: [32.0, 12.0],
    description:
      "Consistent supply of pharmacopoeia-grade APIs (BP, EP, USP, IP, JP, INH) to pharmaceutical partners.",
  },
  {
    id: "east-asia",
    label: "East Asia",
    role: "Global Market Region",
    coordinates: [122.0, 34.0],
    description:
      "Connecting Mumbai and MIDC Taloja manufacturing capabilities with global pharmaceutical demand.",
  },
  {
    id: "oceania",
    label: "Asia-Pacific",
    role: "Global Market Region",
    coordinates: [134.0, -24.0],
    description:
      "Part of Srikem’s international supply presence across 40+ countries established since 1994.",
  },
];

const ALL_NODES = [INDIA_HUB, ...GLOBAL_REGIONS];

const WIDTH = 960;
const HEIGHT = 480;

export function GlobalNetwork() {
  const [selectedId, setSelectedId] = useState<string>("india");

  const { countries, projection, pathGenerator } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const fc = feature(topo, topo.objects.countries);
    const proj = geoNaturalEarth1()
      .scale(178)
      .translate([WIDTH / 2, HEIGHT / 2 + 18]);
    const pathGen = geoPath().projection(proj);

    return {
      countries: fc.features,
      projection: proj,
      pathGenerator: pathGen,
    };
  }, []);

  const hubPoint = projection(INDIA_HUB.coordinates) ?? [0, 0];
  const activeNode =
    ALL_NODES.find((node) => node.id === selectedId) ?? INDIA_HUB;

  const getArcPath = (from: [number, number], to: [number, number]) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dist = Math.sqrt(dx * dx + dy * dy);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2 - Math.min(dist * 0.24, 95);
    return `M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`;
  };

  return (
    <div className="space-y-6">
      {/* Interactive Region Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {ALL_NODES.map((node) => {
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setSelectedId(node.id)}
              className={`px-4 py-2 text-xs font-medium rounded-full transition-all cursor-pointer border ${
                active
                  ? "bg-srikem-gold text-srikem-navy border-srikem-gold font-semibold"
                  : "bg-white/[0.04] text-slate-200 border-white/15 hover:border-srikem-gold/60 hover:text-white"
              }`}
            >
              {node.isHub ? "India (Manufacturing Hub)" : node.label}
            </button>
          );
        })}
      </div>

      {/* Crisp World Map Container with Radial Oceanic Depth from India */}
      <div
        className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_32px_80px_rgba(1,20,38,0.5)]"
        style={{
          background:
            "radial-gradient(ellipse 68% 78% at 66% 48%, #065296 0%, #022d55 56%, #011b34 100%)",
        }}
      >
        <div className="relative w-full aspect-[2/1] min-h-[280px]">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="w-full h-full block"
            role="img"
            aria-label="Interactive world map showing Srikem Laboratories' manufacturing hub in India and global API supply regions across 40+ countries"
          >
            {/* Countries */}
            <g>
              {countries.map((country, idx) => {
                const isIndia = String(country.id) === "356";
                const d = pathGenerator(country);
                if (!d) return null;

                return (
                  <path
                    key={country.id ?? idx}
                    d={d}
                    fill={
                      isIndia ? "#F5AC20" : "rgba(255, 255, 255, 0.18)"
                    }
                    stroke={
                      isIndia ? "#FFFFFF" : "rgba(255, 255, 255, 0.25)"
                    }
                    strokeWidth={isIndia ? 1.2 : 0.45}
                    className={
                      isIndia
                        ? "transition-colors duration-300 cursor-pointer hover:fill-[#ffbe3b]"
                        : "transition-colors duration-300 hover:fill-[rgba(255,255,255,0.28)]"
                    }
                    onClick={isIndia ? () => setSelectedId("india") : undefined}
                  />
                );
              })}
            </g>

            {/* Precision Curved Supply Arcs */}
            <g>
              {GLOBAL_REGIONS.map((region, idx) => {
                const toPoint = projection(region.coordinates);
                if (!toPoint) return null;
                const d = getArcPath(hubPoint, toPoint);
                const isHighlighted =
                  selectedId === "india" || selectedId === region.id;

                return (
                  <motion.path
                    key={region.id}
                    d={d}
                    fill="none"
                    stroke={
                      isHighlighted
                        ? "rgba(245, 172, 32, 0.85)"
                        : "rgba(245, 172, 32, 0.16)"
                    }
                    strokeWidth={selectedId === region.id ? 1.9 : 1}
                    strokeDasharray={selectedId === region.id ? "none" : "4 4"}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 1.15,
                      delay: 0.15 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                );
              })}
            </g>

            {/* Crisp Precision Markers (No oversized glowing balls) */}
            <g>
              {GLOBAL_REGIONS.map((region, idx) => {
                const pt = projection(region.coordinates);
                if (!pt) return null;
                const isActive = selectedId === region.id;

                return (
                  <g
                    key={region.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedId(region.id)}
                    onClick={() => setSelectedId(region.id)}
                  >
                    {isActive && (
                      <circle
                        cx={pt[0]}
                        cy={pt[1]}
                        r="8"
                        fill="none"
                        stroke="#F5AC20"
                        strokeWidth="1.2"
                        opacity="0.85"
                      />
                    )}
                    <motion.circle
                      cx={pt[0]}
                      cy={pt[1]}
                      r={isActive ? 4.2 : 3.4}
                      fill={isActive ? "#F5AC20" : "#E2E8F0"}
                      stroke="#081C30"
                      strokeWidth="1.2"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: 0.75 + idx * 0.08, duration: 0.3 }}
                    />
                  </g>
                );
              })}

              {/* Crisp India Hub Pin */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setSelectedId("india")}
                onClick={() => setSelectedId("india")}
              >
                <circle
                  cx={hubPoint[0]}
                  cy={hubPoint[1]}
                  r="9"
                  fill="none"
                  stroke="#F5AC20"
                  strokeWidth="1.1"
                  opacity="0.7"
                />
                <circle
                  cx={hubPoint[0]}
                  cy={hubPoint[1]}
                  r="4.8"
                  fill="#F5AC20"
                  stroke="#081C30"
                  strokeWidth="1.4"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Clean Active Location Info Bar */}
        <div className="border-t border-white/12 bg-[#011930]/92 px-6 py-5 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    activeNode.isHub
                      ? "bg-srikem-blue text-srikem-gold"
                      : "bg-srikem-gold/15 text-srikem-gold"
                  }`}
                >
                  {activeNode.isHub ? (
                    <MapPin className="w-4 h-4" />
                  ) : (
                    <Globe2 className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {activeNode.label}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-white/10 text-srikem-gold">
                      {activeNode.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeNode.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 sm:text-right pl-12 sm:pl-0">
                <p className="font-display text-xl sm:text-2xl font-semibold text-srikem-gold tabular-nums">
                  {companyInfo.globalCountries}+ Countries
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
                  Global Reach
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
