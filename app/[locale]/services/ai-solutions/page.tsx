import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import ArrowIcon from "@/components/ArrowIcon";
import ContactTrackedLink from "@/components/ContactTrackedLink";
import DocSection from "@/components/DocSection";
import EmailTrackedLink from "@/components/EmailTrackedLink";
import StructuredData from "@/components/StructuredData";
import { Link } from "@/i18n/navigation";
import { ROUTES, type SiteLocale } from "@/lib/constants";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
} from "@/lib/structuredData";
import {
  getLanguageAlternates,
  getLocalizedPath,
  getLocalizedUrl,
} from "@/lib/seo";

export function generateStaticParams() {
  return [{ locale: "hr" }, { locale: "en" }];
}

type StartingPoint = {
  situation: string;
  detail: string;
  build: string;
  connects?: string;
  link?: { label: string; href: typeof ROUTES.aiConsulting };
};

type Row = { title: string; body: string };

const copy = {
  hr: {
    metaTitle: "AI rješenja i integracije za tvrtke — HOTFIX d.o.o.",
    metaDescription:
      "Custom AI rješenja za tvrtke, spojena na ERP, CRM, dokumente i interne alate. Od procjene i pilota do produkcije, s pravilima za podatke.",
    ogTitle: "AI rješenja i integracije za tvrtke | HOTFIX d.o.o.",
    keywords: [
      "AI rješenja za tvrtke",
      "AI integracija",
      "custom AI rješenja",
      "AI automatizacija poslovanja",
      "uvođenje umjetne inteligencije u tvrtku",
      "AI savjetovanje",
    ],
    breadcrumbHome: "Početna",
    breadcrumbServices: "Usluge",
    breadcrumbCurrent: "AI rješenja za tvrtke",
    serviceName: "AI rješenja i integracije za tvrtke",
    serviceDescription:
      "Custom AI rješenja i integracije: AI spojen na dokumente, ERP, CRM i interne alate, s testiranjem, praćenjem rada i pravilima o podacima.",
    heroTitle: "AI rješenja za tvrtke, ugrađena u sustave koje već koristite",
    heroLede:
      "Izrađujemo custom AI rješenja i integracije za tvrtke: AI odgovara na temelju vaših dokumenata, razvrstava upite ili izvlači podatke iz e-mailova i narudžbi, a rezultat predaje ERP-u, CRM-u ili internom alatu.",
    heroFounderBefore: "Svaki projekt vodi osnivač,",
    heroFounderAfter: ", a kod, dokumentacija i odluke na kraju ostaju vašem timu.",
    heroCta: "Dogovorite razgovor",
    heroSecondary: "Pogledajte što možemo izgraditi",
    solutionsTitle: "Koja AI rješenja izrađujemo za tvrtke",
    solutionsLede: "Krenite od posla koji tim danas radi ručno.",
    colSituation: "Polazna točka",
    colBuild: "Što gradimo",
    colConnects: "Spaja se na",
    startingPoints: [
      {
        situation: "Odgovore tražite po dokumentima",
        detail: "Pravilnici, ugovori, tehnička dokumentacija, stari e-mailovi.",
        build:
          "Asistent koji odgovara na temelju vaših dokumenata i navodi izvor. Testiramo ga i na pitanjima na koja dokumenti ne daju odgovor, kako bismo provjerili da tada kaže da odgovora nema.",
        connects: "Intranet, dijeljene mape, sustav za dokumente",
      },
      {
        situation: "Podatke prepisujete ručno",
        detail: "Iz e-mailova, narudžbi, ponuda ili računa u ERP ili tablicu.",
        build: "AI izvlači i provjerava podatke, a djelatnik ih potvrđuje prije unosa.",
        connects: "ERP, CRM ili baza, preko API-ja ili izvoza",
      },
      {
        situation: "Upiti čekaju na razvrstavanje",
        detail: "Kupci, partneri ili kolege pišu na nekoliko adresa.",
        build:
          "Razvrstavanje po temi i hitnosti, uz nacrt odgovora koji vaš djelatnik pregleda i pošalje.",
        connects: "E-mail, helpdesk, CRM",
      },
      {
        situation: "Vašoj aplikaciji treba AI funkcija",
        detail: "Pretraga, sažeci ili klasifikacija u alatu koji već razvijate.",
        build:
          "AI funkcija u vašoj aplikaciji, testirana na stvarnim primjerima prije nego što je dobiju korisnici.",
        connects: "Vaš backend i API",
      },
      {
        situation: "Razvojni tim želi raditi s AI alatima",
        detail: "Claude Code, Codex i slični alati u svakodnevnom razvoju.",
        build: "Pravila rada, review standardi i sigurnosna ograničenja za tim.",
        link: { label: "AI consulting za razvojne timove", href: ROUTES.aiConsulting },
      },
    ] satisfies StartingPoint[],
    exampleTitle: "Primjer: narudžba iz e-maila u ERP",
    exampleNote: "Opis toka rada, ne projekt klijenta.",
    exampleSteps: [
      "Kupac pošalje narudžbu u tijelu e-maila ili kao PDF u privitku.",
      "AI pročita artikle, količine i rok isporuke, a artikle upari sa šiframa iz vašeg ERP-a.",
      "U ERP-u nastaje nacrt narudžbe. Stavke u koje AI nije siguran označene su za provjeru.",
      "Djelatnik pregleda nacrt i potvrdi ga. Ispravci se bilježe, pa se vidi gdje AI griješi.",
    ],
    exampleCriterion:
      "Kriterij za pilot može biti, na primjer, udio narudžbi koje djelatnik potvrdi bez ispravka, s pragom koji dogovaramo u procjeni.",
    stripTitle: "Vaš proces nije na popisu?",
    stripBody:
      "U obrascu za kontakt opišite ga u dvije-tri rečenice: što ulazi, što izlazi i koliko se često ponavlja.",
    stripCta: "Opišite svoj proces",
    processTitle: "Kako izgleda uvođenje AI rješenja u tvrtku",
    processLede: "Rješenje proširujemo tek kad pilot zadovolji kriterij dogovoren u procjeni.",
    colStep: "Korak",
    colDuration: "Trajanje",
    colOutput: "Što dobivate",
    steps: [
      {
        title: "Procjena",
        duration: "1–3 tjedna",
        output:
          "Mapiramo proces, podatke i rizike te biramo jedan zadatak s mjerljivim kriterijem uspjeha. Dobivate pisanu procjenu s preporukom sljedećeg koraka.",
      },
      {
        title: "Pilot i produkcija",
        duration: "4–12 tjedana",
        output:
          "Gradimo manju verziju na vašim podacima i mjerimo je na unaprijed dogovorenim primjerima. Zatim dodajemo provjere, testove, praćenje rada i jasna zaduženja: tko odobrava, a tko prati greške. Projekt završava predajom koda, dokumentacije i zapisanih odluka, koji ostaju vašem timu.",
      },
      {
        title: "Savjetodavna podrška",
        duration: "Mjesečno, po izboru",
        output:
          "Nakon predaje možemo vam ostati na raspolaganju za odluke o arhitekturi i review te kao kontakt kad nešto zapne.",
      },
    ],
    notFitTitle: "Kada AI nije pravo rješenje",
    notFitLede: "U ovim slučajevima preporučit ćemo nešto drugo.",
    notFit: [
      {
        title: "Pravilo je jasno i uvijek isto",
        body: "Ako se odluka može zapisati kao nekoliko uvjeta, klasična automatizacija ili bolji obrazac za unos jeftiniji su i pouzdaniji od jezičnog modela.",
      },
      {
        title: "Podaci su razbacani ili ih nema",
        body: "Model na neurednim podacima često daje uvjerljive, ali netočne odgovore. Tada je prvi korak urediti podatke, a AI dolazi poslije.",
      },
      {
        title: "Greška je skupa, a nema tko provjeriti",
        body: "Ako pogrešan odgovor ima posljedice, a u procesu nema čovjeka koji ga potvrđuje, model ne bi smio odlučivati sam.",
      },
      {
        title: "Treba vam samo chatbot na webu",
        body: "Za standardna pitanja posjetitelja gotov alat obično je jeftiniji i brže se postavlja od rješenja izrađenog po mjeri.",
      },
    ] satisfies Row[],
    dataTitle: "Podaci, GDPR i kontrola",
    dataLede: "Pravila o podacima dogovaramo u procjeni, prije nego što pilot dobije pristup ijednom sustavu.",
    data: [
      {
        title: "Što smije izaći iz vaših sustava",
        body: "Za svaki izvor s vama određujemo koji podaci idu jezičnom modelu, gdje se obrađuju i koliko se čuvaju. Pri odabiru pružatelja modela gledamo i njegove uvjete obrade podataka.",
      },
      {
        title: "Tko vidi što",
        body: "Rješenje dobiva samo onaj pristup koji proces treba. Što se bilježi i koliko dugo, dogovaramo s vama, tako da se odluke mogu provjeriti bez gomilanja podataka.",
      },
      {
        title: "Pravni dio",
        body: "Pomažemo oko tehničke strane GDPR-a: privatnost po dizajnu, model prijetnji i revizijski trag. Pravnu procjenu daje vaš pravnik ili službenik za zaštitu podataka.",
      },
    ] satisfies Row[],
    dataLink: "Privatnost i kvaliteta",
    faqTitle: "Česta pitanja",
    faq: [
      {
        q: "Koliko košta AI rješenje za tvrtku?",
        a: "Nemamo cjenik jer cijena ovisi o procesu, podacima i sustavima na koje se rješenje spaja. Često je prvi korak procjena od 1 do 3 tjedna, a cijenu izrade dobivate u pisanom prijedlogu kad je opseg jasan. Uz izradu računajte i s tekućim troškom korištenja jezičnog modela i hostinga.",
      },
      {
        q: "Koliko traje uvođenje AI-ja u tvrtku?",
        a: "Od procjene do produkcije obično prođe 5 do 15 tjedana. Trajanje najviše ovisi o opsegu iz procjene, broju sustava na koje se rješenje spaja i urednosti podataka.",
      },
      {
        q: "Možete li AI povezati s našim ERP-om ili CRM-om?",
        a: "Ako sustav ima API, pristup bazi ili izvoz podataka, AI se može spojiti na njega. U procjeni provjeravamo što vaš sustav dopušta i gdje je potrebna ljudska potvrda.",
      },
      {
        q: "Trebamo li vlastiti AI model?",
        a: "Za zadatke opisane na ovoj stranici obično ne. Dovoljan je postojeći jezični model spojen na vaše podatke i pravila. Treba li vam nešto drugo zbog uvjeta obrade podataka, o tome zajedno odlučujemo tijekom procjene.",
      },
      {
        q: "Radite li s tvrtkama izvan Zagreba?",
        a: "Da. Radimo s tvrtkama u Hrvatskoj, ostatku EU-a i SAD-u, na hrvatskom i engleskom jeziku.",
      },
    ],
    ctaTitle: "Imate proces koji tim radi ručno?",
    ctaLede:
      "Prvi razgovor je kratak i ne obvezuje vas. Nakon njega dobivate pisani prijedlog s opsegom, rokovima i cijenom.",
    ctaButton: "Dogovorite razgovor",
  },
  en: {
    metaTitle: "Custom AI solutions and integrations — HOTFIX d.o.o.",
    metaDescription:
      "Custom AI solutions for businesses, connected to your ERP, CRM, documents, and internal tools. From assessment and pilot to production, with clear data rules.",
    ogTitle: "Custom AI solutions and integrations | HOTFIX d.o.o.",
    keywords: [
      "custom AI solutions",
      "AI integration",
      "AI solutions for businesses",
      "AI business automation",
      "AI implementation",
      "AI consulting",
    ],
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    breadcrumbCurrent: "Custom AI solutions",
    serviceName: "Custom AI solutions and integrations",
    serviceDescription:
      "Custom AI solutions and integrations: AI connected to documents, ERP, CRM, and internal tools, with testing, monitoring, and data rules.",
    heroTitle: "Custom AI solutions, built into the systems you already run",
    heroLede:
      "We build custom AI solutions and integrations for businesses: AI that answers from your documents, sorts incoming requests, or pulls data out of emails and orders, then hands the result to your ERP, CRM, or internal tool.",
    heroFounderBefore: "Every project is led by the founder,",
    heroFounderAfter: ", and the code, documentation, and decisions stay with your team.",
    heroCta: "Book a call",
    heroSecondary: "See what we can build",
    solutionsTitle: "The AI solutions we build for businesses",
    solutionsLede: "Start from the work your team does by hand today.",
    colSituation: "Starting point",
    colBuild: "What we build",
    colConnects: "Connects to",
    startingPoints: [
      {
        situation: "You search documents for answers",
        detail: "Policies, contracts, technical documentation, old email threads.",
        build:
          "An assistant that answers from your documents and cites the source. We also test it on questions the documents don't answer, to check that it says so when the answer isn't there.",
        connects: "Intranet, shared folders, document system",
      },
      {
        situation: "Data is retyped by hand",
        detail: "From emails, orders, quotes, or invoices into an ERP or a spreadsheet.",
        build: "AI extracts and checks the data, and a person confirms it before it is entered.",
        connects: "ERP, CRM, or database, through an API or export",
      },
      {
        situation: "Requests wait to be sorted",
        detail: "Customers, partners, or colleagues write to several inboxes.",
        build:
          "Sorting by topic and urgency, with a draft reply that someone on your team reviews and sends.",
        connects: "Email, helpdesk, CRM",
      },
      {
        situation: "Your application needs an AI feature",
        detail: "Search, summaries, or classification in a tool you already develop.",
        build:
          "An AI feature in your application, tested on real examples before your users get it.",
        connects: "Your backend and API",
      },
      {
        situation: "Your developers want to work with AI tools",
        detail: "Claude Code, Codex, and similar tools in day-to-day development.",
        build: "Working rules, review standards, and security boundaries for the team.",
        link: { label: "AI consulting for development teams", href: ROUTES.aiConsulting },
      },
    ] satisfies StartingPoint[],
    exampleTitle: "Example: from an emailed order to a draft in your ERP",
    exampleNote: "A description of the workflow, not a client project.",
    exampleSteps: [
      "A customer sends an order in the body of an email or as a PDF attachment.",
      "AI reads the items, quantities, and delivery date, and matches the items to the item codes in your ERP.",
      "A draft order appears in the ERP. Lines the AI is unsure about are flagged for review.",
      "A person reviews the draft and confirms it. Corrections are logged, so you can see where the AI gets things wrong.",
    ],
    exampleCriterion:
      "A pilot criterion could be, for example, the share of orders a person confirms without corrections, with the threshold agreed in the assessment.",
    stripTitle: "Your process isn't listed?",
    stripBody:
      "Describe it in the contact form in two or three sentences: what goes in, what comes out, and how often it repeats.",
    stripCta: "Describe your process",
    processTitle: "How an AI project runs, from assessment to production",
    processLede: "We expand the solution only after the pilot meets the criterion agreed in the assessment.",
    colStep: "Step",
    colDuration: "Duration",
    colOutput: "What you get",
    steps: [
      {
        title: "Assessment",
        duration: "1–3 weeks",
        output:
          "We map the process, data, and risks, and pick one task with a measurable success criterion. You get a written assessment with a recommended next step.",
      },
      {
        title: "Pilot and production",
        duration: "4–12 weeks",
        output:
          "We build a smaller version on your data and measure it against examples agreed in advance. Then we add checks, tests, monitoring, and clear responsibilities: who approves and who follows up on errors. The project ends with handover of the code, documentation, and recorded decisions, which stay with your team.",
      },
      {
        title: "Advisory support",
        duration: "Monthly, optional",
        output:
          "After handover we can stay on for architecture decisions and reviews, and as the person to call when something gets stuck.",
      },
    ],
    notFitTitle: "When AI is not the right answer",
    notFitLede: "In these cases we will recommend something else.",
    notFit: [
      {
        title: "The rule is clear and always the same",
        body: "If the decision can be written down as a few conditions, ordinary automation or a better input form is cheaper and more reliable than a language model.",
      },
      {
        title: "The data is scattered or missing",
        body: "A model working on messy data often gives convincing but wrong answers. The first step is then to clean up the data; AI comes after.",
      },
      {
        title: "A mistake is costly and nobody checks",
        body: "If a wrong answer has consequences and no person in the process confirms it, the model should not decide on its own.",
      },
      {
        title: "You only need a website chatbot",
        body: "For standard visitor questions, an off-the-shelf tool is usually cheaper and faster to set up than a custom build.",
      },
    ] satisfies Row[],
    dataTitle: "Data, GDPR, and control",
    dataLede: "We agree on the data rules during the assessment, before the pilot gets access to any system.",
    data: [
      {
        title: "What may leave your systems",
        body: "For each source we decide with you which data goes to the language model, where it is processed, and how long it is kept. We also weigh each model provider's data processing terms when choosing one.",
      },
      {
        title: "Who sees what",
        body: "The solution gets only the access the process needs. What is logged, and for how long, is agreed with you, so decisions can be checked without hoarding data.",
      },
      {
        title: "The legal part",
        body: "We help with the technical side of GDPR: privacy by design, a threat model, and an audit trail. The legal assessment comes from your lawyer or data protection officer.",
      },
    ] satisfies Row[],
    dataLink: "Privacy and quality",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How much does a custom AI solution cost?",
        a: "We have no price list, because the cost depends on the process, the data, and the systems the solution connects to. The first step is often a 1–3 week assessment; you get the price of the build, in euros, in a written proposal once the scope is clear. Also plan for the running cost of the language model and hosting.",
      },
      {
        q: "How long does it take to bring AI into a business?",
        a: "Plan for about 5 to 15 weeks from assessment to production. It depends most on the scope from the assessment, how many systems the solution connects to, and how clean the data is.",
      },
      {
        q: "Can you connect AI to our ERP or CRM?",
        a: "If the system has an API, database access, or a data export, AI can be connected to it. In the assessment we check what your system allows and where a human confirmation is needed.",
      },
      {
        q: "Do we need our own AI model?",
        a: "For the tasks on this page, usually not. An existing language model connected to your data and rules is enough. If your data processing requirements call for something else, we work that out with you in the assessment.",
      },
      {
        q: "Do you work with companies outside Croatia?",
        a: "Yes. We work with companies in Croatia, the rest of the EU, and the US, in Croatian and English, Monday to Friday, 09:00–17:00 CET.",
      },
    ],
    ctaTitle: "Have a process your team does by hand?",
    ctaLede:
      "The first call is short and doesn't commit you to anything. Afterwards you get a written proposal with scope, timeline, and price.",
    ctaButton: "Book a call",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: SiteLocale = locale === "en" ? "en" : "hr";
  const text = copy[loc];
  const canonicalUrl = getLocalizedUrl(ROUTES.aiSolutions, loc);

  return {
    title: { absolute: text.metaTitle },
    description: text.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(ROUTES.aiSolutions),
    },
    openGraph: {
      url: canonicalUrl,
      type: "website",
      siteName: "HOTFIX d.o.o.",
      locale: loc === "en" ? "en_US" : "hr_HR",
      title: text.ogTitle,
      description: text.metaDescription,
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
      title: text.ogTitle,
      description: text.metaDescription,
      images: ["/opengraph-image"],
    },
    keywords: [...text.keywords],
  };
}

const linkArrowClass =
  "link-arrow focus-ring text-[15px] font-semibold text-[var(--ink)] underline decoration-[var(--rule)] decoration-2 underline-offset-[5px] hover:decoration-[var(--signal)]";

function RuledRows({ rows }: { rows: readonly Row[] }) {
  return (
    <div className="border-b border-[var(--rule)]">
      {rows.map((row) => (
        <div
          key={row.title}
          className="grid gap-2 border-t border-[var(--rule)] py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8"
        >
          <h3 className="text-[19px] leading-[1.3] text-[var(--ink)]">{row.title}</h3>
          <p className="text-[16px] leading-[1.6] text-[var(--ink-2)]">{row.body}</p>
        </div>
      ))}
    </div>
  );
}

export default async function AISolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: SiteLocale = locale === "en" ? "en" : "hr";
  const text = copy[loc];
  setRequestLocale(locale);

  const breadcrumb = generateBreadcrumbSchema(
    [
      { name: text.breadcrumbHome, url: getLocalizedPath(ROUTES.home, loc) },
      { name: text.breadcrumbServices, url: getLocalizedPath(ROUTES.services, loc) },
      { name: text.breadcrumbCurrent, url: getLocalizedPath(ROUTES.aiSolutions, loc) },
    ],
    loc
  );
  const serviceSchema = generateServiceSchema(text.serviceName, text.serviceDescription, loc);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: loc === "en" ? "en" : "hr-HR",
    mainEntity: text.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="bg-white">
      <StructuredData data={[breadcrumb, serviceSchema, faqSchema]} />

      <section className="gradient-mesh relative overflow-hidden py-20 md:py-24" aria-labelledby="ai-solutions-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 id="ai-solutions-hero" className="hero-title mb-6">
              {text.heroTitle}
            </h1>
            <p className="max-w-[62ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">{text.heroLede}</p>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">
              {text.heroFounderBefore}{" "}
              <Link
                href={ROUTES.about}
                className="font-medium text-[var(--ink)] underline decoration-[var(--rule)] decoration-2 underline-offset-[5px] hover:decoration-[var(--signal)]"
              >
                Josip Budalić
              </Link>
              {text.heroFounderAfter}
            </p>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <ContactTrackedLink
                href={ROUTES.contact}
                source="ai_solutions_hero"
                className="button-primary-pill focus-ring"
              >
                {text.heroCta}
                <ArrowIcon />
              </ContactTrackedLink>
              <a href="#ai-solutions-heading" className={linkArrowClass}>
                {text.heroSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <DocSection number="01" id="ai-solutions-heading" title={text.solutionsTitle} lede={text.solutionsLede}>
        <div
          aria-hidden
          className="hidden gap-6 pb-3 text-[13px] font-medium text-[var(--ink-3)] md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)]"
        >
          <span>{text.colSituation}</span>
          <span>{text.colBuild}</span>
          <span>{text.colConnects}</span>
        </div>
        <ul className="border-b border-[var(--rule)]">
          {text.startingPoints.map((point: StartingPoint) => (
            <li
              key={point.situation}
              className="grid gap-3 border-t border-[var(--rule-strong)] py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] md:gap-6"
            >
              <div>
                <h3 className="text-[19px] leading-[1.3] text-[var(--ink)]">{point.situation}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[var(--ink-2)]">{point.detail}</p>
              </div>
              <p className="text-[16px] leading-[1.6] text-[var(--ink)]">{point.build}</p>
              {point.link ? (
                <p className="text-[15px] leading-[1.55]">
                  <Link href={point.link.href} className={linkArrowClass}>
                    {point.link.label}
                    <ArrowIcon className="ml-1.5" />
                  </Link>
                </p>
              ) : (
                <p className="text-[15px] leading-[1.55] text-[var(--ink-2)]">
                  <span className="font-semibold text-[var(--ink-3)] md:hidden">{text.colConnects}: </span>
                  {point.connects}
                </p>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-12 border border-[var(--rule-strong)] bg-white p-6 md:p-8">
          <h3 className="text-[21px] leading-[1.25] text-[var(--ink)]">{text.exampleTitle}</h3>
          <p className="mt-2 text-[15px] leading-[1.55] text-[var(--ink-3)]">{text.exampleNote}</p>
          <ol className="mt-6 border-b border-[var(--rule)]">
            {text.exampleSteps.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-t border-[var(--rule)] py-4"
              >
                <span className="tabular pt-0.5 text-[15px] font-semibold text-[var(--signal-ink)]">{index + 1}</span>
                <p className="text-[16px] leading-[1.6] text-[var(--ink)]">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.55] text-[var(--ink-2)]">{text.exampleCriterion}</p>
        </div>

        <div className="card-cream-band mt-12">
          <h3 className="text-[21px] leading-[1.25] text-[var(--ink)]">{text.stripTitle}</h3>
          <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] text-[var(--ink-2)]">{text.stripBody}</p>
          <ContactTrackedLink
            href={ROUTES.contact}
            source="ai_solutions_strip"
            className="button-secondary-pill focus-ring mt-6"
          >
            {text.stripCta}
            <ArrowIcon />
          </ContactTrackedLink>
        </div>
      </DocSection>

      <DocSection number="02" id="ai-process-heading" title={text.processTitle} lede={text.processLede}>
        <div
          aria-hidden
          className="hidden gap-6 pb-3 text-[13px] font-medium text-[var(--ink-3)] md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,6fr)]"
        >
          <span>{text.colStep}</span>
          <span>{text.colDuration}</span>
          <span>{text.colOutput}</span>
        </div>
        <ol className="border-b border-[var(--rule)]">
          {text.steps.map((step) => (
            <li
              key={step.title}
              className="grid gap-1.5 border-t border-[var(--rule-strong)] py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,6fr)] md:gap-6"
            >
              <h3 className="text-[19px] leading-[1.3] text-[var(--ink)]">{step.title}</h3>
              <p className="tabular text-[16px] font-semibold leading-[1.5] text-[var(--signal-ink)]">{step.duration}</p>
              <p className="text-[16px] leading-[1.6] text-[var(--ink-2)]">{step.output}</p>
            </li>
          ))}
        </ol>
      </DocSection>

      <DocSection number="03" id="ai-not-fit-heading" title={text.notFitTitle} lede={text.notFitLede}>
        <RuledRows rows={text.notFit} />
      </DocSection>

      <DocSection
        number="04"
        id="ai-data-heading"
        title={text.dataTitle}
        lede={text.dataLede}
        aside={
          <Link href={ROUTES.quality} className={linkArrowClass}>
            {text.dataLink}
            <ArrowIcon className="ml-1.5" />
          </Link>
        }
      >
        <RuledRows rows={text.data} />
      </DocSection>

      <DocSection number="05" id="ai-faq-heading" title={text.faqTitle}>
        <div className="border-b border-[var(--rule)]">
          {text.faq.map((item) => (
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

      <section className="bg-[var(--ink)] text-white" aria-labelledby="ai-solutions-cta">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-8">
          <div className="lg:col-span-8">
            <h2
              id="ai-solutions-cta"
              className="max-w-[20ch] text-[34px] leading-[1.05] tracking-[-0.025em] text-white [font-stretch:112%] md:text-[48px]"
            >
              {text.ctaTitle}
            </h2>
            <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.6] text-white/75">{text.ctaLede}</p>
          </div>
          <div className="space-y-5 lg:col-span-4">
            <ContactTrackedLink
              href={ROUTES.contact}
              source="ai_solutions_cta"
              className="button-primary-pill focus-ring w-full"
            >
              {text.ctaButton}
              <ArrowIcon />
            </ContactTrackedLink>
            <p className="text-[15px] text-white/75">
              <EmailTrackedLink
                href="mailto:ops@hotfix-doo.com"
                source="ai_solutions_cta"
                className="font-medium text-white underline decoration-white/40 decoration-1 underline-offset-[5px] hover:decoration-white"
              >
                ops@hotfix-doo.com
              </EmailTrackedLink>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
