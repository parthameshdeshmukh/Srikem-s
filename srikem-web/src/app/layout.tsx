import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { FloatingEnquiry } from "@/components/FloatingEnquiry";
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
    default:
      "Srikem Laboratories | API Manufacturer in Mumbai, India Since 1994",
    template: "%s | Srikem Laboratories",
  },
  description:
    "Srikem Laboratories Pvt. Ltd. is a cGMP & ICH Q7 aligned API manufacturer in Mumbai, India (MIDC Taloja plant) with DSIR-approved R&D, supplying 25 APIs to 40+ countries since 1994.",
  keywords: [
    "Srikem Laboratories",
    "API manufacturer in Mumbai",
    "API manufacturer India",
    "Active Pharmaceutical Ingredients manufacturer",
    "cGMP API manufacturer Taloja",
    "ICH Q7 API supplier",
    "custom toll manufacturing API India",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: companyInfo.website,
    siteName: companyInfo.name,
    title: "Srikem Laboratories | API Manufacturer in Mumbai, India Since 1994",
    description:
      "cGMP & ICH Q7 aligned Active Pharmaceutical Ingredients manufacturer with a multi-purpose MIDC Taloja plant and DSIR-approved R&D facility.",
    images: [
      {
        url: "/images/hero-lab.jpg",
        width: 1200,
        height: 675,
        alt: "Srikem Laboratories API manufacturing facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Srikem Laboratories | API Manufacturer in Mumbai, India",
    description:
      "Manufacturer of cGMP & ICH Q7 aligned Active Pharmaceutical Ingredients supplying 40+ countries since 1994.",
    images: ["/images/hero-lab.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${companyInfo.website}/#organization`,
      name: companyInfo.name,
      alternateName: companyInfo.shortName,
      url: companyInfo.website,
      logo: {
        "@type": "ImageObject",
        url: `${companyInfo.website}/images/srikem-logo.png`,
      },
      foundingDate: String(companyInfo.founded),
      founder: {
        "@type": "Person",
        name: companyInfo.founder,
      },
      email: companyInfo.emails.info,
      telephone: companyInfo.phones[0],
      sameAs: [companyInfo.linkedin],
      areaServed: "Worldwide",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: companyInfo.phones[0],
          contactType: "sales",
          email: companyInfo.emails.sales,
          areaServed: "IN",
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          telephone: companyInfo.phones[1],
          contactType: "customer service",
          email: companyInfo.emails.info,
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
      ],
      location: [
        {
          "@type": "Place",
          name: `${companyInfo.shortName} — Head Office`,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${companyInfo.addresses.headOffice.line1}, ${companyInfo.addresses.headOffice.line2}`,
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "400071",
            addressCountry: "IN",
          },
        },
        {
          "@type": "Place",
          name: `${companyInfo.shortName} — MIDC Taloja Manufacturing Plant`,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${companyInfo.addresses.factory.line1}, ${companyInfo.addresses.factory.line2}`,
            addressLocality: "Navi Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "410208",
            addressCountry: "IN",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${companyInfo.website}/#website`,
      url: companyInfo.website,
      name: companyInfo.name,
      publisher: {
        "@id": `${companyInfo.website}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-QQSMDEYHLZ";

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
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
        </Script>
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
          <FloatingEnquiry />
        </MotionProvider>
      </body>
    </html>
  );
}
