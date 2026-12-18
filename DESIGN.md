---
name: HOTFIX — Decision Document
description: The site reads like a senior engineer's decision document. White paper, ink-black type, hairline rules, numbered sections, and one signal colour taken from the logo.
colors:
  paper: "#ffffff"
  paper-2: "#f3f3f0"
  ink: "#141414"
  ink-2: "#3a3a38"
  ink-3: "#5c5c58"
  rule: "#d9d9d4"
  rule-strong: "#141414"
  signal: "#e8380d"
  signal-ink: "#c8310b"
  signal-press: "#a82a09"
  signal-on-ink: "#ff6a3d"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 4.5rem)"
    fontWeight: 640
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 620
    lineHeight: 1.02
    letterSpacing: "-0.028em"
    fontVariation: "'wdth' 112"
  section-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 620
    lineHeight: 1.08
    letterSpacing: "-0.022em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 110"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  numeral:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 112"
rounded:
  none: "0px"
spacing:
  row: "24px"
  block: "48px"
  section: "96px"
  section-mobile: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal-press}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "40px"
  button-ink-hover:
    backgroundColor: "{colors.signal-ink}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "48px"
  closing-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  callout:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
---

# HOTFIX Design System

Source of truth: `app/globals.css` (tokens and shared classes). Product context: `PRODUCT.md`.

## Overview

**North star: the decision document.** HOTFIX sells written decisions and code that ships, so the site reads like a well-made engineering decision record. The page shows who, where, when, and how an engagement runs, then lets the visitor act.

- **Mood:** precise, calm, specific, senior. Not corporate, not startup.
- **The page is paper.** Ink-black type, hairline rules, numbered sections, a margin column for headings. No gradients, glows, glass, or shadows.
- **Proof comes from specifics, not decoration.** Never add fake dashboards, metrics, client logos, testimonials, or response-time promises the business has not made.
- **Anti-references:**
  - The previous orange-pill and gradient-mesh look.
  - Navy-and-gold big-firm consultancies, stock handshake photography.
  - AI-startup neon on black.

## Colors

The palette is restrained: paper and ink carry the page, and **signal** (the logo's red-orange) is the only hue.

- **Paper** `#ffffff`: the ground of every page. **Paper-2** `#f3f3f0` is for callouts, alternating bands, and the selected item in menus.
- **Ink** `#141414`: headings, body emphasis, strong rules, the closing block, and the nav "Book a call" button.
- **Ink-2** `#3a3a38`: secondary text (ledes, descriptions). **Ink-3** `#5c5c58` (6.7:1): labels and meta text. Never go lighter than ink-3 for text on paper.
- **Rule** `#d9d9d4`: hairlines between rows. **Rule-strong** (ink): section starts, block tops, and the page-header bottom rule.
- **Signal** `#e8380d`: marks only (status squares, hover underlines, bullet squares). It is 4.2:1 on paper, so it is never body text.
- **Signal-ink** `#c8310b` (5.4:1 on paper, white text on it 5.4:1): the primary button fill, section numerals, accent text, and email links. **Signal-press** `#a82a09`: primary hover.
- **Signal-on-ink** `#ff6a3d`: accent text on ink, should it ever be needed.
- **Budget:** about one signal-filled button per viewport. Signal never fills large areas.
- **Legacy names:** the variables `--primary*`, `--ink-secondary`, `--ink-mute`, `--canvas*` and `--hairline` in `globals.css` are aliases onto this palette for long-form pages. Use the new names in new code.

## Typography

- **One family: Archivo** (variable, `wght` 100–900, `wdth` 62–125), self-hosted through `next/font/google` with latin and latin-ext subsets (Croatian).
- **Width carries the voice.** Headings (h1–h3) are set semi-expanded with `font-stretch: 110–112%` at weight 600–650. Body text stays at normal width, weight 400.
- **Scale:**
  - display 72px max, home H1 lead only;
  - headline (`.hero-title`) 60px max, page H1s;
  - section title (`.section-title`) 40px max, and 36px when it sits in a DocSection margin column;
  - title 19–23px;
  - body 16–17px;
  - lede 17px;
  - label 12–13px.
- **Tracking:** display headings run from -0.022em to -0.03em. Never go tighter than -0.04em.
- **Numerals:** use tabular numerals (`.tabular`) for durations, dates, and section numbers.
- **Wrapping:** headings balance (`text-wrap: balance`). Body measure stays at 60–65ch.
- **Case:** sentence case everywhere, in both languages. No tracked uppercase labels.
- **Monospace** is only for real code and prompts (`<pre>` in blog posts). Never use it as a "technical" costume.

## Layout

- **Container:** `max-w-7xl` with `px-4 sm:px-6 lg:px-8`. The grid is 12 columns from `lg`.
- **DocSection** (`components/DocSection.tsx`): the core page structure.
  - The margin column (5/12) holds a two-digit section number in signal-ink, the h2 and the lede. It is sticky on desktop.
  - The body column (7/12) holds content.
  - A full-width ink rule opens each section, with `py-16 md:py-24`.
- **Masthead** (home only): an ink rule drawn on load, then a row of facts.
  - The facts are founded, base, founder, hours, languages and status, laid out as a `<dl>` (6 columns desktop, 3 tablet, 2 phone).
  - On phones it shows only founded, base, hours and status.
- **Rows instead of cards.** Lists of services, articles, formats and FAQs are ruled rows (`.index-row`, or a `border-t` per item) inside a column. Grids of equal boxed cards are not the page structure.
- **Rhythm:** about 24px inside rows, 48px between blocks, 64–96px between sections. Leave more space above a heading than below it.
- **Fixed header:** 64px. `html` has `scroll-padding-top: 88px`, so anchors and keyboard focus clear it.

## Elevation & Depth

The system is flat: no box shadows anywhere. Depth comes from rules and tone.

- **Section starts:** ink rules.
- **Rows:** hairlines.
- **Callouts:** paper-2 tone.
- **Closing CTA and dark panels:** an ink-drenched block.
- **Exception:** a 2px inset top rule in signal on hovered link blocks. It is a state, not depth.

## Shapes

- **Corners:** square everywhere (`--radius-*` are all 0). That covers buttons, inputs, panels, tags, avatars and status marks.
- **Marks:** the status mark is an 8px signal square, echoing the logo's square nodes. List bullets are 6px signal squares.
- **Icons:** authored SVG with a 1.75 stroke (`components/ArrowIcon.tsx`, the plus icon in FAQs). Never use text glyphs (→, @, emoji) as icons.

## Components

- **Buttons:**
  - **Primary** (`.button-primary-pill`): signal-ink fill, white 15px/600 text, 48px tall, square, with an optional arrow that moves 3px right on hover. Use it for the main action ("Book a discovery call").
  - **Ink** (`.button-ink`): the nav "Book a call"; it hovers to signal-ink.
  - **Secondary** (`.button-secondary-pill`): paper with an ink border.
  - **On ink** (`.button-on-dark`): a transparent white outline.
- **Text links with an arrow** (`.link-arrow`): ink 15px/600 text with a 2px rule-coloured underline that turns signal on hover. The arrow sits inline after the last word.
- **Navigation:**
  - Solid white bar with a bottom hairline.
  - Links are ink-2 15px/500. The current page is ink with a 2px signal underline (`aria-current="page"`).
  - The language picker is a square bordered button with an ink-bordered menu of real `<a hreflang>` links.
  - The mobile menu is ruled rows.
- **Page header** (interior pages): white, closed by an ink bottom rule (`.gradient-mesh` and `bg-gradient-to-br` headers are mapped to this). It holds the H1 and a lede only, with no eyebrow label above the H1.
- **Blocks:**
  - **Link block** (`.card-feature-light`, `.card-pricing`): content under a 1px ink top rule, no box. On hover it gets a signal top rule and a signal underline on its h3.
  - **Callout** (`.card-cream-band`): paper-2 with an ink top rule and 32px padding.
  - **Panel** (`.card-dashboard-mockup`): a 1px ink border. **Dark panel** (`-dark`): an ink fill with white headings.
- **Action panel** (home hero): a 1px ink border holding the title "How a project starts", three numbered steps, the primary button, the email link and the services link.
- **Formats table** (home §03): header labels (format, duration, what you get), then ink-ruled rows with the duration in signal-ink tabular figures.
- **FAQ:** `<details>` rows with hairlines, the summary at 18px/600, and a signal plus icon that rotates 45° when open.
- **Closing block:** a full-width ink section with a white headline, 75%-white lede, the primary button and the email link.
- **Focus:** a 2px signal-ink outline at a 3px offset. The colour is set at rest so it never animates. There is a skip link to `#main`.

## Do's and Don'ts

**Do:**

- Start sections with an ink rule and put headings in the margin column.
- Show the engagement facts: formats, durations, outputs and the next step.
- Keep one signal-filled action per viewport.
- Use tabular numerals for anything numeric.

**Motion:**

- Keep one authored moment: the home masthead rule draws left to right on load (1.1s, ease-out-expo, `transform`). It is disabled under `prefers-reduced-motion`.
- Otherwise, use only short colour and underline transitions. Content blocks don't fade in.

**Don't:**

- Add eyebrow or kicker labels above headings.
- Add gradient text, gradient meshes, glass or blur, shadows, rounded pills, or a side stripe on a box.
- Add fake product UI, invented metrics, client logos, testimonials, or response-time promises.
- Use navy-and-gold, stock photography, or neon on black.
- Use signal `#e8380d` for small text. Use signal-ink.
