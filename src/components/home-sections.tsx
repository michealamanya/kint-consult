import Image from "next/image";
import Link from "next/link";
import { industries, solutions } from "@/data/site";
import { sectorImages } from "@/data/sector-images";
import { Arrow, Button, Container, Eyebrow } from "./ui";
import { BrandVisual } from "./brand-visual";

export function Hero() {
  return (
    <section className="hero hero-photo-hero">
      <Image
        src={sectorImages.energy.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-photo"
      />
      <Container>
        <div className="hero-layout">
          <div className="hero-copy">
            <Eyebrow light>KINT Consult · Kampala, Uganda</Eyebrow>
            <h1>
              Business systems, research and advisory for Uganda’s energy and
              industrial companies.
            </h1>
            <p>
              We set up Odoo, Microsoft 365 and websites, and help firms win
              work in the oil, gas and mining supply chain.
            </p>
            <div className="hero-actions">
              <Button href="/contact">Book a call</Button>
              <Link href="#services" className="text-link hero-services-link">
                See our services
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const serviceGroups = [
  {
    title: "Digital systems",
    summary: "Business systems set up, connected and supported.",
    slugs: [
      "erp-odoo",
      "cloud-infrastructure",
      "software-platforms",
      "automation-reporting",
      "ai-data",
      "cybersecurity-governance",
    ],
  },
  {
    title: "Research and advisory",
    summary: "Evidence and plans for your next commercial step.",
    slugs: [
      "market-opportunity",
      "feasibility-research",
      "local-content-compliance",
      "supplier-investor-readiness",
      "business-advisory",
    ],
  },
  {
    title: "Data and registry services",
    summary: "Organised information your team can maintain and use.",
    slugs: ["data-registry"],
  },
];

export function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <Container>
        <div className="section-heading">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2>Three ways we help.</h2>
          </div>
          <Link href="/solutions" className="text-link">
            All services
            <Arrow diagonal />
          </Link>
        </div>
        <div className="service-groups">
          {serviceGroups.map((group) => (
            <article className="service-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.summary}</p>
              <ul>
                {group.slugs.map((slug) => {
                  const item = solutions.find((entry) => entry.slug === slug);
                  if (!item) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/solutions/${slug}`}>
                        {item.title}
                        <Arrow diagonal />
                      </Link>
                    </li>
                  );
                })}
              </ul>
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
  },
  {
    client: "NatGas Uganda",
    summary: "Company website.",
    href: "https://natgasuganda.com",
    site: "natgasuganda.com",
  },
];

export function WorkSection() {
  return (
    <section className="work-section">
      <Container>
        <div className="section-heading">
          <div>
            <Eyebrow>Our work</Eyebrow>
            <h2>Recent projects.</h2>
          </div>
          <Link href="/projects" className="text-link">
            How we run projects
            <Arrow diagonal />
          </Link>
        </div>
        <div className="work-grid">
          {work.map((item) => (
            <article className="work-card" key={item.client}>
              <h3>{item.client}</h3>
              <p>{item.summary}</p>
              <a href={item.href} className="text-link">
                {item.site}
                <Arrow diagonal />
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="industries-section">
      <Container>
        <div className="section-heading">
          <div>
            <Eyebrow>Our industrial focus</Eyebrow>
            <h2>
              Built around the
              <br />
              real economy.
            </h2>
          </div>
          <Link href="/industries" className="text-link">
            Explore our sectors
            <Arrow diagonal />
          </Link>
        </div>
        <div className="sector-index">
          {industries.map((item, index) => (
            <Link
              className="sector-item"
              href={`/industries/${item.slug}`}
              key={item.slug}
            >
              <span className="sector-number">0{index + 1}</span>
              <BrandVisual
                kind={
                  item.slug as
                    | "petroleum"
                    | "energy"
                    | "minerals-mining"
                    | "petrochemicals"
                }
              />
              <div>
                <h3>{item.shortTitle || item.title}</h3>
                <p>
                  {
                    [
                      "Operations & supply chains",
                      "Assets & infrastructure",
                      "Resources & logistics",
                      "Processes & materials",
                    ][index]
                  }
                </p>
              </div>
              <Arrow diagonal />
            </Link>
          ))}
        </div>
        <p className="section-note">
          Starting with petroleum. Expanding into connected sectors.
        </p>
      </Container>
    </section>
  );
}

const steps = [
  {
    title: "Scope",
    text: "We agree the problem, the deliverables and the outcomes before work starts.",
  },
  {
    title: "Deliver",
    text: "We build, research or advise, with a review at each milestone.",
  },
  {
    title: "Support",
    text: "We train your team and stay on hand after handover.",
  },
];

export function HowWeWorkSection() {
  return (
    <section className="how-section">
      <Container>
        <h2>How we work.</h2>
        <ol className="how-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
