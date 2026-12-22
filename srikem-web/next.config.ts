import type { NextConfig } from "next";

const legacyRedirects = [
  // Legacy .htaccess rule
  { source: "/new", destination: "/", permanent: true },
  { source: "/new/:path*", destination: "/:path*", permanent: true },

  // Legacy WordPress core & utility pages (from Rank Math sitemaps)
  { source: "/enquiry", destination: "/contact#enquiry", permanent: true },
  { source: "/future", destination: "/manufacturing#rnd", permanent: true },
  { source: "/pipeline", destination: "/products", permanent: true },
  {
    source: "/pipeline/clotrimazole-anti-fungal",
    destination: "/products/clotrimazole",
    permanent: true,
  },
  { source: "/page-404", destination: "/", permanent: true },

  // All 25 indexed WordPress product URLs -> Next.js /products/[slug]
  {
    source: "/clotrimazole-bp-ep-ip-usp",
    destination: "/products/clotrimazole",
    permanent: true,
  },
  {
    source: "/bifonazole-bp-ep-jp",
    destination: "/products/bifonazole",
    permanent: true,
  },
  {
    source: "/tretinoin-usp",
    destination: "/products/tretinoin",
    permanent: true,
  },
  {
    source: "/meclizine-hcl-usp",
    destination: "/products/meclizine-hcl",
    permanent: true,
  },
  {
    source: "/meclizine-basenew-inh",
    destination: "/products/meclizine-base",
    permanent: true,
  },
  {
    source: "/meclozine-ep",
    destination: "/products/meclozine-hcl",
    permanent: true,
  },
  {
    source: "/permethrin-inh",
    destination: "/products/permethrin",
    permanent: true,
  },
  {
    source: "/silver-sulphadiazine-usp",
    destination: "/products/silver-sulphadiazine",
    permanent: true,
  },
  {
    source: "/chlorcyclizine-hcl-bp",
    destination: "/products/chlorcyclizine-hcl",
    permanent: true,
  },
  {
    source: "/cyclzine-base-bp-ep",
    destination: "/products/cyclizine-base",
    permanent: true,
  },
  {
    source: "/cyclizine-bp-ep",
    destination: "/products/cyclizine-base",
    permanent: true,
  },
  {
    source: "/cyclizine-hcl-bp-usp-ep",
    destination: "/products/cyclizine-hcl",
    permanent: true,
  },
  {
    source: "/hydroxyzine-hcl-bp-ep-usp",
    destination: "/products/hydroxyzine-hcl",
    permanent: true,
  },
  {
    source: "/hydroxyzine-pamoate-usp",
    destination: "/products/hydroxyzine-pamoate",
    permanent: true,
  },
  {
    source: "/buclizine-hcl-bp-ep",
    destination: "/products/buclizine-hcl",
    permanent: true,
  },
  {
    source: "/diclofenac-diethylamine-bp-ep",
    destination: "/products/diclofenac-diethylamine",
    permanent: true,
  },
  {
    source: "/clocinizine-hclnew-inh",
    destination: "/products/clocinizine-hcl",
    permanent: true,
  },
  {
    source: "/sodium-stearyl-fumaratelubricant-bp-usp",
    destination: "/products/sodium-stearyl-fumarate",
    permanent: true,
  },
  {
    source: "/thonzylamine-hcl-new-inh",
    destination: "/products/thonzylamine-hcl",
    permanent: true,
  },
  {
    source: "/iron-poly-sucrose-new-inh",
    destination: "/products/iron-poly-sucrose",
    permanent: true,
  },
  {
    source: "/chlophedianol-hcl-new-inh",
    destination: "/products/chlophedianol-hcl",
    permanent: true,
  },
  {
    source: "/products/chlorphenoxamine-chlophedianol-hcl",
    destination: "/products/chlophedianol-hcl",
    permanent: true,
  },
  {
    source: "/monobenzone-new-usp",
    destination: "/products/monobenzone",
    permanent: true,
  },
  {
    source: "/buzepidenew-inh",
    destination: "/products/buzepide",
    permanent: true,
  },
  {
    source: "/flunarizine-hcl-bp-ep",
    destination: "/products/flunarizine-hcl",
    permanent: true,
  },
  {
    source: "/umifenovir",
    destination: "/products/umifenovir",
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [72, 75],
    minimumCacheTTL: 31536000,
    unoptimized: false,
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;
