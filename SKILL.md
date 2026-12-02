---
name: kwento-shorts
description: Make a 30-45s vertical animated Filipino Old & Funny Story short (1080x1920, 30fps). Offers 10 Taglish/Filipino story ideas, writes a 30-45s script, then turns the voiceover (uploaded or Edge-TTS) into a finished MP4 with music and SFX at half the voice level.
---

# Kwento Shorts: 30–45s Filipino Old & Funny Stories

The look: flat 2D bean-head Filipino cartoon characters (`pinoyFront` in `cast.js` with plum outlines, salakot, barong, baro't saya, tsinelas) in a colourful 3D barrio world with black ink outlines, painted textures (`nipa`, `bamboo`, `banig`, `bananaLeaf`), depth-of-field and gliding cameras. Output is 1080x1920, 30 fps, matched to the voiceover length (target **30–45 s**). Music and SFX sit at **50 % of the voice level (−6 dB)**.

## Rules
- Stories, characters and shots are always original or fresh retellings of classic Filipino folklore/barrio humor. Never copy another creator's video shot for shot.
- No real, named living people as the butt of a joke, and no brand mascots or logos.
- No captions unless the user explicitly asks.
- Never edit or re-time the voice. The picture is timed to it, and every visual reaction lands 0–3 frames before its word.
- **Audio levels:** music sits at 50 % of voice gated RMS (−6 dB). SFX sit at ≤50 % with peaks capped at 0.7× voice peak. Always mix with `mix.py`.
- Keep the user informed and send a stills contact sheet (`sheet.py`) before the full render.

## Stage 1: Intake (always first)
If an audio file is already attached, skip to Stage 4. Otherwise ask: **"Where are you starting from?"**
- **Voiceover ready**: ask for the audio file + script text, then go to Stage 4.
- **I have a script, need the voiceover**: tighten to 30–45 s (~90–135 words in Taglish), offer Edge-TTS (`tts.py`) or recording tips, then go to Stage 4.
- **Need video ideas and a script**: go to Stage 2.

## Stage 2: 10 Filipino Story Ideas
Give 10 numbered ideas in one reply, mixing classic Pinoy folklore, barrio kwento, lolo/lola wisdom-gone-wrong, sari-sari store mishaps, and Juan Tamad-style logic. Each idea gets:
- **Title** (5–8 words, curiosity-driven, e.g. *"Si Juan at ang Bayabas"*).
- **Hook line**: first spoken sentence in conversational Taglish.
- **The twist**: the ironic/funny punchline at the end.
- **Why it animates well**: 2–3 visual beats.
- **Type**: folklore, barrio legend, or original kwento.

## Stage 3: 30–45s Taglish Script
Write narration only (no stage directions), sized at **~3.0 words/s** for Taglish/Filipino:
- **30 s ≈ 90 words** | **38 s ≈ 115 words** | **45 s ≈ 135 words**
Formula:
1. **Hook** (sentence 1, no setup): absurd Pinoy situation.
2. **Setting** (1–2 lines): barrio, sari-sari store, plaza, or bahay kubo.
3. **Escalation** (2–3 beats): neighbors/tindera/kapitan react or doubt.
4. **Pivot**: *"Pero nang..."* / *"Tapos biglang..."*
5. **Twist / payoff**: short, ironic punchline as the final words.

Then offer:
- **Option A**: Record your own voiceover or use ElevenLabs (upload `.mp3`/`.wav`).
- **Option B**: Generate locally with Edge-TTS (`python3 tts.py script.txt --voice fil-PH-AngeloNeural --out voice.mp3`).

## Stage 4: Build the Video
### 4.1 Setup & Timing
```bash
bash kit/tools/setup.sh ~/shorts/<slug>
cd ~/shorts/<slug>
# Optional TTS if no voiceover uploaded:
python3 tts.py script.txt --voice fil-PH-AngeloNeural --out voice.mp3
python3 timing.py voice.mp3 script.txt --out work
```
Check `work/phrases.json` so pauses fall at sentence ends. `TOTAL = round(duration * 30)`.

### 4.2 Shot Plan (`work/PLAN.md`) & Cast (`web/cast.js`)
- Available Filipino `OUTFITS`: `juan`, `lolo`, `lola`, `kapitan`, `tindera`, `bata`, `tambay`, `albularyo`, `kuya`, `ate`.
- Arm poses: `hang`, `point`, `up`, `wave`, `hip`, `belly`, `temple`, `lift`, `reach`, `cheek`, `cross`, `thumb`, `cane`, `fan`.
- Expressions: `neutral`, `stern`, `grin`, `laugh`, `whistle`, `nervous`, `shock`, `relief`, `relief_open`, `dazed`, `pained`, `smile`, `smile_closed`, `lick`, `snore`, `stubborn`, `squint`, `smug`.
- After editing `web/cast.js`, rebuild with `cat web/toonbase.js web/cast.js > web/toon.js`.

### 4.3 Look Check, Audio Mix & Render
```bash
node render.mjs stills "5,150,300,450,600,750,900"
python3 sheet.py stills stills/sheet.jpg
# After verifying stills:
python3 audio.py
python3 mix.py voice.mp3 music.wav sfx.wav
node render.mjs frames "0-<TOTAL-1>"
bash finish.sh "Title"
```
Verify `out/qa_sheet.jpg` and check that there are no frozen or black frames.
