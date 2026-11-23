// writes the JS fbank of a 6 s slice for check-fbank.py to compare with torchaudio
import fs from 'node:fs';
import { fbank } from './src/fbank.mjs';
const b = fs.readFileSync('work/convs/fl-en2s-00.wav');
const x = new Float32Array(96000);
for (let i = 0; i < x.length; i++) x[i] = b.readInt16LE(44 + 16000 * 2 + i * 2) / 32768;
const t = performance.now();
const r = fbank(x, { scale: 32768, cmn: false });
fs.writeFileSync('work/fbank-js.json', JSON.stringify({ frames: r.frames, data: Array.from(r.data) }));
console.log('js fbank frames', r.frames, 'in', (performance.now() - t).toFixed(1), 'ms');
