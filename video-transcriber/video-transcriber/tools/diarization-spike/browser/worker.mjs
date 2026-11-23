// Module worker: loads the two ONNX models with onnxruntime-web (WASM, single thread: the site is not cross-origin
// isolated) and runs the diarization prototype on test conversations.
import * as ort from '/node_modules/onnxruntime-web/dist/ort.wasm.min.mjs';
import { analyse, assign, SR } from '/src/diarize.mjs';

ort.env.wasm.wasmPaths = '/node_modules/onnxruntime-web/dist/';
ort.env.wasm.numThreads = 1;

async function fetchBytes(url) {
  const t = performance.now();
  const r = await fetch(url);
  const buf = new Uint8Array(await r.arrayBuffer());
  return { buf, ms: performance.now() - t };
}

function parseWav(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let p = 12;
  while (p < buf.length) {
    const id = String.fromCharCode(...buf.subarray(p, p + 4));
    const sz = dv.getUint32(p + 4, true);
    if (id === 'data') {
      const n = sz / 2;
      const x = new Float32Array(n);
      for (let i = 0; i < n; i++) x[i] = dv.getInt16(p + 8 + i * 2, true) / 32768;
      return x;
    }
    p += 8 + sz + (sz & 1);
  }
  throw new Error('no data');
}

self.onmessage = async (ev) => {
  const m = ev.data;
  try {
    const t0 = performance.now();
    const segFile = await fetchBytes(m.seg);
    const embFile = await fetchBytes(m.emb);
    const opts = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
    let t = performance.now();
    const seg = await ort.InferenceSession.create(segFile.buf, opts);
    const loadSeg = performance.now() - t;
    t = performance.now();
    const emb = await ort.InferenceSession.create(embFile.buf, opts);
    const loadEmb = performance.now() - t;
    self.postMessage({
      type: 'loaded', fetchMs: segFile.ms + embFile.ms, loadSeg, loadEmb, segBytes: segFile.buf.length,
      embBytes: embFile.buf.length, hw: navigator.hardwareConcurrency, isolated: self.crossOriginIsolated,
      deviceMemory: navigator.deviceMemory,
    });
    const results = [];
    for (const name of m.convs) {
      const wav = parseWav((await fetchBytes(`/work/convs-clean/${name}.wav`)).buf);
      const T = {};
      t = performance.now();
      const a = await analyse(wav, { ort, seg, emb, embKind: m.embKind, stepSec: m.step, timing: T, maxEmbSec: m.maxEmbSec });
      const ms = performance.now() - t;
      const r = assign(a, { threshold: m.threshold ?? 0.5 });
      results.push({
        name, sec: wav.length / SR, ms, seg: T.seg, fbank: T.fbank, emb: T.emb, embeddings: a.embeddings.length,
        speakers: r.speakers, segments: r.segments,
        jsHeapMB: self.performance.memory ? self.performance.memory.usedJSHeapSize / 1e6 : null,
      });
      self.postMessage({ type: 'progress', name, ms, sec: wav.length / SR });
    }
    self.postMessage({ type: 'done', results, totalMs: performance.now() - t0 });
  } catch (e) {
    self.postMessage({ type: 'error', message: String((e && e.stack) || e) });
  }
};
