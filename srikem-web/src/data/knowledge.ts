import type { PharmacopoeiaGrade } from "@/data/products";

export interface GradeGuide {
  code: PharmacopoeiaGrade;
  fullName: string;
  region: string;
  summary: string;
  whyItMatters: string;
}

export const pharmacopoeiaGuides: GradeGuide[] = [
  {
    code: "BP",
    fullName: "British Pharmacopoeia",
    region: "United Kingdom & Commonwealth",
    summary:
      "The official collection of quality standards for UK medicinal substances and active pharmaceutical ingredients.",
    whyItMatters:
      "Widely referenced across the UK, Africa, Middle East, and Asia for import registration and quality verification.",
  },
  {
    code: "EP",
    fullName: "European Pharmacopoeia",
    region: "European Union & Council of Europe",
    summary:
      "Legally binding quality benchmarks published by the EDQM covering identity, purity, and potency of APIs.",
    whyItMatters:
      "Essential reference standard for pharmaceutical manufacturers supplying European and harmonized export markets.",
  },
  {
    code: "USP",
    fullName: "United States Pharmacopeia",
    region: "United States & Global",
    summary:
      "Scientifically recognized public standards establishing identity, strength, quality, and purity specifications.",
    whyItMatters:
      "One of the most broadly accepted global benchmarks for API procurement and international formulation development.",
  },
  {
    code: "IP",
    fullName: "Indian Pharmacopoeia",
    region: "India",
    summary:
      "The statutory standard published by the Indian Pharmacopoeia Commission (IPC) governing drugs sold in India.",
    whyItMatters:
      "Core compliance reference for domestic Indian pharmaceutical formulations and vendor qualification.",
  },
  {
    code: "JP",
    fullName: "Japanese Pharmacopoeia",
    region: "Japan",
    summary:
      "Official pharmacopoeia establishing analytical methods and purity limits for medicinal compounds in Japan.",
    whyItMatters:
      "Demonstrates stringent analytical alignment for specialty APIs supplied into high-precision markets.",
  },
  {
    code: "INH",
    fullName: "In-House Specification",
    region: "Custom / Client-Aligned",
    summary:
      "Validated internal analytical specifications developed when a compound or grade has no single matching monograph.",
    whyItMatters:
      "Enables consistent batch quality for specialized, emerging, or customer-specific API and cosmetic applications.",
  },
];

export const categoryDescriptions: Record<
  string,
  {
    shortDesc: string;
    plainExample: string;
  }
> = {
  Antifungal: {
    shortDesc: "Active ingredients formulated to treat fungal infections.",
    plainExample: "Commonly used in topical creams, solutions, and treatments.",
  },
  Antihistamine: {
    shortDesc:
      "Compounds widely formulated for allergy, motion, and related therapies.",
    plainExample:
      "Srikem’s largest therapeutic group across BP, EP, USP, and INH grades.",
  },
  Antiviral: {
    shortDesc:
      "Active ingredients used in the treatment of influenza and respiratory viruses.",
    plainExample:
      "Includes Umifenovir from Srikem’s newer antiviral portfolio.",
  },
  Dermatology: {
    shortDesc:
      "Specialized skincare and medicinal topical active pharmaceutical ingredients.",
    plainExample: "Includes pharmaceutical and selected cosmetic-grade actives.",
  },
  Analgesic: {
    shortDesc: "Compounds formulated for pain and inflammation relief.",
    plainExample: "Widely used in topical analgesic gels and formulations.",
  },
  Excipient: {
    shortDesc:
      "High-purity inactive ingredients essential for tablet manufacturing.",
    plainExample: "Lubricant excipients ensure smooth, uniform tablet compression.",
  },
  "Specialty API": {
    shortDesc:
      "Targeted active ingredients and niche compounds for specialized needs.",
    plainExample: "Produced with focused organic synthesis and strict QA control.",
  },
};

export interface ProcessStage {
  step: string;
  phase: string;
  title: string;
  summary: string;
  details: string[];
}

export const moleculeJourney: ProcessStage[] = [
  {
    step: "01",
    phase: "Discovery & Feasibility",
    title: "R&D Assessment",
    summary:
      "Evaluating synthesis routes, patent timelines, and analytical requirements at our DSIR-approved R&D facility.",
    details: [
      "Existing commercial APIs & expiring patents",
      "Novel APIs, excipients & custom molecule requests",
    ],
  },
  {
    step: "02",
    phase: "Synthesis Engineering",
    title: "Process Development",
    summary:
      "Refining multi-step organic chemistry for reproducible purity, safety, and efficient commercial scale-up.",
    details: [
      "Custom & toll manufacturing route adaptation",
      "Alignment with statutory safety & MPCB norms",
    ],
  },
  {
    step: "03",
    phase: "Production",
    title: "Multi-Purpose cGMP Synthesis",
    summary:
      "Batch manufacturing at our MIDC Taloja facility following disciplined cGMP and ICH Q7 operational standards.",
    details: [
      "Complex organic synthesis capabilities",
      "Controlled packaging & batch documentation",
    ],
  },
  {
    step: "04",
    phase: "Release & Delivery",
    title: "Quality Release & Global Supply",
    summary:
      "Verifying pharmacopoeia specifications and delivering on committed schedules to partners across 40+ countries.",
    details: [
      "BP / EP / IP / USP / JP / INH grade testing",
      "Reliable export & domestic vendor supply",
    ],
  },
];

export interface GlossaryItem {
  term: string;
  fullForm: string;
  plainExplanation: string;
  srikemContext: string;
}

export const pharmaGlossary: GlossaryItem[] = [
  {
    term: "API",
    fullForm: "Active Pharmaceutical Ingredient",
    plainExplanation:
      "The biologically active chemical substance inside a medicine (tablet, cream, gel, or capsule) that actually delivers the intended therapeutic effect.",
    srikemContext:
      "Srikem manufactures and supplies 25 API products and pharmacopoeia grades as its core business since 1994.",
  },
  {
    term: "Excipient",
    fullForm: "Pharmaceutical Functional Ingredient",
    plainExplanation:
      "A carefully controlled non-active substance (such as a lubricant) that helps a medicine stay stable, hold its shape, and manufacture reliably.",
    srikemContext:
      "Srikem produces Sodium Stearyl Fumarate (BP/USP), a trusted tablet lubricant excipient.",
  },
  {
    term: "cGMP",
    fullForm: "Current Good Manufacturing Practice",
    plainExplanation:
      "A strict system of procedures, documentation, hygiene, and facility controls that ensures every batch of a pharmaceutical ingredient meets the same quality bar.",
    srikemContext:
      "All Srikem operations are aligned with cGMP standards to guarantee consistent product excellence.",
  },
  {
    term: "ICH Q7",
    fullForm: "International Council for Harmonisation Guideline Q7",
    plainExplanation:
      "The globally recognized quality guideline specifically written for manufacturing Active Pharmaceutical Ingredients safely and consistently.",
    srikemContext:
      "Srikem aligns its quality systems with ICH Q7 to serve top domestic and international pharma partners.",
  },
  {
    term: "DSIR",
    fullForm: "Department of Scientific and Industrial Research",
    plainExplanation:
      "Government of India body that formally recognizes qualifying industrial research and development facilities for structured scientific innovation.",
    srikemContext:
      "Srikem operates a DSIR-approved R&D facility supporting commercial molecules, excipients, and custom development.",
  },
  {
    term: "Custom / Toll",
    fullForm: "Custom & Toll Manufacturing",
    plainExplanation:
      "Contract manufacturing where a company synthesizes a client’s specific molecule, either developing the process (custom) or manufacturing using client inputs/designs (toll).",
    srikemContext:
      "Srikem’s multi-purpose plant at MIDC Taloja supports both custom and toll manufacturing requests.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "What is an Active Pharmaceutical Ingredient (API)?",
    answer:
      "An API is the core active ingredient in any medicine that produces the intended health effect, for example, Clotrimazole inside an antifungal cream or Tretinoin inside a dermatological formulation. Pharmaceutical brands combine APIs with excipients to produce finished tablets, creams, and gels.",
  },
  {
    question: "What do grades like BP, EP, IP, USP, JP, and INH mean?",
    answer:
      "These codes identify the official quality rulebook (pharmacopoeia) a product conforms to: British (BP), European (EP), Indian (IP), United States (USP), Japanese (JP), or validated In-House (INH) specifications. Choosing the right grade depends on the target country where the final medicine will be marketed.",
  },
  {
    question: "Can Srikem manufacture custom molecules or work on a toll basis?",
    answer:
      "Yes. Our multi-purpose facility at MIDC Taloja, Navi Mumbai is equipped for complex organic synthesis and supports custom and toll manufacturing tailored to client requirements, backed by our DSIR-approved R&D facility.",
  },
  {
    question: "Which quality standards do Srikem Laboratories follow?",
    answer:
      "Srikem operates in alignment with Current Good Manufacturing Practice (cGMP) standards and international ICH Q7 guidelines. Our plant operations also comply with the State Licensing Authority (SLA), Maharashtra Pollution Control Board (MPCB), and Health & Safety Authorities.",
  },
  {
    question: "How can I request product specifications, pricing, or samples?",
    answer:
      "Use the Business Enquiry form on our Contact page, click 'Enquire' next to any API in the Product Catalogue, email sales@srikem.com, or call +91-9082414536 / +91-9324393727.",
  },
  {
    question: "How do I apply for a career opportunity at Srikem Laboratories?",
    answer:
      "We welcome resumes and work profiles from qualified professionals across manufacturing, R&D, quality, and corporate functions. Please email your CV directly to info@srikem.com.",
  },
];

export const careerDepartments = [
  {
    title: "Production & Organic Synthesis",
    summary:
      "Operating multi-purpose manufacturing lines, reaction monitoring, batch execution, and plant safety at MIDC Taloja.",
  },
  {
    title: "Research & Development",
    summary:
      "Developing synthesis routes, supporting commercial APIs, novel excipients, and custom client molecules at our DSIR-approved R&D facility.",
  },
  {
    title: "Quality Assurance & Control",
    summary:
      "Analytical testing against BP, EP, IP, USP, JP, and INH specifications, documentation review, and cGMP / ICH Q7 compliance.",
  },
  {
    title: "Regulatory, Supply & Corporate",
    summary:
      "Supporting domestic and global exports across 40+ countries, vendor coordination, and commercial operations from our Chembur Head Office.",
  },
];
