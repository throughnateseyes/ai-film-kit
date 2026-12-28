# Scene sound

Audio was the most redone part of every film this kit came from: video models baked in music, invented speech in the wrong language, or came back near silent, and a stem-separation pass that removed the music also removed the dialogue we wanted. The rule set below stops that.

## The rule

Every clip carries full, consistent scene sound:

- **Ambience** for the place (street, wind in grass, room tone, rain).
- **Foley** for every visible action (footsteps, cloth, cups, doors, impacts).
- **Speech only when mouths move**, in the film's language, with the exact words written in the prompt.
- **No music** inside a clip unless the film calls for it, such as someone playing an instrument on screen. The song goes on its own track in the edit.
- **Never a near-silent clip.**

Ask the person once, at the brief, which language speech should be in and whether any clip should be dialogue-free. Write the answer in the project notes.

## Prompting

- Write every spoken line in quotes, with who says it and when: `0.5-2 s: she says "Want to walk home together tomorrow?"`. Never prompt "they chat" or "he says something": the model makes up words, often in another language.
- Say who speaks, to whom, what they feel and how it sounds, then the line: `3-5 s: Ana, to her brother, half-laughing, breathless and proud: "Your turn."`
- Give each speaker a short voice card (age, tone, accent, how it changes across the film) and paste it into every prompt where they speak. Words like "calm" and "quiet" flatten acting; name the feeling.
- Describe a sound by comparison ("cheers like a packed gym heard from the hallway") when the model reaches for stock effects.
- For clips with no speech: "no one speaks, no music; sound of <ambience>, <foley list>".
- For clips with speech: "no music; quiet <ambience> under the dialogue".
- Keep one ambience description per location and paste it verbatim into every clip in that location so the bed matches across cuts.

## Checks before a clip is shown (if you can't hear, measure)

```
# loudness and peaks: integrated loudness should land roughly between -30 and -14 LUFS
ffmpeg -i clip.mp4 -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "I:|Peak"
# long silences
ffmpeg -i clip.mp4 -af silencedetect=n=-45dB:d=1.0 -f null - 2>&1 | grep silence_
# is there an audio stream at all
ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 clip.mp4
```

- No audio stream or a silence covering most of the clip: fail, re-render with sound on or add designed sound.
- If a speech-to-text tool is available (from a provider or run locally), transcribe any clip where mouths move and compare with the script. A line in the wrong language or unscripted words: trim it out first (free), re-render only if the words are needed.
- Where a model that can listen is available, have it judge the key lines too.
- When you can't verify speech, say so to the person and name the clip and time, rather than guessing.

## Fixing

1. Invented speech in a clip that should be quiet: trim around it, or replace the clip audio with ambience from the same take (`ffmpeg -ss <quiet part>` looped under the shot).
2. Good picture, bad sound: a video-to-sound model can rebuild ambience and foley, and scripted lines can be made as speech and laid on top. Keep both in the film's language.
3. Music baked in: re-render with "no music" first. A stem separator is a last resort, and only to keep a voice: check afterwards that the voice survived, because separators often take dialogue out along with the music.
4. Levels between clips: fix in the edit (Cut has per-clip volume), not by re-rendering.
5. Do not auto-duck the person's music under dialogue unless they ask: an automatic mix felt broken to the person who wrote these rules. Give them clip sound and music on separate controls and let them balance.

## Delivery

- Deliver clips with their scene sound intact, plus the song as its own file. In Cut, clip sound sits on the video track and music on the music track with its own volume and fades.
- For social posts where music is added inside the app (licensing), also export a version without the music track.
