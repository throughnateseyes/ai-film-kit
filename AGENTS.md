# For AI agents

This repository is one skill, `skills/ai-film-kit/`, plus optional shortcuts for Claude Code (`commands/`).

If someone asks you to make, plan, storyboard or fix an AI film, ad or multi-shot video, read `skills/ai-film-kit/SKILL.md` and follow it. It points to references to read at each stage. Paths in those files are relative to the skill folder.

If you are changing this repository:

- Keep the workflow independent of any one provider or chat agent. Provider facts go in `references/providers.md` or a model guide, with a date.
- Never add keys, job IDs, private links, account balances or anyone's personal details.
- Scripts use plain Node or Python with as few dependencies as possible and must run on Windows, macOS and Linux.
- Test with the examples: `sketch.cjs` and `animatic.cjs` on `example-spec.json`, `log.cjs check` on `scripts/film-log/example/Walk Home`.
