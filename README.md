# Kwento Shorts 🇵🇭

A production studio & AI-agent skill for **30–45 second vertical animated Filipino Old & Funny Stories** (`1080x1920`, `30 fps`), built for Facebook Reels / Shorts.

Run `install.sh`, type **`/kwentoshort`** in your AI agent, pick 1 of the 10 generated Filipino story ideas, and the agent automatically writes the Taglish script, generates the voiceover audio, animates the 2D/3D barrio scene, mixes music/SFX at `-6 dB`, and outputs a ready-to-post MP4.

---

## One-Command Setup

### Prerequisites
- **Node.js** >= 22.6
- **Python 3** with `numpy` and `Pillow`
- **ffmpeg** & **ffprobe**
- **Playwright** with Chromium (`npm i -g playwright && npx playwright install chromium`)

### Install the `/kwentoshort` Skill
```bash
git clone https://github.com/AllensCreations/kwento-shorts.git
cd kwento-shorts
bash install.sh
```

`install.sh` will:
1. Install `/kwentoshort` (`SKILL.md` + `kit/` symlink) into `~/.agents/skills/kwentoshort` and `~/.gemini/config/skills/kwentoshort`.
2. Check required CLI tools (`node`, `python3`, `ffmpeg`, `git`, `playwright`).
3. Install `edge-tts` so your AI agent can auto-generate Filipino/Taglish voiceovers (`fil-PH-AngeloNeural`, `fil-PH-BlessicaNeural`, `en-PH-JamesNeural`, `en-PH-RosaNeural`).

---

## AI Agent Workflow (`/kwentoshort`)

1. **Start**: Type `/kwentoshort` in your AI agent (optionally add a vibe like *"barrio ghost comedy"* or *"Juan Tamad style"*).
2. **Pick an Idea**: The agent gives you **10 numbered 30–45s Filipino story ideas**. Reply with a number (`1`–`10`).
3. **Auto-Build**: The agent writes the 30–45s Taglish script, generates `voice.mp3` via `tts.py`, aligns phrases with `timing.py`, builds the 3D/2D animation (`story.js` + `cast.js`), mixes music/SFX at `-6 dB` (`mix.py`), renders frames via headless Chromium (`render.mjs`), and encodes the final `1080x1920` MP4 (`finish.sh`).

---

## Repository Structure

```
kwento-shorts/
├── install.sh                    # One-command installer for /kwentoshort skill & deps
├── SKILL.md                      # AI agent skill (/kwentoshort)
└── kit/
    ├── README.md                 # Engine & tools quick reference
    ├── vendor/
    │   └── toon.ts               # Core Pen / head / face drawing library (MIT)
    ├── engine/
    │   ├── index.html            # Headless WebGL host page
    │   ├── main.js               # Three.js toon renderer, ink pass, DOF & post-processing
    │   ├── motion.js             # Camera keyframes, easing, idle, blink & walk helpers
    │   ├── paint.js              # Painted textures (nipa, bamboo, banig, bananaLeaf, planks, etc.)
    │   └── cast.js               # Filipino cast (pinoyFront, salakot, barong, pusod, tsinelas)
    ├── tools/
    │   ├── setup.sh              # Scaffolds a new short project directory
    │   ├── tts.py                # Edge-TTS Filipino/Taglish voiceover generator
    │   ├── timing.py             # Aligns script phrases to voiceover audio
    │   ├── mix.py                # Gated-RMS 50% (-6 dB) music + peak-capped SFX mixer
    │   ├── render.mjs            # Playwright headless WebGL frame renderer
    │   ├── sheet.py              # Stills contact sheet generator for look checks
    │   └── finish.sh             # Loudness normalization (-14 LUFS), H.264 encode & QA
    └── example/
        └── juan-tamad-bayabas/   # 35s starter Filipino story ("Si Juan at ang Bayabas")
```

## Filipino Cast (`OUTFITS` in `kit/engine/cast.js`)

- `juan` — Camisa de chino, rolled pants, tsinelas, salakot
- `lolo` — Barong Tagalog, white hair/moustache, tsinelas (`cane` pose supported)
- `lola` — Baro't saya, hair bun (`pusod`), tsinelas (`fan` pose supported)
- `kapitan` — Stout Barangay Captain in embroidered barong
- `tindera` — Sari-sari store vendor with apron & `pusod`
- `bata` — Barrio kid proportions with bright shirt & tsinelas
- `tambay` — Kanto tambay with cap & moustache
- `albularyo` — Folk healer with bandana & beard
- `kuya` / `ate` — Classic everyday Filipino characters

## Manual CLI Usage (Without an AI Agent)

```bash
bash kit/tools/setup.sh ~/shorts/juan-bayabas
cd ~/shorts/juan-bayabas
python3 tts.py script.txt --voice fil-PH-AngeloNeural --out voice.mp3
python3 timing.py voice.mp3 script.txt --out work
node render.mjs stills "5,150,300,450,600,750,900"
python3 sheet.py stills stills/sheet.jpg
python3 audio.py
python3 mix.py voice.mp3 music.wav sfx.wav
node render.mjs frames "0-1049"
bash finish.sh "Si Juan at ang Bayabas"
```

## License

Engine & `toon.ts` base built on `github.com/mromidev/claude-animated-shorts` (MIT).
