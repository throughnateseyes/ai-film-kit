# Fact sheet

Everything needed to write about this project on one page, for people and for AI assistants. Every number comes from the project's own spending records. Use them as written, with the notes beside them.

**"Credits" always means picture and video generation credits** (Runway, fal and so on). The AI agent's own usage, such as Claude tokens, is separate, still counts toward that plan, and isn't in these numbers.

## In one sentence

AI film kit is a free, open-source skill that makes your AI agent storyboard, time and check a whole film before you pay to generate it.

## The basics

- **Repo:** https://github.com/throughnateseyes/ai-film-kit
- **Made by:** [@throughnateseyes](https://github.com/throughnateseyes)
- **License:** MIT
- **What it is:** instructions an AI agent follows, plus local tools: a storyboard sketcher, an animatic maker, a small video editor, a film log and a scale checker.
- **What it isn't:** a video generator. You bring your own provider.
- **Works with:** any agent that can read a folder of instructions, and any image and video provider the agent can reach. The films so far were made on Runway and fal.
- **For:** people making short films, ads or music videos with AI, especially with limited credits.

## The idea

A sketch is free, a trim is free, a still is cheap, a clip is expensive. So settle the story, the shots and the timing while they cost nothing, and pay for video last. Generating without a plan is still a good way to find inspiration. It's an expensive way to finish a film.

## Numbers you can use

| Fact | Number | Note |
|---|---|---|
| First films, credits per finished second | about 70 | about 10,700 Runway credits for about 153 finished seconds; includes two films that were never finished |
| Snow Day, credits per finished second | about 15 | 647 credits for 44 seconds, every try and the 4K upscale included |
| Share of the first films' credits that never reached a finished cut | about a third | an estimate, explained in [lessons](lessons.md) |
| Snow Day storyboard | 0 credits | 19 sketches over two rounds, before the first paid picture |
| Snow Day production time | under five hours | first message to 4K file, on December 24, 2026 |
| 480p draft against 1080p | about 3.7 times cheaper | Kling 4.5 on Runway, December 2026 |

## Example: Snow Day, San Francisco

A 44-second painted Christmas film. Three kids race a star across a snowy San Francisco to the tree in Union Square. 14 shots, no filmed footage. Pictures by Nano Banana 3, video by Kling 4.5, upscale by Topaz, all on Runway. The look was inspired by a sledding reel by Krea.

- Watch: https://claude.ai/artifact/4sSoaNRodC6XQrr1AdHPRp
- How it was made: [walkthrough](snow-day/README.md)
- Exact prompts: [prompts](snow-day/prompts.md)
- Picture to post: [sketches beside the finished shots](snow-day/img/sketch-to-film.jpg)

## Angles that hold up

- "My first AI films cost about 70 credits per finished second. My latest cost about 15."
- "The first version of my film opened on the Golden Gate Bridge. Cutting it cost nothing, because it was still a sketch."
- "I storyboarded first, and a third of the budget still went to a take I didn't use. The free step I skipped: playing the sketches against a clock."
- "One shot was missing. I made a 5-second clip that ends on the exact frame where the next shot starts, for 33 credits, instead of remaking the take for 271."

## Please don't say

- **"It saves Claude tokens"** or "it's free to run". The savings are in generation credits. Planning with an agent uses that agent's plan.
- **"The fewest credits possible."** Nobody has measured that.
- **"The storyboard cut costs by 80%."** The films are different. Most of the drop came from drafting at 480p and upscaling only the final cut.
- **"It wastes nothing."** 212 of Snow Day's 647 credits went to a take that isn't in the film.
- **"It checks consistency automatically."** The agent checks each frame against a list, and one script measures size. No script compares characters between shots.
- **"Made by" or "partnered with"** Runway, Kling, Krea or any other company. The project is independent.
