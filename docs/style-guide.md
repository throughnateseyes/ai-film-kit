# Style guide for film pages

Every page in this kit (storyboards, cost sheets, review boards, retrospectives) uses one look, so a set of them reads like one studio's production binder. The stylesheet is [`style/film-kit.css`](../style/film-kit.css) and a working page is [`style/storyboard-template.html`](../style/storyboard-template.html).

![Storyboard template](img/storyboard-template.png)

## Why a style guide

AI-made pages tend to look AI-made in the same ways: a serif or handwritten headline, a beige paper background, an orange accent, gradients, emoji, and a heading that names a topic instead of saying something. Once they are gone, the work (the frames) is what people look at.

## Type

| Use | Size | Weight |
|---|---|---|
| Page title | 30-44 px | 700 |
| Section heading | 21-26 px | 650 |
| Card heading | 17 px | 600 |
| Body | 16 px | 400 |
| Kicker, labels, table heads | 12.5 px, uppercase, grey | 600 |

One family, Inter, everywhere. Numbers use tabular figures so durations and costs line up.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--fk-ink` | #111214 | #ececee | text |
| `--fk-ink-2` / `-3` | #4b4f57 / #80848c | #a7a9b0 / #74777f | secondary text, labels |
| `--fk-surface` | #f6f7f8 | #16171a | alternate bands, code, callouts |
| `--fk-line` | #e3e5e8 | #26282d | rules and borders |
| `--fk-accent` | #2f5bea | #6f93ff | links, primary button |
| `--fk-ok` / `--fk-review` / `--fk-no` | green / amber / red | | status only |

The page follows the viewer's light or dark setting. Colour on the page means status; the frames bring everything else.

## Building blocks

- `.fk-band` (and `.fk-band.alt`) full-width sections, `.fk-wrap` for the 1120 px column.
- `.fk-kicker`, `h1`, `.fk-lead`, `.fk-facts` for the header.
- `.fk-nav` sticky section links.
- `.fk-shots` > `.fk-shot` > `.fk-frame` (`.fk-id`, `.fk-dur`), `.fk-meta`, `.fk-sound` for storyboards. `.fk-frame.v` for vertical frames.
- `.fk-status.ok | .review | .no | .todo` pills.
- `.fk-table` for cost ledgers, cut lists and trackers (`.num` right-aligns numbers).
- `.fk-note`, `.fk-note.warn`, `.fk-rule` callouts; `.fk-cards` > `.fk-card` for grids of short points.
- `.fk-prompt` for prompts with a Copy button.

## Content rules

1. The headline states the point. "The ending needs one street, not three" beats "Ending notes".
2. Each shot: ID and duration on the frame, shot size and status under it, one line of action, one line of sound. Nothing else unless it's a question for the person.
3. Costs are a table with a total and the line "Nothing is generated until you say go."
4. Questions for the person go in "Open questions", one per line, each answerable in a word.
5. Pages are shareable: no email addresses, account balances, family details or client names unless the person asks.

## Publishing

As a single file (Claude artifact or a gist): paste `film-kit.css` into a `<style>` tag and keep the Google Fonts link. As a folder: keep `film-kit.css` and `fonts/` beside the page.
