# AI film kit

**A Claude Code kit for making AI short films clip by clip, without burning credits on shots that never make the cut.**

It packages the workflow behind six short films made with Claude as producer: how to lock the story, the look and the geometry for free before paying for video, how to keep characters and places consistent across shots, how to get clean scene audio, and a small local video editor, **Cut**, that Claude and you edit together.

![Cut, the local editor](docs/img/cut-editor.png)

## What's inside

| | |
|---|---|
| **Cut** (`editor/`) | A minimal video editor that runs on your computer at `localhost`. Media bin, a rippling video track, a music track for your song with beat detection and snapping, trim, split, reorder, clip speed, clip and music volume with fades, burned-in captions, review notes, frame grab, and MP4 export with a cut list. The timeline is one JSON file, so Claude can lay out a rough cut and you take it from there. No dependencies beyond Node and ffmpeg. |
| **Skills** (`skills/`) | `film-pipeline` (the stages and gates, fix ladder, spend ledger), `continuity-director` (bible, style anchor, spec and review gate), `proportion-reviewer` (scale checks with a ruler-and-horizon method), `scene-sound` (ambience, foley, scripted speech, no music, audio checks), `film-log` (every idea, prompt, setting, reject and edit, written down as it happens), `cut-editor` (driving Cut), `storyboard-sketch` (free sketch panels and maps), `artifact-style` (pages that look like production documents, not AI slop). |
| **Commands** (`commands/`) | `/new-film` brief to costed plan with no spend, `/cut` opens the editor, `/fix-notes` reads your review notes and applies the cheapest fixes. |
| **Storyboard sketch tool** (`tools/storyboard-sketch/`) | Hand-drawn style storyboard panels from a JSON shot list. Free, offline. |
| **Film log** (`tools/film-log/`) | Checks the record for gaps, and turns it into a "How it was made" page with every prompt ready to copy. Task IDs and costs stay out. |
| **Style** (`style/`) | One stylesheet and a data-driven storyboard page template. |
| **Docs** (`docs/`) | [Lessons from six films](docs/lessons.md) and the [style guide](docs/style-guide.md). |

## The workflow

```mermaid
flowchart LR
  A[Brief] --> B[Sketch board] --> C[Timed animatic in Cut]
  C -->|"this is the cut"| D[Look lock]
  D --> E[Sheets + plates] --> F[Start frames]
  F -->|story-logic check| G[Model shootout]
  G --> H[Draft clips at 480p] --> I[Rough cut in Cut]
  I -->|your notes| J[Fix ladder]
  J --> K[Final quality only for the seconds in the cut]
```

Everything left of "Draft clips" is free or costs a few stills. The rule of thumb behind the whole kit: **fix it in the cheapest place it can be fixed.** A trim is free, a still is cheap, a clip is expensive, and a full re-render is the last resort. The details, and the numbers that taught each rule, are in [docs/lessons.md](docs/lessons.md).

## Install

### As a Claude Code plugin

In Claude Code:

```
/plugin marketplace add throughnateseyes/ai-film-kit
/plugin install film-kit@film-kit
```

Then start a film with `/new-film` or open the editor on a folder of clips with `/cut`.

### Skills only, in the Claude apps

Zip any folder in `skills/` and upload it under Settings, Capabilities, Skills. Each skill stands on its own; `film-pipeline` points to the others.

### Cut on its own

Needs [Node.js](https://nodejs.org) 18 or newer and ffmpeg (`winget install Gyan.FFmpeg` on Windows, `brew install ffmpeg` on macOS, `sudo apt install ffmpeg` on Linux).

```
git clone https://github.com/throughnateseyes/ai-film-kit
node ai-film-kit/editor/server.js "path/to/your/film folder"
```

Your browser opens at http://localhost:4321. Cut reads every video and audio file in the folder, saves the timeline to `cut.json` there, and writes exports to `exports/`.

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
- Export mixes clip sound, music, fades and captions, and writes a cut list beside the video for CapCut or for Claude.

The `cut.json` format is documented in [`skills/cut-editor/SKILL.md`](skills/cut-editor/SKILL.md).

## Recording how a film was made

Claude keeps `film-log.jsonl` in the film folder from the first idea on: what you said, each prompt exactly as sent, the model, length, quality and references, what was rejected and why, and what happened in the edit. Try it on the example:

```
node tools/film-log/log.cjs check "tools/film-log/example/Walk Home"
node tools/film-log/log.cjs page  "tools/film-log/example/Walk Home" making.html
```

`check` lists anything missing. `page` writes one HTML file you can share. The format is in [`skills/film-log/SKILL.md`](skills/film-log/SKILL.md).

## Limits

Cut is deliberately small: one video track, hard cuts only, no colour grading or keyframed volume. When a project needs those, export the cut list and finish in a full editor. The model notes in the skills reflect what held in late 2026; video models change monthly, so the skills tell Claude to check current prices and limits rather than trust them.

## License

MIT. Inter is under the SIL Open Font License.
