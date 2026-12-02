#!/usr/bin/env python3
"""Mix voiceover + music.wav + sfx.wav -> mix_raw.wav at exact gated-RMS ratios.
Music sits at 50% of voice gated RMS (-6.0 dB). SFX sits at <=50% with peaks capped at 0.7x voice peak.
Usage: python3 mix.py voice.mp3 music.wav sfx.wav [--out mix_raw.wav]
"""
import argparse, subprocess, tempfile, os, wave
import numpy as np

SR = 48000

def load_mono(path):
    if path.lower().endswith(".wav"):
        with wave.open(path, "rb") as w:
            ch, sw, sr = w.getnchannels(), w.getsampwidth(), w.getframerate()
            raw = w.readframes(w.getnframes())
        if sr == SR and sw == 2:
            arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
            return arr.reshape(-1, ch).mean(axis=1) if ch > 1 else arr
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp = tf.name
    try:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "wav", tmp],
            check=True,
        )
        with wave.open(tmp, "rb") as w:
            arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        return arr
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)

def gated_rms(x, frame=int(0.05 * SR), thresh_db=-35.0):
    n = len(x) // frame
    if n == 0:
        return float(np.sqrt(np.mean(x ** 2) + 1e-12))
    blocks = x[:n * frame].reshape(n, frame)
    rms = np.sqrt(np.mean(blocks ** 2, axis=1) + 1e-12)
    peak = np.max(rms)
    active = rms[rms >= peak * (10 ** (thresh_db / 20.0))]
    return float(np.mean(active)) if len(active) else float(np.mean(rms))

def fit_len(x, target):
    if len(x) >= target:
        return x[:target]
    return np.pad(x, (0, target - len(x)))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("voice")
    ap.add_argument("music")
    ap.add_argument("sfx")
    ap.add_argument("--out", default="mix_raw.wav")
    args = ap.parse_args()

    v = load_mono(args.voice)
    m = fit_len(load_mono(args.music), len(v))
    s = fit_len(load_mono(args.sfx), len(v))

    v_rms = gated_rms(v)
    v_peak = float(np.max(np.abs(v)) + 1e-9)

    m_rms = gated_rms(m)
    if m_rms > 1e-9:
        m = m * ((0.5 * v_rms) / m_rms)

    s_rms = gated_rms(s)
    if s_rms > 1e-9:
        s = s * min(1.0, (0.5 * v_rms) / s_rms)
    s_peak = float(np.max(np.abs(s)) + 1e-9)
    if s_peak > 0.7 * v_peak:
        s = s * ((0.7 * v_peak) / s_peak)

    mix = np.clip(v + m + s, -0.99, 0.99)
    pcm = (mix * 32767.0).astype(np.int16)
    with wave.open(args.out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

    m_db = 20 * np.log10((gated_rms(m) + 1e-9) / (v_rms + 1e-9))
    s_db = 20 * np.log10((gated_rms(s) + 1e-9) / (v_rms + 1e-9))
    print(f"voice rms={v_rms:.4f} peak={v_peak:.3f}")
    print(f"music vs voice: {m_db:+.1f} dB (target -6.0 dB)")
    print(f"sfx   vs voice: {s_db:+.1f} dB, peak={np.max(np.abs(s)):.3f} (cap {0.7*v_peak:.3f})")
    print(f"wrote {args.out} ({len(mix)/SR:.2f}s)")

if __name__ == "__main__":
    main()
