/**
 * Kaldi-compatible log mel filterbank (what torchaudio.compliance.kaldi.fbank and wespeaker / 3D-Speaker compute),
 * pure JavaScript, no dependency. 25 ms frames every 10 ms, Povey window, 0.97 pre-emphasis, DC removal, 512-point FFT,
 * 80 mel bins from 20 Hz to Nyquist, natural log of the power, snip_edges. Then optional per-utterance mean subtraction.
 */
const SR = 16000;
const FRAME = 400;
const SHIFT = 160;
const NFFT = 512;
const BINS = 80;
const EPS = 1.1920928955078125e-7;

const mel = (f) => 1127 * Math.log(1 + f / 700);

let cache = null;
function tables() {
  if (cache) return cache;
  const win = new Float64Array(FRAME);
  for (let i = 0; i < FRAME; i++) win[i] = Math.pow(0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (FRAME - 1)), 0.85);
  const lo = mel(20);
  const hi = mel(SR / 2);
  const delta = (hi - lo) / (BINS + 1);
  const weights = []; // per bin: { from, w: Float64Array }
  for (let b = 0; b < BINS; b++) {
    const left = lo + b * delta;
    const centre = left + delta;
    const right = centre + delta;
    let from = -1;
    const w = [];
    for (let j = 0; j < NFFT / 2; j++) {
      const m = mel((j * SR) / NFFT);
      let v = 0;
      if (m > left && m < right) v = m <= centre ? (m - left) / (centre - left) : (right - m) / (right - centre);
      if (v > 0) {
        if (from < 0) from = j;
        w.push(v);
      } else if (from >= 0) break;
    }
    weights.push({ from, w: Float64Array.from(w) });
  }
  const cos = new Float64Array(NFFT / 2);
  const sin = new Float64Array(NFFT / 2);
  for (let i = 0; i < NFFT / 2; i++) {
    cos[i] = Math.cos((2 * Math.PI * i) / NFFT);
    sin[i] = -Math.sin((2 * Math.PI * i) / NFFT);
  }
  const rev = new Uint16Array(NFFT);
  for (let i = 0; i < NFFT; i++) {
    let r = 0;
    for (let b = 0; b < 9; b++) if (i & (1 << b)) r |= 1 << (8 - b);
    rev[i] = r;
  }
  cache = { win, weights, cos, sin, rev };
  return cache;
}

function fft(re, im, t) {
  const n = NFFT;
  for (let i = 0; i < n; i++) {
    const j = t.rev[i];
    if (j > i) {
      let x = re[i]; re[i] = re[j]; re[j] = x;
      x = im[i]; im[i] = im[j]; im[j] = x;
    }
  }
  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1;
    const step = n / size;
    for (let start = 0; start < n; start += size) {
      for (let k = 0, tw = 0; k < half; k++, tw += step) {
        const a = start + k;
        const b = a + half;
        const wr = t.cos[tw];
        const wi = t.sin[tw];
        const xr = re[b] * wr - im[b] * wi;
        const xi = re[b] * wi + im[b] * wr;
        re[b] = re[a] - xr; im[b] = im[a] - xi;
        re[a] += xr; im[a] += xi;
      }
    }
  }
}

/**
 * @param {Float32Array} x 16 kHz samples
 * @param {{scale?: number, cmn?: boolean}} o scale: multiply the samples first (wespeaker: 32768); cmn: subtract the mean over time
 * @returns {{data: Float32Array, frames: number}} row-major [frames][80]
 */
export function fbank(x, o = {}) {
  const scale = o.scale ?? 1;
  const t = tables();
  const frames = x.length < FRAME ? 0 : 1 + Math.floor((x.length - FRAME) / SHIFT);
  const out = new Float32Array(frames * BINS);
  const re = new Float64Array(NFFT);
  const im = new Float64Array(NFFT);
  const f = new Float64Array(FRAME);
  for (let n = 0; n < frames; n++) {
    const s = n * SHIFT;
    let mean = 0;
    for (let i = 0; i < FRAME; i++) {
      f[i] = x[s + i] * scale;
      mean += f[i];
    }
    mean /= FRAME;
    for (let i = 0; i < FRAME; i++) f[i] -= mean;
    for (let i = FRAME - 1; i > 0; i--) f[i] -= 0.97 * f[i - 1];
    f[0] -= 0.97 * f[0];
    re.fill(0);
    im.fill(0);
    for (let i = 0; i < FRAME; i++) re[i] = f[i] * t.win[i];
    fft(re, im, t);
    const power = new Float64Array(NFFT / 2);
    for (let j = 0; j < NFFT / 2; j++) power[j] = re[j] * re[j] + im[j] * im[j];
    for (let b = 0; b < BINS; b++) {
      const { from, w } = t.weights[b];
      let e = 0;
      for (let k = 0; k < w.length; k++) e += w[k] * power[from + k];
      out[n * BINS + b] = Math.log(Math.max(e, EPS));
    }
  }
  if (o.cmn && frames > 0) {
    for (let b = 0; b < BINS; b++) {
      let m = 0;
      for (let n = 0; n < frames; n++) m += out[n * BINS + b];
      m /= frames;
      for (let n = 0; n < frames; n++) out[n * BINS + b] -= m;
    }
  }
  return { data: out, frames };
}
