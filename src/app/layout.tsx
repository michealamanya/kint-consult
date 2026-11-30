import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./site.css";
import { Header } from "@/components/header";
import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { RevealObserver } from "@/components/reveal";
import { JsonLd } from "@/components/ui";
import { company, industries, solutions } from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#12110e",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "KINT Consult | Business Systems, Research & Advisory in Uganda",
    template: "%s | KINT Consult",
  },
  description: company.description,
  applicationName: "KINT Consult",
  keywords: [
    "KINT Consult",
    "KINT Accounts",
    "Odoo ERP Uganda",
    "Microsoft 365 Uganda",
    "accounting software Uganda",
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
    <html lang="en-UG" suppressHydrationWarning>
      <head>
        {/* Marks the page as scripted so scroll reveals can start hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
        <RevealObserver />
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
                  url: `${company.url}/images/kint-logo.png`,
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
                ...(company.address
                  ? {
                      address: {
                        "@type": "PostalAddress",
                        streetAddress: company.address,
                        addressCountry: "UG",
                      },
                    }
                  : {
                      address: {
                        "@type": "PostalAddress",
                        addressCountry: "UG",
                      },
                    }),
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
                inLanguage: "en-UG",
                publisher: { "@id": `${company.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
