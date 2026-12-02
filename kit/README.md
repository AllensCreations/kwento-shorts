# kwento-short-kit
Audio in, finished 30-45s vertical Filipino cartoon short out. 2D bean-head Filipino cards (`cast.js`) in an inked, painted 3D barrio world (Three.js r160 in headless Chromium, no GPU needed), with synthesized music and SFX.

- `engine/` renderer: world helpers, cards, ink pass, lens blur (`main.js`), painted barrio textures (`paint.js`), Filipino cast drawing (`cast.js` on top of `vendor/toon.ts`), motion helpers (`motion.js`).
- `example/juan-tamad-bayabas/` starter 35s Filipino story ("Si Juan at ang Bayabas").
- `tools/` `setup.sh`, `tts.py`, `timing.py`, `mix.py`, `render.mjs`, `sheet.py`, `finish.sh`.

Quick start: `bash tools/setup.sh ~/shorts/my-kwento && cd ~/shorts/my-kwento`
