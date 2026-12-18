"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { useState } from "react";
import ContactTrackedLink from "@/components/ContactTrackedLink";
import LanguagePicker from "@/components/LanguagePicker";
import { ROUTES } from "@/lib/constants";

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: t("home"), href: ROUTES.home },
    { name: t("about"), href: ROUTES.about },
    { name: t("services"), href: ROUTES.services },
    { name: t("blog"), href: ROUTES.blog },
    { name: t("contact"), href: ROUTES.contact },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[var(--rule)] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <ContactTrackedLink
            href={ROUTES.home}
            source="navbar_logo"
            className="flex items-center gap-2.5 focus-ring"
          >
            <Image
              src="/logo.png"
              alt="HOTFIX d.o.o. logo"
              width={128}
              height={128}
              priority
              className="h-5 w-5 object-contain sm:h-6 sm:w-6"
            />
            <span translate="no" className="whitespace-nowrap text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)] [font-stretch:112%] sm:text-[18px]">
              HOTFIX d.o.o.
            </span>
          </ContactTrackedLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-x-7">
            {navigation.map((item) => (
              <ContactTrackedLink
                key={item.name}
                href={item.href}
                source="navbar"
                aria-current={pathname === item.href ? "page" : undefined}
                className={`focus-ring py-1 text-[15px] font-medium underline-offset-[6px] transition-colors ${
                  pathname === item.href
                    ? "text-[var(--ink)] underline decoration-[var(--signal)] decoration-2"
                    : "text-[var(--ink-2)] hover:text-[var(--ink)] hover:underline hover:decoration-[var(--rule)] hover:decoration-2"
                }`}
              >
                {item.name}
              </ContactTrackedLink>
            ))}
            <LanguagePicker />
            <ContactTrackedLink
              href={ROUTES.contact}
              source="navbar"
              className="button-ink focus-ring min-h-10 whitespace-nowrap px-4 text-[14px]"
            >
              {t("cta")}
            </ContactTrackedLink>
          </div>

          {/* Mobile menu button + language picker */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguagePicker />
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              className="focus-ring flex min-h-11 min-w-11 items-center justify-center text-[var(--ink)] hover:bg-[var(--paper-2)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">
                {mobileMenuOpen ? t("closeMenu") : t("openMenu")}
              </span>
              {mobileMenuOpen ? (
                <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--rule)] bg-white">
          <div className="px-4 pb-5 sm:px-6">
            {navigation.map((item) => (
              <ContactTrackedLink
                key={item.name}
                href={item.href}
                source="navbar_mobile"
                aria-current={pathname === item.href ? "page" : undefined}
                className={`flex items-center justify-between border-b border-[var(--rule)] py-3.5 text-[17px] font-medium ${
                  pathname === item.href
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
                {pathname === item.href ? <span aria-hidden className="status-mark" /> : null}
              </ContactTrackedLink>
            ))}
            <ContactTrackedLink
              href={ROUTES.contact}
              source="navbar_mobile"
              className="button-primary-pill mt-5 w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("cta")}
            </ContactTrackedLink>
          </div>
        </div>
      )}
    </nav>
  );
}
