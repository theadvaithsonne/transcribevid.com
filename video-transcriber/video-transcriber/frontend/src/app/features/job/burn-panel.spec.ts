import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Segment } from '../../core/models';
import { ToastService } from '../../core/toast.service';
import type { BurnClient, BurnRun } from '../../engine/burn/burn-client';
import { BurnError, BurnFacts, BurnProgress, BurnResult } from '../../engine/burn/burn-types';
import { buildCues } from '../../engine/export/cues';
import { silentLog } from '../../testing/fakes';
import { BURN_CLIENT, BurnPanel } from './burn-panel';

function seg(id: number, start: number, end: number, text: string, extra: Partial<Segment> = {}): Segment {
  return { id, start, end, text, words: null, confidence: 0.9, ...extra };
}

const SEGMENTS = [
  seg(1, 0, 3, 'Hello there, this is the first line.'),
  seg(2, 4, 7, 'And this is the second one, which is a little longer than the first.'),
  seg(3, 9, 12, 'Edited by the visitor.', { edited: true }),
];

function facts(over: Partial<BurnFacts> = {}): BurnFacts {
  return {
    duration: 35,
    width: 1280,
    height: 720,
    fps: 30,
    videoCodec: 'avc',
    audioCodec: 'aac',
    hasAudio: true,
    videoBitrate: 2_000_000,
    outWidth: 1280,
    outHeight: 720,
    output: { kind: 'mp4', ext: 'mp4', mime: 'video/mp4' },
    problem: null,
    container: 'MP4',
    ...over,
  };
}

/** A burner that does nothing until the test says so. */
class FakeClient {
  probe = vi.fn((_file: Blob) => Promise.resolve(facts()));
  frame = vi.fn((_file: Blob, _time: number, _width: number) => Promise.resolve({ width: 640, height: 360, close: vi.fn() } as unknown as ImageBitmap));
  cancelAll = vi.fn();
  dispose = vi.fn();
  runs: { onProgress: (p: BurnProgress) => void; resolve: (r: BurnResult) => void; reject: (e: Error) => void; cancel: ReturnType<typeof vi.fn>; input: Parameters<BurnClient['burn']>[0] }[] = [];
  burn = vi.fn((input: Parameters<BurnClient['burn']>[0], onProgress: (p: BurnProgress) => void): BurnRun => {
    let resolve!: (r: BurnResult) => void;
    let reject!: (e: Error) => void;
    const promise = new Promise<BurnResult>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    const cancel = vi.fn(() => reject(new BurnError('cancelled')));
    this.runs.push({ onProgress, resolve, reject, cancel, input });
    return { promise, cancel };
  });
}

describe('BurnPanel', () => {
  let fixture: ComponentFixture<BurnPanel>;
  let panel: BurnPanel;
  let client: FakeClient;
  let file: Blob;
  let saved: { name: string; blob: Blob }[];

  const el = () => fixture.nativeElement as HTMLElement;
  const text = () => el().textContent!.replace(/\s+/g, ' ').trim();
  const button = (label: string) => [...el().querySelectorAll('button')].find((b) => b.textContent!.trim() === label) as HTMLButtonElement | undefined;
  const flush = async () => {
    for (let i = 0; i < 6; i++) {
      await Promise.resolve();
      fixture.detectChanges();
      await fixture.whenStable();
    }
  };

  async function open(opts: { loadFile?: () => Promise<Blob | null>; segments?: Segment[]; time?: number; facts?: BurnFacts; probeError?: Error } = {}) {
    client = new FakeClient();
    if (opts.facts) client.probe.mockResolvedValue(opts.facts);
    if (opts.probeError) client.probe.mockRejectedValue(opts.probeError);
    file = new Blob(['video'], { type: 'video/mp4' });
    TestBed.configureTestingModule({
      providers: [silentLog, { provide: BURN_CLIENT, useValue: () => client as unknown as BurnClient }],
    });
    fixture = TestBed.createComponent(BurnPanel);
    panel = fixture.componentInstance;
    fixture.componentRef.setInput('fileName', 'My holiday clip.mp4');
    fixture.componentRef.setInput('loadFile', opts.loadFile ?? (() => Promise.resolve(file)));
    fixture.componentRef.setInput('segments', opts.segments ?? SEGMENTS);
    fixture.componentRef.setInput('language', 'en');
    if (opts.time !== undefined) fixture.componentRef.setInput('time', opts.time);
    fixture.detectChanges();
    await flush();
  }

  /** A 2D context that remembers what was drawn (jsdom has none). */
  let drawn: { op: string; args: unknown[] }[];
  function fakeContext() {
    drawn = [];
    const record = (op: string) => (...args: unknown[]) => void drawn.push({ op, args });
    return {
      save: record('save'),
      restore: record('restore'),
      drawImage: record('drawImage'),
      fillRect: record('fillRect'),
      fillText: record('fillText'),
      strokeText: record('strokeText'),
      measureText: (s: string) => ({ width: Array.from(s).length * 10 }),
      set font(_v: string) {},
      set direction(_v: string) {},
      set textAlign(_v: string) {},
      set textBaseline(_v: string) {},
      set lineJoin(_v: string) {},
      set lineWidth(_v: number) {},
      set fillStyle(_v: string) {},
      set strokeStyle(_v: string) {},
    };
  }

  beforeEach(() => {
    saved = [];
    const ctx = fakeContext();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => ctx as unknown as CanvasRenderingContext2D);
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:burn'), revokeObjectURL: vi.fn() }));
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      saved.push({ name: this.download, blob: null as unknown as Blob });
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('opening', () => {
    it('reads the facts of the video it was given and shows the controls with what the new file will be', async () => {
      await open();
      expect(client.probe).toHaveBeenCalledTimes(1);
      expect(client.probe.mock.calls[0][0]).toBe(file);
      expect(panel.phase()).toBe('ready');
      expect(panel.factsText()).toBe('1280×720 · Length 00:35 · MP4');
      expect(button('Burn the subtitles')).toBeTruthy();
      expect(text()).toContain('the video is not uploaded');
      expect(text()).toContain('Videos up to 15 minutes work');
    });

    it('asks for a preview picture where the first line is spoken (the middle of the cue)', async () => {
      await open();
      expect(client.frame).toHaveBeenCalled();
      const [f, t, w] = client.frame.mock.calls[0];
      expect(f).toBe(file);
      expect(w).toBe(640);
      const first = panel.cues()[0];
      expect(t).toBeCloseTo((first.start + Math.min(first.end, first.start + 4)) / 2, 5);
    });

    it('starts the preview at the line being played', async () => {
      await open({ time: 5 });
      expect(panel.previewCue()?.text).toContain('second one');
      client.frame.mockClear();
      panel.step(1);
      await flush();
      expect(panel.previewCue()?.text).toContain('Edited by the visitor');
      expect(client.frame).toHaveBeenCalledTimes(1);
    });

    it('steps through the lines and comes round at the ends', async () => {
      await open();
      const n = panel.cues().length;
      expect(n).toBeGreaterThan(1);
      panel.step(-1);
      expect(panel.previewIndex()).toBe(n - 1);
      panel.step(1);
      expect(panel.previewIndex()).toBe(0);
    });

    it('says in plain words that the video is no longer in the page', async () => {
      await open({ loadFile: () => Promise.resolve(null) });
      expect(panel.phase()).toBe('blocked');
      expect(client.probe).not.toHaveBeenCalled();
      expect(text()).toContain('The video is no longer in this page');
      expect(button('Burn the subtitles')).toBeUndefined();
    });

    it('treats a video it cannot fetch the same way', async () => {
      await open({ loadFile: () => Promise.reject(new Error('gone')) });
      expect(panel.phase()).toBe('blocked');
      expect(text()).toContain('The video is no longer in this page');
    });

    it('says why a long video is refused, with its length and the limit, and offers no Start', async () => {
      await open({ facts: facts({ duration: 23 * 60 + 5, problem: 'too_long' }) });
      expect(panel.phase()).toBe('blocked');
      expect(text()).toContain('This video is 23:05 long');
      expect(text()).toContain('up to 15 minutes');
      expect(text()).toContain('download the subtitles (.srt)');
      expect(button('Burn the subtitles')).toBeUndefined();
    });

    it.each([
      ['no_video', 'no picture'],
      ['unreadable', 'cannot open this video file'],
      ['too_big', 'too big'],
      ['cannot_decode', 'cannot read the picture'],
      ['cannot_encode', 'cannot write a new video file'],
      ['no_audio_copy', 'would have no sound'],
    ] as const)('explains %s in plain words', async (problem, phrase) => {
      await open({ facts: facts({ problem, output: null }) });
      expect(panel.phase()).toBe('blocked');
      expect(text()).toContain(phrase);
    });

    it('when the file cannot be probed at all it blocks, it does not hang', async () => {
      await open({ probeError: new BurnError('unreadable') });
      expect(panel.phase()).toBe('blocked');
      expect(text()).toContain('cannot open this video file');
    });

    it('blocks with a message when there is nothing to burn', async () => {
      await open({ segments: [seg(1, 0, 3, '   ')] });
      expect(panel.phase()).toBe('blocked');
      expect(text()).toContain('There are no subtitles to burn');
    });

    it('mentions a video that is scaled down', async () => {
      await open({ facts: facts({ width: 3840, height: 2160, outWidth: 1920, outHeight: 1080 }) });
      expect(text()).toContain('scaled down to 1920×1080');
    });
  });

  describe('the preview', () => {
    it('draws the picture and then the line the preview shows, with the code that draws the burned frames', async () => {
      await open();
      const frame = await client.frame.mock.results[0].value;
      expect(drawn.some((d) => d.op === 'drawImage' && d.args[0] === frame)).toBe(true);
      const words = drawn.filter((d) => d.op === 'fillText').map((d) => String(d.args[0]));
      expect(words.join(' ')).toContain('Hello there, this is the first line.');
      // a box behind the text while the box is on, an outline instead while it is off
      expect(drawn.some((d) => d.op === 'fillRect')).toBe(true);
      drawn.length = 0;
      panel.box.set(false);
      fixture.detectChanges();
      await flush();
      expect(drawn.some((d) => d.op === 'strokeText')).toBe(true);
      expect(drawn.some((d) => d.op === 'fillRect')).toBe(false);
    });
  });

  describe('what is burned', () => {
    it('is the text of the transcript as the visitor sees it, cut like the SRT export at the chosen line length', async () => {
      await open();
      expect(panel.cues()).toEqual(buildCues(SEGMENTS, { maxChars: 42 }).map((c) => ({ start: c.start, end: c.end, text: c.text })));
      expect(panel.cues().some((c) => c.text.includes('Edited by the visitor.'))).toBe(true);
      panel.chars.set(32);
      expect(panel.cues()).toEqual(buildCues(SEGMENTS, { maxChars: 32 }).map((c) => ({ start: c.start, end: c.end, text: c.text })));
      expect(panel.cues().length).toBeGreaterThanOrEqual(buildCues(SEGMENTS, { maxChars: 56 }).length);
    });

    it('follows an edit made while the panel is open', async () => {
      await open();
      fixture.componentRef.setInput('segments', [seg(1, 0, 3, 'Fixed spelling now.'), ...SEGMENTS.slice(1)]);
      fixture.detectChanges();
      expect(panel.cues()[0].text).toBe('Fixed spelling now.');
    });
  });

  describe('burning', () => {
    it('starts with the chosen look, the cues and the name, and downloads the result with its name', async () => {
      await open();
      panel.size.set('large');
      panel.position.set('top');
      panel.box.set(false);
      panel.chars.set(32);
      fixture.detectChanges();
      button('Burn the subtitles')!.click();
      await flush();
      expect(client.burn).toHaveBeenCalledTimes(1);
      const run = client.runs[0];
      expect(run.input.file).toBe(file);
      expect(run.input.baseName).toBe('My holiday clip');
      expect(run.input.style).toEqual({ size: 'large', position: 'top', box: false });
      expect(run.input.cues).toEqual(panel.cues());
      expect(run.input.locale).toBe('en');
      expect(panel.busy()).toBe(true);
      expect(button('Cancel')).toBeTruthy();
      expect(button('Close')!.disabled).toBe(true);
      expect(el().querySelector('fieldset')!.disabled).toBe(true);

      const done: BurnResult = { file: new Blob(['x']), name: 'My holiday clip-subtitled.mp4', mime: 'video/mp4', bytes: 1 };
      run.resolve(done);
      await flush();
      expect(panel.busy()).toBe(false);
      expect(saved.map((s) => s.name)).toEqual(['My holiday clip-subtitled.mp4']);
      expect(text()).toContain('Your video is ready. Look for My holiday clip-subtitled.mp4 in your downloads.');
      expect(TestBed.inject(ToastService).toasts().at(-1)?.title).toBe('Download started');
      // Download again hands out the same file
      button('Download again')!.click();
      expect(saved.length).toBe(2);
    });

    it('shows the percentage and the time left while it works', async () => {
      await open();
      button('Burn the subtitles')!.click();
      await flush();
      expect(el().querySelector('.bar')!.classList.contains('indeterminate')).toBe(true);
      client.runs[0].onProgress({ fraction: 0.5, seconds: 17, etaSeconds: 20 });
      await flush();
      expect(el().querySelector('.status')!.textContent).toContain('50% done');
      expect(el().querySelector('.status')!.textContent).toContain('20s left');
      expect((el().querySelector('.bar > i') as HTMLElement).style.width).toBe('50%');
      client.runs[0].onProgress({ fraction: 0.9, seconds: 30, etaSeconds: 150 });
      await flush();
      expect(el().querySelector('.status')!.textContent).toContain('90% done');
      expect(el().querySelector('.status')!.textContent).toContain('3 min left');
    });

    it('Cancel stops the work and says nothing was saved; the visitor can start again', async () => {
      await open();
      button('Burn the subtitles')!.click();
      await flush();
      button('Cancel')!.click();
      await flush();
      expect(client.runs[0].cancel).toHaveBeenCalledTimes(1);
      expect(panel.busy()).toBe(false);
      expect(text()).toContain('Stopped. Nothing was saved.');
      expect(saved).toEqual([]);
      expect(button('Burn the subtitles')).toBeTruthy();
      button('Burn the subtitles')!.click();
      await flush();
      expect(client.burn).toHaveBeenCalledTimes(2);
      expect(text()).not.toContain('Stopped. Nothing was saved.');
    });

    it('keeps the controls and says what went wrong when it fails', async () => {
      await open();
      button('Burn the subtitles')!.click();
      await flush();
      client.runs[0].reject(new BurnError('out_of_memory'));
      await flush();
      expect(panel.phase()).toBe('ready');
      expect(text()).toContain('not enough memory or space');
      expect(saved).toEqual([]);
      client.burn.mockClear();
      button('Burn the subtitles')!.click();
      await flush();
      expect(client.burn).toHaveBeenCalledTimes(1);
      client.runs[1].reject(new Error('something odd'));
      await flush();
      expect(text()).toContain('Something went wrong while burning the subtitles');
    });

    it('does not start twice', async () => {
      await open();
      void panel.start();
      void panel.start();
      await flush();
      expect(client.burn).toHaveBeenCalledTimes(1);
    });

    it('asks before the page is left while it is burning, and not otherwise', async () => {
      await open();
      const idle = new Event('beforeunload', { cancelable: true });
      panel.onBeforeUnload(idle);
      expect(idle.defaultPrevented).toBe(false);
      button('Burn the subtitles')!.click();
      await flush();
      const busy = new Event('beforeunload', { cancelable: true });
      panel.onBeforeUnload(busy);
      expect(busy.defaultPrevented).toBe(true);
    });
  });

  describe('closing', () => {
    it('Close tells the page, and a burn that is running cannot be closed by accident', async () => {
      await open();
      const closed = vi.fn();
      panel.closed.subscribe(closed);
      button('Close')!.click();
      expect(closed).toHaveBeenCalledTimes(1);
      button('Burn the subtitles')!.click();
      await flush();
      panel.close();
      expect(closed).toHaveBeenCalledTimes(1);
    });

    it('ends the worker when the panel goes away, so nothing keeps running', async () => {
      await open();
      button('Burn the subtitles')!.click();
      await flush();
      fixture.destroy();
      expect(client.dispose).toHaveBeenCalled();
    });
  });
});
