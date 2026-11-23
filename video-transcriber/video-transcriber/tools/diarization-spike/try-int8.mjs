import fs from 'node:fs';
import * as ort from 'onnxruntime-web';
ort.env.wasm.numThreads = 1;
for (const f of ['campplus_en.int8.onnx', 'wespeaker_resnet34.int8.onnx']) {
  try {
    const s = await ort.InferenceSession.create(fs.readFileSync('work/dl/' + f), { executionProviders: ['wasm'] });
    const x = new Float32Array(300 * 80).map(() => Math.random());
    const t = performance.now();
    const o = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 300, 80]) });
    console.log(f, 'loads and runs', Object.keys(o), (performance.now() - t).toFixed(0), 'ms for 3 s');
  } catch (e) { console.log(f, 'FAILED', String(e).slice(0, 300)); }
}
