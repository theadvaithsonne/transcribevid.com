/**
 * Tidy text: two optional clean-ups of a finished transcript, in the visitor's browser. Neither one changes what is
 * saved: the page shows the tidy copy and the downloads are made from it, the stored lines stay as they are.
 *
 *  1. Filler sounds ("um", "uh", "er", "hmm") are removed, for the languages that have a list below. Only sounds that
 *     cannot be a real word of that language are listed. A text in any other language is never touched.
 *  2. Short timestamped lines are joined into readable paragraphs: a new paragraph after a pause of 1.5 seconds, or
 *     after about five sentences (never in the middle of a sentence). Thai, Chinese and Japanese are written without
 *     a dependable sentence mark, so there only the pause starts a paragraph.
 *
 * Pure functions (no Angular, no I/O). Used by the transcript page (what is shown), by the job page (the downloads and
 * Copy text) and, through `isParagraphSegment`, by `paragraphs()` in formats.ts. Notes: README.md, "Tidy text".
 */
import { computeStats, type StatsSegment } from '../post/stats';

export interface TidyWord {
  word: string;
}

/** What the clean-ups read and write; a stored `Segment` and an export segment both satisfy it. */
export interface TidySegment {
  id?: number;
  start: number;
  end: number;
  text: string;
  words?: readonly TidyWord[] | null;
  confidence?: number | null;
  edited?: boolean;
}

export interface TidyOptions {
  /** remove filler sounds */
  fillers: boolean;
  /** join the short lines into paragraphs */
  paragraphs: boolean;
  /** the language the text is written in (primary subtag, e.g. 'en'); null when unknown */
  language: string | null;
  /** results per stored line, so an unchanged transcript is not cleaned again; only valid for one language */
  cache?: WeakMap<object, object | null>;
}

export interface TidyResult<S> {
  segments: S[];
  /**
   * The stored lines behind each shown paragraph (same index). Null when paragraphs are off: every shown line is then one
   * stored line (cleaned, or the same object) and has its id.
   */
  sources: readonly (readonly S[])[] | null;
}

/** a pause between lines of at least this many seconds starts a new paragraph */
export const PARAGRAPH_PAUSE_SECONDS = 1.5;
/** a paragraph may hold this many sentences, then it ends at the next line break that is also a sentence end */
export const PARAGRAPH_SENTENCES = 5;
/** languages whose paragraphs are split by the pause only (no sentence mark can be relied on) */
export const PAUSE_ONLY_LANGUAGES: ReadonlySet<string> = new Set(['th', 'zh', 'yue', 'ja', 'lo', 'km']);

// ---------------------------------------------------------------------------------------------------------------
// languages

/** The primary language subtag, lower case ('pt-BR' -> 'pt'); '' when there is none. */
export function primaryLanguage(language: string | null | undefined): string {
  return (language ?? '').trim().toLowerCase().split(/[-_]/)[0];
}

/**
 * The language a job's text is written in: English after a translation to English, else the transcript's language.
 * null when unknown.
 */
export function tidyLanguage(job: { language?: string | null; options?: unknown }): string | null {
  const task = (job.options as { task?: unknown } | null | undefined)?.task;
  if (task === 'translate') return 'en';
  return primaryLanguage(job.language) || null;
}

interface FillerList {
  /** the sounds, as a regular expression source (case-insensitive), each matched as a whole word */
  sounds: string;
  /**
   * A sound that is an answer when it is all a line says ("Hmm.", "Hum?"): such a line is kept as it is. In the middle
   * of a sentence the same sound is a filler and is removed.
   */
  answer?: string;
  /** True when this one match must stay (`before` and `after` are the text on each side of it). */
  keep?: (sound: string, before: string, after: string) => boolean;
}

const ALL_CAPS = (s: string) => s.length >= 2 && s === s.toUpperCase();

/**
 * One list per language. Every entry is a sound that is not a word of its language, written the way Whisper writes it
 * (the letters may repeat: "ummm", "euhh"). A language without a list is left alone. Nothing here is guessed for
 * other languages: add a language only when its sounds are known.
 *
 *  - en  um, uh, uhm, erm, er, hm / hmm. Kept: all capitals ("ER", "UM": an acronym), a capitalised "Er" with no comma
 *        after it (a name, the element), "uh huh", "uh oh", "um hum", "mm hmm" (answers).
 *  - de  äh, ähm, öhm, ehm, hm
 *  - fr  euh, heu, hum, hm
 *  - es  eh, em, hm. Kept: "¿Eh?" and "¡Eh!" (a call or a question tag)
 *  - pt  hum, hm, ãh
 *  - it  ehm, ehh, uhm, hm
 */
const LISTS: Record<string, FillerList> = {
  en: {
    sounds: 'um+|uh+|uhm+|erm+|er|hm+',
    answer: 'hm+',
    keep: (sound, before, after) => {
      if (ALL_CAPS(sound)) return true;
      const lower = sound.toLowerCase();
      if (lower === 'er' && sound[0] === 'E' && !/^\s*(?:,|…|\.\.\.|—|–)/.test(after)) return true;
      if ((lower.startsWith('uh') || lower.startsWith('um')) && /^[ \t]+(?:huh|hum|hmm|oh)(?![\p{L}])/iu.test(after)) return true;
      if (/^hm+$/.test(lower) && /(?:^|\s)(?:m{1,3}|um|uh)[ \t]+$/i.test(before)) return true;
      return false;
    },
  },
  de: { sounds: 'äh+|ähm+|öhm+|ehm+|hm+', answer: 'hm+' },
  fr: { sounds: 'euh+|heu|hum+|hm+', answer: 'hum+|hm+' },
  es: {
    sounds: 'eh+|em+|hm+',
    answer: 'hm+',
    keep: (sound, before, after) => /^eh+$/i.test(sound) && (/^[?!]/.test(after) || /[¿¡]\s*$/.test(before)),
  },
  pt: { sounds: 'hum+|hm+|ãh+', answer: 'hum+|hm+' },
  it: { sounds: 'ehm+|ehh+|uhm+|hm+', answer: 'hm+' },
};

/** The languages that have a list (the page says so when the transcript's language is not one of them). */
export const FILLER_LANGUAGES: readonly string[] = Object.keys(LISTS);

/** True when filler sounds are removed for this language. */
export function hasFillerList(language: string | null | undefined): boolean {
  return primaryLanguage(language) in LISTS;
}

interface Compiled {
  /** group 1: the character(s) before the sound, group 2: the sound */
  re: RegExp;
  answer: RegExp | null;
  keep?: FillerList['keep'];
}

const WORD_CHAR = '\\p{L}\\p{N}\\p{M}_';
const HYPHENS = '\\-\\u2010\\u2011';
const compiled = new Map<string, Compiled>();

function compile(code: string): Compiled | null {
  const list = (LISTS as Record<string, FillerList | undefined>)[code];
  if (!list) return null;
  let c = compiled.get(code);
  if (!c) {
    // A sound is a whole word: not inside a longer word, not joined by a hyphen ("uh-huh", "mm-hm") and not part of a
    // contraction. An apostrophe in front is allowed only as an opening quote. No look-behind (older Safari).
    const before = `(^|[^${WORD_CHAR}'’‘${HYPHENS}]|(?:^|[^${WORD_CHAR}])['’‘])`;
    const after = `(?![${WORD_CHAR}${HYPHENS}]|['’][\\p{L}])`;
    const closers = `[\\s.!?…,;:"“”‘’')\\]»—–${HYPHENS}]*`;
    c = {
      re: new RegExp(`${before}(${list.sounds})${after}`, 'giu'),
      answer: list.answer
        ? new RegExp(`^[\\s"“‘'(\\[«¿¡]*(?:(?:${list.answer})${closers})+$`, 'iu')
        : null,
      keep: list.keep,
    };
    compiled.set(code, c);
  }
  return c;
}

// ---------------------------------------------------------------------------------------------------------------
// removing the sounds from one line

const WS = /\s/;
const isWs = (c: string) => WS.test(c);
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
/** marks that can only open a quotation or a bracket */
const OPENERS = '“‘(«[¿¡';
/** marks that close one */
const CLOSERS = '"\'”’»)]';
const SEPARATORS = ',;:—–';
/** a comma or dash before a removed sound that ends its sentence goes with it */
const LEADING_SEPARATORS = ',;—–';

/** The characters of a line that are removed, and the letters that change case. Positions are in the line's text. */
interface Plan {
  del: Uint8Array;
  rep: Map<number, string>;
}

function buildPlan(text: string, list: Compiled): Plan | null {
  const n = text.length;
  const del = new Uint8Array(n);
  const caps: number[] = [];
  let changed = false;

  const remove = (from: number, to: number) => {
    for (let i = Math.max(0, from); i < Math.min(n, to); i++) del[i] = 1;
    changed = true;
  };
  const wsAfter = (from: number) => {
    let i = from;
    while (i < n && isWs(text[i])) i++;
    return i - from;
  };
  /** the closest character before `i` that is still there, is not a space and does not just open a quote or bracket */
  const prevSignificant = (i: number): number => {
    let j = i - 1;
    for (;;) {
      while (j >= 0 && (del[j] || isWs(text[j]))) j--;
      if (j < 0) return -1;
      const c = text[j];
      if (OPENERS.includes(c)) {
        j--;
        continue;
      }
      if (c === '"' || c === "'") {
        let k = j - 1;
        while (k >= 0 && del[k]) k--;
        if (k < 0 || isWs(text[k])) {
          j--; // an opening quote
          continue;
        }
      }
      return j;
    }
  };
  const isEllipsisAt = (j: number) => text[j] === '…' || (text[j] === '.' && j > 0 && text[j - 1] === '.');
  const endsSentenceAt = (j: number) => {
    let k = j;
    while (k >= 0 && (del[k] || CLOSERS.includes(text[k]))) k--;
    return k >= 0 && '.!?。！？'.includes(text[k]) && !isEllipsisAt(k);
  };
  const isSeparatorAt = (j: number) => SEPARATORS.includes(text[j]) || isEllipsisAt(j);

  list.re.lastIndex = 0;
  for (let m = list.re.exec(text); m; m = list.re.exec(text)) {
    const start = m.index + m[1].length;
    const sound = m[2];
    const end = start + sound.length;
    const tail = text.slice(end);
    if (list.keep?.(sound, text.slice(0, start), tail)) continue;

    const pj = prevSignificant(start);
    const atStart = pj < 0;
    const afterEnd = !atStart && endsSentenceAt(pj);
    const sentenceStart = atStart || afterEnd;
    const afterSeparator = !atStart && isSeparatorAt(pj);
    const ellipsis = /^[ \t  ]*(?:\.{2,}|…)/.exec(tail);
    const endMark = ellipsis ? null : /^[ \t  ]*[.!?。！？]+['")\]”’»]*(?=\s|$)/.exec(tail);
    const separator = ellipsis ?? /^[ \t  ]*(?:,|;|—|–)/.exec(tail);

    if (endMark) {
      const stop = end + endMark[0].length;
      if (sentenceStart) {
        remove(start, stop + wsAfter(stop)); // the sound was a whole sentence ("Um.")
      } else {
        // "... going to, um." -> "... going to.": the space and a comma or dash before the sound go with it
        let from = start;
        while (from > 0 && (del[from - 1] || isWs(text[from - 1]))) from--;
        if (from > 0 && LEADING_SEPARATORS.includes(text[from - 1])) {
          from--;
          while (from > 0 && (del[from - 1] || isWs(text[from - 1]))) from--;
        }
        remove(from, end);
        // "Well... um." would end in four dots: the mark goes too when it only repeats a dot
        if (afterSeparator && isEllipsisAt(pj) && /^[ \t]*\.+$/.test(endMark[0].replace(/['")\]”’»]+$/, ''))) remove(end, stop);
      }
    } else {
      // a comma, dash or ellipsis right after the sound goes with it at the start of a sentence or after another one
      const eat = (sentenceStart || afterSeparator) && separator ? separator[0].length : 0;
      if (sentenceStart) {
        const stop = end + eat;
        remove(start, stop + wsAfter(stop));
        if (sound[0] !== sound[0].toLowerCase() || afterEnd) caps.push(stop);
      } else {
        let from = start;
        while (from > 0 && (del[from - 1] || isWs(text[from - 1]))) from--;
        remove(from, end + eat);
      }
    }
  }
  if (!changed) return null;

  // the word after a sound removed from the start of a sentence starts the sentence now: it gets a capital letter
  const rep = new Map<number, string>();
  for (const from of caps) {
    let k = from;
    while (k < n && (del[k] || isWs(text[k]))) k++;
    if (k >= n) continue;
    let e = k;
    while (e < n && !del[e] && /[\p{L}'’]/u.test(text[e])) e++;
    const word = text.slice(k, e);
    if (!word || word !== word.toLowerCase() || word === word.toUpperCase()) continue; // "iPhone", "eBay", digits: left alone
    const up = text[k].toUpperCase();
    if (up.length === 1 && text[k].length === 1 && up !== text[k]) rep.set(k, up);
  }

  // no space is left at either end
  let a = 0;
  while (a < n && (del[a] || isWs(text[a]))) a++;
  let b = n - 1;
  while (b >= 0 && (del[b] || isWs(text[b]))) b--;
  for (let i = 0; i < n; i++) if (i < a || i > b) del[i] = 1;
  return { del, rep };
}

function applyPlan(text: string, plan: Plan): string {
  let out = '';
  for (let i = 0; i < text.length; i++) if (!plan.del[i]) out += plan.rep.get(i) ?? text[i];
  return out;
}

/**
 * The words of a cleaned line: the same removals, made on the words, so the timing (and the "unsure" marks) of every
 * remaining word stay. Null when the words do not add up to the text (then the line has no word timing).
 */
function applyToWords<W extends TidyWord>(words: readonly W[], text: string, plan: Plan): W[] | null {
  const joined = words.map((w) => w.word).join('');
  if (joined.trim() !== text) return null;
  const n = text.length;
  let pos = -(joined.length - joined.trimStart().length);
  const out: W[] = [];
  let carry = ''; // the space of a word that is gone but stays in the text goes to the next word
  for (const w of words) {
    let s = carry;
    carry = '';
    for (let i = 0; i < w.word.length; i++) {
      const t = pos + i;
      if (t < 0 || t >= n) s += w.word[i];
      else if (!plan.del[t]) s += plan.rep.get(t) ?? w.word[i];
    }
    pos += w.word.length;
    if (s.trim() === '') {
      carry = s; // the word is gone
      continue;
    }
    out.push(s === w.word ? w : { ...w, word: s });
  }
  return out;
}

/**
 * Removes the filler sounds of one language from a text. Returns the text unchanged when there is nothing to remove,
 * a line that is only a hesitation ("Hmm." alone is an answer and stays) or has no list.
 */
export function removeFillers(text: string, language: string | null | undefined): string {
  const list = compile(primaryLanguage(language));
  if (!list || (list.answer && list.answer.test(text))) return text;
  const plan = buildPlan(text, list);
  return plan ? applyPlan(text, plan) : text;
}

/**
 * One line cleaned: the same object when nothing changed, null when nothing but sounds were in it (the line, and its
 * time, are dropped), else a copy with the new text and the words that are left.
 */
function cleanLine<S extends TidySegment>(seg: S, list: Compiled): S | null {
  const text = seg.text;
  if (list.answer && list.answer.test(text)) return seg;
  const plan = buildPlan(text, list);
  if (!plan) return seg;
  const next = applyPlan(text, plan);
  if (!LETTER_OR_DIGIT.test(next)) return null;
  const out = { ...seg, text: next } as S;
  if (seg.words !== undefined) {
    (out as { words?: readonly TidyWord[] | null }).words = seg.words?.length ? applyToWords(seg.words, text, plan) : seg.words;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// paragraphs

/** the paragraph segments made here: a paragraph is a unit, `paragraphs()` in formats.ts never joins two of them */
const PARAGRAPHS = new WeakSet<object>();
export function isParagraphSegment(seg: object): boolean {
  return PARAGRAPHS.has(seg);
}

const SENTENCE_MARKS = /(?:[.!?…؟۔।॥]+['")\]”’»]*(?=\s|$)|[。！？]+)/gu;
const ENDS_SENTENCE = /[.!?…。！？؟۔।॥]+['")\]”’»]*$/u;
/** no space belongs between a line that ends or a line that starts with one of these (Chinese, Japanese) */
const UNSPACED = /[　-〿぀-ヿ㐀-䶿一-鿿＀-￯]/u;

function countSentences(text: string): number {
  return text.match(SENTENCE_MARKS)?.length ?? 0;
}

/** whether a space goes between the end of `a` and the start of `b` */
const spaced = (a: string, b: string) => !!a && !!b && !UNSPACED.test(a[a.length - 1]) && !UNSPACED.test(b[0]);
const joinText = (a: string, b: string) => (spaced(a, b) ? `${a} ${b}` : a + b);

function mergeLines<S extends TidySegment>(lines: readonly S[]): S {
  const first = lines[0];
  let text = '';
  for (const l of lines) text = joinText(text, l.text.trim());
  let words: TidyWord[] | null = null;
  if (lines.every((l) => l.words?.length && l.words.map((w) => w.word).join('').trim() === l.text.trim())) {
    words = [];
    let prev = '';
    for (const l of lines) {
      const ws = l.words as readonly TidyWord[];
      if (words.length) {
        const sep = spaced(prev, l.text.trim()) ? ' ' : '';
        words.push({ ...ws[0], word: sep + ws[0].word.replace(/^\s+/, '') }, ...ws.slice(1));
      } else {
        words.push(...ws);
      }
      prev = l.text.trim();
    }
  }
  const confs = lines.map((l) => l.confidence).filter((c): c is number => typeof c === 'number');
  const out = { ...first, end: lines[lines.length - 1].end, text } as S;
  if (first.words !== undefined || words) (out as { words?: readonly TidyWord[] | null }).words = words;
  if (confs.length) out.confidence = Math.min(...confs);
  if (lines.some((l) => l.edited)) out.edited = true;
  PARAGRAPHS.add(out);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// the whole transcript

/**
 * The tidy copy of a transcript (lines in time order). With no option on, the very same array comes back. The pause
 * that decides a new paragraph is measured over the stored lines, so dropping a line that was only "um" does not make
 * a break where the speaker never stopped.
 */
export function tidy<S extends TidySegment>(segments: readonly S[], options: TidyOptions): TidyResult<S> {
  const list = options.fillers ? compile(primaryLanguage(options.language)) : null;
  if (!list && !options.paragraphs) return { segments: segments as S[], sources: null };

  const lines: S[] = [];
  const stored: S[] = [];
  const gaps: number[] = [];
  let widest = 0;
  for (let i = 0; i < segments.length; i++) {
    const raw = segments[i];
    if (i > 0) widest = Math.max(widest, raw.start - segments[i - 1].end);
    let line: S | null = raw;
    if (list) {
      const cache = options.cache;
      const hit = cache?.get(raw);
      if (hit !== undefined) line = hit as S | null;
      else {
        line = cleanLine(raw, list);
        cache?.set(raw, line);
      }
    }
    if (!line) continue;
    lines.push(line);
    stored.push(raw);
    gaps.push(lines.length === 1 ? 0 : widest);
    widest = 0;
  }
  if (!options.paragraphs) {
    return { segments: lines, sources: null };
  }

  const sentences = !PAUSE_ONLY_LANGUAGES.has(primaryLanguage(options.language));
  const out: S[] = [];
  const sources: S[][] = [];
  let cur: S[] = [];
  let curStored: S[] = [];
  let count = 0;
  const close = () => {
    if (!cur.length) return;
    out.push(mergeLines(cur));
    sources.push(curStored);
    cur = [];
    curStored = [];
    count = 0;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (cur.length) {
      const pause = gaps[i] >= PARAGRAPH_PAUSE_SECONDS - 1e-9;
      const enough = sentences && count >= PARAGRAPH_SENTENCES && ENDS_SENTENCE.test(cur[cur.length - 1].text.trim());
      if (pause || enough) close();
    }
    cur.push(line);
    curStored.push(stored[i]);
    if (sentences) count += countSentences(line.text);
  }
  close();
  return { segments: out, sources };
}

/** The job fields the clean-ups read (a stored Job and an export job both satisfy it). */
export interface TidyJob {
  language?: string | null;
  options?: unknown;
  stats?: object | null;
  segments: readonly TidySegment[];
}

/**
 * A copy of a job whose lines are the tidy ones, for the downloads. Its `stats` are worked out again from the tidy
 * lines, so the word count of a document matches the words in it. `language` of the options is ignored: the language
 * comes from the job.
 */
export function tidyJob<J extends TidyJob>(job: J, options: { fillers: boolean; paragraphs: boolean }): J {
  if (!options.fillers && !options.paragraphs) return job;
  const { segments } = tidy(job.segments, { ...options, language: tidyLanguage(job) });
  const stats = job.stats && Object.keys(job.stats).length ? computeStats(segments as unknown as StatsSegment[]) : job.stats;
  return { ...job, segments, stats } as J;
}
