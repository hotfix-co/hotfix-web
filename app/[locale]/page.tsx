import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Hero from "@/components/Hero";
import ArrowIcon from "@/components/ArrowIcon";
import DocSection from "@/components/DocSection";
import EmailTrackedLink from "@/components/EmailTrackedLink";
import { Link } from "@/i18n/navigation";
import StructuredData from "@/components/StructuredData";
import ContactTrackedLink from "@/components/ContactTrackedLink";
import {
  getHomepageFAQSchema,
  getHomepageWebPageSchema,
} from "@/lib/structuredData";
import { ROUTES, BLOG_ARTICLE_ROUTES, type SiteLocale } from "@/lib/constants";
import {
  getLanguageAlternates,
  getLocalizedUrl,
} from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const canonicalUrl = getLocalizedUrl(ROUTES.home, isEn ? "en" : "hr");

  return {
    title: {
      absolute: isEn
        ? "HOTFIX d.o.o. — Nearshore AI & Software Consulting from Croatia"
        : "HOTFIX d.o.o. — AI i software consulting iz Hrvatske",
    },
    description: isEn
      ? "Croatia-based AI and software consulting firm. AI adoption, Claude Code workflows, software architecture, and modernization for product teams in the EU and US."
      : "Hrvatski AI i software consulting za produktne timove iz EU-a i SAD-a. Uvođenje Claude Code-a, softverska arhitektura, modernizacija i pouzdana isporuka.",
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(ROUTES.home),
    },
    openGraph: {
      url: canonicalUrl,
      type: "website",
      siteName: "HOTFIX d.o.o.",
      locale: isEn ? "en_US" : "hr_HR",
      title: isEn
        ? "HOTFIX d.o.o. — Nearshore AI & Software Consulting from Croatia"
        : "HOTFIX d.o.o. — AI i software consulting iz Hrvatske",
      description: isEn
        ? "AI and software consulting from Zagreb. AI adoption, Claude Code, architecture, and modernization for EU and US product teams."
        : "Uvođenje AI-ja, Claude Code workflowi, arhitektura, modernizacija i pouzdana isporuka — HOTFIX d.o.o., Zagreb. Za product timove iz EU-a i SAD-a.",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "HOTFIX d.o.o. — AI and software consulting",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isEn
        ? "HOTFIX d.o.o. — Nearshore AI & Software Consulting"
        : "HOTFIX d.o.o. — AI i software consulting",
      description: isEn
        ? "AI and software consulting from Croatia: AI adoption, Claude Code, architecture, modernization."
        : "AI i software consulting iz Hrvatske za product timove iz EU-a i SAD-a.",
      images: ["/opengraph-image"],
    },
    other: {
      "application-name": "HOTFIX d.o.o.",
      "apple-mobile-web-app-title": "HOTFIX d.o.o.",
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const loc: SiteLocale = locale === "en" ? "en" : "hr";

  const faqItems = [1, 2, 3, 4, 5, 6].map((i) => ({
    q: t(`faq${i}Q`),
    a: t(`faq${i}A`),
  }));

  const homepageSchemas = [
    getHomepageWebPageSchema(loc),
    getHomepageFAQSchema(loc, faqItems),
  ];

  const features = [
    { title: t("feature1Title"), description: t("feature1Desc") },
    { title: t("feature2Title"), description: t("feature2Desc") },
    { title: t("feature3Title"), description: t("feature3Desc") },
  ];

  const services = [
    {
      title: t("service1Title"),
      description: t("service1Desc"),
      cta: t("service1Cta"),
      href: ROUTES.aiConsulting,
    },
    {
      title: t("service2Title"),
      description: t("service2Desc"),
      cta: t("service2Cta"),
      href: ROUTES.services,
    },
    {
      title: t("service3Title"),
      description: t("service3Desc"),
      cta: t("service3Cta"),
      href: ROUTES.productivity,
    },
    {
      title: t("service4Title"),
      description: t("service4Desc"),
      cta: t("service4Cta"),
      href: ROUTES.quality,
    },
  ];

  const engagementTypes = [
    { title: t("engagement1Title"), desc: t("engagement1Desc") },
    { title: t("engagement2Title"), desc: t("engagement2Desc") },
    { title: t("engagement3Title"), desc: t("engagement3Desc") },
  ];

  const insights = [
    { title: t("insights1Title"), href: BLOG_ARTICLE_ROUTES.aiAdoption },
    { title: t("insights2Title"), href: BLOG_ARTICLE_ROUTES.softwareModernization },
    { title: t("insights3Title"), href: BLOG_ARTICLE_ROUTES.specDrivenDevelopment },
  ];

  // "1–3 weeks. Written assessment …" → duration + output.
  const splitEngagement = (desc: string) => {
    const cut = desc.indexOf(". ");
    return cut > 0
      ? { duration: desc.slice(0, cut), output: desc.slice(cut + 2) }
      : { duration: "", output: desc };
  };

  const readArticle = locale === "en" ? "Read article" : "Pročitajte članak";

  return (
    <>
      <StructuredData data={homepageSchemas} />
      <Hero locale={locale} />

      <DocSection number="01" id="why-choose-us" title={t("title")} lede={t("lede")}>
        <p className="max-w-[60ch] text-[19px] leading-[1.6] text-[var(--ink)] md:text-[20px]">
          {t("introBody")}
        </p>
        <div className="mt-12">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-2 border-t border-[var(--rule)] py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8"
            >
              <h3 className="text-[19px] leading-[1.3] text-[var(--ink)]">{feature.title}</h3>
              <p className="text-[16px] leading-[1.6] text-[var(--ink-2)]">{feature.description}</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        number="02"
        id="our-services"
        title={t("servicesTitle")}
        lede={t("servicesLede")}
        aside={
          <Link
            href={ROUTES.services}
            className="link-arrow focus-ring text-[15px] font-semibold text-[var(--ink)] underline decoration-[var(--rule)] decoration-2 underline-offset-[5px] hover:decoration-[var(--signal)]"
          >
            {t("viewServices")}
            <ArrowIcon className="ml-1.5" />
          </Link>
        }
      >
        <ul className="border-b border-[var(--rule)]">
          {services.map((service, index) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="index-row link-arrow focus-ring gap-3 py-7 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-0"
              >
                <span className="tabular pt-1 text-[14px] font-semibold text-[var(--ink-3)]">
                  2.{index + 1}
                </span>
                <div>
                  <h3 className="index-title text-[21px] leading-[1.25] text-[var(--ink)] md:text-[23px]">
                    {service.title}
                  </h3>
                  <span className="mt-3 block max-w-[62ch] text-[16px] leading-[1.6] text-[var(--ink-2)]">
                    {service.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--signal-ink)]">
                    {service.cta}
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection number="03" id="engagement-heading" title={t("engagementTitle")} lede={t("engagementBody")}>
        <div
          aria-hidden
          className="hidden gap-6 pb-3 text-[13px] font-medium text-[var(--ink-3)] md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,6fr)]"
        >
          <span>{t("tableFormat")}</span>
          <span>{t("tableDuration")}</span>
          <span>{t("tableOutput")}</span>
        </div>
        <ol className="border-b border-[var(--rule)]">
          {engagementTypes.map((engagement) => {
            const { duration, output } = splitEngagement(engagement.desc);
            return (
              <li
                key={engagement.title}
                className="grid gap-1.5 border-t border-[var(--rule-strong)] py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,6fr)] md:gap-6"
              >
                <h3 className="text-[19px] leading-[1.3] text-[var(--ink)]">{engagement.title}</h3>
                <p className="tabular text-[16px] font-semibold leading-[1.5] text-[var(--signal-ink)]">
                  {duration}
                </p>
                <p className="text-[16px] leading-[1.6] text-[var(--ink-2)]">{output}</p>
              </li>
            );
          })}
        </ol>
      </DocSection>

      <DocSection
        number="04"
        id="insights-heading"
        title={t("insightsTitle")}
        aside={
          <Link
            href={ROUTES.blog}
            className="link-arrow focus-ring text-[15px] font-semibold text-[var(--ink)] underline decoration-[var(--rule)] decoration-2 underline-offset-[5px] hover:decoration-[var(--signal)]"
          >
            {t("viewBlog")}
            <ArrowIcon className="ml-1.5" />
          </Link>
        }
      >
        <ul className="border-b border-[var(--rule)]">
          {insights.map((insight) => (
            <li key={insight.title}>
              <Link
                href={insight.href}
                className="index-row link-arrow focus-ring gap-3 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-8"
              >
                <h3 className="index-title text-[20px] leading-[1.3] text-[var(--ink)]">{insight.title}</h3>
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--signal-ink)]">
                  {readArticle}
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection number="05" id="faq-heading" title={t("faqTitle")}>
        <div className="border-b border-[var(--rule)]">
          {faqItems.map((item) => (
            <details key={item.q} className="group border-t border-[var(--rule)]">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[18px] font-semibold leading-[1.35] text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="mt-1.5 shrink-0 text-[var(--signal-ink)] transition-transform duration-200 group-open:rotate-45"
                >
                  <path d="M8 2.5v11M2.5 8h11" />
                </svg>
              </summary>
              <p className="max-w-[65ch] pb-6 text-[16px] leading-[1.65] text-[var(--ink-2)]">{item.a}</p>
            </details>
          ))}
        </div>
      </DocSection>

      <section className="bg-[var(--ink)] text-white" aria-labelledby="cta-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-8">
          <div className="lg:col-span-8">
            <h2
              id="cta-heading"
              className="max-w-[20ch] text-[34px] leading-[1.05] tracking-[-0.025em] text-white [font-stretch:112%] md:text-[48px]"
            >
              {t("ctaTitle")}
            </h2>
            <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.6] text-white/75">{t("ctaLede")}</p>
          </div>
          <div className="space-y-5 lg:col-span-4">
            <ContactTrackedLink
              href={ROUTES.contact}
              source="home_cta"
              className="button-primary-pill focus-ring w-full"
            >
              {t("ctaButton")}
              <ArrowIcon />
            </ContactTrackedLink>
            <p className="text-[15px] text-white/75">
              <EmailTrackedLink
                href="mailto:ops@hotfix-doo.com"
                source="home_cta"
                className="font-medium text-white underline decoration-white/40 decoration-1 underline-offset-[5px] hover:decoration-white"
              >
                ops@hotfix-doo.com
              </EmailTrackedLink>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
