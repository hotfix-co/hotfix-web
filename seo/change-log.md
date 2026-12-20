# Change log

One row per change. Read at the start of every session: report which checks are due.
Numbers for the checks live in `seo/data/` (local only; the repository is public).

| Date | URL | What changed | Backup | Check 1 (+1 week) | Check 2 (+3 weeks) | Result |
|---|---|---|---|---|---|---|
| 2026-12-18 | all pages | Site redesign ("decision document") went live, commit d9db7d8. Titles, descriptions, canonicals, hreflang, H1s and JSON-LD unchanged | git history | 2026-12-25 | 2027-01-08 | wait |
| 2026-12-18 | all pages | gtag loads only on www.hotfix-doo.com / hotfix-doo.com, not in browsers that report `navigator.webdriver`, and not after `?analytics=off` (remembered in localStorage), so localhost and our own test runs stop counting in GA4 | git history | 2026-12-25: GA4 shows no `localhost` hostname | — | wait |
| 2026-12-18 | /blog/modernizacija-softwarea-bez-zastoja | Title and H1 → "Modernizacija legacy sustava bez zaustavljanja razvoja"; new description; home page row anchor → "Modernizacija legacy sustava bez zastoja". Target query: "modernizacija legacy sustava" (baseline in `seo/data/`) | `seo/backups/2026-12-18-titles.md` | 2026-12-25 | 2027-01-08 | wait |
| 2026-12-18 | /usluge | Title → "AI consulting i usluge softverskog inženjeringa — HOTFIX d.o.o."; description names "custom AI rješenja i integracije za tvrtke". Target queries: "usluge softverskog inženjeringa", "tko radi custom ai rješenja i integracije za tvrtke?" (baselines in `seo/data/`) | `seo/backups/2026-12-18-titles.md` | 2026-12-25 | 2027-01-08 | wait |
| 2026-12-18 | 7 blog posts (HR + EN) | Contextual links to service pages in the upper 40% of each post; see `seo/internal-links-report.md` | `seo/backups/2026-12-18-titles.md` (moved link), git history | 2026-12-25 | 2027-01-08: GA4 clicks from posts to /usluge/* | wait |
| 2026-12-20 | sitemap.xml, 7 blog posts (HR + EN) | Sitemap `lastmod` now shows real content dates instead of the build time: route pages 2026-12-18 (redesign), the 7 posts edited on 2026-12-18 get `updatedAt: "2026-12-18"` (also their JSON-LD `dateModified` and `article:modified_time`); the NotebookLM post keeps 2026-05-27. Bump the date in `app/sitemap.ts` or `lib/blogData.ts` when a page changes | git history | 2026-12-27: Search Console Sitemaps shows a new "Last read" date, status Success | — | wait |
| 2026-12-20 | /usluge/ai-rjesenja-za-tvrtke, /en/services/ai-solutions | New service page "AI rješenja i integracije za tvrtke". Target queries: "AI rješenja za tvrtke", "tko radi custom ai rješenja i integracije za tvrtke?" (was /usluge, position 18), "ai automatizacija poslovanja", "ai integracija", "ai savjetovanje". Chosen from Search Console, Google suggestions and a read of the results pages; see `seo/experiments.md`. From now on judge /usluge by "usluge softverskog inženjeringa", because the new page is meant to take the AI query | new page | 2026-12-27: indexed, in sitemap, no errors | 2027-01-10: first impressions (new pages need 2–4 weeks) | wait |
| 2026-12-20 | /usluge, /usluge/ai-savjetovanje, footer (HR + EN) | Links to the new page: fourth card and ItemList entry on /usluge ("Tri" → "Četiri specijalizirane usluge"), a "Povezano" link on /usluge/ai-savjetovanje, a footer link on every page; `llms.txt` lists the page | `seo/backups/2026-12-20-services-hub.md` | 2026-12-27 | — | wait |

Indexing requests in Search Console: /usluge submitted on 2026-12-19; /blog/modernizacija-softwarea-bez-zastoja, /en/about, /en/contact, /en/blog/openclaw-usage, /en/blog/ai-context-management-lessons and /en/blog/notebooklm-workflow-learning-faster submitted on 2026-12-20; the new /usluge/ai-rjesenja-za-tvrtke and /en/services/ai-solutions submitted on 2026-12-20, the day they went live. None pending.

Bing, 2026-12-20: the property `hotfix-doo.com` already existed in Bing Webmaster Tools, but Bing had last read the sitemap on 2026-05-21 (36 old URLs). Resubmitted it; Bing reread it the same day (34 URLs, success). IndexNow set up (key file in `public/`, see `site-profile.md`) and all 34 sitemap URLs submitted: 202 Accepted. Check on 2026-12-27 that the IndexNow report in Bing Webmaster Tools lists them and URL Inspection shows the new AI page as indexed.

Rollback rule: if a page's clicks and position both fall for three weeks against the baseline in `seo/data/`, restore the backup and log it here.

Note: the redesign and these edits went live on the same day, so a change in the site-wide numbers cannot be pinned on one of them. Judge each page by its own target queries.

## Recurring checks

| What | How often | Last done |
|---|---|---|
| Re-read Search Console queries per page (Chrome, property `sc-domain:hotfix-doo.com`) | Every 3–4 weeks | 2026-12-18 |
| GA4 contact events by `source` | Every 3–4 weeks | 2026-12-18 |

## Check results
