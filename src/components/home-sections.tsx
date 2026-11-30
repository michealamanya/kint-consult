import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { company, industries, serviceGroups, solutions } from "@/data/site";
import { sectorImages } from "@/data/sector-images";
import { Arrow, Button, Container, Eyebrow } from "./ui";
import { Icon } from "./icons";
import { InsightList } from "./insight-list";
import { NeuralBackground } from "./neural-background";

const stagger = (index: number) => ({ "--stagger": index }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <NeuralBackground />
      <Container>
        <div className="hero-layout">
          <div className="hero-copy">
            <Link href="/kint-accounts" className="hero-badge">
              <b>New</b> KINT Accounts is live
              <Arrow />
            </Link>
            <h1 id="hero-title">
              Systems and insight for <em>Africa’s industrial economy.</em>
            </h1>
            <p className="hero-lead">
              KINT Consult helps energy, petroleum and mining businesses in
              Uganda run on connected systems, from Odoo ERP and Microsoft 365
              to cloud and reporting, and make decisions backed by sound
              research.
            </p>
            <div className="hero-actions">
              <Button href="/contact">Start a project</Button>
              <Link href="#what-we-do" className="button button-ghost">
                Explore services
              </Link>
            </div>
            <ul className="hero-proof" aria-label="How we work">
              <li>
                <Icon name="check" />
                Scope agreed before delivery
              </li>
              <li>
                <Icon name="check" />
                Research with traceable sources
              </li>
              <li>
                <Icon name="check" />
                Support after go-live
              </li>
            </ul>
          </div>
          <div className="hero-visual">
            <ProductWindow />
            <p className="hero-visual-caption">
              KINT Accounts dashboard. Figures are illustrative.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

const bars = [38, 52, 44, 66, 58, 74, 62, 86, 72, 94];

function ProductWindow() {
  return (
    <div className="product-window" aria-hidden="true">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>accounts.kintconsult.com</span>
      </div>
      <div className="window-body">
        <div className="window-side">
          <span>Dashboard</span>
          <span>Invoices</span>
          <span>Clients</span>
          <span>Suppliers</span>
          <span>Payroll</span>
          <span>Reports</span>
        </div>
        <div className="window-main">
          <div className="window-title">Financial position</div>
          <div className="window-kpis">
            <div>
              <small>Cash & bank</small>
              <strong>UGX 48.2M</strong>
            </div>
            <div>
              <small>Owed to you</small>
              <strong>UGX 12.6M</strong>
            </div>
            <div>
              <small>Profit (month)</small>
              <strong>UGX 9.4M</strong>
            </div>
          </div>
          <div className="window-chart">
            {bars.map((height, index) => (
              <span
                key={index}
                style={{ "--h": `${height}%`, "--i": index } as CSSProperties}
              />
            ))}
          </div>
          <div className="window-rows">
            <div>
              <b>INV-0142 · Client invoice</b>
              <em>Paid</em>
            </div>
            <div>
              <b>PO-0087 · Supplier order</b>
              <span>Approved</span>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-chip chip-a">
        <Icon name="invoice" />
        Invoice emailed to client
      </div>
      <div className="floating-chip chip-b">
        <Icon name="check" />
        Payment received
      </div>
    </div>
  );
}

const technologies = [
  "Odoo ERP",
  "Microsoft 365",
  "Cloud hosting",
  "Business automation",
  "Management dashboards",
  "Cybersecurity",
  "KINT Accounts",
  "Market research",
];

export function TechStrip() {
  return (
    <section className="tech-strip" aria-label="Platforms and capabilities">
      <Container>
        <p>What we work with</p>
        <div className="marquee">
          <div className="marquee-track">
            {[...technologies, ...technologies].map((item, index) => (
              <span key={index} aria-hidden={index >= technologies.length}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section" id="what-we-do">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2>
              The systems and know-how to <em>run a better business.</em>
            </h2>
            <p>
              Two practices, one team: digital systems that connect your
              operations, and advisory work that helps you see the market
              clearly.
            </p>
          </div>
          <Link href="/solutions" className="text-link">
            All services
            <Arrow />
          </Link>
        </div>
        <div className="service-groups">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <div className="service-group-head" data-reveal>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="grid-3">
                {group.slugs.map((slug, index) => {
                  const item = solutions.find((entry) => entry.slug === slug);
                  if (!item) return null;
                  return (
                    <Link
                      href={`/solutions/${item.slug}`}
                      className="card"
                      key={item.slug}
                      data-reveal
                      style={stagger(index % 3)}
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
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const accountsFeatures = [
  "Quotations, invoices and recurring billing",
  "Client payments and supplier bills",
  "Purchase orders with approvals",
  "General ledger and financial statements",
  "Payroll and budgets",
  "Invoices emailed from your own domain",
];

export function AccountsSpotlight() {
  return (
    <section className="section section-dark" aria-labelledby="accounts-title">
      <div className="glow" style={{ top: "-220px", right: "-180px" }} />
      <Container>
        <div className="spotlight">
          <div data-reveal>
            <Eyebrow light>Our platform</Eyebrow>
            <h2 id="accounts-title">
              KINT Accounts. <em>Finance that keeps up with the business.</em>
            </h2>
            <p className="section-lead">
              Our own accounting platform, built for how Ugandan companies work:
              UGX first, tax details on every document, and approvals where they
              matter.
            </p>
            <ul className="feature-list">
              {accountsFeatures.map((feature) => (
                <li key={feature}>
                  <Icon name="check" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="button-row">
              <Button href="/kint-accounts">Explore KINT Accounts</Button>
              <a href={company.accountsUrl} className="button button-ghost">
                Sign in
                <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="grid-2" aria-label="KINT Accounts highlights">
            {[
              {
                icon: "ledger",
                title: "Built for Uganda",
                copy: "UGX accounting with TIN and registration details on invoices and statements.",
              },
              {
                icon: "lock",
                title: "Secure by design",
                copy: "Role-based access, approval rights and two-factor sign-in.",
              },
              {
                icon: "mail",
                title: "Microsoft 365 email",
                copy: "Invoices and statements go out from your company mailbox.",
              },
              {
                icon: "automation-reporting",
                title: "Live reporting",
                copy: "Balances come straight from posted entries in the ledger.",
              },
            ].map((item, index) => (
              <div
                className="spotlight-card"
                key={item.title}
                data-reveal
                style={stagger(index)}
              >
                <span className="card-icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

const sectorTaglines: Record<string, string> = {
  petroleum: "Operations, suppliers and local content",
  energy: "Assets, projects and reporting",
  "minerals-mining": "Inventory, logistics and compliance",
  petrochemicals: "Processes, materials and supply chains",
};

export function IndustriesSection() {
  return (
    <section className="section section-soft">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2>
              Built around <em>the real economy.</em>
            </h2>
            <p>
              We start with petroleum and work across the sectors that share its
              suppliers, projects and data.
            </p>
          </div>
          <Link href="/industries" className="text-link">
            All industries
            <Arrow />
          </Link>
        </div>
        <div className="grid-4">
          {industries.map((item, index) => {
            const photo = sectorImages[item.slug as keyof typeof sectorImages];
            return (
              <Link
                href={`/industries/${item.slug}`}
                className="card sector-card"
                key={item.slug}
                data-reveal
                style={stagger(index)}
              >
                <div className="card-media">
                  {photo && (
                    <Image
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 720px) 92vw, (max-width: 1080px) 46vw, 300px"
                    />
                  )}
                </div>
                <div className="sector-overlay">
                  <span>0{index + 1}</span>
                  <h3>{item.shortTitle || item.title}</h3>
                  <p>{sectorTaglines[item.slug]}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const steps = [
  {
    title: "Discover",
    copy: "We learn how your teams work today, the systems you use and the outcome you need.",
  },
  {
    title: "Scope",
    copy: "We agree deliverables, timeline and cost in writing before any work starts.",
  },
  {
    title: "Deliver",
    copy: "We configure, build and migrate in short stages you review as we go.",
  },
  {
    title: "Support",
    copy: "We train your people, hand over clear documentation and stay on call.",
  },
];

export function ProcessSection() {
  return (
    <section className="section">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2>
              A clear path from <em>first call to go-live.</em>
            </h2>
          </div>
          <p className="heading-description">
            No surprises: you know what is being delivered, when, and what it
            costs.
          </p>
        </div>
        <ol className="process" data-reveal>
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="process-num">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
        <div className="teaser" data-reveal style={{ marginTop: 72 }}>
          <span className="card-icon">
            <Icon name="industrial-intelligence" />
          </span>
          <div>
            <h3>
              Coming next: KINT Intelligence{" "}
              <span className="status-tag">
                <span />
                In development
              </span>
            </h3>
            <p>
              A structured view of suppliers, projects and opportunities across
              Uganda’s petroleum and energy sectors.
            </p>
          </div>
          <Link href="/intelligence" className="text-link">
            Learn more
            <Arrow />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function InsightsSection() {
  return (
    <section className="section section-soft">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>Insights</Eyebrow>
            <h2>
              Practical thinking <em>from the work.</em>
            </h2>
          </div>
          <Link href="/insights" className="text-link">
            All insights
            <Arrow />
          </Link>
        </div>
        <div data-reveal>
          <InsightList />
        </div>
      </Container>
    </section>
  );
}
