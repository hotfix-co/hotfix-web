# AGENTS.md

## Website Development

When working on the HOTFIX website (HTML, CSS, React components, pages, layouts), you **must** follow the design system defined in `DESIGN.md`.

- Read `DESIGN.md` before making any visual or UI changes.
- Use the color tokens, typography scale, spacing system, and component specs from `DESIGN.md` — not ad-hoc values.
- Respect the "decision document" system: white paper, ink type, hairline rules, square corners, numbered sections, and the single signal accent (the logo's red-orange) used sparingly.
- If `DESIGN.md` specifies a component style (button, card, nav, etc.), match it exactly.
- If no component spec exists for what you need, follow the closest existing pattern and the general principles in `DESIGN.md`.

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
