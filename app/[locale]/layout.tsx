import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import {
  getOrganizationSchema,
  getWebsiteSchema,
  getLocalBusinessSchema,
  getFounderSchema,
} from "@/lib/structuredData";
import type { SiteLocale } from "@/lib/constants";

// Archivo with its width axis: body text at normal width, headings set
// semi-expanded via font-stretch. latin-ext covers Croatian.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Locale-aware meta keywords. Google ignores these for ranking, but other
// crawlers (Bing, DuckDuckGo) still read them as a topical signal, and a
// mismatched English list on an HR page hurts Google's locale inference.
//
// HR keywords target the Balkan market (HR + BA/RS via cross-intelligible
// terms). EN keywords reposition the EN site as a Croatia-based nearshore
// engineering partner instead of competing in the saturated global "AI
// consulting" query space.
const KEYWORDS_BY_LOCALE: Record<SiteLocale, string[]> = {
  hr: [
    "AI savjetovanje",
    "AI konzalting",
    "umjetna inteligencija",
    "software consulting",
    "razvoj softvera",
    "izrada softvera po mjeri",
    "Claude Code",
    "AI-assisted development",
    "modernizacija softvera",
    "softverska arhitektura",
    "softverska tvrtka",
    "GDPR usklađenost",
    "Zagreb",
    "Hrvatska",
    "HOTFIX d.o.o.",
    "Josip Budalić",
  ],
  en: [
    "nearshore consulting Croatia",
    "Croatia software consulting",
    "Balkans AI consultancy",
    "AI consulting Croatia",
    "Claude Code consulting",
    "nearshore software consulting",
    "Croatian software developers",
    "AI-assisted development consulting",
    "software architecture consulting",
    "software modernization consulting",
    "GDPR-compliant software development",
    "Zagreb consulting firm",
    "HOTFIX d.o.o.",
    "Josip Budalić",
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: SiteLocale = locale === "en" ? "en" : "hr";
  return {
    keywords: KEYWORDS_BY_LOCALE[loc],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "hr" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const loc = locale as SiteLocale;
  const htmlLang = loc === "hr" ? "hr-HR" : "en";

  return (
    <html lang={htmlLang} className={archivo.variable}>
      <head>
        <StructuredData
          data={[
            getOrganizationSchema(loc),
            getWebsiteSchema(loc),
            getLocalBusinessSchema(loc),
            getFounderSchema(loc),
          ]}
        />
        {measurementId ? (
          // Count real visitors on the live domain only: local runs, Vercel
          // previews and automated browsers (Playwright, crawlers that set
          // navigator.webdriver) never load gtag, so window.gtag stays
          // undefined and lib/analytics.ts calls become no-ops. Our own
          // checks and visits opt out with ?analytics=off (remembered in
          // localStorage; ?analytics=on clears it).
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              (function () {
                var host = window.location.hostname;
                if ((host !== 'www.hotfix-doo.com' && host !== 'hotfix-doo.com') || navigator.webdriver) return;
                try {
                  var flag = new URLSearchParams(window.location.search).get('analytics');
                  if (flag === 'off') localStorage.setItem('hotfix_analytics_optout', '1');
                  if (flag === 'on') localStorage.removeItem('hotfix_analytics_optout');
                  if (localStorage.getItem('hotfix_analytics_optout') === '1') return;
                } catch (e) {}
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = window.gtag || gtag;
                gtag('js', new Date());
                gtag('config', '${measurementId}', {
                  anonymize_ip: true,
                  send_page_view: true
                });
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtag/js?id=${measurementId}';
                document.head.appendChild(s);
              })();
            `}
          </Script>
        ) : null}
      </head>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <AnalyticsProvider />
          <a href="#main" className="skip-link">
            {loc === "hr" ? "Preskoči na sadržaj" : "Skip to content"}
          </a>
          <Navbar />
          <main id="main" className="min-h-screen pt-16">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
