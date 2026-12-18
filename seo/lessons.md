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
