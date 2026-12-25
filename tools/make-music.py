#!/usr/bin/env python3
"""
We Wish You a Merry Christmas — the seasonal loop.

The melody is the traditional English carol (public domain). This file is our
own instrumental arrangement of it: a music-box line over a soft bass note per
bar, a little room, nothing sampled. Run it to regenerate the audio:

    python3 tools/make-music.py

It writes src/assets/audio/wish-you-merry-christmas.wav, which is then encoded
to .mp3 (see the two ffmpeg lines in the README of this file below).

Melody source (G major, 3/4, pickup on D), checked against three independent
transcriptions of the public-domain tune:
  D | G G A G F# | E E E | A A B A G | F# D D | B B C B A | G E D D | E A F# | G
  D | G G G | F# - F# | G F# E | D - A | B A G | D D D D | E A F# | G

ffmpeg -i wish-you-merry-christmas.wav -codec:a libmp3lame -b:a 64k \
       -ar 32000 -ac 1 wish-you-merry-christmas.mp3
"""

import math
import wave

import numpy as np

SR = 44100
BPM = 100
BEAT = 60.0 / BPM

# note names to midi
N = {
    'G2': 43, 'A2': 45, 'B2': 47, 'C3': 48, 'D3': 50, 'E3': 52, 'F#3': 54, 'G3': 55,
    'D4': 62, 'E4': 64, 'F#4': 66, 'G4': 67, 'A4': 69, 'B4': 71,
    'C5': 72, 'D5': 74,
}


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def music_box(freq, dur, gain=1.0):
    """A struck bell: a few inharmonic partials under an exponential decay."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    decay = 0.85 + 900.0 / (freq + 300.0)
    env = np.exp(-t / decay)
    attack = np.minimum(1.0, t / 0.004)
    partials = ((1.0, 1.0), (2.0, 0.30), (3.01, 0.12), (4.20, 0.06), (5.4, 0.03))
    out = np.zeros(n)
    for mult, amp in partials:
        out += amp * np.sin(2 * np.pi * freq * mult * t) * np.exp(-t / (decay / mult))
    return gain * env * attack * out / 1.6


def bass(freq, dur, gain=1.0):
    """A soft round note under the bar, no click."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = np.exp(-t / 1.1) * np.minimum(1.0, t / 0.02)
    out = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(4 * np.pi * freq * t)
    return gain * env * out


def place(track, sig, start):
    i = int(start * SR)
    j = min(len(track), i + len(sig))
    if i < len(track):
        track[i:j] += sig[: j - i]


# ---- the melody, in beats from the top (3 beats to the bar) ----
# (beat, length in beats, note)
MELODY = [
    # verse: we wish you a merry Christmas (x3), and a happy New Year
    (0.0, 1.0, 'D4'),
    (1.0, 1.0, 'G4'), (2.0, 0.5, 'G4'), (2.5, 0.5, 'A4'), (3.0, 0.5, 'G4'), (3.5, 0.5, 'F#4'),
    (4.0, 1.0, 'E4'), (5.0, 1.0, 'E4'), (6.0, 1.0, 'E4'),
    (7.0, 1.0, 'A4'), (8.0, 0.5, 'A4'), (8.5, 0.5, 'B4'), (9.0, 0.5, 'A4'), (9.5, 0.5, 'G4'),
    (10.0, 1.0, 'F#4'), (11.0, 1.0, 'D4'), (12.0, 1.0, 'D4'),
    (13.0, 1.0, 'B4'), (14.0, 0.5, 'B4'), (14.5, 0.5, 'C5'), (15.0, 0.5, 'B4'), (15.5, 0.5, 'A4'),
    (16.0, 1.0, 'G4'), (17.0, 1.0, 'E4'), (18.0, 1.0, 'D4'),
    (19.0, 1.0, 'E4'), (20.0, 1.0, 'A4'), (21.0, 1.0, 'F#4'),
    (22.0, 3.0, 'G4'),
    # refrain: good tidings we bring, to you and your kin
    (25.0, 1.0, 'D4'),
    (26.0, 1.0, 'G4'), (27.0, 1.0, 'G4'), (28.0, 1.0, 'G4'),
    (29.0, 2.0, 'F#4'), (31.0, 1.0, 'F#4'),
    (32.0, 1.0, 'G4'), (33.0, 1.0, 'F#4'), (34.0, 1.0, 'E4'),
    (35.0, 2.0, 'D4'), (37.0, 1.0, 'A4'),
    # good tidings for Christmas and a happy New Year
    (38.0, 1.0, 'B4'), (39.0, 1.0, 'A4'), (40.0, 1.0, 'G4'),
    (41.0, 1.0, 'D5'), (42.0, 1.0, 'D4'), (43.0, 0.5, 'D4'), (43.5, 0.5, 'D4'),
    (44.0, 1.0, 'E4'), (45.0, 1.0, 'A4'), (46.0, 1.0, 'F#4'),
    (47.0, 4.0, 'G4'),
]

# one chord tone per bar, on the first beat of the bar
BASS = [
    (1.0, 'G3'), (4.0, 'C3'), (7.0, 'A2'), (10.0, 'D3'),
    (13.0, 'E3'), (16.0, 'C3'), (19.0, 'D3'), (22.0, 'G3'),
    (25.0, 'D3'), (26.0, 'G3'), (29.0, 'D3'), (32.0, 'E3'),
    (35.0, 'D3'), (38.0, 'G3'), (41.0, 'D3'), (44.0, 'D3'),
    (47.0, 'G3'),
]

END_BEAT = 52.5
total = int(END_BEAT * BEAT * SR) + int(0.5 * SR)
lead = np.zeros(total)
low = np.zeros(total)

for beat, length, name in MELODY:
    f = hz(N[name])
    dur = length * BEAT + 0.9          # let the bell ring past its note
    place(lead, music_box(f, dur, 0.85), beat * BEAT)

for beat, name in BASS:
    place(low, bass(hz(N[name]), 2.6, 0.30), beat * BEAT)

# a little air: three quiet taps, so it sits in a room rather than in a vacuum
wet = np.zeros(total)
for delay, gain in ((0.11, 0.22), (0.19, 0.14), (0.29, 0.09)):
    d = int(delay * SR)
    wet[d:] += (lead + low)[:-d] * gain

mix = lead + low + wet

# edges: a soft start and a tail that fades into the loop point
fade_in = int(0.06 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)
fade_out = int(1.4 * SR)
mix[-fade_out:] *= np.linspace(1, 0, fade_out) ** 1.5

peak = np.max(np.abs(mix))
mix = mix / peak * 0.82

pcm = (mix * 32767).astype(np.int16)
with wave.open('src/assets/audio/wish-you-merry-christmas.wav', 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())

print('seconds', round(total / SR, 2), 'peak', round(float(peak), 3))
