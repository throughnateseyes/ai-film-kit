# AI film kit

**Plan the whole film for free, then pay to generate it.**

This is a skill for your AI agent, plus a few small tools that run on your computer. You describe a film. Your agent sketches every shot, times it, keeps the people and places the same from shot to shot, tells you what each generation costs before it runs, and writes down what happened. It doesn't generate pictures or video itself. It directs the provider you already use (Runway, fal, Sunra, Melius or another), and it works with any agent that can read a folder of instructions, not only Claude.

Use it for short films, ads, music videos and anything else made of more than one shot.

![Three free sketches above the same three shots in the finished film](docs/snow-day/img/sketch-to-film.jpg)

*From [Snow Day, San Francisco](docs/snow-day/README.md), a 44-second film made with this process. [Watch it](https://claude.ai/artifact/4sSoaNRodC6XQrr1AdHPRp).*

**Jump to:** [What it changes](#what-it-changes) · [Your workflow](#where-it-fits-in-your-workflow) · [How it works](#how-it-works) · [Matching shots](#keeping-separate-shots-consistent) · [Install](#install) · [First session](#your-first-session) · [What's inside](#whats-inside) · [Free tools](#the-free-tools)

## What it changes

**"Credits" here always means picture and video generation credits**, the kind you buy from Runway, fal and others. Your agent's own usage (Claude or another) is separate, still counts toward that plan, and isn't in any number below.

On my first films, about a third of the credits went to work that never reached a finished cut. The kit is the set of habits and tools that came out of fixing that.

| What used to happen | What the kit does now |
|---|---|
| I rendered a full 8-shot cut, watched it, and replaced it with a different structure (about 777 credits). | You see the story as sketches and as a timed video of the sketches first. Both are free. |
| A 45-second fight went straight to 1080p, and every note on it meant another full run (about 1,100 credits each). | Drafts run at the cheapest useful quality. Only the finished cut gets final quality. |
| Frames drifted in style, and one film needed a consistency pass (about 430 credits). | One picture sets the look, every character has a sheet, and each frame is checked before it becomes video. |
| A bad moment meant making the clip again. | Fixes start with a free trim. One 99-credit bridge clip replaced a rerun of about 1,100. |
| I searched old job histories for prompts I hadn't saved. | Prompts, costs and decisions are logged as they happen. |

### The numbers

| | First films | Snow Day |
|---|---|---|
| Runway credits, every try included | about 10,700 | about 650 |
| Finished film | about 153 s (three films) | 44 s |
| **Credits per finished second** | **about 70** | **about 15** |

This isn't a controlled test. The films are different, and the first column includes two that were never finished. Most of the drop came from drafting at 480p and upscaling the final cut, and from needing two full takes and one short clip.

Snow Day still had waste. It had a storyboard before any credits were spent, but no timed animatic, and the story changed after the first take. That take cost 212 credits, about a third of the budget, and none of it is in the film. The full breakdown is in [the walkthrough](docs/snow-day/README.md), and the numbers behind each rule are in [docs/lessons.md](docs/lessons.md).

## Where it fits in your workflow

| If you | Start with |
|---|---|
| have a limited number of credits | the whole process. The sketches, maps, animatic, editor and log cost nothing to run. |
| have plenty of credits | the consistency checks, the review of every clip and the log. They save retakes and time. |
| already have a script or storyboard | "Here's my storyboard. Check it for story, timing and shots that video models find hard." |
| already have clips | [Cut](#using-cut), the local editor, and the list of cheapest fixes. |
| don't have an idea yet | generating freely. It's a good way to find a look or an accident worth keeping. Set a small budget, then bring what you like back to the board. |

## How it works

```mermaid
flowchart LR
  A[Talk through the idea] --> B[Sketch board and maps] --> C[Timed animatic]
  C -->|"this is the cut"| D[Look, characters, places]
  D --> E[Start and end frames] -->|continuity and scale checks| F[Pilot]
  F --> G[Draft clips] --> H[Rough cut]
  H -->|your notes| I[Cheapest fix first]
  I --> J[Final quality, only for the seconds in the cut]
```

- **See it first.** Rough panels, top-down maps and a timed video of the board, all drawn on your computer.
- **Talk it through.** Your agent asks a few questions at a time, shows you something at each step, and says what a generation is for before making it.
- **Find the cheap way first.** Before you see a price, your agent has to compare the lowest resolutions, other models and every provider you've connected. Scenes start at low resolution, and full quality waits until you like what you see.
- **Spend on purpose.** Every paid batch is listed with its cost and waits for your yes. Fixes start with the free ones.
- **Keep the record.** One document holds the storyboard, every decision and why, what you spent, and the exact prompts.

![A storyboard drawn by the kit](docs/img/sketch-board.png)

## Keeping separate shots consistent

If a scene fits in one long take, the kit prefers that, because the light, clothes and drawing stay the same by themselves. Most films need several clips, and video models remember nothing between them. This is how the kit keeps them matching:

| What can drift | What holds it | How |
|---|---|---|
| The look | one approved picture that every new frame is made from | your agent follows the process |
| Faces, hair, clothes | one sheet per character, passed on every call that shows them | your agent follows the process |
| Rooms and streets | one approved empty picture per camera position | your agent follows the process |
| Who stands where, and which way they face | a top-down map per place, and a short spec per shot | the sketch tool draws the map |
| Real-world size | sizes measured against a known object, such as a door | `scale_check.py` does the sums from points your agent reads off the picture |
| How a scene ends | in films of several clips, an approved end picture for every scene, made before its first draft | your agent makes it, you approve it |
| A moment that runs across two clips | the next clip starts from the last frame of the one before | your agent takes the frame and makes the clips in order |
| Anything that slipped through | a review of every still and clip, and both sides of every join | your agent looks, then you do |

No script compares faces or places between shots for you. Your agent does it by eye against the list, and you make the final call.

![A cable car shot, a first-person shot of kids sledding into a square, and a close-up of the same kids](docs/snow-day/img/matching-shot.jpg)

*Shot 11 of Snow Day was made on its own after the rest of the film. It was painted from the same kids and the same square, and it ends on the exact first frame of shot 12.*

The full method is in [continuity](skills/ai-film-kit/references/continuity.md) and [proportions](skills/ai-film-kit/references/proportions.md).

## Install

You need an agent that can use files and a terminal for the tools, and a connection to an image and video provider for the paid steps. Without a terminal the skill still works as a guided conversation.

| Where | How |
|---|---|
| Claude Code | `/plugin marketplace add throughnateseyes/ai-film-kit`, then `/plugin install ai-film-kit@ai-film-kit` |
| Claude apps | zip the `skills/ai-film-kit` folder and upload it in the skills settings |
| Cursor, Codex and other agents that load skills | copy `skills/ai-film-kit` into the agent's skills folder |
| Any other agent with file access | clone this repo and say "read AGENTS.md, then help me make a film" |
| A plain chat | paste `skills/ai-film-kit/SKILL.md` and start talking |

The tools need [Node.js](https://nodejs.org) 18 or newer. Video needs ffmpeg (`winget install Gyan.FFmpeg`, `brew install ffmpeg` or `sudo apt install ffmpeg`). Sketch images need Chrome, Chromium or Edge.

## Your first session

Say what you want to make: *"I have an idea for a 30-second film about two friends walking home."* Your agent takes it from there, one step at a time, and tells you where you are.

| Step | What you do | What you get | Credits |
|---|---|---|---|
| 1. Idea | answer a few questions | a short brief: story, length, format, sound | none |
| 2. Storyboard | react to rough sketches | every shot drawn, and a map of each place | none |
| 3. Animatic | watch it at real length, then say "this is the cut" | a timed video of the sketches | none |
| 4. Pictures | pick a look, approve the characters, places, and how each scene starts and ends | everything the video model will copy | low |
| 5. Pilot | watch the hardest moment, 5 to 10 seconds | proof that the look and motion hold | low |
| 6. Drafts | give notes | every take at draft quality | most of the budget |
| 7. Cut and fixes | trim, reorder, approve | the finished edit | none to some |
| 8. Finish | press play | the final-quality film and a page on how it was made | some |

Steps 1 to 3 need no provider account, so you can try the kit before connecting anything. In Claude Code, `/new-film` runs those three steps, and `/cut`, `/fix-notes` and `/update-model` are shortcuts for later ones.

## What's inside

Everything is in [`skills/ai-film-kit`](skills/ai-film-kit/SKILL.md).

| Part | What it covers |
|---|---|
| [SKILL.md](skills/ai-film-kit/SKILL.md) | the whole workflow: stages, gates, review, fixes |
| [storyboard](skills/ai-film-kit/references/storyboard.md) | drawing panels and maps, composition, animatics |
| [continuity](skills/ai-film-kit/references/continuity.md) | keeping people, places and light the same from shot to shot |
| [proportions](skills/ai-film-kit/references/proportions.md) | measuring real-world size in a still |
| [prompting](skills/ai-film-kit/references/prompting.md) | writing takes, start and end frames, shots models handle badly |
| [sound](skills/ai-film-kit/references/sound.md) | scene sound, speech, checks |
| [cut editor](skills/ai-film-kit/references/cut-editor.md) | the bundled editor |
| [finish](skills/ai-film-kit/references/finish.md) | upscaling, titles, delivery, release |
| [film log](skills/ai-film-kit/references/film-log.md) | the record, the film document, spend, "How it was made" |
| [pages](skills/ai-film-kit/references/pages.md) | one clean look for storyboard and review pages |
| [providers](skills/ai-film-kit/references/providers.md) | what to look for in any provider |
| [model guides](skills/ai-film-kit/references/model-guides/README.md) | which model for what, and one dated guide per model |

## The free tools

Run from `skills/ai-film-kit/scripts`.

```
cd storyboard-sketch && npm install && cd ..
node storyboard-sketch/sketch.cjs storyboard-sketch/example-spec.json out --thumbs
node storyboard-sketch/animatic.cjs storyboard-sketch/example-spec.json out
node film-log/log.cjs check "film-log/example/Walk Home"
node film-log/log.cjs doc "film-log/example/Walk Home"
node cut/server.js "path/to/your/film folder"
```

That draws the example board, plays it at real length, writes its film document, and opens Cut, the small editor, on your clips.

![Cut, the local editor](docs/img/cut-editor.png)

## Using Cut

| Key | Action |
|---|---|
| Space | Play / pause |
| S | Split at the playhead |
| Delete | Remove the selected item |
| ← → | One frame (Shift: one second) |
| ↑ ↓ | Previous / next cut |
| T | Caption at the playhead |
| N | Review note at the playhead |
| F | Save the current frame as PNG (for bridge clips and start frames) |
| + − or Ctrl + scroll | Zoom |
| Ctrl/Cmd Z, Shift Ctrl/Cmd Z | Undo, redo |

- Drag clips from the media panel onto the video track, or drop files from your desktop anywhere.
- Drag a clip's edges to trim, its body to reorder. Music moves freely; drag its left edge to pick the song section.
- Add a song and Cut detects its tempo; beat ticks appear on the ruler and trims snap to them. Fix the BPM or first beat in the project panel if needed.
- Clips with no audio stream are flagged, because every clip should carry its own scene sound.
- Export mixes clip sound, music, fades and captions, and writes a cut list beside the video for CapCut or for your agent.

The `cut.json` format is documented in [`skills/ai-film-kit/references/cut-editor.md`](skills/ai-film-kit/references/cut-editor.md).

## Limits

- The kit lowers waste. It can't promise a good take, or the lowest possible cost.
- The sketches are for staging and timing. Figures are simple mannequins.
- Cut has one video track and hard cuts only, with no colour grading or keyframed volume. Finish in a full editor when you need those.
- The films so far were made on Runway and fal. Other providers are covered by the general rules and have had less testing.
- Model guides are dated December 2026. Models and prices change monthly, so the skill tells your agent to check live limits first.

## Contributing

Lessons from your own films are welcome, especially failures with numbers. See [AGENTS.md](AGENTS.md) for the ground rules.

## License

MIT. Inter is under the SIL Open Font License.
