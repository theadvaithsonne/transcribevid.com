import fs from 'node:fs';
import * as ort from 'onnxruntime-web';
import { analyse, assign, SR, FRAME_SHIFT, FRAME_CENTRE } from './src/diarize.mjs';
ort.env.wasm.numThreads = 4;
const name = process.argv[2];
const b = fs.readFileSync(`work/convs/${name}.wav`);
const x = new Float32Array((b.length - 44) / 2);
for (let i = 0; i < x.length; i++) x[i] = b.readInt16LE(44 + i * 2) / 32768;
const seg = await ort.InferenceSession.create(fs.readFileSync('work/dl/seg3/sherpa-onnx-pyannote-segmentation-3-0/model.onnx'), { executionProviders: ['wasm'] });
const emb = await ort.InferenceSession.create(fs.readFileSync('work/dl/campplus_en.onnx'), { executionProviders: ['wasm'] });
const a = await analyse(x, { ort, seg, emb, embKind: 'campplus', stepSec: 5 });
for (const [w, win] of a.windows.entries()) {
  const runs = (act) => { const r = []; let s = -1; act.forEach((v, f) => { if (v && s < 0) s = f; if (!v && s >= 0) { r.push([(win.start + s * FRAME_SHIFT) / SR, (win.start + f * FRAME_SHIFT) / SR]); s = -1; } }); if (s >= 0) r.push([(win.start + s * FRAME_SHIFT) / SR, 'end']); return r.map((q) => q.map((v) => (typeof v === 'number' ? v.toFixed(1) : v)).join('-')).join(' '); };
  console.log(`window ${w} @${win.start / SR}s:`, [0, 1, 2].map((sp) => `sp${sp}: ${runs(win.act[sp])}`).join(' | '));
}
console.log('embeddings', a.embeddings.map((e) => `${e.w}:${e.sp}(${e.sec.toFixed(1)}s)`).join(' '));
const r = assign(a, { speakers: 2 });
console.log('labels', r.labels, JSON.stringify(r.segments.map((s) => [s.speaker, +s.start.toFixed(2), +s.end.toFixed(2)])));
