#!/usr/bin/env bash
# One-command installer for the /kwentoshort AI skill + kit dependencies.
# Usage: bash install.sh
set -e

REPO_DIR="$(cd "$(dirname "$0")" && pwd)"
SKILL_NAME="kwentoshort"

echo "=== Installing /$SKILL_NAME skill ==="

# Install skill into standard agent skill directories (~/.agents/skills and ~/.gemini/config/skills)
for BASE in "$HOME/.agents/skills" "$HOME/.gemini/config/skills"; do
  DEST="$BASE/$SKILL_NAME"
  mkdir -p "$DEST"
  cp "$REPO_DIR/SKILL.md" "$DEST/SKILL.md"
  # Symlink kit/ so the skill can always locate kit/tools/setup.sh regardless of cwd
  ln -sfn "$REPO_DIR/kit" "$DEST/kit"
  echo "  -> Installed to $DEST"
done

echo ""
echo "=== Checking dependencies ==="
missing=0
for cmd in node python3 ffmpeg git; do
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "  [ok] $cmd ($(command -v "$cmd"))"
  else
    echo "  [missing] $cmd"
    missing=1
  fi
done

if python3 -c "import numpy, PIL" 2>/dev/null; then
  echo "  [ok] python3 numpy + Pillow"
else
  echo "  [warn] missing numpy/Pillow — install with: pip install numpy pillow"
fi

if python3 -c "import edge_tts" 2>/dev/null; then
  echo "  [ok] edge-tts (auto voiceover ready)"
else
  echo "  [info] installing edge-tts for auto Taglish/Filipino voiceovers..."
  pip install -q edge-tts 2>/dev/null || pip install --break-system-packages -q edge-tts 2>/dev/null || echo "  [warn] could not auto-install edge-tts; run: pip install edge-tts"
fi

if node -e "require.resolve('playwright')" 2>/dev/null || [ -d "$(npm root -g 2>/dev/null)/playwright" ]; then
  echo "  [ok] playwright"
else
  echo "  [warn] playwright not found globally — install with: npm i -g playwright && npx playwright install chromium"
fi

echo ""
if [ "$missing" -eq 0 ]; then
  echo "Done! Open your AI agent and type:  /kwentoshort"
else
  echo "Done, but please install the [missing] tools above before rendering."
fi
