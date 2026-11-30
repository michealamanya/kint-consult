import Link from "next/link";
import type { CSSProperties } from "react";
import { company } from "@/data/site";
import {
  Arrow,
  Breadcrumbs,
  Button,
  ContactCta,
  Container,
  Eyebrow,
  JsonLd,
} from "@/components/ui";
import { Icon } from "@/components/icons";
import { pageMetadata, pageSchema } from "@/lib/seo";

const description =
  "KINT Accounts is an online accounting platform for Ugandan businesses: quotations, invoices, payments, suppliers, purchase orders, payroll, budgets and financial statements in one place.";

export const metadata = pageMetadata(
  "KINT Accounts: Online Accounting for Ugandan Businesses",
  description,
  "/kint-accounts",
);

const modules = [
  {
    icon: "invoice",
    title: "Sales and invoicing",
    copy: "Quotations that convert to invoices, recurring invoices, credit notes and client statements.",
  },
  {
    icon: "check",
    title: "Payments received",
    copy: "Record client payments against invoices and see exactly who still owes you.",
  },
  {
    icon: "supplier-investor-readiness",
    title: "Suppliers and purchases",
    copy: "Purchase orders with approvals, supplier bills and what you owe at a glance.",
  },
  {
    icon: "ledger",
    title: "General ledger",
    copy: "Double-entry books with a chart of accounts, journals and locked periods.",
  },
  {
    icon: "automation-reporting",
    title: "Reports and statements",
    copy: "Profit and loss, balance sheet and cash position, straight from posted entries.",
  },
  {
    icon: "user",
    title: "Payroll and budgets",
    copy: "Run payroll and track spending against the budget you set for the year.",
  },
];

const assurances = [
  {
    icon: "lock",
    title: "Access you control",
    copy: "Each person gets their own login and role. Administrators decide who can approve.",
  },
  {
    icon: "cybersecurity-governance",
    title: "Two-factor sign-in",
    copy: "Add a second step at sign-in so a stolen password is not enough.",
  },
  {
    icon: "mail",
    title: "Your own email domain",
    copy: "Invoices and statements are sent from your company mailbox through Microsoft 365.",
  },
];

const faqs = [
  {
    q: "Who is KINT Accounts for?",
    a: "Small and growing businesses in Uganda that want invoicing, payables, payroll and proper double-entry books in one place, without spreadsheets.",
  },
  {
    q: "Does it handle Ugandan details?",
    a: "Yes. Books are kept in Uganda shillings, and your TIN, registration number and address appear on invoices and statements. Talk to us about your EFRIS obligations and we will advise on the right setup.",
  },
  {
    q: "Is our data secure?",
    a: "KINT Accounts runs on servers managed by KINT, over encrypted connections, with role-based access, approvals and two-factor sign-in.",
  },
  {
    q: "How do we get started?",
    a: "Contact us. We set up your organisation, chart of accounts and users, bring in your opening balances and train your team.",
  },
];

export default function KintAccountsPage() {
  return (
    <>
      <section className="product-hero">
        <Container>
          <Breadcrumbs
            items={[{ label: "KINT Accounts", href: "/kint-accounts" }]}
          />
          <div className="product-hero-grid">
            <div>
              <Eyebrow light>KINT Accounts</Eyebrow>
              <h1>
                Online accounting, <em>built for Ugandan business.</em>
              </h1>
              <p className="hero-lead">
                Quote, invoice, pay suppliers, run payroll and see your true
                financial position, all from one secure platform run by KINT.
              </p>
              <div className="hero-actions">
                <Button href="/contact?area=KINT%20Accounts">
                  Request a demo
                </Button>
                <a href={company.accountsUrl} className="button button-ghost">
                  Sign in
                  <Arrow diagonal />
                </a>
              </div>
            </div>
            <ul className="product-stats" aria-label="At a glance">
              <li>
                <strong>UGX</strong>
                <span>Books kept in Uganda shillings</span>
              </li>
              <li>
                <strong>6</strong>
                <span>Modules from quote to statements</span>
              </li>
              <li>
                <strong>2FA</strong>
                <span>Two-factor sign-in available</span>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-heading" data-reveal>
            <div>
              <Eyebrow>What’s included</Eyebrow>
              <h2>
                Everything from the first quote <em>to the year-end report.</em>
              </h2>
            </div>
          </div>
          <div className="grid-3">
            {modules.map((item, index) => (
              <div
                className="card card-hover"
                key={item.title}
                data-reveal
                style={{ "--stagger": index % 3 } as CSSProperties}
              >
                <div className="card-body">
                  <span className="card-icon">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <div className="section-heading" data-reveal>
            <div>
              <Eyebrow>Security and control</Eyebrow>
              <h2>
                Your books, <em>protected.</em>
              </h2>
            </div>
          </div>
          <div className="pillars" data-reveal>
            {assurances.map((item) => (
              <div key={item.title}>
                <span className="card-icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="container-narrow">
          <div className="section-heading section-heading-center" data-reveal>
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2>Frequently asked</h2>
            </div>
          </div>
          <div className="faq" data-reveal>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <Icon name="chevron" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="section-note" style={{ textAlign: "center" }}>
            Already a customer?{" "}
            <a className="text-link" href={company.accountsUrl}>
              Sign in to KINT Accounts
            </a>{" "}
            or read the help centre after signing in. Need something else?{" "}
            <Link className="text-link" href="/contact?area=KINT%20Accounts">
              Contact us
            </Link>
            .
          </p>
        </Container>
      </section>

      <ContactCta />

      <JsonLd
        data={pageSchema("KINT Accounts", "/kint-accounts", description)}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "KINT Accounts",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Accounting",
          operatingSystem: "Web",
          url: company.accountsUrl,
          description,
          inLanguage: "en-UG",
          publisher: { "@id": `${company.url}/#organization` },
          featureList: modules.map((item) => item.title).join(", "),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </>
  );
}
