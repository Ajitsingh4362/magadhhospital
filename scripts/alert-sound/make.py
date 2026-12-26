"""Makes public/sounds/magadh-alert.wav, the "new appointment" tune (needs numpy).

A bright bell plays a rising five-note call twice, the second time ending
higher. The notes sit between 1 and 3 kHz, where phone speakers are loudest.
The file peaks at half of full scale, so the panel's 200% volume is exactly
full scale: as loud as a file can be without distortion.
"""
import wave
import numpy as np

RATE = 22050
NOTE = {"E6": 1318.5, "G#6": 1661.2, "B6": 1975.5, "C#7": 2217.5, "E7": 2637.0}
CALL = [("E6", 0.00), ("B6", 0.13), ("G#6", 0.26), ("C#7", 0.39), ("B6", 0.60)]
ANSWER = [("E6", 1.15), ("B6", 1.28), ("G#6", 1.41), ("C#7", 1.54), ("E7", 1.75)]


def bell(freq, length):
    t = np.arange(int(length * RATE)) / RATE
    # partials of a small metal bell: (ratio, loudness, how fast it fades)
    tone = sum(a * np.sin(2 * np.pi * freq * r * t) * np.exp(-t * d)
               for r, a, d in [(0.5, 0.35, 3.5), (1, 1.0, 4.5), (2.0, 0.45, 7), (2.76, 0.30, 11), (4.07, 0.12, 18)]
               if freq * r < RATE / 2)
    return tone * np.minimum(t / 0.004, 1)


out = np.zeros(int(3.1 * RATE))
for name, at in CALL + ANSWER:
    last = name == "E7" or at == 0.60
    note = bell(NOTE[name], 1.3 if last else 0.7) * (1.0 if last else 0.85)
    i = int(at * RATE)
    out[i:i + len(note)] += note[:len(out) - i]

out = np.tanh(1.6 * out / np.abs(out).max())  # evens out the peaks: sounds louder at the same peak
out *= np.minimum(np.arange(len(out))[::-1] / (0.08 * RATE), 1)
out *= 0.5 / np.abs(out).max()
with wave.open("public/sounds/magadh-alert.wav", "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(RATE)
    f.writeframes((out * 32767).astype("<i2").tobytes())
print("seconds", len(out) / RATE, "peak", np.abs(out).max(), "loudness (rms, first 2.5 s)", round(float(np.sqrt((out[:int(2.5 * RATE)] ** 2).mean())), 3))
