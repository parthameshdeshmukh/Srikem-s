"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const DynamicGlobalNetwork = dynamic(
  () => import("@/components/GlobalNetwork").then((m) => m.GlobalNetwork),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-3xl bg-[#081C30] border border-white/10 aspect-[2/1] min-h-[280px] flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Loading interactive map…
        </span>
      </div>
    ),
  }
);

export function DeferredGlobalNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[360px]">
      {shouldLoad ? (
        <DynamicGlobalNetwork />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {[
              "India (Manufacturing Hub)",
              "Europe",
              "North America",
              "Latin America",
              "Middle East & Africa",
              "East Asia",
              "Asia-Pacific",
            ].map((label) => (
              <span
                key={label}
                className="px-4 py-2 text-xs font-medium rounded-full border border-white/15 bg-white/[0.04] text-slate-300"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="rounded-3xl bg-[#081C30] border border-white/10 aspect-[2/1] min-h-[280px]" />
        </div>
      )}
    </div>
  );
}
