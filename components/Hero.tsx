import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ArrowIcon from "@/components/ArrowIcon";
import ContactTrackedLink from "@/components/ContactTrackedLink";
import EmailTrackedLink from "@/components/EmailTrackedLink";
import { ROUTES } from "@/lib/constants";

/**
 * Splits the headline after its first clause ("… from Croatia — for EU …" or
 * "… iz Hrvatske, za …") so the lead can be set large. The text content of the
 * H1 stays exactly the translated string.
 */
function splitHeadline(headline: string): [string, string] {
  const match = /\s—\s|,\s/.exec(headline);
  if (!match || match.index === 0) return [headline, ""];
  const cut = match[0].startsWith(",") ? match.index + 1 : match.index;
  return [headline.slice(0, cut), headline.slice(cut)];
}

export default async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  const footer = await getTranslations({ locale, namespace: "footer" });
  const home = await getTranslations({ locale, namespace: "home" });

  const [lead, rest] = splitHeadline(t("subtitle"));

  const facts = [
    // `wide` facts are left out of the compact phone masthead; the intro
    // paragraph states them too.
    { label: t("mastheadFounded"), value: t("mastheadFoundedValue"), wide: false },
    { label: t("mastheadBase"), value: footer("location"), wide: false },
    { label: t("mastheadFounder"), value: "Josip Budalić", wide: true },
    { label: t("mastheadHours"), value: t("mastheadHoursValue"), wide: false },
    { label: t("mastheadLanguages"), value: t("mastheadLanguagesValue"), wide: true },
  ];

  const steps = [t("startStep1"), t("startStep2"), t("startStep3")];

  return (
    <section className="bg-white" aria-labelledby="home-hero">
      {/* Masthead: the facts a buyer checks first. */}
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 md:pt-8 lg:px-8">
        <div aria-hidden className="masthead-rule h-px bg-[var(--rule-strong)]" />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-[var(--rule)] py-4 sm:grid-cols-3 sm:gap-y-4 sm:py-5 lg:grid-cols-6">
          {facts.map((fact) => (
            <div key={fact.label} className={`min-w-0 ${fact.wide ? "hidden sm:block" : ""}`}>
              <dt className="text-[12px] font-medium text-[var(--ink-3)]">{fact.label}</dt>
              <dd className="mt-1 text-[14px] font-medium leading-[1.35] text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
          <div className="min-w-0">
            <dt className="text-[12px] font-medium text-[var(--ink-3)]">{t("mastheadStatus")}</dt>
            <dd className="mt-1 flex items-center gap-2 text-[14px] font-medium leading-[1.35] text-[var(--ink)]">
              <span aria-hidden className="status-mark" />
              {footer("availability")}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-10 pb-16 sm:px-6 md:pt-16 md:pb-24 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-8 lg:pr-10">
          <h1 id="home-hero" className="text-[var(--ink)]">
            <span className="display-title block">{lead}</span>
            {rest ? (
              <span className="mt-6 block max-w-[36ch] text-[21px] font-normal leading-[1.35] tracking-[-0.01em] text-[var(--ink-2)] [font-stretch:100%] sm:text-[24px]">
                {rest}
              </span>
            ) : null}
          </h1>
          <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.65] text-[var(--ink-2)]">
            {t("description")}
          </p>
        </div>

        {/* Action panel: how an engagement starts, and the way to start it. */}
        <aside
          aria-labelledby="home-start"
          className="self-start border border-[var(--rule-strong)] bg-white lg:col-span-4"
        >
          <h2
            id="home-start"
            className="border-b border-[var(--rule)] px-6 py-4 text-[15px] font-semibold text-[var(--ink)]"
          >
            {t("startTitle")}
          </h2>
          <ol className="px-6 pt-2">
            {steps.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[1.75rem_1fr] gap-2 border-b border-[var(--rule)] py-4 text-[15px] leading-[1.5] text-[var(--ink-2)] last:border-b-0"
              >
                <span className="section-number pt-[0.2em]">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="space-y-4 px-6 pt-2 pb-6">
            <ContactTrackedLink
              href={ROUTES.contact}
              source="hero"
              className="button-primary-pill focus-ring w-full"
            >
              {home("ctaButton")}
              <ArrowIcon />
            </ContactTrackedLink>
            <p className="text-[14px] leading-[1.5] text-[var(--ink-3)]">
              {t("startEmail")}{" "}
              <EmailTrackedLink
                href="mailto:ops@hotfix-doo.com"
                source="hero"
                className="font-medium text-[var(--signal-ink)] underline decoration-1 underline-offset-[4px] hover:text-[var(--signal-press)]"
              >
                ops@hotfix-doo.com
              </EmailTrackedLink>
            </p>
            <Link
              href={ROUTES.services}
              className="link-arrow focus-ring text-[15px] font-semibold text-[var(--ink)] underline decoration-[var(--rule)] decoration-2 underline-offset-[5px] hover:decoration-[var(--signal)]"
            >
              {t("ctaServices")}
              <ArrowIcon className="ml-1.5" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
