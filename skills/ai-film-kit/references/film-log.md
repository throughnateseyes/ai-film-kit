# Film log

Keep one dated, ordered record of how a film was made, written while it is being made. When the film is done, the log alone should be enough to write "How I built it" and for a stranger to recreate a shot. Nothing should have to be pieced back together from memory or a provider's history.

The usual failure is logging the plan instead of what happened: a prompt gets tweaked in the call and the board keeps the older text, a rejected take disappears with its reason, and nobody wrote down where the idea came from.

## The file

`film-log.jsonl` in the film folder: one JSON object per line, in the order things happened. Start it in the same turn as the first idea, before the storyboard. Keep it somewhere that outlasts the chat (the person's own folder, or the project's shared files), never only in a temporary workspace.

**Append only.** Never edit or delete an old line. A verdict, a correction or a second thought is a new line that points back with `of`.

Every line has `n` (1, 2, 3...), `at` (date and time with time zone, read from the clock) and `type`.

| type | When | Fields |
|---|---|---|
| `idea` | The person says where the film came from, or the idea changes | `words`: their words, quoted exactly |
| `decision` | A choice changes the story, look, cast, model or cut | `what`, `why`, `by` (`person` or `assistant`) |
| `gen` | Every image, video, voice, music or sound job, the moment it is submitted | see below |
| `verdict` | A result is approved or rejected | `of` (the gen's `n`), `status` (`approved` / `rejected`), `why`, `by`, `next` (what changes in the retry) |
| `price` | Before any cost is shown to the person | see "What a `price` line must hold" |
| `go` | The person approves a paid batch | `what`, `cost` (the most it may cost), `words`: their yes, quoted, `price`: the `n` of the price check behind it (a list if there are several) |
| `edit` | Work done without a model: trim, speed, crop, grade, captions, compositing | `what`, `tool`, `shot` |
| `sound` | A song, score, voice line or effect goes in | `what`, `source`, `licence`, `section` (start and end used) |
| `cut` | Each exported version | `file`, `length`, `used`: the takes in it, in order, as `{"of": 12, "in": 0.4, "out": 2.7}` |

## What a `gen` line must hold

```json
{"n":12,"at":"2026-05-02T19:41:00-07:00","type":"gen","shot":"2B","name":"She waits by the window","role":"clip","tool":"Runway","model":"exact model name and version","length":"5 s","quality":"720p","size":"1280x720","aspect":"16:9","settings":{"audio":"on"},"uses":[{"role":"start frame","of":9}],"prompt":"every word that was sent","task":"full task ID","cost":"30 credits","file":"clips/04_2B.mp4"}
```

- **`shot` and `name`**: the storyboard ID and a short plain name. The name stays the same through every retry.
- **`role`**: sheet, plate, look test, start frame, end frame, clip, voice, music, effect, upscale.
- **`model`**: the exact name and version, never "Runway" or "Kling" alone.
- **`length`, `quality`, `size`, `aspect`**: what was really requested. Stills have no `length`; leave it out.
- **`settings`**: everything else that was set: seed, audio, camera, guidance, negative prompt.
- **`uses`**: each reference or start and end frame, by the `n` of the job that made it, or a file name if it came from outside.
- **`cost`**: what was really charged, in the provider's unit (`30 credits`, `$0.49`). Log the estimate at submit, then add the real figure to the verdict line if it differs.
- **`prompt`**: copied from the call itself, word for word. Not the storyboard's version, not a summary, no "same as above".

- **`file`**: where the full-size original is saved. Download it as soon as it is ready, rejects included; provider links expire or stop opening.
- **`test`**: the same short label on every job in one comparison ("look test 1", "model test on 2B").

If a job is resubmitted, it is a new `gen` line, even when only one word changed.

## What a `price` line must hold

```json
{"n":10,"at":"2026-05-02T19:20:00-07:00","type":"price","what":"2B pilot","stage":"draft","checked":{"tiers":"480p draft, 1080p","models":"Model A, Model B","providers":"Provider X, Provider Y"},"options":[{"tool":"Provider X","model":"Model A","quality":"480p draft","length":"5 s","cost":"33 credits","usd":"$0.33"},{"tool":"Provider Y","model":"Model A","quality":"480p","length":"5 s","cost":"290 credits","usd":"unknown"},{"tool":"Provider X","model":"Model B","quality":"360p","length":"5 s","cost":"10 credits","usd":"$0.10","fits":false,"why":"no end frame"}],"pick":0,"why":"cheapest one that takes both frames","later":"123 credits at 1080p, keeps this take"}
```

- **`stage`**: `draft` or `final`. A `final` needs `after`, the `n` of the draft the person approved, or `skip`, their own words choosing to go without one.
- **`checked`**: what you really looked at. Write "only one" when there is only one, and name anything you couldn't open. If the person chose the model or the provider, write that ("Model A, their choice for its style") and compare its tiers.
- **`options`**: at least two, with live prices. `fits: false` needs a `why`. When options come from different providers each needs `usd`, because credits don't compare. `total` is for more than one try.
- **`pick`**: the option's place in the list, counting from 0. If something cheaper fits, the pick needs its own `why`.
- **`later`**: for a draft, what full quality will cost and whether it keeps the take.

`node scripts/film-log/log.cjs quote <film folder>` checks every price line that has no `go` yet and prints the quote. If it refuses, finish the check before showing a price. It can only see what was written down, so it can't tell you about a tier you didn't list.

## Rules

1. **Log in the same step as the submit.** No second job goes out before the first is written down. For a batch, write all the lines straight after the batch returns.
2. **Rejects are part of the story.** Every take gets a verdict with one plain reason ("the tree vanished at 3 s"). Use the person's own words when the reason is theirs.
3. **Close every test.** After a look or model test, give each job its verdict, then add a `decision` line naming the winner and the person's reason.
4. **Never invent a reason.** If the person gave none, write `"why": "not given"`. Ask once at a natural pause, such as when they approve the cut.
5. **Unknown is an answer.** Write `"unknown"` for anything that cannot be found. Never fill a gap with a likely guess.
6. **Ask where the idea came from** in the brief, in one question, and quote the answer. It is the one thing no history can give back later.
7. **The storyboard follows the log.** When a shot is redone, its frame, prompt and details on the board change to match the latest approved line.

## The film document

`node scripts/film-log/log.cjs doc <film folder>` writes `board/film.md`: the idea, the storyboard with each shot's status, every decision with its reason, approvals and spend, sound and edits, and every prompt. It reads the storyboard from `board/spec.json` (`storyboard.md`), so keep the spec there. Run it at every gate and put the same content on the film's page (`pages.md`). It shows costs, so it is for the person, not the public.

It is also how a film moves between assistants: a new chat, or a different agent, reads `film.md` and `film-log.jsonl` and carries on.

`spend` prints the totals: approved, charged, spent on rejected takes, and what reached the cut. Say the running total after every batch, and say so when charges pass what was approved.

Without a file system, keep the same sections as one block in the chat and repost it at each gate.

## Before calling a film finished

1. Every take in the final `cut` has a `gen` line with a prompt, model, quality and, for clips, a length.
2. Every `gen` has a `verdict`, and its full-size `file` is saved and opens.
3. Compare the log with the provider's own history for those dates (read only, spend nothing). Add anything missing as new lines with `"from": "provider history"` and the job's original time in `made`.
4. There is an `idea` line, and a `sound` line with source and licence for everything heard.
5. Tell the person exactly what is still unknown.

`node scripts/film-log/log.cjs check <film folder>` does steps 1, 2 and 4.

## Writing "How I built it" from the log

- Follow the real order: idea, look, people and places, frames, clips, fixes, edit, sound.
- For each step: shot name first, then model, length and quality, then the prompt in full so it can be copied.
- Show the versions that failed and why. That is the useful part.
- First person as the maker says it. Reasons only from `idea`, `decision` and `verdict` lines.
- **Leave out** task IDs, asset links, costs, balances, account names and client names. A line with `"private": true` never goes on a public page.

`node scripts/film-log/log.cjs page <film folder>` writes a first version as one HTML file, `board/making.html`, with those private fields already left out. Read it through before sharing: it cannot tell whether a prompt or a quote itself names someone.
