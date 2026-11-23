import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { JobsStore } from '../../core/jobs.store';
import { Job } from '../../core/models';
import { TidyService } from '../../core/tidy.service';
import { ToastService } from '../../core/toast.service';
import { FakeEventSource, makeBrowserHealth, makeJob, silentLog } from '../../testing/fakes';
import { JobPage } from './job';
import { TranscriptView } from './transcript';

const line = (id: number, start: number, end: number, text: string) => ({ id, start, end, text, words: null, confidence: 0.9 });
const interview = () => [
  line(0, 0, 2, 'Um, welcome to the show.'),
  line(1, 2.2, 4, 'Today we talk about, uh, the weather.'),
  line(2, 4.2, 5, 'Uh.'),
  line(3, 9, 11, 'Hmm, so what is next?'),
];

/** The text inside a Blob (FileReader works in every test environment). */
const readBlob = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsText(blob);
  });

describe('JobPage: tidy text in downloads and Copy', () => {
  let fixture: ComponentFixture<JobPage>;
  let page: JobPage;
  let ctl: HttpTestingController;
  let store: JobsStore;
  let blobs: Blob[];
  let names: string[];
  let click: ReturnType<typeof vi.spyOn>;

  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement | null;
  const lastToast = () => TestBed.inject(ToastService).toasts().at(-1);
  const noExportRequest = () => ctl.expectNone((r) => r.url.includes('/export'));

  function show(over: Partial<Job> = {}) {
    TestBed.configureTestingModule({ providers: [silentLog, provideHttpClient(), provideHttpClientTesting(), provideRouter([])] });
    ctl = TestBed.inject(HttpTestingController);
    store = TestBed.inject(JobsStore);
    for (const r of ctl.match(() => true)) r.flush(r.request.url.endsWith('/health') ? { status: 'ok' } : []);
    TestBed.inject(Router).navigate = vi.fn(() => Promise.resolve(true)) as unknown as Router['navigate'];
    fixture = TestBed.createComponent(JobPage);
    page = fixture.componentInstance;
    fixture.componentRef.setInput('id', 'a');
    fixture.detectChanges();
    ctl.expectOne((r) => r.url === '/api/jobs/a' && r.method === 'GET').flush(
      makeJob({ id: 'a', title: 'My call', status: 'done', language: 'en', segments: interview(), ...over }),
    );
    fixture.detectChanges();
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] }); // the clock only: the double-click guard reads it, and FileReader needs the real timers
    sessionStorage.clear();
    blobs = [];
    names = [];
    FakeEventSource.reset();
    vi.stubGlobal('EventSource', FakeEventSource);
    Element.prototype.scrollIntoView = vi.fn();
    history.replaceState(null, '');
    URL.createObjectURL = vi.fn((b: Blob | MediaSource) => {
      blobs.push(b as Blob);
      return 'blob:file';
    });
    URL.revokeObjectURL = vi.fn();
    click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      names.push(this.download);
    });
  });
  afterEach(() => {
    click.mockRestore();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  const tidy = (fillers: boolean, paragraphs: boolean) => {
    const svc = TestBed.inject(TidyService);
    svc.fillers.set(fillers);
    svc.paragraphs.set(paragraphs);
  };
  const next = () => vi.advanceTimersByTime(2000); // past the double-click guard

  it('hands the transcript its language (the language of the text: English after a translation)', () => {
    show();
    const list = () => fixture.debugElement.query(By.directive(TranscriptView)).componentInstance as TranscriptView;
    expect(list().language()).toBe('en');
    TestBed.resetTestingModule();
    show({ language: 'de', options: { ...makeJob().options, task: 'translate' } });
    expect(list().language()).toBe('en');
  });

  it('with no switch on, a download still asks for the file as before', () => {
    show();
    page.download('txt');
    ctl.expectOne('/api/jobs/a/export?format=txt').flush(new Blob(['[00:00] original']));
    expect(blobs).toHaveLength(1);
  });

  describe('text with times', () => {
    it('only the sounds removed: one line per stored line, without the line that was only a sound', async () => {
      show();
      tidy(true, false);
      page.download('txt');
      noExportRequest();
      expect(names).toEqual(['My call.txt']);
      expect(await readBlob(blobs[0])).toBe('[00:00] Welcome to the show.\n[00:02] Today we talk about, the weather.\n[00:09] So what is next?');
      expect(lastToast()).toMatchObject({ kind: 'success', title: 'Download started' });
      expect(page.exporting()).toBeNull();
    });

    it('with paragraphs: one line per paragraph, with the time of its first line', async () => {
      show();
      tidy(true, true);
      page.download('txt');
      expect(await readBlob(blobs[0])).toBe('[00:00] Welcome to the show. Today we talk about, the weather.\n[00:09] So what is next?');
    });

    it('without the sounds but with paragraphs, the sounds stay (only the paragraphs were asked for)', async () => {
      show();
      tidy(false, true);
      page.download('txt');
      expect(await readBlob(blobs[0])).toContain('[00:00] Um, welcome to the show. Today we talk about, uh, the weather. Uh.');
    });
  });

  describe('the other formats', () => {
    it('plain text: tidy paragraphs separated by a blank line', async () => {
      show();
      tidy(true, true);
      page.download('plain');
      expect(names).toEqual(['My call.txt']);
      expect(await readBlob(blobs[0])).toBe('Welcome to the show. Today we talk about, the weather.\n\nSo what is next?');
    });

    it('Markdown carries the tidy paragraphs', async () => {
      show();
      tidy(true, true);
      page.download('md');
      expect(names).toEqual(['My call.md']);
      const md = await readBlob(blobs[0]);
      expect(md).toContain('**[00:00]** Welcome to the show. Today we talk about, the weather.');
      expect(md).toContain('**[00:09]** So what is next?');
    });

    it('JSON lists the tidy lines with their statistics worked out again', async () => {
      show({ stats: { word_count: 99, segment_count: 4, speech_seconds: 9, words_per_minute: null, avg_confidence: 0.9, low_confidence_segments: 0, keywords: [] } });
      tidy(true, true);
      page.download('json');
      const json = JSON.parse(await readBlob(blobs[0]));
      expect(json.segments.map((s: { text: string }) => s.text)).toEqual(['Welcome to the show. Today we talk about, the weather.', 'So what is next?']);
      expect(json.stats.segment_count).toBe(2);
      expect(json.stats.word_count).toBe(14);
    });

    it('subtitles: only the sounds go, no cue is merged into a paragraph, and no cue is empty', async () => {
      show();
      tidy(true, true); // paragraphs are on, and subtitles ignore them
      page.download('srt');
      const srt = await readBlob(blobs[0]);
      expect(names).toEqual(['My call.srt']);
      expect(srt).not.toMatch(/\bU[mh]\b|Hmm/);
      expect(srt).toContain('Welcome to the show.');
      expect(srt).toContain('So what is next?');
      expect(srt.trim().split('\n\n').every((cue) => cue.split('\n').length >= 3)).toBe(true);
      next();
      page.download('vtt');
      const vtt = await readBlob(blobs[1]);
      expect(vtt.startsWith('WEBVTT')).toBe(true);
      expect(vtt).not.toMatch(/\bU[mh]\b/);
    });

    it('the subtitle line length of the menu still applies', async () => {
      show({ segments: [line(0, 0, 4, 'Um, this sentence is much longer than a short subtitle line allows.')] });
      tidy(true, false);
      const cues = async (blob: Blob) => (await readBlob(blob)).trim().split('\n\n').length;
      page.subtitleChars = 20;
      page.download('srt');
      next();
      page.subtitleChars = 80;
      page.download('srt');
      expect(await cues(blobs[0])).toBeGreaterThan(await cues(blobs[1])); // shorter lines make more cues
    });

    it('a PDF is written in the browser and a Word file is made locally', async () => {
      show();
      tidy(true, true);
      page.download('pdf');
      noExportRequest();
      expect(names).toEqual(['My call.pdf']);
      expect(await readBlob(blobs[0])).toContain('%PDF-1.4');
      expect(await readBlob(blobs[0])).toContain('Welcome to the show.');
      next();
      store.health.set(makeBrowserHealth()); // the Word file is offered by the in-browser edition only
      page.download('docx');
      noExportRequest();
      expect(names[1]).toBe('My call.docx');
      expect(blobs[1].size).toBeGreaterThan(500);
    });

    it('a PDF the standard fonts cannot draw opens the print dialog with the tidy text', () => {
      show({ language: 'hi', segments: [line(0, 0, 2, 'नमस्ते दोस्तों'), line(1, 2.1, 3, 'ठीक है')] });
      tidy(true, true);
      page.download('pdf');
      expect(lastToast()).toMatchObject({ kind: 'info', title: 'Print to PDF' });
      const frame = document.querySelector('iframe[aria-hidden="true"]');
      expect(frame).not.toBeNull();
      frame!.remove();
      expect(blobs).toEqual([]);
    });

    it('a language with no list keeps its sounds, but paragraphs are still made', async () => {
      show({ language: 'hi', segments: [line(0, 0, 2, 'Um, नमस्ते'), line(1, 2.1, 3, 'ठीक है')] });
      tidy(true, true);
      page.download('txt');
      expect(await readBlob(blobs[0])).toBe('[00:00] Um, नमस्ते ठीक है');
    });
  });

  describe('Copy text', () => {
    it('copies the tidy text with times, without asking the server', async () => {
      show();
      tidy(true, false);
      const writeText = vi.fn(() => Promise.resolve());
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
      page.copy();
      noExportRequest();
      await vi.waitFor(() => expect(lastToast()).toMatchObject({ kind: 'success', title: 'Copied' }));
      expect(writeText).toHaveBeenCalledWith('[00:00] Welcome to the show.\n[00:02] Today we talk about, the weather.\n[00:09] So what is next?');
      Reflect.deleteProperty(navigator, 'clipboard');
    });
  });

  describe('the Export menu', () => {
    const open = () => {
      (Array.from(fixture.nativeElement.querySelectorAll('.actions button')) as HTMLButtonElement[]).find((b) => b.textContent?.includes('Export'))!.click();
      fixture.detectChanges();
    };

    it('says that the choices apply, only while a switch is on', () => {
      show();
      open();
      expect(q('.menu-note')).toBeNull();
      page.menu.set(null);
      tidy(false, true);
      fixture.detectChanges();
      open();
      expect(q('.menu-note')?.textContent).toContain('Subtitle files only lose the filler sounds.');
    });
  });
});
