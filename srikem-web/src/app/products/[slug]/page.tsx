import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { companyInfo } from "@/data/company";
import { categoryDescriptions, pharmacopoeiaGuides } from "@/data/knowledge";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} (${product.gradeLabel}) API Manufacturer in Mumbai, India`,
    description: `${product.name} (${product.gradeLabel}) ${product.category} Active Pharmaceutical Ingredient manufactured by Srikem Laboratories Pvt. Ltd. at MIDC Taloja, Mumbai, India under cGMP & ICH Q7 guidelines.`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} (${product.gradeLabel}) | Srikem Laboratories`,
      description: `${product.name} Active Pharmaceutical Ingredient supplied in ${product.gradeLabel} specifications.`,
      url: `${companyInfo.website}/products/${product.slug}`,
      images: ["/images/quality-lab.jpg"],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);
  const categoryInfo = categoryDescriptions[product.category];
  const productGradesInfo = product.grades
    .map((code) => pharmacopoeiaGuides.find((g) => g.code === code))
    .filter(Boolean);

  const productUrl = `${companyInfo.website}/products/${product.slug}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        category: product.category,
        description: product.description,
        url: productUrl,
        brand: {
          "@type": "Brand",
          name: companyInfo.shortName,
        },
        manufacturer: {
          "@type": "Organization",
          name: companyInfo.name,
          url: companyInfo.website,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: companyInfo.website,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${companyInfo.website}/products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: productUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <section className="relative bg-srikem-primary text-white py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-dots opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-300 hover:text-srikem-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Products</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-srikem-gold">
              {product.category}
            </span>
            <span className="text-slate-500">/</span>
            <span className="font-mono text-xs text-slate-200">
              {product.gradeLabel}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            {product.name}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {product.description}
          </p>
        </div>
      </section>

      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-3xl bg-white border border-border-hairline p-8 lg:p-10">
              <h2 className="font-display text-2xl font-semibold text-srikem-navy mb-6">
                Specifications Overview
              </h2>
              <dl className="divide-y divide-border-hairline text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-muted font-medium">Product Name</dt>
                  <dd className="sm:col-span-2 font-semibold text-srikem-navy">
                    {product.name}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-muted font-medium">Category</dt>
                  <dd className="sm:col-span-2 text-ink">
                    {product.category}
                    {categoryInfo && (
                      <p className="text-xs text-muted mt-1">
                        {categoryInfo.shortDesc} {categoryInfo.plainExample}
                      </p>
                    )}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-muted font-medium">Pharmacopoeia Grades</dt>
                  <dd className="sm:col-span-2 font-mono text-ink">
                    {product.gradeLabel}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-muted font-medium">Quality Alignment</dt>
                  <dd className="sm:col-span-2 text-ink">
                    cGMP &amp; ICH Q7 Guidelines
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-muted font-medium">Manufacturing Site</dt>
                  <dd className="sm:col-span-2 text-ink">
                    MIDC Taloja, Navi Mumbai – 410208, India
                  </dd>
                </div>
              </dl>
            </div>

            {/* Grade Guide Explainer for this API */}
            <div className="rounded-3xl bg-white border border-border-hairline p-8 lg:p-10 space-y-6">
              <div className="flex items-center gap-2 text-srikem-blue">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Understanding Available Grades
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {productGradesInfo.map((info) =>
                  info ? (
                    <div
                      key={info.code}
                      className="rounded-2xl bg-canvas p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold text-srikem-blue">
                          {info.code}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                          {info.region}
                        </span>
                      </div>
                      <p className="font-display text-sm font-semibold text-srikem-navy">
                        {info.fullName}
                      </p>
                      <p className="text-xs text-muted leading-relaxed">
                        {info.summary}
                      </p>
                    </div>
                  ) : null
                )}
              </div>
            </div>

            {related.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-srikem-navy">
                  Related {product.category} Products
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/products/${item.slug}`}
                      className="rounded-2xl bg-white border border-border-hairline p-6 hover:border-srikem-blue/40 hover:shadow-md transition-all"
                    >
                      <p className="font-display font-semibold text-srikem-navy">
                        {item.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {item.grades.join(" · ")}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-white border border-border-hairline p-8 sticky top-28 space-y-6">
              <div className="flex items-center gap-2 text-srikem-blue">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                  Commercial Enquiry
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-srikem-navy">
                Request specifications or quote for {product.name}
              </h3>
              <ol className="space-y-3 text-xs text-muted border-t border-b border-border-hairline py-4">
                <li>
                  <strong className="text-srikem-navy">1. Share requirement:</strong>{" "}
                  Grade ({product.grades.join("/")}), volume, and destination market.
                </li>
                <li>
                  <strong className="text-srikem-navy">2. Direct review:</strong>{" "}
                  Our sales desk responds with documentation &amp; availability.
                </li>
                <li>
                  <strong className="text-srikem-navy">3. Reliable dispatch:</strong>{" "}
                  Scheduled packaging &amp; supply from MIDC Taloja.
                </li>
              </ol>
              <Link
                href={`/contact?product=${encodeURIComponent(
                  product.name
                )}#enquiry`}
                className="group inline-flex items-center justify-center gap-2 w-full rounded-full bg-srikem-blue text-white px-5 py-3.5 text-sm font-semibold hover:bg-srikem-navy transition-colors"
              >
                <span>Enquire About {product.name}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <div className="text-xs text-muted space-y-1 text-center">
                <p>Sales: {companyInfo.emails.sales}</p>
                <p className="tabular-nums">Phone: {companyInfo.phones[0]}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
