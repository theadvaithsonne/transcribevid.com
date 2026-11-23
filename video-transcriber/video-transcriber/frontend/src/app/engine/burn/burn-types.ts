/**
 * Burning subtitles into a video, in the visitor's browser (docs/in-browser/spike/burn-subtitles.md).
 * Types shared by the page, the worker and the drawing code. No imports: this file is loaded by every part.
 */

export type BurnSize = 'small' | 'medium' | 'large';
export type BurnPosition = 'bottom' | 'middle' | 'top';

export interface BurnStyle {
  size: BurnSize;
  position: BurnPosition;
  /** a dark box behind each line (on), or a dark outline round the letters (off) */
  box: boolean;
}

export const DEFAULT_BURN_STYLE: BurnStyle = { size: 'medium', position: 'bottom', box: true };

/** One subtitle: shown from `start` to `end` (seconds). Line breaks (`\n`) in `text` are kept. */
export interface BurnCue {
  start: number;
  end: number;
  text: string;
}

/** What the page needs to know about a video before it offers to burn into it. */
export interface BurnFacts {
  /** seconds */
  duration: number;
  /** the picture as it is shown (rotation applied) */
  width: number;
  height: number;
  fps: number | null;
  /** mediabunny codec names ('avc', 'hevc', 'vp9' ...) */
  videoCodec: string | null;
  audioCodec: string | null;
  hasAudio: boolean;
  /** bits per second of the video track when the file says it */
  videoBitrate: number | null;
  /** the size of the burned video (the source's own, or scaled down to fit 1920x1080) */
  outWidth: number;
  outHeight: number;
  /** the output the browser can make for this video, null when it can make none */
  output: BurnOutput | null;
  /** the first reason this video cannot be burned, null when it can */
  problem: BurnProblem | null;
  /** the container the file is in ('MP4', 'WebM' ...) */
  container: string;
}

export interface BurnOutput {
  kind: 'mp4' | 'webm';
  ext: 'mp4' | 'webm';
  mime: string;
}

/**
 * Why a video cannot be burned. The page turns each into a plain sentence in the visitor's language; the code is also what
 * the worker reports.
 */
export type BurnProblem =
  | 'no_video' // the file has no picture (an audio file)
  | 'unreadable' // not a media file this browser can open
  | 'too_long'
  | 'too_big'
  | 'cannot_decode' // the picture's codec cannot be decoded here (some HEVC / ProRes)
  | 'cannot_encode' // this browser can write neither H.264 nor VP9 / VP8 video
  | 'no_audio_copy' // the sound cannot be kept, and a silent video would be a surprise
  | 'out_of_memory' // no disk-backed output and the result would be too large for memory
  | 'cancelled'
  | 'failed';

export class BurnError extends Error {
  constructor(
    readonly code: BurnProblem,
    detail = '',
  ) {
    super(detail ? `${code}: ${detail}` : code);
    this.name = 'BurnError';
  }
}

export interface BurnProgress {
  /** 0 to 1 */
  fraction: number;
  /** seconds of the video done */
  seconds: number;
  /** seconds left, null until there is enough to say */
  etaSeconds: number | null;
}

export interface BurnResult {
  /** a File in the browser's private file system when it allows (not held in memory), else a Blob in memory */
  file: Blob;
  name: string;
  mime: string;
  bytes: number;
}

/** worker protocol */
export type BurnRequest =
  | { id: number; type: 'probe'; file: Blob }
  | { id: number; type: 'frame'; file: Blob; time: number; maxWidth: number }
  | { id: number; type: 'burn'; file: Blob; baseName: string; cues: BurnCue[]; style: BurnStyle; locale: string };

export type BurnResponse =
  | { id: number; type: 'probed'; facts: BurnFacts }
  | { id: number; type: 'framed'; bitmap: ImageBitmap; width: number; height: number }
  | { id: number; type: 'progress'; progress: BurnProgress }
  | { id: number; type: 'done'; result: BurnResult }
  | { id: number; type: 'error'; code: BurnProblem; detail: string };
