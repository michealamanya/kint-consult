import {
  Hero,
  ServicesSection,
  WorkSection,
  IndustriesSection,
  HowWeWorkSection,
} from "@/components/home-sections";
import { ContactCta, JsonLd } from "@/components/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Business Systems, Research & Advisory",
  "KINT Consult sets up business systems and provides research and advisory for energy and industrial companies in Uganda.",
  "/",
);
export const revalidate = 60;
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WorkSection />
      <IndustriesSection />
      <HowWeWorkSection />
      <ContactCta />
      <JsonLd
        data={pageSchema(
          "KINT Consult",
          "/",
          "Business systems, research and advisory for energy and industrial companies in Uganda.",
        )}
      />
    </>
  );
}
