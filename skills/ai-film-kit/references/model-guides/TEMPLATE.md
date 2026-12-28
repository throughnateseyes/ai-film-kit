---
id: <provider model id, e.g. kling-4-5>
name: <display name>
maker: <company>
type: <image | video | video-edit | audio-music | audio-sfx | audio-speech | upscale>
family: <family name, e.g. Kling>
where: <exact model id on each provider you checked, e.g. "fal: <id> · Runway: <id> · Sunra: <id> · Melius: <id>">
cost_draft: <cheapest useful tier, e.g. "6.6 cr/s at 480p (Runway)">
cost_final: <final tier, e.g. "24.6 cr/s at 1080p (Runway) · $0.xx/s (fal)">
best_for: <one line: when to pick it>
avoid_for: <one line: when not to>
status: <current | superseded by <id> | retired>
last_checked: <YYYY-MM-DD>
---

# <Model name>

One or two sentences: what this model is and where it sits in our workflow.

## At a glance
| | |
|---|---|
| Inputs | text / start frame / end frame / reference images (max N) / video / audio |
| Length | min to max seconds, allowed steps |
| Resolution & aspect | ... (note if it follows the start frame's shape) |
| Prompt limit | characters, and how long prompts behave |
| Audio | none / native (dialogue? music? language?) / toggle and its price |
| Speed | typical render time |

## SOP: how to get a good, consistent result
1. Numbered steps from nothing to a finished clip or image. Concrete, model-specific.

## Prompt structure that works
Order of sections, phrases that help, phrases it ignores. A short skeleton in a code block.

## Consistency
Character refs, reference sheets, start/end frames, @look anchors, seeds, what holds and what drifts.

## Audio
What it generates, how to steer it, how to stop music or foreign speech. "No audio" if none.

## Draft to final
Which tier to draft on, what carries over to the final tier, upscale path.

## Cost
Per second or per image on each provider checked, in its own unit, with tiers and minimums.

## Known failure modes
- Bullet per failure, with the fix.

## Our notes
What our own films learned with this model (leave "None yet." if none).

## Sources
- [title](url), date read. Official docs first, then changelogs, then creator posts (X, YouTube, Reddit).

## Changelog
- <YYYY-MM-DD>: created / what changed.
