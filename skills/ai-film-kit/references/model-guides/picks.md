---
title: Which model for what
last_checked: 2026-12-17
---
<!-- One row per job. Edit freely; the page rebuilds from this file. Model ids must match files in models/. -->
| Job | First pick | Runner-up | Why |
|---|---|---|---|
| Look tests (text only, cheapest) | recraft-v4.1-flash | seedream-5.5 | 1-2 cr a frame. Recraft reads least "AI" (hand-drawn, paper grain); Seedream for soft clean anime. Test 2-4 looks from the person's known taste. |
| Character sheets and reference sheets | seedream-5.5 | nano-banana-3 | 2 cr + 0.8 per ref, up to 10 refs, holds a soft painted look. Make sheets 16:9 so video output stays 16:9. |
| Fixing a still (prop size, wardrobe, one detail) | nano-banana-3 | gpt-image-2.6-flare | Relative edits ("30% narrower, keep everything else") with the sheet passed every time. GPT Image Sunburst for many rounds of "change only X". |
| Frames with readable text (signs, titles) | ideogram-4.6 | gpt-image-2.6-flare | Best text rendering. Otherwise say "no readable signs". |
| Repaint a blockout into the film's look | magnific-style-transfer | seedream-5.5 | Keeps the composition, borrows the look of one style image. Never restyle by editing old frames. |
| Long look-locked take (12-45 s) from a sheet | kling-4-5 | happywan | Timed shot list in one ~52k-char prompt, 6.6 cr/s at 480p. HappyWan if you need many reference images or extend. |
| Shots that need reference images of the cast | seedance-2.5 | kling-4 | Seedance takes 30 image, 10 video, 10 audio refs tagged @Image1. Kling 4 takes 10 images + 5 videos. |
| Cheapest draft and model shootout | gemini-omni-1.2-flash | seedance-2 | 2 cr/s at 360p with start/end frame and refs. Shootout on the same start frame, then stay on the winner. Seedance 2.0 Mini is the cheap reference-driven option. |
| Short precise camera move from a locked frame | gen-4.5 | kling-4-flash | 12 cr/s, motion-only prompt, start frame carries identity. No audio. |
| Short polished dialogue shot (up to 8 s) | veo-3.1 | kling-4-5 | Best English lip sync, 40 cr/s with audio. Keep an exchange inside one take. |
| Fix one detail in a good take | aleph-2 | kling-4 | 28 cr/s: only when re-rolling the take costs more. Approve the keyframe preview first. Trim or bridge clip before either. |
| Drive a character's face from a real performance | act-two | kling-3-motion-control | 5 cr/s, one person, face visible, no cuts. Run after any Aleph edit. |
| Score cut to an exact length | eleven-music-v2.5 | ace-music-v1 | 3-600 s exact, instrumental flag, BPM and key held. Check licence: film use needs Enterprise on Eleven's terms. |
| Mood and temp music | lyria-3-pro | eleven-music-v2.5 | 4-8 cr flat per track. No length control. |
| Rebuild a clip's sound (remove baked-in music, keep dialogue) | mirelo-sfx-2.1 | seed-audio-1.5 | Video-to-SFX with preserveSpeech, then add_audio_to_video with replace. |
| Character voices (TTS) | eleven_v4 | gemini-3.8-flash-tts | Fixed voiceId + seed + languageCode "en" per character, 3-5 cr per 1000 chars. |
| 4K finish of the locked cut | topaz-video-upscale | fal-bytedance-upscaler | 2 cr/s on Runway. fal Bytedance $0.029/s (set target_fps 24, aigc preset). Upscale only cut segments + 0.5 s handles. |
