/** Runs the engine's own audio clean-up (highpass 70, lowpass 7800, dynaudnorm f=200 g=11 p=0.9) on every test
 *  conversation, as the product does before the VAD and Whisper, and writes work/convs-clean/<name>.wav. */
import fs from 'node:fs';
import path from 'node:path';
import { CleanupChain, PYTHON_ENGINE_CLEANUP } from './work/bundle/cleanup.mjs';

const src = 'work/convs';
const dst = 'work/convs-clean';
fs.mkdirSync(dst, { recursive: true });
for (const f of fs.readdirSync(src)) {
  if (f.endsWith('.json')) { fs.copyFileSync(path.join(src, f), path.join(dst, f)); continue; }
  if (!f.endsWith('.wav')) continue;
  const b = fs.readFileSync(path.join(src, f));
  const n = (b.length - 44) / 2;
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = b.readInt16LE(44 + i * 2) / 32768;
  const out = [];
  const chain = new CleanupChain(16000, 1, (planar, len) => out.push(planar[0].slice(0, len)), PYTHON_ENGINE_CLEANUP);
  for (let s = 0; s < n; s += 16000) chain.push([x.subarray(s, Math.min(n, s + 16000))], Math.min(16000, n - s));
  chain.flush();
  const total = out.reduce((a, c) => a + c.length, 0);
  const y = new Int16Array(total);
  let o = 0;
  for (const c of out) for (let i = 0; i < c.length; i++) y[o++] = Math.max(-32768, Math.min(32767, Math.round(c[i] * 32768)));
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + total * 2, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(16000, 24); h.writeUInt32LE(32000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(total * 2, 40);
  fs.writeFileSync(path.join(dst, f), Buffer.concat([h, Buffer.from(y.buffer)]));
  if (total !== n) console.log(f, 'length', n, '->', total);
}
console.log('cleaned', fs.readdirSync(dst).filter((f) => f.endsWith('.wav')).length, 'files');
