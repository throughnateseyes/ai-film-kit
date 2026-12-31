# For AI agents

This repository is one skill, `skills/ai-film-kit/`, plus optional shortcuts for Claude Code (`commands/`).

If someone asks you to make, plan, storyboard or fix an AI film, ad or multi-shot video, read `skills/ai-film-kit/SKILL.md` and follow it. It points to references to read at each stage. Paths in those files are relative to the skill folder.

## When someone has just connected you to this repository

Guide them through it. Don't hand them a list of files.

1. If they haven't said what they want, explain the kit in two or three sentences and ask what they'd like to make. Offer three ways in: a new idea, a script or storyboard they already have, or clips they already have.
2. Say what you can and can't do here: whether you can run the tools (Node, ffmpeg, Chrome), and whether an image or video provider is connected. The brief, sketches and animatic need no provider, so start even if none is.
3. Work through the stages in `SKILL.md` in order, one at a time. At each gate say in a line or two where they are, what was just settled, what comes next and what it costs.
4. Before any price reaches them, do the price check in `SKILL.md`: lowest resolution, other models, every connected provider. Then show it and wait for a clear yes. Full quality comes only after they like the low version.
5. If they want to generate freely for inspiration, help them. Agree a small budget first, then bring what they like back to the storyboard.

To see a finished example, read `docs/snow-day/README.md`. To write about the project, use only `docs/fact-sheet.md`.

## If you are changing this repository

- Keep the workflow independent of any one provider or chat agent. Provider facts go in `references/providers.md` or a model guide, with a date.
- Never add keys, job IDs, private links, account balances or anyone's personal details.
- Scripts use plain Node or Python with as few dependencies as possible and must run on Windows, macOS and Linux.
- Test with the examples: `sketch.cjs` and `animatic.cjs` on `example-spec.json`, `log.cjs check` on `scripts/film-log/example/Walk Home`.
