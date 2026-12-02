#!/usr/bin/env python3
"""Optional Edge-TTS voiceover generator for Filipino / Taglish 30-45s scripts.
Requires: pip install edge-tts
Usage:
  python3 tts.py script.txt --out voice.mp3
  python3 tts.py script.txt --voice fil-PH-AngeloNeural --rate +5% --out voice.mp3
Voices:
  fil-PH-AngeloNeural  (Male, Filipino/Tagalog - default for kwento narration)
  fil-PH-BlessicaNeural (Female, Filipino/Tagalog)
  en-PH-JamesNeural    (Male, Philippine English - great for English/Taglish)
  en-PH-RosaNeural     (Female, Philippine English)
"""
import argparse, asyncio, sys

async def synth(text, voice, rate, out_path):
    try:
        import edge_tts
    except ImportError:
        print("edge-tts not installed. Run: pip install edge-tts", file=sys.stderr)
        sys.exit(1)
    comm = edge_tts.Communicate(text, voice=voice, rate=rate)
    await comm.save(out_path)
    print(f"Generated {out_path} ({voice}, rate={rate})")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script", help="Path to script.txt")
    ap.add_argument("--voice", default="fil-PH-AngeloNeural")
    ap.add_argument("--rate", default="+5%")
    ap.add_argument("--out", default="voice.mp3")
    args = ap.parse_args()
    with open(args.script, "r", encoding="utf-8") as f:
        text = " ".join(line.strip() for line in f if line.strip())
    asyncio.run(synth(text, args.voice, args.rate, args.out))

if __name__ == "__main__":
    main()
