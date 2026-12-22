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
 * Verified product portfolio & original therapeutic descriptions
 * sourced directly from https://srikem.com/
 */
export const products: Product[] = [
  {
    slug: "clotrimazole",
    name: "Clotrimazole",
    grades: ["BP", "EP", "IP", "USP"],
    gradeLabel: "BP / EP / IP / USP",
    category: "Antifungal",
    description:
      "Used to treat skin infections and fungal infections such as itching, ringworm, athlete’s foot, and Pityriasis.",
    featured: true,
  },
  {
    slug: "bifonazole",
    name: "Bifonazole",
    grades: ["BP", "EP", "JP"],
    gradeLabel: "BP / EP / JP",
    category: "Antifungal",
    description:
      "Imidazole antifungal drug used to treat topical fungal and yeast infections such as athlete’s foot, ringworm, and itching.",
    featured: true,
  },
  {
    slug: "tretinoin",
    name: "Tretinoin",
    grades: ["BP", "USP"],
    gradeLabel: "BP / USP",
    category: "Dermatology",
    description:
      "Derivative of Vitamin A (retinol) used to treat acne, photodamaged skin, and keratinization disorders (ichthyosis and keratosis follicularis). Also used as a differentiating agent in the treatment of Acute Promyelocytic Leukemia (APL).",
    featured: true,
  },
  {
    slug: "hydroxyzine-hcl",
    name: "Hydroxyzine HCL",
    grades: ["BP", "EP", "USP"],
    gradeLabel: "BP / EP / USP",
    category: "Antihistamine",
    description:
      "Antihistamine used in the treatment of chronic urticaria, dermatitis, histamine-mediated pruritus, nausea and vomiting, and (in combination with an opiate agonist) anxiolytic pain. Also effective as an antiemetic, for relief of anxiety and tension, and as a sedative. (Oral/Tablet)",
    featured: true,
  },
  {
    slug: "sodium-stearyl-fumarate",
    name: "Sodium Stearyl Fumarate",
    grades: ["BP", "USP"],
    gradeLabel: "BP / USP",
    category: "Excipient",
    description:
      "Inert, hydrophilic tablet lubricant useful where other lubricating agents (such as magnesium stearate) fail to provide tablets of adequate stability, hardness, content uniformity, disintegration, and dissolution rate.",
    featured: true,
  },
  {
    slug: "diclofenac-diethylamine",
    name: "Diclofenac Diethylamine",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Analgesic",
    description:
      "Acetic acid nonsteroidal anti-inflammatory drug (NSAID) with analgesic and antipyretic properties, used for the acute and chronic treatment of signs and symptoms of osteoarthritis and rheumatoid arthritis.",
    featured: true,
  },
  {
    slug: "meclizine-hcl",
    name: "Meclizine HCL",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Antihistamine",
    description:
      "Histamine H1 antagonist used in the treatment of nausea, vertigo, and motion sickness. (Oral/Tablet form)",
  },
  {
    slug: "meclizine-base",
    name: "Meclizine Base",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Histamine H1 antagonist used in the treatment of nausea, vertigo, and motion sickness. (Injectable)",
  },
  {
    slug: "meclozine-hcl",
    name: "Meclozine HCL",
    grades: ["EP", "BP"],
    gradeLabel: "EP / BP",
    category: "Antihistamine",
    description:
      "Histamine H1 antagonist (Meclizine) used in the treatment of nausea, vertigo, and motion sickness. (Oral/Tablet form)",
  },
  {
    slug: "permethrin",
    name: "Permethrin",
    grades: ["INH", "EP"],
    gradeLabel: "INH / EP (Medicine & Cosmetic)",
    category: "Dermatology",
    description:
      "Pyrethroid insecticide used in the treatment of lice infestations and scabies (Anti-scabies & Veterinary applications).",
  },
  {
    slug: "cyclizine-hcl",
    name: "Cyclizine HCL",
    grades: ["BP", "USP", "EP"],
    gradeLabel: "BP / USP / EP",
    category: "Antihistamine",
    description:
      "Piperazine-derivative antihistamine used in the treatment of drug-induced vomiting (postoperative), migraine, and motion sickness. (Oral/Tablet)",
  },
  {
    slug: "cyclizine-base",
    name: "Cyclizine Base",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Antihistamine",
    description:
      "Piperazine-derivative antihistamine used in the treatment of drug-induced vomiting (postoperative), migraine, and motion sickness. (Injectable)",
  },
  {
    slug: "chlorcyclizine-hcl",
    name: "Chlorcyclizine HCL",
    grades: ["BP"],
    gradeLabel: "BP",
    category: "Antihistamine",
    description:
      "First-generation phenylpiperazine class antihistamine used to treat urticaria, rhinitis, pruritus, and other allergy symptoms; also used as an antiemetic.",
  },
  {
    slug: "silver-sulphadiazine",
    name: "Silver Sulphadiazine",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Dermatology",
    description:
      "Sulpha-derivative topical antibacterial used primarily in the treatment of second- and third-degree burns.",
  },
  {
    slug: "hydroxyzine-pamoate",
    name: "Hydroxyzine Pamoate",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured in Mumbai, India under cGMP and ICH Q7 guidelines to USP pharmacopoeia specifications.",
  },
  {
    slug: "buclizine-hcl",
    name: "Buclizine HCL",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Antihistamine",
    description:
      "Used in the prevention and treatment of nausea, vomiting, and dizziness associated with motion sickness, and in the management of vertigo affecting the vestibular apparatus. (Oral/Tablet form)",
  },
  {
    slug: "flunarizine-hcl",
    name: "Flunarizine HCL",
    grades: ["BP", "EP"],
    gradeLabel: "BP / EP",
    category: "Specialty API",
    description:
      "Used in the prophylaxis of migraine, occlusive peripheral vascular disease, vertigo of central and peripheral origin, and as an adjuvant in epilepsy therapy. (Oral/Tablet)",
  },
  {
    slug: "clocinizine-hcl",
    name: "Clocinizine HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Antihistamine Active Pharmaceutical Ingredient manufactured to in-house (INH) specifications under cGMP and ICH Q7 guidelines.",
  },
  {
    slug: "thonzylamine-hcl",
    name: "Thonzylamine HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Antihistamine used for the symptomatic control of allergic rhinitis and other upper respiratory allergic symptoms.",
  },
  {
    slug: "iron-poly-sucrose",
    name: "Iron Poly Sucrose",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Hematinic compound (Iron Polysucrose) indicated for the treatment of iron deficiency anemia in patients with chronic kidney disease (CKD).",
  },
  {
    slug: "chlophedianol-hcl",
    name: "Chlophedianol HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Used in the treatment of dry cough, manufactured to in-house (INH) specifications.",
  },
  {
    slug: "chlorphenoxamine-hcl",
    name: "Chlorphenoxamine HCL",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Antihistamine",
    description:
      "Active Pharmaceutical Ingredient manufactured to in-house (INH) specifications under cGMP and ICH Q7 guidelines.",
  },
  {
    slug: "monobenzone",
    name: "Monobenzone",
    grades: ["USP"],
    gradeLabel: "USP",
    category: "Dermatology",
    description:
      "Monobenzyl ether of hydroquinone used medically as a depigmenting agent (vitiligo).",
  },
  {
    slug: "buzepide",
    name: "Buzepide",
    grades: ["INH"],
    gradeLabel: "INH",
    category: "Specialty API",
    description:
      "Buzepide Methiodide used for respiratory tract disorders and gastrointestinal disorders involving smooth muscle spasm.",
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
