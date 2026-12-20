# Lessons

Read before starting any new page. Add an entry after every page or batch. Keep entries short and concrete.

## First triage and link pass, 2026-12-18

Better than last time:
- Started from Search Console per-page queries instead of guessing: the only non-brand demand with a page close to page one was legacy modernization and software engineering services (HR).

Do differently next time:
- The blog is TSX with `ROUTES.*` constants, so MDX-oriented link tools miss every link; count `href={ROUTES.x}` per language instead.
- GA4 counted localhost and automated test runs until 2026-12-18. Ignore GA4 numbers before that date when judging pages.
- The Playwright MCP browser reports `navigator.webdriver` as false, so it looks like a visitor. Open the live site with `?analytics=off` first (remembered in localStorage) before any check there.
- The redesign shipped the same day as the title changes; for later batches, change one thing per page and leave a week between site-wide and per-page changes.

## New page: /usluge/ai-rjesenja-za-tvrtke, 2026-12-20

Better than last time:
- Chose the topic from three sources before writing: Search Console queries without a page, Google's Croatian suggestions (`suggestqueries.google.com`, hl=hr, gl=hr), and a read of the results by two subagents (HR and EN). Croatian has little demand for modernization and Claude Code topics; AI for companies had the most suggestions and the weakest competitors.
- A reader simulation on screenshots caught what the editor missed: the visitor left at the durations because nothing said what the first call commits them to. `public/pricing.md` already answered it ("Short discovery call (no obligation)").

Do differently next time:
- The first Croatian draft read like a translation of the English one (AI korak, vlasništvo, odgovara iz dokumenata, pomažemo s). Write the HR copy first and translate to EN, not the other way round.
- Check every "we decide" sentence about client data: the client is the data controller, so it is "s vama određujemo".
