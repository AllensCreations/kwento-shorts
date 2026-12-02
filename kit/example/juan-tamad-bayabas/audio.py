#!/usr/bin/env python3
"""Synthesizes playful barrio music bed (music.wav) and comic SFX (sfx.wav) for 'Si Juan at ang Bayabas'."""
import wave
import numpy as np

SR = 48000
DUR = 35.0
N = int(SR * DUR)

def write_wav(path, x):
    x = np.clip(x, -0.99, 0.99)
    pcm = (x * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

def pluck(freq, dur, amp=0.25):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 7.5)
    return amp * env * (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(4 * np.pi * freq * t))

def make_music():
    out = np.zeros(N, dtype=np.float32)
    # Playful plucked guitar/marimba barrio groove (stops at 30.0s twist)
    notes = [261.6, 329.6, 392.0, 329.6, 293.7, 349.2, 440.0, 349.2]
    step = int(0.375 * SR)
    for i, pos in enumerate(range(0, int(30.0 * SR), step)):
        sig = pluck(notes[i % len(notes)], 0.35, 0.22)
        end = min(N, pos + len(sig))
        out[pos:end] += sig[:end - pos]
    # Low comic drone on twist (30.0s - 35.0s)
    t_twist = np.arange(N - int(30.0 * SR)) / SR
    out[int(30.0 * SR):] += 0.12 * np.sin(2 * np.pi * 110.0 * t_twist) * np.exp(-t_twist * 0.5)
    return out

def make_sfx():
    out = np.zeros(N, dtype=np.float32)
    # Guava drop boing/thud at frame 820 (~27.33s)
    pos = int(27.33 * SR)
    t = np.arange(int(0.35 * SR)) / SR
    thud = 0.45 * np.exp(-t * 14.0) * np.sin(2 * np.pi * (180.0 - 90.0 * t) * t)
    out[pos:pos + len(thud)] += thud
    # Twist sting at frame 900 (30.0s)
    pos2 = int(30.0 * SR)
    t2 = np.arange(int(0.5 * SR)) / SR
    sting = 0.35 * np.exp(-t2 * 6.0) * (np.sin(2 * np.pi * 220 * t2) + np.sin(2 * np.pi * 233 * t2))
    out[pos2:pos2 + len(sting)] += sting
    return out

if __name__ == "__main__":
    write_wav("music.wav", make_music())
    write_wav("sfx.wav", make_sfx())
    print("wrote music.wav and sfx.wav")
