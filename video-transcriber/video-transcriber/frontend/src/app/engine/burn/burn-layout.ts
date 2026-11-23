/**
 * Where the subtitle goes on a picture, and how its lines break. Pure functions: the text is measured through a function
 * the caller gives (the canvas of a worker, a fake in a test), so nothing here touches the DOM.
 *
 * The browser's own text engine draws the letters (burn-draw.ts), so Arabic joins, Devanagari conjuncts, Thai and CJK are
 * shaped correctly with no font file. What this file adds is the arrangement: lines that stay inside the picture with a
 * safe margin, the cue's own line breaks kept, and a font that shrinks a little when a cue would otherwise fill too much of
 * a small or narrow picture.
 */
import type { BurnCue, BurnPosition, BurnSize, BurnStyle } from './burn-types';

/** Text height as a share of the shorter side of the picture (a portrait 1080x1920 clip gets the same letters as 1920x1080). */
export const SIZE_FRACTION: Record<BurnSize, number> = { small: 0.04, medium: 0.055, large: 0.075 };
/** The box of a line is this many times the letter height. */
export const LINE_HEIGHT = 1.35;
/** Space left empty at each side and at the top / bottom, as a share of the picture. */
export const SAFE_SIDE = 0.06;
export const SAFE_VERTICAL = 0.05;
/** A cue never takes more than this share of the picture's height; the letters shrink instead (down to 60 %). */
export const MAX_BLOCK_SHARE = 0.45;
export const MIN_SHRINK = 0.6;

/** The cue shown at time `t` (seconds), or null. `cues` are in time order and do not overlap (buildCues makes them so). */
export function cueAt<C extends Pick<BurnCue, 'start' | 'end'>>(cues: readonly C[], t: number): C | null {
  let lo = 0;
  let hi = cues.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (cues[mid].start <= t) {
      found = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  // an overlapping earlier cue that is still showing is not skipped: look one step back when the nearest one has ended
  for (let i = found; i >= 0 && i >= found - 2; i--) if (t < cues[i].end) return cues[i];
  return null;
}

const RTL = /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u;
const LETTER = /\p{L}/u;

/** True when the first letter of the text is written right to left (the Unicode rule for the direction of a paragraph). */
export function isRtlText(text: string): boolean {
  for (const ch of text) {
    if (RTL.test(ch)) return true;
    if (LETTER.test(ch)) return false;
  }
  return false;
}

export type Measure = (text: string) => number;

function segmenter(locale: string | undefined, granularity: 'word' | 'grapheme'): Intl.Segmenter | null {
  if (typeof Intl === 'undefined' || !('Segmenter' in Intl)) return null;
  // a language tag the browser does not know falls back to its own default rules
  for (const tag of locale ? [locale, undefined] : [undefined]) {
    try {
      return new Intl.Segmenter(tag, { granularity });
    } catch {
      // try the next
    }
  }
  return null;
}

/** The pieces a line may break between: words and the spaces after them (Thai and Chinese have no spaces: the browser's dictionary finds the words). */
function pieces(paragraph: string, locale: string | undefined): string[] {
  const seg = segmenter(locale, 'word');
  if (seg) return Array.from(seg.segment(paragraph), (s) => s.segment);
  return paragraph.split(/(\s+)/).filter(Boolean);
}

/** A piece wider than a whole line (a long address, text with no break opportunity) is cut between letters. */
function cutToFit(piece: string, maxWidth: number, measure: Measure, locale: string | undefined): string[] {
  const g = segmenter(locale, 'grapheme');
  const chars = g ? Array.from(g.segment(piece), (s) => s.segment) : Array.from(piece);
  const out: string[] = [];
  let cur = '';
  for (const c of chars) {
    if (cur && measure(cur + c) > maxWidth) {
      out.push(cur);
      cur = c;
    } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * Breaks `text` into lines no wider than `maxWidth`. Line breaks already in the text (`\n`) stay: the subtitle line length
 * the visitor chose made them. Empty lines are dropped.
 */
export function wrapText(text: string, maxWidth: number, measure: Measure, locale?: string): string[] {
  const out: string[] = [];
  for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
    if (!paragraph.trim()) continue;
    let line = '';
    for (const piece of pieces(paragraph.trim(), locale)) {
      if (line && measure((line + piece).trimEnd()) <= maxWidth) {
        line += piece;
        continue;
      }
      if (line) out.push(line.trimEnd());
      line = piece.trimStart(); // a line never starts with a space
      if (line && measure(line.trimEnd()) > maxWidth) {
        const parts = cutToFit(line.trimEnd(), maxWidth, measure, locale);
        out.push(...parts.slice(0, -1));
        line = parts[parts.length - 1] ?? '';
      }
    }
    if (line.trim()) out.push(line.trimEnd());
  }
  return out;
}

/**
 * Like wrapText, but when the text needs several lines they are made about equally long (the narrowest width that still gives
 * the same number of lines), so a short last word does not sit alone on a line.
 */
export function balancedWrap(text: string, maxWidth: number, measure: Measure, locale?: string): string[] {
  const greedy = wrapText(text, maxWidth, measure, locale);
  if (greedy.length <= 1) return greedy;
  let lo = 0;
  let hi = maxWidth;
  for (let i = 0; i < 12 && hi - lo > 1; i++) {
    const mid = (lo + hi) / 2;
    if (wrapText(text, mid, measure, locale).length <= greedy.length) hi = mid;
    else lo = mid;
  }
  return wrapText(text, hi, measure, locale);
}

export interface CaptionLine {
  text: string;
  /** the measured width of the letters */
  width: number;
  /** the middle of the line, across */
  cx: number;
  /** the middle of the line's box, down */
  cy: number;
}

export interface CaptionLayout {
  fontPx: number;
  rtl: boolean;
  lines: CaptionLine[];
  /** the line's box: height, and the room added at each side of the letters */
  boxHeight: number;
  padX: number;
  /** the whole block, from its top edge */
  top: number;
  height: number;
}

/**
 * Lays out one cue on a picture of `width` x `height`. `measureAt(px)` returns a function that measures text in the caption
 * font at that size (it sets the font and measures); it is called again with a smaller size when the cue would take too much
 * of the picture.
 */
export function layoutCaption(
  text: string,
  width: number,
  height: number,
  style: BurnStyle,
  measureAt: (fontPx: number) => Measure,
  locale?: string,
): CaptionLayout {
  const base = Math.max(10, Math.round(Math.min(width, height) * SIZE_FRACTION[style.size]));
  const side = Math.max(8, width * SAFE_SIDE);
  const vertical = Math.max(8, height * SAFE_VERTICAL);
  const rtl = isRtlText(text);
  const sourceLines = text.split(/\r?\n/).filter((l) => l.trim()).length;
  let fontPx = base;
  let lines: string[] = [];
  let measure = measureAt(fontPx);
  for (let tries = 0; tries < 12; tries++) {
    measure = measureAt(fontPx);
    const padX = fontPx * 0.45;
    const room = Math.max(fontPx, width - 2 * side - 2 * padX);
    lines = wrapText(text, room, measure, locale);
    // A cue's own line breaks are kept while every one of its lines fits. When one has to be wrapped again (a narrow picture, big
    // letters) the cue is set as one paragraph with evenly long lines instead, not as a long line and a leftover.
    if (lines.length > sourceLines) lines = balancedWrap(text.replace(/\s*\r?\n\s*/g, ' ').trim(), room, measure, locale);
    const block = lines.length * fontPx * LINE_HEIGHT;
    if (block <= height * MAX_BLOCK_SHARE || fontPx <= base * MIN_SHRINK) break;
    fontPx = Math.max(Math.floor(base * MIN_SHRINK), Math.floor(fontPx * 0.92));
  }
  const boxHeight = fontPx * LINE_HEIGHT;
  const blockHeight = lines.length * boxHeight;
  const top = positionTop(style.position, height, blockHeight, vertical);
  return {
    fontPx,
    rtl,
    boxHeight,
    padX: fontPx * 0.45,
    top,
    height: blockHeight,
    lines: lines.map((l, i) => ({ text: l, width: measure(l), cx: width / 2, cy: top + boxHeight * (i + 0.5) })),
  };
}

function positionTop(position: BurnPosition, height: number, block: number, vertical: number): number {
  if (position === 'top') return vertical;
  if (position === 'middle') return Math.max(vertical, (height - block) / 2);
  return Math.max(vertical, height - vertical - block);
}

/** The picture size the burned video gets: the source's own, scaled down to fit 1920x1080 (or 1080x1920), even numbers. */
export function fitSize(width: number, height: number, maxLong = 1920, maxShort = 1080): { width: number; height: number; scaled: boolean } {
  const even = (n: number) => Math.max(2, Math.round(n / 2) * 2);
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  const k = Math.min(1, maxLong / long, maxShort / short);
  if (k >= 1) return { width: even(width), height: even(height), scaled: false };
  return { width: even(width * k), height: even(height * k), scaled: true };
}
