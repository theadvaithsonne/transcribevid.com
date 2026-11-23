#!/usr/bin/env python
"""Table of DER and speaker-count accuracy for every clustering setting of one results folder, on a subset.
    python sweep.py work/results/campplus-s5 dataset=libri split=dev      (threshold tuning set)
    python sweep.py work/results/campplus-s5 dataset=libri split=test
    python sweep.py work/results/campplus-s5 dataset=fleurs
Keys: dataset, split, kind (two, three, four, mono, overlap, short), lang. Several key=value pairs are AND-ed."""
import sys
from pathlib import Path

from score import agg, score_dir

res = Path(sys.argv[1])
conds = [a.split("=") for a in sys.argv[2:]]
settings = sorted([p.name for p in res.iterdir() if p.is_dir()], key=lambda s: (s == "known", float(s[1:]) if s.startswith("t") else 9))
print(f"{res.name}: {' '.join(a for a in sys.argv[2:])}")
print("| setting | conversations | DER % | miss | false alarm | confusion | right speaker % | speaker count right | too many | too few |")
print("|---|---|---|---|---|---|---|---|---|---|")
for s in settings:
    rows = [r for r in score_dir(res / s) if all(str(r[k]) == v for k, v in conds)]
    if not rows:
        continue
    a = agg(rows)
    ok = sum(r["hyp_n"] == r["n"] for r in rows)
    more = sum(r["hyp_n"] > r["n"] for r in rows)
    less = sum(r["hyp_n"] < r["n"] for r in rows)
    print(f"| {s} | {len(rows)} | {a['der']:.1f} | {a['miss']:.1f} | {a['fa']:.1f} | {a['conf']:.1f} | {a['right']:.1f} | {ok}/{len(rows)} | {more} | {less} |")
