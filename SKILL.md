---
name: kwentoshort
description: Triggered via /kwentoshort. Generates 10 Filipino Old & Funny Story ideas (30-45s), lets the user pick one, writes the Taglish script, auto-generates the voiceover with Edge-TTS, and renders the full 1080x1920 MP4 automatically.
---

# /kwentoshort — 30–45s Filipino Old & Funny Stories (Idea → Audio → MP4)

The look: flat 2D bean-head Filipino cartoon characters (`pinoyFront` in `cast.js` with plum outlines, salakot, barong, baro't saya, tsinelas) in a colourful 3D barrio world with black ink outlines, painted textures (`nipa`, `bamboo`, `banig`, `bananaLeaf`), depth-of-field and gliding cameras. Output is **1080x1920, 30 fps, 30–45 s**, with music and SFX mixed at **50 % of the voice level (−6 dB)**.

## Rules
- Stories, characters and shots are always original or fresh retellings of classic Filipino folklore/barrio humor. Never copy another creator's video shot for shot.
- No real, named living people as the butt of a joke, and no brand mascots or logos.
- No captions unless the user explicitly asks.
- Never edit or re-time the voice. The picture is timed to it, and every visual reaction lands 0–3 frames before its word.
- **Audio levels:** music sits at 50 % of voice gated RMS (−6 dB). SFX sit at ≤50 % with peaks capped at 0.7× voice peak. Always mix with `mix.py`.

## Step 1: 10 Filipino Story Ideas (Immediate)
Unless the user already attached an audio file or pasted a finished script, **immediately reply with 10 numbered 30–45s story ideas** (mix classic Pinoy folklore, barrio kwento, lolo/lola wisdom-gone-wrong, sari-sari store mishaps, and Juan Tamad-style logic).

Each idea gets:
- **Title** (5–8 words, e.g. *"Si Juan at ang Bayabas"*).
- **Hook line**: first spoken sentence in conversational Taglish.
- **The twist**: the ironic/funny punchline at the end.
- **Visual beats**: 2–3 funny moments we can animate.

End with: **"Reply with a number (1–10) to generate the script, voiceover, and full video (or say 'more' for 10 new ideas)."**

## Step 2: Script + Auto-Audio + Full Video (After User Picks)
Once the user picks a number, run everything end-to-end without stopping:

### 2.1 Write the 30–45s Taglish Script
Write narration only (no stage directions), sized at **~3.0 words/s** for Taglish/Filipino:
- **30 s ≈ 90 words** | **38 s ≈ 115 words** | **45 s ≈ 135 words**
Structure: **Hook** (absurd Pinoy situation) → **Setting** (barrio/sari-sari/bahay kubo) → **Escalation** (2–3 beats) → **Pivot** (*"Pero nang..."*) → **Twist / payoff** (short punchline as the final words).

### 2.2 Locate the Kit & Scaffold Project
Locate `kit/` inside the installed skill folder (`~/.agents/skills/kwentoshort/kit` or `~/.gemini/config/skills/kwentoshort/kit` or the `kwento-shorts/kit` repo) and run:
```bash
bash <kit>/tools/setup.sh ~/shorts/<slug>
cd ~/shorts/<slug>
```
Save the script to `script.txt`.

### 2.3 Generate Voiceover & Align Timing
If the user did not upload their own audio, generate it automatically with `tts.py`:
```bash
python3 tts.py script.txt --voice fil-PH-AngeloNeural --rate +5% --out voice.mp3
python3 timing.py voice.mp3 script.txt --out work
```
Check `work/phrases.json` so pauses fall at sentence ends. Set `TOTAL = round(duration * 30)` in `web/story.js`.

### 2.4 Build Shots (`web/story.js`) & Sound (`audio.py`)
- Available Filipino `OUTFITS` in `web/cast.js`: `juan`, `lolo`, `lola`, `kapitan`, `tindera`, `bata`, `tambay`, `albularyo`, `kuya`, `ate`.
- Arm poses: `hang`, `point`, `up`, `wave`, `hip`, `belly`, `temple`, `lift`, `reach`, `cheek`, `cross`, `thumb`, `cane`, `fan`.
- Expressions: `neutral`, `stern`, `grin`, `laugh`, `whistle`, `nervous`, `shock`, `relief`, `relief_open`, `dazed`, `pained`, `smile`, `smile_closed`, `lick`, `snore`, `stubborn`, `squint`, `smug`.
- If you customize `web/cast.js`, rebuild with `cat web/toonbase.js web/cast.js > web/toon.js`.
- Write `audio.py` to generate `music.wav` + `sfx.wav` synced to `SHOTS` / twist frame, then mix:
```bash
python3 audio.py
python3 mix.py voice.mp3 music.wav sfx.wav
```

### 2.5 Look Check, Render & Finish
```bash
node render.mjs stills "5,150,300,450,600,750,900"
python3 sheet.py stills stills/sheet.jpg
# Verify stills/sheet.jpg has no clipping/blocking, then render full video:
node render.mjs frames "0-<TOTAL-1>"
bash finish.sh "<Title>"
```
Inspect `out/qa_sheet.jpg` and deliver the final MP4 path (`out/<Title>.mp4`) along with the script and a one-line summary of the shots.
