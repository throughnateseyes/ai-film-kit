---
description: Open Cut, the local video editor, on a film folder (and optionally lay out a rough cut first)
argument-hint: "[film folder] [what to cut, optional]"
---

Open the Cut editor for this film. Follow the `cut-editor` skill.

1. Work out the film folder: the path in "$ARGUMENTS" if one is given, otherwise the current working directory. It should contain the clips (any depth up to 4 folders).
2. Check that `node` (18+) and `ffmpeg` are installed. If ffmpeg is missing, tell the person the one install command for their system (Windows `winget install Gyan.FFmpeg`, macOS `brew install ffmpeg`, Linux `sudo apt install ffmpeg`) and stop.
3. Find the editor at `${CLAUDE_PLUGIN_ROOT}/editor/server.js`. If that variable is empty, look for `editor/server.js` inside the film-kit plugin folder under `~/.claude/plugins/`.
4. If the person asked for a cut ("lay the clips on the song", "make an animatic", "cut to the beat"), write `cut.json` in the film folder first, as the skill describes.
5. Start the server in the background: `node <server.js> "<film folder>"`. It prints the URL (default http://localhost:4321, the next free port if taken) and opens the browser.
6. Reply with the link and two lines on what is on the timeline and what to look at. Remind them that N drops a review note you can read later.
