/**
 * What the page says before it starts, from the measurements in docs/in-browser/spike/burn-subtitles.md: 1080p took about
 * 0.8x the clip's length on the owner's PC (720p about 0.4x), a phone is slower, and the tab has to stay open.
 */
import type { BurnProblem } from './burn-types';

/** Longest video, seconds (15 minutes: about 12 minutes of work for 1080p on the test PC). */
export const MAX_DURATION_SECONDS = 15 * 60;
/** Largest source file. The file is read in slices, never loaded whole: this is a sanity bound, not a memory limit. */
export const MAX_FILE_BYTES = 2 * 1024 ** 3;
/** Without a disk-backed output (OPFS) the finished video is built in memory: it must stay small enough for that. */
export const MAX_MEMORY_OUTPUT_BYTES = 400 * 1024 ** 2;
/** The picture is scaled down to fit this (long side x short side). */
export const MAX_LONG_SIDE = 1920;
export const MAX_SHORT_SIDE = 1080;

/** The first limit a video is over, or null. */
export function checkLimits(duration: number, fileBytes: number): BurnProblem | null {
  if (fileBytes > MAX_FILE_BYTES) return 'too_big';
  if (duration > MAX_DURATION_SECONDS) return 'too_long';
  return null;
}

/** Bits per pixel per frame of the new video: enough for crisp letters, and no more than the source had (x 1.25) when it is smaller. */
const BPP_FLOOR = 0.05;
const BPP_CAP = 0.1;
export const AUDIO_BITRATE_GUESS = 128_000;

/** The video bitrate to ask the encoder for, bits per second. */
export function targetBitrate(width: number, height: number, fps: number | null, sourceBitrate: number | null, webm = false): number {
  const perSecond = width * height * (fps && fps > 0 ? Math.min(fps, 60) : 30);
  const floor = perSecond * BPP_FLOOR;
  const cap = perSecond * BPP_CAP;
  const wanted = sourceBitrate ? Math.min(cap, Math.max(floor, sourceBitrate * 1.25)) : cap * 0.8;
  return Math.round((webm ? wanted * 0.8 : wanted) / 1000) * 1000;
}

/** Rough size of the finished file, bytes (to refuse an output that cannot fit in memory). */
export function estimateOutputBytes(duration: number, videoBitrate: number): number {
  return Math.round(((videoBitrate + AUDIO_BITRATE_GUESS) * duration) / 8);
}
