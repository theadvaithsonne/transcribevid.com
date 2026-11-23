#!/usr/bin/env python
"""Builds the test conversations (known speakers, known turn boundaries) for the speaker-label study.

Everything is written under work/ (git-ignored). Run with the evaluation venv (numpy, soundfile, scipy, faster-whisper):

    python make_dataset.py fleurs      # conversations built from FLEURS test clips (one speaker per clip)
    python make_dataset.py libri       # conversations built from Mini LibriSpeech dev-clean-2 (speaker ids known)

Reference speech spans: the Silero VAD of faster-whisper (the same model the engine uses) is run on every source
clip, so a clip's leading and trailing silence is not counted as speech of that speaker. A piece of audio therefore
carries a list of (start, end) spans relative to the piece. FLEURS has no speaker ids: two recordings of the SAME
sentence are taken as two different people (the protocol records each sentence by several speakers; this cannot be
proven from the metadata), and clips of different languages are different people. FLEURS cannot give a "same
speaker" control, so that comes from LibriSpeech (speaker ids are in the folder names).
"""
from __future__ import annotations

import json
import random
import sys
import tarfile
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
WORK = HERE / "work"
OUT = WORK / "convs"
FLEURS = Path(r"D:\New folder\data\fleurs")
LIBRI_TAR = WORK / "dl" / "mls" / "dev-clean-2.tar.gz"
SR = 16000

_vad_opts = None


def speech_spans(audio: np.ndarray) -> list[tuple[float, float]]:
    """Speech spans (seconds) of one clip: Silero VAD (faster-whisper), pauses of 0.2 s or more split spans."""
    global _vad_opts
    from faster_whisper.vad import VadOptions, get_speech_timestamps

    if _vad_opts is None:
        _vad_opts = VadOptions(threshold=0.5, min_speech_duration_ms=200, min_silence_duration_ms=200, speech_pad_ms=30)
    ts = get_speech_timestamps(audio.astype(np.float32), _vad_opts)
    return [(t["start"] / SR, t["end"] / SR) for t in ts]


class Piece:
    """A stretch of one speaker's audio with its speech spans (seconds, relative to the piece)."""

    def __init__(self, speaker: str, audio: np.ndarray, spans: list[tuple[float, float]]):
        self.speaker, self.audio, self.spans = speaker, audio, spans

    @property
    def dur(self) -> float:
        return len(self.audio) / SR


def clip_piece(speaker: str, audio: np.ndarray) -> Piece:
    return Piece(speaker, audio, speech_spans(audio))


def cut(piece: Piece, parts: int) -> list[Piece]:
    """Cut a clip into `parts` pieces at its pauses (nearest to equal shares); fewer pieces if it has too few pauses."""
    gaps = [(a[1], b[0]) for a, b in zip(piece.spans, piece.spans[1:]) if b[0] - a[1] >= 0.2]
    if parts <= 1 or not gaps:
        return [piece]
    total = piece.spans[-1][1] - piece.spans[0][0]
    cuts: list[float] = []
    for k in range(1, parts):
        target = piece.spans[0][0] + total * k / parts
        g = min(gaps, key=lambda g: abs((g[0] + g[1]) / 2 - target))
        c = (g[0] + g[1]) / 2
        if c not in cuts:
            cuts.append(c)
    cuts = sorted(cuts)
    bounds = [0.0] + cuts + [piece.dur]
    out = []
    for a, b in zip(bounds, bounds[1:]):
        sp = [(max(s, a) - a, min(e, b) - a) for s, e in piece.spans if e > a and s < b and min(e, b) - max(s, a) > 0.15]
        if sp:
            out.append(Piece(piece.speaker, piece.audio[int(a * SR):int(b * SR)], sp))
    return out


def assemble(pieces: list[Piece], rng: random.Random, gap=(0.25, 0.8), lead=0.5, noise=3e-4):
    """Pieces one after another with a pause between; returns (audio, reference spans [{start,end,speaker}])."""
    chunks: list[np.ndarray] = []
    refs = []
    t = 0.0

    def silence(sec: float) -> np.ndarray:
        return (np.random.default_rng(rng.randrange(1 << 30)).standard_normal(int(sec * SR)) * noise).astype(np.float32)

    chunks.append(silence(lead))
    t += lead
    for i, p in enumerate(pieces):
        if i:
            g = rng.uniform(*gap)
            chunks.append(silence(g))
            t += g
        chunks.append(p.audio.astype(np.float32))
        for s, e in p.spans:
            refs.append({"start": round(t + s, 3), "end": round(t + e, 3), "speaker": p.speaker})
        t += len(p.audio) / SR
    chunks.append(silence(0.5))
    return np.concatenate(chunks), refs


def mix_in(base: Piece, inter: Piece, at: float) -> tuple[Piece, list[dict]]:
    """Mix an interjection into the base piece starting at `at` seconds (real overlap). Returns the new piece and the
    extra reference span (relative)."""
    audio = base.audio.astype(np.float32).copy()
    i0 = int(at * SR)
    seg = inter.audio[: max(0, len(audio) - i0)].astype(np.float32)
    audio[i0:i0 + len(seg)] += seg
    peak = np.abs(audio).max()
    if peak > 0.98:
        audio *= 0.98 / peak
    extra = [{"start": at + s, "end": min(at + e, base.dur), "speaker": inter.speaker} for s, e in inter.spans]
    return Piece(base.speaker, audio, base.spans), extra


def save(name: str, audio: np.ndarray, refs: list[dict], meta: dict) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    sf.write(OUT / f"{name}.wav", audio, SR, subtype="PCM_16")
    meta = dict(meta)
    meta["name"] = name
    meta["duration"] = round(len(audio) / SR, 2)
    meta["n_speakers"] = len({r["speaker"] for r in refs})
    meta["spans"] = refs
    (OUT / f"{name}.json").write_text(json.dumps(meta, indent=0), encoding="utf8")


# ------------------------------------------------------------------------------------------------ FLEURS


def fleurs_clips(code: str) -> tuple[dict, dict]:
    """sentence id -> [(file, gender)], and the tar handle's member loader."""
    rows = [l.rstrip("\n").split("\t") for l in open(FLEURS / code / "test.tsv", encoding="utf8")]
    by: dict[str, list[tuple[str, str]]] = {}
    for r in rows:
        by.setdefault(r[0], []).append((r[1], r[-1]))
    return by, {}


def load_wavs(code: str, files: set[str]) -> dict[str, np.ndarray]:
    out = {}
    with tarfile.open(FLEURS / code / "test.tar.gz") as tf:
        for m in tf:
            fn = m.name.split("/")[-1]
            if fn in files:
                data, sr = sf.read(tf.extractfile(m), dtype="float32")
                assert sr == SR and data.ndim == 1, (fn, sr, data.shape)
                out[fn] = data
    return out


def build_fleurs() -> list[dict]:
    rng = random.Random(20261123)
    plan = []  # (code, kind, n_per_sentence)
    en_by, _ = fleurs_clips("en_us")
    es_by, _ = fleurs_clips("es_419")
    hi_by, _ = fleurs_clips("hi_in")
    ta_by, _ = fleurs_clips("ta_in")

    def pick(by, n, count, same_gender=None):
        keys = [k for k, v in by.items() if len(v) >= n]
        rng.shuffle(keys)
        res = []
        for k in keys:
            v = by[k][:n] if n == len(by[k]) else rng.sample(by[k], n)
            g = {x[1] for x in v}
            if same_gender is True and len(g) != 1:
                continue
            if same_gender is False and len(g) == 1:
                continue
            res.append((k, v))
            if len(res) == count:
                break
        return res

    sel = {
        "en2_same": pick(en_by, 2, 6, True), "en2_mixed": pick(en_by, 2, 6, False),
        "es3": pick(es_by, 3, 8), "hi2": pick(hi_by, 2, 6), "ta2": pick(ta_by, 2, 6),
        "es2": pick(es_by, 2, 4), "en2_extra": pick(en_by, 2, 12),  # extra pairs for 4-speaker (en + es) and overlap
    }
    need = {"en_us": set(), "es_419": set(), "hi_in": set(), "ta_in": set()}
    for key, lst in sel.items():
        code = {"en": "en_us", "es": "es_419", "hi": "hi_in", "ta": "ta_in"}[key[:2]]
        for _, v in lst:
            need[code].update(f for f, _ in v)
    wavs = {code: load_wavs(code, files) for code, files in need.items()}
    meta_all = []

    def pieces_of(code, v, tag):
        return [clip_piece(f"{tag}{i + 1}", wavs[code][f]) for i, (f, g) in enumerate(v)]

    def turns(pcs, parts):
        cuts = [cut(p, parts) for p in pcs]
        order = []
        k = 0
        while any(c for c in cuts):
            for c in cuts:
                if c:
                    order.append(c.pop(0))
            k += 1
        return order

    def finish(name, kind, lang, order, extra=None):
        audio, refs = assemble(order, rng)
        if extra:
            refs += extra
        save(name, audio, refs, {"dataset": "fleurs", "kind": kind, "lang": lang, "split": "test"})
        meta_all.append(name)

    for tag, key, code, lang in [("fl-en2s", "en2_same", "en_us", "en"), ("fl-en2m", "en2_mixed", "en_us", "en"),
                                 ("fl-hi2", "hi2", "hi_in", "hi"), ("fl-ta2", "ta2", "ta_in", "ta")]:
        for i, (sid, v) in enumerate(sel[key]):
            finish(f"{tag}-{i:02d}", "two", lang, turns(pieces_of(code, v, "S"), 3))
    for i, (sid, v) in enumerate(sel["es3"]):
        finish(f"fl-es3-{i:02d}", "three", "es", turns(pieces_of("es_419", v, "S"), 3))
    # four speakers: two English + two Spanish people (different languages guarantee different people)
    for i in range(4):
        en = pieces_of("en_us", sel["en2_extra"][i][1], "S")
        es = pieces_of("es_419", sel["es2"][i][1], "S")
        for j, p in enumerate(en + es):
            p.speaker = f"S{j + 1}"
        four = [c for c in turns(en + es, 3)]
        finish(f"fl-4mix-{i:02d}", "four", "en+es", four)
    # overlap: the second speaker cuts in for 1.2 s in the middle of the first speaker's sentence
    for i in range(6):
        sid, v = sel["en2_extra"][4 + i]
        a, b = pieces_of("en_us", v, "S")
        # interjection = the first 1.2 s of speech of B
        s0 = b.spans[0][0]
        inter = Piece("S2", b.audio[int(s0 * SR):int((s0 + 1.2) * SR)], [(0.0, min(1.2, b.dur - s0))])
        at = max(a.spans[0][0] + 1.0, a.dur / 2 - 0.6)
        base, extra = mix_in(Piece("S1", a.audio, a.spans), inter, at)
        audio, refs = assemble([base, Piece("S2", b.audio, b.spans)], rng)
        refs += [{"start": round(0.5 + x["start"], 3), "end": round(0.5 + x["end"], 3), "speaker": x["speaker"]} for x in extra]
        save(f"fl-overlap-{i:02d}", audio, refs, {"dataset": "fleurs", "kind": "overlap", "lang": "en", "split": "test"})
        meta_all.append(f"fl-overlap-{i:02d}")
    # short interjection without overlap: S1 ... S2 (0.8 s) ... S1 ... S2 (the full clip)
    for i in range(6):
        sid, v = sel["en2_extra"][4 + i]
        a, b = pieces_of("en_us", v, "S")
        s0 = b.spans[0][0]
        short = Piece("S2", b.audio[int(s0 * SR):int((s0 + 0.8) * SR)], [(0.0, 0.8)])
        parts = cut(Piece("S1", a.audio, a.spans), 2)
        order = [parts[0], short] + parts[1:] + [Piece("S2", b.audio, b.spans)]
        audio, refs = assemble(order, rng, gap=(0.15, 0.3))
        save(f"fl-short-{i:02d}", audio, refs, {"dataset": "fleurs", "kind": "short", "lang": "en", "split": "test"})
        meta_all.append(f"fl-short-{i:02d}")
    return meta_all


# ------------------------------------------------------------------------------------------------ LibriSpeech


def build_libri() -> list[str]:
    rng = random.Random(20261124)
    spk_utts: dict[str, list[tuple[str, np.ndarray]]] = {}
    gender: dict[str, str] = {}
    with tarfile.open(LIBRI_TAR) as tf:
        for m in tf:
            if m.isfile() and m.name.endswith("SPEAKERS.TXT"):
                for line in tf.extractfile(m).read().decode().splitlines():
                    if line.startswith(";") or not line.strip():
                        continue
                    p = [x.strip() for x in line.split("|")]
                    gender[p[0]] = p[1]
            elif m.isfile() and m.name.endswith(".flac"):
                spk = Path(m.name).name.split("-")[0]
                data, sr = sf.read(tf.extractfile(m), dtype="float32")
                assert sr == SR
                spk_utts.setdefault(spk, []).append((Path(m.name).name, data))
    spks = sorted(spk_utts, key=int)
    print("speakers", len(spks), "utterances", sum(len(v) for v in spk_utts.values()), file=sys.stderr)
    split = {s: ("dev" if i % 2 == 0 else "test") for i, s in enumerate(spks)}
    names: list[str] = []

    def utt_piece(spk, idx_pool):
        name, audio = idx_pool.pop()
        return clip_piece(f"L{spk}", audio)

    def build(spk_list: list[str], n_turns: int, kind: str, name: str, sp: str):
        pools = {s: sorted(spk_utts[s], key=lambda x: rng.random()) for s in spk_list}
        order_spk: list[str] = []
        while len(order_spk) < n_turns:
            c = rng.choice(spk_list)
            if order_spk and order_spk[-1] == c:
                continue
            if len(order_spk) < len(spk_list) and c in order_spk:  # let every speaker in early
                continue
            order_spk.append(c)
        pieces: list[Piece] = []
        for s in order_spk:
            k = rng.choice([1, 1, 2])
            turn = []
            for _ in range(k):
                if pools[s]:
                    turn.append(utt_piece(s, pools[s]))
            if not turn:
                continue
            # one speaker's turn: its utterances back to back with a short pause
            audio = turn[0].audio
            spans = list(turn[0].spans)
            for t in turn[1:]:
                pause = np.zeros(int(rng.uniform(0.2, 0.5) * SR), dtype=np.float32)
                off = (len(audio) + len(pause)) / SR
                audio = np.concatenate([audio, pause, t.audio])
                spans += [(a + off, b + off) for a, b in t.spans]
            pieces.append(Piece(turn[0].speaker, audio, spans))
        audio, refs = assemble(pieces, rng, gap=(0.2, 1.0))
        save(name, audio, refs, {"dataset": "libri", "kind": kind, "lang": "en", "split": sp,
                                 "genders": sorted({gender.get(s, "?") for s in spk_list})})
        names.append(name)

    for sp, counts in [("dev", {"two": 8, "three": 4, "four": 4, "mono": 4}), ("test", {"two": 12, "three": 8, "four": 8, "mono": 6})]:
        pool = [s for s in spks if split[s] == sp]
        for kind, count in counts.items():
            for i in range(count):
                if kind == "mono":
                    spk_list, turns_n = [rng.choice(pool)], 1
                    pools = sorted(spk_utts[spk_list[0]], key=lambda x: rng.random())[:6]
                    pcs = [clip_piece(f"L{spk_list[0]}", a) for _, a in pools]
                    audio, refs = assemble(pcs, rng, gap=(0.3, 0.9))
                    save(f"li-{sp}-mono-{i:02d}", audio, refs, {"dataset": "libri", "kind": "mono", "lang": "en", "split": sp,
                                                                 "genders": [gender.get(spk_list[0], "?")]})
                    names.append(f"li-{sp}-mono-{i:02d}")
                    continue
                n = {"two": 2, "three": 3, "four": 4}[kind]
                if kind == "two" and i % 2 == 0:  # same-gender pairs half the time
                    g = rng.choice("MF")
                    cand = [s for s in pool if gender.get(s) == g]
                    spk_list = rng.sample(cand, n) if len(cand) >= n else rng.sample(pool, n)
                else:
                    spk_list = rng.sample(pool, n)
                build(spk_list, {"two": 14, "three": 18, "four": 22}[kind], kind, f"li-{sp}-{kind}-{i:02d}", sp)
    # overlap and short interjections (test speakers only)
    pool = [s for s in spks if split[s] == "test"]
    for i in range(8):
        sa, sb = rng.sample(pool, 2)
        ua = clip_piece(f"L{sa}", rng.choice(spk_utts[sa])[1])
        ub = clip_piece(f"L{sb}", rng.choice(spk_utts[sb])[1])
        s0 = ub.spans[0][0]
        inter = Piece(ub.speaker, ub.audio[int(s0 * SR):int((s0 + 1.2) * SR)], [(0.0, 1.2)])
        at = max(ua.spans[0][0] + 1.0, ua.dur / 2 - 0.6)
        base, extra = mix_in(ua, inter, at)
        audio, refs = assemble([base, ub], rng)
        refs += [{"start": round(0.5 + x["start"], 3), "end": round(0.5 + x["end"], 3), "speaker": x["speaker"]} for x in extra]
        save(f"li-overlap-{i:02d}", audio, refs, {"dataset": "libri", "kind": "overlap", "lang": "en", "split": "test"})
        names.append(f"li-overlap-{i:02d}")
    for i in range(8):
        sa, sb = rng.sample(pool, 2)
        ua = clip_piece(f"L{sa}", rng.choice(spk_utts[sa])[1])
        ub = clip_piece(f"L{sb}", rng.choice(spk_utts[sb])[1])
        s0 = ub.spans[0][0]
        short = Piece(ub.speaker, ub.audio[int(s0 * SR):int((s0 + 0.8) * SR)], [(0.0, 0.8)])
        parts = cut(ua, 2)
        order = [parts[0], short] + parts[1:] + [ub]
        audio, refs = assemble(order, rng, gap=(0.15, 0.3))
        save(f"li-short-{i:02d}", audio, refs, {"dataset": "libri", "kind": "short", "lang": "en", "split": "test"})
        names.append(f"li-short-{i:02d}")
    return names


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "fleurs"
    names = build_fleurs() if what == "fleurs" else build_libri()
    man = OUT / "manifest.json"
    old = json.loads(man.read_text()) if man.exists() else []
    man.write_text(json.dumps(sorted(set(old) | set(names)), indent=0))
    print(len(names), "conversations written to", OUT)
