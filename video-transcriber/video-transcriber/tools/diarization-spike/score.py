#!/usr/bin/env python
"""Diarization error rate (DER) of the prototype's output against the known turns.

    python score.py <results dir> [--setting t0.6] [--by kind|dataset|split] [--md]

DER = (missed speech + false alarm + speaker confusion) / reference speech, at 10 ms frames, optimal one-to-one speaker
mapping per conversation (Hungarian), overlapping speech counted as in the NIST scoring. Two collars: 0.25 s around every
reference boundary ignored (the usual setting) and 0 s. "Right speaker" = the share of reference speech that carries the
correct label (1 - miss - confusion), the number that matters for a transcript.
"""
from __future__ import annotations

import argparse
import json
from collections import defaultdict
from pathlib import Path

import numpy as np
from scipy.optimize import linear_sum_assignment

HERE = Path(__file__).resolve().parent
CONVS = HERE / "work" / "convs"
FR = 100  # frames per second


def matrix(spans, key_of, T):
    keys = sorted({key_of(s) for s in spans}, key=str)
    m = np.zeros((len(keys), T), dtype=bool)
    idx = {k: i for i, k in enumerate(keys)}
    for s in spans:
        a, b = int(round(s["start"] * FR)), int(round(s["end"] * FR))
        m[idx[key_of(s)], max(0, a):min(T, b)] = True
    return m


def der(ref_spans, hyp_spans, duration, collar):
    T = int(np.ceil(duration * FR)) + 1
    R = matrix(ref_spans, lambda s: s["speaker"], T)
    H = matrix(hyp_spans, lambda s: s["speaker"], T) if hyp_spans else np.zeros((0, T), dtype=bool)
    keep = np.ones(T, dtype=bool)
    if collar > 0:
        c = int(round(collar * FR))
        for s in ref_spans:
            for edge in (s["start"], s["end"]):
                e = int(round(edge * FR))
                keep[max(0, e - c):min(T, e + c)] = False
    Nr, Nh = R.sum(0), H.sum(0)
    correct = 0
    if H.shape[0] and R.shape[0]:
        ov = np.array([[np.logical_and(R[i] & keep, H[j]).sum() for j in range(H.shape[0])] for i in range(R.shape[0])])
        ri, hj = linear_sum_assignment(-ov)
        correct = sum(np.logical_and(R[i] & keep, H[j]).sum() for i, j in zip(ri, hj))
    refspeech = Nr[keep].sum()
    miss = np.maximum(Nr - Nh, 0)[keep].sum()
    fa = np.maximum(Nh - Nr, 0)[keep].sum()
    conf = np.minimum(Nr, Nh)[keep].sum() - correct
    return dict(ref=int(refspeech), miss=int(miss), fa=int(fa), conf=int(conf), correct=int(correct))


def score_dir(setting_dir: Path, names=None):
    rows = []
    for f in sorted(setting_dir.glob("*.json")):
        if f.name == "timing.json":
            continue
        meta = json.loads((CONVS / f.name).read_text(encoding="utf8"))
        hyp = json.loads(f.read_text(encoding="utf8"))
        r = {"name": meta["name"], "dataset": meta["dataset"], "kind": meta["kind"], "split": meta["split"], "lang": meta["lang"],
             "n": meta["n_speakers"], "hyp_n": hyp["speakers"], "dur": meta["duration"]}
        for tag, collar in (("c25", 0.25), ("c0", 0.0)):
            r[tag] = der(meta["spans"], hyp["segments"], meta["duration"], collar)
        rows.append(r)
    return rows


def agg(rows, tag="c25"):
    ref = sum(r[tag]["ref"] for r in rows)
    if not ref:
        return None
    m = sum(r[tag]["miss"] for r in rows) / ref
    fa = sum(r[tag]["fa"] for r in rows) / ref
    cf = sum(r[tag]["conf"] for r in rows) / ref
    return dict(der=100 * (m + fa + cf), miss=100 * m, fa=100 * fa, conf=100 * cf, right=100 * (1 - m - cf))


def summary(rows, group):
    groups = defaultdict(list)
    for r in rows:
        groups[group(r)].append(r)
    out = []
    for g, rs in sorted(groups.items()):
        a25, a0 = agg(rs, "c25"), agg(rs, "c0")
        cnt = sum(1 for r in rs if r["hyp_n"] == r["n"]) / len(rs)
        out.append((g, len(rs), sum(r["dur"] for r in rs) / 60, a25, a0, cnt))
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("results")
    ap.add_argument("--setting", default="known")
    ap.add_argument("--by", default="kind")
    ap.add_argument("--filter", default="")
    a = ap.parse_args()
    rows = score_dir(Path(a.results) / a.setting)
    if a.filter:
        k, v = a.filter.split("=")
        rows = [r for r in rows if str(r[k]) == v]
    print(f"{a.results} / {a.setting}: {len(rows)} conversations")
    print("| group | conversations | minutes | DER % (collar 0.25) | miss | false alarm | confusion | right speaker % | DER % (collar 0) | speaker count right |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    keyf = {"kind": lambda r: f'{r["dataset"]}:{r["kind"]}', "dataset": lambda r: r["dataset"], "split": lambda r: f'{r["dataset"]}:{r["split"]}',
            "all": lambda r: "all", "lang": lambda r: f'{r["dataset"]}:{r["lang"]}'}[a.by]
    for g, n, mins, a25, a0, cnt in summary(rows, keyf):
        print(f"| {g} | {n} | {mins:.1f} | {a25['der']:.1f} | {a25['miss']:.1f} | {a25['fa']:.1f} | {a25['conf']:.1f} | {a25['right']:.1f} | {a0['der']:.1f} | {100 * cnt:.0f}% |")
