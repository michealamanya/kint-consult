import {
  Hero,
  TechStrip,
  ServicesSection,
  WorkSection,
  AccountsSpotlight,
  IndustriesSection,
  HowWeWorkSection,
} from "@/components/home-sections";
import { ContactCta, JsonLd } from "@/components/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

const description =
  "KINT Consult sets up Odoo, Microsoft 365 and websites, runs the KINT Accounts finance platform, and provides research and advisory for energy and industrial companies in Uganda.";

export const metadata = pageMetadata(
  "Business Systems, Research & Advisory",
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
      <WorkSection />
      <AccountsSpotlight />
      <IndustriesSection />
      <HowWeWorkSection />
      <div className="section-spacer" />
      <ContactCta />
      <JsonLd data={pageSchema("KINT Consult", "/", description)} />
    </>
  );
}
