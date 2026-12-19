import { companyInfo } from "@/data/company";
import { products } from "@/data/products";

export const dynamic = "force-static";

export function GET() {
  const lastMod = new Date().toISOString().split("T")[0];

  const staticPaths = [
    { path: "", priority: "1.0" },
    { path: "/about", priority: "0.8" },
    { path: "/products", priority: "0.9" },
    { path: "/manufacturing", priority: "0.8" },
    { path: "/learn", priority: "0.8" },
    { path: "/careers", priority: "0.7" },
    { path: "/contact", priority: "0.8" },
  ];

  const productPaths = products.map((product) => ({
    path: `/products/${product.slug}`,
    priority: "0.7",
  }));

  const urls = [...staticPaths, ...productPaths]
    .map(
      ({ path, priority }) => `  <url>
    <loc>${companyInfo.website}${path}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
