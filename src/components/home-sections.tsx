import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { company, industries, serviceGroups, solutions } from "@/data/site";
import { sectorImages } from "@/data/sector-images";
import { Arrow, Button, Container, Eyebrow } from "./ui";
import { Icon } from "./icons";
import { InsightList } from "./insight-list";

const stagger = (index: number) => ({ "--stagger": index }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero hero-photo-hero" aria-labelledby="hero-title">
      <Image
        src={sectorImages.energy.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-photo"
      />
      <Container>
        <div className="hero-copy">
          <Eyebrow light>KINT Consult · Kampala, Uganda</Eyebrow>
          <h1 id="hero-title">
            Business systems, research and advisory for{" "}
            <em>Uganda’s energy and industrial companies.</em>
          </h1>
          <p className="hero-lead">
            We set up Odoo, Microsoft 365 and websites, and help firms win work
            in the oil, gas and mining supply chain.
          </p>
          <div className="hero-actions">
            <Button href="/contact">Book a call</Button>
            <Link href="#services" className="button button-ghost">
              See our services
            </Link>
          </div>
          <ul className="hero-proof" aria-label="How we work">
            <li>
              <Icon name="check" />
              Scope agreed before work starts
            </li>
            <li>
              <Icon name="check" />A review at each milestone
            </li>
            <li>
              <Icon name="check" />
              Support after handover
            </li>
          </ul>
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
    <section className="section services-section" id="services">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2>
              Three ways <em>we help.</em>
            </h2>
          </div>
          <Link href="/solutions" className="text-link">
            All services
            <Arrow />
          </Link>
        </div>
        <div className="service-groups">
          {serviceGroups.map((group, index) => (
            <article
              className="card service-group"
              key={group.id}
              data-reveal
              style={stagger(index)}
            >
              <div className="card-body">
                <span className="card-icon">
                  <Icon name={group.slugs[0]} />
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>
                  {group.slugs.map((slug) => {
                    const item = solutions.find((entry) => entry.slug === slug);
                    if (!item) return null;
                    return (
                      <li key={slug}>
                        <Link href={`/solutions/${slug}`}>
                          {item.title}
                          <Arrow />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

const work = [
  {
    client: "ADAL Energies",
    summary: "Website, Microsoft 365 and Odoo.",
    href: "https://adalenergies.com",
    site: "adalenergies.com",
    tags: ["Website", "Microsoft 365", "Odoo"],
  },
  {
    client: "NatGas Uganda",
    summary: "Company website.",
    href: "https://natgasuganda.com",
    site: "natgasuganda.com",
    tags: ["Website"],
  },
];

export function WorkSection() {
  return (
    <section className="section section-soft work-section">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>Our work</Eyebrow>
            <h2>
              Recent <em>projects.</em>
            </h2>
          </div>
          <Link href="/projects" className="text-link">
            How we run projects
            <Arrow />
          </Link>
        </div>
        <div className="grid-2 work-grid">
          {work.map((item, index) => (
            <article
              className="card card-hover work-card"
              key={item.client}
              data-reveal
              style={stagger(index)}
            >
              <div className="card-body">
                <span className="work-monogram" aria-hidden="true">
                  {item.client
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </span>
                <h3>{item.client}</h3>
                <p>{item.summary}</p>
                <ul className="tag-list" aria-label="Delivered">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a href={item.href} className="text-link card-footer">
                  {item.site}
                  <Arrow diagonal />
                </a>
              </div>
            </article>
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
          <div className="spotlight-visual" data-reveal>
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

const sectorTaglines: Record<string, string> = {
  petroleum: "Operations, suppliers and local content",
  energy: "Assets, projects and reporting",
  "minerals-mining": "Inventory, logistics and compliance",
  petrochemicals: "Processes, materials and supply chains",
};

export function IndustriesSection() {
  return (
    <section className="section industries-section">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>Our industrial focus</Eyebrow>
            <h2>
              Built around <em>the real economy.</em>
            </h2>
            <p>
              We start with petroleum and work across the sectors that share its
              suppliers, projects and data.
            </p>
          </div>
          <Link href="/industries" className="text-link">
            Explore our sectors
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
    title: "Scope",
    copy: "We agree the problem, the deliverables and the outcomes before work starts.",
  },
  {
    title: "Deliver",
    copy: "We build, research or advise, with a review at each milestone.",
  },
  {
    title: "Support",
    copy: "We train your team and stay on hand after handover.",
  },
];

export function HowWeWorkSection() {
  return (
    <section className="section section-soft how-section">
      <Container>
        <div className="section-heading" data-reveal>
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2>
              How we <em>work.</em>
            </h2>
          </div>
          <p className="heading-description">
            You know what is being delivered, when, and what it costs.
          </p>
        </div>
        <ol className="process how-steps" data-reveal>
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
