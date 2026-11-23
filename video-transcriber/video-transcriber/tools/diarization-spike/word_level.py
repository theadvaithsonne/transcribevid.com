#!/usr/bin/env python
"""How many WORDS of a real transcript get the right speaker label?

Runs faster-whisper (small, word timestamps) on some test conversations, gives every word the speaker whose diarization
turn overlaps it most, and compares with the known speaker at the word's midpoint. Two ways to label, as the product could:
  per word  : each word takes its own speaker
  per line  : every word of a Whisper segment takes the speaker that holds most of the segment (what a line-based
              transcript view would show)
    python word_level.py <results dir> <setting> [name-filter ...]
"""
from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.optimize import linear_sum_assignment

HERE = Path(__file__).resolve().parent
CONVS = HERE / "work" / "convs"


def pick_speaker(segs, a, b):
    best, bo = None, 0.0
    for s in segs:
        o = min(b, s["end"]) - max(a, s["start"])
        if o > bo:
            best, bo = s["speaker"], o
    if best is None and segs:  # in a gap: the nearest turn
        best = min(segs, key=lambda s: min(abs(s["start"] - b), abs(s["end"] - a)))["speaker"]
    return best


def truth_at(spans, t):
    inside = [s for s in spans if s["start"] <= t <= s["end"]]
    if inside:
        return Counter(s["speaker"] for s in inside).most_common(1)[0][0] if len({s["speaker"] for s in inside}) == 1 else None  # skip overlap
    near = [s for s in spans if min(abs(s["start"] - t), abs(s["end"] - t)) < 0.25]
    return near[0]["speaker"] if len(near) == 1 else None


def main():
    res, setting = Path(sys.argv[1]), sys.argv[2]
    filt = sys.argv[3:] or [""]
    from faster_whisper import WhisperModel

    model = WhisperModel("small", device="cpu", compute_type="int8", download_root=r"D:\New folder\models\hf\fw", cpu_threads=4)
    names = [p.stem for p in sorted((res / setting).glob("*.json")) if p.stem != "timing" and any(f in p.stem for f in filt)]
    tot = {"word": [0, 0], "line": [0, 0]}
    for name in names:
        meta = json.loads((CONVS / f"{name}.json").read_text(encoding="utf8"))
        hyp = json.loads((res / setting / f"{name}.json").read_text(encoding="utf8"))["segments"]
        lang = meta["lang"] if meta["lang"] in ("en", "hi", "es", "ta") else None
        audio, _sr = sf.read(str(CONVS.parent / "convs-clean" / f"{name}.wav"), dtype="float32")  # the cleaned audio, as the engine feeds Whisper
        segs, _ = model.transcribe(audio, language=lang, word_timestamps=True, vad_filter=True, beam_size=1)
        words = []
        for si, sg in enumerate(segs):
            for w in sg.words or []:
                words.append((si, w.start, w.end, w.word))
        # truth and hypothesis per word
        rows = []
        line_votes: dict[int, Counter] = {}
        for si, a, b, w in words:
            t = truth_at(meta["spans"], (a + b) / 2)
            h = pick_speaker(hyp, a, b)
            line_votes.setdefault(si, Counter())[h] += (b - a)
            rows.append((si, t, h))
        line_label = {si: c.most_common(1)[0][0] for si, c in line_votes.items()}
        for mode in ("word", "line"):
            pairs = [(t, h if mode == "word" else line_label[si]) for si, t, h in rows if t is not None]
            ts = sorted({p[0] for p in pairs})
            hs = sorted({p[1] for p in pairs if p[1] is not None}, key=str)
            if not pairs or not hs:
                continue
            M = np.zeros((len(ts), len(hs)))
            for t, h in pairs:
                if h is not None:
                    M[ts.index(t), hs.index(h)] += 1
            ri, hj = linear_sum_assignment(-M)
            good = int(M[ri, hj].sum())
            tot[mode][0] += good
            tot[mode][1] += len(pairs)
            print(f"{name:22s} {mode:4s} {good}/{len(pairs)} = {100 * good / len(pairs):.1f}%")
    for mode, (g, n) in tot.items():
        print(f"TOTAL {mode}: {g}/{n} words right = {100 * g / max(n, 1):.1f}%")


if __name__ == "__main__":
    main()
