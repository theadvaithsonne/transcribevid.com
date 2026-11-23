/**
 * Reference run: the official sherpa-onnx WebAssembly build (npm "sherpa-onnx" 2.0.3, single thread) with the same two
 * models, as a check of our prototype and a second speed number.
 *   node run-sherpa.mjs --emb wespeaker_resnet34.onnx --out work/results/sherpa-wespeaker [--only li-test-two] [--shift 0.1]
 * Needs: cd work/dl/sherpa-npm && npm pack sherpa-onnx@2.0.3 && tar xzf sherpa-onnx-2.0.3.tgz
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const sherpa = require(path.join(HERE, 'work/dl/sherpa-npm/package/index.js'));
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1]]] : a), []));
const emb = args.emb ?? 'wespeaker_resnet34.onnx';
const out = path.resolve(HERE, args.out ?? 'work/results/sherpa-wespeaker');
const only = args.only ?? '';
const shift = Number(args.shift ?? 0.1);
const DL = path.join(HERE, 'work/dl');
const segModel = path.join(DL, 'seg3/sherpa-onnx-pyannote-segmentation-3-0/model.onnx');
const convDir = path.join(HERE, 'work/convs-clean');
const names = JSON.parse(fs.readFileSync(path.join(convDir, 'manifest.json'), 'utf8')).filter((n) => n.includes(only));
for (const s of ['known', 't0.5']) fs.mkdirSync(path.join(out, s), { recursive: true });

function make(numClusters, threshold) {
  return sherpa.createOfflineSpeakerDiarization({
    segmentation: { pyannote: { model: segModel, windowShiftRatio: shift }, numThreads: 1, debug: 0 },
    embedding: { model: path.join(DL, emb), numThreads: 1, debug: 0 },
    clustering: { numClusters, threshold },
    minDurationOn: 0.3,
    minDurationOff: 0.5,
  });
}
const timing = { emb, shift, convs: [] };
for (const name of names) {
  if (fs.existsSync(path.join(out, 'known', `${name}.json`)) && !args.force) continue;
  const meta = JSON.parse(fs.readFileSync(path.join(convDir, `${name}.json`), 'utf8'));
  const w = sherpa.readWave(path.join(convDir, `${name}.wav`));
  const sd = make(-1, 0.5);
  let t = performance.now();
  const auto = sd.process(w.samples);
  const msAuto = performance.now() - t;
  sd.setConfig({ clustering: { numClusters: meta.n_speakers, threshold: 0.5 } });
  t = performance.now();
  const known = sd.process(w.samples);
  const msKnown = performance.now() - t;
  sd.free();
  const save = (dir, segs) => fs.writeFileSync(path.join(out, dir, `${name}.json`), JSON.stringify({ name, speakers: new Set(segs.map((s) => s.speaker)).size, segments: segs.map(({ start, end, speaker }) => ({ start, end, speaker })) }));
  save('t0.5', auto);
  save('known', known);
  timing.convs.push({ name, sec: w.samples.length / w.sampleRate, msAuto, msKnown });
  console.log(`${name}: ${(w.samples.length / w.sampleRate).toFixed(1)} s audio, auto ${(msAuto / 1000).toFixed(1)} s, known ${(msKnown / 1000).toFixed(1)} s`);
}
const sec = timing.convs.reduce((a, c) => a + c.sec, 0);
timing.rtf = timing.convs.reduce((a, c) => a + c.msAuto, 0) / 1000 / Math.max(sec, 1);
fs.writeFileSync(path.join(out, 'timing.json'), JSON.stringify(timing, null, 1));
console.log('rtf', timing.rtf.toFixed(3));
