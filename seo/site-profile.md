# Site profile

Read at the start of every session. Update whenever the owner decides something.

## Product

- Name: HOTFIX d.o.o.
- Site: https://www.hotfix-doo.com (Croatian at `/`, English under `/en`, localized paths)
- What it does, in one line: AI and software consulting from Zagreb: AI adoption and Claude Code enablement, software architecture and modernization, engineering productivity, privacy and GDPR-aligned delivery.
- Language of the site: Croatian (default) and English. Never mix the two in one file or message.
- Markets that matter: Croatia and the wider EU; US teams that want CET overlap.

## Who pays

CTOs, heads of engineering and founders of small and mid-size product companies with an existing codebase. The conversion is a discovery call or an email to ops@hotfix-doo.com. Source: `.agents/product-marketing.md` and the site copy; no closed-deal data in the workspace.

## Topics

Sorted by judgment on 2026-12-18 (no conversions recorded yet, so not by signups). The owner asked for changes without review ("don't ask my input"), so these piles stand until the owner moves a topic.

**Pile A: HOTFIX is the answer**

| Topic | Main queries | Main page |
|---|---|---|
| Legacy and software modernization | modernizacija legacy sustava, modernizacija erp sustava, refactoring legacy aplikacije, it architecture modernization | /blog/modernizacija-softwarea-bez-zastoja (no service page of its own yet; the service sits in /usluge) |
| Custom AI solutions and integrations | AI rješenja za tvrtke, tko radi custom ai rješenja i integracije za tvrtke?, ai automatizacija poslovanja, ai integracija, ai savjetovanje | /usluge/ai-rjesenja-za-tvrtke (new 2026-12-20) |
| Software engineering services | usluge softverskog inženjeringa, software engineering consultancy | /usluge |
| Nearshore AI consulting (EN) | nearshore ai consulting | /en |
| Claude Code enablement for teams | sta je claude code, claude proces (thin data) | /blog/claude-code-skills-produktivnost, /usluge/ai-savjetovanje |

**Pile B: traffic only (parked)**

| Topic | Why it is parked |
|---|---|
| tehnički dug (general) | Definition intent at position 47; readers want an explanation, not a consultant |
| Workflow automation, OpenClaw, NotebookLM | Personal tooling posts; readers are practitioners, not buyers |
| Spec-driven development, AI context | Practitioner topics; keep as authority content linking to services |

## Standing decisions

- 2026-12-18: push changes straight to `main` (Vercel deploys production); no branches or PRs.
- 2026-12-18: the owner authorized SEO changes without asking for input. Still log every change with check dates.
- 2026-12-18: proof only from existing content. No invented clients, metrics or testimonials.
- The repository is public: Search Console and Analytics numbers live in `seo/data/` (kept out of git through `.git/info/exclude`), never in tracked files.

## How pages go live

Edit the Next.js source, verify locally (build and Playwright), push to `main`; Vercel builds production. "Request indexing" in Search Console is a button the owner or a browser session presses; the daily quota runs out quickly.

## Data available

- Search Console: property `sc-domain:hotfix-doo.com`, read in the owner's Chrome (no API key; Windsor.ai only holds the MyFitnessGoals property).
- Bing Webmaster Tools: property `hotfix-doo.com` in the owner's Microsoft account (checked 2026-12-20; sitemap resubmitted that day, 34 URLs). IndexNow key file: `public/42e7e5d30ec548f1ba90d77ea58d95e7.txt`; the key is also in the local `.env` as `INDEXNOW_KEY` (not secret, but not committed). Submit new or changed URLs with `node ~/.claude/skills/product-seo/scripts/indexnow.mjs <url> ...` from the project root.
- Signups by landing page: GA4 property 228220441 "HOTFIX Web" through Windsor.ai (`googleanalytics4`). Events: `contact_cta_click`, `email_click`, `contact_form_submit_success`, with a `source` parameter.
- Keyword tool and spending cap: none.

## Product changes

- Where they show up: the site copy itself (`messages/*.json`, service pages) and the owner.
- Product changes last checked on: 2026-12-18.
