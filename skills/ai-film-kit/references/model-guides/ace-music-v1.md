---
id: ace-music-v1
name: ACE Music v1
maker: ACE Studio
type: audio-music
family: ACE Music
where: "Runway: ace-music-v1 (generate_music) · fal: none (only the older open fal-ai/ace-step)"
cost_draft: "12 cr per song, any length 30-360 s (Runway)"
cost_final: "12 cr per song (Runway)"
best_for: A complete song sung from our own lyrics, 30-360 s, at a flat price; long songs where Eleven's per-second price adds up.
avoid_for: Score cut to picture under dialogue (use eleven-music-v2.5); cues under 30 s.
status: current
last_checked: 2026-12-17
---

# ACE Music v1

ACE Studio's song model (topped an independent vocal leaderboard on 2026-12-03; open "Flash" weights released 2026-12-11). On Runway it sings our exact `lyrics` with section tags at a flat 12 cr regardless of length.

## At a glance
| | |
|---|---|
| Inputs | `promptText` (style only, 2000 chars), `lyrics` (5000 chars, [Verse]/[Chorus] tags), `durationSeconds` 30-360 (or model picks), `forceInstrumental` (not with lyrics) |
| Length | 30-360 s |
| Resolution & aspect | MP3 |
| Prompt limit | 2000 chars prompt, 5000 chars lyrics |
| Audio | Songs with vocals, about 30 languages |
| Speed | Not measured |

## SOP: how to get a good, consistent result
1. Keep `promptText` to style: genre, mood, instruments, tempo, vocal type ("female alto, intimate, close-mic").
2. Put the words in `lyrics` with section tags: [Intro], [Verse], [Chorus], [Bridge], [Outro].
3. Set `durationSeconds` to the scene length if it matters; length accuracy not verified.
4. Write lyrics in English to get English singing.

## Prompt structure that works
Style in prompt, words in lyrics; do not mix them. Not researched in depth beyond Runway's guidance.

## Consistency
No seed. Not researched in depth.

## Audio
Music with vocals; `forceInstrumental: true` for none.

## Draft to final
Flat price, so render the full song each time.

## Cost
Runway 12 cr per song at any length. Not on fal (fal's `fal-ai/ace-step`, $0.0002/s, is the older open ACE-Step model).

**Licensing.**
Open Flash weights use an "ACE Music v1 Flash Community License"; hosted v1 terms through Runway not checked.

## Known failure modes
- Not enabled on every Runway workspace.
- Not researched in depth.

## Our notes
None yet.

## Sources
- Runway `generate_music` schema and `get_model`, read 2026-12-17 (get_model returned no price; price from the tool description).
- [ACE Music, ComfyUI wiki](https://comfyui-wiki.com/en/models/ace-music), read 2026-12-17.

## Changelog
- 2026-12-17: created
