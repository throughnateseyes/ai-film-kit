# Cut editor

Cut is a small video editor that runs on the person's own computer at `http://localhost:4321`. It is built for AI clips: one video track that ripples like CapCut's main track, a music track for the person's song, captions, review notes, a beat grid, and an ffmpeg export. The whole timeline lives in one file, `cut.json`, in the film folder. You edit that file; the open editor reloads within two seconds. The person then fine-tunes by hand.

## Start it

Needs Node 18+ and ffmpeg on PATH (`winget install Gyan.FFmpeg`, `brew install ffmpeg`, `sudo apt install ffmpeg`).

```
node scripts/cut/server.js "<film folder>"            # opens the browser
node scripts/cut/server.js "<film folder>" --no-open --port 4400
```

Run it in the background; it keeps serving until stopped. It scans the folder (4 levels deep, skipping `exports/` and `.cut/`) for video and audio. Files dropped into the editor land in `<film>/media/`.

## cut.json

```json
{
  "version": 1,
  "name": "Walk Home",
  "settings": { "aspect": "16:9", "resolution": 1080, "fps": 30 },
  "video": [
    { "id": "1A", "src": "clips/01_1A.mp4", "in": 0.6, "out": 4.4, "speed": 1, "volume": 1 }
  ],
  "music": [
    { "id": "song", "src": "audio/song.mp3", "start": 0, "in": 143.0, "out": 195.0, "volume": 0.9, "fadeIn": 0, "fadeOut": 2 }
  ],
  "captions": [ { "id": "c1", "text": "Want to walk home together?", "start": 2.1, "dur": 2.0 } ],
  "notes": [ { "id": "n1", "t": 24.3, "text": "branch snaps with nothing hitting it" } ],
  "beat": { "bpm": 63.0, "offset": 0.21 }
}
```

- Give a clip a `label` saying what it is for. A note's time maps to a source time: `in + (t - clip start) * speed`.
- `video` plays in array order with no gaps. Each clip's length on the timeline is `(out - in) / speed`. `src` is relative to the film folder, forward slashes.
- `music.start` is the timeline time; `in`/`out` are seconds inside the song file (a song section starting at 2:23 is `in: 143`).
- `beat.offset` is the first beat in timeline seconds. The editor shows beat ticks and snaps to them.
- `settings.aspect`: `16:9`, `9:16`, `1:1`, `4:5`, `2.39:1`. Clips of another shape are letterboxed, never stretched.
- `notes` are the person's review notes. Read them, answer each with the cheapest fix (the fix ladder in `SKILL.md`), and remove a note once it is fixed.
- Write the file atomically (write a temp file, then rename) and keep ids stable so the person's selection survives a reload.

## Building a rough cut on the beat

1. Get the song section and its beat grid. Cut detects tempo when music is added; for exact numbers run librosa if available (`beat_track`, `onset_detect`) and write `bpm` and `offset`.
2. Assign each shot a whole number of beats (or bars) from the cut list. Clip length = beats x 60 / bpm.
3. Choose each clip's `in` so the action you want lands inside the window; leave handles in the source.
4. Put big moments on downbeats and section changes; put a hard cut on the loudest hit.
5. Write `cut.json`, tell the person what to look at, and ask them to leave notes with N.

An **animatic** is the same thing with still images: render each sketch panel or start frame to a short clip first (`ffmpeg -loop 1 -t <sec> -i panel.png -vf scale=1920:-2,format=yuv420p panel.mp4`), then list them on the video track. For a quick one with no editing, use `animatic.cjs` (`storyboard.md`).

## Export

The Export button (or `POST /api/export` with `{"name": "..."}` while the server runs) writes `exports/<name> <time>.mp4` and `<name> <time> cut-list.md`. Clip sound, music (with fades), captions and a peak limiter are mixed in. Progress: `GET /api/export/status`. Every clip is normalised one at a time, then joined, so long 4K cuts don't exhaust memory.

Other endpoints: `GET /api/media` (files with duration, size, has-audio), `POST /api/frame {"src","t"}` saves a PNG to `frames/` (use it for bridge-clip start and end frames).

## Reviewing from a phone

Cut runs on the person's computer. If they review from a phone, share each exported cut and ask for notes with times, or publish a private review page: a player, frame-step buttons, and a way to pin a note to a time. Turn each note into a take and a frame, look at those frames, pick the smallest fix, and list each fix with its new time when you send the next cut.

## What Cut does not do (yet)

No transitions beyond hard cuts, no colour grading, no keyframed volume, one video track. Hand a project to CapCut or another editor with the exported cut list when the person needs those.
