import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "./globals.css";
import "./clay.css";
import "./typography.css";
import "./visuals.css";
import "./responsive.css";
import "./hero-motion.css";
import "./home.css";
import { Header } from "@/components/header";
import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/ui";
import { company, industries, solutions } from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#25221c",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "KINT Consult | Business Systems, Research & Advisory",
    template: "%s | KINT Consult",
  },
  description: company.description,
  applicationName: "KINT Consult",
  keywords: [
    "KINT Consult",
    "Odoo ERP Uganda",
    "Microsoft 365 Uganda",
    "petroleum consulting Uganda",
    "local content compliance Uganda",
    "market research Uganda",
    "digital transformation Uganda",
  ],
  authors: [{ name: company.name, url: company.url }],
  creator: company.name,
  publisher: company.name,
  formatDetection: { telephone: true, email: true, address: false },
  // Next.js generates icon metadata from icon.tsx and apple-icon.tsx.
  robots: {
    index: process.env.SITE_ENV !== "staging",
    follow: process.env.SITE_ENV !== "staging",
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["Organization", "ProfessionalService"],
                "@id": `${company.url}/#organization`,
                name: company.name,
                alternateName: "KINT",
                url: company.url,
                description: company.description,
                logo: {
                  "@type": "ImageObject",
                  url: `${company.url}/images/kint-logo.jpg`,
                },
                image: `${company.url}/opengraph-image`,
                areaServed: [
                  { "@type": "Country", name: "Uganda" },
                  { "@type": "Place", name: "East Africa" },
                ],
                knowsAbout: [
                  ...industries.map((item) => item.title),
                  ...solutions
                    .filter((item) => item.slug !== "industrial-intelligence")
                    .map((item) => item.title),
                ],
                address: {
                  "@type": "PostalAddress",
                  ...(company.address
                    ? { streetAddress: company.address }
                    : {}),
                  addressCountry: "UG",
                },
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  email: company.email,
                  telephone: company.phone,
                  areaServed: "UG",
                  availableLanguage: ["en"],
                },
                ...(company.email ? { email: company.email } : {}),
                ...(company.phone ? { telephone: company.phone } : {}),
                ...(company.socialLinks.length
                  ? { sameAs: company.socialLinks.map((link) => link.url) }
                  : {}),
              },
              {
                "@type": "WebSite",
                "@id": `${company.url}/#website`,
                name: company.name,
                url: company.url,
                inLanguage: "en",
                publisher: { "@id": `${company.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
