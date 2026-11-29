import type { Metadata } from "next";
import { Karla, Roboto } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { services } from "@/lib/content";

// Matches photo.ptdesign.net: Roboto headings, Arial body.
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto", display: "swap" });
const karla = Karla({ subsets: ["latin"], weight: "700", variable: "--font-karla", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Drone Photography & Aerial Video in Phoenix, AZ | PT Design",
    template: "%s | PT Design Drone Photo & Video, Phoenix",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.fullName,
    locale: "en_US",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.fullName,
  url: site.url,
  logo: `${site.url}/brand/pt-design-logo.png`,
  image: `${site.url}/brand/pt-design-logo.png`,
  description: site.description,
  ...(site.email ? { email: site.email } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Phoenix" },
    { "@type": "AdministrativeArea", name: "Maricopa County, Arizona" },
  ],
  founder: {
    "@type": "Person",
    name: site.owner,
    jobTitle: "Architectural photographer and FAA Part 107 certified drone pilot",
  },
  knowsAbout: [
    "Drone photography",
    "Aerial video",
    "Construction progress photography",
    "Architectural photography",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Drone photography and video services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.short },
    })),
  },
  sameAs: [site.photographyUrl, site.instagram.url],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${roboto.variable} ${karla.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <JsonLd data={businessJsonLd} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
