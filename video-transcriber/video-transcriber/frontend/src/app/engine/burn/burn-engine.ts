/**
 * The burn itself: mediabunny reads the video with WebCodecs, every frame passes through `process` where the cue of that
 * moment is drawn on it, and the frame is encoded again. The sound is not decoded: its packets are copied, so it cannot
 * drift (docs/in-browser/spike/burn-subtitles.md: 1,641 of 1,641 packets identical, flash and beep unchanged).
 *
 * Runs in a worker (burn.worker.ts) so the page stays smooth and Cancel can end it at once; the same code runs on the
 * main thread where there is no Worker.
 */
import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  CanvasSink,
  Conversion,
  ConversionCanceledError,
  Input,
  Mp4OutputFormat,
  Output,
  StreamTarget,
  WebMOutputFormat,
  canEncodeAudio,
  canEncodeVideo,
} from 'mediabunny';
import type { ConversionAudioOptions, VideoCodec } from 'mediabunny';
import { drawCaption, type Ctx2D } from './burn-draw';
import { createDiskOutput, type DiskOutput } from './burn-files';
import { cueAt, fitSize } from './burn-layout';
import {
  MAX_LONG_SIDE,
  MAX_MEMORY_OUTPUT_BYTES,
  MAX_SHORT_SIDE,
  checkLimits,
  estimateOutputBytes,
  targetBitrate,
} from './burn-limits';
import { BurnError } from './burn-types';
import type { BurnCue, BurnFacts, BurnOutput, BurnProblem, BurnProgress, BurnResult, BurnStyle } from './burn-types';

const MP4: BurnOutput = { kind: 'mp4', ext: 'mp4', mime: 'video/mp4' };
const WEBM: BurnOutput = { kind: 'webm', ext: 'webm', mime: 'video/webm' };
const AUDIO_BITRATE = 128_000;

interface Plan {
  output: BurnOutput;
  videoCodec: VideoCodec;
  bitrate: number;
  /** undefined: the sound's packets are copied untouched */
  audio: ConversionAudioOptions | undefined;
}

function detail(e: unknown): string {
  return e instanceof Error ? `${e.name}: ${e.message}` : String(e);
}

function open(file: Blob): Input {
  return new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
}

/**
 * What this browser can write for a video of this size: MP4 (H.264, and AAC when the sound has to be converted) when it can,
 * else WebM. A sound that can neither be copied nor converted is a problem: a silent copy would be a surprise.
 */
async function planOutput(width: number, height: number, fps: number | null, sourceBitrate: number | null, audioCodec: string | null): Promise<Plan | BurnProblem> {
  const mp4Bitrate = targetBitrate(width, height, fps, sourceBitrate);
  if (await canEncodeVideo('avc', { width, height, bitrate: mp4Bitrate }).catch(() => false)) {
    let audio: ConversionAudioOptions | undefined;
    if (audioCodec && audioCodec !== 'aac' && audioCodec !== 'mp3') {
      if (await canEncodeAudio('aac', { bitrate: AUDIO_BITRATE }).catch(() => false)) audio = { codec: 'aac', bitrate: AUDIO_BITRATE };
      else if (!new Mp4OutputFormat().getSupportedAudioCodecs().includes(audioCodec as never)) return 'no_audio_copy';
    }
    return { output: MP4, videoCodec: 'avc', bitrate: mp4Bitrate, audio };
  }
  const webmBitrate = targetBitrate(width, height, fps, sourceBitrate, true);
  for (const codec of ['vp9', 'vp8'] as const) {
    if (!(await canEncodeVideo(codec, { width, height, bitrate: webmBitrate }).catch(() => false))) continue;
    let audio: ConversionAudioOptions | undefined;
    if (audioCodec && audioCodec !== 'opus' && audioCodec !== 'vorbis') {
      if (await canEncodeAudio('opus', { bitrate: AUDIO_BITRATE }).catch(() => false)) audio = { codec: 'opus', bitrate: AUDIO_BITRATE };
      else return 'no_audio_copy';
    }
    return { output: WEBM, videoCodec: codec, bitrate: webmBitrate, audio };
  }
  return 'cannot_encode';
}

/** Reads the video's facts and says whether it can be burned here (and why not). Throws BurnError when it is not a video at all. */
export async function inspectVideo(file: Blob): Promise<BurnFacts> {
  const input = open(file);
  try {
    let video, audio, duration: number, container: string;
    try {
      video = await input.getPrimaryVideoTrack();
      audio = await input.getPrimaryAudioTrack();
      duration = await input.computeDuration();
      container = (await input.getFormat()).name;
    } catch (e) {
      throw new BurnError('unreadable', detail(e));
    }
    if (!video) throw new BurnError('no_video');
    const [width, height, videoCodec, decodable] = await Promise.all([
      video.getDisplayWidth(),
      video.getDisplayHeight(),
      video.getCodec(),
      video.canDecode().catch(() => false),
    ]);
    const stats = await video.computePacketStats(240).catch(() => null);
    const fps = stats && stats.averagePacketRate > 0 ? Math.round(stats.averagePacketRate * 100) / 100 : null;
    const videoBitrate = stats && stats.averageBitrate > 0 ? Math.round(stats.averageBitrate) : null;
    const audioCodec = audio ? await audio.getCodec() : null;
    const fit = fitSize(width, height, MAX_LONG_SIDE, MAX_SHORT_SIDE);
    let problem: BurnProblem | null = checkLimits(duration, file.size);
    let output: BurnOutput | null = null;
    if (!problem && !decodable) problem = 'cannot_decode';
    if (!problem) {
      const planned = await planOutput(fit.width, fit.height, fps, videoBitrate, audioCodec);
      if (typeof planned === 'string') problem = planned;
      else output = planned.output;
    }
    return {
      duration,
      width,
      height,
      fps,
      videoCodec,
      audioCodec,
      hasAudio: !!audio,
      videoBitrate,
      outWidth: fit.width,
      outHeight: fit.height,
      output,
      problem,
      container,
    };
  } finally {
    input.dispose();
  }
}

/** One decoded picture of the video near `time`, at most `maxWidth` wide, for the preview. */
export async function frameAt(file: Blob, time: number, maxWidth: number): Promise<ImageBitmap> {
  const input = open(file);
  try {
    const video = await input.getPrimaryVideoTrack();
    if (!video) throw new BurnError('no_video');
    const width = Math.min(maxWidth, await video.getDisplayWidth());
    const sink = new CanvasSink(video, { width: Math.max(2, Math.round(width)), fit: 'fill' });
    const frame = (await sink.getCanvas(Math.max(0, time))) ?? (await sink.getCanvas(0));
    if (!frame) throw new BurnError('cannot_decode', 'no picture at that time');
    return await createImageBitmap(frame.canvas as unknown as ImageBitmapSource);
  } catch (e) {
    throw e instanceof BurnError ? e : new BurnError('cannot_decode', detail(e));
  } finally {
    input.dispose();
  }
}

export interface BurnOptions {
  /** the original file's name without its extension */
  baseName: string;
  cues: readonly BurnCue[];
  style: BurnStyle;
  /** the transcript's language, for finding where Thai or Chinese text may break */
  locale?: string;
  onProgress?: (p: BurnProgress) => void;
  signal?: AbortSignal;
  /** writes to the main thread's canvas where OffscreenCanvas is missing */
  makeCanvas?: (w: number, h: number) => { canvas: OffscreenCanvas | HTMLCanvasElement; ctx: Ctx2D };
}

function defaultCanvas(w: number, h: number) {
  if (typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(w, h);
    return { canvas, ctx: canvas.getContext('2d', { alpha: false }) as OffscreenCanvasRenderingContext2D };
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d', { alpha: false }) as CanvasRenderingContext2D };
}

/** Is `e` the browser saying there is no room (disk quota, memory)? */
function isNoRoom(e: unknown): boolean {
  const s = detail(e);
  return /quota|out of memory|allocation|not enough|ENOSPC/i.test(s);
}

export async function burnVideo(file: Blob, o: BurnOptions): Promise<BurnResult> {
  const facts = await inspectVideo(file);
  if (facts.problem) throw new BurnError(facts.problem);
  let attempt: 'no-preference' | 'prefer-software' = 'no-preference';
  for (;;) {
    try {
      return await burnOnce(file, facts, o, attempt);
    } catch (e) {
      if (o.signal?.aborted || (e instanceof BurnError && e.code !== 'failed')) throw e;
      // the hardware encoder refused this picture: the browser's own software encoder is the fallback
      if (attempt === 'no-preference' && !isNoRoom(e)) {
        attempt = 'prefer-software';
        continue;
      }
      throw isNoRoom(e) ? new BurnError('out_of_memory', detail(e)) : new BurnError('failed', detail(e));
    }
  }
}

async function burnOnce(file: Blob, facts: BurnFacts, o: BurnOptions, hardware: 'no-preference' | 'prefer-software'): Promise<BurnResult> {
  const planned = await planOutput(facts.outWidth, facts.outHeight, facts.fps, facts.videoBitrate, facts.audioCodec);
  if (typeof planned === 'string') throw new BurnError(planned);
  const { width, height } = { width: facts.outWidth, height: facts.outHeight };
  const stamp = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const disk: DiskOutput | null = await createDiskOutput(`burn-${stamp}.${planned.output.ext}`);
  if (!disk && estimateOutputBytes(facts.duration, planned.bitrate) > MAX_MEMORY_OUTPUT_BYTES) throw new BurnError('out_of_memory', 'no disk-backed output');
  const memory = disk ? null : new BufferTarget();
  const target = disk ? new StreamTarget(disk.stream as unknown as WritableStream<{ type: 'write'; data: Uint8Array<ArrayBuffer>; position: number }>) : memory!;
  const output = new Output({ format: planned.output.kind === 'mp4' ? new Mp4OutputFormat() : new WebMOutputFormat(), target });
  const input = open(file);
  const { canvas, ctx } = (o.makeCanvas ?? defaultCanvas)(width, height);
  const cues = o.cues;
  let conversion: Conversion | null = null;
  const onAbort = () => void conversion?.cancel();
  o.signal?.addEventListener('abort', onAbort);
  const started = performance.now();
  let eta: number | null = null;
  let lastPost = 0;
  try {
    conversion = await Conversion.init({
      input,
      output,
      tracks: 'primary',
      video: {
        codec: planned.videoCodec,
        bitrate: planned.bitrate,
        hardwareAcceleration: hardware,
        forceTranscode: true,
        keyFrameInterval: 2,
        processedWidth: width,
        processedHeight: height,
        process: (sample) => {
          sample.draw(ctx, 0, 0, width, height);
          const cue = cueAt(cues, sample.timestamp);
          if (cue) drawCaption(ctx, width, height, cue.text, o.style, o.locale);
          return canvas as CanvasImageSource;
        },
      },
      audio: planned.audio,
      showWarnings: false,
    });
    if (!conversion.isValid) throw new BurnError(discardedProblem(conversion));
    if (facts.hasAudio && !conversion.utilizedTracks.some((t) => t.isAudioTrack())) throw new BurnError('no_audio_copy');
    if (o.signal?.aborted) throw new BurnError('cancelled');
    conversion.onProgress = (fraction, seconds) => {
      const now = performance.now();
      const elapsed = (now - started) / 1000;
      if (fraction > 0.02 && elapsed > 2) {
        const left = (elapsed * (1 - fraction)) / fraction;
        eta = eta === null ? left : eta * 0.8 + left * 0.2; // smoothed: one slow second must not make the clock jump
      }
      if (now - lastPost < 200 && fraction < 1) return;
      lastPost = now;
      o.onProgress?.({ fraction: Math.min(1, Math.max(0, fraction)), seconds, etaSeconds: eta === null ? null : Math.max(0, Math.round(eta)) });
    };
    await conversion.execute();
    const name = `${o.baseName}-subtitled.${planned.output.ext}`;
    const blob = disk ? await disk.finish() : new Blob([memory!.buffer ?? new ArrayBuffer(0)], { type: planned.output.mime });
    return { file: blob, name, mime: planned.output.mime, bytes: blob.size };
  } catch (e) {
    await disk?.discard();
    if (e instanceof ConversionCanceledError || o.signal?.aborted) throw new BurnError('cancelled');
    throw e;
  } finally {
    o.signal?.removeEventListener('abort', onAbort);
    input.dispose();
  }
}

function discardedProblem(c: Conversion): BurnProblem {
  const reasons = c.discardedTracks.filter((d) => d.reason !== 'discarded_by_user');
  if (reasons.some((d) => d.track.isVideoTrack() && (d.reason === 'undecodable_source_codec' || d.reason === 'unknown_source_codec'))) return 'cannot_decode';
  if (reasons.some((d) => d.track.isVideoTrack() && d.reason === 'no_encodable_target_codec')) return 'cannot_encode';
  if (reasons.some((d) => d.track.isAudioTrack())) return 'no_audio_copy';
  return 'failed';
}
