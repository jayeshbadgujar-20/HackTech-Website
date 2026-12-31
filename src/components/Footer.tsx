import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { siteConfig } from "@/data/config";
import { services } from "@/data/services";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#072027] text-[#E6F4F5] border-t border-[#265965]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Logo & intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block opacity-75 hover:opacity-100 transition-opacity duration-700" aria-label="HackTech Home">
              <BrandLogo showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-fg-muted dark:text-[#B4BCC8] max-w-sm">
              {siteConfig.shortDescription}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackTech on Instagram"
                className="social-halo inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-border text-fg-muted hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(228,64,95,0.5)] transition-all duration-[5500ms] ease-out"
              >
                <FaInstagram className="w-[18px] h-[18px]" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackTech on LinkedIn"
                className="social-halo inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-border text-fg-muted hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(10,102,194,0.5)] transition-all duration-[5500ms] ease-out"
              >
                <FaLinkedinIn className="w-[17px] h-[17px]" />
              </a>
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackTech on X"
                className="social-halo inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-border text-fg-muted hover:bg-white hover:border-white hover:text-black hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(230,244,245,0.32)] transition-all duration-[5500ms] ease-out"
              >
                <FaXTwitter className="w-[16px] h-[16px]" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackTech on YouTube"
                className="social-halo inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-border text-fg-muted hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(255,0,0,0.5)] transition-all duration-[5500ms] ease-out"
              >
                <FaYoutube className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent text-[#5CD6E0] font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="footer-link-fx text-fg-muted dark:text-[#D4DAE3]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="footer-link-fx text-fg-muted dark:text-[#D4DAE3]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="footer-link-fx text-fg-muted dark:text-[#D4DAE3]"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="footer-link-fx text-fg-muted dark:text-[#D4DAE3]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services (auto-populated from src/data/services.ts) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent text-[#5CD6E0] font-semibold">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="footer-link-fx text-fg-muted dark:text-[#D4DAE3] gap-2.5"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: service.accentDark }}
                      aria-hidden="true"
                    />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-accent text-[#5CD6E0] font-semibold">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-fg-muted dark:text-[#D4DAE3]">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent text-[#5CD6E0] shrink-0 mt-0.5" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-[#5CD6E0] hover:translate-x-1 transition-all duration-[5500ms] ease-out"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent text-[#5CD6E0] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[#5CD6E0] hover:translate-x-1 transition-all duration-[5500ms] ease-out break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent text-[#5CD6E0] shrink-0 mt-0.5" />
                <span className="text-fg-muted dark:text-[#B4BCC8] leading-relaxed">
                  {siteConfig.contact.cityStatePin}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-14 pt-6 border-t border-border dark:border-[#F2EFE8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-muted dark:text-[#9AA5B4]">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacy"
              className="footer-link-fx"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="footer-link-fx"
            >
              Terms of Use
            </Link>
            <Link
              href="/disclaimer"
              className="footer-link-fx"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
