"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import EmailTrackedLink from "@/components/EmailTrackedLink";
import { Link as IntlLink } from "@/i18n/navigation";
import { ROUTES } from "@/lib/constants";

export default function Footer() {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: ROUTES.home, label: navT("home") },
    { href: ROUTES.about, label: navT("about") },
    { href: ROUTES.services, label: navT("services") },
    { href: ROUTES.blog, label: navT("blog") },
    { href: ROUTES.contact, label: navT("contact") },
  ];

  const serviceLinks = [
    { href: ROUTES.aiSolutions, label: t("servicesSolutions") },
    { href: ROUTES.aiConsulting, label: t("servicesAi") },
    { href: ROUTES.services, label: t("servicesArchitecture") },
    { href: ROUTES.productivity, label: t("servicesProductivity") },
    { href: ROUTES.quality, label: t("servicesQuality") },
  ];

  const headingClass = "mb-4 text-[13px] font-semibold text-[var(--ink)]";
  const linkClass =
    "text-[15px] text-[var(--ink-2)] underline-offset-[5px] transition-colors hover:text-[var(--ink)] hover:underline";

  return (
    <footer className="border-t border-[var(--rule-strong)] bg-white text-[var(--ink-2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 md:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand block */}
          <div className="md:col-span-4">
            <div className="mb-4 flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={128} height={128} className="h-6 w-6 object-contain" />
              <span translate="no" className="text-[20px] font-semibold tracking-[-0.01em] text-[var(--ink)] [font-stretch:112%]">
                HOTFIX d.o.o.
              </span>
            </div>
            <p className="mb-6 max-w-md text-[15px] leading-[1.6] text-[var(--ink-2)]">
              {t("description")}
            </p>
            <p className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[var(--ink)]">
              <span aria-hidden className="status-mark" />
              {t("availability")}
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className={headingClass}>{t("servicesHeading")}</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <IntlLink href={link.href} className={linkClass}>
                    {link.label}
                  </IntlLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className={headingClass}>{t("navigation")}</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <IntlLink href={link.href} className={linkClass}>
                    {link.label}
                  </IntlLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className={headingClass}>{t("contact")}</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <EmailTrackedLink
                  href="mailto:ops@hotfix-doo.com"
                  source="footer"
                  className="font-medium text-[var(--signal-ink)] underline decoration-1 underline-offset-[5px] transition-colors hover:text-[var(--signal-press)]"
                >
                  ops@hotfix-doo.com
                </EmailTrackedLink>
              </li>
              <li className="text-[var(--ink-2)]">{t("hours")}</li>
            </ul>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--rule)] pt-6 md:flex-row md:items-center md:justify-between">
          <p className="tabular text-[13px] text-[var(--ink-3)]">
            &copy; {currentYear} HOTFIX d.o.o.
            <span aria-hidden className="mx-2">/</span>
            {t("founded")}
            <span aria-hidden className="mx-2">/</span>
            {t("location")}
            <span aria-hidden className="mx-2">/</span>
            {t("rights")}
          </p>
          <div className="flex gap-6 text-[13px]">
            <IntlLink
              href={ROUTES.privacy}
              className="text-[var(--ink-3)] underline-offset-[5px] transition-colors hover:text-[var(--ink)] hover:underline"
            >
              {t("privacy")}
            </IntlLink>
            <IntlLink
              href={ROUTES.terms}
              className="text-[var(--ink-3)] underline-offset-[5px] transition-colors hover:text-[var(--ink)] hover:underline"
            >
              {t("terms")}
            </IntlLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
