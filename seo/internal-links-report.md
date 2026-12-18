# Internal links report

Run: 2026-12-18 | Source posts edited: 7 (HR and EN each) | Body links added: 6 per language, 1 moved | Callouts: none added (every post already ends with the BlogArticleLayout CTA to /kontakt and /usluge)

Method: the `internal-linking` skill, adapted. Blog posts here are TSX pages that link through `ROUTES.*` constants, so the skill's MDX graph script does not see them; links were counted per post and language from `href={ROUTES.x}` in `app/[locale]/blog/*/page.tsx`. Nav, footer and the shared CTA block are not counted.

Before the run every service link in a post sat 76–95% of the way down, four posts linked to no service page, and /usluge/privatnost-i-kvaliteta had no link from any post.

| Target | Before (posts linking, body) | After | New anchors (EN / HR) | Source posts |
|---|---|---|---|---|
| /usluge/ai-savjetovanje (`ROUTES.aiConsulting`) | 2 | 4 | "introduce AI agents into team workflows" / "uvodimo AI agente u timske workflowe"; "AI can speed up development" / "AI može ubrzati development" | + openclaw-usage, spec-driven-development |
| /usluge/engineering-produktivnost (`ROUTES.productivity`) | 2 | 5 | "turn repetitive instructions into a versioned workflow" / "ponavljive upute pretvore u verzionirani workflow"; "review standards we set up for AI-assisted teams" / "review standarda koje postavljamo AI-assisted timovima"; "AI coding sessions" / "AI coding sesija" | + claude-code-skills-productivity, claude-code-subagents, ai-context-management-lessons |
| /usluge/privatnost-i-kvaliteta (`ROUTES.quality`) | 0 | 1 | "known data and limited access" / "poznate podatke i ograničen pristup" | + bringing-ai-into-the-development-process |
| /usluge (`ROUTES.services`) | 1 (at 82%) | 1 (moved to about 25%) | "software architecture and modernization engagement" / "projekta modernizacije i software arhitekture" | software-modernization-without-downtime |

Every new link sits in the upper 40% of its post. Each post links a target at most once in its body.

Remaining gaps:
- notebooklm-workflow-learning-faster: no service matches its topic (personal learning workflow); left without a service link on purpose.
- Modernization has no service page of its own; the post links to /usluge. A dedicated modernization service page is the next candidate if "modernizacija legacy sustava" keeps its impressions (see change log).
