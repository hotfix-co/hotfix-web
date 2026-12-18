# AGENTS.md

## Website Development

When working on the HOTFIX website (HTML, CSS, React components, pages, layouts), you **must** follow the design system defined in `DESIGN.md`.

- Read `DESIGN.md` before making any visual or UI changes.
- Use the color tokens, typography scale, spacing system, and component specs from `DESIGN.md` — not ad-hoc values.
- Respect the "decision document" system: white paper, ink type, hairline rules, square corners, numbered sections, and the single signal accent (the logo's red-orange) used sparingly.
- If `DESIGN.md` specifies a component style (button, card, nav, etc.), match it exactly.
- If no component spec exists for what you need, follow the closest existing pattern and the general principles in `DESIGN.md`.

## SEO

SEO work for this site lives in `seo/`. Before any SEO task, read in this order:
1. `seo/site-profile.md`: the company, who pays, which topics matter, the owner's standing decisions.
2. `seo/change-log.md`: what was changed and which checks are due.
3. `seo/lessons.md`: what went wrong before.

Rules:
- Anything written about HOTFIX comes from `seo/product-facts.md`. Source of truth: the owner, then the live site copy.
- Back up a page's old title, description or text into `seo/backups/` before changing it, and log every change with its check dates.
- The repository is public: Search Console and Analytics numbers go in `seo/data/` (excluded locally), never in tracked files.
- Product changes are tracked in the site copy (`messages/*.json`, service pages) and by asking the owner.
- Analytics for discovery calls: GA4 property "HOTFIX Web" through the Windsor.ai connector; events `contact_cta_click`, `email_click`, `contact_form_submit_success` with a `source` parameter.
- Before any browser check on the live site, opt that browser out of Analytics: open a page with `?analytics=off` once, or set `localStorage.hotfix_analytics_optout = "1"` in an init script. Some automated browsers do not report `navigator.webdriver`.

`seo/README.md` lists every file in the folder.

## General

- Keep code clean, well-structured, and consistent with existing patterns in the codebase.
- Prefer editing existing files over creating new ones.
- Use TypeScript throughout.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
