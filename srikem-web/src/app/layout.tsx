import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { companyInfo } from "@/data/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(companyInfo.website),
  title: {
    default: "Srikem Laboratories Pvt. Ltd. | Active Pharmaceutical Ingredients (APIs)",
    template: "%s | Srikem Laboratories",
  },
  description:
    "Founded in 1994, Srikem Laboratories Pvt. Ltd. manufactures and supplies Active Pharmaceutical Ingredients (APIs) to leading pharma companies in India and across 40+ countries.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: companyInfo.website,
    siteName: companyInfo.name,
    title: "Srikem Laboratories Pvt. Ltd. | API Manufacturer Since 1994",
    description:
      "cGMP & ICH Q7 aligned manufacturer of Active Pharmaceutical Ingredients with a DSIR-approved R&D facility and global reach across 40+ countries.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: companyInfo.name,
  url: companyInfo.website,
  logo: `${companyInfo.website}/images/srikem-logo.png`,
  foundingDate: String(companyInfo.founded),
  email: companyInfo.emails.info,
  telephone: companyInfo.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${companyInfo.addresses.headOffice.line1}, ${companyInfo.addresses.headOffice.line2}`,
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400071",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-canvas text-ink"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
