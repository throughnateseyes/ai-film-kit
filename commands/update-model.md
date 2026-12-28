---
description: Refresh the guide for one AI model, or write a new one, from live specs and current sources
argument-hint: "<model id or name> | --all-stale"
---

Refresh the model guide for "$ARGUMENTS". Spend nothing: never call a tool that generates, submits or uploads.

1. In the `ai-film-kit` skill's `references/model-guides/`, read `TEMPLATE.md`, `RESEARCH-BRIEF.md` and the model's guide if it exists. `--all-stale` means every guide whose `last_checked` is over 30 days old, one at a time.
2. Read the live inputs, lengths, resolutions, prompt limit and price from each connected provider that has the model. These override the old guide and the web.
3. Search for the maker's docs, changelog and dated posts newer than `last_checked`.
4. Rewrite the guide in the same shape. Keep every line under "Our notes" unless a newer test of ours contradicts it. Set `last_checked` and add a changelog line saying what changed.
5. If one model replaces another, set the old one's `status` and update `picks.md`.
6. Report what changed in 3-5 lines.
