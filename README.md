# AI film kit

**Make AI films with a plan. See the whole film as sketches, agree on every shot, then pay to generate it.**

One skill for your AI agent, covering a film from first idea to final cut. It works with any image and video provider your agent can reach (fal, Runway, Sunra, Melius or another), and with any agent that can read a folder of instructions, not only Claude. It came out of making real short films, and most of its rules are there because breaking them cost money.

![A storyboard drawn by the kit](docs/img/sketch-board.png)

## How it works

```mermaid
flowchart LR
  A[Talk through the idea] --> B[Sketch board and maps] --> C[Timed animatic]
  C -->|"this is the cut"| D[Look, characters, places]
  D --> E[Start frames] -->|continuity and scale checks| F[Pilot]
  F --> G[Draft clips] --> H[Rough cut]
  H -->|your notes| I[Cheapest fix first]
  I --> J[Final quality, only for the seconds in the cut]
```

- **See it first.** Rough panels, top-down maps and a timed video of the board, all drawn on your computer for free.
- **Talk it through.** Your agent asks a few questions at a time, shows you something at each step, and says what a generation is for before making it.
- **Keep it consistent.** One anchor for the look, one sheet per character, one plate per place, and a check of every frame for continuity, scale and story logic.
- **Spend on purpose.** Every paid batch is listed with its cost and waits for your yes. Fixes start with the free ones.
- **Keep the record.** One document holds the storyboard, every decision and why, what you spent, and the exact prompts.

In the first six films, about a third of the money went to work that never reached the cut. The numbers behind each rule are in [docs/lessons.md](docs/lessons.md).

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

Then say what you want to make: *"I have an idea for a 30-second film about two friends walking home."* In Claude Code, `/new-film`, `/cut`, `/fix-notes` and `/update-model` are shortcuts.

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

- The sketches are for staging and timing. Figures are simple mannequins.
- Cut has one video track and hard cuts only, with no colour grading or keyframed volume. Finish in a full editor when you need those.
- We have made films on fal and Runway. Other providers are covered by the general rules and have had less testing.
- Model guides are dated December 2026. Models and prices change monthly, so the skill tells your agent to check live limits first.

## Contributing

Lessons from your own films are welcome, especially failures with numbers. See [AGENTS.md](AGENTS.md) for the ground rules.

## License

MIT. Inter is under the SIL Open Font License.
