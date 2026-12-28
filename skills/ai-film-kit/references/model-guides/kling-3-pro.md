---
id: kling-3-pro
name: Kling 3.0 Pro (covers 3.0 Standard, Turbo and 4K)
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-3-pro, kling-3-standard, kling-3-turbo, kling-3-4k · fal: fal-ai/kling-video/v3/{pro,standard}/{text-to-video,image-to-video}, fal-ai/kling-video/v3/turbo/{pro,standard}/{text-to-video,image-to-video}, fal-ai/kling-video/v3/4k/{text-to-video,image-to-video}"
cost_draft: "9 cr/s at 720p without audio, kling-3-standard (Runway) · $0.112/s Turbo Standard (fal)"
cost_final: "12 cr/s without audio / 17 cr/s with audio, Pro (Runway) · $0.14/s Pro (fal)"
best_for: Cheap 3-15 s start/end-frame shots with audio switched off; fal multi-shot storyboards up to 6 shots with elements.
avoid_for: Long takes and long shot lists (2,500-3,500 chars), non-English/Chinese dialogue on fal; prefer kling-4-5 or kling-4.
status: current
last_checked: 2026-12-17
---

# Kling 3.0 (Pro, Standard, Turbo, 4K)

Kling's prompt-led 3.0 generation (Feb 2026), now a budget option below 4.x. Runway tiers:
- Pro: 1080p, start + end frame, audio optional, 3,500-char prompt.
- Standard: 720p, start + end frame, audio optional, 2,500 chars.
- Turbo: 720p or 1080p, start frame only, audio always on, 2,500 chars.
- 4K: native 4K, start + end frame, audio optional, 2,500 chars.

## At a glance
| | |
|---|---|
| Inputs | Runway: text, start frame, end frame (not Turbo). No references on Runway. fal Pro/Standard/4K add elements (frontal + 1-3 views, or a video, with voice_id), negative_prompt, cfg_scale (default 0.5). |
| Length | 3 to 15 s. fal `multi_prompt` up to 6 shots, or `shot_type: intelligent`. |
| Resolution & aspect | See tiers. 16:9, 9:16, 1:1. |
| Prompt limit | 3,500 (Pro) / 2,500 (others) characters. |
| Audio | Optional except Turbo. fal: Chinese and English voice only, other languages auto-translated to English; write English speech in lowercase, acronyms and proper nouns in uppercase. |
| Speed | Not measured. |

## SOP: how to get a good, consistent result
Start frame (+ end frame) for the look, short shot list, audio off when sound is done in post. Not researched in depth.

## Prompt structure that works
Label each shot with framing, subject and motion; define characters once with identical wording; tag speakers `[Character A: role, tone]`, never pronouns; put "Immediately," between speaker turns so lines don't merge (fal guide).

## Consistency
Identical character wording across shots; on fal, elements. Not researched in depth.

## Audio
Audio off saves ~30% on Runway (Pro 12 vs 17 cr/s). Dialogue limited to Chinese/English on fal.

## Draft to final
Standard to Pro is a new generation. Not researched in depth.

## Cost
Runway: Pro 12/17 cr/s without/with audio (min 36); Standard 9/13 cr/s (min 27); Turbo 14 cr/s 720p, 16 cr/s 1080p (min 42); 4K 43 cr/s (min 129). fal: Pro and Standard $0.14/s list, Turbo Pro $0.14/s, Turbo Standard $0.112/s, 4K $0.42/s.

## Known failure modes
Not researched in depth. Non-English dialogue is translated to English on fal.

## Our notes
None yet.

## Sources
- Runway `get_model` kling-3-pro, kling-3-standard, kling-3-turbo, kling-3-4k; fal `get_model_schema` / `get_pricing` (provider tools), read 2026-12-17.
- [fal: Kling 3.0 Prompting Guide](https://blog.fal.ai/kling-3-0-prompting-guide), 2026-02-05, read 2026-12-17.
- [Kling VIDEO 3.0 vs Omni (Kling blog)](https://kling.ai/blog/kling-v3-vs-o3-comparison-guide), 2026-07-03, read 2026-12-17.

## Changelog
- 2026-12-17: created
