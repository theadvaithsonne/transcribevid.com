import { MAX_BLOCK_SHARE, balancedWrap, MIN_SHRINK, SAFE_SIDE, SAFE_VERTICAL, SIZE_FRACTION, cueAt, fitSize, isRtlText, layoutCaption, wrapText } from './burn-layout';
import { MAX_DURATION_SECONDS, MAX_FILE_BYTES, checkLimits, estimateOutputBytes, targetBitrate } from './burn-limits';
import type { BurnStyle } from './burn-types';

/** Every letter is half as wide as the font is high. */
const measureAt = (px: number) => (s: string) => Array.from(s).length * px * 0.5;
const style = (over: Partial<BurnStyle> = {}): BurnStyle => ({ size: 'medium', position: 'bottom', box: true, ...over });

describe('cueAt', () => {
  const cues = [
    { start: 1, end: 3 },
    { start: 3, end: 5 },
    { start: 8, end: 10 },
  ];
  it('finds the cue that is showing', () => {
    expect(cueAt(cues, 1)).toBe(cues[0]);
    expect(cueAt(cues, 2.99)).toBe(cues[0]);
    expect(cueAt(cues, 4)).toBe(cues[1]);
    expect(cueAt(cues, 9.5)).toBe(cues[2]);
  });
  it('a cue ends at its end time (that moment already belongs to the next)', () => {
    expect(cueAt(cues, 3)).toBe(cues[1]);
    expect(cueAt(cues, 5)).toBeNull();
  });
  it('is empty before the first cue, in a gap and after the last', () => {
    expect(cueAt(cues, 0)).toBeNull();
    expect(cueAt(cues, 6)).toBeNull();
    expect(cueAt(cues, 10)).toBeNull();
    expect(cueAt([], 1)).toBeNull();
  });
  it('still shows a long cue that an overlapping short one started inside', () => {
    const overlapping = [
      { start: 0, end: 10 },
      { start: 2, end: 3 },
    ];
    expect(cueAt(overlapping, 5)).toBe(overlapping[0]);
  });
});

describe('isRtlText', () => {
  it('reads the first letter, as the Unicode rule for a paragraph does', () => {
    expect(isRtlText('مرحبا بكم')).toBe(true);
    expect(isRtlText('שלום עולם')).toBe(true);
    expect(isRtlText('Hello مرحبا')).toBe(false);
    expect(isRtlText('12:30 مرحبا')).toBe(true);
    expect(isRtlText('नमस्ते')).toBe(false);
    expect(isRtlText('')).toBe(false);
  });
});

describe('wrapText', () => {
  const measure = measureAt(10); // 5 px a letter
  it('keeps a short line whole', () => {
    expect(wrapText('Hello world', 200, measure)).toEqual(['Hello world']);
  });
  it('breaks between words and never makes a line wider than the room', () => {
    const lines = wrapText('The quick brown fox jumps over the lazy dog', 100, measure);
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(measure(l)).toBeLessThanOrEqual(100);
    expect(lines.join(' ')).toBe('The quick brown fox jumps over the lazy dog');
  });
  it('keeps the line breaks the cue already has and drops empty lines', () => {
    expect(wrapText('Line one\nLine two\n\n', 400, measure)).toEqual(['Line one', 'Line two']);
    expect(wrapText('a\r\nb', 400, measure)).toEqual(['a', 'b']);
  });
  it('cuts a word that is wider than a whole line', () => {
    const lines = wrapText('https://example.com/a-very-long-address-with-no-spaces', 60, measure);
    expect(lines.length).toBeGreaterThan(2);
    for (const l of lines) expect(measure(l)).toBeLessThanOrEqual(60);
    expect(lines.join('')).toBe('https://example.com/a-very-long-address-with-no-spaces');
  });
  it('breaks Thai and Chinese, which have no spaces, between words or letters', () => {
    const thai = 'สวัสดีครับ นี่คือการทดสอบคำบรรยายที่ฝังอยู่ในวิดีโอ';
    const lines = wrapText(thai, 120, measure, 'th');
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(measure(l)).toBeLessThanOrEqual(120);
    expect(lines.join('').replace(/\s/g, '')).toBe(thai.replace(/\s/g, ''));
    const zh = wrapText('你好，这是嵌入视频的字幕测试。', 50, measure, 'zh');
    expect(zh.length).toBeGreaterThan(1);
    for (const l of zh) expect(measure(l)).toBeLessThanOrEqual(50);
  });
  it('never splits a letter from its accent or a joined Arabic or Devanagari cluster when it has to cut', () => {
    const lines = wrapText('नमस्ते'.repeat(8), 40, measure, 'hi');
    expect(lines.join('')).toBe('नमस्ते'.repeat(8));
    // a line never begins with a combining sign or a virama
    for (const l of lines) expect(/^[ऀ-ःऺ-ॏ]/.test(l)).toBe(false);
  });
});

describe('balancedWrap', () => {
  const measure = measureAt(10);
  it('gives the same number of lines as the plain wrap, but about equally long', () => {
    const text = 'A short line in a tall picture with some more words after it';
    const plain = wrapText(text, 140, measure);
    const balanced = balancedWrap(text, 140, measure);
    expect(balanced.length).toBe(plain.length);
    expect(balanced.join(' ')).toBe(text);
    const spread = (ls: string[]) => Math.max(...ls.map(measure)) - Math.min(...ls.map(measure));
    expect(spread(balanced)).toBeLessThanOrEqual(spread(plain));
    for (const l of balanced) expect(measure(l)).toBeLessThanOrEqual(140);
  });
  it('leaves one line alone and never makes a line wider than the room', () => {
    expect(balancedWrap('Short', 200, measure)).toEqual(['Short']);
    for (const l of balancedWrap('word '.repeat(30).trim(), 90, measure)) expect(measure(l)).toBeLessThanOrEqual(90);
  });
});

describe('layoutCaption', () => {
  const W = 1280;
  const H = 720;
  const text = 'Hello, this is a test caption in English that is long enough to need a second line on a narrow picture.';

  it('keeps every line and its box inside the safe margins', () => {
    for (const [w, h] of [
      [1280, 720],
      [1080, 1920],
      [320, 568],
      [1920, 1080],
    ]) {
      const l = layoutCaption(text, w, h, style(), measureAt);
      for (const line of l.lines) {
        const half = line.width / 2 + l.padX;
        expect(line.cx - half).toBeGreaterThanOrEqual(w * SAFE_SIDE - 1);
        expect(line.cx + half).toBeLessThanOrEqual(w * (1 - SAFE_SIDE) + 1);
      }
      expect(l.top).toBeGreaterThanOrEqual(0);
      expect(l.top + l.height).toBeLessThanOrEqual(h);
    }
  });

  it('puts the block at the bottom, the middle or the top', () => {
    const bottom = layoutCaption('Hi there', W, H, style({ position: 'bottom' }), measureAt);
    const middle = layoutCaption('Hi there', W, H, style({ position: 'middle' }), measureAt);
    const top = layoutCaption('Hi there', W, H, style({ position: 'top' }), measureAt);
    expect(top.top).toBeCloseTo(H * SAFE_VERTICAL, 5);
    expect(middle.top + middle.height / 2).toBeCloseTo(H / 2, 5);
    expect(bottom.top + bottom.height).toBeCloseTo(H - H * SAFE_VERTICAL, 5);
    expect(top.top).toBeLessThan(middle.top);
    expect(middle.top).toBeLessThan(bottom.top);
  });

  it('small, medium and large letters follow the shorter side of the picture', () => {
    const px = (size: BurnStyle['size'], w: number, h: number) => layoutCaption('Hi', w, h, style({ size }), measureAt).fontPx;
    expect(px('small', W, H)).toBe(Math.round(720 * SIZE_FRACTION.small));
    expect(px('small', W, H)).toBeLessThan(px('medium', W, H));
    expect(px('medium', W, H)).toBeLessThan(px('large', W, H));
    // a portrait clip gets the same letters as the landscape one of the same width
    expect(px('medium', 1080, 1920)).toBe(px('medium', 1920, 1080));
  });

  it('shrinks the letters, but not below 60 %, when a cue would fill too much of a small picture', () => {
    const long = 'word '.repeat(60).trim();
    const base = Math.round(320 * SIZE_FRACTION.large);
    const l = layoutCaption(long, 320, 320, style({ size: 'large' }), measureAt);
    expect(l.fontPx).toBeLessThan(base);
    expect(l.fontPx).toBeGreaterThanOrEqual(Math.floor(base * MIN_SHRINK));
    // and a normal cue is left alone
    expect(layoutCaption('Short', 320, 320, style({ size: 'large' }), measureAt).fontPx).toBe(base);
    // when it does fit after shrinking it stays within the share of the picture
    const fits = layoutCaption('word '.repeat(12).trim(), 1280, 720, style(), measureAt);
    expect(fits.height).toBeLessThanOrEqual(720 * MAX_BLOCK_SHARE);
  });

  it('knows the direction and keeps the cue line breaks', () => {
    expect(layoutCaption('مرحبا بكم', W, H, style(), measureAt).rtl).toBe(true);
    const two = layoutCaption('Line one of a cue\nLine two after a real line break', W, H, style(), measureAt);
    expect(two.lines.map((l) => l.text)).toEqual(['Line one of a cue', 'Line two after a real line break']);
    expect(two.rtl).toBe(false);
  });

  it('keeps the lines a cue already has while they fit, and sets the cue as one balanced paragraph when one has to be wrapped again', () => {
    const fits = layoutCaption('First line here\nSecond line here', W, H, style(), measureAt);
    expect(fits.lines.map((l) => l.text)).toEqual(['First line here', 'Second line here']);
    // a narrow picture: the same cue no longer keeps its break and its leftovers
    const narrow = layoutCaption('This second line is long enough that\nit has to wrap inside the picture.', 270, 480, style(), measureAt);
    expect(narrow.lines.length).toBeGreaterThan(2);
    expect(narrow.lines.map((l) => l.text).join(' ')).toBe('This second line is long enough that it has to wrap inside the picture.');
    // one source line that has to wrap does not leave a lone word on the last line
    const one = layoutCaption('A short line in a tall picture.', 270, 480, style({ size: 'large' }), measureAt);
    expect(one.lines.length).toBeGreaterThan(1);
    expect(one.lines.at(-1)!.text.split(' ').length).toBeGreaterThan(1);
  });

  it('puts the lines under each other, each centred on the picture', () => {
    const l = layoutCaption('one\ntwo\nthree', W, H, style({ position: 'top' }), measureAt);
    expect(l.lines).toHaveLength(3);
    expect(l.lines.map((x) => x.cx)).toEqual([W / 2, W / 2, W / 2]);
    expect(l.lines[1].cy - l.lines[0].cy).toBeCloseTo(l.boxHeight, 5);
    expect(l.lines[2].cy - l.lines[1].cy).toBeCloseTo(l.boxHeight, 5);
  });

  it('returns no lines for an empty cue', () => {
    expect(layoutCaption('  \n ', W, H, style(), measureAt).lines).toEqual([]);
  });
});

describe('fitSize', () => {
  it('leaves a picture that fits as it is (made even)', () => {
    expect(fitSize(1280, 720)).toEqual({ width: 1280, height: 720, scaled: false });
    expect(fitSize(1080, 1920)).toEqual({ width: 1080, height: 1920, scaled: false });
    expect(fitSize(853, 480)).toEqual({ width: 854, height: 480, scaled: false });
  });
  it('scales a bigger one down to fit 1920x1080, keeping its shape, in either direction', () => {
    expect(fitSize(3840, 2160)).toEqual({ width: 1920, height: 1080, scaled: true });
    expect(fitSize(2160, 3840)).toEqual({ width: 1080, height: 1920, scaled: true });
    const odd = fitSize(2560, 1080);
    expect(odd.scaled).toBe(true);
    expect(odd.width).toBeLessThanOrEqual(1920);
    expect(odd.width % 2).toBe(0);
    expect(odd.height % 2).toBe(0);
    expect(odd.width / odd.height).toBeCloseTo(2560 / 1080, 1);
  });
});

describe('limits', () => {
  it('names the first limit a video is over', () => {
    expect(checkLimits(60, 10_000_000)).toBeNull();
    expect(checkLimits(MAX_DURATION_SECONDS, 1)).toBeNull();
    expect(checkLimits(MAX_DURATION_SECONDS + 1, 1)).toBe('too_long');
    expect(checkLimits(10, MAX_FILE_BYTES + 1)).toBe('too_big');
    expect(checkLimits(MAX_DURATION_SECONDS + 1, MAX_FILE_BYTES + 1)).toBe('too_big');
  });
  it('asks for a bitrate that keeps letters crisp and is never above what the source had by much', () => {
    const rich = targetBitrate(1920, 1080, 30, 17_000_000);
    const poor = targetBitrate(1920, 1080, 30, 1_000_000);
    const unknown = targetBitrate(1920, 1080, 30, null);
    expect(rich).toBeLessThanOrEqual(Math.round(1920 * 1080 * 30 * 0.1) + 1000);
    expect(poor).toBeGreaterThanOrEqual(Math.round(1920 * 1080 * 30 * 0.05) - 1000);
    expect(poor).toBeLessThan(rich);
    expect(unknown).toBeGreaterThan(poor);
    expect(targetBitrate(1920, 1080, 30, 17_000_000, true)).toBeLessThan(rich);
    // a very high frame rate does not ask for an enormous bitrate
    expect(targetBitrate(1920, 1080, 240, null)).toBe(targetBitrate(1920, 1080, 60, null));
  });
  it('estimates the size of the file from the length', () => {
    expect(estimateOutputBytes(60, 4_000_000)).toBe(Math.round(((4_000_000 + 128_000) * 60) / 8));
  });
});
