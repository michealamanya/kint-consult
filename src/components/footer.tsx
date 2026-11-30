import Link from "next/link";
import {
  company,
  navigation,
  companyNavigation,
  industries,
} from "@/data/site";
import { Container, Arrow } from "./ui";
import { Wordmark } from "./header";

export function Footer() {
  const explore = [...navigation, ...companyNavigation].filter(
    (item) => !["/partners", "/careers"].includes(item.href),
  );
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-top">
          <div className="footer-brand">
            <Wordmark className="footer-wordmark" />
            <p>
              Business systems, research and advisory for Uganda’s energy,
              petroleum and industrial companies.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="footer-links">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Industries</h2>
            <ul className="footer-links">
              {industries.map((item) => (
                <li key={item.slug}>
                  <Link href={`/industries/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-connect">
            <h2>Get in touch</h2>
            {company.email && (
              <a href={`mailto:${company.email}`}>{company.email}</a>
            )}
            {company.phone && (
              <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                {company.phone}
              </a>
            )}
            {company.address && <p>{company.address}</p>}
            <a href={company.accountsUrl}>KINT Accounts sign in</a>
            <Link href="/contact" className="button button-primary">
              Contact KINT
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} KINT Consult Limited</p>
          <nav aria-label="Legal information" className="legal-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
