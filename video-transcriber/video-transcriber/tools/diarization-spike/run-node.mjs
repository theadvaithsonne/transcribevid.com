/**
 * Runs the prototype over the test conversations in Node, with onnxruntime-web (the WASM backend the site uses).
 *
 *   node run-node.mjs --emb wespeaker --step 5 --threads 4 --out results/wespeaker-s5 [--only li-test] [--seg model.int8.onnx]
 *
 * Writes results/<out>/<setting>/<conversation>.json for every clustering setting (thresholds, and "known" = the true
 * number of speakers) and results/<out>/timing.json. Scoring: score.py.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as ort from 'onnxruntime-web';
import { analyse, assign, SR } from './src/diarize.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1]]] : a), []));
const embKind = args.emb ?? 'wespeaker';
const step = Number(args.step ?? 5);
const threads = Number(args.threads ?? 4);
const out = path.resolve(HERE, args.out ?? `results/${embKind}-s${step}`);
const only = args.only ?? '';
const maxEmbSec = args['max-emb'] ? Number(args['max-emb']) : undefined;
const segFile = args.seg ?? 'seg3/sherpa-onnx-pyannote-segmentation-3-0/model.onnx';
const thresholds = (args.thresholds ?? '0.3,0.35,0.4,0.45,0.5,0.55,0.6,0.65,0.7,0.75,0.8,0.85,0.9').split(',').map(Number);
const embFile = { wespeaker: 'wespeaker_resnet34.onnx', campplus: 'campplus_en.onnx', eres2net: 'eres2net_en.onnx' }[embKind];
const embPath = args['emb-file'] ?? embFile;

ort.env.wasm.numThreads = threads;
ort.env.wasm.simd = true;
const DL = path.join(HERE, 'work', 'dl');
const t0 = performance.now();
const segBytes = fs.readFileSync(path.join(DL, segFile));
const embBytes = fs.readFileSync(path.join(DL, embPath));
const opts = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
const tLoad0 = performance.now();
const seg = await ort.InferenceSession.create(segBytes, opts);
const tSeg = performance.now() - tLoad0;
const tLoad1 = performance.now();
const emb = await ort.InferenceSession.create(embBytes, opts);
const tEmb = performance.now() - tLoad1;
console.log(`models loaded: seg ${segBytes.length} B in ${tSeg.toFixed(0)} ms, ${embKind} ${embBytes.length} B in ${tEmb.toFixed(0)} ms (threads ${threads})`);

function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF') throw new Error('not a wav');
  let p = 12;
  let fmt = null;
  while (p < b.length) {
    const id = b.toString('ascii', p, p + 4);
    const sz = b.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
    if (id === 'data') {
      if (fmt.sr !== SR || fmt.ch !== 1 || fmt.bits !== 16) throw new Error('need 16 kHz mono 16 bit');
      const n = sz / 2;
      const x = new Float32Array(n);
      for (let i = 0; i < n; i++) x[i] = b.readInt16LE(p + 8 + i * 2) / 32768;
      return x;
    }
    p += 8 + sz + (sz & 1);
  }
  throw new Error('no data chunk');
}

const convDir = path.join(HERE, 'work', args.convs ?? 'convs-clean');
const names = JSON.parse(fs.readFileSync(path.join(convDir, 'manifest.json'), 'utf8')).filter((n) => n.includes(only));
fs.mkdirSync(out, { recursive: true });
const settings = [...thresholds.map((t) => ({ id: `t${t}`, threshold: t })), { id: 'known', known: true }];
for (const s of settings) fs.mkdirSync(path.join(out, s.id), { recursive: true });

const stage1Dir = path.join(HERE, 'work', 'stage1', args.cache ?? path.basename(out));
fs.mkdirSync(stage1Dir, { recursive: true });
const minSpeakerSec = args.minspk ? Number(args.minspk) : undefined;
const timing = { threads, embKind, step, segBytes: segBytes.length, embBytes: embBytes.length, loadSegMs: tSeg, loadEmbMs: tEmb, convs: [] };
let audioSec = 0;
let computeMs = 0;
for (const name of names) {
  const meta = JSON.parse(fs.readFileSync(path.join(convDir, `${name}.json`), 'utf8'));
  const audio = readWav(path.join(convDir, `${name}.wav`));
  const T = {};
  const t1 = performance.now();
  const cacheFile = path.join(stage1Dir, `${name}.json`);
  let a;
  let ms = 0;
  if (fs.existsSync(cacheFile) && !args.force) {
    const c = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    a = { n: c.n, windows: c.windows.map((w) => ({ start: w.start, nF: w.nF, act: w.act.map((b) => new Uint8Array(Buffer.from(b, 'base64'))) })),
      embeddings: c.embeddings.map((e) => ({ ...e, v: Float32Array.from(e.v) })) };
    Object.assign(T, c.timing);
    ms = c.ms;
  } else {
    a = await analyse(audio, { ort, seg, emb, embKind, stepSec: step, maxEmbSec, timing: T });
    ms = performance.now() - t1;
    fs.writeFileSync(cacheFile, JSON.stringify({ n: a.n, ms, timing: T,
      windows: a.windows.map((w) => ({ start: w.start, nF: w.nF, act: w.act.map((x) => Buffer.from(x).toString('base64')) })),
      embeddings: a.embeddings.map((e) => ({ w: e.w, sp: e.sp, sec: e.sec, v: Array.from(e.v, (x) => Math.round(x * 1e5) / 1e5) })) }));
  }
  audioSec += audio.length / SR;
  computeMs += ms;
  timing.convs.push({ name, sec: audio.length / SR, ms, seg: T.seg, fbank: T.fbank, emb: T.emb, embeddings: a.embeddings.length, windows: a.windows.length });
  for (const s of settings) {
    const r = assign(a, { ...(s.known ? { speakers: meta.n_speakers } : { threshold: s.threshold }), minSpeakerSec });
    fs.writeFileSync(path.join(out, s.id, `${name}.json`), JSON.stringify({ name, speakers: r.speakers, segments: r.segments }));
  }
  console.log(`${name}: ${(audio.length / SR).toFixed(1)} s audio, ${(ms / 1000).toFixed(2)} s compute (seg ${(T.seg / 1000).toFixed(2)}, fbank ${(T.fbank / 1000).toFixed(2)}, emb ${(T.emb / 1000).toFixed(2)}), ${a.embeddings.length} embeddings`);
}
timing.totalAudioSec = audioSec;
timing.totalComputeMs = computeMs;
timing.rtf = computeMs / 1000 / Math.max(audioSec, 1);
fs.writeFileSync(path.join(out, 'timing.json'), JSON.stringify(timing, null, 1));
console.log(`done: ${audioSec.toFixed(0)} s audio in ${(computeMs / 1000).toFixed(0)} s, ${(timing.rtf).toFixed(3)} s compute per s audio; total ${((performance.now() - t0) / 1000).toFixed(0)} s`);
