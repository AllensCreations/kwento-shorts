# Kwento Shorts 🇵🇭

A production studio & AI-skill repository for **30–45 second vertical animated Filipino Old & Funny Stories** (`1080x1920`, `30 fps`), designed for Facebook Reels / Shorts.

Built on a Three.js r160 3D barrio world + flat 2D bean-head Filipino cartoon cards rendered headlessly via Playwright Chromium (no GPU or Remotion required), paired with Taglish voiceover timing and automated `-6 dB` gated-RMS audio mixing.

## Repository Structure

```
kwento-shorts/
├── SKILL.md                      # AI agent skill for 30-45s Filipino story generation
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
    │   ├── tts.py                # Optional Edge-TTS Filipino/Taglish voiceover generator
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
- `lolo` — Barong Tagalog, white hair/moustache, tsinelas (supports `cane` pose)
- `lola` — Baro't saya, hair bun (`pusod`), tsinelas (supports `fan` pose)
- `kapitan` — Stout Barangay Captain in embroidered barong
- `tindera` — Sari-sari store vendor with apron & `pusod`
- `bata` — Barrio kid proportions with bright shirt & tsinelas
- `tambay` — Kanto tambay with cap & moustache
- `albularyo` — Folk healer with bandana & beard
- `kuya` / `ate` — Classic everyday Filipino characters

## Requirements

- **Node.js** >= 22.6 (for native `stripTypeScriptTypes`)
- **Python 3** with `numpy` and `Pillow` (`edge-tts` optional for `tts.py`)
- **ffmpeg** & **ffprobe**
- **Playwright** with Chromium (`npm i -g playwright && npx playwright install chromium`)

## Quick Start

```bash
# 1. Create a new 30-45s short project from the starter Filipino template
bash kit/tools/setup.sh ~/shorts/juan-bayabas
cd ~/shorts/juan-bayabas

# 2. Generate a Taglish voiceover (or bring your own voice.mp3 / voice.wav)
python3 tts.py script.txt --voice fil-PH-AngeloNeural --out voice.mp3

# 3. Align timing & check phrases
python3 timing.py voice.mp3 script.txt --out work

# 4. Preview stills contact sheet before full render
node render.mjs stills "5,150,300,450,600,750,900"
python3 sheet.py stills stills/sheet.jpg

# 5. Synthesize barrio music + SFX and mix at -6 dB
python3 audio.py
python3 mix.py voice.mp3 music.wav sfx.wav

# 6. Render all frames & encode final 1080x1920 MP4
node render.mjs frames "0-1049"
bash finish.sh "Si Juan at ang Bayabas"
```

## License

Engine & `toon.ts` base built on `github.com/mromidev/claude-animated-shorts` (MIT).
