/**
 * Headless Chrome run: serves this folder WITHOUT cross-origin isolation headers (like the site), runs browser/worker.mjs
 * in a module Worker (onnxruntime-web WASM, one thread), samples the memory of the Chrome processes it started and
 * prints the timings.
 *   node run-browser.mjs --emb campplus --emb-file campplus_en.onnx --conv li-test-two-00,li-test-two-01 --step 5
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(
  process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1]]] : a), []),
);
const embKind = args.emb ?? 'campplus';
const embFile = args['emb-file'] ?? { wespeaker: 'wespeaker_resnet34.onnx', campplus: 'campplus_en.onnx', eres2net: 'eres2net_en.onnx' }[embKind];
const segFile = args.seg ?? 'seg3/sherpa-onnx-pyannote-segmentation-3-0/model.onnx';
const convs = (args.conv ?? 'li-test-two-00').split(',');
const step = Number(args.step ?? 5);
const out = args.out;
const maxEmbSec = args['max-emb'] ? Number(args['max-emb']) : undefined;
const mime = {
  '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm',
  '.onnx': 'application/octet-stream', '.wav': 'audio/wav', '.json': 'application/json',
};
const server = http.createServer((req, res) => {
  const p = path.join(HERE, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(HERE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    res.writeHead(404);
    res.end();
    return;
  }
  // no COOP / COEP headers: the page is not cross-origin isolated, exactly like the site
  res.writeHead(200, { 'content-type': mime[path.extname(p)] ?? 'application/octet-stream', 'content-length': fs.statSync(p).size });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const profile = fs.mkdtempSync(path.join(process.env.TEMP ?? '.', 'diar-chrome-'));
const context = await chromium.launchPersistentContext(profile, { channel: 'chrome', headless: true, args: ['--no-first-run'] });
const page = await context.newPage();
await page.goto(`http://127.0.0.1:${port}/browser/index.html`);
const psCmd =
  "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like '*" +
  path.basename(profile) +
  "*' } | Measure-Object -Property WorkingSetSize -Sum | Select-Object -ExpandProperty Sum";
const chromeMem = () => {
  try {
    return Number(execFileSync('powershell', ['-NoProfile', '-Command', psCmd], { encoding: 'utf8' }).trim()) / 1e6;
  } catch {
    return NaN;
  }
};
let peak = 0;
const sampler = setInterval(() => {
  const m = chromeMem();
  if (m > peak) peak = m;
}, 2500);
const result = await page.evaluate(
  ({ segFile, embFile, embKind, convs, step, maxEmbSec }) =>
    new Promise((resolve, reject) => {
      const w = new Worker('/browser/worker.mjs', { type: 'module' });
      const log = [];
      w.onmessage = (e) => {
        if (e.data.type === 'loaded') log.push(e.data);
        if (e.data.type === 'done') resolve({ loaded: log[0], done: e.data });
        if (e.data.type === 'error') reject(new Error(e.data.message));
      };
      w.onerror = (e) => reject(new Error('worker error ' + e.message));
      w.postMessage({ seg: `/work/dl/${segFile}`, emb: `/work/dl/${embFile}`, embKind, convs, step, maxEmbSec });
    }),
  { segFile, embFile, embKind, convs, step, maxEmbSec },
);
clearInterval(sampler);
peak = Math.max(peak, chromeMem());
const ver = await page.evaluate(() => navigator.userAgent);
await context.close();
server.close();
try {
  fs.rmSync(profile, { recursive: true, force: true });
} catch {
  /* ignore */
}
const sec = result.done.results.reduce((a, r) => a + r.sec, 0);
const ms = result.done.results.reduce((a, r) => a + r.ms, 0);
console.log(
  JSON.stringify(
    {
      chrome: ver, loaded: result.loaded, audioSec: sec, computeSec: ms / 1000, computePerAudioSec: ms / 1000 / sec,
      peakChromeMB: Math.round(peak), parts: ['seg', 'fbank', 'emb'].map((k) => [k, result.done.results.reduce((a, r) => a + r[k], 0) / 1000]),
    },
    null, 1,
  ),
);
if (out) fs.writeFileSync(out, JSON.stringify(result, null, 1));
