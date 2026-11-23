#!/usr/bin/env node
/**
 * Real-browser test of "Burn into video" on the BUILT site: headless Chrome driven over the DevTools protocol.
 *
 *   node scripts/burn-e2e.mjs [frontend/dist/frontend/browser] [--headed] [--keep] [--shots <folder>]       (from video-transcriber/)
 *
 * It needs Chrome (CHROME env var, or the usual install paths) and the production build (npm run build:pages in frontend/).
 * What it does, with a test video made in the browser (H.264 + AAC, a white flash and a 1 kHz beep together every 5 s):
 *   1. seeds finished transcripts into the site's own IndexedDB (English, Arabic, Thai, Hindi, Chinese / Korean and a caption
 *      of two lines; a portrait video; a 16 minute video; an audio file; a video the page no longer has),
 *   2. opens each one on the real job page, presses "Burn into video", and checks the panel (limits, plain messages, no button
 *      for audio),
 *   3. burns, waits for the real download, then decodes the saved file: length within 0.5 s of the source, the sound packets
 *      byte for byte the source's, flashes and beeps at the same times (so the sound has not moved), caption pixels in the
 *      band where the caption goes during each cue and none outside the cues, and the file plays in a <video>,
 *   4. cancels a burn half way: the panel comes back at once, nothing is downloaded, the private file is removed, and a
 *      new burn still works.
 * Screenshots (the panel, and the frames of the burned video) go to --shots so they can be looked at. Exit code 1 on any failure.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const valueOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const positional = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--shots');
const dist = path.resolve(positional[0] ?? path.join(root, 'frontend', 'dist', 'frontend', 'browser'));
const shots = path.resolve(valueOf('--shots') ?? path.join(os.tmpdir(), 'burn-e2e-shots'));
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'burn-e2e-'));
fs.mkdirSync(shots, { recursive: true });
const vendor = path.join(root, 'frontend', 'node_modules', 'mediabunny', 'dist', 'bundles');
const fixtures = path.join(root, 'frontend', 'fixtures', 'audio');

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error(`burn-e2e: ${dist} has no index.html (run npm run build:pages in frontend/ first)`);
  process.exit(1);
}

// ---------------------------------------------------------------------------------------------------- checks
const failures = [];
let checks = 0;
function check(ok, what, extra = '') {
  checks++;
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${what}${extra ? '  ' + extra : ''}`);
  if (!ok) failures.push(what + (extra ? ' ' + extra : ''));
}
const section = (s) => console.log(`\n== ${s}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------------------------------- server
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };

function sendFile(req, res, f) {
  const size = fs.statSync(f).size;
  const headers = { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream', 'accept-ranges': 'bytes' };
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
  if (range) {
    const start = range[1] ? Number(range[1]) : 0;
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    res.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    fs.createReadStream(f, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { ...headers, 'content-length': size });
    fs.createReadStream(f).pipe(res);
  }
}

function within(base, rel) {
  const f = path.resolve(base, '.' + rel);
  return f.startsWith(path.resolve(base)) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (req.method === 'PUT' && p.startsWith('/save/')) {
    const ws = fs.createWriteStream(path.join(work, path.basename(p)));
    req.pipe(ws);
    ws.on('finish', () => res.writeHead(200).end('ok'));
    return;
  }
  const mounts = [['/vendor/', vendor], ['/e2e/', here + '/burn-e2e'], ['/fx/', fixtures], ['/work/', work]];
  for (const [prefix, dir] of mounts) {
    if (p.startsWith(prefix)) {
      const f = within(dir, '/' + p.slice(prefix.length));
      return f ? sendFile(req, res, f) : res.writeHead(404).end('not found');
    }
  }
  // the built site, served like Cloudflare Pages does: /name -> name.html, /name/ -> name/index.html, /jobs/<id> -> the client shell
  for (const candidate of [p, p + '.html', path.posix.join(p, 'index.html')]) {
    const f = within(dist, candidate);
    if (f) return sendFile(req, res, f);
  }
  if (/^\/([a-z]{2}\/)?jobs\//.test(p)) {
    const f = within(dist, '/index.csr.html') ?? within(dist, '/index.html');
    if (f) return sendFile(req, res, f);
  }
  res.writeHead(404).end('not found');
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

// ---------------------------------------------------------------------------------------------------- chrome + devtools
function findChrome() {
  const candidates = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  return candidates.find((c) => c && fs.existsSync(c));
}
const chromePath = findChrome();
if (!chromePath) {
  console.error('burn-e2e: Chrome not found (set CHROME to its path)');
  process.exit(1);
}
const debugPort = 9400 + Math.floor(Math.random() * 400);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'burn-e2e-profile-'));
const chrome = spawn(chromePath, [`--remote-debugging-port=${debugPort}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required', '--window-size=1280,1000', ...(flag('--headed') ? [] : ['--headless=new']), 'about:blank'], { stdio: 'ignore', windowsHide: true });
for (let i = 0; ; i++) {
  try {
    if ((await fetch(`http://127.0.0.1:${debugPort}/json/version`)).ok) break;
  } catch {
    /* not yet */
  }
  if (i > 100) throw new Error('Chrome did not start');
  await sleep(150);
}

function connect(wsUrl, closeId) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const listeners = [];
  const ready = new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    } else if (m.method) for (const l of listeners) l(m.method, m.params);
  };
  const api = {
    send: (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); }),
    on: (fn) => listeners.push(fn),
    async eval(expression) {
      const r = await api.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error('in the page: ' + (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text));
      return r.result.value;
    },
    async waitFor(expression, what, timeoutMs = 30000, every = 150) {
      const t0 = Date.now();
      for (;;) {
        let v;
        try {
          v = await api.eval(expression);
        } catch {
          v = null;
        }
        if (v) return v;
        if (Date.now() - t0 > timeoutMs) throw new Error(`timed out waiting for ${what}`);
        await sleep(every);
      }
    },
    async shot(file, clip) {
      const r = await api.send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
      fs.writeFileSync(path.join(shots, file), Buffer.from(r.data, 'base64'));
    },
    async close() {
      try { ws.close(); } catch { /* */ }
      if (closeId) await fetch(`http://127.0.0.1:${debugPort}/json/close/${closeId}`).catch(() => undefined);
    },
  };
  return ready.then(() => api);
}

async function newPage(url) {
  const t = await (await fetch(`http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
  const page = await connect(t.webSocketDebuggerUrl, t.id);
  const errors = [];
  page.errors = errors;
  page.on((m, p) => {
    if (m === 'Runtime.exceptionThrown') errors.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text);
    if (m === 'Log.entryAdded' && p.entry.level === 'error' && !/favicon|ads|adsbygoogle|googlesyndication|net::ERR/.test(p.entry.text + (p.entry.url ?? ''))) errors.push(p.entry.text + ' ' + (p.entry.url ?? ''));
  });
  await page.send('Runtime.enable');
  await page.send('Log.enable');
  await page.send('Page.enable');
  return page;
}

const downloads = [];
const browser = await connect((await (await fetch(`http://127.0.0.1:${debugPort}/json/version`)).json()).webSocketDebuggerUrl);
browser.on((m, p) => {
  if (m === 'Browser.downloadWillBegin') downloads.push({ guid: p.guid, name: p.suggestedFilename, state: 'started' });
  if (m === 'Browser.downloadProgress') {
    const d = downloads.find((x) => x.guid === p.guid);
    if (d) Object.assign(d, { state: p.state, bytes: p.receivedBytes });
  }
});
await browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: work, eventsEnabled: true });

async function cleanup() {
  try { await browser.send('Browser.close'); } catch { /* */ }
  setTimeout(() => chrome.kill(), 1500);
  server.close();
  if (!flag('--keep')) {
    for (const d of [work, profile]) setTimeout(() => fs.rmSync(d, { recursive: true, force: true, maxRetries: 5 }), 3000);
  }
}

// ---------------------------------------------------------------------------------------------------- test material
const media = await newPage(`${origin}/e2e/media.html`);
await sleep(500);

const CUES = [
  [3, 6, 'Hello, this is a test caption in English that is long enough to need a second line on a narrow picture.'],
  [8, 11, 'مرحبا بكم في هذا الاختبار للترجمة المضمنة في الفيديو (Arabic)'],
  [13, 16, 'สวัสดีครับ นี่คือการทดสอบคำบรรยายที่ฝังอยู่ในวิดีโอ'],
  [18, 21, 'नमस्ते, यह वीडियो में जलाए गए उपशीर्षक का परीक्षण है'],
  [23, 26, '你好，这是嵌入视频的字幕测试。한국어 자막도 됩니다.'],
  [28, 31, 'The last caption is long enough to be set on two lines, one under the other.'],
];

section('making the test videos in the browser');
const t0 = Date.now();
for (const v of [
  { w: 1280, h: 720, fps: 30, seconds: 35, name: 'video720.mp4' },
  { w: 540, h: 960, fps: 30, seconds: 12, name: 'portrait.mp4' },
  { w: 160, h: 90, fps: 1, seconds: 960, name: 'long.mp4' },
  { w: 960, h: 540, fps: 30, seconds: 12, name: 'rotated.mp4', rotation: 90 },
]) {
  const r = await media.eval(`window.makeVideo(${JSON.stringify(v)})`);
  console.log(`  made ${r.name}: ${(r.bytes / 1e6).toFixed(1)} MB`);
}
console.log(`  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);

// ---------------------------------------------------------------------------------------------------- the app, with transcripts seeded
const app = await newPage(`${origin}/`);
// a tall window, so the whole job page (the shell scrolls inside it) is in the screenshots
await app.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1500, deviceScaleFactor: 1, mobile: false });
// every request the page makes is written down (to prove the burn sends nothing anywhere); the site's own visitor counter, which
// would call the live site from this local copy, is blocked
const netLog = [];
await app.send('Network.enable');
await app.send('Network.setBlockedURLs', { urls: ['https://*'] });
app.on((m, p) => {
  if (m === 'Network.requestWillBeSent') netLog.push({ url: p.request.url, method: p.request.method, body: !!p.request.hasPostData });
});
await app.waitFor(`document.readyState === 'complete'`, 'the home page');
await sleep(800);

const OPTIONS = { engine: 'whisper', romanizer: 'auto', model: 'small', language: 'en', task: 'transcribe', output_script: 'original', prompt: '', beam_size: 5, vad: true, enhance_audio: true, word_timestamps: true, condition_on_previous: false };
const seg = (id, start, end, text) => ({ id, start, end, text, words: null, confidence: 0.92 });
const JOBS = [
  { id: 'multi', filename: 'video720.mp4', kind: 'video', media: 'video720.mp4', mime: 'video/mp4', duration: 35, segments: CUES.map(([s, e, t], i) => seg(i + 1, s, e, t)) },
  { id: 'cancel', filename: 'video720.mp4', kind: 'video', media: 'video720.mp4', mime: 'video/mp4', duration: 35, segments: CUES.map(([s, e, t], i) => seg(i + 1, s, e, t)) },
  { id: 'portrait', filename: 'portrait.mp4', kind: 'video', media: 'portrait.mp4', mime: 'video/mp4', duration: 12, segments: [seg(1, 2, 5, 'A short line in a tall picture.'), seg(2, 7, 10, 'This second line is long enough that it has to wrap inside the picture.')] },
  { id: 'rotated', filename: 'rotated.mp4', kind: 'video', media: 'rotated.mp4', mime: 'video/mp4', duration: 12, segments: [seg(1, 3, 6, 'A phone video that is stored sideways and shown upright.')] },
  { id: 'long', filename: 'long.mp4', kind: 'video', media: 'long.mp4', mime: 'video/mp4', duration: 960, segments: [seg(1, 3, 6, 'Hello.')] },
  { id: 'audio', filename: 'talk.mp3', kind: 'audio', media: null, fixture: 'passage-b.mp3', mime: 'audio/mpeg', duration: 20, segments: [seg(1, 1, 4, 'Only sound here.')] },
  { id: 'lost', filename: 'gone.mp4', kind: 'video', media: null, mime: 'video/mp4', duration: 20, segments: [seg(1, 1, 4, 'The video is not in the page any more.')] },
];

const seeded = await app.eval(`(async () => {
  const jobs = ${JSON.stringify(JOBS)};
  const opts = ${JSON.stringify(OPTIONS)};
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('tv-session', 1);
    r.onupgradeneeded = () => { for (const s of ['jobs', 'segments', 'media', 'meta']) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const blobs = {};
  for (const j of jobs) { const url = j.media ? '/work/' + j.media : j.fixture ? '/fx/' + j.fixture : null; if (url) blobs[j.id] = await (await fetch(url)).blob(); }
  const now = Date.now() / 1000;
  const names = ['jobs', 'segments', 'media'];
  await new Promise((res, rej) => {
    const tx = db.transaction(names, 'readwrite');
    for (const j of jobs) {
      const rec = { id: j.id, title: j.filename.replace(/\\.[a-z0-9]+$/i, ''), filename: j.filename, status: 'done', phase: null, progress: 1, eta_seconds: null, error: null,
        created_at: now - 60, started_at: now - 50, finished_at: now - 40, language: 'en', duration: j.duration, size_bytes: blobs[j.id] ? blobs[j.id].size : 1000, media_kind: j.kind, options: opts,
        segment_count: j.segments.length, stats: { word_count: 20, segment_count: j.segments.length, speech_seconds: 10, words_per_minute: 120, avg_confidence: 0.92, low_confidence_segments: 0, keywords: [] },
        language_probability: 0.99, cancel_requested: false, updated_at: now, version: 1, media_type: blobs[j.id] ? j.mime : null };
      tx.objectStore('jobs').put(rec, j.id);
      tx.objectStore('segments').put(j.segments, j.id);
      if (blobs[j.id]) tx.objectStore('media').put(blobs[j.id], j.id);
    }
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });
  db.close();
  return jobs.length;
})()`);
check(seeded === JOBS.length, 'seeded the finished transcripts into the site store');

async function openJob(id) {
  await app.send('Page.navigate', { url: `${origin}/jobs/${id}` });
  await app.waitFor(`!!document.querySelector('app-job .head h1')`, `the job page of ${id}`, 30000);
  await sleep(500);
}
const text = (sel) => app.eval(`(document.querySelector(${JSON.stringify(sel)})?.innerText ?? '').replace(/\\s+/g, ' ').trim()`);
const buttonByText = (label) => `[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === ${JSON.stringify(label)})`;
const click = (label) => app.eval(`(() => { const b = ${buttonByText(label)}; if (!b || b.disabled) return false; b.click(); return true; })()`);
const has = (label) => app.eval(`!!${buttonByText(label)}`);

// ---------------------------------------------------------------------------------------------------- who gets the button
section('who gets the Burn button');
await openJob('audio');
check(!(await has('Burn into video')), 'an audio file has no Burn button');
await openJob('lost');
check(await has('Burn into video'), 'a video the page no longer has still shows the button');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel .problem')`, 'the plain message', 15000);
const gone = await text('app-burn-panel .problem');
check(/no longer in this page/.test(gone), 'the page says in plain words that the video is gone', JSON.stringify(gone.slice(0, 90)));
check(!(await has('Burn the subtitles')), 'and offers no Start');

section('limits');
await openJob('long');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel .problem')`, 'the length message', 30000);
const tooLong = await text('app-burn-panel .problem');
check(/16:00 long/.test(tooLong) && /up to 15 minutes/.test(tooLong) && /\.srt/.test(tooLong), 'a 16 minute video is refused with its length, the limit and what to do', JSON.stringify(tooLong.slice(0, 120)));
check(!(await has('Burn the subtitles')), 'with no Start button');

// ---------------------------------------------------------------------------------------------------- one burn, checked by decoding
async function burnAndWait(label, maxSeconds = 180) {
  const before = downloads.length;
  await app.eval(`(() => { window.__lag = { max: 0, last: performance.now() }; window.__lagTimer = setInterval(() => { const n = performance.now(); window.__lag.max = Math.max(window.__lag.max, n - window.__lag.last - 25); window.__lag.last = n; }, 25); window.__samples = []; window.__sampler = setInterval(() => { const s = document.querySelector('app-burn-panel .status span'); if (s) window.__samples.push([Math.round(performance.now()), s.textContent.trim()]); }, 500); })()`);
  const netFrom = netLog.length;
  const started = Date.now();
  check(await click('Burn the subtitles'), `${label}: pressed Burn the subtitles`);
  await app.waitFor(`document.querySelector('app-burn-panel .run')`, 'the progress bar', 15000);
  await app.waitFor(`document.querySelector('app-burn-panel .done')`, `the finished message of ${label}`, maxSeconds * 1000, 250);
  const secs = (Date.now() - started) / 1000;
  const lag = await app.eval(`(() => { clearInterval(window.__lagTimer); clearInterval(window.__sampler); return { max: Math.round(window.__lag.max), samples: window.__samples }; })()`);
  await sleep(1500);
  const dl = downloads.slice(before);
  return { secs, lag, dl, net: netLog.slice(netFrom), message: await text('app-burn-panel .done') };
}

async function verify(label, srcFile, outFile, cues, bandsFor) {
  section(`${label}: decoding the saved file`);
  const src = `/work/${srcFile}`;
  const out = `/work/${outFile}`;
  const [a, b] = [await media.eval(`window.info(${JSON.stringify(src)})`), await media.eval(`window.info(${JSON.stringify(out)})`)];
  check(Math.abs(b.duration - a.duration) <= 0.5, `${label}: length ${b.duration.toFixed(2)} s is within 0.5 s of the source ${a.duration.toFixed(2)} s`);
  check(b.video && b.video.w === a.video.w && b.video.h === a.video.h, `${label}: same picture size ${b.video?.w}x${b.video?.h}`);
  check(Math.abs((b.video?.fps ?? 0) - (a.video?.fps ?? 0)) < 1.5, `${label}: same frame rate (${a.video?.fps?.toFixed(1)} -> ${b.video?.fps?.toFixed(1)})`);
  check(!!b.audio && b.audio.codec === a.audio.codec, `${label}: the sound track is there (${b.audio?.codec})`);
  const same = await media.eval(`window.audioSame(${JSON.stringify(src)}, ${JSON.stringify(out)})`);
  check(same.same, `${label}: the sound packets are byte for byte the source's (${same.packets} of ${same.outPackets})`);
  if (srcFile === 'video720.mp4') {
    const [ma, mb] = [await media.eval(`window.marks(${JSON.stringify(src)})`), await media.eval(`window.marks(${JSON.stringify(out)})`)];
    check(JSON.stringify(ma.flashes) === JSON.stringify(mb.flashes) && ma.flashes.length >= 6, `${label}: the flashes are at the same times (${mb.flashes.join(', ')})`);
    check(JSON.stringify(ma.beeps) === JSON.stringify(mb.beeps) && ma.beeps.length >= 6, `${label}: the beeps are at the same times (${mb.beeps.join(', ')})`);
    check(mb.flashes.every((f, i) => Math.abs(f - mb.beeps[i]) < 0.05), `${label}: every flash and its beep are within 50 ms: picture and sound in step`);
  }
  for (const [name, t, expectCaption] of cues) {
    const d = await media.eval(`window.bandDiff(${JSON.stringify(src)}, ${JSON.stringify(out)}, ${t}, ${JSON.stringify(bandsFor)})`);
    if (expectCaption) check(d.caption > 2 && d.away < 0.8, `${label}: caption pixels at ${t} s (${name}): ${JSON.stringify(d)}`);
    else check(d.caption < 0.8 && d.away < 0.8, `${label}: no caption pixels at ${t} s (${name}): ${JSON.stringify(d)}`);
  }
  try {
    await media.send('Page.bringToFront'); // a tab in the background does not play video
    const p = await media.eval(`window.playCheck(${JSON.stringify(out)})`);
    await app.send('Page.bringToFront');
    check(Math.abs(p.duration - a.duration) <= 0.5 && p.advanced > 0.3, `${label}: plays in a <video> element (${p.w}x${p.h}, ${p.duration.toFixed(2)} s, advanced ${p.advanced.toFixed(2)} s)`);
  } catch (e) {
    check(false, `${label}: plays in a <video> element`, e.message);
  }
}

section('English, Arabic, Thai, Hindi, Chinese / Korean and a caption of two lines, on a 720p video');
await openJob('multi');
check(await has('Burn into video'), 'a finished video has the Burn button');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel canvas.frame') && ${buttonByText('Burn the subtitles')}`, 'the panel with its preview', 30000);
await sleep(1200); // the preview picture arrives from the worker
const factsLine = await text('app-burn-panel .facts');
check(/1280×720/.test(factsLine) && /00:35/.test(factsLine) && /MP4/.test(factsLine), 'the panel says what the video is and what the new file will be', JSON.stringify(factsLine));
const noteText = await text('app-burn-panel');
check(/not uploaded/.test(noteText) && /Videos up to 15 minutes/.test(noteText), 'the panel states the limits and that nothing is uploaded');
const box = await app.eval(`(() => { const r = document.querySelector('app-burn-panel').getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })()`);
await app.shot('panel-ready.png', box);
const previewInk = await app.eval(`(() => { const c = document.querySelector('app-burn-panel canvas.frame'); if (!c.width) return -1; const d = c.getContext('2d').getImageData(0, Math.floor(c.height * 0.8), c.width, Math.floor(c.height * 0.17)).data; let w = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) w++; return w; })()`);
check(previewInk > 50, 'the preview shows a real frame with white caption letters near the bottom', `white pixels: ${previewInk}`);

const first = await burnAndWait('multi');
console.log(`  burned in ${first.secs.toFixed(1)} s; progress samples: ${first.lag.samples.map((s) => s[1]).join(' | ').slice(0, 200)}`);
check(first.dl.length === 1 && first.dl[0].state === 'completed' && first.dl[0].name === 'video720-subtitled.mp4', 'one download, completed, named <name>-subtitled.mp4', JSON.stringify(first.dl.map((d) => [d.name, d.state, d.bytes])));
check(first.lag.max < 600, `the page stayed responsive: its longest stall was ${first.lag.max} ms`);
check(first.lag.samples.some((s) => /% done/.test(s[1])) && first.lag.samples.some((s) => /left/.test(s[1])), 'the progress showed a percentage and a time left');
check(/video720-subtitled\.mp4/.test(first.message), 'the page says where to find the file', JSON.stringify(first.message));
// (the site's own anonymous visitor counter, /_live/count, is not part of the burn and is blocked in this test)
const outside = first.net.filter((r) => !r.url.startsWith(origin) && !r.url.startsWith('blob:') && !r.url.startsWith('data:') && !/\/_live\//.test(r.url));
const writes = first.net.filter((r) => (r.method !== 'GET' || r.body) && !/\/_live\//.test(r.url));
check(outside.length === 0 && writes.length === 0, `while burning the page made ${first.net.length} request(s), none to another site and none that sends data`, JSON.stringify([...outside, ...writes].slice(0, 3)));
const cueTimes = [['English', 4.5], ['Arabic', 9.5], ['Thai', 14.5], ['Hindi', 19.5], ['Chinese / Korean', 24.5], ['a cue with two lines', 29.5]].map(([n, t]) => [n, t, true]);
const gapTimes = [['before the first cue', 1], ['between cues', 7], ['after the last cue', 33]].map(([n, t]) => [n, t, false]);
await verify('multi', 'video720.mp4', 'video720-subtitled.mp4', [...cueTimes, ...gapTimes], { caption: [0.78, 0.97], away: [0.0, 0.4] });
const sheet = await media.eval(`window.sheet('/work/video720-subtitled.mp4', 'sheet-multi.png', [4.5, 9.5, 14.5, 19.5, 24.5, 29.5], 2)`);
fs.copyFileSync(path.join(work, 'sheet-multi.png'), path.join(shots, 'burned-multi.png'));
check(sheet > 1000, 'saved a contact sheet of the burned frames', path.join(shots, 'burned-multi.png'));
await app.shot('panel-done.png', await app.eval(`(() => { const r = document.querySelector('app-burn-panel').getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })()`));

// ---------------------------------------------------------------------------------------------------- another look, on a portrait video
section('a portrait video, large text at the top with no box');
await openJob('portrait');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel canvas.frame') && ${buttonByText('Burn the subtitles')}`, 'the portrait panel', 30000);
await app.eval(`(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change')); }; set('burn-size', 'large'); set('burn-pos', 'top'); const c = document.querySelector('app-burn-panel input[type=checkbox]'); c.click(); })()`);
await sleep(1500);
await app.shot('panel-portrait.png', await app.eval(`(() => { const r = document.querySelector('app-burn-panel').getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })()`));
const second = await burnAndWait('portrait', 120);
check(second.dl.length === 1 && second.dl[0].state === 'completed' && second.dl[0].name === 'portrait-subtitled.mp4', 'one download, completed', JSON.stringify(second.dl.map((d) => [d.name, d.state])));
await verify('portrait', 'portrait.mp4', 'portrait-subtitled.mp4', [['first line', 3.5, true], ['wrapped line', 8.5, true], ['no cue', 6, false]], { caption: [0.03, 0.3], away: [0.55, 0.97] });
await media.eval(`window.sheet('/work/portrait-subtitled.mp4', 'sheet-portrait.png', [3.5, 8.5], 2)`);
fs.copyFileSync(path.join(work, 'sheet-portrait.png'), path.join(shots, 'burned-portrait.png'));

// ---------------------------------------------------------------------------------------------------- a phone video stored sideways
section('a video stored sideways with a rotation flag, as phones write them');
await openJob('rotated');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel canvas.frame') && ${buttonByText('Burn the subtitles')}`, 'the rotated panel', 30000);
const rotatedFacts = await text('app-burn-panel .facts');
check(/540×960/.test(rotatedFacts), 'the panel reports the picture as it is shown (upright)', JSON.stringify(rotatedFacts));
const third = await burnAndWait('rotated', 120);
check(third.dl.length === 1 && third.dl[0].state === 'completed' && third.dl[0].name === 'rotated-subtitled.mp4', 'one download, completed', JSON.stringify(third.dl.map((d) => [d.name, d.state])));
await verify('rotated', 'rotated.mp4', 'rotated-subtitled.mp4', [['caption', 4.5, true], ['no cue', 1, false]], { caption: [0.7, 0.97], away: [0.0, 0.4] });
await media.eval(`window.sheet('/work/rotated-subtitled.mp4', 'sheet-rotated.png', [4.5], 1)`);
fs.copyFileSync(path.join(work, 'sheet-rotated.png'), path.join(shots, 'burned-rotated.png'));

// ---------------------------------------------------------------------------------------------------- cancel
section('Cancel really stops the work');
await openJob('cancel');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel canvas.frame') && ${buttonByText('Burn the subtitles')}`, 'the cancel panel', 30000);
const dlBefore = downloads.length;
await click('Burn the subtitles');
await app.waitFor(`/(\\d+)% done/.test(document.querySelector('app-burn-panel .status span')?.textContent ?? '') && +/(\\d+)% done/.exec(document.querySelector('app-burn-panel .status span').textContent)[1] >= 4`, 'a few percent of progress', 60000, 100);
const cancelAt = Date.now();
await click('Cancel');
await app.waitFor(`!document.querySelector('app-burn-panel .run') && ${buttonByText('Burn the subtitles')}`, 'the panel back at rest', 15000, 50);
const cancelMs = Date.now() - cancelAt;
check(cancelMs < 3000, `Cancel gave the panel back in ${cancelMs} ms`);
check(/Stopped\. Nothing was saved\./.test(await text('app-burn-panel')), 'the panel says it stopped and nothing was saved');
await sleep(5000);
check(downloads.length === dlBefore, 'nothing was downloaded after Cancel');
const leftovers = await app.eval(`(async () => { try { const root = await navigator.storage.getDirectory(); const d = await root.getDirectoryHandle('transcribevid-burn'); const names = []; for await (const k of d.keys()) names.push(k); return names; } catch (e) { return []; } })()`);
check(leftovers.length === 0, 'the private half-written file was removed', JSON.stringify(leftovers));
// and a new burn still works (a new worker is made)
await click('Burn the subtitles');
await app.waitFor(`/(\\d+)% done/.test(document.querySelector('app-burn-panel .status span')?.textContent ?? '')`, 'progress of the second try', 60000, 100);
check(true, 'a new burn starts after a cancel');
await click('Cancel');
await app.waitFor(`!document.querySelector('app-burn-panel .run')`, 'the second cancel', 15000, 50);
await sleep(4000);
check(downloads.length === dlBefore, 'still nothing downloaded');

section('a phone');
await app.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 1400, deviceScaleFactor: 2, mobile: true });
await openJob('multi');
await click('Burn into video');
await app.waitFor(`document.querySelector('app-burn-panel canvas.frame') && ${buttonByText('Burn the subtitles')}`, 'the panel on a phone', 30000);
await sleep(1500);
const overflow = await app.eval(`(() => { const bad = []; for (const el of document.querySelectorAll('app-burn-panel *')) { const r = el.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.left < -1)) bad.push(el.tagName + '.' + el.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right)); } return { width: innerWidth, scrollWidth: document.documentElement.scrollWidth, bad: bad.slice(0, 5) }; })()`);
check(overflow.bad.length === 0 && overflow.scrollWidth <= overflow.width + 1, 'on a 390 px wide phone nothing in the panel sticks out and the page does not scroll sideways', JSON.stringify(overflow));
await app.shot('panel-phone.png');
const btnSizes = await app.eval(`[...document.querySelectorAll('app-burn-panel button, app-burn-panel select')].map((b) => Math.round(b.getBoundingClientRect().height))`);
check(btnSizes.every((h) => h >= 44), 'every button and menu in the panel is at least 44 px tall', JSON.stringify(btnSizes));

section('the page itself');
const realErrors = app.errors.filter((e) => !/_live\/ping|ERR_BLOCKED_BY_CLIENT|Failed to load resource/.test(e));
check(realErrors.length === 0, 'no script errors on the job page', realErrors.slice(0, 3).join(' | '));

console.log(`\n${checks - failures.length} of ${checks} checks passed. Screenshots: ${shots}`);
await cleanup();
if (failures.length) {
  console.log('\nFAILED:\n - ' + failures.join('\n - '));
  process.exit(1);
}
