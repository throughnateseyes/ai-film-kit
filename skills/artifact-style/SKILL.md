---
name: artifact-style
description: Make every storyboard, plan, review, cost sheet or report page for a film look like one clean, shareable set (Inter, neutral, data-driven); use whenever Claude builds or updates an HTML page or artifact for the film.
---

# Artifact style

Pages are how the person follows a film from their phone and how they share their process. They should read like a studio's production documents, not like generated slop. Use the stylesheet in `style/film-kit.css` and the page skeleton in `style/storyboard-template.html`; the full guide with examples is `docs/style-guide.md`.

## Rules

- **One font: Inter** (bundled in `style/fonts/`, or Google Fonts). No serif or script headings, no handwriting fonts, no display fonts.
- **Neutral page:** white or near-black background, grey lines, one blue accent for links and the primary button. No beige "paper" backgrounds, no orange headings, no gradients, no glow, no emoji in headings.
- **Colour means status only:** green approved, amber needs the person's call, red redo, grey not made yet. Images carry the colour.
- **Three text sizes do the work:** page title (44 px max), section heading (~24 px), body (16 px). Kicker labels in small caps grey.
- **Images lead.** A storyboard is a grid of frames in edit order, each with shot ID and duration on the frame, then one line of action and one line of sound.
- **Data-driven.** All content lives in one `FILM` object at the bottom of the page; an update is a data edit plus new images, never a rewrite of the page. Thumbnails are small JPEGs (about 640 px wide) next to the page, not full-size PNGs.
- **Phone first:** single column under 600 px, tables scroll sideways, nothing wider than the screen. Check it at 390 px wide before publishing.
- **Same sections in the same order** on every storyboard: Shots, Look, Sound, Cost, Open questions. A finished film gets a separate "How it was made" page from its log (`film-log`): shot name first, then model, length and quality, then the full prompt with a Copy button. Reports and retros: a one-sentence headline that states the finding, a facts row, then sections.
- **Write like a person:** plain sentences, no hype words, no "Let's dive in". Headlines state the point ("About a third of the spend never reached the cut"), not the topic ("Spend analysis").
- **Private by default:** no email addresses, family details, account balances, task IDs or client names on a page meant to be shared, unless the person asks for them.

## Versioning

Put the version in the kicker ("Storyboard · v4") and the update date in the footer. Keep one page per film and update it, rather than publishing a new page each round; link superseded material from an "Earlier versions" line if the person wants it kept.
