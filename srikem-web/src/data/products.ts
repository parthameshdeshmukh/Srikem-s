export type PharmacopoeiaGrade = "BP" | "EP" | "IP" | "USP" | "JP" | "INH";

export interface Product {
  slug: string;
  name: string;
  grades: PharmacopoeiaGrade[];
  gradeLabel: string;
  category:
    | "Antifungal"
    | "Antihistamine"
    | "Antiviral"
    | "Dermatology"
    | "Analgesic"
    | "Excipient"
    | "Specialty API";
  description: string;
  featured?: boolean;
}

export const productCategories = [
  "All",
  "Antifungal",
  "Antihistamine",
  "Antiviral",
  "Dermatology",
  "Analgesic",
  "Excipient",
  "Specialty API",
] as const;

export const allGrades: PharmacopoeiaGrade[] = [
  "BP",
  "EP",
  "IP",
  "USP",
  "JP",
  "INH",
];

/**
 * Verified product portfolio sourced from https://srikem.com/
 * Descriptions remain factual and restrained — exact technical datasheets
 * can be appended directly from the existing WordPress catalog export.
 */
export const products: Product[] = [
  {
    slug: "clotrimazole",
    name: "Clotrimazole",
    grades: ["BP", "EP", "IP", "USP"],
    gradeLabel: "BP / EP / IP / USP",
    category: "Antifungal",
    description:
      "Active Pharmaceutical Ingredient manufactured in accordance with BP, EP, IP, and USP pharmacopoeia specifications.",
    featured: true,
  },
  {
    slug: "bifonazole",
    name: "Bifonazole",
    grades: ["BP", "EP", "JP"],
    gradeLabel: "BP / EP / JP",
    category: "Antifungal",
    description:
      "Active Pharmaceutical Ingredient supplied to BP, EP, and JP pharmacopoeia grades.",
    featured: true,
  },
  {
    slug: "tretinoin",
    name: "Tretinoin",
    grades: ["BP", "USP"],
    gradeLabel: "BP / USP",
    category: "Dermatology",
    description:
      "High-purity dermatological Active Pharmaceutical Ingredient available in BP and USP grades.",
    featured: true,
  },
  {
    slug: "hydroxyzine-hcl",
    name: "Hydroxyzine HCL",
    grades: ["BP", "EP", "USP"],
    gradeLabel: "BP / EP / USP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured under cGMP and ICH Q7 guidelines in BP, EP, and USP grades.",
    featured: true,
  },
  {
    slug: "sodium-stearyl-fumarate",
    name: "Sodium Stearyl Fumarate",
    grades: ["BP", "USP"],
    gradeLabel: "BP / USP",
    category: "Excipient",
    description:
      "Pharmaceutical lubricant excipient manufactured in BP and USP grades.",
    featured: true,
  },
  {
    slug: "diclofenac-diethylamine",
    name: "Diclofenac Diethylamine",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Analgesic",
    description:
      "Active Pharmaceutical Ingredient conforming to BP and EP pharmacopoeia standards.",
    featured: true,
  },
  {
    slug: "meclizine-hcl",
    name: "Meclizine HCL",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient supplied to USP specifications.",
  },
  {
    slug: "meclizine-base",
    name: "Meclizine Base",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient supplied to in-house (INH) specifications.",
  },
  {
    slug: "meclozine-hcl",
    name: "Meclozine HCL",
    grades: ["EP"],
    gradeLabel: "EP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured to EP pharmacopoeia specifications.",
  },
  {
    slug: "permethrin",
    name: "Permethrin",
    grades: ["INH", "EP"],
    gradeLabel: "INH / EP (Medicine & Cosmetic)",
    category: "Dermatology",
    description:
      "Available in medicine and cosmetic grades conforming to INH and EP specifications.",
  },
  {
    slug: "cyclizine-hcl",
    name: "Cyclizine HCL",
    grades: ["BP", "USP", "EP"],
    gradeLabel: "BP / USP / EP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient supplied to BP, USP, and EP grades.",
  },
  {
    slug: "cyclizine-base",
    name: "Cyclizine Base",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Antihistamine",
    description:
      "Piperazine-derivative antihistamine used in the treatment of drug-induced vomiting (postoperative), migraine, and motion sickness (injectable grade).",
  },
  {
    slug: "chlorcyclizine-hcl",
    name: "Chlorcyclizine HCL",
    grades: ["BP"],
    gradeLabel: "BP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured to BP pharmacopoeia grade.",
  },
  {
    slug: "silver-sulphadiazine",
    name: "Silver Sulphadiazine",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Dermatology",
    description:
      "Active Pharmaceutical Ingredient supplied in accordance with USP specifications.",
  },
  {
    slug: "hydroxyzine-pamoate",
    name: "Hydroxyzine Pamoate",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured to USP specifications.",
  },
  {
    slug: "buclizine-hcl",
    name: "Buclizine HCL",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient available in BP and EP pharmacopoeia grades.",
  },
  {
    slug: "flunarizine-hcl",
    name: "Flunarizine HCL",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Specialty API",
    description:
      "Active Pharmaceutical Ingredient conforming to BP and EP standards.",
  },
  {
    slug: "clocinizine-hcl",
    name: "Clocinizine HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured to in-house (INH) specifications.",
  },
  {
    slug: "thonzylamine-hcl",
    name: "Thonzylamine HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient supplied to in-house (INH) specifications.",
  },
  {
    slug: "iron-poly-sucrose",
    name: "Iron Poly Sucrose",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Pharmaceutical ingredient supplied to in-house (INH) specifications.",
  },
  {
    slug: "chlorphenoxamine-chlophedianol-hcl",
    name: "Chlorphenoxamine / Chlophedianol HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Active Pharmaceutical Ingredient supplied to in-house (INH) specifications.",
  },
  {
    slug: "monobenzone",
    name: "Monobenzone",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Dermatology",
    description:
      "Active Pharmaceutical Ingredient manufactured to USP pharmacopoeia specifications.",
  },
  {
    slug: "buzepide",
    name: "Buzepide",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Active Pharmaceutical Ingredient supplied to in-house (INH) specifications.",
  },
  {
    slug: "umifenovir",
    name: "Umifenovir",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antiviral",
    description:
      "Antiviral Active Pharmaceutical Ingredient used for the treatment of influenza and other respiratory viruses.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}
