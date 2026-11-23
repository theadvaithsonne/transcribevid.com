/**
 * The speaker-label pipeline of the study: pyannote segmentation-3.0 (ONNX) finds who speaks in each 10 s window
 * (up to 3 local speakers, overlap included), a speaker embedding model describes each local speaker's voice,
 * average-linkage clustering joins the voices of all windows into global speakers, and the window results are
 * stitched back into one speaker timeline. Same method as pyannote's pipeline and sherpa-onnx's offline diarizer.
 * Backend-agnostic: pass the onnxruntime namespace and two sessions (works in Node and in a browser worker).
 */
import { fbank } from './fbank.mjs';
import { linkage, cut } from './cluster.mjs';

export const SR = 16000;
export const WIN = 160000; // 10 s, the segmentation model's window
export const FRAME_SHIFT = 270; // samples per segmentation output frame (16.875 ms)
export const FRAME_CENTRE = 495; // centre of the first frame's receptive field (991 / 2)
// powerset classes of segmentation-3.0: {}, {0}, {1}, {2}, {0,1}, {0,2}, {1,2}
const POWERSET = [[], [0], [1], [2], [0, 1], [0, 2], [1, 2]];

export const EMBEDDERS = {
  wespeaker: { scale: 32768, cmn: true, input: 'feats', output: 'embs' },
  campplus: { scale: 1, cmn: true, input: 'x', output: 'embedding' },
  eres2net: { scale: 1, cmn: true, input: 'x', output: 'embedding' },
};

/**
 * Stage 1, the neural part. Returns what stage 2 needs; it does not depend on any clustering setting, so one run can be
 * clustered many ways.
 * @param {Float32Array} audio 16 kHz mono
 * @param {{ort: any, seg: any, emb: any, embKind: string, stepSec?: number, batch?: number, minEmbSec?: number,
 *          onProgress?: (done: number, total: number) => void, timing?: object}} cfg
 */
export async function analyse(audio, cfg) {
  const { ort, seg, emb } = cfg;
  const e = EMBEDDERS[cfg.embKind];
  const step = Math.round((cfg.stepSec ?? 5) * SR);
  const batch = cfg.batch ?? 4;
  const minEmb = Math.round((cfg.minEmbSec ?? 1.0) * SR);
  const maxEmb = Math.round((cfg.maxEmbSec ?? 1e9) * SR); // cap the audio one embedding sees (speed)
  const T = cfg.timing ?? {};
  T.seg = T.seg ?? 0; T.fbank = T.fbank ?? 0; T.emb = T.emb ?? 0;
  const n = audio.length;
  const starts = [];
  for (let s = 0; s + WIN < n; s += step) starts.push(s);
  if (n <= WIN || starts.length === 0 || starts[starts.length - 1] + WIN < n) starts.push(Math.max(0, n - WIN));
  const windows = []; // { start, frames: Uint8Array[3] per local speaker, nFrames, valid }
  let t0 = performance.now();
  for (let b = 0; b < starts.length; b += batch) {
    const idx = starts.slice(b, b + batch);
    const input = new Float32Array(idx.length * WIN);
    idx.forEach((s, k) => input.set(audio.subarray(s, Math.min(n, s + WIN)), k * WIN));
    const out = await seg.run({ x: new ort.Tensor('float32', input, [idx.length, 1, WIN]) });
    const y = out.y;
    const nF = y.dims[1];
    const classes = y.dims[2];
    idx.forEach((s, k) => {
      const act = [new Uint8Array(nF), new Uint8Array(nF), new Uint8Array(nF)];
      for (let f = 0; f < nF; f++) {
        let best = 0;
        let bv = -Infinity;
        for (let c = 0; c < classes; c++) {
          const v = y.data[(k * nF + f) * classes + c];
          if (v > bv) { bv = v; best = c; }
        }
        for (const sp of POWERSET[best]) act[sp][f] = 1;
      }
      windows.push({ start: s, act, nF });
    });
    cfg.onProgress?.(Math.min(starts.length, b + batch), starts.length);
  }
  T.seg += performance.now() - t0;

  // embeddings: one per (window, local speaker) with enough speech of that speaker alone (else all of their speech)
  const embeddings = [];
  for (let w = 0; w < windows.length; w++) {
    const win = windows[w];
    for (let sp = 0; sp < 3; sp++) {
      const mine = win.act[sp];
      const pick = (clean) => {
        const m = new Uint8Array(win.nF);
        let cnt = 0;
        for (let f = 0; f < win.nF; f++) {
          const t = win.start + f * FRAME_SHIFT + FRAME_CENTRE;
          if (!mine[f] || t >= n) continue;
          if (clean && (win.act[(sp + 1) % 3][f] || win.act[(sp + 2) % 3][f])) continue;
          m[f] = 1; cnt++;
        }
        return { m, cnt };
      };
      let { m, cnt } = pick(true);
      if (cnt * FRAME_SHIFT < minEmb) ({ m, cnt } = pick(false));
      if (cnt * FRAME_SHIFT < minEmb) continue;
      // concatenate the samples of the active frames
      const parts = [];
      let len = 0;
      for (let f = 0; f < win.nF; f++) {
        if (!m[f]) continue;
        const c = win.start + f * FRAME_SHIFT + FRAME_CENTRE;
        const a = Math.max(0, c - FRAME_SHIFT / 2);
        const b = Math.min(n, c + FRAME_SHIFT / 2);
        parts.push([a, b]);
        len += b - a;
        if (len >= maxEmb) break;
      }
      const x = new Float32Array(len);
      let o = 0;
      for (const [a, b] of parts) { x.set(audio.subarray(a, b), o); o += b - a; }
      t0 = performance.now();
      const fb = fbank(x, { scale: e.scale, cmn: e.cmn });
      T.fbank += performance.now() - t0;
      if (fb.frames < 20) continue;
      t0 = performance.now();
      const r = await emb.run({ [e.input]: new ort.Tensor('float32', fb.data, [1, fb.frames, 80]) });
      T.emb += performance.now() - t0;
      const v = Float32Array.from(r[e.output].data);
      let nn = 0;
      for (const q of v) nn += q * q;
      nn = Math.sqrt(nn) || 1;
      for (let i = 0; i < v.length; i++) v[i] /= nn;
      embeddings.push({ w, sp, v, sec: (cnt * FRAME_SHIFT) / SR });
    }
  }
  return { n, windows, embeddings, timing: T };
}

/**
 * Stage 2: cluster the embeddings and stitch a timeline.
 * @param {object} a result of analyse()
 * @param {{threshold?: number, speakers?: number, minSpeakerSec?: number, minTurnSec?: number, joinGapSec?: number}} o
 * @returns {{segments: {start: number, end: number, speaker: number}[], speakers: number}}
 */
export function assign(a, o = {}) {
  const { n, windows, embeddings } = a;
  const E = embeddings.map((x) => x.v);
  if (E.length === 0) return { segments: [], speakers: 0 };
  const tree = linkage(E);
  let labels = cut(tree, o.speakers != null ? { clusters: Math.min(o.speakers, E.length) } : { threshold: o.threshold ?? 0.6 });
  // a cluster that holds almost no speech is not a speaker: join it to the nearest big one (not when the count is fixed)
  const minSec = o.minSpeakerSec ?? 4;
  if (o.speakers == null) {
    for (;;) {
      const k = Math.max(...labels) + 1;
      const sec = new Float64Array(k);
      embeddings.forEach((x, i) => (sec[labels[i]] += x.sec));
      let small = -1;
      for (let c = 0; c < k; c++) if (sec[c] < minSec && (small < 0 || sec[c] < sec[small])) small = c;
      if (small < 0 || k === 1) break;
      // nearest other cluster by mean cosine similarity
      let best = -1;
      let bs = -Infinity;
      for (let c = 0; c < k; c++) {
        if (c === small) continue;
        let s = 0;
        let cnt = 0;
        embeddings.forEach((x, i) => {
          if (labels[i] !== small) return;
          embeddings.forEach((y, j) => {
            if (labels[j] !== c) return;
            let d = 0;
            for (let q = 0; q < x.v.length; q++) d += x.v[q] * y.v[q];
            s += d; cnt++;
          });
        });
        s /= cnt;
        if (s > bs) { bs = s; best = c; }
      }
      labels = labels.map((l) => (l === small ? best : l));
      const remap = new Map();
      labels = labels.map((l) => { if (!remap.has(l)) remap.set(l, remap.size); return remap.get(l); });
    }
  }
  const K = Math.max(...labels) + 1;
  const local = new Map(); // "w:sp" -> global speaker
  embeddings.forEach((x, i) => local.set(`${x.w}:${x.sp}`, labels[i]));
  // frame grid for the whole file
  const total = Math.ceil((n - FRAME_CENTRE) / FRAME_SHIFT) + 1;
  const score = Array.from({ length: K }, () => new Float32Array(total));
  const cover = new Float32Array(total);
  const count = new Float32Array(total); // sum over windows of how many local speakers are active in the frame
  for (let w = 0; w < windows.length; w++) {
    const win = windows[w];
    const f0 = Math.round(win.start / FRAME_SHIFT);
    for (let f = 0; f < win.nF; f++) {
      const g = f0 + f;
      if (g >= total) break;
      cover[g] += 1;
      for (let sp = 0; sp < 3; sp++) {
        if (!win.act[sp][f]) continue;
        count[g] += 1;
        const c = local.get(`${w}:${sp}`);
        if (c != null) score[c][g] += 1;
      }
    }
  }
  // pyannote's rule: in each frame the number of speakers is the rounded average of the windows' counts, and the
  // clusters with the highest scores fill those places
  const active = Array.from({ length: K }, () => new Uint8Array(total));
  for (let g = 0; g < total; g++) {
    if (!cover[g]) continue;
    const k = Math.min(K, Math.round(count[g] / cover[g]));
    if (k <= 0) continue;
    const order = Array.from({ length: K }, (_, c) => c).sort((p, q) => score[q][g] - score[p][g] || p - q);
    for (let i = 0; i < k; i++) if (score[order[i]][g] > 0) active[order[i]][g] = 1;
  }
  // segments per speaker: join gaps shorter than joinGap, drop turns shorter than minTurn
  const joinGap = Math.round(((o.joinGapSec ?? 0.3) * SR) / FRAME_SHIFT);
  const minTurn = Math.round(((o.minTurnSec ?? 0.2) * SR) / FRAME_SHIFT);
  const segments = [];
  for (let c = 0; c < K; c++) {
    const m = active[c];
    const runs = [];
    for (let g = 0; g < total; g++) {
      if (!m[g]) continue;
      const last = runs[runs.length - 1];
      if (last && g - last[1] <= joinGap) last[1] = g + 1;
      else runs.push([g, g + 1]);
    }
    for (const [a0, b0] of runs) {
      if (b0 - a0 < minTurn) continue;
      segments.push({ start: Math.max(0, (a0 * FRAME_SHIFT + FRAME_CENTRE - FRAME_SHIFT / 2) / SR), end: Math.min(n / SR, (b0 * FRAME_SHIFT + FRAME_CENTRE - FRAME_SHIFT / 2) / SR), speaker: c });
    }
  }
  segments.sort((p, q) => p.start - q.start);
  // speakers with no segment left do not count
  const used = new Set(segments.map((s) => s.speaker));
  return { segments, speakers: used.size, labels, clusterSec: embeddings.reduce((m, x, i) => { m[labels[i]] = (m[labels[i]] ?? 0) + x.sec; return m; }, {}) };
}
