"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, navigation, companyNavigation } from "@/data/site";
import { Arrow } from "./ui";
import { Icon } from "./icons";

export function Wordmark({ className = "wordmark" }: { className?: string }) {
  return (
    <Link href="/" className={className} aria-label="KINT Consult Limited home">
      <Image
        src="/images/kint-mark.png"
        alt=""
        width={189}
        height={192}
        priority
        sizes="44px"
        className="brand-logo"
      />
      <span className="wordmark-text" aria-hidden="true">
        <span className="wordmark-name">KINT</span>
        <span className="wordmark-sub">CONSULT LIMITED</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
    const hero = document.querySelector(".hero");
    const update = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 76;
      setScrolled(window.scrollY > 8);
      setOverHero(
        Boolean(hero && hero.getBoundingClientRect().bottom > headerHeight),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open && !moreOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (moreOpen) {
        setMoreOpen(false);
        moreRef.current?.focus();
      } else {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setMoreOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open, moreOpen]);

  const close = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  return (
    <header
      className="site-header"
      data-over-hero={overHero && !open}
      data-scrolled={scrolled}
      data-open={open}
      ref={headerRef}
    >
      <div className="container header-inner">
        <Wordmark />
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          <div
            className="header-more"
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null,
                )
              )
                setMoreOpen(false);
            }}
          >
            <button
              ref={moreRef}
              type="button"
              className="header-more-toggle"
              aria-expanded={moreOpen}
              aria-controls="company-navigation"
              data-active={companyNavigation.some((item) =>
                pathname.startsWith(item.href),
              )}
              onClick={() => setMoreOpen(!moreOpen)}
            >
              Company
              <Icon name="chevron" className="chevron" />
            </button>
            <div
              className="header-more-links"
              id="company-navigation"
              hidden={!moreOpen}
            >
              {companyNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    pathname.startsWith(item.href) ? "page" : undefined
                  }
                  onClick={close}
                >
                  {item.label}
                  <small>{item.note}</small>
                </Link>
              ))}
            </div>
          </div>
          <div className="header-actions">
            <a
              href={company.accountsUrl}
              className="header-signin"
              aria-label="Sign in to KINT Accounts"
            >
              <Icon name="lock" />
              <span>Sign in</span>
            </a>
            <Link
              href="/contact"
              className="button button-primary header-contact"
              onClick={close}
            >
              Contact
              <Arrow />
            </Link>
          </div>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          ref={toggleRef}
          aria-controls="main-navigation"
          aria-expanded={open}
          aria-label={open ? "Close" : "Menu"}
          onClick={() => {
            setOpen(!open);
            setMoreOpen(false);
          }}
        >
          <span className="menu-label">{open ? "Close" : "Menu"}</span>
          <span
            className={`menu-lines ${open ? "is-open" : ""}`}
            aria-hidden="true"
          >
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  );
}
