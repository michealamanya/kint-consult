import {
  Hero,
  TechStrip,
  ServicesSection,
  AccountsSpotlight,
  IndustriesSection,
  ProcessSection,
  InsightsSection,
} from "@/components/home-sections";
import { ContactCta, JsonLd } from "@/components/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

const description =
  "KINT Consult helps energy, petroleum and mining businesses in Uganda with Odoo ERP, Microsoft 365, cloud, reporting, market research and advisory, and runs the KINT Accounts finance platform.";

export const metadata = pageMetadata(
  "Business Systems, Research & Advisory in Uganda",
  description,
  "/",
);
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <ServicesSection />
      <AccountsSpotlight />
      <IndustriesSection />
      <ProcessSection />
      <InsightsSection />
      <div className="section-spacer" />
      <ContactCta />
      <JsonLd data={pageSchema("KINT Consult", "/", description)} />
    </>
  );
}
