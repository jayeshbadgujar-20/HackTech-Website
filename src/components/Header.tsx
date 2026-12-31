"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";

function normalizePath(path: string): string {
  if (!path) return "/";
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function Header() {
  const pathname = normalizePath(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sticky glass effect after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu and dropdown on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isServices = pathname === "/services" || pathname.startsWith("/services/");
  const isContact = pathname === "/contact";

  const navLinkClass = (active: boolean) =>
    `nav-link-fx text-[13px] tracking-[0.08em] uppercase font-medium ${active ? "text-accent" : "text-fg/85 hover:text-accent"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "glass-nav py-2.5" : "glass-nav py-3.5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="HackTech Home"
            className="inline-flex items-center min-h-[44px] focus-visible:outline-accent"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <Link href="/" prefetch data-active={isHome} className={navLinkClass(isHome)}>
              Home
            </Link>
            <Link href="/about" prefetch data-active={isAbout} className={navLinkClass(isAbout)}>
              About
            </Link>

            {/* Services Dropdown (auto-populated from src/data/services.ts) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`${navLinkClass(isServices)} gap-1.5 cursor-pointer`}
                data-active={isServices}
              >
                Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                role="menu"
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[320px] transition-all duration-200 ${servicesOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
              >
                <div className="glass-panel rounded-2xl p-2.5">
                  <Link
                    href="/services"
                    prefetch
                    role="menuitem"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-md text-[12px] tracking-[0.12em] uppercase text-accent hover:bg-surface-muted transition-colors font-medium"
                  >
                    All Services Overview
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <div className="h-px bg-border my-1.5" />
                  {services.map((service) => {
                    const active = pathname === `/services/${service.slug}` || pathname.startsWith(`/services/${service.slug}/`);
                    return (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        prefetch
                        role="menuitem"
                        className={`block px-3.5 py-3 rounded-md transition-all duration-[1600ms] ease-out hover:translate-x-1 ${active ? "bg-surface-muted" : "hover:bg-surface-muted"
                          }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: service.accentLight }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-sm text-fg">
                            {service.name}
                          </span>
                        </span>
                        {/* <span className="block text-xs text-fg-muted mt-1 pl-[18px] line-clamp-1">
                          {service.shortDescription}
                        </span> */}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link href="/contact" prefetch data-active={isContact} className={navLinkClass(isContact)}>
              Contact
            </Link>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            <MagneticButton className="hidden lg:inline-flex">
              <Link
                href="/contact#enquiry-form"
                className="btn-shine inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-accent text-on-accent text-[12px] tracking-[0.12em] uppercase font-semibold hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(92,214,224,0.55)] transition-all duration-[1600ms] ease-out whitespace-nowrap"
              >
                Get a Quote
              </Link>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border bg-surface/80 text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Full-Screen Mobile Menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`fixed inset-0 z-[70] lg:hidden transition-all duration-300 ${mobileOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="absolute inset-0 bg-bg/98 backdrop-blur-xl flex flex-col">
          <div className="px-5 sm:px-8 py-2.5 border-b border-border flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center min-h-[44px]"
            >
              <BrandLogo />
            </Link>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border bg-surface text-fg hover:border-accent hover:text-accent hover:rotate-90 transition-all duration-[1600ms] ease-out cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-1"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`font-serif text-2xl sm:text-3xl py-2.5 border-b border-border/60 transition-colors ${isHome ? "text-accent" : "text-fg hover:text-accent"
                }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`font-serif text-2xl sm:text-3xl py-2.5 border-b border-border/60 transition-colors ${isAbout ? "text-accent" : "text-fg hover:text-accent"
                }`}
            >
              About
            </Link>

            <div className="border-b border-border/60">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between font-serif text-2xl sm:text-3xl py-2.5 cursor-pointer transition-colors ${isServices ? "text-accent" : "text-fg hover:text-accent"
                  }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-2 flex flex-col gap-0.5">
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[40px] flex items-center text-xs uppercase tracking-[0.14em] text-accent font-medium"
                  >
                    All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center gap-3 text-base text-fg/90 hover:text-accent transition-colors"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: service.accentLight }}
                        aria-hidden="true"
                      />
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`font-serif text-2xl sm:text-3xl py-2.5 border-b border-border/60 transition-colors ${isContact ? "text-accent" : "text-fg hover:text-accent"
                }`}
            >
              Contact
            </Link>

            <div className="mt-5 pt-2">
              <Link
                href="/contact#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center min-h-[52px] rounded-md bg-accent text-on-accent text-sm tracking-[0.14em] uppercase font-semibold hover:bg-accent-hover transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
