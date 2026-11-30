import Link from "next/link";
import type { CSSProperties } from "react";
import { company, serviceGroups, solutions } from "@/data/site";
import { Icon } from "@/components/icons";
import {
  Arrow,
  ContactCta,
  Container,
  Eyebrow,
  JsonLd,
  PageIntro,
} from "@/components/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

const description =
  "Odoo ERP, software, cloud, automation and cybersecurity, plus business advisory, market research, supplier readiness, local content support and data services for Ugandan industry.";

export const metadata = pageMetadata(
  "Services: Digital Systems, Advisory & Research",
  description,
  "/solutions",
);

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title="Digital systems and advisory, under one roof."
        description={description}
        crumbs={[{ label: "Services", href: "/solutions" }]}
      />
      {serviceGroups.map((group, groupIndex) => (
        <section
          className={`section ${groupIndex % 2 ? "section-soft" : ""}`}
          key={group.id}
          id={group.id}
        >
          <Container>
            <div className="section-heading" data-reveal>
              <div>
                <Eyebrow>{`0${groupIndex + 1} / ${group.title}`}</Eyebrow>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>
            <div className="grid-3">
              {group.slugs.map((slug, index) => {
                const item = solutions.find((entry) => entry.slug === slug);
                if (!item) return null;
                return (
                  <Link
                    href={`/solutions/${item.slug}`}
                    className="card topic-card"
                    key={item.slug}
                    data-reveal
                    style={{ "--stagger": index % 3 } as CSSProperties}
                  >
                    <div className="card-body">
                      <span className="card-icon">
                        <Icon name={item.slug} />
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <span className="card-footer">
                        Learn more
                        <Arrow />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      ))}
      <section className="feature-band">
        <Container>
          <div>
            <Eyebrow>Our platform</Eyebrow>
            <h2>
              Need accounting software? <em>Meet KINT Accounts.</em>
            </h2>
          </div>
          <div>
            <p>
              Invoicing, payments, suppliers, payroll and financial statements
              for Ugandan businesses, set up and supported by KINT.
            </p>
            <Link href="/kint-accounts" className="text-link">
              Explore KINT Accounts
              <Arrow />
            </Link>
          </div>
        </Container>
      </section>
      <div className="section-spacer" />
      <ContactCta />
      <JsonLd data={pageSchema("Services", "/solutions", description)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "KINT Consult services",
          itemListElement: serviceGroups
            .flatMap((group) => group.slugs)
            .map((slug, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${company.url}/solutions/${slug}`,
              name: solutions.find((entry) => entry.slug === slug)?.title,
            })),
        }}
      />
    </>
  );
}
